
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { portalRequest, formatTime12h } from "@/lib/portalClient";
import { appointmentStatusLabel } from "@/lib/appointmentStatusLabels";

type Consultation = {
  id: string;
  appointmentId: string;
  appointmentNumber: number;
  bookingReference: string;
  appointmentStatus: string;
  sessionType: string;
  sessionDate: string;
  sessionStartTime: string;
  roomName: string;
  doctorName: string;
  doctorSlmcNumber: string;
  doctorQualifications: string;
  specialisationName: string;
  patientName: string;
  reasonForVisit: string;
  diagnosis: string;
  advice: string;
  prescription: string;
  readOnly: boolean;
  startedAt: string | null;
  endedAt: string | null;
  updatedAt: string | null;
};

export default function PostVisitPage() {
  const params = useParams();
  const router = useRouter();

  const appointmentId = params.appointmentId as string;

  const [consultation, setConsultation] =
    useState<Consultation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadConsultation() {
      try {
        setLoading(true);
        setError("");

        const data = await portalRequest<Consultation>(
          `/consultations/appointments/${appointmentId}`
        );

        setConsultation(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load consultation summary."
        );
      } finally {
        setLoading(false);
      }
    }

    if (appointmentId) {
      loadConsultation();
    }
  }, [appointmentId]);

  function formatDate(value: string) {
    if (!value) return "—";

    return new Date(value + "T00:00:00").toLocaleDateString(
      "en-LK",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  }

  if (loading) {
    return (
      <main className="tile">
        <p>Loading consultation summary...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="tile">
        <h1>Unable to Load Consultation</h1>
        <p style={{ color: "red" }}>{error}</p>

        <button onClick={() => router.back()}>
          Go Back
        </button>
      </main>
    );
  }

  if (!consultation) {
    return (
      <main className="tile">
        <h1>Consultation Not Found</h1>
      </main>
    );
  }

  return (
    <main>
      <section className="hero">
        <h1>Consultation Summary</h1>

        <p className="muted">
          Your completed consultation and prescription.
        </p>

        <Link href="/patient/appointments">
          <button type="button">Back to My Appointments</button>
        </Link>
      </section>

      <section className="tile" style={{ marginTop: 24 }}>
        <h2>{consultation.doctorName}</h2>

        <p>{consultation.specialisationName}</p>

        <p>
          <strong>SLMC Number:</strong>{" "}
          {consultation.doctorSlmcNumber}
        </p>

        <p>
          <strong>Qualifications:</strong>{" "}
          {consultation.doctorQualifications}
        </p>

        <hr />

        <p>
          <strong>Patient:</strong> {consultation.patientName}
        </p>

        <p>
          <strong>Appointment Number:</strong>{" "}
          {consultation.appointmentNumber}
        </p>

        <p>
          <strong>Booking Reference:</strong>{" "}
          {consultation.bookingReference}
        </p>

        <p>
          <strong>Date:</strong>{" "}
          {formatDate(consultation.sessionDate)}
        </p>

        <p>
          <strong>Time:</strong>{" "}
          {formatTime12h(consultation.sessionStartTime)}
        </p>

        <p>
          <strong>Session Type:</strong>{" "}
          {consultation.sessionType}
        </p>

        <p>
          <strong>Room:</strong> {consultation.roomName}
        </p>

        <p>
          <strong>Reason for Visit:</strong>{" "}
          {consultation.reasonForVisit}
        </p>
      </section>

      <section className="tile" style={{ marginTop: 20 }}>
        <h2>Diagnosis Summary</h2>

        <p style={{ whiteSpace: "pre-wrap" }}>
          {consultation.diagnosis || "No diagnosis recorded."}
        </p>

        <hr />

        <h2>Medical Advice & Follow-up</h2>

        <p style={{ whiteSpace: "pre-wrap" }}>
          {consultation.advice || "No medical advice recorded."}
        </p>
      </section>

      <section className="tile" style={{ marginTop: 20 }}>
        <h2>Prescription (Rx)</h2>

        <p style={{ whiteSpace: "pre-wrap" }}>
          {consultation.prescription || "No prescription recorded."}
        </p>
      </section>

      <section
        className="tile"
        style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap" }}
      >
        <button
          type="button"
          onClick={() => window.print()}
        >
          Print Consultation / Prescription
        </button>

        <Link
          href={`/patient/appointments/${appointmentId}/rating`}
        >
          <button type="button">
            Rate Doctor
          </button>
        </Link>
      </section>

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }

          button,
          a {
            display: none !important;
          }

          .hero {
            margin-bottom: 15px;
          }

          .tile {
            break-inside: avoid;
            box-shadow: none !important;
          }
        }
      `}</style>
    </main>
  );
}
