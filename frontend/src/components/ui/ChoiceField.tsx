import type { InputHTMLAttributes, ReactNode } from "react";

export function CheckboxField({
  label,
  hint,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
  hint?: string;
}) {
  return (
    <label className="ds-choice">
      <input type="checkbox" className="ds-checkbox" {...props} />
      <span>
        {label}
        {hint && <span className="ds-hint ds-text-muted"> {hint}</span>}
      </span>
    </label>
  );
}

export function RadioField({
  label,
  name,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
}) {
  return (
    <label className="ds-choice">
      <input type="radio" className="ds-radio" name={name} {...props} />
      <span>{label}</span>
    </label>
  );
}