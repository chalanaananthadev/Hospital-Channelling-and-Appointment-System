"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import "@/styles/portal.css";
import {
	AlertBanner,
	EmptyState,
	TableSkeleton,
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { ManagerNav } from "@/components/manager/ManagerNav";
import {
	buildQuery,
	formatLkr,
	formatTime12h,
	PortalApiError,
	portalRequest,
	todayColomboIso,
} from "@/lib/portalClient";
import type { ChannelSession, PageResponse } from "@/types/portal";
import type {
	PaymentMethod,
	PaymentStatus,
	ReceptionAppointment,
} from "@/types/reception";

const NIC_REGEX = /^(\d{9}[VvXx]|\d{12})$/;

export default function ReceptionDeskPage() {
	const [data, setData] = useState<PageResponse<ReceptionAppointment> | null>(
		null
	);
	const [sessions, setSessions] = useState<ChannelSession[]>([]);

	const [date, setDate] = useState(todayColomboIso());
	const [search, setSearch] = useState("");
	const [querySearch, setQuerySearch] = useState("");
	const [filterSessionId, setFilterSessionId] = useState("");
	const [page, setPage] = useState(0);

	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [feedback, setFeedback] = useState<string | null>(null);
	const [busyId, setBusyId] = useState<string | null>(null);

	// Payment modal state
	const [paymentTarget, setPaymentTarget] =
		useState<ReceptionAppointment | null>(null);
	const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("PAID");
	const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("CASH");
	const [paymentError, setPaymentError] = useState<string | null>(null);
	const [paymentSubmitting, setPaymentSubmitting] = useState(false);

	// Walk-in modal state
	const [walkInOpen, setWalkInOpen] = useState(false);
	const [walkInSessionId, setWalkInSessionId] = useState("");
	const [walkInNic, setWalkInNic] = useState("");
	const [walkInPaymentStatus, setWalkInPaymentStatus] =
		useState<PaymentStatus>("PAID");
	const [walkInPaymentMethod, setWalkInPaymentMethod] =
		useState<PaymentMethod>("CASH");
	const [walkInFieldErrors, setWalkInFieldErrors] = useState<
		Record<string, string>
	>({});
	const [walkInFormError, setWalkInFormError] = useState<string | null>(null);
	const [walkInSubmitting, setWalkInSubmitting] = useState(false);

	const loadAppointments = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const qs = buildQuery({
				date: date || undefined,
				sessionId: filterSessionId || undefined,
				query: querySearch || undefined,
				page,
				size: 10,
			});
			const res = await portalRequest<PageResponse<ReceptionAppointment>>(
				`/manager/reception/appointments${qs}`
			);
			setData(res);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Failed to load appointments"
			);
		} finally {
			setLoading(false);
		}
	}, [date, filterSessionId, querySearch, page]);

	const loadSessionsForDate = useCallback(async () => {
		try {
			const qs = buildQuery({ date: date || undefined, size: 100 });
			const res = await portalRequest<PageResponse<ChannelSession>>(
				`/manager/sessions${qs}`
			);
			setSessions(res.items);
		} catch {
			// Non-blocking lookup
		}
	}, [date]);

	useEffect(() => {
		void loadAppointments();
	}, [loadAppointments]);

	useEffect(() => {
		void loadSessionsForDate();
	}, [loadSessionsForDate]);

	const bookableSessions = sessions.filter(
		(s) => s.status === "OPEN" || s.status === "IN_PROGRESS"
	);

	async function handleArrive(appointment: ReceptionAppointment) {
		setBusyId(appointment.appointmentId);
		setError(null);
		try {
			await portalRequest<ReceptionAppointment>(
				`/manager/reception/appointments/${appointment.appointmentId}/arrive`,
				{ method: "PATCH" }
			);
			setFeedback(
				`Appointment #${appointment.appointmentNumber} marked as ARRIVED (BR-08).`
			);
			await loadAppointments();
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Could not mark patient arrived"
			);
		} finally {
			setBusyId(null);
		}
	}

	async function handleSavePayment(e: FormEvent) {
		e.preventDefault();
		if (!paymentTarget) return;

		setPaymentSubmitting(true);
		setPaymentError(null);
		try {
			await portalRequest<ReceptionAppointment>(
				`/manager/reception/appointments/${paymentTarget.appointmentId}/payment`,
				{
					method: "PATCH",
					body: JSON.stringify({ paymentStatus, paymentMethod }),
				}
			);
			setFeedback(
				`Payment updated to ${paymentStatus} (${paymentMethod}) for #${paymentTarget.appointmentNumber}.`
			);
			setPaymentTarget(null);
			await loadAppointments();
		} catch (err) {
			setPaymentError(
				err instanceof Error ? err.message : "Could not record payment"
			);
		} finally {
			setPaymentSubmitting(false);
		}
	}

	function openWalkInModal() {
		setWalkInSessionId(bookableSessions[0]?.id ?? "");
		setWalkInNic("");
		setWalkInPaymentStatus("PAID");
		setWalkInPaymentMethod("CASH");
		setWalkInFieldErrors({});
		setWalkInFormError(null);
		setWalkInOpen(true);
	}

	async function handleWalkInSubmit(e: FormEvent) {
		e.preventDefault();
		const nextErrors: Record<string, string> = {};
		if (!walkInSessionId.trim()) {
			nextErrors.sessionId = "Select an open or running session";
		}
		if (!NIC_REGEX.test(walkInNic.trim())) {
			nextErrors.patientNic =
				"Enter a valid Sri Lankan NIC (9 digits + V/X, or 12 digits)";
		}

		if (Object.keys(nextErrors).length > 0) {
			setWalkInFieldErrors(nextErrors);
			return;
		}

		setWalkInSubmitting(true);
		setWalkInFieldErrors({});
		setWalkInFormError(null);
		try {
			const created = await portalRequest<ReceptionAppointment>(
				"/manager/reception/walk-in",
				{
					method: "POST",
					body: JSON.stringify({
						sessionId: walkInSessionId.trim(),
						patientNic: walkInNic.trim().toUpperCase(),
						paymentStatus: walkInPaymentStatus,
						paymentMethod: walkInPaymentMethod,
					}),
				}
			);
			setFeedback(
				`Walk-in booked: #${created.appointmentNumber} (${created.bookingReference}).`
			);
			setWalkInOpen(false);
			await loadAppointments();
			await loadSessionsForDate();
		} catch (err) {
			if (err instanceof PortalApiError) {
				setWalkInFieldErrors(err.fields);
				setWalkInFormError(err.message);
			} else {
				setWalkInFormError(
					err instanceof Error
						? err.message
						: "Walk-in booking failed"
				);
			}
		} finally {
			setWalkInSubmitting(false);
		}
	}

	return (
		<main className="mc-shell">
			{/* Hero Header */}
			<header className="mc-hero">
				<div>
					<span className="mc-hero-kicker">
						Channelling Centre · Reception
					</span>
					<h1>Reception Check-In Desk</h1>
					<p>
						Search daily appointments, check in physical patients
						(BR-08), log cash/card payments, and book walk-in
						patients with live slot locking.
					</p>
				</div>
				<div className="mc-hero-meta">
					<span className="mc-clock-pill">
						Date: {date || "All"} (Colombo)
					</span>
					<button
						type="button"
						className="mc-btn mc-btn-primary"
						onClick={openWalkInModal}
					>
						+ Walk-in Booking
					</button>
				</div>
			</header>

			<ManagerNav active="reception" />

			{/* Main Workspace Panel */}
			<section className="mc-panel">
				<div className="mc-panel-header">
					<div>
						<h2 className="mc-panel-title">
							Daily Appointments Queue
						</h2>
						<p className="mc-panel-subtitle">
							Clinical notes and reasons for visit are excluded
							per hospital medical privacy policy.
						</p>
					</div>
					<button
						type="button"
						className="mc-btn mc-btn-ghost mc-btn-sm"
						onClick={() => void loadAppointments()}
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
						placeholder="Search by booking reference or patient NIC..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
					/>
					<input
						type="date"
						className="mc-input"
						value={date}
						onChange={(e) => {
							setDate(e.target.value);
							setFilterSessionId("");
							setPage(0);
						}}
					/>
					<select
						className="mc-select"
						value={filterSessionId}
						onChange={(e) => {
							setFilterSessionId(e.target.value);
							setPage(0);
						}}
					>
						<option value="">All Sessions</option>
						{sessions.map((s) => (
							<option key={s.id} value={s.id}>
								{s.doctorName} ({formatTime12h(s.startTime)} ·{" "}
								{s.sessionType})
							</option>
						))}
					</select>
					<button type="submit" className="mc-btn mc-btn-secondary">
						Search
					</button>
					{(querySearch || filterSessionId) && (
						<button
							type="button"
							className="mc-btn mc-btn-ghost"
							onClick={() => {
								setSearch("");
								setQuerySearch("");
								setFilterSessionId("");
								setPage(0);
							}}
						>
							Clear
						</button>
					)}
				</form>

				{/* States: Loading / Empty / Table */}
				{loading ? (
					<TableSkeleton rows={5} />
				) : !data || data.items.length === 0 ? (
					<EmptyState
						title="No appointments found"
						description={`There are no matching appointments for ${date}.`}
						action={
							<button
								type="button"
								className="mc-btn mc-btn-primary"
								onClick={openWalkInModal}
							>
								+ Walk-in Booking
							</button>
						}
					/>
				) : (
					<>
						<div className="mc-table-wrap">
							<table className="mc-table">
								<thead>
									<tr>
										<th># / Reference</th>
										<th>Patient</th>
										<th>Doctor &amp; Type</th>
										<th>Est. Time</th>
										<th>Status</th>
										<th>Payment</th>
										<th>Actions</th>
									</tr>
								</thead>
								<tbody>
									{data.items.map((a) => (
										<tr key={a.appointmentId}>
											<td>
												<div className="mc-cell-main">
													#{a.appointmentNumber}
												</div>
												<div className="mc-cell-sub">
													{a.bookingReference}
												</div>
											</td>
											<td>
												<div className="mc-cell-main">
													{a.patientName ?? "—"}
												</div>
												<div className="mc-cell-sub">
													{a.patientPhone}
												</div>
											</td>
											<td>
												<div className="mc-cell-main">
													{a.doctorName ?? "—"}
												</div>
												<div className="mc-cell-sub">
													<StatusBadge
														value={a.sessionType}
													/>{" "}
													{a.roomName
														? `· ${a.roomName}`
														: ""}
												</div>
											</td>
											<td>
												<div className="mc-cell-main">
													{formatTime12h(
														a.estimatedTime
													)}
												</div>
												<div className="mc-cell-sub">
													{a.sessionDate}
												</div>
											</td>
											<td>
												<StatusBadge value={a.status} />
											</td>
											<td>
												<StatusBadge
													value={a.paymentStatus}
												/>
												<div className="mc-cell-sub">
													{a.paymentMethod ??
														"Unpaid"}{" "}
													· {formatLkr(a.fee)}
												</div>
											</td>
											<td>
												<div className="mc-actions">
													{a.sessionType ===
														"PHYSICAL" &&
														a.status ===
															"BOOKED" && (
															<button
																type="button"
																className="mc-btn mc-btn-success mc-btn-sm"
																disabled={
																	busyId ===
																	a.appointmentId
																}
																onClick={() =>
																	void handleArrive(
																		a
																	)
																}
															>
																{busyId ===
																a.appointmentId
																	? "Checking in..."
																	: "Mark Arrived"}
															</button>
														)}
													{a.status !==
														"CANCELLED" && (
														<button
															type="button"
															className="mc-btn mc-btn-secondary mc-btn-sm"
															disabled={
																busyId ===
																a.appointmentId
															}
															onClick={() => {
																setPaymentTarget(
																	a
																);
																setPaymentStatus(
																	a.paymentStatus
																);
																setPaymentMethod(
																	a.paymentMethod ??
																		"CASH"
																);
																setPaymentError(
																	null
																);
															}}
														>
															Payment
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
			</section>

			{/* Record Payment Modal */}
			<Modal
				open={paymentTarget !== null}
				title={
					paymentTarget
						? `Record Payment — #${paymentTarget.appointmentNumber}`
						: "Record Payment"
				}
				subtitle={
					paymentTarget
						? `${paymentTarget.patientName ?? "Patient"} · ${
								paymentTarget.bookingReference
						  } · ${formatLkr(paymentTarget.fee)}`
						: undefined
				}
				onClose={() => setPaymentTarget(null)}
				footer={
					<>
						<button
							type="button"
							className="mc-btn mc-btn-ghost"
							onClick={() => setPaymentTarget(null)}
						>
							Cancel
						</button>
						<button
							type="submit"
							form="mc-payment-form"
							className="mc-btn mc-btn-primary"
							disabled={paymentSubmitting}
						>
							{paymentSubmitting ? "Saving..." : "Save Payment"}
						</button>
					</>
				}
			>
				<form
					id="mc-payment-form"
					className="mc-form"
					onSubmit={handleSavePayment}
				>
					{paymentError && (
						<AlertBanner tone="error" message={paymentError} />
					)}

					<div className="mc-form-row">
						<div className="mc-field">
							<label className="mc-label" htmlFor="pay-status">
								Payment Status
								<span className="mc-required">*</span>
							</label>
							<select
								id="pay-status"
								className="mc-select"
								value={paymentStatus}
								onChange={(e) =>
									setPaymentStatus(
										e.target.value as PaymentStatus
									)
								}
							>
								<option value="PAID">PAID</option>
								<option value="PENDING">PENDING</option>
							</select>
						</div>

						<div className="mc-field">
							<label className="mc-label" htmlFor="pay-method">
								Payment Method
								<span className="mc-required">*</span>
							</label>
							<select
								id="pay-method"
								className="mc-select"
								value={paymentMethod}
								onChange={(e) =>
									setPaymentMethod(
										e.target.value as PaymentMethod
									)
								}
							>
								<option value="CASH">CASH</option>
								<option value="CARD">CARD</option>
							</select>
						</div>
					</div>
				</form>
			</Modal>

			{/* Walk-in Booking Modal */}
			<Modal
				open={walkInOpen}
				title="Walk-in Patient Booking"
				subtitle="Allocates the next sequential slot under concurrency lock (BR-03) and marks physical walk-ins ARRIVED."
				onClose={() => setWalkInOpen(false)}
				footer={
					<>
						<button
							type="button"
							className="mc-btn mc-btn-ghost"
							onClick={() => setWalkInOpen(false)}
						>
							Cancel
						</button>
						<button
							type="submit"
							form="mc-walkin-form"
							className="mc-btn mc-btn-primary"
							disabled={walkInSubmitting}
						>
							{walkInSubmitting
								? "Booking..."
								: "Create Walk-in Booking"}
						</button>
					</>
				}
			>
				<form
					id="mc-walkin-form"
					className="mc-form"
					onSubmit={handleWalkInSubmit}
				>
					{walkInFormError && (
						<AlertBanner tone="error" message={walkInFormError} />
					)}

					<div className="mc-field">
						<label className="mc-label" htmlFor="walkin-session">
							Channelling Session
							<span className="mc-required">*</span>
						</label>
						<select
							id="walkin-session"
							className={`mc-select${
								walkInFieldErrors.sessionId
									? " mc-input-error"
									: ""
							}`}
							value={walkInSessionId}
							onChange={(e) => setWalkInSessionId(e.target.value)}
						>
							<option value="">
								-- Select Open / Running Session --
							</option>
							{bookableSessions.map((s) => (
								<option key={s.id} value={s.id}>
									{s.doctorName} —{" "}
									{formatTime12h(s.startTime)} (
									{s.sessionType}, {s.numbersLeft} left)
								</option>
							))}
						</select>
						{walkInFieldErrors.sessionId && (
							<span className="mc-field-error">
								{walkInFieldErrors.sessionId}
							</span>
						)}
					</div>

					<div className="mc-field">
						<label className="mc-label" htmlFor="walkin-nic">
							Registered Patient NIC
							<span className="mc-required">*</span>
						</label>
						<input
							id="walkin-nic"
							type="text"
							className={`mc-input${
								walkInFieldErrors.patientNic
									? " mc-input-error"
									: ""
							}`}
							placeholder="e.g. 199512345678 or 951234567V"
							value={walkInNic}
							onChange={(e) => setWalkInNic(e.target.value)}
						/>
						{walkInFieldErrors.patientNic && (
							<span className="mc-field-error">
								{walkInFieldErrors.patientNic}
							</span>
						)}
					</div>

					<div className="mc-form-row">
						<div className="mc-field">
							<label
								className="mc-label"
								htmlFor="walkin-pay-status"
							>
								Payment Status
							</label>
							<select
								id="walkin-pay-status"
								className="mc-select"
								value={walkInPaymentStatus}
								onChange={(e) =>
									setWalkInPaymentStatus(
										e.target.value as PaymentStatus
									)
								}
							>
								<option value="PAID">PAID</option>
								<option value="PENDING">PENDING</option>
							</select>
						</div>

						<div className="mc-field">
							<label
								className="mc-label"
								htmlFor="walkin-pay-method"
							>
								Payment Method
							</label>
							<select
								id="walkin-pay-method"
								className="mc-select"
								value={walkInPaymentMethod}
								onChange={(e) =>
									setWalkInPaymentMethod(
										e.target.value as PaymentMethod
									)
								}
							>
								<option value="CASH">CASH</option>
								<option value="CARD">CARD</option>
							</select>
						</div>
					</div>
				</form>
			</Modal>
		</main>
	);
}
