"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRealtime } from "@/components/realtime/RealtimeProvider";
import { PasswordInput } from "@/components/auth/PasswordInput";

export default function ChangePasswordPage() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);
  const { refreshSession } = useRealtime();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess(false);

    const form = new FormData(event.currentTarget);
    const currentPassword = String(form.get("currentPassword") ?? "");
    const newPassword = String(form.get("newPassword") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword })
      });

      setPending(false);

      if (response.status === 204) {
        setSuccess(true);
        (event.target as HTMLFormElement).reset();
        // Member 4 integration: a successful password change may unlock connection eligibility.
        await refreshSession();
        return;
      }

      const body = await response.json().catch(() => ({}));
      setError(body.message ?? "Failed to change password. Please verify current credentials.");
    } catch {
      setPending(false);
      setError("Service temporarily unavailable. Please try again.");
    }
  }

  return (
    <main id="main-content" className="auth-main">
      <section className="card auth-card auth-card-elevated">
        <p className="auth-portal-kicker">Account security</p>
        <h1>Change password</h1>
        <p className="muted">
          Required for initial logins and accounts with temporary passwords.
        </p>

        {error && (
          <div role="alert" className="auth-error-banner state-error">
            {error}
          </div>
        )}
        {success && (
          <div role="status" className="auth-error-banner state-success">
            Password updated successfully.
          </div>
        )}

        <form className="auth-form" onSubmit={onSubmit}>
          <PasswordInput
            name="currentPassword"
            label="Current password"
            required
            autoComplete="current-password"
            disabled={pending}
          />

          <PasswordInput
            name="newPassword"
            label="New password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            disabled={pending}
            hint={
              <small className="ds-hint">At least 8 characters, with letters, numbers, and symbols.</small>
            }
          />

          <PasswordInput
            name="confirmPassword"
            label="Confirm new password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            disabled={pending}
          />

          <button type="submit" className="ds-btn ds-btn-primary ds-btn-block" disabled={pending}>
            {pending ? "Updating…" : "Update password"}
          </button>
        </form>

        <p className="auth-footer-text">
          Return to <Link href="/login">login</Link>
        </p>
      </section>
    </main>
  );
}
