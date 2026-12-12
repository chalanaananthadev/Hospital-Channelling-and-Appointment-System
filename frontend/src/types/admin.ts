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
	userId: string | null;
	userFullName: string;
	userEmail: string | null;
	userRole: UserRole | null;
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

import type { SessionStatus, SessionType } from "./portal";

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
	averageRating: number | null;
	ratingCount: number;
}

export interface AnalyticsDailyTrend {
	date: string;
	appointments: number;
	revenue: number;
}

export interface AnalyticsTodaySession {
	sessionId: string;
	doctorName: string;
	specialisationName: string;
	sessionType: SessionType;
	startTime: string;
	endTime: string;
	roomName: string;
	status: SessionStatus;
	totalBookings: number;
	maxPatients: number;
	nowServing: number | null;
	numbersLeft: number;
	delayMinutes: number;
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
	todaySessionsCount: number;
	activeSessionsCount: number;
	consultationTypeBreakdown: AnalyticsTypeBreakdown[];
	topDoctors: AnalyticsTopDoctor[];
	dailyTrend: AnalyticsDailyTrend[];
	todaySessions: AnalyticsTodaySession[];
}

export interface AnalyticsDailyRevenuePoint {
	date: string;
	collectedRevenue: number;
	pendingRevenue: number;
}

export interface RevenueAnalytics {
	fromDate: string;
	toDate: string;
	collectedRevenue: number;
	pendingRevenue: number;
	revenueByType: AnalyticsTypeBreakdown[];
	dailyRevenue: AnalyticsDailyRevenuePoint[];
}

export interface DoctorPerformance {
	fromDate: string;
	toDate: string;
	rankingMethod: string;
	ratingEligibility: string;
	doctors: AnalyticsTopDoctor[];
}
