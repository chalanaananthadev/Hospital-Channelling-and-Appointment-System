"use client";

import { useState } from "react";
import { portalRequest } from "@/lib/portalClient";
import { readSessionUpdate } from "@/lib/liveSession";
import type { SessionUpdate } from "@/types/realtime";
import { useSessionRefresh } from "./useSessionRefresh";

export function useLiveSession(sessionId: string | null) {
  const [snapshot, setSnapshot] = useState<SessionUpdate | null>(null);
  const live = useSessionRefresh({ sessionId, resourceKey: sessionId ?? "", refresh: async signal => {
    const value = await portalRequest<unknown>(`public/realtime/sessions/${sessionId}`, { signal });
    const next = readSessionUpdate(value);
    if (!next || next.sessionId !== sessionId) throw new Error("Invalid live-session response");
    if (!signal.aborted) setSnapshot(next);
  }});
  return { ...live, snapshot: snapshot?.sessionId === sessionId ? snapshot : null };
}
