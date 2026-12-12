/**
 * Replace frontend/src/middleware.ts with this file (role-aware redirects).
 * Requires: frontend/src/lib/portalAccess.ts, frontend/src/lib/sessionToken.ts, JWT_SECRET in frontend .env
 */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ACCESS_COOKIE } from "@/lib/cookies";
import {
  isPatientArea,
  isStaffArea,
  loginPathForArea,
  ROLE_HOME,
  roleMayAccessPath,
  type AppRole
} from "@/lib/portalAccess";
import { roleFromAccessToken } from "@/lib/sessionToken";

function homeForRole(role: string): string {
  if (role in ROLE_HOME) {
    return ROLE_HOME[role as AppRole];
  }
  return "/";
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isLoginPatient = pathname === "/login";
  const isLoginStaff = pathname === "/staff/login";
  const isRegister = pathname === "/register";
  const protectedApp =
    isPatientArea(pathname) ||
    isStaffArea(pathname) ||
    pathname === "/change-password" ||
    isLoginPatient ||
    isLoginStaff ||
    isRegister;

  if (!protectedApp) {
    return NextResponse.next();
  }

  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  const needsAuth =
    isPatientArea(pathname) || isStaffArea(pathname) || pathname === "/change-password";

  const loginPath = loginPathForArea(pathname);

  if (!token) {
    if (!needsAuth) {
      return NextResponse.next();
    }
    const loginUrl = new URL(loginPath, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const role = await roleFromAccessToken(token);

  if (!role) {
    const loginUrl = new URL(loginPath, request.url);
    const res = needsAuth ? NextResponse.redirect(loginUrl) : NextResponse.next();
    res.cookies.delete(ACCESS_COOKIE);
    return res;
  }

  if (isLoginPatient || isLoginStaff || isRegister) {
    return NextResponse.redirect(new URL(homeForRole(role), request.url));
  }

  if (!roleMayAccessPath(role, pathname)) {
    return NextResponse.redirect(new URL(homeForRole(role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/patient/:path*",
    "/doctor/:path*",
    "/manager/:path*",
    "/admin/:path*",
    "/change-password",
    "/login",
    "/staff/login",
    "/register"
  ]
};