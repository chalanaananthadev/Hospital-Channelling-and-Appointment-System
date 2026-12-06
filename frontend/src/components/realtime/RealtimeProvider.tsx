"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { RealtimeConnection, createBrowserRealtimeClient, loadRealtimeSession, requestRealtimeTicket } from "@/lib/realtimeClient";
import { listenForRealtimeLogout } from "@/lib/realtimeLogout";
import type { ConnectionStatus } from "@/types/realtime";

interface RealtimeContextValue {
  status: ConnectionStatus;
  userId: string | null;
  identityVersion: number;
  subscribe: (destination: string, listener: (payload: unknown) => void) => () => void;
  publish: (destination: string, payload: unknown) => boolean;
  refreshSession: () => Promise<void>;
  disconnect: () => Promise<void>;
}

const RealtimeContext = createContext<RealtimeContextValue | null>(null);

export function RealtimeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [status, setStatus] = useState<ConnectionStatus>("idle");
  const [userId, setUserId] = useState<string | null>(null);
  const [identityVersion, setIdentityVersion] = useState(0);
  const mounted = useRef(false);
  // Construction is side-effect free. Network activity starts only in an effect.
  const [connection] = useState(() => new RealtimeConnection({
    createClient: createBrowserRealtimeClient,
    loadSession: loadRealtimeSession,
    requestTicket: requestRealtimeTicket,
    onStatus: value => { if (mounted.current) setStatus(value); },
    onIdentityChange: id => {
      if (mounted.current) { setUserId(id); setIdentityVersion(version => version + 1); }
    }
  }));

  useEffect(() => {
    mounted.current = true;
    const unlisten = listenForRealtimeLogout(() => { void connection.disconnect(); });
    return () => {
      mounted.current = false;
      unlisten(); void connection.disconnect();
    };
  }, [connection]);

  useEffect(() => {
    // The existing login/register redirects trigger a fresh session check.
    if (pathname === "/login" || pathname === "/register") {
      void connection.disconnect(); return;
    }
    void connection.refreshSession(true);
    const focus = () => { void connection.refreshSession(); };
    window.addEventListener("focus", focus);
    return () => window.removeEventListener("focus", focus);
  }, [connection, pathname]);

  const actions = useMemo(() => ({
    subscribe: (destination, listener) => connection.subscribe(destination, listener),
    publish: (destination, payload) => connection.publish(destination, payload),
    refreshSession: () => connection.refreshSession(true),
    disconnect: () => connection.disconnect()
  } satisfies Pick<RealtimeContextValue, "subscribe" | "publish" | "refreshSession" | "disconnect">), [connection]);
  const value = useMemo<RealtimeContextValue>(() => ({
    status, userId, identityVersion, ...actions
  }), [actions, status, userId, identityVersion]);

  return <RealtimeContext.Provider value={value}>{children}</RealtimeContext.Provider>;
}

export function useRealtime(): RealtimeContextValue {
  const context = useContext(RealtimeContext);
  if (!context) throw new Error("useRealtime requires RealtimeProvider");
  return context;
}

/** Restores a mounted screen's listener after an account/eligibility transition. */
export function useRealtimeSubscription(destination: string | null, listener: (payload: unknown) => void): void {
  const realtime = useRealtime();
  const latest = useRef(listener);
  latest.current = listener;
  const subscribe = useCallback((path: string) => realtime.subscribe(path, payload => latest.current(payload)), [realtime.subscribe]);
  useEffect(() => {
    if (destination) return subscribe(destination);
  }, [destination, subscribe, realtime.identityVersion]);
}
