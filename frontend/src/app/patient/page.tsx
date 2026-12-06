
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { portalRequest } from "@/lib/portalClient";
import type { PatientAppointment } from "@/types/portal";
import { ActiveConsultations, ConnectionIndicator, RecentAlerts, useRealtime, useSessionRefresh } from "@/components/realtime";
import styles from "@/components/realtime/patient-dashboard.module.css";
import { UiIcon } from "@/components/realtime/UiIcon";


export default function PatientHome() {
  const [snapshot, setSnapshot] = useState<{ owner: string; version: number; rows: PatientAppointment[] } | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { userId, identityVersion } = useRealtime();
  // Member 4 UI: never paint another identity's consultation shortcut or totals.
  const appointments = snapshot?.owner === userId && snapshot?.version === identityVersion ? snapshot.rows : [];
  // Member 4 integration: reload summary data after a committed session change or reconnect.
  const live = useSessionRefresh({ allSessions: true, enabled: Boolean(userId), refresh: async signal => {
    try {
      const data = await portalRequest<PatientAppointment[]>("/patient/appointments", { signal });
      if (!signal.aborted && userId) { setSnapshot({ owner: userId, version: identityVersion, rows: data }); setError(""); }
    } finally { if (!signal.aborted) setLoading(false); }
  }});
  const waitingForSnapshot = loading || Boolean(userId && (!snapshot || snapshot.owner !== userId || snapshot.version !== identityVersion) && !live.error);
  useEffect(() => {
    if (!userId) setSnapshot(null);
    if (!userId && identityVersion > 0) { setLoading(false); setError("Please sign in to view appointments."); }
  }, [userId, identityVersion]);
  // Calculate appointment statistics.

  const totalCount = appointments.length;
  const completedCount = appointments.filter(
    (appointment) =>
      appointment.status?.toUpperCase() === "COMPLETED"
  ).length;

  const cancelledCount = appointments.filter((appointment) =>
    ["CANCELLED", "CANCELED"].includes(
      appointment.status?.toUpperCase()
    )
  ).length;

const activeCount = appointments.filter(
  (appointment) =>
    ["BOOKED", "ARRIVED", "IN_CONSULTATION"].includes(
      appointment.status?.toUpperCase()
    )
).length;

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.eyebrow}>LANKA CARE · PATIENT DASHBOARD</span>
        <h1>Welcome to MediChannel</h1>
        <ConnectionIndicator syncing={live.syncing} error={Boolean(live.error)} lastSyncedAt={live.lastSyncedAt} />

        <p className="muted">
          Manage your appointments and healthcare records
          from one place.
        </p>
      </section>

      {/* Dashboard statistics */}

      <section className={styles.stats} aria-label="Appointment statistics">

        <article className={styles.stat}>
  <h3><UiIcon name="calendar" /> Total Appointments</h3>

  <strong>{waitingForSnapshot ? "..." : totalCount}</strong>

  <p className="muted">
    All your appointments
  </p>
</article>
        <article className={styles.stat}>
          <h3><UiIcon name="ticket" /> My Appointments</h3>

          <strong>{waitingForSnapshot ? "..." : activeCount}</strong>

          <p className="muted">
            Your active appointments
          </p>
        </article>

        <article className={styles.stat}>
          <h3><UiIcon name="check" /> Completed Visits</h3>

          <strong>{waitingForSnapshot ? "..." : completedCount}</strong>

          <p className="muted">
            Your completed consultations
          </p>
        </article>

        <article className={styles.stat}>
          <h3><UiIcon name="calendar" /> Cancelled Appointments</h3>

          <strong>{waitingForSnapshot ? "..." : cancelledCount}</strong>

          <p className="muted">
            Your cancelled appointments
          </p>
        </article>
      </section>

      {/* Member 4 UI: shared private state; owner booking/clinical actions remain below. */}
      {userId && <div className={styles.overview}>
        <ActiveConsultations appointments={appointments} loading={waitingForSnapshot && !live.error}
          unavailable={Boolean(live.error) || live.connectionStatus !== "connected"} />
        <RecentAlerts />
      </div>}

      {(error || live.error) && (
        <p className="error" role="alert">
          {error || live.error}
        </p>
      )}

      {/* Quick actions */}
      <section style={{ marginTop: 32 }}>
        <h2>Quick Actions</h2>

        <div className="grid">
          <article className="tile">
            <h3>Find a Doctor</h3>

            <p className="muted">
              Search doctors and view available sessions.
            </p>

            <Link className={styles.primaryLink} href="/doctors">Find Doctors →</Link>
          </article>

          <article className="tile">
            <h3>My Appointments</h3>

            <p className="muted">
              View your appointments and booking details.
            </p>

            <Link className={styles.primaryLink} href="/patient/appointments">View Appointments →</Link>
          </article>

          <article className="tile">
            <h3>Post-Visit Records</h3>

            <p className="muted">
              View consultation summaries and prescriptions.
            </p>

            <Link href="/patient/appointments">
  <button type="button">
    View Post-Visit Records
  </button>
</Link>
          </article>
        </div>
      </section>

      {/* Information */}
      <section style={{ marginTop: 32 }}>
        <article className="tile">
          <h2>Patient Portal</h2>

          <p className="muted">
            Welcome to your personal healthcare portal.
            You can search doctors, book appointments,
            and manage your healthcare appointments
            from one place.
          </p>
        </article>
      </section>
    </main>
  );
}
