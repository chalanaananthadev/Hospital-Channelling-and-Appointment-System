"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ALL_SESSION_UPDATES, createRefreshQueue, readSessionUpdate, sessionTopic } from "@/lib/liveSession";
import type { SessionUpdate } from "@/types/realtime";
import { useRealtime } from "./RealtimeProvider";

export interface SessionRefreshOptions {
  /** Set for one session, or use allSessions for a list/reception desk. */
  sessionId?: string | null;
  allSessions?: boolean;
  enabled?: boolean;
  initial?: boolean;
  /** Change when REST filters/date change, to abort the previous resource's request. */
  resourceKey?: string;
  refresh: (signal: AbortSignal) => Promise<void>;
  accepts?: (update: SessionUpdate) => boolean;
}

/** Shared Member 4 integration API. See docs/member4-realtime-proposal/integration-guide.md. */
export function useSessionRefresh(options: SessionRefreshOptions) {
  const { status, identityVersion, subscribe } = useRealtime();
  const latest = useRef(options); latest.current = options;
  const queue = useRef<ReturnType<typeof createRefreshQueue> | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const destination = options.allSessions ? ALL_SESSION_UPDATES : options.sessionId ? sessionTopic(options.sessionId) : null;
  const enabled = options.enabled !== false;

  useEffect(() => {
    if (!enabled || !destination) return;
    let active = true;
    setError(null); setLastSyncedAt(null); setSyncing(false);
    const refreshQueue = createRefreshQueue(async signal => {
      if (active) setSyncing(true);
      try {
        await latest.current.refresh(signal);
        if (active && !signal.aborted) { setError(null); setLastSyncedAt(Date.now()); }
      } finally { if (active) setSyncing(false); }
    }, failure => {
      if (active) setError(failure instanceof Error ? failure.message : "Unable to refresh live data");
    });
    queue.current = refreshQueue;
    const unsubscribe = subscribe(destination, value => {
      const update = readSessionUpdate(value);
      if (!update || (!latest.current.allSessions && update.sessionId !== latest.current.sessionId)) return;
      if (!latest.current.accepts || latest.current.accepts(update)) refreshQueue.request();
    });
    if (latest.current.initial !== false) refreshQueue.request();
    return () => {
      active = false; unsubscribe(); refreshQueue.dispose();
      if (queue.current === refreshQueue) queue.current = null;
    };
  }, [destination, enabled, options.resourceKey, identityVersion, subscribe]);

  useEffect(() => {
    if (enabled && status === "connected") queue.current?.request();
  }, [status, enabled, destination, options.resourceKey, identityVersion]);

  const refresh = useCallback(() => queue.current?.request(), []);
  return { refresh, syncing, error, lastSyncedAt, connectionStatus: status };
}
