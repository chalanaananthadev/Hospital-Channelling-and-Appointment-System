
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { portalRequest } from "@/lib/portalClient";
import type { PatientAppointment } from "@/types/portal";
import {
  ActiveConsultations,
  ConnectionIndicator,
  RecentAlerts,
  useRealtime,
  useSessionRefresh
} from "@/components/realtime";
import { UpcomingAppointmentsPanel } from "@/components/patient/UpcomingAppointmentsPanel";
import { upcomingAppointments } from "@/lib/patientAppointments";
import styles from "@/components/realtime/patient-dashboard.module.css";
import { UiIcon } from "@/components/realtime/UiIcon";

export default function PatientHome() {
  const [snapshot, setSnapshot] = useState<{
    owner: string;
    version: number;
    rows: PatientAppointment[];
  } | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { userId, identityVersion } = useRealtime();
  const appointments =
    snapshot?.owner === userId && snapshot?.version === identityVersion
      ? snapshot.rows
      : [];

  const live = useSessionRefresh({
    allSessions: true,
    enabled: Boolean(userId),
    refresh: async (signal) => {
      try {
        const data = await portalRequest<PatientAppointment[]>("/patient/appointments", {
          signal
        });
        if (!signal.aborted && userId) {
          setSnapshot({ owner: userId, version: identityVersion, rows: data });
          setError("");
        }
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }
  });

  const waitingForSnapshot =
    loading ||
    Boolean(
      userId &&
        (!snapshot || snapshot.owner !== userId || snapshot.version !== identityVersion) &&
        !live.error
    );

  useEffect(() => {
    if (!userId) setSnapshot(null);
    if (!userId && identityVersion > 0) {
      setLoading(false);
      setError("Please sign in to view appointments.");
    }
  }, [userId, identityVersion]);

  const upcoming = upcomingAppointments(appointments);
  const upcomingCount = upcoming.length;
  const completedCount = appointments.filter(
    (a) => a.status?.toUpperCase() === "COMPLETED"
  ).length;
  const cancelledCount = appointments.filter((a) =>
    ["CANCELLED", "CANCELED"].includes(a.status?.toUpperCase())
  ).length;
  const totalCount = appointments.length;

  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroTop}>
          <span className={styles.heroKicker}>Lanka Care · Patient portal</span>
          <div className={styles.heroLive}>
            <ConnectionIndicator
              syncing={live.syncing}
              error={Boolean(live.error)}
              lastSyncedAt={live.lastSyncedAt}
            />
          </div>
        </div>
        <h1>Your care dashboard</h1>
        <p className={styles.heroLead}>
          Upcoming visits, live queue position, alerts, and visit summaries — updated when you are signed in.
        </p>
        <div className={styles.heroActions}>
          <Link href="/doctors" className="ds-btn ds-btn-primary">
            Find a doctor
          </Link>
          <Link href="/patient/appointments" className="ds-btn ds-btn-secondary">
            All appointments
          </Link>
        </div>
      </section>

      <section className={styles.stats} aria-label="Visit summary">
        <article className={styles.stat}>
          <h3>
            <UiIcon name="ticket" /> Upcoming visits
          </h3>
          <strong>{waitingForSnapshot ? "…" : upcomingCount}</strong>
          <p className="muted">Booked, waiting, or in consultation</p>
        </article>
        <article className={styles.stat}>
          <h3>
            <UiIcon name="check" /> Completed
          </h3>
          <strong>{waitingForSnapshot ? "…" : completedCount}</strong>
          <p className="muted">Past consultations</p>
        </article>
        <article className={styles.stat}>
          <h3>
            <UiIcon name="calendar" /> Cancelled
          </h3>
          <strong>{waitingForSnapshot ? "…" : cancelledCount}</strong>
          <p className="muted">Cancelled bookings</p>
        </article>
        <article className={styles.stat}>
          <h3>
            <UiIcon name="calendar" /> All bookings
          </h3>
          <strong>{waitingForSnapshot ? "…" : totalCount}</strong>
          <p className="muted">Full history</p>
        </article>
      </section>

      {userId && (
        <div className={styles.sectionGap}>
          <UpcomingAppointmentsPanel
            appointments={appointments}
            loading={waitingForSnapshot && !live.error}
            identityVersion={identityVersion}
            refreshState={live}
            limit={2}
          />
        </div>
      )}

      {userId && (
        <div className={styles.overview}>
          <ActiveConsultations
            appointments={appointments}
            loading={waitingForSnapshot && !live.error}
            unavailable={Boolean(live.error) || live.connectionStatus !== "connected"}
          />
          <RecentAlerts />
        </div>
      )}

      {(error || live.error) && (
        <p className="error" role="alert">
          {error || live.error}
        </p>
      )}

      <section className={styles.sectionBlock}>
        <h2>Quick actions</h2>
        <div className={`grid ${styles.actionGrid}`}>
          <article className="tile">
            <h3>Book a visit</h3>
            <p className="muted">Search doctors and choose an open session.</p>
            <div className={styles.tileCta}>
              <Link className="ds-btn ds-btn-primary" href="/doctors">
                Find a doctor
              </Link>
            </div>
          </article>
          <article className="tile">
            <h3>All appointments</h3>
            <p className="muted">Queue position, payment, chat, and cancellation.</p>
            <div className={styles.tileCta}>
              <Link className="ds-btn ds-btn-secondary" href="/patient/appointments">
                View appointments
              </Link>
            </div>
          </article>
          <article className="tile">
            <h3>After your visit</h3>
            <p className="muted">Read your summary, prescription, and leave feedback.</p>
            <div className={styles.tileCta}>
              <Link className="ds-btn ds-btn-secondary" href="/patient/appointments">
                Open visit history
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}