"use client";

import Link from "next/link";
import {
  AppointmentAlerts,
  ConsultationChatEntry,
  LiveQueueIndicator
} from "@/components/realtime";
import notificationStyles from "@/components/realtime/notifications.module.css";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { UiIcon } from "@/components/realtime/UiIcon";
import ui from "@/components/realtime/proposal-ui.module.css";
import { appointmentStatusLabel } from "@/lib/appointmentStatusLabels";
import { canCancelAppointment, isUpcomingAppointment } from "@/lib/patientAppointments";
import { formatLkr, formatTime12h } from "@/lib/portalClient";
import type { PatientAppointment } from "@/types/portal";

function formatVisitDate(value: string): string {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-LK", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

export function PatientAppointmentCard({
  appointment,
  identityVersion,
  requestedChatId,
  refreshState,
  onCancel,
  cancelling,
  compact = false
}: {
  appointment: PatientAppointment;
  identityVersion: number;
  requestedChatId?: string | null;
  refreshState?: {
    syncing: boolean;
    error: string | null;
    lastSyncedAt: number | null;
    refresh: () => void;
  };
  onCancel?: (appointmentId: string) => void;
  cancelling?: boolean;
  compact?: boolean;
}) {
  const online = appointment.sessionType === "ONLINE";
  const showQueue = isUpcomingAppointment(appointment);

  return (
    <article
      className={`${ui.card} ${notificationStyles.appointmentTarget}`}
      id={`appointment-${appointment.appointmentId}`}
    >
      <header className={ui.cardHeader}>
        <div>
          <h2>{appointment.doctorName}</h2>
          <p className={ui.sub}>{appointment.specialisationName}</p>
        </div>
        <span className={ui.avatar} aria-hidden="true">
          <UiIcon name={online ? "video" : "pin"} />
        </span>
      </header>

      <div className={ui.badges}>
        <StatusBadge value={appointment.status} />
        <StatusBadge
          value={appointment.sessionType}
          label={appointmentStatusLabel(appointment.sessionType)}
        />
        <StatusBadge
          value={appointment.paymentStatus}
          label={appointmentStatusLabel(appointment.paymentStatus)}
        />
      </div>

      <dl className={ui.details}>
        <div className={ui.detail}>
          <UiIcon name="ticket" />
          <div>
            <dt>Your appointment number</dt>
            <dd>#{appointment.appointmentNumber}</dd>
          </div>
        </div>
        <div className={ui.detail}>
          <UiIcon name="calendar" />
          <div>
            <dt>Visit date</dt>
            <dd>{formatVisitDate(appointment.sessionDate)}</dd>
          </div>
        </div>
        <div className={ui.detail}>
          <UiIcon name="clock" />
          <div>
            <dt>Estimated consultation time</dt>
            <dd>
              {formatTime12h(appointment.estimatedTime || appointment.startTime)}
              {!compact && (
                <span className="muted" style={{ display: "block", fontSize: "0.85rem" }}>
                  Session starts {formatTime12h(appointment.startTime)}
                </span>
              )}
            </dd>
          </div>
        </div>
        <div className={ui.detail}>
          <UiIcon name={online ? "video" : "pin"} />
          <div>
            <dt>Consultation type</dt>
            <dd>
              {appointmentStatusLabel(appointment.sessionType)}
              {!online && appointment.roomName && (
                <span className="muted" style={{ display: "block", fontSize: "0.85rem" }}>
                  {appointment.roomName}
                </span>
              )}
            </dd>
          </div>
        </div>
        <div className={ui.detail}>
          <UiIcon name="wallet" />
          <div>
            <dt>Fee &amp; payment</dt>
            <dd>
              {formatLkr(appointment.fee)} · {appointmentStatusLabel(appointment.paymentStatus)}
            </dd>
          </div>
        </div>
      </dl>

      <p className={ui.reference}>
        Booking reference <strong>{appointment.bookingReference}</strong>
      </p>

      {showQueue && (
        <>
          <AppointmentAlerts
            appointmentId={appointment.appointmentId}
            sessionId={appointment.sessionId}
            appointmentStatus={appointment.status}
          />
          <LiveQueueIndicator
            sessionId={appointment.sessionId}
            appointmentNumber={appointment.appointmentNumber}
            appointmentStatus={appointment.status}
            patientQueue={{
              sessionStatus: appointment.sessionStatus,
              nowServing: appointment.nowServing,
              delayMinutes: appointment.delayMinutes,
              patientsBeforeMe: appointment.patientsBeforeMe,
              sessionType: appointment.sessionType
            }}
            refreshState={refreshState}
          />
        </>
      )}

      {online && (
        <ConsultationChatEntry
          key={`${identityVersion}-${appointment.appointmentId}`}
          appointmentId={appointment.appointmentId}
          status={appointment.status}
          autoOpen={
            requestedChatId === appointment.appointmentId &&
            appointment.status === "IN_CONSULTATION"
          }
        />
      )}

      {onCancel && canCancelAppointment(appointment) && (
        <button
          type="button"
          onClick={() => onCancel(appointment.appointmentId)}
          disabled={cancelling}
          className="ds-btn ds-btn-secondary"
          style={{ marginTop: 12 }}
        >
          {cancelling ? "Cancelling…" : "Cancel appointment"}
        </button>
      )}

      {appointment.status === "COMPLETED" && (
        <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link
            href={`/patient/appointments/${appointment.appointmentId}/post-visit`}
            className="ds-btn ds-btn-primary"
          >
            Visit summary &amp; prescription
          </Link>
          <Link
            href={`/patient/appointments/${appointment.appointmentId}/rating`}
            className="ds-btn ds-btn-secondary"
          >
            Leave feedback
          </Link>
        </div>
      )}

      {appointment.status === "ARRIVED" && (
        <p className="muted" style={{ marginTop: 12, fontSize: "0.9rem" }}>
          You are checked in. Please wait until your number is called.
        </p>
      )}
    </article>
  );
}