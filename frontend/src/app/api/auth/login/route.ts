import { NextRequest, NextResponse } from "next/server";
import { backendFetch, extractClientIp } from "@/lib/api";
import { cookieOptions, ACCESS_COOKIE } from "@/lib/cookies";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  // Member 4 walkthrough fix: reject native form bodies before backend login.
  const contentType = request.headers.get("content-type")
    ?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return NextResponse.json(
      { message: "Enable JavaScript and sign in from the login page." },
      { status: 415, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const payload = await request.json();
    const portal = payload?.portal === "patient" || payload?.portal === "staff" ? payload.portal : null;
    if (!portal) {
      return NextResponse.json(
        { message: "Enable JavaScript and sign in from the login page." },
        { status: 415, headers: { "Cache-Control": "no-store" } }
      );
    }
    const clientIp = extractClientIp(request);
    const extraHeaders: Record<string, string> = {};
    if (clientIp) {
      extraHeaders["X-Forwarded-For"] = clientIp;
    }

    const upstream = await backendFetch(
      "/api/auth/login",
      {
        method: "POST",
        body: JSON.stringify({
          email: payload?.email,
          password: payload?.password,
          portal
        })
      },
      null,
      extraHeaders
    );

    const body = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return NextResponse.json(body, { status: upstream.status });
    }

    const staffRoles = new Set(["DOCTOR", "MANAGER", "ADMIN"]);
    const allowed =
      portal === "patient" ? body.role === "CUSTOMER" : staffRoles.has(body.role);
    if (!allowed) {
      const rejected = NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
      rejected.cookies.set(ACCESS_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0, sameSite: "strict" });
      rejected.headers.set("Cache-Control", "no-store");
      return rejected;
    }

    const response = NextResponse.json(
      {
        userId: body.userId,
        role: body.role,
        fullName: body.fullName,
        mustChangePassword: body.mustChangePassword
      },
      { status: 200 }
    );
    response.cookies.set(ACCESS_COOKIE, body.accessToken, await cookieOptions());
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json(
      { message: "Service temporarily unavailable" },
      { status: 502 }
    );
  }
}
