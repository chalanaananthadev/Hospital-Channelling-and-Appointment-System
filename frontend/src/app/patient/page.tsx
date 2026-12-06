
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { portalRequest } from "@/lib/portalClient";

interface PatientAppointment {
  id: string;
  bookingReference: string;
  appointmentNumber: number;
  doctorName: string;
  specialisationName: string;
  sessionDate: string;
  startTime: string;
  estimatedTime: string;
  appointmentType: "PHYSICAL" | "ONLINE";
  fee: number;
  roomName: string;
  nowServing: number | null;
  status: string;
  paymentStatus: string;
}

export default function PatientHome() {
  const [appointments, setAppointments] = useState<
    PatientAppointment[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load logged-in patient's appointments.
  useEffect(() => {
    let active = true;

    async function loadAppointments() {
      setLoading(true);
      setError("");

      try {
        const data = await portalRequest<PatientAppointment[]>(
          "/patient/appointments"
        );

        if (active) {
          setAppointments(data);
        }
      } catch (err) {
        console.error("Appointment loading error:", err);

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load appointments."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAppointments();

    return () => {
      active = false;
    };
  }, []);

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
    <main>
      <section className="hero">
        <h1>Welcome to MediChannel</h1>

        <p className="muted">
          Manage your appointments and healthcare records
          from one place.
        </p>
      </section>

      {/* Dashboard statistics */}

      <section className="grid" style={{ marginTop: 24 }}>

        <article className="tile">
  <h3>Total Appointments</h3>

  <h1>{loading ? "..." : totalCount}</h1>

  <p className="muted">
    All your appointments
  </p>
</article>
        <article className="tile">
          <h3>My Appointments</h3>

          <h1>{loading ? "..." : activeCount}</h1>

          <p className="muted">
            Your active appointments
          </p>
        </article>

        <article className="tile">
          <h3>Completed Visits</h3>

          <h1>{loading ? "..." : completedCount}</h1>

          <p className="muted">
            Your completed consultations
          </p>
        </article>

        <article className="tile">
          <h3>Cancelled Appointments</h3>

          <h1>{loading ? "..." : cancelledCount}</h1>

          <p className="muted">
            Your cancelled appointments
          </p>
        </article>
      </section>

      {error && (
        <p className="error" role="alert">
          {error}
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

            <Link href="/doctors">
              <button type="button">
                Find Doctors
              </button>
            </Link>
          </article>

          <article className="tile">
            <h3>My Appointments</h3>

            <p className="muted">
              View your appointments and booking details.
            </p>

            <Link href="/patient/appointments">
              <button type="button">
                View Appointments
              </button>
            </Link>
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
