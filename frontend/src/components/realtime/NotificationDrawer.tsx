"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { notificationHref } from "@/lib/notifications";
import { useNotifications } from "./NotificationProvider";
import styles from "./notifications.module.css";
import { notificationTone } from "@/lib/uiPresentation";
import { UiIcon } from "./UiIcon";

export function NotificationDrawer() {
  const alerts = useNotifications();
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!alerts.open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    panel.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); alerts.closeDrawer(); }
      if (event.key === "Tab") {
        const items = panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled),a[href]');
        if (!items?.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("keydown", key); if (previous?.isConnected) previous.focus(); };
  }, [alerts.open, alerts.closeDrawer]);
  if (!alerts.open) return null;
  return <div className={styles.overlay} onClick={alerts.closeDrawer}>
    <aside ref={panel} className={styles.drawer} role="dialog" aria-modal="true" aria-labelledby="notification-heading" onClick={event => event.stopPropagation()}>
      <div className={styles.drawerHeader}><div><span className={styles.eyebrow}>YOUR UPDATES</span><h2 id="notification-heading">Notifications</h2>
        <p>{alerts.hasLoaded ? `${alerts.unreadCount} unread` : "Loading your updates…"}</p></div>
        <button type="button" className={styles.close} onClick={alerts.closeDrawer} aria-label="Close notifications">×</button></div>
      {alerts.error && <p className={styles.error} role="alert">{alerts.error}. <button type="button" onClick={alerts.refresh}>Retry</button></p>}
      {alerts.loading && <p className={styles.muted} role="status">Refreshing notifications…</p>}
      {alerts.hasLoaded && !alerts.items.length && <p className={styles.empty}>You’re all caught up. New appointment updates will appear here.</p>}
      <ul className={styles.list}>{alerts.items.map(item => <li key={item.id} data-tone={notificationTone(item.type)} className={`${styles.item} ${item.read ? "" : styles.unread}`}>
        <div className={styles.itemHeading}><strong><UiIcon name={item.type === "SESSION_DELAYED" ? "clock" : item.type === "CONSULTATION_STARTED" ? "message" : "calendar"} /> {item.title}</strong>{!item.read && <span className={styles.unreadDot} aria-label="Unread" />}</div>
        <p>{item.body}</p><time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleString("en-LK", { timeZone: "Asia/Colombo" })}</time>
        <div className={styles.actions}><Link href={notificationHref(item)} onClick={() => { void alerts.markRead(item.id); alerts.closeDrawer(); }}>View appointment</Link>
          {!item.read && <button type="button" disabled={alerts.marking.includes(item.id)} onClick={() => { void alerts.markRead(item.id); }}>Mark as read</button>}</div>
      </li>)}</ul><p className={styles.muted}>Showing your latest 50 notifications. Times shown in Asia/Colombo.</p>
    </aside>
  </div>;
}
