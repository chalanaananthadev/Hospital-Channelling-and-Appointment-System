"use client";
import { useNotifications } from "./NotificationProvider";
import Link from "next/link";
import { notificationHref } from "@/lib/notifications";
import { alertDate, recentNotifications } from "@/lib/patientDashboard";
import dashboardStyles from "./patient-dashboard.module.css";
import { isTerminalAppointment, notificationTone } from "@/lib/uiPresentation";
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

/** Member 4 UI: saved history, including read items; never creates a subscription. */
export function RecentAlerts() {
  const alerts = useNotifications();
  const recent = recentNotifications(alerts.items);
  return <section className={dashboardStyles.panel} aria-label="Recent alerts">
    <div className={dashboardStyles.panelHeading}><div><span className={dashboardStyles.eyebrow}>Appointment updates</span><h2>Recent alerts</h2></div>
      <button className={dashboardStyles.textButton} type="button" onClick={alerts.openDrawer}>View all</button></div>
    <div className={dashboardStyles.panelBody}>
    {alerts.error && <p role="alert" className={dashboardStyles.error}>{alerts.error} {recent.length > 0 && "Showing last saved alerts."}</p>}
    {!alerts.hasLoaded && !alerts.error ? <p role="status">Loading recent alerts…</p>
      : !recent.length ? <p className={dashboardStyles.empty}>{alerts.error ? "Alerts are temporarily unavailable." : "No alerts yet. Appointment updates will appear here."}</p>
      : <ul className={dashboardStyles.list}>{recent.map(item => <li key={item.id} className={`${dashboardStyles.alertItem} ${!item.read ? dashboardStyles.unread : ""}`}>
        <div className={dashboardStyles.alertHeading}><strong>{item.title}</strong><span className={dashboardStyles.readState}>{item.read ? "Read" : "Unread"}</span></div>
        <p>{item.body}</p><time dateTime={item.createdAt}>{alertDate(item.createdAt)} · Asia/Colombo</time>
        <Link className={dashboardStyles.alertLink} href={notificationHref(item)}>View appointment →</Link>
      </li>)}</ul>}
    </div>
    <p className={`${dashboardStyles.panelFooter} ${dashboardStyles.hint}`}>
      Use the bell icon in the header for the full notification list.
    </p>
  </section>;
}
export function AppointmentAlerts({ appointmentId, sessionId, appointmentStatus }: { appointmentId: string; sessionId: string; appointmentStatus?: string }) {
  const notifications = useNotifications();
  const item = notifications.items.find(row => !row.read && (row.appointmentId === appointmentId || (!row.appointmentId && row.sessionId === sessionId)));
  if (!item) return null;
  const historical = appointmentStatus ? isTerminalAppointment(appointmentStatus) : false;
  return <aside className={styles.context} data-tone={historical ? "history" : notificationTone(item.type)} aria-label="Appointment alert">
    {historical && <span className={styles.eyebrow}>EARLIER UPDATE · APPOINTMENT CLOSED</span>}
    <strong>{item.title}</strong><p>{item.body}</p><time dateTime={item.createdAt}>{alertDate(item.createdAt)} · Asia/Colombo</time>
    <button type="button" onClick={() => { void notifications.markRead(item.id); }} disabled={notifications.marking.includes(item.id)}>Mark as read</button></aside>;
}
