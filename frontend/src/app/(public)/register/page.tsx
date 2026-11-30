
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

interface FieldErrors {
  [key: string]: string;
}

export default function RegisterPage() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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

    // Frontend validation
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

      // Registration automatically creates a login session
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
    <main style={styles.page}>
      <section style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.heading}>Create Patient Account</h1>
          <p style={styles.subtitle}>
            Register with MediChannel to manage your hospital appointments.
          </p>
        </div>

        <form onSubmit={onSubmit} style={styles.form}>
          <label style={styles.label}>
            Full Name
            <input
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              required
              maxLength={120}
              style={styles.input}
            />
            {fieldErrors.fullName && (
              <span style={styles.error}>{fieldErrors.fullName}</span>
            )}
          </label>

          <label style={styles.label}>
            Email Address
            <input
              name="email"
              type="email"
              placeholder="example@gmail.com"
              autoComplete="email"
              required
              style={styles.input}
            />
            {fieldErrors.email && (
              <span style={styles.error}>{fieldErrors.email}</span>
            )}
          </label>

          <label style={styles.label}>
            Sri Lankan NIC
            <input
              name="nic"
              type="text"
              placeholder="199012345678 or 901234567V"
              required
              maxLength={12}
              style={styles.input}
            />
            {fieldErrors.nic && (
              <span style={styles.error}>{fieldErrors.nic}</span>
            )}
          </label>

          <label style={styles.label}>
            Date of Birth
            <input
              name="dateOfBirth"
              type="date"
              max={new Date().toLocaleDateString("en-CA", {
                timeZone: "Asia/Colombo",
              })}
              required
              style={styles.input}
            />
            {fieldErrors.dateOfBirth && (
              <span style={styles.error}>
                {fieldErrors.dateOfBirth}
              </span>
            )}
          </label>

          <label style={styles.label}>
            Gender
            <select
              name="gender"
              required
              defaultValue=""
              style={styles.input}
            >
              <option value="" disabled>
                Select gender
              </option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </label>

          <label style={styles.label}>
            Phone Number
            <input
              name="phone"
              type="tel"
              placeholder="07XXXXXXXX"
              maxLength={10}
              autoComplete="tel"
              required
              style={styles.input}
            />
            {fieldErrors.phone && (
              <span style={styles.error}>{fieldErrors.phone}</span>
            )}
          </label>

          <label style={styles.label}>
            Home Address
            <textarea
              name="address"
              placeholder="Enter your residential address"
              required
              maxLength={250}
              rows={3}
              style={{ ...styles.input, resize: "vertical" }}
            />
            {fieldErrors.address && (
              <span style={styles.error}>{fieldErrors.address}</span>
            )}
          </label>

          <label style={styles.label}>
            Password
            <div style={styles.passwordWrapper}>
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                autoComplete="new-password"
                required
                maxLength={72}
                style={{ ...styles.input, flex: 1 }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.showButton}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <small style={styles.hint}>
              Minimum 8 characters, including a letter, number and special
              character.
            </small>

            {fieldErrors.password && (
              <span style={styles.error}>{fieldErrors.password}</span>
            )}
          </label>

          {error && (
            <div role="alert" style={styles.errorBox}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.submitButton,
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p style={styles.footer}>
            Already have an account?{" "}
            <a href="/login" style={styles.link}>
              Sign in
            </a>
          </p>
        </form>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#f1f5f9",
    padding: "40px 16px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  card: {
    width: "100%",
    maxWidth: "550px",
    background: "#ffffff",
    padding: "32px",
    borderRadius: "14px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.07)",
  },
  header: {
    textAlign: "center",
    marginBottom: "28px",
  },
  heading: {
    color: "#075985",
    fontSize: "28px",
    fontWeight: 700,
    marginBottom: "10px",
  },
  subtitle: {
    color: "#64748b",
    lineHeight: 1.6,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
    color: "#334155",
    fontWeight: 600,
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    fontSize: "15px",
    background: "#ffffff",
    color: "#0f172a",
  },
  passwordWrapper: {
    display: "flex",
    gap: "8px",
  },
  showButton: {
    border: "1px solid #cbd5e1",
    background: "#f1f5f9",
    borderRadius: "7px",
    padding: "0 14px",
    cursor: "pointer",
  },
  hint: {
    color: "#64748b",
    fontWeight: 400,
    lineHeight: 1.5,
  },
  error: {
    color: "#dc2626",
    fontSize: "13px",
    fontWeight: 400,
  },
  errorBox: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: "12px",
    borderRadius: "7px",
    fontSize: "14px",
  },
  submitButton: {
    width: "100%",
    padding: "14px",
    background: "#0284c7",
    color: "#ffffff",
    border: "none",
    borderRadius: "7px",
    fontSize: "16px",
    fontWeight: 700,
    cursor: "pointer",
  },
  footer: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "14px",
  },
  link: {
    color: "#0284c7",
    fontWeight: 700,
    textDecoration: "none",
  },
};
