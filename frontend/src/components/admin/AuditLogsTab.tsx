"use client";

import { useCallback, useEffect, useState } from "react";
import {
	AlertBanner,
	EmptyState,
	TableSkeleton,
} from "@/components/portal/FeedbackStates";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { buildQuery, portalRequest } from "@/lib/portalClient";
import type { AuditAction, AuditLogEntry } from "@/types/admin";
import type { PageResponse } from "@/types/portal";

const ACTION_OPTIONS: Array<{ value: AuditAction; label: string }> = [
	{ value: "LOGIN_SUCCESS", label: "Login Success" },
	{ value: "LOGIN_FAILURE", label: "Login Failure" },
	{ value: "ACCOUNT_LOCKED", label: "Account Locked" },
	{ value: "ACCOUNT_CREATED", label: "Account Created" },
	{ value: "ACCOUNT_UPDATED", label: "Account Updated" },
	{ value: "PASSWORD_CHANGED", label: "Password Changed" },
	{ value: "SESSION_CANCELLED", label: "Session Cancelled" },
	{ value: "CLINICAL_RECORD_OPENED", label: "Clinical Record Opened" },
];

function badgeToneForAction(action: AuditAction): string {
	switch (action) {
		case "LOGIN_SUCCESS":
		case "ACCOUNT_CREATED":
			return "ACTIVE";
		case "LOGIN_FAILURE":
		case "ACCOUNT_LOCKED":
		case "SESSION_CANCELLED":
			return "CANCELLED";
		case "CLINICAL_RECORD_OPENED":
			return "IN_PROGRESS";
		case "PASSWORD_CHANGED":
		case "ACCOUNT_UPDATED":
		default:
			return "PENDING";
	}
}

function formatColomboTimestamp(iso: string): string {
	return new Date(iso).toLocaleString("en-LK", {
		timeZone: "Asia/Colombo",
		year: "numeric",
		month: "short",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
	});
}

export function AuditLogsTab() {
	const [data, setData] = useState<PageResponse<AuditLogEntry> | null>(null);
	const [filterAction, setFilterAction] = useState<"" | AuditAction>("");
	const [fromDate, setFromDate] = useState("");
	const [toDate, setToDate] = useState("");
	const [ipInput, setIpInput] = useState("");
	const [queryIp, setQueryIp] = useState("");
	const [page, setPage] = useState(0);

	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const loadLogs = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const qs = buildQuery({
				action: filterAction || undefined,
				from: fromDate || undefined,
				to: toDate || undefined,
				ip: queryIp || undefined,
				page,
				size: 20,
			});
			const res = await portalRequest<PageResponse<AuditLogEntry>>(
				`/admin/audit-logs${qs}`
			);
			setData(res);
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to load audit logs"
			);
		} finally {
			setLoading(false);
		}
	}, [filterAction, fromDate, toDate, queryIp, page]);

	useEffect(() => {
		void loadLogs();
	}, [loadLogs]);

	return (
		<section className="mc-panel">
			<div className="mc-panel-header">
				<div>
					<h2 className="mc-panel-title">Immutable Audit Log</h2>
					<p className="mc-panel-subtitle">
						Append-only security trail tracking logins, account
						edits, session cancellations, and clinical record
						access. Records cannot be altered or deleted.
					</p>
				</div>
				<div className="mc-actions">
					<span className="mc-security-pill">
						Append-Only · Read-Only
					</span>
					<button
						type="button"
						className="mc-btn mc-btn-ghost mc-btn-sm"
						onClick={() => void loadLogs()}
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

			{/* Filter Toolbar */}
			<form
				className="mc-toolbar"
				onSubmit={(e) => {
					e.preventDefault();
					setPage(0);
					setQueryIp(ipInput.trim());
				}}
			>
				<select
					className="mc-select"
					value={filterAction}
					onChange={(e) => {
						setFilterAction(e.target.value as "" | AuditAction);
						setPage(0);
					}}
				>
					<option value="">All Actions</option>
					{ACTION_OPTIONS.map((opt) => (
						<option key={opt.value} value={opt.value}>
							{opt.label}
						</option>
					))}
				</select>

				<input
					type="date"
					className="mc-input"
					aria-label="From date"
					value={fromDate}
					onChange={(e) => {
						setFromDate(e.target.value);
						setPage(0);
					}}
				/>

				<input
					type="date"
					className="mc-input"
					aria-label="To date"
					value={toDate}
					onChange={(e) => {
						setToDate(e.target.value);
						setPage(0);
					}}
				/>

				<input
					type="search"
					className="mc-input mc-search-input"
					placeholder="Filter by IP address..."
					value={ipInput}
					onChange={(e) => setIpInput(e.target.value)}
				/>

				<button type="submit" className="mc-btn mc-btn-secondary">
					Filter
				</button>

				{(filterAction || fromDate || toDate || queryIp) && (
					<button
						type="button"
						className="mc-btn mc-btn-ghost"
						onClick={() => {
							setFilterAction("");
							setFromDate("");
							setToDate("");
							setIpInput("");
							setQueryIp("");
							setPage(0);
						}}
					>
						Clear
					</button>
				)}
			</form>

			{loading ? (
				<TableSkeleton rows={6} />
			) : !data || data.items.length === 0 ? (
				<EmptyState
					title="No audit records found"
					description="No security or operational events match the selected filters."
				/>
			) : (
				<>
					<div className="mc-table-wrap">
						<table className="mc-table">
							<thead>
								<tr>
									<th>Time (Colombo)</th>
									<th>User</th>
									<th>Action</th>
									<th>Target Entity</th>
									<th>IP Address</th>
								</tr>
							</thead>
							<tbody>
								{data.items.map((log) => (
									<tr key={log.id}>
										<td>
											<div className="mc-cell-main">
												{formatColomboTimestamp(
													log.createdAt
												)}
											</div>
										</td>
										<td>
											<div className="mc-cell-main">
												{log.userFullName}
											</div>
											<div className="mc-cell-sub">
												{log.userEmail ??
													"System Event"}
												{log.userRole
													? ` · ${log.userRole}`
													: ""}
											</div>
										</td>
										<td>
											<StatusBadge
												value={badgeToneForAction(
													log.action
												)}
												label={log.action.replaceAll(
													"_",
													" "
												)}
											/>
										</td>
										<td>
											<div className="mc-cell-main">
												{log.entityType}
											</div>
											{log.entityId && (
												<div
													className="mc-cell-sub"
													style={{
														fontFamily: "monospace",
													}}
												>
													{log.entityId.slice(0, 8)}…
												</div>
											)}
										</td>
										<td>
											<span
												style={{
													fontFamily: "monospace",
													fontSize: "0.85rem",
												}}
											>
												{log.ipAddress ?? "—"}
											</span>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					<PaginationBar
						page={data.page}
						size={data.size}
						totalElements={data.totalElements}
						totalPages={data.totalPages}
						onPageChange={setPage}
					/>
				</>
			)}
		</section>
	);
}
