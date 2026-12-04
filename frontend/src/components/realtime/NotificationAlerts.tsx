"use client";
import { useNotifications } from "./NotificationProvider";
import styles from "./notifications.module.css";

export function NotificationSummary() {
  const notifications = useNotifications();
  if (!notifications.hasLoaded || !notifications.unreadCount) return null;
  return <section className={styles.summary} aria-label="Appointment alert summary">
    <div><span className={styles.eyebrow}>APPOINTMENT UPDATES</span><strong>{notifications.unreadCount} unread notification{notifications.unreadCount === 1 ? "" : "s"}</strong>
      <p>{notifications.items.find(item => !item.read)?.title ?? "Open notifications to review your updates."}</p></div>
    <button type="button" onClick={notifications.openDrawer}>Review updates →</button>
  </section>;
}
export function AppointmentAlerts({ appointmentId, sessionId }: { appointmentId: string; sessionId: string }) {
  const notifications = useNotifications();
  const item = notifications.items.find(row => !row.read && (row.appointmentId === appointmentId || (!row.appointmentId && row.sessionId === sessionId)));
  if (!item) return null;
  return <aside className={styles.context} aria-label="Appointment alert"><strong>{item.title}</strong><p>{item.body}</p>
    <button type="button" onClick={() => { void notifications.markRead(item.id); }} disabled={notifications.marking.includes(item.id)}>Mark as read</button></aside>;
}
