import type { MonitorSession, NotificationType } from "../types/realtime";
export const isTerminalAppointment = (status: string) => ["COMPLETED", "CANCELLED", "NO_SHOW"].includes(status);
/** Member 4 presentation: retain the owner's DTO count contract for other consumers. */
export function activeAppointmentCount(sessionStatus: string, queue: ReadonlyArray<{ status: string }>) {
  if (["COMPLETED", "CANCELLED"].includes(sessionStatus)) return 0;
  return queue.filter(appointment => !isTerminalAppointment(appointment.status)).length;
}
export function doctorServingNumber(sessionStatus: string, appointment: { appointmentNumber: number } | null) {
  return sessionStatus === "IN_PROGRESS" && appointment ? appointment.appointmentNumber : null;
}
export function notificationTone(type: NotificationType) {
  return type === "SESSION_CANCELLED" ? "danger" : type === "SESSION_DELAYED" ? "warning"
    : type === "CONSULTATION_STARTED" ? "success" : "info";
}
export function monitorSummary(rows: MonitorSession[]) {
  const current = rows.filter(row => !["COMPLETED", "CANCELLED"].includes(row.status));
  return { active: rows.filter(row => row.status === "IN_PROGRESS").length,
    waiting: current.reduce((sum, row) => sum + row.waiting, 0),
    available: current.reduce((sum, row) => sum + row.numbersLeft, 0),
    delayed: current.filter(row => row.delayMinutes > 0).length };
}
/** Observed snapshot changes only; no invented audit/event history or patient data. */
export function monitorChanges(before: MonitorSession[], after: MonitorSession[]) {
  const old = new Map(before.map(row => [row.sessionId, row]));
  return after.flatMap(row => {
    const previous = old.get(row.sessionId);
    if (!previous) return [`${row.doctorName}: session added to this view`];
    const changes = [];
    if (previous.status !== row.status) changes.push(`status ${row.status.replaceAll("_", " ")}`);
    if (previous.nowServing !== row.nowServing) changes.push(`serving ${row.nowServing == null ? "—" : `#${row.nowServing}`}`);
    if (previous.delayMinutes !== row.delayMinutes) changes.push(`delay ${row.delayMinutes} min`);
    if (previous.waiting !== row.waiting) changes.push(`${row.waiting} ready / waiting`);
    if (previous.numbersLeft !== row.numbersLeft) changes.push(`${row.numbersLeft} numbers available`);
    return changes.length ? [`${row.doctorName}: ${changes.join(" · ")}`] : [];
  });
}
