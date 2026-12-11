import {
	PageResponse,
	ReceptionAppointment,
	RecordPaymentPayload,
	WalkInBookingPayload,
} from "@/types/reception";

const API_BASE = process.env.API_URL ?? "";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
	const res = await fetch(`${API_BASE}${path}`, {
		credentials: "include", // sends the HttpOnly JWT cookie
		headers: {
			"Content-Type": "application/json",
			...(options?.headers ?? {}),
		},
		...options,
	});

	if (!res.ok) {
		const errorBody = await res.json().catch(() => ({}));
		throw new Error(errorBody.message || `Request failed (${res.status})`);
	}

	return res.json();
}

export function searchReceptionAppointments(params: {
	date?: string;
	sessionId?: string;
	query?: string;
	page?: number;
	size?: number;
}) {
	const search = new URLSearchParams();
	if (params.date) search.set("date", params.date);
	if (params.sessionId) search.set("sessionId", params.sessionId);
	if (params.query) search.set("query", params.query);
	if (params.page !== undefined) search.set("page", String(params.page));
	if (params.size !== undefined) search.set("size", String(params.size));

	return request<PageResponse<ReceptionAppointment>>(
		`/api/manager/reception/appointments?${search.toString()}`
	);
}

export function markAppointmentArrived(appointmentId: string) {
	return request<ReceptionAppointment>(
		`/api/manager/reception/appointments/${appointmentId}/arrive`,
		{ method: "PATCH" }
	);
}

export function recordAppointmentPayment(
	appointmentId: string,
	payload: RecordPaymentPayload
) {
	return request<ReceptionAppointment>(
		`/api/manager/reception/appointments/${appointmentId}/payment`,
		{
			method: "PATCH",
			body: JSON.stringify(payload),
		}
	);
}

export function createWalkInBooking(payload: WalkInBookingPayload) {
	return request<ReceptionAppointment>(`/api/manager/reception/walk-in`, {
		method: "POST",
		body: JSON.stringify(payload),
	});
}
