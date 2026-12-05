"use client";

import { queuePresentation } from "@/lib/liveSession";
import { useLiveSession } from "./useLiveSession";
import { ConnectionIndicator } from "./ConnectionIndicator";
import styles from "./realtime.module.css";

export function LiveQueueIndicator({ sessionId, appointmentNumber, appointmentStatus }: {
  sessionId: string; appointmentNumber: number; appointmentStatus: string;
}) {
  const terminal = ["COMPLETED", "CANCELLED", "NO_SHOW"].includes(appointmentStatus);
  const live = useLiveSession(terminal ? null : sessionId);
  const view = queuePresentation(live.snapshot?.status ?? "SCHEDULED", live.snapshot?.nowServing ?? null, appointmentStatus);
  return <section className={styles.queue} data-state={appointmentStatus} aria-label="Appointment live queue">
    <div className={styles.queueHeading}><span className={styles.eyebrow}>SESSION QUEUE</span>
      {!terminal && <ConnectionIndicator syncing={live.syncing} error={Boolean(live.error)} lastSyncedAt={live.lastSyncedAt} />}
    </div>
    <div className={styles.queueNumbers}><strong aria-live="polite">{!terminal && !live.snapshot ? live.error ? "Queue unavailable" : "Loading queue…" : view.title}</strong>
      {!terminal && <span>Your number <b>#{appointmentNumber}</b></span>}
    </div>
    <p>{view.detail}</p>
    {!terminal && live.snapshot && live.snapshot.delayMinutes > 0 && <p className={styles.delay}>Session delay: {live.snapshot.delayMinutes} minutes</p>}
    {!terminal && live.error && <button type="button" className={styles.refresh} onClick={live.refresh}>Retry queue refresh</button>}
  </section>;
}
