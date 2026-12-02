
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { PatientAppointment } from "@/types/portal";

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<PatientAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAppointments() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "/api/proxy/patient/appointments",
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load appointments"
          );
        }

        setAppointments(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    loadAppointments();
  }, []);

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
    return `LKR ${value.toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  return (
    <main>
      <section className="hero">
        <h1>My Appointments</h1>
        <p className="muted">
          View your bookings and appointment details.
        </p>
        <Link href="/patient">
          <button type="button">Back to Dashboard</button>
        </Link>
      </section>

      <section style={{ marginTop: 24 }}>
        {loading && (
          <article className="tile">
            <p>Loading your appointments...</p>
          </article>
        )}

        {error && (
          <article className="tile">
            <p style={{ color: "red" }}>{error}</p>
          </article>
        )}

        {!loading && !error && appointments.length === 0 && (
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

        {!loading && !error && appointments.length > 0 && (
          <div className="grid">
            {appointments.map((appointment) => (
              <article
                className="tile"
                key={appointment.appointmentId}
              >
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
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
