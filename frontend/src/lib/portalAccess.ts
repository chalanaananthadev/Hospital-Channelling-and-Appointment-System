/** Role ↔ URL prefixes for middleware and login redirects. */

export const STAFF_AREA_PREFIXES = ["/doctor", "/manager", "/admin"] as const;
export const PATIENT_AREA_PREFIXES = ["/patient"] as const;

export type AppRole = "CUSTOMER" | "DOCTOR" | "MANAGER" | "ADMIN";

export const ROLE_HOME: Record<AppRole, string> = {
  CUSTOMER: "/patient",
  DOCTOR: "/doctor",
  MANAGER: "/manager",
  ADMIN: "/admin"
};

export function isStaffArea(pathname: string): boolean {
  return STAFF_AREA_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function isPatientArea(pathname: string): boolean {
  return PATIENT_AREA_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function roleMayAccessPath(role: string, pathname: string): boolean {
  if (role === "CUSTOMER") {
    return isPatientArea(pathname) || pathname === "/change-password";
  }
  if (role === "DOCTOR") {
    return pathname.startsWith("/doctor") || pathname === "/change-password";
  }
  if (role === "MANAGER") {
    return pathname.startsWith("/manager") || pathname === "/change-password";
  }
  if (role === "ADMIN") {
    return pathname.startsWith("/admin") || pathname === "/change-password";
  }
  return false;
}

/** Open-redirect safe `next` — role must match destination prefix. */
export function safeNext(raw: string | null, role: string): string | null {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return null;
  }
  const path = raw.split("?")[0];
  return roleMayAccessPath(role, path) ? raw : null;
}

export function loginPathForArea(pathname: string): "/login" | "/staff/login" {
  return isStaffArea(pathname) ? "/staff/login" : "/login";
}