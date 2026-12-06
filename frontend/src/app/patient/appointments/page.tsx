
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { portalRequest } from "@/lib/portalClient";
import type { PatientAppointment } from "@/types/portal";

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<PatientAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadAppointments() {
    try {
      setLoading(true);
      setError("");

      const data = await portalRequest<PatientAppointment[]>(
        "/patient/appointments"
      );
      console.log("APPOINTMENTS RESPONSE:", data);
      setAppointments(data);
      
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load appointments"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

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
    <main>
      <section className="hero">
        <h1>My Appointments</h1>

        <p className="muted">
          View and manage your bookings.
        </p>

        <Link href="/patient">
          <button type="button">Back to Dashboard</button>
        </Link>
      </section>

      <section style={{ marginTop: 24 }}>
        {success && (
          <article className="tile">
            <p style={{ color: "green" }}>{success}</p>
          </article>
        )}

        {error && (
          <article className="tile">
            <p style={{ color: "red" }}>{error}</p>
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
          <div className="grid">
            {appointments.map((appointment) => (
              <article className="tile" key={appointment.appointmentId}>
                <h2>{appointment.doctorName}</h2>

                <p className="muted">
                  {appointment.specialisationName}
                </p>

                <hr />

                <p>
                  <strong>Booking Reference:</strong>{" "}
                  {appointment.bookingReference}
                </p>

                <p>
                  <strong>Appointment Number:</strong>{" "}
                  {appointment.appointmentNumber}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {formatDate(appointment.sessionDate)}
                </p>

                <p>
                  <strong>Start Time:</strong>{" "}
                  {formatTime(appointment.startTime)}
                </p>

                <p>
                  <strong>Estimated Time:</strong>{" "}
                  {formatTime(appointment.estimatedTime)}
                </p>

                <p>
                  <strong>Session Type:</strong>{" "}
                  {appointment.sessionType}
                </p>

                <p>
                  <strong>Room:</strong>{" "}
                  {appointment.roomName}
                </p>

                <p>
                  <strong>Fee:</strong>{" "}
                  {formatMoney(appointment.fee)}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {appointment.status.replaceAll("_", " ")}
                </p>

                <p>
                  <strong>Payment:</strong>{" "}
                  {appointment.paymentStatus}
                </p>

                <p>
                  <strong>Now Serving:</strong>{" "}
                  {appointment.nowServing ?? "Not started"}
                </p>

                {appointment.status === "BOOKED" && (
                  <button
                    type="button"
                    onClick={() => handleCancel(appointment.appointmentId)}
                    disabled={cancellingId !== null}
                    style={{ background: "#dc2626", marginTop: 12 }}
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
