import type { NotificationChange, NotificationPage, UserNotification } from "../types/realtime";
import { createRefreshQueue } from "./liveSession";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TYPES = ["CALLED", "THREE_AWAY", "SESSION_DELAYED", "SESSION_CANCELLED", "CONSULTATION_STARTED"];
export function readNotificationChange(value: unknown): NotificationChange | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const row = value as Record<string, unknown>;
  return Object.keys(row).length === 2 && typeof row.id === "string" && UUID.test(row.id)
    && (row.kind === "CREATED" || row.kind === "READ") ? value as NotificationChange : null;
}
export function readNotificationPage(value: unknown): NotificationPage | null {
  if (!value || typeof value !== "object") return null;
  const page = value as NotificationPage;
  if (!Array.isArray(page.items) || page.items.length > 50 || !Number.isSafeInteger(page.unreadCount) || page.unreadCount < 0) return null;
  const ids = new Set<string>();
  for (const row of page.items) {
    if (!row || typeof row.id !== "string" || !UUID.test(row.id) || ids.has(row.id) || !TYPES.includes(row.type)
        || typeof row.title !== "string" || typeof row.body !== "string" || typeof row.read !== "boolean"
        || (row.sessionId !== null && (typeof row.sessionId !== "string" || !UUID.test(row.sessionId)))
        || (row.appointmentId !== null && (typeof row.appointmentId !== "string" || !UUID.test(row.appointmentId)))
        || typeof row.createdAt !== "string" || !Number.isFinite(Date.parse(row.createdAt))) return null;
    ids.add(row.id);
  }
  return page;
}
export function notificationHref(notification: UserNotification): string {
  return notification.appointmentId && UUID.test(notification.appointmentId)
    ? `/patient/appointments#appointment-${notification.appointmentId}` : "/patient/appointments";
}

export interface NotificationState extends NotificationPage {
  ownerId: string | null;
  loading: boolean;
  hasLoaded: boolean;
  error: string | null;
  toast: UserNotification | null;
  marking: string[];
}
export const EMPTY_NOTIFICATIONS: NotificationState = {
  ownerId: null, items: [], unreadCount: 0, loading: false, hasLoaded: false, error: null, toast: null, marking: []
};

/** Shared private state with explicit ownership and cancellation; no credentials or storage. */
export class NotificationStore {
  private state: NotificationState = EMPTY_NOTIFICATIONS;
  private generation = 0;
  private queue: ReturnType<typeof createRefreshQueue> | null = null;
  private seen = new Set<string>();
  private pendingToasts = new Set<string>();
  private toasts: UserNotification[] = [];
  private writes = new Map<string, AbortController>();
  constructor(private options: {
    load: (signal: AbortSignal) => Promise<unknown>;
    mark: (id: string, signal: AbortSignal) => Promise<void>;
    changed: (state: NotificationState) => void;
  }) {}

  setOwner(ownerId: string | null) {
    if (ownerId === this.state.ownerId) return;
    ++this.generation; this.queue?.dispose(); this.queue = null;
    for (const controller of this.writes.values()) controller.abort();
    this.writes.clear(); this.seen.clear(); this.pendingToasts.clear(); this.toasts = [];
    this.state = { ...EMPTY_NOTIFICATIONS, ownerId };
    this.options.changed(this.state);
    if (!ownerId) return;
    const generation = this.generation;
    this.queue = createRefreshQueue(async signal => {
      this.update({ loading: true });
      try {
        const page = readNotificationPage(await this.options.load(signal));
        if (signal.aborted || generation !== this.generation) return;
        if (!page) throw new Error("Invalid notification response");
        for (const id of [...this.pendingToasts]) {
          const item = page.items.find(row => row.id === id);
          if (item) {
            this.pendingToasts.delete(id);
            if (!this.seen.has(id) && !item.read) this.toasts.push(item);
          }
        }
        for (const row of page.items) this.seen.add(row.id);
        this.toasts = this.toasts.filter(row => !page.items.some(item => item.id === row.id && item.read));
        this.update({ ...page, hasLoaded: true, error: null, toast: this.toasts[0] ?? null });
      } finally { if (!signal.aborted && generation === this.generation) this.update({ loading: false }); }
    }, error => {
      if (generation === this.generation) this.update({ error: error instanceof Error ? error.message : "Unable to load notifications" });
    });
    this.queue.request();
  }
  refresh() { this.queue?.request(); }
  signal(change: NotificationChange) {
    if (!this.state.ownerId) return;
    if (change.kind === "CREATED" && !this.seen.has(change.id)) this.pendingToasts.add(change.id);
    this.refresh();
  }
  dismissToast() { this.toasts.shift(); this.update({ toast: this.toasts[0] ?? null }); }
  async markRead(id: string): Promise<boolean> {
    if (!UUID.test(id) || !this.state.ownerId || this.writes.has(id)) return false;
    if (this.state.items.find(row => row.id === id)?.read) return true;
    const generation = this.generation;
    const controller = new AbortController(); this.writes.set(id, controller);
    this.update({ marking: [...this.writes.keys()] });
    try {
      await this.options.mark(id, controller.signal);
      if (controller.signal.aborted || generation !== this.generation) return false;
      this.refresh(); return true;
    } catch (error) {
      if (generation === this.generation && !controller.signal.aborted)
        this.update({ error: error instanceof Error ? error.message : "Unable to mark notification read" });
      return false;
    } finally {
      if (generation === this.generation) { this.writes.delete(id); this.update({ marking: [...this.writes.keys()] }); }
    }
  }
  private update(patch: Partial<NotificationState>) {
    this.state = { ...this.state, ...patch }; this.options.changed(this.state);
  }
}
