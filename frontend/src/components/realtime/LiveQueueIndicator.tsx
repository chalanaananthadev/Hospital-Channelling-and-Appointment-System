"use client";

import { queuePresentation, patientsBeforePresentation } from "@/lib/liveSession";
import type { PatientQueueSnapshot } from "@/lib/liveSession";
import { useLiveSession } from "./useLiveSession";
import { useRealtime } from "./RealtimeProvider";
import { ConnectionIndicator } from "./ConnectionIndicator";
import styles from "./realtime.module.css";

export function LiveQueueIndicator({ sessionId, appointmentNumber, appointmentStatus, patientQueue, refreshState }: {
  sessionId: string; appointmentNumber: number; appointmentStatus: string;
  /** Member 4: optional owned snapshot; existing public-only consumers remain supported. */
  patientQueue?: PatientQueueSnapshot;
  refreshState?: { syncing: boolean; error: string | null; lastSyncedAt: number | null; refresh: () => void };
}) {
  const { status } = useRealtime();
  const terminal = ["COMPLETED", "CANCELLED", "NO_SHOW"].includes(appointmentStatus);
  // Always call the hook; null disables its public read/subscription for private-snapshot consumers.
  const live = useLiveSession(terminal || patientQueue ? null : sessionId);
  const snapshot = patientQueue ? { status: patientQueue.sessionStatus, nowServing: patientQueue.nowServing,
    delayMinutes: patientQueue.delayMinutes } : live.snapshot;
  const refresh = patientQueue ? refreshState : live;
  const stale = status !== "connected" || Boolean(refresh?.error);
  const position = patientQueue ? patientsBeforePresentation(patientQueue, appointmentStatus,
    { stale, syncing: refresh?.syncing }) : null;
  const view = queuePresentation(snapshot?.status ?? "SCHEDULED", snapshot?.nowServing ?? null, appointmentStatus);
  return <section className={styles.queue} data-state={appointmentStatus} aria-label="Appointment live queue">
    <div className={styles.queueHeading}><span className={styles.eyebrow}>SESSION QUEUE</span>
      {!terminal && <ConnectionIndicator syncing={refresh?.syncing} error={Boolean(refresh?.error)} lastSyncedAt={refresh?.lastSyncedAt} />}
    </div>
    <div className={styles.queueNumbers}><strong aria-live="polite">{!terminal && !snapshot ? refresh?.error ? "Queue unavailable" : "Loading queue…" : view.title}</strong>
      {!terminal && <span>Your number <b>#{appointmentNumber}</b></span>}
    </div>
    <p>{view.detail}</p>
    {position && <div className={styles.queuePosition} aria-live="polite" aria-atomic="true">
      <b>{position.label}</b>{position.detail && <p>{position.detail}</p>}
    </div>}
    {!terminal && snapshot && snapshot.delayMinutes > 0 && <p className={styles.delay}>Session delay: {snapshot.delayMinutes} minutes</p>}
    {!terminal && refresh?.error && <button type="button" className={styles.refresh} onClick={refresh.refresh}>Retry queue refresh</button>}
  </section>;
}
