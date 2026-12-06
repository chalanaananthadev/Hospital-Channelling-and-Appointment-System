"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { portalRequest } from "@/lib/portalClient";
import { EMPTY_NOTIFICATIONS, NotificationStore, readNotificationChange } from "@/lib/notifications";
import type { NotificationState } from "@/lib/notifications";
import { useRealtime, useRealtimeSubscription } from "./RealtimeProvider";

interface NotificationContext extends NotificationState {
  open: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  refresh: () => void;
  markRead: (id: string) => Promise<boolean>;
  dismissToast: () => void;
}
const Context = createContext<NotificationContext | null>(null);
export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const { userId, identityVersion, status } = useRealtime();
  const [state, setState] = useState(EMPTY_NOTIFICATIONS);
  const [open, setOpen] = useState(false);
  const mounted = useRef(false);
  const [store] = useState(() => new NotificationStore({
    load: signal => portalRequest("realtime/notifications", { signal }),
    mark: async (id, signal) => { await portalRequest(`realtime/notifications/${id}/read`, { method: "PATCH", signal }); },
    changed: next => { if (mounted.current) setState(next); }
  }));
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; store.setOwner(null); }; }, [store]);
  useEffect(() => {
    setOpen(false); store.setOwner(userId);
    return () => store.setOwner(null);
  }, [store, userId, identityVersion]);
  useRealtimeSubscription(userId ? "/user/queue/notifications" : null, raw => {
    const change = readNotificationChange(raw); if (change) store.signal(change);
  });
  useEffect(() => { if (userId && status === "connected") store.refresh(); }, [store, status, userId, identityVersion]);
  const actions = useMemo(() => ({
    openDrawer: () => setOpen(true), closeDrawer: () => setOpen(false),
    refresh: () => store.refresh(), markRead: (id: string) => store.markRead(id), dismissToast: () => store.dismissToast()
  }), [store]);
  // Never render another account's private snapshot, including the render before effects clean up.
  const visible = userId && state.ownerId === userId ? state : EMPTY_NOTIFICATIONS;
  return <Context.Provider value={{ ...visible, ...actions, open: Boolean(userId && open) }}>{children}</Context.Provider>;
}
export function useNotifications() {
  const value = useContext(Context);
  if (!value) throw new Error("useNotifications requires NotificationProvider");
  return value;
}
