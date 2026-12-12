"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PasswordInput } from "@/components/auth/PasswordInput";

const ROLE_HOME: Record<string, string> = {
  CUSTOMER: "/patient",
  DOCTOR: "/doctor",
  MANAGER: "/manager",
  ADMIN: "/admin"
};

function safeNext(raw: string | null, role: string): string | null {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) return null;
  const path = raw.split("?")[0];
  const allowed =
    role === "CUSTOMER" ? path === "/patient" || path.startsWith("/patient/")
    : role === "DOCTOR" ? path === "/doctor" || path.startsWith("/doctor/")
    : role === "MANAGER" ? path === "/manager" || path.startsWith("/manager/")
    : role === "ADMIN" ? path === "/admin" || path.startsWith("/admin/")
    : false;
  return allowed ? raw : null;
}

export function PortalLoginForm({ portal }: { portal: "patient" | "staff" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);

  const rawNext = searchParams.get("next");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || pending) return;
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
          portal
        })
      });
      const body = await response.json().catch(() => ({}));
      setPending(false);
      if (!response.ok) {
        setError(body.message ?? "Invalid email or password");
        return;
      }
      if (body.mustChangePassword) {
        router.push("/change-password");
        router.refresh();
        return;
      }
      const destination = safeNext(rawNext, body.role) ?? ROLE_HOME[body.role] ?? "/";
      router.push(destination);
      router.refresh();
    } catch {
      setPending(false);
      setError("Service temporarily unavailable");
    }
  }

  const patient = portal === "patient";

  return (
    <main id="main-content" className="auth-main">
      <section className="card auth-card auth-card-elevated">
        <p className="auth-portal-kicker">{patient ? "Patient portal" : "Staff portal"}</p>
        <h1>{patient ? "Patient login" : "Hospital staff login"}</h1>
        <p className="muted">
          {patient
            ? "Sign in to book visits, see your queue, and read your visit summary."
            : "For authorised doctors, managers, and administrators."}
        </p>
        <form className="auth-form" method="post" action="/api/auth/login" onSubmit={onSubmit}>
          <div className="ds-field">
            <label className="ds-label" htmlFor="portal-login-email">
              Email address
            </label>
            <input
              id="portal-login-email"
              className="ds-input"
              name="email"
              type="email"
              required
              autoComplete="username"
              disabled={!ready || pending}
            />
          </div>
          <PasswordInput
            name="password"
            label="Password"
            autoComplete="current-password"
            required
            disabled={!ready || pending}
          />
          {error && (
            <p className="auth-error-banner state-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="ds-btn ds-btn-primary ds-btn-block" disabled={!ready || pending}>
            {!ready ? "Preparing sign in…" : pending ? "Signing in…" : "Log in"}
          </button>
          <noscript><p>Enable JavaScript to sign in.</p></noscript>
        </form>
        {patient ? (
          <p className="auth-links">
            <Link href="/register">Create a patient account</Link>
            <Link href="/staff/login">Staff login</Link>
          </p>
        ) : (
          <p className="auth-links">
            <Link href="/">Back to the patient website</Link>
          </p>
        )}
      </section>
    </main>
  );
}
