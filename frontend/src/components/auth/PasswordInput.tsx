"use client";

import { InputHTMLAttributes, ReactNode, useId, useState } from "react";

export type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
  hint?: ReactNode;
  hintId?: string;
  error?: string;
};

export function PasswordInput({
  label,
  hint,
  hintId,
  error,
  id,
  disabled,
  className,
  ...inputProps
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="ds-field">
      <label className="ds-label" htmlFor={inputId}>
        {label}
      </label>
      <div className="auth-password-row">
        <input
          {...inputProps}
          id={inputId}
          className={["ds-input", className].filter(Boolean).join(" ")}
          type={visible ? "text" : "password"}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
        />
        <button
          type="button"
          className="auth-show-password"
          disabled={disabled}
          aria-pressed={visible}
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((show) => !show)}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {hint}
      {error && (
        <span id={errorId} className="ds-field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}