"use client";

import { useState } from "react";
import { buildQuery, formatTime12h, portalRequest, todayColomboIso } from "@/lib/portalClient";
import type { MonitorSession } from "@/types/realtime";
import { useRealtime } from "./RealtimeProvider";
import { useSessionRefresh } from "./useSessionRefresh";
import { ConnectionIndicator } from "./ConnectionIndicator";
import styles from "./realtime.module.css";
import { monitorChanges, monitorSummary } from "@/lib/uiPresentation";
import { StatusPill } from "./StatusPill";
import { UiIcon } from "./UiIcon";

/** Embeddable Member 4 panel. Member 5 can supply a date and selection callback. */
export function OperationalQueueMonitor({ date, title = "Live session monitor", onSessionSelect }: {
  date?: string; title?: string; onSessionSelect?: (sessionId: string) => void;
}) {
  const [selectedDate, setSelectedDate] = useState(todayColomboIso);
  const day = date ?? selectedDate;
  const [result, setResult] = useState<{ day: string; userId: string; version: number; rows: MonitorSession[]; activity: { at: string; text: string }[] } | null>(null);
  const { userId, identityVersion } = useRealtime();
  const live = useSessionRefresh({ allSessions: true, enabled: Boolean(userId), resourceKey: day,
    refresh: async signal => {
      const rows = await portalRequest<MonitorSession[]>(`manager/realtime/sessions${buildQuery({ date: day })}`, { signal });
      if (!signal.aborted && userId) {
        const at = new Date().toISOString();
        setResult(previous => {
          const sameView = previous?.day === day && previous.userId === userId && previous.version === identityVersion;
          const activity = sameView ? monitorChanges(previous.rows, rows).map(text => ({ at, text })) : [];
          return { day, userId, version: identityVersion, rows, activity: [...activity, ...(sameView ? previous.activity : [])].slice(0, 8) };
        });
      }
    }
  });
  const matches = result?.day === day && result.userId === userId && result.version === identityVersion;
  const rows = matches ? result.rows : null;
  const summary = rows ? monitorSummary(rows) : null;
  return <section className={styles.monitor} aria-label={title}>
    <div className={styles.monitorHeader}><div><span className={styles.eyebrow}>OPERATIONS · ASIA/COLOMBO</span><h2>{title}</h2>
      <ConnectionIndicator syncing={live.syncing} error={Boolean(live.error)} lastSyncedAt={live.lastSyncedAt} /></div>
      <div className={styles.controls}>{!date && <label>Session date<input type="date" value={day} onChange={event => setSelectedDate(event.target.value)} /></label>}
        <button type="button" onClick={live.refresh} disabled={live.syncing || !userId}>Refresh</button></div>
    </div>
    {!userId && <p>Sign in with a manager or administrator account to view operations.</p>}
    {live.error && <p className={styles.error} role="alert">{live.error}. {rows ? "Last known values remain visible." : "No current session data is available."}</p>}
    {userId && !rows && !live.error && <p>Loading session activity…</p>}
    {summary && <dl className={styles.monitorStats} aria-label="Operations summary">
      <div><UiIcon name="video" /><dt>Clinics in progress</dt><dd>{summary.active}</dd></div>
      <div><UiIcon name="users" /><dt>Ready / waiting</dt><dd>{summary.waiting}</dd></div>
      <div><UiIcon name="ticket" /><dt>Numbers available</dt><dd>{summary.available}</dd></div>
      <div><UiIcon name="clock" /><dt>Delayed clinics</dt><dd>{summary.delayed}</dd></div>
    </dl>}
    {rows?.length === 0 && <p>No sessions scheduled for this date.</p>}
    {rows && rows.length > 0 && <div className={styles.tableWrap}><table className={styles.table}>
      <thead><tr><th>Doctor / session</th><th>Now serving</th><th>Ready / waiting</th><th>Numbers left</th><th>Status</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.sessionId}>
        <td><strong>{row.doctorName}</strong><span>{row.specialisationName} · {formatTime12h(row.startTime)}</span><span>{row.sessionType} · {row.roomName}</span>
          {onSessionSelect && <button type="button" className={styles.refresh} onClick={() => onSessionSelect(row.sessionId)}>Open session</button>}</td>
        <td><b className={styles.serving}>{row.status === "IN_PROGRESS" && row.nowServing ? `#${row.nowServing}` : "—"}</b></td>
        <td title="Physical sessions count arrived patients; online sessions count booked patients">{row.waiting}</td>
        <td>{row.numbersLeft}</td><td><StatusPill value={row.status} />{row.delayMinutes > 0 && <span className={styles.delay}>+{row.delayMinutes} min delay</span>}</td>
      </tr>)}</tbody>
    </table></div>}
    {rows && <section className={styles.activity} aria-label="Updates observed in this view"><h3>Updates in this view</h3>
      <p>Changes observed while this date is open. This is not a saved audit history.</p>
      {matches && result.activity.length > 0 ? <ul>{result.activity.map((item, index) => <li key={`${item.at}-${index}`}><span>{item.text}</span><time dateTime={item.at}>{new Date(item.at).toLocaleTimeString("en-LK", { timeZone: "Asia/Colombo", hour: "2-digit", minute: "2-digit" })}</time></li>)}</ul>
        : <p>No new changes observed yet.</p>}</section>}
  </section>;
}
