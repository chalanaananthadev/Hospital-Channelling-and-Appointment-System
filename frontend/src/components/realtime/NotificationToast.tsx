"use client";
import Link from "next/link";
import { useEffect } from "react";
import { notificationHref } from "@/lib/notifications";
import { useNotifications } from "./NotificationProvider";
import styles from "./notifications.module.css";
import { notificationTone } from "@/lib/uiPresentation";

export function NotificationToast() {
  const { toast, dismissToast, markRead } = useNotifications();
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(dismissToast, 7000); return () => clearTimeout(timer);
  }, [toast?.id, dismissToast]);
  if (!toast) return null;
  return <aside className={styles.toast} data-tone={notificationTone(toast.type)} role="status" aria-live="polite">
    <button type="button" className={styles.close} onClick={dismissToast} aria-label="Dismiss notification">×</button>
    <strong>{toast.title}</strong><p>{toast.body}</p>
    <Link href={notificationHref(toast)} onClick={() => { void markRead(toast.id); dismissToast(); }}>View appointment →</Link>
  </aside>;
}
