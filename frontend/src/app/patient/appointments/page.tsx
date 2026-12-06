
"use client";

import { ConsultationChatEntry } from "@/components/realtime";
import { useEffect, useState } from "react";
import Link from "next/link";
import { portalRequest } from "@/lib/portalClient";
import type { PatientAppointment } from "@/types/portal";
import { AppointmentAlerts, ConnectionIndicator, LiveQueueIndicator, useRealtime, useSessionRefresh } from "@/components/realtime";
import notificationStyles from "@/components/realtime/notifications.module.css";
import { StatusPill } from "@/components/realtime/StatusPill";
import { UiIcon } from "@/components/realtime/UiIcon";
import ui from "@/components/realtime/proposal-ui.module.css";
import { requestedConsultation } from "@/lib/patientDashboard";

export default function MyAppointmentsPage() {
  const [snapshot, setSnapshot] = useState<{ owner: string; version: number; rows: PatientAppointment[] } | null>(null);
  const [requestedChat, setRequestedChat] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { userId, identityVersion } = useRealtime();
  const appointments = snapshot?.owner === userId && snapshot?.version === identityVersion ? snapshot.rows : [];
  useEffect(() => {
    // Read after mount to preserve static rendering; the owned list validates the URL intent.
    const readIntent = () => setRequestedChat(requestedConsultation(window.location.search));
    readIntent(); window.addEventListener("popstate", readIntent);
    return () => window.removeEventListener("popstate", readIntent);
  }, []);

  async function loadAppointments(signal?: AbortSignal, background = false) {
    try {
      if (!background) setLoading(true);
      setError("");

      const data = await portalRequest<PatientAppointment[]>(
        "/patient/appointments", { signal }
      );
      if (signal?.aborted) return;
      if (userId) setSnapshot({ owner: userId, version: identityVersion, rows: data });
      
    } catch (err) {
      if (signal?.aborted) return;
      if (background) throw err;
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load appointments"
      );
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  // Member 4 integration: refresh this user's list on session updates/reconnect; keep cancellation flow below.
  const live = useSessionRefresh({ allSessions: true, enabled: Boolean(userId),
    refresh: signal => loadAppointments(signal, true) });
  useEffect(() => {
    if (!userId) setSnapshot(null);
    if (!userId && identityVersion > 0) setRequestedChat(null);
    if (!userId && identityVersion > 0) { setLoading(false); setError("Please sign in to view appointments."); }
  }, [userId, identityVersion]);

  async function handleCancel(appointmentId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(appointmentId);
      setError("");
      setSuccess("");

      await portalRequest<string>(
        `/patient/appointments/${appointmentId}/cancel`,
        {
          method: "PATCH",
        }
      );

      setSuccess("Appointment cancelled successfully.");

      await loadAppointments();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to cancel appointment"
      );
    } finally {
      setCancellingId(null);
    }
  }

  function formatDate(value: string) {
    return new Date(value + "T00:00:00").toLocaleDateString(
      "en-LK",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  }

  function formatTime(value: string) {
    const [hours, minutes] = value.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-LK", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  function formatMoney(value: number) {
    return `LKR ${Number(value).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  return (
    <main className={ui.page}>
      <section className={ui.hero}>
        <span className={ui.eyebrow}>YOUR CARE · APPOINTMENTS</span>
        <h1>My Appointments</h1>
        <ConnectionIndicator syncing={live.syncing} error={Boolean(live.error)} lastSyncedAt={live.lastSyncedAt} />

        <p className="muted">
          View and manage your bookings.
        </p>

        <Link className={ui.back} href="/patient">← Back to Dashboard</Link>
      </section>

      <section style={{ marginTop: 24 }}>
        {success && (
          <article className="tile">
            <p style={{ color: "green" }}>{success}</p>
          </article>
        )}

        {(error || live.error) && (
          <article className="tile">
            <p style={{ color: "red" }}>{error || live.error}</p>
          </article>
        )}

        {loading && (
          <article className="tile">
            <p>Loading your appointments...</p>
          </article>
        )}

        {!loading && appointments.length === 0 && !error && (
          <article className="tile">
            <h2>No Appointments Yet</h2>

            <p className="muted">
              You haven't booked any appointments yet.
            </p>

            <Link href="/doctors">
              <button type="button">Find a Doctor</button>
            </Link>
          </article>
        )}

        {!loading && appointments.length > 0 && (
          <div className={ui.cards}>
            {appointments.map((appointment) => (
              <article className={`${ui.card} ${notificationStyles.appointmentTarget}`} key={appointment.appointmentId}
                id={`appointment-${appointment.appointmentId}`}>
                <header className={ui.cardHeader}>
                  <div><h2>{appointment.doctorName}</h2><p className={ui.sub}>{appointment.specialisationName}</p></div>
                  <span className={ui.avatar}><UiIcon name={appointment.sessionType === "ONLINE" ? "video" : "pin"} /></span>
                </header>
                <div className={ui.badges}><StatusPill value={appointment.status} /><StatusPill value={appointment.sessionType} /><StatusPill value={appointment.paymentStatus} /></div>
                <dl className={ui.details}>
                  <div className={ui.detail}><UiIcon name="ticket" /><div><dt>Your number</dt><dd>#{appointment.appointmentNumber}</dd></div></div>
                  <div className={ui.detail}><UiIcon name="calendar" /><div><dt>Appointment date</dt><dd>{formatDate(appointment.sessionDate)}</dd></div></div>
                  <div className={ui.detail}><UiIcon name="clock" /><div><dt>Start / estimated</dt><dd>{formatTime(appointment.startTime)} / {formatTime(appointment.estimatedTime)}</dd></div></div>
                  <div className={ui.detail}><UiIcon name="pin" /><div><dt>Location</dt><dd>{appointment.roomName || "Online consultation"}</dd></div></div>
                  <div className={ui.detail}><UiIcon name="wallet" /><div><dt>Consultation fee</dt><dd>{formatMoney(appointment.fee)}</dd></div></div>
                </dl>
                <p className={ui.reference}>Booking reference: {appointment.bookingReference}</p>

                {/* Member 4 integration: private context and session-specific tracking. */}
                <AppointmentAlerts appointmentId={appointment.appointmentId} sessionId={appointment.sessionId} appointmentStatus={appointment.status} />
                <LiveQueueIndicator sessionId={appointment.sessionId}
                  appointmentNumber={appointment.appointmentNumber} appointmentStatus={appointment.status}
                  patientQueue={{ sessionStatus: appointment.sessionStatus, nowServing: appointment.nowServing,
                    delayMinutes: appointment.delayMinutes, patientsBeforeMe: appointment.patientsBeforeMe,
                    sessionType: appointment.sessionType }} refreshState={live} />

                {/* Member 4 integration: online-only, appointment-scoped chat; server controls eligibility. */}
                {appointment.sessionType === "ONLINE" && <ConsultationChatEntry key={`${identityVersion}-${appointment.appointmentId}`} appointmentId={appointment.appointmentId} status={appointment.status}
                  autoOpen={requestedChat === appointment.appointmentId && appointment.status === "IN_CONSULTATION"} />}

                {appointment.status === "BOOKED" && (
                  <button
                    type="button"
                    onClick={() => handleCancel(appointment.appointmentId)}
                    disabled={cancellingId !== null}
                    className={ui.cancel}
                  >
                    {cancellingId === appointment.appointmentId
                      ? "Cancelling..."
                      : "Cancel Appointment"}
                  </button>
                )}

                {appointment.status === "COMPLETED" && (
  <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>

    <Link
      href={`/patient/appointments/${appointment.appointmentId}/post-visit`}
    >
      <button type="button">
        View Consultation Summary
      </button>
    </Link>

    <Link
      href={`/patient/appointments/${appointment.appointmentId}/rating`}
    >
      <button type="button">
        ⭐ Rate Doctor
      </button>
    </Link>

  </div>
)}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
