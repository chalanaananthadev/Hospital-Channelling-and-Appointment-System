"use client";

import Link from "next/link";
import type { PatientAppointment } from "@/types/portal";
import { upcomingAppointments } from "@/lib/patientAppointments";
import { PatientAppointmentCard } from "@/components/patient/PatientAppointmentCard";
import ui from "@/components/realtime/proposal-ui.module.css";

export function UpcomingAppointmentsPanel({
  appointments,
  loading,
  identityVersion,
  refreshState,
  limit
}: {
  appointments: PatientAppointment[];
  loading: boolean;
  identityVersion: number;
  refreshState?: {
    syncing: boolean;
    error: string | null;
    lastSyncedAt: number | null;
    refresh: () => void;
  };
  limit?: number;
}) {
  const upcoming = upcomingAppointments(appointments);
  const visible = limit ? upcoming.slice(0, limit) : upcoming;

  if (loading) {
    return (
      <section className="ds-card" aria-busy="true">
        <p className="muted">Loading your upcoming visits…</p>
      </section>
    );
  }

  if (upcoming.length === 0) {
    return (
      <section className="ds-card" aria-live="polite">
        <h2 className="ds-card-title">Upcoming appointments</h2>
        <p className="muted">
          You have no upcoming appointments. Find a doctor to book your next visit.
        </p>
        <Link className="ds-btn ds-btn-primary" href="/doctors" style={{ marginTop: 12, display: "inline-flex" }}>
          Find a doctor
        </Link>
      </section>
    );
  }

  return (
    <section aria-labelledby="upcoming-visits-heading">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
        <h2 id="upcoming-visits-heading" className="ds-card-title" style={{ margin: 0 }}>
          Upcoming appointments
        </h2>
        {limit && upcoming.length > limit && (
          <Link href="/patient/appointments">View all ({upcoming.length})</Link>
        )}
      </div>
      <div className={ui.cards}>
        {visible.map((appointment) => (
          <PatientAppointmentCard
            key={appointment.appointmentId}
            appointment={appointment}
            identityVersion={identityVersion}
            refreshState={refreshState}
            compact
          />
        ))}
      </div>
    </section>
  );
}