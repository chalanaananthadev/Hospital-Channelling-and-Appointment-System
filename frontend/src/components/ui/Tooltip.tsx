"use client";

import { useId, type ReactNode } from "react";

/** Keyboard- and screen-reader-friendly tooltip (hover + focus-within). */
export function Tooltip({
  label,
  tip,
  children
}: {
  label: string;
  tip: string;
  children?: ReactNode;
}) {
  const tipId = useId();
  return (
    <span className="ds-tooltip-wrap">
      <button
        type="button"
        className="ds-tooltip-trigger"
        aria-describedby={tipId}
        aria-label={label}
      >
        {children ?? label}
      </button>
      <span id={tipId} role="tooltip" className="ds-tooltip-panel">
        {tip}
      </span>
    </span>
  );
}