"use client";

import { OperationalQueueMonitor } from "@/components/realtime";
import { AlertBanner } from "@/components/portal/FeedbackStates";
import { todayColomboIso } from "@/lib/portalClient";

interface ReceptionDeskTabProps {
  onOpenSessions: (date: string) => void;
}

export function ReceptionDeskTab({ onOpenSessions }: ReceptionDeskTabProps) {
  const today = todayColomboIso();

  return (
    <section className="mc-panel" aria-label="Reception desk">
      <div className="mc-panel-header">
        <div>
          <h2 className="mc-panel-title">Reception desk · today</h2>
          <p className="mc-panel-subtitle">
            Monitor live queues, session delays, and capacity. Use channelling sessions to schedule clinics — patient arrival, payment, and walk-in booking flows connect here when enabled on the server.
          </p>
        </div>
        <button
          type="button"
          className="mc-btn mc-btn-primary"
          onClick={() => onOpenSessions(today)}
        >
          Open today&apos;s sessions
        </button>
      </div>

      <AlertBanner
        tone="info"
        message="Managers cannot view consultation notes, prescriptions, or private chat. Operational data only."
      />

      <OperationalQueueMonitor
        date={today}
        title="Live queue monitor"
        onSessionSelect={() => onOpenSessions(today)}
      />
    </section>
  );
}