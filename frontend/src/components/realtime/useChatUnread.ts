"use client";
import { useEffect, useRef, useState } from "react";
import { readChatMessage, validChatId } from "@/lib/chat";
import { useRealtime, useRealtimeSubscription } from "./RealtimeProvider";

/** New messages observed in this view only; not persistent read receipts. */
export function useChatUnread(appointmentId: string | null, visible: boolean) {
  const { userId, identityVersion } = useRealtime();
  const key = `${userId}:${identityVersion}:${appointmentId}`;
  const seen = useRef({ key, ids: new Set<string>() });
  if (seen.current.key !== key) seen.current = { key, ids: new Set() };
  const [state, setState] = useState({ key, count: 0 });
  useEffect(() => { setState({ key, count: 0 }); }, [key, visible]);
  useRealtimeSubscription(userId && validChatId(appointmentId) ? `/user/queue/chat.${appointmentId}` : null, raw => {
    const message = readChatMessage(raw);
    if (!message || message.appointmentId !== appointmentId || message.senderId === userId || seen.current.ids.has(message.id)) return;
    seen.current.ids.add(message.id);
    if (!visible) setState(previous => ({ key, count: Math.min(99, (previous.key === key ? previous.count : 0) + 1) }));
  });
  return visible || state.key !== key ? 0 : state.count;
}
