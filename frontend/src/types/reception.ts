export type AppointmentStatus =
	| "BOOKED"
	| "ARRIVED"
	| "IN_CONSULTATION"
	| "COMPLETED"
	| "NO_SHOW"
	| "CANCELLED";

export type PaymentStatus = "PENDING" | "PAID";
export type PaymentMethod = "CASH" | "CARD";
export type SessionType = "PHYSICAL" | "ONLINE";

export interface ReceptionAppointment {
	appointmentId: string;
	bookingReference: string;
	appointmentNumber: number;
	sessionId: string;
	doctorName: string | null;
	roomName: string | null;
	sessionDate: string;
	estimatedTime: string;
	sessionType: SessionType;
	patientId: string;
	patientName: string | null;
	patientPhone: string;
	status: AppointmentStatus;
	paymentStatus: PaymentStatus;
	paymentMethod: PaymentMethod | null;
	fee: number;
}

export interface PageResponse<T> {
	content: T[];
	page: number;
	size: number;
	totalElements: number;
	totalPages: number;
}

export interface RecordPaymentPayload {
	paymentStatus: PaymentStatus;
	paymentMethod: PaymentMethod;
}

export interface WalkInBookingPayload {
	sessionId: string;
	patientNic: string;
	paymentStatus?: PaymentStatus;
	paymentMethod?: PaymentMethod;
}
