import styles from "./proposal-ui.module.css";
export function StatusPill({ value }: { value: string }) {
  const tone = ["COMPLETED", "PAID", "OPEN"].includes(value) ? "success"
    : ["CANCELLED", "NO_SHOW"].includes(value) ? "danger"
    : ["PENDING", "ARRIVED"].includes(value) ? "warning" : "info";
  return <span className={styles.pill} data-tone={tone}><span aria-hidden="true">●</span> {value.replaceAll("_", " ")}</span>;
}
