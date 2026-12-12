
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { portalRequest } from "@/lib/portalClient";
import type { PatientAppointment } from "@/types/portal";
import { ConnectionIndicator, useRealtime, useSessionRefresh } from "@/components/realtime";
import { AlertBanner } from "@/components/portal/FeedbackStates";
import { PatientAppointmentCard } from "@/components/patient/PatientAppointmentCard";
import {
  pastAppointments,
  upcomingAppointments
} from "@/lib/patientAppointments";
import { requestedConsultation } from "@/lib/patientDashboard";
import ui from "@/components/realtime/proposal-ui.module.css";

export default function MyAppointmentsPage() {
  const [snapshot, setSnapshot] = useState<{
    owner: string;
    version: number;
    rows: PatientAppointment[];
  } | null>(null);
  const [requestedChat, setRequestedChat] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { userId, identityVersion } = useRealtime();
  const appointments =
    snapshot?.owner === userId && snapshot?.version === identityVersion
      ? snapshot.rows
      : [];

  useEffect(() => {
    const readIntent = () =>
      setRequestedChat(requestedConsultation(window.location.search));
    readIntent();
    window.addEventListener("popstate", readIntent);
    return () => window.removeEventListener("popstate", readIntent);
  }, []);

  async function loadAppointments(signal?: AbortSignal, background = false) {
    try {
      if (!background) setLoading(true);
      setError("");

      const data = await portalRequest<PatientAppointment[]>("/patient/appointments", {
        signal
      });
      if (signal?.aborted) return;
      if (userId) setSnapshot({ owner: userId, version: identityVersion, rows: data });
    } catch (err) {
      if (signal?.aborted) return;
      if (background) throw err;
      setError(err instanceof Error ? err.message : "Failed to load appointments");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  const live = useSessionRefresh({
    allSessions: true,
    enabled: Boolean(userId),
    refresh: (signal) => loadAppointments(signal, true)
  });

  useEffect(() => {
    if (!userId) setSnapshot(null);
    if (!userId && identityVersion > 0) setRequestedChat(null);
    if (!userId && identityVersion > 0) {
      setLoading(false);
      setError("Please sign in to view appointments.");
    }
  }, [userId, identityVersion]);

  async function handleCancel(appointmentId: string) {
    const confirmed = window.confirm(
      "Cancel this appointment? You can book another visit from Find a Doctor."
    );
    if (!confirmed) return;

    try {
      setCancellingId(appointmentId);
      setError("");
      setSuccess("");

      await portalRequest<string>(`/patient/appointments/${appointmentId}/cancel`, {
        method: "PATCH"
      });

      setSuccess("Your appointment was cancelled.");
      await loadAppointments();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to cancel appointment");
    } finally {
      setCancellingId(null);
    }
  }

  const upcoming = upcomingAppointments(appointments);
  const history = pastAppointments(appointments);

  return (
    <main id="main-content" className={ui.page}>
      <section className={ui.hero}>
        <span className={ui.eyebrow}>YOUR CARE · APPOINTMENTS</span>
        <h1>My appointments</h1>
        <ConnectionIndicator
          syncing={live.syncing}
          error={Boolean(live.error)}
          lastSyncedAt={live.lastSyncedAt}
        />
        <p className="muted">
          Booking reference, appointment number, queue, payment, and visit actions for each booking.
        </p>
        <Link className={ui.back} href="/patient">
          ← Back to dashboard
        </Link>
      </section>

      <section style={{ marginTop: 24 }}>
        {success && (
          <AlertBanner tone="success" message={success} onDismiss={() => setSuccess("")} />
        )}
        {(error || live.error) && (
          <AlertBanner
            tone="error"
            message={error || live.error || "Something went wrong"}
            onDismiss={() => setError("")}
          />
        )}

        {loading && (
          <article className="tile">
            <p className="muted">Loading your appointments…</p>
          </article>
        )}

        {!loading && appointments.length === 0 && !error && !live.error && (
          <article className="ds-card">
            <h2 className="ds-card-title">No appointments yet</h2>
            <p className="muted">
              You have not booked a visit yet. Search for a doctor and choose an available session.
            </p>
            <Link className="ds-btn ds-btn-primary" href="/doctors" style={{ marginTop: 12, display: "inline-flex" }}>
              Find a doctor
            </Link>
          </article>
        )}

        {!loading && upcoming.length > 0 && (
          <>
            <h2 style={{ marginBottom: 12 }}>Upcoming</h2>
            <div className={ui.cards}>
              {upcoming.map((appointment) => (
                <PatientAppointmentCard
                  key={appointment.appointmentId}
                  appointment={appointment}
                  identityVersion={identityVersion}
                  requestedChatId={requestedChat}
                  refreshState={live}
                  onCancel={handleCancel}
                  cancelling={cancellingId === appointment.appointmentId}
                />
              ))}
            </div>
          </>
        )}

        {!loading && appointments.length > 0 && upcoming.length === 0 && (
          <article className="ds-card" style={{ marginBottom: 20 }}>
            <h2 className="ds-card-title">No upcoming appointments</h2>
            <p className="muted">
              You have no upcoming appointments. Find a doctor to book your next visit.
            </p>
            <Link className="ds-btn ds-btn-primary" href="/doctors" style={{ marginTop: 12, display: "inline-flex" }}>
              Find a doctor
            </Link>
          </article>
        )}

        {!loading && history.length > 0 && (
          <>
            <h2 style={{ margin: "28px 0 12px" }}>Visit history</h2>
            <p className="muted" style={{ marginBottom: 12 }}>
              Completed, cancelled, and missed visits. Open a completed visit for summary, prescription, and feedback.
            </p>
            <div className={ui.cards}>
              {history.map((appointment) => (
                <PatientAppointmentCard
                  key={appointment.appointmentId}
                  appointment={appointment}
                  identityVersion={identityVersion}
                  compact
                />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}