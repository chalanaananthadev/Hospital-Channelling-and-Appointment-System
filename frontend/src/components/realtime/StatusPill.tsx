import { appointmentStatusLabel } from "@/lib/appointmentStatusLabels";
import styles from "./proposal-ui.module.css";

export function StatusPill({ value }: { value: string }) {
  const key = value.toUpperCase();
  const tone = ["COMPLETED", "PAID", "OPEN"].includes(key) ? "success"
    : ["CANCELLED", "NO_SHOW"].includes(key) ? "danger"
    : ["PENDING", "ARRIVED"].includes(key) ? "warning" : "info";
  const label = appointmentStatusLabel(value);
  return (
    <span className={styles.pill} data-tone={tone}>
      <span aria-hidden="true">●</span> {label}
    </span>
  );
}
