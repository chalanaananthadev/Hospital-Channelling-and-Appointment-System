"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";
import {
  AlertBanner,
  EmptyState,
  TableSkeleton
} from "@/components/portal/FeedbackStates";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { ConnectionIndicator, useRealtime, useSessionRefresh } from "@/components/realtime";
import { UiIcon } from "@/components/realtime/UiIcon";
import {
  buildConsultationSplit,
  buildPresetRange,
  formatDoctorRating,
  validateDateRange,
  type DatePreset
} from "@/lib/analyticsHelpers";
import { appointmentStatusLabel } from "@/lib/appointmentStatusLabels";
import {
  buildQuery,
  formatLkr,
  formatTime12h,
  portalRequest,
  todayColomboIso
} from "@/lib/portalClient";
import type { AnalyticsSummary, RevenueAnalytics } from "@/types/admin";

interface ManagerAnalyticsDashboardProps {
  apiPrefix?: "/manager/analytics" | "/analytics";
}

export function ManagerAnalyticsDashboard({
  apiPrefix = "/manager/analytics"
}: ManagerAnalyticsDashboardProps) {
  const today = todayColomboIso();
  const [preset, setPreset] = useState<DatePreset>("30d");
  const [fromDate, setFromDate] = useState(() => buildPresetRange("30d", today).fromDate);
  const [toDate, setToDate] = useState(() => buildPresetRange("30d", today).toDate);
  const [appliedRange, setAppliedRange] = useState(() => buildPresetRange("30d", today));

  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [revenueDetail, setRevenueDetail] = useState<RevenueAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { userId } = useRealtime();
  const trendTitleId = useId();
  const donutTitleId = useId();

  const fetchAnalytics = useCallback(
    async (range: { fromDate: string; toDate: string }, background = false, signal?: AbortSignal) => {
      if (!background) {
        setLoading(true);
        setError(null);
      }
      try {
        const qs = buildQuery({ from: range.fromDate, to: range.toDate });
        if (apiPrefix === "/manager/analytics") {
          const [summaryRes, revenueRes] = await Promise.all([
            portalRequest<AnalyticsSummary>(`/manager/analytics/summary${qs}`, { signal }),
            portalRequest<RevenueAnalytics>(`/manager/analytics/revenue${qs}`, { signal })
          ]);
          if (signal?.aborted) return;
          setSummary(summaryRes);
          setRevenueDetail(revenueRes);
        } else {
          const summaryRes = await portalRequest<AnalyticsSummary>(`/analytics/summary${qs}`, { signal });
          if (signal?.aborted) return;
          setSummary(summaryRes);
          setRevenueDetail(null);
        }
        setError(null);
      } catch (err) {
        if (signal?.aborted) return;
        if (background) throw err;
        setError(err instanceof Error ? err.message : "Failed to load hospital analytics.");
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [apiPrefix]
  );

  useEffect(() => {
    const controller = new AbortController();
    void fetchAnalytics(appliedRange, false, controller.signal);
    return () => controller.abort();
  }, [appliedRange, fetchAnalytics]);

  // Reuse Member 4's shared WebSocket connection to update live session metrics without polling.
  const live = useSessionRefresh({
    allSessions: true,
    enabled: Boolean(userId),
    initial: false,
    resourceKey: `${appliedRange.fromDate}:${appliedRange.toDate}`,
    refresh: async (signal) => {
      await fetchAnalytics(appliedRange, true, signal);
    }
  });

  function applyPreset(nextPreset: Exclude<DatePreset, "custom">) {
    const currentToday = todayColomboIso();
    const nextRange = buildPresetRange(nextPreset, currentToday);
    setPreset(nextPreset);
    setFromDate(nextRange.fromDate);
    setToDate(nextRange.toDate);
    setValidationError(null);
    setAppliedRange(nextRange);
  }

  function handleCustomSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const rangeErr = validateDateRange(fromDate, toDate);
    if (rangeErr) {
      setValidationError(rangeErr);
      return;
    }
    setValidationError(null);
    setPreset("custom");
    setAppliedRange({ fromDate, toDate });
  }

  const split = summary ? buildConsultationSplit(summary.consultationTypeBreakdown) : [];
  const totalTypeBookings = split.reduce((sum, item) => sum + item.count, 0);
  const maxDailyAppointments = summary
    ? Math.max(1, ...summary.dailyTrend.map((d) => d.appointments))
    : 1;
  const collectedRevenue = revenueDetail?.collectedRevenue ?? summary?.totalRevenue ?? 0;
  const pendingRevenue = revenueDetail?.pendingRevenue ?? summary?.pendingRevenue ?? 0;
  const totalBilledPipeline = collectedRevenue + pendingRevenue;
  const collectedShare =
    totalBilledPipeline > 0 ? Math.round((collectedRevenue / totalBilledPipeline) * 1000) / 10 : 0;

  return (
    <div style={{ display: "grid", gap: 20 }}>
      {/* Date Filter & Live Sync Header */}
      <section className="mc-panel" aria-label="Analytics date range filter">
        <div className="mc-panel-header">
          <div>
            <h2 className="mc-panel-title">Hospital Analytics &amp; Reports</h2>
            <p className="mc-panel-subtitle">
              PostgreSQL-aggregated appointments, consultation split, revenue, doctor ratings, and today&apos;s live clinics (Asia/Colombo).
            </p>
          </div>
          <div className="mc-actions">
            <ConnectionIndicator
              syncing={live.syncing}
              error={Boolean(live.error)}
              lastSyncedAt={live.lastSyncedAt}
            />
            <button
              type="button"
              className="mc-btn mc-btn-secondary mc-btn-sm"
              onClick={() => void fetchAnalytics(appliedRange)}
              disabled={loading}
            >
              {loading ? "Refreshing…" : "Refresh"}
            </button>
          </div>
        </div>

        <div className="mc-actions" style={{ marginBottom: 14 }} role="group" aria-label="Quick date presets">
          {(
            [
              { key: "today", label: "Today" },
              { key: "7d", label: "Last 7 Days" },
              { key: "30d", label: "Last 30 Days" },
              { key: "month", label: "This Month" }
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={preset === item.key}
              className={`mc-btn mc-btn-sm ${preset === item.key ? "mc-btn-primary" : "mc-btn-ghost"}`}
              onClick={() => applyPreset(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <form className="mc-toolbar" style={{ marginBottom: 0 }} onSubmit={handleCustomSubmit} noValidate>
          <label className="mc-label" htmlFor="analytics-from">
            From
          </label>
          <input
            id="analytics-from"
            type="date"
            className={`mc-input${validationError ? " mc-input-error" : ""}`}
            value={fromDate}
            onChange={(e) => {
              setFromDate(e.target.value);
              setPreset("custom");
              setValidationError(null);
            }}
          />
          <label className="mc-label" htmlFor="analytics-to">
            To
          </label>
          <input
            id="analytics-to"
            type="date"
            className={`mc-input${validationError ? " mc-input-error" : ""}`}
            value={toDate}
            onChange={(e) => {
              setToDate(e.target.value);
              setPreset("custom");
              setValidationError(null);
            }}
          />
          <button type="submit" className="mc-btn mc-btn-primary">
            Apply Range
          </button>
        </form>

        {validationError && (
          <div style={{ marginTop: 12 }} role="alert">
            <AlertBanner
              tone="error"
              message={validationError}
              onDismiss={() => setValidationError(null)}
            />
          </div>
        )}

        {error && (
          <div style={{ marginTop: 12 }} role="alert">
            <AlertBanner
              tone="error"
              message={error}
              onDismiss={() => setError(null)}
            />
            <button
              type="button"
              className="mc-btn mc-btn-secondary mc-btn-sm"
              style={{ marginTop: 8 }}
              onClick={() => void fetchAnalytics(appliedRange)}
            >
              Retry loading analytics
            </button>
          </div>
        )}
      </section>

      {loading ? (
        <section className="mc-panel" aria-busy="true" aria-label="Loading analytics">
          <TableSkeleton rows={6} />
        </section>
      ) : !summary ? (
        <section className="mc-panel">
          <EmptyState
            title="No analytics data available"
            description="Unable to retrieve statistics for the selected date range."
            action={
              <button
                type="button"
                className="mc-btn mc-btn-primary"
                onClick={() => void fetchAnalytics(appliedRange)}
              >
                Retry
              </button>
            }
          />
        </section>
      ) : (
        <>
          {/* 8 Summary KPI Cards */}
          <section className="mc-stats-grid" aria-label="Key hospital performance indicators">
            <article className="mc-stat-card">
              <div className="mc-stat-label">
                <UiIcon name="calendar" /> Total Appointments
              </div>
              <div className="mc-stat-value">{summary.totalAppointments}</div>
              <div className="mc-stat-sub">
                {summary.fromDate} to {summary.toDate}
              </div>
            </article>

            <article className="mc-stat-card">
              <div className="mc-stat-label">
                <UiIcon name="check" /> Completed
              </div>
              <div className="mc-stat-value">{summary.completedAppointments}</div>
              <div className="mc-stat-sub">Finished consultations</div>
            </article>

            <article className="mc-stat-card">
              <div className="mc-stat-label">
                <UiIcon name="wallet" /> Collected Revenue
              </div>
              <div className="mc-stat-value">{formatLkr(collectedRevenue)}</div>
              <div className="mc-stat-sub">Paid non-cancelled bookings</div>
            </article>

            <article className="mc-stat-card">
              <div className="mc-stat-label">
                <UiIcon name="clock" /> Pending Revenue
              </div>
              <div className="mc-stat-value">{formatLkr(pendingRevenue)}</div>
              <div className="mc-stat-sub">Unpaid active bookings</div>
            </article>

            <article className="mc-stat-card">
              <div className="mc-stat-label">
                <UiIcon name="users" /> No-Show Rate
              </div>
              <div className="mc-stat-value">{summary.noShowRatePercent.toFixed(1)}%</div>
              <div className="mc-stat-sub">
                {summary.noShowAppointments} of{" "}
                {Math.max(0, summary.totalAppointments - summary.cancelledAppointments)} non-cancelled
              </div>
            </article>

            <article className="mc-stat-card">
              <div className="mc-stat-label">
                <UiIcon name="ticket" /> Cancelled
              </div>
              <div className="mc-stat-value">{summary.cancelledAppointments}</div>
              <div className="mc-stat-sub">Excluded from revenue &amp; no-show rate</div>
            </article>

            <article className="mc-stat-card">
              <div className="mc-stat-label">
                <UiIcon name="calendar" /> Today&apos;s Sessions
              </div>
              <div className="mc-stat-value">{summary.todaySessionsCount}</div>
              <div className="mc-stat-sub">Scheduled today (Colombo)</div>
            </article>

            <article className="mc-stat-card">
              <div className="mc-stat-label">
                <UiIcon name="video" /> Active Sessions
              </div>
              <div className="mc-stat-value">{summary.activeSessionsCount}</div>
              <div className="mc-stat-sub">Open or in progress today</div>
            </article>
          </section>

          {/* Charts Row: Appointment Trends Bar Chart + Physical/Online Donut Chart */}
          <div className="mc-analytics-grid">
            {/* Daily Appointment Trend Bar Chart */}
            <section className="mc-panel" aria-labelledby="trend-heading">
              <div className="mc-panel-header">
                <div>
                  <h3 id="trend-heading" className="mc-panel-title">
                    Daily Appointment Trend
                  </h3>
                  <p className="mc-panel-subtitle">
                    Non-cancelled appointments per clinic day ({summary.fromDate} to {summary.toDate}).
                  </p>
                </div>
              </div>

              {summary.dailyTrend.length === 0 ? (
                <EmptyState
                  title="No appointments in this range"
                  description="Daily appointment counts will appear once non-cancelled bookings exist in the selected dates."
                />
              ) : (
                <div className="mc-chart-wrap">
                  <svg
                    role="img"
                    aria-labelledby={trendTitleId}
                    viewBox={`0 0 ${Math.max(360, summary.dailyTrend.length * 46 + 52)} 220`}
                    style={{ width: "100%", minWidth: 320, height: 220, display: "block" }}
                  >
                    <title id={trendTitleId}>
                      Daily appointment counts from {summary.fromDate} to {summary.toDate}
                    </title>
                    <line x1="36" y1="20" x2="36" y2="176" stroke="#cbd5e1" strokeWidth="1" />
                    <line
                      x1="36"
                      y1="176"
                      x2={Math.max(348, summary.dailyTrend.length * 46 + 40)}
                      y2="176"
                      stroke="#cbd5e1"
                      strokeWidth="1"
                    />
                    <text x="6" y="26" fontSize="11" fill="#475569">
                      {maxDailyAppointments}
                    </text>
                    <text x="12" y="178" fontSize="11" fill="#475569">
                      0
                    </text>
                    {summary.dailyTrend.map((point, index) => {
                      const barHeight = Math.max(
                        4,
                        Math.round((point.appointments / maxDailyAppointments) * 144)
                      );
                      const x = 48 + index * 46;
                      const y = 176 - barHeight;
                      return (
                        <g key={point.date}>
                          <rect
                            x={x}
                            y={y}
                            width={28}
                            height={barHeight}
                            rx={4}
                            fill="#0f766e"
                          >
                            <title>
                              {point.date}: {point.appointments} appointment(s),{" "}
                              {formatLkr(point.revenue)} collected
                            </title>
                          </rect>
                          <text
                            x={x + 14}
                            y={y - 5}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="600"
                            fill="#0f2942"
                          >
                            {point.appointments}
                          </text>
                          <text
                            x={x + 14}
                            y="196"
                            textAnchor="middle"
                            fontSize="10"
                            fill="#475569"
                          >
                            {point.date.slice(5)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              )}
            </section>

            {/* Consultation Type Donut Chart */}
            <section className="mc-panel" aria-labelledby="split-heading">
              <div className="mc-panel-header">
                <div>
                  <h3 id="split-heading" className="mc-panel-title">
                    Physical vs. Online Split
                  </h3>
                  <p className="mc-panel-subtitle">
                    Total bookings: {totalTypeBookings} across hospital and telehealth clinics.
                  </p>
                </div>
              </div>

              {totalTypeBookings === 0 ? (
                <EmptyState
                  title="No bookings in this range"
                  description="Physical and online distribution will appear when appointments exist."
                />
              ) : (
                <div className="mc-donut-layout">
                  {(() => {
                    const radius = 58;
                    const circumference = 2 * Math.PI * radius;
                    const physicalPct = split[0]?.percentage ?? 0;
                    const onlinePct = split[1]?.percentage ?? 0;
                    const physicalDash = (physicalPct / 100) * circumference;
                    const onlineDash = (onlinePct / 100) * circumference;

                    return (
                      <svg
                        role="img"
                        aria-labelledby={donutTitleId}
                        width="164"
                        height="164"
                        viewBox="0 0 164 164"
                      >
                        <title id={donutTitleId}>
                          Physical {split[0]?.count ?? 0} ({physicalPct}%), Online {split[1]?.count ?? 0} ({onlinePct}%)
                        </title>
                        <circle
                          cx="82"
                          cy="82"
                          r={radius}
                          fill="none"
                          stroke="#e2e8f0"
                          strokeWidth="22"
                        />
                        {physicalPct > 0 && (
                          <circle
                            cx="82"
                            cy="82"
                            r={radius}
                            fill="none"
                            stroke="#0f766e"
                            strokeWidth="22"
                            strokeDasharray={`${physicalDash} ${circumference}`}
                            transform="rotate(-90 82 82)"
                          />
                        )}
                        {onlinePct > 0 && (
                          <circle
                            cx="82"
                            cy="82"
                            r={radius}
                            fill="none"
                            stroke="#0369a1"
                            strokeWidth="22"
                            strokeDasharray={`${onlineDash} ${circumference}`}
                            strokeDashoffset={-physicalDash}
                            transform="rotate(-90 82 82)"
                          />
                        )}
                        <text
                          x="82"
                          y="78"
                          textAnchor="middle"
                          fontSize="20"
                          fontWeight="700"
                          fill="#0f2942"
                        >
                          {totalTypeBookings}
                        </text>
                        <text x="82" y="96" textAnchor="middle" fontSize="11" fill="#475569">
                          Total
                        </text>
                      </svg>
                    );
                  })()}

                  <div className="mc-donut-legend">
                    {split.map((item) => (
                      <div key={item.type} className="mc-legend-row">
                        <div className="mc-actions">
                          <span
                            className="mc-legend-swatch"
                            style={{ backgroundColor: item.color }}
                            aria-hidden="true"
                          />
                          <div>
                            <div className="mc-cell-main">{item.label}</div>
                            <div className="mc-cell-sub">
                              {item.count} appointment(s) · {item.percentage.toFixed(1)}%
                            </div>
                          </div>
                        </div>
                        <div className="mc-cell-main">{formatLkr(item.revenue)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Revenue Analytics Panel */}
          <section className="mc-panel" aria-labelledby="revenue-heading">
            <div className="mc-panel-header">
              <div>
                <h3 id="revenue-heading" className="mc-panel-title">
                  Revenue Analytics (Collected vs. Pending)
                </h3>
                <p className="mc-panel-subtitle">
                  Only PAID, non-cancelled appointments count toward collected revenue. Pending payments and cancelled visits are excluded.
                </p>
              </div>
              <div className="mc-actions">
                <StatusBadge value="PAID" label={`Collected: ${formatLkr(collectedRevenue)}`} />
                <StatusBadge value="PENDING" label={`Pending: ${formatLkr(pendingRevenue)}`} />
              </div>
            </div>

            {totalBilledPipeline > 0 && (
              <div style={{ marginBottom: 16 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.85rem",
                    marginBottom: 6
                  }}
                >
                  <span>Collection ratio: {collectedShare.toFixed(1)}% collected</span>
                  <span>Total active fee value: {formatLkr(totalBilledPipeline)}</span>
                </div>
                <div
                  role="img"
                  aria-label={`Collected revenue ${collectedShare.toFixed(1)} percent of active fees`}
                  style={{
                    height: 12,
                    borderRadius: 999,
                    background: "#e2e8f0",
                    overflow: "hidden"
                  }}
                >
                  <div
                    style={{
                      width: `${collectedShare}%`,
                      height: "100%",
                      background: "#0f766e"
                    }}
                  />
                </div>
              </div>
            )}

            {(revenueDetail?.dailyRevenue.length ?? summary.dailyTrend.length) === 0 ? (
              <EmptyState
                title="No revenue activity in this range"
                description="Daily collected and pending revenue rows will appear when non-cancelled appointments exist."
              />
            ) : (
              <div className="mc-table-wrap">
                <table className="mc-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Appointments</th>
                      <th>Collected Revenue (PAID)</th>
                      <th>Pending Payments</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(revenueDetail?.dailyRevenue ??
                      summary.dailyTrend.map((d) => ({
                        date: d.date,
                        collectedRevenue: d.revenue,
                        pendingRevenue: 0
                      }))
                    ).map((row) => {
                      const apptCount =
                        summary.dailyTrend.find((d) => d.date === row.date)?.appointments ?? "—";
                      return (
                        <tr key={row.date}>
                          <td>{row.date}</td>
                          <td>{apptCount}</td>
                          <td>
                            <strong>{formatLkr(row.collectedRevenue)}</strong>
                          </td>
                          <td>{formatLkr(row.pendingRevenue)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Doctor Performance & Average Ratings Table */}
          <section className="mc-panel" aria-labelledby="doctors-perf-heading">
            <div className="mc-panel-header">
              <div>
                <h3 id="doctors-perf-heading" className="mc-panel-title">
                  Top Doctors &amp; Patient Ratings
                </h3>
                <p className="mc-panel-subtitle">
                  Ranked by completed consultations, then active bookings, then collected revenue. Ratings reflect moderator-approved patient feedback.
                </p>
              </div>
            </div>

            {summary.topDoctors.length === 0 ? (
              <EmptyState
                title="No doctor performance records"
                description="No non-cancelled appointments were found for this date range."
              />
            ) : (
              <div className="mc-table-wrap">
                <table className="mc-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Doctor</th>
                      <th>Specialisation</th>
                      <th>Total Appointments</th>
                      <th>Completed</th>
                      <th>Average Rating</th>
                      <th>Ratings</th>
                      <th>Collected Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.topDoctors.map((doc, idx) => (
                      <tr key={doc.doctorId}>
                        <td>
                          <strong>#{idx + 1}</strong>
                        </td>
                        <td>
                          <div className="mc-cell-main">{doc.doctorName}</div>
                        </td>
                        <td>{doc.specialisationName}</td>
                        <td>{doc.totalAppointments}</td>
                        <td>{doc.completedAppointments}</td>
                        <td>
                          {doc.ratingCount > 0 && doc.averageRating !== null ? (
                            <strong>{formatDoctorRating(doc.averageRating, doc.ratingCount)}</strong>
                          ) : (
                            <span className="muted">Not yet rated</span>
                          )}
                        </td>
                        <td>{doc.ratingCount}</td>
                        <td>{formatLkr(doc.revenue)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Today's Live Sessions Panel */}
          <section className="mc-panel" aria-labelledby="today-sessions-heading">
            <div className="mc-panel-header">
              <div>
                <h3 id="today-sessions-heading" className="mc-panel-title">
                  Today&apos;s Live Sessions
                </h3>
                <p className="mc-panel-subtitle">
                  Real-time clinic progress for today ({today}, Asia/Colombo). Updates automatically via the shared live connection.
                </p>
              </div>
              <Link href="/manager?tab=monitor" className="mc-btn mc-btn-secondary mc-btn-sm">
                Open Full Queue Monitor
              </Link>
            </div>

            {summary.todaySessions.length === 0 ? (
              <EmptyState
                title="No sessions scheduled today"
                description="Today's physical and online channelling sessions will appear here once scheduled."
              />
            ) : (
              <div className="mc-table-wrap">
                <table className="mc-table">
                  <thead>
                    <tr>
                      <th>Doctor</th>
                      <th>Session Type</th>
                      <th>Scheduled Time</th>
                      <th>Status</th>
                      <th>Total Bookings</th>
                      <th>Now Serving</th>
                      <th>Remaining Capacity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.todaySessions.map((session) => (
                      <tr key={session.sessionId}>
                        <td>
                          <div className="mc-cell-main">{session.doctorName}</div>
                          <div className="mc-cell-sub">
                            {session.specialisationName} · {session.roomName}
                          </div>
                        </td>
                        <td>
                          <StatusBadge
                            value={session.sessionType}
                            label={appointmentStatusLabel(session.sessionType)}
                          />
                        </td>
                        <td>
                          {formatTime12h(session.startTime)} – {formatTime12h(session.endTime)}
                        </td>
                        <td>
                          <StatusBadge
                            value={session.status}
                            label={appointmentStatusLabel(session.status)}
                          />
                          {session.delayMinutes > 0 && (
                            <div className="mc-cell-sub">+{session.delayMinutes} min delay</div>
                          )}
                        </td>
                        <td>
                          {session.totalBookings} / {session.maxPatients}
                        </td>
                        <td>
                          <strong>
                            {session.status === "IN_PROGRESS" && session.nowServing
                              ? `#${session.nowServing}`
                              : "—"}
                          </strong>
                        </td>
                        <td>{session.numbersLeft}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
