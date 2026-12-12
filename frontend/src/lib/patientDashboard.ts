import type { PatientAppointment } from "../types/portal";
import type { UserNotification } from "../types/realtime";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Visits currently in consultation (online chat or hospital). */
export function activeConsultationsNow(appointments: PatientAppointment[]) {
  return appointments
    .filter((row) => row.status === "IN_CONSULTATION" && UUID.test(row.appointmentId))
    .sort((a, b) =>
      `${a.sessionDate}T${a.estimatedTime}`.localeCompare(`${b.sessionDate}T${b.estimatedTime}`)
    );
}

/** @deprecated use activeConsultationsNow */
export function activeOnlineConsultations(appointments: PatientAppointment[]) {
  return activeConsultationsNow(appointments).filter((row) => row.sessionType === "ONLINE");
}

export function consultationHref(appointmentId: string) {
  if (!UUID.test(appointmentId)) throw new Error("Invalid appointment ID");
  return `/patient/appointments?chat=${appointmentId}#appointment-${appointmentId}`;
}

export function requestedConsultation(search: string): string | null {
  const id = new URLSearchParams(search).get("chat");
  return id && UUID.test(id) ? id : null;
}

export function recentNotifications(items: UserNotification[]) {
  return [...items].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
    || a.id.localeCompare(b.id)).slice(0, 3);
}

export function alertDate(value: string) {
  return new Date(value).toLocaleString("en-LK", { timeZone: "Asia/Colombo",
    day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: true });
}
