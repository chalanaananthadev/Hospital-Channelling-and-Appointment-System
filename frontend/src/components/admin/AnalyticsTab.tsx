"use client";

import { useCallback, useEffect, useState } from "react";
import {
	AlertBanner,
	EmptyState,
	TableSkeleton,
} from "@/components/portal/FeedbackStates";
import { StatusBadge } from "@/components/portal/StatusBadge";
import {
	buildQuery,
	formatLkr,
	portalRequest,
	todayColomboIso,
} from "@/lib/portalClient";
import type { AnalyticsSummary } from "@/types/admin";

function shiftIsoDate(iso: string, deltaDays: number): string {
	const [y, m, d] = iso.split("-").map(Number);
	const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
	return dt.toISOString().slice(0, 10);
}

function startOfMonthIso(iso: string): string {
	return `${iso.slice(0, 8)}01`;
}

export function AnalyticsTab() {
	const today = todayColomboIso();
	const [fromDate, setFromDate] = useState(() => shiftIsoDate(today, -29));
	const [toDate, setToDate] = useState(today);

	const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const loadSummary = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const qs = buildQuery({ from: fromDate, to: toDate });
			const res = await portalRequest<AnalyticsSummary>(
				`/analytics/summary${qs}`
			);
			setSummary(res);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Failed to load hospital analytics"
			);
		} finally {
			setLoading(false);
		}
	}, [fromDate, toDate]);

	useEffect(() => {
		void loadSummary();
	}, [loadSummary]);

	function applyPreset(days: number | "month") {
		const end = todayColomboIso();
		setToDate(end);
		setFromDate(
			days === "month"
				? startOfMonthIso(end)
				: shiftIsoDate(end, -(days - 1))
		);
	}

	const totalTypeCount =
		summary?.consultationTypeBreakdown.reduce(
			(acc, item) => acc + item.count,
			0
		) ?? 0;

	return (
		<div style={{ display: "grid", gap: 20 }}>
			{/* Filter Header Panel */}
			<section className="mc-panel">
				<div className="mc-panel-header">
					<div>
						<h2 className="mc-panel-title">
							Hospital Performance Analytics
						</h2>
						<p className="mc-panel-subtitle">
							Revenue, no-show rates, consultation type split, and
							top consultants aggregated directly from PostgreSQL.
						</p>
					</div>
					<div className="mc-actions">
						<button
							type="button"
							className="mc-btn mc-btn-ghost mc-btn-sm"
							onClick={() => applyPreset(7)}
						>
							Last 7 Days
						</button>
						<button
							type="button"
							className="mc-btn mc-btn-ghost mc-btn-sm"
							onClick={() => applyPreset(30)}
						>
							Last 30 Days
						</button>
						<button
							type="button"
							className="mc-btn mc-btn-ghost mc-btn-sm"
							onClick={() => applyPreset("month")}
						>
							This Month
						</button>
						<button
							type="button"
							className="mc-btn mc-btn-secondary mc-btn-sm"
							onClick={() => void loadSummary()}
						>
							Refresh
						</button>
					</div>
				</div>

				{error && (
					<AlertBanner
						tone="error"
						message={error}
						onDismiss={() => setError(null)}
					/>
				)}

				<form
					className="mc-toolbar"
					style={{ marginBottom: 0 }}
					onSubmit={(e) => {
						e.preventDefault();
						void loadSummary();
					}}
				>
					<label className="mc-label" htmlFor="analytics-from">
						From
					</label>
					<input
						id="analytics-from"
						type="date"
						className="mc-input"
						value={fromDate}
						onChange={(e) => setFromDate(e.target.value)}
					/>
					<label className="mc-label" htmlFor="analytics-to">
						To
					</label>
					<input
						id="analytics-to"
						type="date"
						className="mc-input"
						value={toDate}
						onChange={(e) => setToDate(e.target.value)}
					/>
					<button type="submit" className="mc-btn mc-btn-primary">
						Apply Range
					</button>
				</form>
			</section>

			{loading ? (
				<section className="mc-panel">
					<TableSkeleton rows={5} />
				</section>
			) : !summary ? (
				<section className="mc-panel">
					<EmptyState
						title="No analytics data available"
						description="Try selecting a wider date range."
					/>
				</section>
			) : (
				<>
					{/* KPI Strip */}
					<div className="mc-stats-grid" style={{ marginBottom: 0 }}>
						<div className="mc-stat-card">
							<div className="mc-stat-label">
								Collected Revenue
							</div>
							<div className="mc-stat-value">
								{formatLkr(summary.totalRevenue)}
							</div>
							<div className="mc-stat-sub">
								Pending: {formatLkr(summary.pendingRevenue)}
							</div>
						</div>

						<div className="mc-stat-card">
							<div className="mc-stat-label">
								Total Appointments
							</div>
							<div className="mc-stat-value">
								{summary.totalAppointments}
							</div>
							<div className="mc-stat-sub">
								Completed: {summary.completedAppointments}
							</div>
						</div>

						<div className="mc-stat-card">
							<div className="mc-stat-label">No-Show Rate</div>
							<div className="mc-stat-value">
								{summary.noShowRatePercent.toFixed(1)}%
							</div>
							<div className="mc-stat-sub">
								{summary.noShowAppointments} no-show(s)
							</div>
						</div>

						<div className="mc-stat-card">
							<div className="mc-stat-label">
								Cancelled Bookings
							</div>
							<div className="mc-stat-value">
								{summary.cancelledAppointments}
							</div>
							<div className="mc-stat-sub">
								{summary.fromDate} → {summary.toDate}
							</div>
						</div>
					</div>

					{/* Consultation Type Breakdown */}
					<section className="mc-panel">
						<div className="mc-panel-header">
							<div>
								<h3 className="mc-panel-title">
									Consultation Type Breakdown
								</h3>
								<p className="mc-panel-subtitle">
									Distribution of Physical vs. Online
									telehealth appointments and collected
									revenue.
								</p>
							</div>
						</div>

						{summary.consultationTypeBreakdown.length === 0 ? (
							<EmptyState
								title="No bookings in this range"
								description="Consultation type metrics will appear once appointments are recorded."
							/>
						) : (
							<div style={{ display: "grid", gap: 14 }}>
								{summary.consultationTypeBreakdown.map(
									(item) => {
										const pct =
											totalTypeCount > 0
												? Math.round(
														(item.count /
															totalTypeCount) *
															100
												  )
												: 0;
										const barColor =
											item.type === "ONLINE"
												? "#0284c7"
												: "#4f46e5";

										return (
											<div key={item.type}>
												<div
													style={{
														display: "flex",
														justifyContent:
															"space-between",
														alignItems: "center",
														marginBottom: 6,
														gap: 12,
													}}
												>
													<div className="mc-actions">
														<StatusBadge
															value={item.type}
														/>
														<span className="mc-cell-main">
															{item.count}{" "}
															appointment(s) (
															{pct}%)
														</span>
													</div>
													<span className="mc-cell-main">
														{formatLkr(
															item.revenue
														)}
													</span>
												</div>
												<div
													style={{
														height: 10,
														borderRadius: 999,
														background: "#eef4fa",
														overflow: "hidden",
													}}
												>
													<div
														style={{
															width: `${pct}%`,
															height: "100%",
															background:
																barColor,
															borderRadius: 999,
															transition:
																"width 0.3s ease",
														}}
													/>
												</div>
											</div>
										);
									}
								)}
							</div>
						)}
					</section>

					{/* Top Doctors Leaderboard */}
					<section className="mc-panel">
						<div className="mc-panel-header">
							<div>
								<h3 className="mc-panel-title">Top Doctors</h3>
								<p className="mc-panel-subtitle">
									Ranked by active (non-cancelled) appointment
									volume in the selected period.
								</p>
							</div>
						</div>

						{summary.topDoctors.length === 0 ? (
							<EmptyState
								title="No doctor activity"
								description="No non-cancelled appointments were found for this period."
							/>
						) : (
							<div className="mc-table-wrap">
								<table className="mc-table">
									<thead>
										<tr>
											<th>Rank</th>
											<th>Doctor</th>
											<th>Specialisation</th>
											<th>Appointments</th>
											<th>Completed</th>
											<th>Collected Revenue</th>
										</tr>
									</thead>
									<tbody>
										{summary.topDoctors.map((doc, idx) => (
											<tr key={doc.doctorId}>
												<td>
													<span className="mc-cell-main">
														#{idx + 1}
													</span>
												</td>
												<td>
													<div className="mc-cell-main">
														{doc.doctorName}
													</div>
												</td>
												<td>
													<div className="mc-cell-sub">
														{doc.specialisationName}
													</div>
												</td>
												<td>
													<div className="mc-cell-main">
														{doc.totalAppointments}
													</div>
												</td>
												<td>
													<div className="mc-cell-main">
														{
															doc.completedAppointments
														}
													</div>
												</td>
												<td>
													<div className="mc-cell-main">
														{formatLkr(doc.revenue)}
													</div>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						)}
					</section>

					{/* Daily Trend Table */}
					<section className="mc-panel">
						<div className="mc-panel-header">
							<div>
								<h3 className="mc-panel-title">
									Daily Appointment &amp; Revenue Trend
								</h3>
								<p className="mc-panel-subtitle">
									Day-by-day summary of non-cancelled
									appointments and paid revenue.
								</p>
							</div>
						</div>

						{summary.dailyTrend.length === 0 ? (
							<EmptyState
								title="No daily activity"
								description="No appointments were scheduled within this date range."
							/>
						) : (
							<div className="mc-table-wrap">
								<table className="mc-table">
									<thead>
										<tr>
											<th>Date</th>
											<th>Appointments</th>
											<th>Collected Revenue</th>
										</tr>
									</thead>
									<tbody>
										{summary.dailyTrend.map((row) => (
											<tr key={row.date}>
												<td>
													<div className="mc-cell-main">
														{row.date}
													</div>
												</td>
												<td>
													<div className="mc-cell-main">
														{row.appointments}
													</div>
												</td>
												<td>
													<div className="mc-cell-main">
														{formatLkr(row.revenue)}
													</div>
												</td>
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
