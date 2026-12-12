export type UserRole = "CUSTOMER" | "DOCTOR" | "MANAGER" | "ADMIN";

export interface AdminUser {
	id: string;
	fullName: string;
	email: string;
	role: UserRole;
	active: boolean;
	mustChangePassword: boolean;
	locked: boolean;
	lastLoginAt: string | null;
	createdAt: string;
}

export interface CreateStaffPayload {
	fullName: string;
	email: string;
	role: "DOCTOR" | "MANAGER";
}

export interface StaffCreatedResponse {
	user: AdminUser;
	temporaryPassword: string;
}

export interface PasswordResetResponse {
	userId: string;
	email: string;
	temporaryPassword: string;
}

export type AuditAction =
	| "LOGIN_SUCCESS"
	| "LOGIN_FAILURE"
	| "ACCOUNT_LOCKED"
	| "ACCOUNT_CREATED"
	| "ACCOUNT_UPDATED"
	| "SESSION_CANCELLED"
	| "CLINICAL_RECORD_OPENED"
	| "PASSWORD_CHANGED";

export interface AuditLogEntry {
	id: string;
	actorId: string | null;
	actorName: string;
	actorEmail: string | null;
	actorRole: UserRole | null;
	action: AuditAction;
	entityType: string;
	entityId: string | null;
	ipAddress: string | null;
	createdAt: string;
}

export type FeedbackStatus = "PENDING" | "APPROVED" | "HIDDEN" | "DELETED";

export interface AdminFeedback {
	id: string;
	appointmentId: string;
	bookingReference: string;
	patientName: string;
	doctorName: string;
	rating: number;
	comment: string | null;
	status: FeedbackStatus;
	createdAt: string;
}

export interface AdminNotice {
	id: string;
	title: string;
	body: string;
	published: boolean;
	publishedAt: string | null;
	createdByName: string;
	createdAt: string;
	updatedAt: string;
}

export interface AnalyticsTypeBreakdown {
	type: "PHYSICAL" | "ONLINE";
	count: number;
	revenue: number;
}

export interface AnalyticsTopDoctor {
	doctorId: string;
	doctorName: string;
	specialisationName: string;
	totalAppointments: number;
	completedAppointments: number;
	revenue: number;
}

export interface AnalyticsDailyTrend {
	date: string;
	appointments: number;
	revenue: number;
}

export interface AnalyticsSummary {
	fromDate: string;
	toDate: string;
	totalAppointments: number;
	completedAppointments: number;
	noShowAppointments: number;
	cancelledAppointments: number;
	noShowRatePercent: number;
	totalRevenue: number;
	pendingRevenue: number;
	consultationTypeBreakdown: AnalyticsTypeBreakdown[];
	topDoctors: AnalyticsTopDoctor[];
	dailyTrend: AnalyticsDailyTrend[];
}
