import type { PatientAppointment } from "@/types/portal";

const UPCOMING = new Set(["BOOKED", "ARRIVED", "IN_CONSULTATION"]);
const HISTORY = new Set(["COMPLETED", "CANCELLED", "NO_SHOW"]);

export function isUpcomingAppointment(appointment: PatientAppointment): boolean {
  return UPCOMING.has(appointment.status?.toUpperCase());
}

export function isHistoryAppointment(appointment: PatientAppointment): boolean {
  return HISTORY.has(appointment.status?.toUpperCase());
}

export function sortAppointmentsChronologically(a: PatientAppointment, b: PatientAppointment): number {
  const left = `${a.sessionDate}T${a.estimatedTime || a.startTime}`;
  const right = `${b.sessionDate}T${b.estimatedTime || b.startTime}`;
  return left.localeCompare(right);
}

export function upcomingAppointments(rows: PatientAppointment[]): PatientAppointment[] {
  return rows.filter(isUpcomingAppointment).sort(sortAppointmentsChronologically);
}

export function pastAppointments(rows: PatientAppointment[]): PatientAppointment[] {
  return rows
    .filter(isHistoryAppointment)
    .sort((a, b) => sortAppointmentsChronologically(b, a));
}

/** Matches existing cancel API: BOOKED only. */
export function canCancelAppointment(appointment: PatientAppointment): boolean {
  return appointment.status === "BOOKED";
}

export function patientsBeforeLabel(value: number | null | undefined): string {
  if (value === null || value === undefined) return "Queue position updating…";
  if (value <= 0) return "You are next in line";
  if (value === 1) return "1 patient ahead of you";
  return `${value} patients ahead of you`;
}