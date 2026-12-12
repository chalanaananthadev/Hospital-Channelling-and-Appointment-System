import type { ReactNode } from "react";

export function Card({
  title,
  children,
  className = ""
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`ds-card ${className}`.trim()}>
      {title && <h2 className="ds-card-title">{title}</h2>}
      {children}
    </section>
  );
}