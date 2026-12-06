"use client";
import { useNotifications } from "./NotificationProvider";
import styles from "./notifications.module.css";

export function NotificationBell() {
  const notifications = useNotifications();
  return <button type="button" className={styles.bell} onClick={notifications.openDrawer}
    aria-label={`Notifications${notifications.hasLoaded ? `, ${notifications.unreadCount} unread` : ""}`}
    aria-haspopup="dialog" aria-expanded={notifications.open} data-notification-bell>
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 8h18c0-1-3-1-3-8M10 20h4" />
    </svg>
    {notifications.unreadCount > 0 && <span className={styles.badge}>{notifications.unreadCount > 99 ? "99+" : notifications.unreadCount}</span>}
  </button>;
}
