import type { DoctorSessionSummary } from "@/types/portal";
import { todayColomboIso } from "@/lib/portalClient";

export function compareSessions(a: DoctorSessionSummary, b: DoctorSessionSummary): number {
  if (a.sessionDate !== b.sessionDate) return a.sessionDate.localeCompare(b.sessionDate);
  return a.startTime.localeCompare(b.startTime);
}

export function partitionDoctorSessions(sessions: DoctorSessionSummary[], today = todayColomboIso()) {
  const live: DoctorSessionSummary[] = [];
  const todayList: DoctorSessionSummary[] = [];
  const upcoming: DoctorSessionSummary[] = [];
  const past: DoctorSessionSummary[] = [];

  for (const session of sessions) {
    if (session.sessionDate < today) {
      past.push(session);
    } else if (session.sessionDate > today) {
      upcoming.push(session);
    } else {
      todayList.push(session);
    }
    if (session.status === "IN_PROGRESS" || session.status === "OPEN") {
      live.push(session);
    }
  }

  todayList.sort(compareSessions);
  upcoming.sort(compareSessions);
  past.sort(compareSessions);

  return { live, todayList, upcoming, past };
}

/** Prefer an in-progress clinic today, otherwise the next open clinic today. */
export function defaultDoctorSessionId(sessions: DoctorSessionSummary[], today = todayColomboIso()): string | null {
  if (sessions.length === 0) return null;
  const todaySessions = sessions.filter((s) => s.sessionDate === today).sort(compareSessions);
  const inProgress = todaySessions.find((s) => s.status === "IN_PROGRESS");
  if (inProgress) return inProgress.id;
  const open = todaySessions.find((s) => s.status === "OPEN" || s.status === "SCHEDULED");
  if (open) return open.id;
  if (todaySessions[0]) return todaySessions[0].id;
  const sorted = [...sessions].sort(compareSessions);
  return sorted[0]?.id ?? null;
}