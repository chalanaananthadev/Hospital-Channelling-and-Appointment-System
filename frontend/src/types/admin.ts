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
