import type { InputHTMLAttributes, ReactNode } from "react";

export function TextField({
  label,
  hint,
  error,
  id,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
}) {
  const fieldId = id ?? props.name;
  return (
    <div className="ds-field">
      <label className="ds-label" htmlFor={fieldId}>
        {label}
      </label>
      <input id={fieldId} className="ds-input" aria-invalid={Boolean(error)} {...props} />
      {hint && !error && <span className="ds-hint">{hint}</span>}
      {error && (
        <span className="ds-field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export function SelectField({
  label,
  error,
  children,
  id,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  const fieldId = id ?? props.name;
  return (
    <div className="ds-field">
      <label className="ds-label" htmlFor={fieldId}>
        {label}
      </label>
      <select id={fieldId} className="ds-select" aria-invalid={Boolean(error)} {...props}>
        {children}
      </select>
      {error && (
        <span className="ds-field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}