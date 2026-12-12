"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import "@/styles/portal.css";
import { AuditLogsTab } from "@/components/admin/AuditLogsTab";
import { FeedbackModerationTab } from "@/components/admin/FeedbackModerationTab";
import { NoticesTab } from "@/components/admin/NoticesTab";
import { AnalyticsTab } from "@/components/admin/AnalyticsTab";
import {
	AlertBanner,
	EmptyState,
	TableSkeleton,
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { buildQuery, PortalApiError, portalRequest } from "@/lib/portalClient";
import type {
	AdminUser,
	PasswordResetResponse,
	StaffCreatedResponse,
	UserRole,
} from "@/types/admin";
import type { PageResponse } from "@/types/portal";

function formatDateTime(iso: string | null): string {
	if (!iso) return "Never";
	return new Date(iso).toLocaleString("en-LK", {
		timeZone: "Asia/Colombo",
		year: "numeric",
		month: "short",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export default function AdminConsolePage() {
	const [activeTab, setActiveTab] = useState<
		"users" | "audit" | "feedback" | "notices" | "analytics"
	>("users");

	const [data, setData] = useState<PageResponse<AdminUser> | null>(null);
	const [search, setSearch] = useState("");
	const [querySearch, setQuerySearch] = useState("");
	const [filterRole, setFilterRole] = useState<"" | UserRole>("");
	const [filterActive, setFilterActive] = useState<"" | "true" | "false">("");
	const [page, setPage] = useState(0);

	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [feedback, setFeedback] = useState<string | null>(null);
	const [busyId, setBusyId] = useState<string | null>(null);

	// Create Staff modal state
	const [createOpen, setCreateOpen] = useState(false);
	const [fullName, setFullName] = useState("");
	const [email, setEmail] = useState("");
	const [role, setRole] = useState<"DOCTOR" | "MANAGER">("DOCTOR");
	const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
	const [formError, setFormError] = useState<string | null>(null);
	const [submitting, setSubmitting] = useState(false);

	// One-time credential reveal modal (used for both Create & Reset Password)
	const [credentialReveal, setCredentialReveal] = useState<{
		title: string;
		email: string;
		temporaryPassword: string;
	} | null>(null);
	const [copied, setCopied] = useState(false);

	// Reset Password confirmation modal
	const [resetTarget, setResetTarget] = useState<AdminUser | null>(null);
	const [resetSubmitting, setResetSubmitting] = useState(false);

	const loadUsers = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const qs = buildQuery({
				search: querySearch || undefined,
				role: filterRole || undefined,
				active: filterActive === "" ? undefined : filterActive,
				page,
				size: 10,
			});
			const res = await portalRequest<PageResponse<AdminUser>>(
				`/admin/users${qs}`
			);
			setData(res);
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to load users"
			);
		} finally {
			setLoading(false);
		}
	}, [querySearch, filterRole, filterActive, page]);

	useEffect(() => {
		if (activeTab === "users") {
			void loadUsers();
		}
	}, [activeTab, loadUsers]);

	function openCreateModal() {
		setFullName("");
		setEmail("");
		setRole("DOCTOR");
		setFieldErrors({});
		setFormError(null);
		setCreateOpen(true);
	}

	async function handleCreateStaff(e: FormEvent) {
		e.preventDefault();
		const nextErrors: Record<string, string> = {};
		if (!fullName.trim()) nextErrors.fullName = "Full name is required";
		if (!email.trim() || !email.includes("@")) {
			nextErrors.email = "Enter a valid email address";
		}
		if (Object.keys(nextErrors).length > 0) {
			setFieldErrors(nextErrors);
			return;
		}

		setSubmitting(true);
		setFieldErrors({});
		setFormError(null);
		try {
			const res = await portalRequest<StaffCreatedResponse>(
				"/admin/users",
				{
					method: "POST",
					body: JSON.stringify({
						fullName: fullName.trim(),
						email: email.trim(),
						role,
					}),
				}
			);
			setCreateOpen(false);
			setCopied(false);
			setCredentialReveal({
				title: `${res.user.role} Account Created`,
				email: res.user.email,
				temporaryPassword: res.temporaryPassword,
			});
			setFeedback(
				`Created ${res.user.role} account for ${res.user.fullName}.`
			);
			await loadUsers();
		} catch (err) {
			if (err instanceof PortalApiError) {
				setFieldErrors(err.fields);
				setFormError(err.message);
			} else {
				setFormError(
					err instanceof Error
						? err.message
						: "Unable to create staff account"
				);
			}
		} finally {
			setSubmitting(false);
		}
	}

	async function handleToggleStatus(user: AdminUser) {
		setBusyId(user.id);
		setError(null);
		try {
			const updated = await portalRequest<AdminUser>(
				`/admin/users/${user.id}/status`,
				{
					method: "PATCH",
					body: JSON.stringify({ active: !user.active }),
				}
			);
			setFeedback(
				`${updated.fullName} is now ${
					updated.active ? "ACTIVE" : "INACTIVE"
				}.`
			);
			await loadUsers();
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Failed to update account status"
			);
		} finally {
			setBusyId(null);
		}
	}

	async function handleConfirmResetPassword() {
		if (!resetTarget) return;
		setResetSubmitting(true);
		setError(null);
		try {
			const res = await portalRequest<PasswordResetResponse>(
				`/admin/users/${resetTarget.id}/reset-password`,
				{ method: "POST" }
			);
			setResetTarget(null);
			setCopied(false);
			setCredentialReveal({
				title: "Staff Password Reset",
				email: res.email,
				temporaryPassword: res.temporaryPassword,
			});
			setFeedback(
				`Password reset for ${res.email}. User must change password on next login.`
			);
			await loadUsers();
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to reset password"
			);
			setResetTarget(null);
		} finally {
			setResetSubmitting(false);
		}
	}

	async function handleCopyPassword() {
		if (!credentialReveal) return;
		try {
			await navigator.clipboard.writeText(
				credentialReveal.temporaryPassword
			);
			setCopied(true);
		} catch {
			setCopied(false);
		}
	}

	return (
		<main
			className="mc-shell"
			style={{ display: "flex", flexDirection: "column", width: "100%" }}
		>
			{/* 1. Hero Banner */}
			<header className="mc-hero">
				<div>
					<span className="mc-hero-kicker">
						System Administration · Access Control
					</span>
					<h1>Admin Console</h1>
					<p>
						Provision Doctor and Manager accounts, manage user
						access, moderate patient feedback, publish hospital
						notices, and inspect the immutable audit trail.
					</p>
				</div>
				<div className="mc-hero-meta">
					<button
						type="button"
						className="mc-btn mc-btn-primary"
						onClick={openCreateModal}
					>
						+ Create Staff Account
					</button>
				</div>
			</header>

			{/* 2. Segmented Navigation Tabs */}
			<div className="mc-tabs" role="tablist" aria-label="Admin sections">
				<button
					type="button"
					role="tab"
					aria-selected={activeTab === "users"}
					className={`mc-tab${
						activeTab === "users" ? " mc-tab-active" : ""
					}`}
					onClick={() => setActiveTab("users")}
				>
					User Accounts
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={activeTab === "audit"}
					className={`mc-tab${
						activeTab === "audit" ? " mc-tab-active" : ""
					}`}
					onClick={() => setActiveTab("audit")}
				>
					Immutable Audit Logs
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={activeTab === "feedback"}
					className={`mc-tab${
						activeTab === "feedback" ? " mc-tab-active" : ""
					}`}
					onClick={() => setActiveTab("feedback")}
				>
					Feedback Moderation
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={activeTab === "notices"}
					className={`mc-tab${
						activeTab === "notices" ? " mc-tab-active" : ""
					}`}
					onClick={() => setActiveTab("notices")}
				>
					Hospital Notices
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={activeTab === "analytics"}
					className={`mc-tab${
						activeTab === "analytics" ? " mc-tab-active" : ""
					}`}
					onClick={() => setActiveTab("analytics")}
				>
					Analytics
				</button>
			</div>

			{/* 3. Active Tab Content */}
			<div role="tabpanel" style={{ width: "100%" }}>
				{activeTab === "audit" ? (
					<AuditLogsTab />
				) : activeTab === "feedback" ? (
					<FeedbackModerationTab />
				) : activeTab === "notices" ? (
					<NoticesTab />
				) : activeTab === "analytics" ? (
					<AnalyticsTab />
				) : (
					<section className="mc-panel">
						<div className="mc-panel-header">
							<div>
								<h2 className="mc-panel-title">
									User Accounts Directory
								</h2>
								<p className="mc-panel-subtitle">
									All account creations, status changes, and
									password resets are recorded in the
									immutable audit log.
								</p>
							</div>
							<button
								type="button"
								className="mc-btn mc-btn-ghost mc-btn-sm"
								onClick={() => void loadUsers()}
							>
								Refresh
							</button>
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

						{/* Filter Toolbar */}
						<form
							className="mc-toolbar"
							onSubmit={(e) => {
								e.preventDefault();
								setPage(0);
								setQuerySearch(search.trim());
							}}
						>
							<input
								type="search"
								className="mc-input mc-search-input"
								placeholder="Search by full name or email..."
								value={search}
								onChange={(e) => setSearch(e.target.value)}
							/>
							<select
								className="mc-select"
								value={filterRole}
								onChange={(e) => {
									setFilterRole(
										e.target.value as "" | UserRole
									);
									setPage(0);
								}}
							>
								<option value="">All Roles</option>
								<option value="DOCTOR">Doctor</option>
								<option value="MANAGER">Manager</option>
								<option value="CUSTOMER">
									Customer (Patient)
								</option>
								<option value="ADMIN">Admin</option>
							</select>
							<select
								className="mc-select"
								value={filterActive}
								onChange={(e) => {
									setFilterActive(
										e.target.value as "" | "true" | "false"
									);
									setPage(0);
								}}
							>
								<option value="">All Statuses</option>
								<option value="true">Active</option>
								<option value="false">Inactive</option>
							</select>
							<button
								type="submit"
								className="mc-btn mc-btn-secondary"
							>
								Filter
							</button>
							{(querySearch || filterRole || filterActive) && (
								<button
									type="button"
									className="mc-btn mc-btn-ghost"
									onClick={() => {
										setSearch("");
										setQuerySearch("");
										setFilterRole("");
										setFilterActive("");
										setPage(0);
									}}
								>
									Clear
								</button>
							)}
						</form>

						{/* Table / States */}
						{loading ? (
							<TableSkeleton rows={5} />
						) : !data || data.items.length === 0 ? (
							<EmptyState
								title="No user accounts found"
								description="Adjust your filters or create a new Doctor or Manager account."
								action={
									<button
										type="button"
										className="mc-btn mc-btn-primary"
										onClick={openCreateModal}
									>
										+ Create Staff Account
									</button>
								}
							/>
						) : (
							<>
								<div className="mc-table-wrap">
									<table className="mc-table">
										<thead>
											<tr>
												<th>User</th>
												<th>Role</th>
												<th>Account Status</th>
												<th>Last Login</th>
												<th>Actions</th>
											</tr>
										</thead>
										<tbody>
											{data.items.map((u) => {
												const isStaff =
													u.role === "DOCTOR" ||
													u.role === "MANAGER";

												return (
													<tr key={u.id}>
														<td>
															<div className="mc-cell-main">
																{u.fullName}
															</div>
															<div className="mc-cell-sub">
																{u.email}
															</div>
														</td>
														<td>
															<StatusBadge
																value={u.role}
															/>
														</td>
														<td>
															<div className="mc-actions">
																<StatusBadge
																	value={
																		u.active
																			? "ACTIVE"
																			: "INACTIVE"
																	}
																/>
																{u.locked && (
																	<StatusBadge
																		value="CANCELLED"
																		label="LOCKED"
																	/>
																)}
																{u.mustChangePassword && (
																	<StatusBadge
																		value="PENDING"
																		label="TEMP PASSWORD"
																	/>
																)}
															</div>
														</td>
														<td>
															<div className="mc-cell-main">
																{formatDateTime(
																	u.lastLoginAt
																)}
															</div>
															<div className="mc-cell-sub">
																Created{" "}
																{formatDateTime(
																	u.createdAt
																)}
															</div>
														</td>
														<td>
															<div className="mc-actions">
																<button
																	type="button"
																	className={`mc-btn mc-btn-sm ${
																		u.active
																			? "mc-btn-danger"
																			: "mc-btn-success"
																	}`}
																	disabled={
																		busyId ===
																		u.id
																	}
																	onClick={() =>
																		void handleToggleStatus(
																			u
																		)
																	}
																>
																	{busyId ===
																	u.id
																		? "Updating..."
																		: u.active
																		? "Deactivate"
																		: "Activate"}
																</button>
																{isStaff && (
																	<button
																		type="button"
																		className="mc-btn mc-btn-warning mc-btn-sm"
																		disabled={
																			busyId ===
																			u.id
																		}
																		onClick={() =>
																			setResetTarget(
																				u
																			)
																		}
																	>
																		Reset
																		Password
																	</button>
																)}
															</div>
														</td>
													</tr>
												);
											})}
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
				)}
			</div>

			{/* Create Staff Account Modal */}
			<Modal
				open={createOpen}
				title="Create Staff Account"
				subtitle="Generates a strong one-time temporary password. The user must change it on first login."
				onClose={() => setCreateOpen(false)}
				footer={
					<>
						<button
							type="button"
							className="mc-btn mc-btn-ghost"
							onClick={() => setCreateOpen(false)}
						>
							Cancel
						</button>
						<button
							type="submit"
							form="mc-create-staff-form"
							className="mc-btn mc-btn-primary"
							disabled={submitting}
						>
							{submitting ? "Creating..." : "Create Account"}
						</button>
					</>
				}
			>
				<form
					id="mc-create-staff-form"
					className="mc-form"
					onSubmit={handleCreateStaff}
				>
					{formError && (
						<AlertBanner tone="error" message={formError} />
					)}

					<div className="mc-field">
						<label className="mc-label" htmlFor="staff-name">
							Full Name<span className="mc-required">*</span>
						</label>
						<input
							id="staff-name"
							type="text"
							className={`mc-input${
								fieldErrors.fullName ? " mc-input-error" : ""
							}`}
							placeholder="e.g. Dr. Nadeesha Perera"
							value={fullName}
							onChange={(e) => setFullName(e.target.value)}
						/>
						{fieldErrors.fullName && (
							<span className="mc-field-error">
								{fieldErrors.fullName}
							</span>
						)}
					</div>

					<div className="mc-field">
						<label className="mc-label" htmlFor="staff-email">
							Work Email<span className="mc-required">*</span>
						</label>
						<input
							id="staff-email"
							type="email"
							className={`mc-input${
								fieldErrors.email ? " mc-input-error" : ""
							}`}
							placeholder="name@lankacare.lk"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>
						{fieldErrors.email && (
							<span className="mc-field-error">
								{fieldErrors.email}
							</span>
						)}
					</div>

					<div className="mc-field">
						<label className="mc-label" htmlFor="staff-role">
							Staff Role<span className="mc-required">*</span>
						</label>
						<select
							id="staff-role"
							className="mc-select"
							value={role}
							onChange={(e) =>
								setRole(e.target.value as "DOCTOR" | "MANAGER")
							}
						>
							<option value="DOCTOR">DOCTOR</option>
							<option value="MANAGER">MANAGER</option>
						</select>
						<span className="mc-field-hint">
							After creating a DOCTOR account, a Manager can link
							their clinical profile under Manager Desk → Doctors.
						</span>
					</div>
				</form>
			</Modal>

			{/* Reset Password Confirmation Modal */}
			<Modal
				open={resetTarget !== null}
				title="Reset Staff Password?"
				subtitle="Generates a new temporary password, unlocks the account, and forces a password change on next login."
				onClose={() => setResetTarget(null)}
				footer={
					<>
						<button
							type="button"
							className="mc-btn mc-btn-ghost"
							onClick={() => setResetTarget(null)}
						>
							Cancel
						</button>
						<button
							type="button"
							className="mc-btn mc-btn-danger-solid"
							disabled={resetSubmitting}
							onClick={() => void handleConfirmResetPassword()}
						>
							{resetSubmitting
								? "Resetting..."
								: "Confirm Password Reset"}
						</button>
					</>
				}
			>
				{resetTarget && (
					<AlertBanner
						tone="info"
						message={`You are about to reset the password for ${resetTarget.fullName} (${resetTarget.email}). Their current password will stop working immediately.`}
					/>
				)}
			</Modal>

			{/* One-Time Temporary Password Reveal Modal */}
			<Modal
				open={credentialReveal !== null}
				title={credentialReveal?.title ?? "Temporary Credentials"}
				subtitle="Copy and share this temporary password securely. It will not be shown again."
				onClose={() => setCredentialReveal(null)}
				footer={
					<>
						<button
							type="button"
							className="mc-btn mc-btn-secondary"
							onClick={() => void handleCopyPassword()}
						>
							{copied ? "Copied!" : "Copy Password"}
						</button>
						<button
							type="button"
							className="mc-btn mc-btn-primary"
							onClick={() => setCredentialReveal(null)}
						>
							Done
						</button>
					</>
				}
			>
				{credentialReveal && (
					<div className="mc-form">
						<div className="mc-field">
							<label className="mc-label">Account Email</label>
							<input
								className="mc-input"
								value={credentialReveal.email}
								readOnly
							/>
						</div>
						<div className="mc-field">
							<label className="mc-label">
								Temporary Password (One-Time)
							</label>
							<input
								className="mc-input"
								value={credentialReveal.temporaryPassword}
								readOnly
								style={{
									fontFamily: "monospace",
									fontWeight: 700,
								}}
							/>
						</div>
					</div>
				)}
			</Modal>
		</main>
	);
}
