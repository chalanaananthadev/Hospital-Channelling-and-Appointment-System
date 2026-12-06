import { Client } from "@stomp/stompjs";
import type { StompSubscription } from "@stomp/stompjs";
import { portalRequest } from "./portalClient";
import type { ConnectionStatus, RealtimeSession, WebSocketTicket } from "../types/realtime";

type Listener = (payload: unknown) => void;
export type RealtimeTransport = Pick<Client,
  "connected" | "active" | "connectHeaders" | "beforeConnect" | "onConnect" |
  "onStompError" | "onWebSocketClose" | "onWebSocketError" | "activate" |
  "deactivate" | "subscribe" | "publish">;

const UUID = "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}";
const PUBLIC = new RegExp(`^/topic/session\\.${UUID}\\.(queue|slots)$`);
const PRIVATE = new RegExp(`^/user/queue/(notifications|appointments|errors|chat(?:-state)?\\.${UUID})$`);
const SEND = new RegExp(`^/app/chat/${UUID}/(send|typing)$`);
const isPublic = (destination: string) => destination === "/topic/sessions" || PUBLIC.test(destination);
const authFailure = (error: unknown) => {
  const status = (error as { status?: number } | null)?.status;
  return status === 401 || status === 403;
};

export class RealtimeConfigurationError extends Error {}
class RealtimeBrokerError extends Error {}

export function resolveRealtimeEndpoint(
  configured: string | undefined,
  page: { hostname: string; protocol: string },
  production: boolean
): string {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(page.hostname);
  if (!configured && (production || !local))
    throw new RealtimeConfigurationError("Configure NEXT_PUBLIC_WS_URL for live updates.");
  let url: URL;
  try { url = new URL(configured || "http://localhost:8080/ws"); }
  catch { throw new RealtimeConfigurationError("Configure an absolute HTTP(S) SockJS endpoint."); }
  if (!["http:", "https:"].includes(url.protocol) || url.search || url.hash || url.username || url.password)
    throw new RealtimeConfigurationError("Use an HTTP(S) SockJS endpoint without credentials or query parameters.");
  if (page.protocol === "https:" && url.protocol !== "https:")
    throw new RealtimeConfigurationError("Live updates require an HTTPS endpoint on this page.");
  if (!local && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))
    throw new RealtimeConfigurationError("A hosted page cannot use a localhost live-update endpoint.");
  return url.toString().replace(/\/$/, "");
}

export async function createBrowserRealtimeClient(): Promise<RealtimeTransport> {
  const endpoint = resolveRealtimeEndpoint(process.env.NEXT_PUBLIC_WS_URL,
    window.location, process.env.NODE_ENV === "production");
  // SockJS references browser globals; defer importing it until browser initialization.
  const { default: SockJS } = await import("sockjs-client");
  return new Client({
    webSocketFactory: () => new SockJS(endpoint),
    reconnectDelay: 5000,
    connectionTimeout: 10000,
    heartbeatIncoming: 10000,
    heartbeatOutgoing: 10000,
    debug: () => {}
  });
}

export async function loadRealtimeSession(): Promise<RealtimeSession | null> {
  const response = await fetch("/api/auth/me", { cache: "no-store" });
  if (response.status === 401) return null;
  if (!response.ok) throw Object.assign(new Error("Unable to check live-update access"), { status: response.status });
  const session: RealtimeSession = await response.json();
  if (!session?.userId || typeof session.mustChangePassword !== "boolean")
    throw new Error("Invalid session response");
  return session;
}

interface ConnectionOptions {
  createClient: () => Promise<RealtimeTransport>;
  loadSession: () => Promise<RealtimeSession | null>;
  requestTicket: () => Promise<WebSocketTicket>;
  onStatus: (status: ConnectionStatus) => void;
  onIdentityChange: (userId: string | null) => void;
  now?: () => number;
}

/** Connection lifecycle independent of React, so races and cleanup can be tested. */
export class RealtimeConnection {
  private client: RealtimeTransport | null = null;
  private session: RealtimeSession | null | undefined;
  private identity: string | undefined;
  private generation = 0;
  private refreshGeneration = 0;
  private paused = false;
  private loginExpiresAt = 0;
  private expiry: ReturnType<typeof setTimeout> | undefined;
  private retry: ReturnType<typeof setTimeout> | undefined;
  private brokerFailures: number[] = [];
  private listeners = new Map<string, Set<Listener>>();
  private subscriptions = new Map<string, StompSubscription>();
  private now: () => number;

  constructor(private options: ConnectionOptions) { this.now = options.now ?? Date.now; }

  async refreshSession(resume = false): Promise<void> {
    if (this.paused && !resume) return;
    if (resume) {
      if (this.paused) this.brokerFailures = [];
      this.paused = false;
    }
    const revision = ++this.refreshGeneration;
    try {
      const session = await this.options.loadSession();
      if (revision !== this.refreshGeneration || this.paused) return;
      const identity = session ? `${session.userId}:${session.mustChangePassword}` : "anonymous";
      const changed = identity !== this.identity;
      if (changed) {
        this.clearLoginExpiry();
        this.brokerFailures = [];
        if (this.identity !== undefined) this.listeners.clear();
        this.identity = identity;
        this.options.onIdentityChange(session?.userId ?? null);
      }
      this.session = session;
      if (session?.mustChangePassword) {
        await this.stopTransport();
        if (revision === this.refreshGeneration && !this.paused) this.options.onStatus("idle");
        return;
      }
      if (!changed && this.client?.active) return;
      await this.stopTransport();
      if (revision !== this.refreshGeneration || this.paused) return;
      const generation = this.generation;
      this.options.onStatus("connecting");
      const client = await this.options.createClient();
      if (generation !== this.generation || revision !== this.refreshGeneration || this.paused) {
        await client.deactivate({ force: true }); return;
      }
      this.client = client;
      const current = () => this.client === client && generation === this.generation && !this.paused;
      client.beforeConnect = async () => {
        if (!current()) return;
        client.connectHeaders = {};
        try {
          if (this.session) {
            const ticket = await this.options.requestTicket();
            if (!current()) return;
            const expiresAt = Date.parse(ticket.loginExpiresAt);
            if (!ticket.token || ticket.userId !== this.session.userId || !Number.isFinite(expiresAt) || expiresAt <= this.now())
              throw Object.assign(new Error("Invalid connection ticket"), { status: 401 });
            client.connectHeaders = { Authorization: `Bearer ${ticket.token}` };
            this.trackLoginExpiry(expiresAt);
          }
        } catch (error) {
          if (current()) await this.failed(error);
        }
      };
      client.onConnect = () => {
        if (!current()) return;
        this.subscriptions.clear();
        for (const destination of this.listeners.keys()) this.attach(destination);
        this.options.onStatus("connected");
      };
      client.onWebSocketClose = () => {
        if (!current()) return;
        this.subscriptions.clear();
        this.options.onStatus("reconnecting");
      };
      client.onWebSocketError = () => { if (current()) this.options.onStatus("reconnecting"); };
      client.onStompError = () => {
        // A STOMP ERROR is not an HTTP authentication response. Recovery rechecks
        // the session and obtains a fresh ticket; real REST 401/403 still fail closed.
        if (current()) void this.failed(new RealtimeBrokerError("Realtime broker connection failed"));
      };
      client.activate();
    } catch (error) {
      if (revision === this.refreshGeneration && !this.paused) await this.failed(error);
    }
  }

  subscribe(destination: string, listener: Listener): () => void {
    if (!isPublic(destination) && !PRIVATE.test(destination)) throw new Error("Unsupported realtime subscription");
    let listeners = this.listeners.get(destination);
    if (!listeners) {
      if (this.listeners.size >= 128) throw new Error("Too many realtime subscriptions");
      listeners = new Set(); this.listeners.set(destination, listeners);
    }
    listeners.add(listener);
    this.attach(destination);
    const owned = listeners;
    return () => {
      // An old screen's cleanup must not remove a new user's subscription.
      if (this.listeners.get(destination) !== owned) return;
      owned.delete(listener);
      if (!owned.size) {
        this.listeners.delete(destination);
        const subscription = this.subscriptions.get(destination);
        this.subscriptions.delete(destination);
        if (this.client?.connected) subscription?.unsubscribe();
      }
    };
  }

  publish(destination: string, payload: unknown): boolean {
    if (!SEND.test(destination) || !this.client?.connected || !this.session || this.paused
        || this.loginExpiresAt <= this.now()) return false;
    try {
      this.client.publish({ destination, body: JSON.stringify(payload), headers: { "content-type": "application/json" } });
      return true; // Transport submission only; persistence requires a server confirmation later.
    } catch { return false; }
  }

  async disconnect(): Promise<void> {
    this.paused = true;
    ++this.refreshGeneration;
    this.listeners.clear();
    this.identity = undefined;
    this.session = undefined;
    this.clearLoginExpiry();
    this.brokerFailures = [];
    this.options.onIdentityChange(null);
    const stoppedGeneration = this.generation + 1;
    await this.stopTransport();
    if (this.paused && this.generation === stoppedGeneration) this.options.onStatus("disconnected");
  }

  private attach(destination: string): void {
    const client = this.client;
    if (!client?.connected || this.subscriptions.has(destination) || this.paused) return;
    if (!isPublic(destination) && !this.session) return;
    const generation = this.generation;
    const listeners = this.listeners.get(destination);
    const subscription = client.subscribe(destination, message => {
      if (this.client !== client || generation !== this.generation || this.paused || this.listeners.get(destination) !== listeners
          || this.subscriptions.get(destination) !== subscription
          || (this.session && this.loginExpiresAt <= this.now())) return;
      let payload: unknown;
      try { payload = JSON.parse(message.body); } catch { return; }
      for (const listener of listeners ?? []) {
        try { listener(payload); } catch { /* One consumer must not interrupt the others. */ }
      }
    });
    this.subscriptions.set(destination, subscription);
  }

  private async stopTransport(): Promise<void> {
    ++this.generation;
    clearTimeout(this.retry);
    this.subscriptions.clear();
    const client = this.client;
    this.client = null;
    if (client) {
      client.connectHeaders = {};
      await client.deactivate({ force: true });
    }
  }

  private clearLoginExpiry(): void {
    clearTimeout(this.expiry);
    this.loginExpiresAt = 0;
  }

  private trackLoginExpiry(expiresAt: number): void {
    this.clearLoginExpiry();
    this.loginExpiresAt = expiresAt;
    const identity = this.identity;
    // Login lifetime belongs to the identity, not a particular socket generation.
    this.expiry = setTimeout(() => {
      if (this.identity === identity && this.loginExpiresAt === expiresAt) void this.disconnect();
    }, Math.min(expiresAt - this.now(), 2_147_483_647));
  }

  private async failed(error: unknown): Promise<void> {
    const stoppedGeneration = this.generation + 1;
    await this.stopTransport();
    if (this.generation !== stoppedGeneration || this.paused) return;
    if (authFailure(error)) {
      this.paused = true;
      this.listeners.clear();
      this.identity = undefined;
      this.session = undefined;
      this.clearLoginExpiry();
      this.options.onIdentityChange(null);
      this.options.onStatus("error");
    } else {
      if (error instanceof RealtimeBrokerError) {
        this.brokerFailures = this.brokerFailures.filter(time => this.now() - time < 60_000);
        this.brokerFailures.push(this.now());
      }
      if (error instanceof RealtimeConfigurationError || this.brokerFailures.length >= 3) {
        // Stop repeated broker rejection without pretending the user logged out.
        // Explicit Retry may resume; expiry/logout still clear identity and listeners.
        this.paused = true;
        this.options.onStatus("error");
        return;
      }
      this.options.onStatus("reconnecting");
      this.retry = setTimeout(() => { void this.refreshSession(); }, 5000);
    }
  }
}

export const requestRealtimeTicket = () =>
  portalRequest<WebSocketTicket>("realtime/ticket", { method: "POST" });
