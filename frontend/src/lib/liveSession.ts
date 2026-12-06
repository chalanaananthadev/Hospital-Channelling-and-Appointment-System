import type { SessionUpdate } from "../types/realtime";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const ALL_SESSION_UPDATES = "/topic/sessions";

export interface PatientQueueSnapshot {
  sessionStatus: string;
  nowServing: number | null;
  delayMinutes: number;
  patientsBeforeMe: number | null;
  sessionType: string;
}

/** Count is server-owned: never derive it from ticket-number subtraction or default missing data to zero. */
export function patientsBeforePresentation(queue: PatientQueueSnapshot, appointmentStatus: string,
  state: { stale?: boolean; syncing?: boolean } = {}) {
  if (["COMPLETED", "CANCELLED", "NO_SHOW"].includes(appointmentStatus)
      || queue.sessionStatus !== "IN_PROGRESS") return null;
  if (appointmentStatus === "IN_CONSULTATION") return { label: "Your consultation is in progress.", detail: "" };
  if (queue.sessionType === "PHYSICAL" && appointmentStatus === "BOOKED")
    return { label: "Check in at reception to join the queue.", detail: "Only checked-in patients count as waiting." };
  if (!Number.isInteger(queue.patientsBeforeMe) || queue.patientsBeforeMe === null || queue.patientsBeforeMe < 0)
    return { label: "Patients before you: unavailable", detail: "Refresh to check your queue position." };
  const prefix = state.stale ? "Last known patients before you" : "Patients before you";
  return { label: `${prefix}: ${queue.patientsBeforeMe}`,
    detail: state.stale ? "Reconnect or refresh to confirm your current position."
      : state.syncing ? "Updating your queue position…"
      : queue.patientsBeforeMe === 0 ? "No patients before you. Waiting for the doctor to call."
      : "Includes the patient currently consulting, if there is one." };
}

export function sessionTopic(sessionId: string, kind: "queue" | "slots" = "queue"): string {
  if (!UUID.test(sessionId)) throw new Error("Invalid session ID");
  return `/topic/session.${sessionId}.${kind}`;
}

/** The public contract is deliberately small; don't accept entire entities as updates. */
export function readSessionUpdate(value: unknown): SessionUpdate | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const row = value as Record<string, unknown>;
  const keys = ["sessionId", "nowServing", "numbersLeft", "delayMinutes", "status", "timestamp"];
  if (Object.keys(row).length !== keys.length || Object.keys(row).some(key => !keys.includes(key))) return null;
  if (typeof row.sessionId !== "string" || !UUID.test(row.sessionId)) return null;
  if (row.nowServing !== null && (!Number.isInteger(row.nowServing) || Number(row.nowServing) < 1)) return null;
  if (!Number.isInteger(row.numbersLeft) || Number(row.numbersLeft) < 0
      || !Number.isInteger(row.delayMinutes) || Number(row.delayMinutes) < 0) return null;
  if (!["SCHEDULED", "OPEN", "IN_PROGRESS", "COMPLETED", "CANCELLED"].includes(String(row.status))) return null;
  if (typeof row.timestamp !== "string" || !Number.isFinite(Date.parse(row.timestamp))) return null;
  return value as SessionUpdate;
}

/** Coalesce bursts; an event received during a fetch guarantees one more current read. */
export function createRefreshQueue(
  run: (signal: AbortSignal) => Promise<void>,
  onError: (error: unknown) => void = () => {}
) {
  let disposed = false, running = false, pending = false;
  let controller: AbortController | null = null;
  async function drain() {
    try {
      while (pending && !disposed) {
        pending = false;
        controller = new AbortController();
        try { await run(controller.signal); }
        catch (error) { if (!disposed && !controller.signal.aborted) onError(error); }
      }
    } finally { running = false; }
  }
  return {
    request() {
      if (disposed) return;
      pending = true;
      if (!running) { running = true; queueMicrotask(() => { void drain(); }); }
    },
    dispose() { disposed = true; pending = false; controller?.abort(); }
  };
}

export function queuePresentation(status: string, nowServing: number | null, appointmentStatus: string) {
  if (appointmentStatus === "COMPLETED") return { title: "Visit completed", detail: "This visit is no longer in the active queue.", tone: "neutral" };
  if (appointmentStatus === "CANCELLED") return { title: "Appointment cancelled", detail: "This booking is no longer in the active queue.", tone: "neutral" };
  if (appointmentStatus === "NO_SHOW") return { title: "Marked as no-show", detail: "Contact the channelling desk if you need help.", tone: "neutral" };
  if (status === "CANCELLED") return { title: "Session cancelled", detail: "Please check your booking or contact the channelling desk.", tone: "warning" };
  if (status === "COMPLETED") return { title: "Session ended", detail: "The live queue has closed.", tone: "neutral" };
  if (status !== "IN_PROGRESS") return { title: "Queue has not started", detail: "The serving number appears when the session starts.", tone: "neutral" };
  return { title: nowServing ? `Now Serving #${nowServing}` : "Waiting for the next call", detail: "Updates automatically for this session.", tone: "active" };
}
