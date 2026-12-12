"use client";

import { useCallback, useEffect, useState } from "react";
import {
	AlertBanner,
	EmptyState,
	TableSkeleton,
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { buildQuery, portalRequest } from "@/lib/portalClient";
import type { AdminFeedback, FeedbackStatus } from "@/types/admin";
import type { PageResponse } from "@/types/portal";

function badgeToneForFeedback(status: FeedbackStatus): string {
	switch (status) {
		case "APPROVED":
			return "ACTIVE";
		case "PENDING":
			return "PENDING";
		case "HIDDEN":
			return "INACTIVE";
		case "DELETED":
			return "CANCELLED";
	}
}

function formatDateTime(iso: string): string {
	return new Date(iso).toLocaleString("en-LK", {
		timeZone: "Asia/Colombo",
		year: "numeric",
		month: "short",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
	});
}

function renderStars(rating: number): string {
	return "★".repeat(rating) + "☆".repeat(Math.max(0, 5 - rating));
}

export function FeedbackModerationTab({
	apiPrefix = "/admin",
}: {
	apiPrefix?: "/admin" | "/manager";
} = {}) {
	const [data, setData] = useState<PageResponse<AdminFeedback> | null>(null);
	const [filterStatus, setFilterStatus] = useState<"" | FeedbackStatus>("");
	const [page, setPage] = useState(0);

	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
	const [busyId, setBusyId] = useState<string | null>(null);

	const [deleteTarget, setDeleteTarget] = useState<AdminFeedback | null>(
		null
	);

	const loadFeedback = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const qs = buildQuery({
				status: filterStatus || undefined,
				page,
				size: 15,
			});
			const res = await portalRequest<PageResponse<AdminFeedback>>(
				`${apiPrefix}/feedback${qs}`
			);
			setData(res);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Failed to load patient feedback"
			);
		} finally {
			setLoading(false);
		}
	}, [apiPrefix, filterStatus, page]);

	useEffect(() => {
		void loadFeedback();
	}, [loadFeedback]);

	async function updateStatus(item: AdminFeedback, status: FeedbackStatus) {
		setBusyId(item.id);
		setError(null);
		try {
			await portalRequest<AdminFeedback>(
				`${apiPrefix}/feedback/${item.id}/status`,
				{
					method: "PATCH",
					body: JSON.stringify({ status }),
				}
			);
			setFeedbackMsg(
				`Feedback for ${item.doctorName} marked as ${status}.`
			);
			setDeleteTarget(null);
			await loadFeedback();
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Failed to moderate feedback"
			);
		} finally {
			setBusyId(null);
		}
	}

	return (
		<section className="mc-panel">
			<div className="mc-panel-header">
				<div>
					<h2 className="mc-panel-title">
						Patient Feedback Moderation
					</h2>
					<p className="mc-panel-subtitle">
						Review patient ratings and comments. Approve reviews for
						public visibility, hide inappropriate comments, or mark
						as deleted.
					</p>
				</div>
				<button
					type="button"
					className="mc-btn mc-btn-ghost mc-btn-sm"
					onClick={() => void loadFeedback()}
				>
					Refresh
				</button>
			</div>

			{feedbackMsg && (
				<AlertBanner
					tone="success"
					message={feedbackMsg}
					onDismiss={() => setFeedbackMsg(null)}
				/>
			)}
			{error && (
				<AlertBanner
					tone="error"
					message={error}
					onDismiss={() => setError(null)}
				/>
			)}

			<div className="mc-toolbar">
				<select
					className="mc-select"
					value={filterStatus}
					onChange={(e) => {
						setFilterStatus(e.target.value as "" | FeedbackStatus);
						setPage(0);
					}}
				>
					<option value="">All Statuses</option>
					<option value="PENDING">Pending Review</option>
					<option value="APPROVED">Approved</option>
					<option value="HIDDEN">Hidden</option>
					<option value="DELETED">Deleted</option>
				</select>
				{filterStatus && (
					<button
						type="button"
						className="mc-btn mc-btn-ghost"
						onClick={() => {
							setFilterStatus("");
							setPage(0);
						}}
					>
						Clear
					</button>
				)}
			</div>

			{loading ? (
				<TableSkeleton rows={5} />
			) : !data || data.items.length === 0 ? (
				<EmptyState
					title="No feedback records found"
					description="No patient reviews match the selected moderation filter."
				/>
			) : (
				<>
					<div className="mc-table-wrap">
						<table className="mc-table">
							<thead>
								<tr>
									<th>Patient &amp; Ref</th>
									<th>Doctor</th>
									<th>Rating &amp; Comment</th>
									<th>Status</th>
									<th>Submitted</th>
									<th>Actions</th>
								</tr>
							</thead>
							<tbody>
								{data.items.map((item) => (
									<tr key={item.id}>
										<td>
											<div className="mc-cell-main">
												{item.patientName}
											</div>
											<div className="mc-cell-sub">
												{item.bookingReference}
											</div>
										</td>
										<td>
											<div className="mc-cell-main">
												{item.doctorName}
											</div>
										</td>
										<td style={{ maxWidth: 320 }}>
											<div
												className="mc-cell-main"
												style={{
													color: "#d97706",
													letterSpacing: "0.08em",
												}}
												aria-label={`${item.rating} out of 5 stars`}
											>
												{renderStars(item.rating)} (
												{item.rating}/5)
											</div>
											<div className="mc-cell-sub">
												{item.comment ||
													"No written comment"}
											</div>
										</td>
										<td>
											<StatusBadge
												value={badgeToneForFeedback(
													item.status
												)}
												label={item.status}
											/>
										</td>
										<td>
											<div className="mc-cell-sub">
												{formatDateTime(item.createdAt)}
											</div>
										</td>
										<td>
											<div className="mc-actions">
												{item.status !== "APPROVED" && (
													<button
														type="button"
														className="mc-btn mc-btn-success mc-btn-sm"
														disabled={
															busyId === item.id
														}
														onClick={() =>
															void updateStatus(
																item,
																"APPROVED"
															)
														}
													>
														Approve
													</button>
												)}
												{item.status !== "HIDDEN" && (
													<button
														type="button"
														className="mc-btn mc-btn-warning mc-btn-sm"
														disabled={
															busyId === item.id
														}
														onClick={() =>
															void updateStatus(
																item,
																"HIDDEN"
															)
														}
													>
														Hide
													</button>
												)}
												{item.status !== "DELETED" && (
													<button
														type="button"
														className="mc-btn mc-btn-danger mc-btn-sm"
														disabled={
															busyId === item.id
														}
														onClick={() =>
															setDeleteTarget(
																item
															)
														}
													>
														Delete
													</button>
												)}
											</div>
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

			{/* Delete Confirmation Modal */}
			<Modal
				open={deleteTarget !== null}
				title="Delete Feedback?"
				subtitle="Marks this review as DELETED so it is permanently removed from public display."
				onClose={() => setDeleteTarget(null)}
				footer={
					<>
						<button
							type="button"
							className="mc-btn mc-btn-ghost"
							onClick={() => setDeleteTarget(null)}
						>
							Cancel
						</button>
						<button
							type="button"
							className="mc-btn mc-btn-danger-solid"
							disabled={busyId === deleteTarget?.id}
							onClick={() =>
								deleteTarget &&
								void updateStatus(deleteTarget, "DELETED")
							}
						>
							{busyId === deleteTarget?.id
								? "Deleting..."
								: "Confirm Delete"}
						</button>
					</>
				}
			>
				{deleteTarget && (
					<AlertBanner
						tone="error"
						message={`You are about to mark ${deleteTarget.patientName}'s ${deleteTarget.rating}-star review for ${deleteTarget.doctorName} as DELETED.`}
					/>
				)}
			</Modal>
		</section>
	);
}
