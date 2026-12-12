
"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { PasswordInput } from "@/components/auth/PasswordInput";

interface FieldErrors {
  [key: string]: string;
}

export default function RegisterPage() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setFieldErrors({});
    setLoading(true);

    const form = new FormData(event.currentTarget);

    const payload = {
      fullName: String(form.get("fullName") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      nic: String(form.get("nic") ?? "").trim(),
      dateOfBirth: String(form.get("dateOfBirth") ?? ""),
      gender: String(form.get("gender") ?? ""),
      phone: String(form.get("phone") ?? "").trim(),
      address: String(form.get("address") ?? "").trim(),
      password: String(form.get("password") ?? ""),
    };

    const errors: FieldErrors = {};

    if (payload.fullName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      errors.email = "Enter a valid email address.";
    }

    if (!/^(\d{9}[VXvx]|\d{12})$/.test(payload.nic)) {
      errors.nic = "Enter a valid NIC (901234567V or 199012345678).";
    }

    if (!payload.dateOfBirth) {
      errors.dateOfBirth = "Date of birth is required.";
    } else if (new Date(payload.dateOfBirth) >= new Date()) {
      errors.dateOfBirth = "Date of birth must be in the past.";
    }

    if (!/^(07\d{8})$/.test(payload.phone)) {
      errors.phone = "Phone must be in 07XXXXXXXX format.";
    }

    if (payload.address.length < 3) {
      errors.address = "Please enter your address.";
    }

    if (
      payload.password.length < 8 ||
      !/[A-Za-z]/.test(payload.password) ||
      !/\d/.test(payload.password) ||
      !/[^A-Za-z0-9]/.test(payload.password)
    ) {
      errors.password =
        "Password needs 8+ characters, a letter, a number and a special character.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        const mapped: FieldErrors = {};

        for (const item of body.fieldErrors ?? []) {
          mapped[item.field] = item.message;
        }

        setFieldErrors(mapped);
        setError(body.message ?? "Unable to create your account.");
        return;
      }

      router.push("/patient");
      router.refresh();
    } catch (err) {
      console.error("Registration error:", err);
      setError("Server unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main-content" className="auth-main">
      <section className="card auth-card-wide auth-card-elevated">
        <p className="auth-portal-kicker">Patient registration</p>
        <h1>Create patient account</h1>
        <p className="muted">
          Create a <strong>patient account</strong> to book visits and manage appointments. Hospital staff accounts are created by your administrator — not on this page.
        </p>

        <form onSubmit={onSubmit} className="auth-form auth-form-wide">
          <label>
            Full name
            <input
              name="fullName"
              type="text"
              placeholder="Your full name"
              autoComplete="name"
              required
              maxLength={120}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? "err-fullName" : undefined}
            />
            {fieldErrors.fullName && (
              <span id="err-fullName" className="ds-field-error" role="alert">
                {fieldErrors.fullName}
              </span>
            )}
          </label>

          <label>
            Email address
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "err-email" : undefined}
            />
            {fieldErrors.email && (
              <span id="err-email" className="ds-field-error" role="alert">
                {fieldErrors.email}
              </span>
            )}
          </label>

          <label>
            Sri Lankan NIC
            <input
              name="nic"
              type="text"
              placeholder="199012345678 or 901234567V"
              required
              maxLength={12}
              aria-invalid={Boolean(fieldErrors.nic)}
              aria-describedby={fieldErrors.nic ? "err-nic" : undefined}
            />
            {fieldErrors.nic && (
              <span id="err-nic" className="ds-field-error" role="alert">
                {fieldErrors.nic}
              </span>
            )}
          </label>

          <label>
            Date of birth
            <input
              name="dateOfBirth"
              type="date"
              max={new Date().toLocaleDateString("en-CA", {
                timeZone: "Asia/Colombo",
              })}
              required
              aria-invalid={Boolean(fieldErrors.dateOfBirth)}
              aria-describedby={fieldErrors.dateOfBirth ? "err-dob" : undefined}
            />
            {fieldErrors.dateOfBirth && (
              <span id="err-dob" className="ds-field-error" role="alert">
                {fieldErrors.dateOfBirth}
              </span>
            )}
          </label>

          <label>
            Gender
            <select name="gender" required defaultValue="">
              <option value="" disabled>
                Select gender
              </option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </label>

          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              placeholder="07XXXXXXXX"
              maxLength={10}
              autoComplete="tel"
              required
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "err-phone" : undefined}
            />
            {fieldErrors.phone && (
              <span id="err-phone" className="ds-field-error" role="alert">
                {fieldErrors.phone}
              </span>
            )}
          </label>

          <label>
            Home address
            <textarea
              name="address"
              placeholder="Your residential address"
              required
              maxLength={250}
              rows={3}
              style={{ resize: "vertical" }}
              aria-invalid={Boolean(fieldErrors.address)}
              aria-describedby={fieldErrors.address ? "err-address" : undefined}
            />
            {fieldErrors.address && (
              <span id="err-address" className="ds-field-error" role="alert">
                {fieldErrors.address}
              </span>
            )}
          </label>

          <PasswordInput
            name="password"
            label="Password"
            placeholder="Create a strong password"
            autoComplete="new-password"
            required
            maxLength={72}
            hintId="password-hint"
            error={fieldErrors.password}
            hint={
              <small id="password-hint" className="ds-hint">
                Minimum 8 characters, including a letter, number and special character.
              </small>
            }
          />

          {error && (
            <div role="alert" className="auth-error-banner state-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="ds-btn ds-btn-primary ds-btn-block"
            disabled={loading}
          >
            {loading ? "Creating account…" : "Create account"}
          </button>

          <p className="auth-footer-text">
            Already have an account? <Link href="/login">Sign in</Link>
          </p>
        </form>
      </section>
    </main>
  );
}