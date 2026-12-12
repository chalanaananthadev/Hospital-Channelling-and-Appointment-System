"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
	AlertBanner,
	EmptyState,
	TableSkeleton,
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { buildQuery, PortalApiError, portalRequest } from "@/lib/portalClient";
import type { AdminNotice } from "@/types/admin";
import type { PageResponse } from "@/types/portal";

function formatDateTime(iso: string | null): string {
	if (!iso) return "—";
	return new Date(iso).toLocaleString("en-LK", {
		timeZone: "Asia/Colombo",
		year: "numeric",
		month: "short",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export function NoticesTab({
	apiPrefix = "/admin",
}: {
	apiPrefix?: "/admin" | "/manager";
} = {}) {
	const [data, setData] = useState<PageResponse<AdminNotice> | null>(null);
	const [page, setPage] = useState(0);

	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [feedback, setFeedback] = useState<string | null>(null);
	const [busyId, setBusyId] = useState<string | null>(null);

	// Create / Edit modal state
	const [modalOpen, setModalOpen] = useState(false);
	const [editing, setEditing] = useState<AdminNotice | null>(null);
	const [title, setTitle] = useState("");
	const [body, setBody] = useState("");
	const [published, setPublished] = useState(true);
	const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
	const [formError, setFormError] = useState<string | null>(null);
	const [submitting, setSubmitting] = useState(false);

	// Delete confirmation modal
	const [deleteTarget, setDeleteTarget] = useState<AdminNotice | null>(null);

	const loadNotices = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const qs = buildQuery({ page, size: 10 });
			const res = await portalRequest<PageResponse<AdminNotice>>(
				`${apiPrefix}/notices${qs}`
			);
			setData(res);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Failed to load hospital notices"
			);
		} finally {
			setLoading(false);
		}
	}, [apiPrefix, page]);

	useEffect(() => {
		void loadNotices();
	}, [loadNotices]);

	function openCreate() {
		setEditing(null);
		setTitle("");
		setBody("");
		setPublished(true);
		setFieldErrors({});
		setFormError(null);
		setModalOpen(true);
	}

	function openEdit(notice: AdminNotice) {
		setEditing(notice);
		setTitle(notice.title);
		setBody(notice.body);
		setPublished(notice.published);
		setFieldErrors({});
		setFormError(null);
		setModalOpen(true);
	}

	async function handleSaveNotice(e: FormEvent) {
		e.preventDefault();
		const nextErrors: Record<string, string> = {};
		if (!title.trim()) nextErrors.title = "Title is required";
		if (!body.trim()) nextErrors.body = "Notice body is required";
		if (Object.keys(nextErrors).length > 0) {
			setFieldErrors(nextErrors);
			return;
		}

		setSubmitting(true);
		setFieldErrors({});
		setFormError(null);
		try {
			const payload = {
				title: title.trim(),
				body: body.trim(),
				published,
			};
			if (editing) {
				await portalRequest<AdminNotice>(
					`${apiPrefix}/notices/${editing.id}`,
					{
						method: "PUT",
						body: JSON.stringify(payload),
					}
				);
				setFeedback("Hospital notice updated.");
			} else {
				await portalRequest<AdminNotice>(`${apiPrefix}/notices`, {
					method: "POST",
					body: JSON.stringify(payload),
				});
				setFeedback(
					published
						? "Hospital notice published to the public homepage."
						: "Hospital notice saved as draft."
				);
			}
			setModalOpen(false);
			await loadNotices();
		} catch (err) {
			if (err instanceof PortalApiError) {
				setFieldErrors(err.fields);
				setFormError(err.message);
			} else {
				setFormError(
					err instanceof Error ? err.message : "Unable to save notice"
				);
			}
		} finally {
			setSubmitting(false);
		}
	}

	async function handleTogglePublish(notice: AdminNotice) {
		setBusyId(notice.id);
		setError(null);
		try {
			await portalRequest<AdminNotice>(
				`${apiPrefix}/notices/${notice.id}/publish`,
				{
					method: "PATCH",
					body: JSON.stringify({ published: !notice.published }),
				}
			);
			setFeedback(
				!notice.published
					? `"${notice.title}" is now published.`
					: `"${notice.title}" unpublished (saved as draft).`
			);
			await loadNotices();
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Failed to update publish status"
			);
		} finally {
			setBusyId(null);
		}
	}

	async function handleConfirmDelete() {
		if (!deleteTarget) return;
		setBusyId(deleteTarget.id);
		setError(null);
		try {
			await portalRequest<void>(`${apiPrefix}/notices/${deleteTarget.id}`, {
				method: "DELETE",
			});
			setFeedback(`Notice "${deleteTarget.title}" deleted.`);
			setDeleteTarget(null);
			await loadNotices();
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to delete notice"
			);
		} finally {
			setBusyId(null);
		}
	}

	return (
		<section className="mc-panel">
			<div className="mc-panel-header">
				<div>
					<h2 className="mc-panel-title">Hospital Notices</h2>
					<p className="mc-panel-subtitle">
						Create and publish hospital-wide announcements.
						Published notices appear immediately on the public
						homepage banner.
					</p>
				</div>
				<div className="mc-actions">
					<button
						type="button"
						className="mc-btn mc-btn-ghost mc-btn-sm"
						onClick={() => void loadNotices()}
					>
						Refresh
					</button>
					<button
						type="button"
						className="mc-btn mc-btn-primary"
						onClick={openCreate}
					>
						+ New Notice
					</button>
				</div>
			</div>

			{feedback && (
				<AlertBanner
					tone="success"
					message={feedback}
					onDismiss={() => setFeedback(null)}
				/>
			)}
			{error && (
				<AlertBanner
					tone="error"
					message={error}
					onDismiss={() => setError(null)}
				/>
			)}

			{loading ? (
				<TableSkeleton rows={4} />
			) : !data || data.items.length === 0 ? (
				<EmptyState
					title="No hospital notices yet"
					description="Publish announcements about clinic hours, special services, or holiday schedules."
					action={
						<button
							type="button"
							className="mc-btn mc-btn-primary"
							onClick={openCreate}
						>
							+ New Notice
						</button>
					}
				/>
			) : (
				<>
					<div className="mc-table-wrap">
						<table className="mc-table">
							<thead>
								<tr>
									<th>Title &amp; Message</th>
									<th>Status</th>
									<th>Published / Updated</th>
									<th>Author</th>
									<th>Actions</th>
								</tr>
							</thead>
							<tbody>
								{data.items.map((n) => (
									<tr key={n.id}>
										<td style={{ maxWidth: 380 }}>
											<div className="mc-cell-main">
												{n.title}
											</div>
											<div className="mc-cell-sub">
												{n.body}
											</div>
										</td>
										<td>
											<StatusBadge
												value={
													n.published
														? "ACTIVE"
														: "INACTIVE"
												}
												label={
													n.published
														? "PUBLISHED"
														: "DRAFT"
												}
											/>
										</td>
										<td>
											<div className="mc-cell-main">
												{n.published
													? formatDateTime(
															n.publishedAt
													  )
													: "Not published"}
											</div>
											<div className="mc-cell-sub">
												Updated{" "}
												{formatDateTime(n.updatedAt)}
											</div>
										</td>
										<td>
											<div className="mc-cell-sub">
												{n.createdByName}
											</div>
										</td>
										<td>
											<div className="mc-actions">
												<button
													type="button"
													className="mc-btn mc-btn-secondary mc-btn-sm"
													onClick={() => openEdit(n)}
												>
													Edit
												</button>
												<button
													type="button"
													className={`mc-btn mc-btn-sm ${
														n.published
															? "mc-btn-warning"
															: "mc-btn-success"
													}`}
													disabled={busyId === n.id}
													onClick={() =>
														void handleTogglePublish(
															n
														)
													}
												>
													{n.published
														? "Unpublish"
														: "Publish"}
												</button>
												<button
													type="button"
													className="mc-btn mc-btn-danger mc-btn-sm"
													disabled={busyId === n.id}
													onClick={() =>
														setDeleteTarget(n)
													}
												>
													Delete
												</button>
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

			{/* Create / Edit Notice Modal */}
			<Modal
				open={modalOpen}
				title={editing ? "Edit Hospital Notice" : "New Hospital Notice"}
				subtitle="Published notices are shown on the public Lanka Care MediChannel homepage."
				onClose={() => setModalOpen(false)}
				footer={
					<>
						<button
							type="button"
							className="mc-btn mc-btn-ghost"
							onClick={() => setModalOpen(false)}
						>
							Cancel
						</button>
						<button
							type="submit"
							form="mc-notice-form"
							className="mc-btn mc-btn-primary"
							disabled={submitting}
						>
							{submitting
								? "Saving..."
								: editing
								? "Save Changes"
								: published
								? "Publish Notice"
								: "Save Draft"}
						</button>
					</>
				}
			>
				<form
					id="mc-notice-form"
					className="mc-form"
					onSubmit={handleSaveNotice}
				>
					{formError && (
						<AlertBanner tone="error" message={formError} />
					)}

					<div className="mc-field">
						<label className="mc-label" htmlFor="notice-title">
							Notice Title<span className="mc-required">*</span>
						</label>
						<input
							id="notice-title"
							type="text"
							maxLength={160}
							className={`mc-input${
								fieldErrors.title ? " mc-input-error" : ""
							}`}
							placeholder="e.g. Poya Day Clinic Schedule"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
						/>
						{fieldErrors.title && (
							<span className="mc-field-error">
								{fieldErrors.title}
							</span>
						)}
					</div>

					<div className="mc-field">
						<label className="mc-label" htmlFor="notice-body">
							Message Body<span className="mc-required">*</span>
						</label>
						<textarea
							id="notice-body"
							rows={4}
							maxLength={4000}
							className={`mc-textarea${
								fieldErrors.body ? " mc-input-error" : ""
							}`}
							placeholder="Enter full announcement details for patients and visitors..."
							value={body}
							onChange={(e) => setBody(e.target.value)}
						/>
						{fieldErrors.body && (
							<span className="mc-field-error">
								{fieldErrors.body}
							</span>
						)}
					</div>

					<label
						style={{
							display: "flex",
							alignItems: "center",
							gap: 8,
							fontSize: "0.9rem",
							fontWeight: 600,
							cursor: "pointer",
						}}
					>
						<input
							type="checkbox"
							checked={published}
							onChange={(e) => setPublished(e.target.checked)}
						/>
						Publish immediately to public homepage
					</label>
				</form>
			</Modal>

			{/* Delete Notice Modal */}
			<Modal
				open={deleteTarget !== null}
				title="Delete Notice?"
				subtitle="This permanently removes the notice from the database."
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
							onClick={() => void handleConfirmDelete()}
						>
							{busyId === deleteTarget?.id
								? "Deleting..."
								: "Delete Notice"}
						</button>
					</>
				}
			>
				{deleteTarget && (
					<AlertBanner
						tone="error"
						message={`Are you sure you want to permanently delete "${deleteTarget.title}"?`}
					/>
				)}
			</Modal>
		</section>
	);
}
