import { OperationalQueueMonitor } from "@/components/realtime";
import styles from "@/components/realtime/proposal-ui.module.css";

export default function ManagerHome() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.eyebrow}>LANKA CARE · OPERATIONS</span>
        <h1>Manager desk</h1>
        <p>Follow clinic progress, waiting queues and appointment availability in one place.</p>
      </section>
      {/* Member 4 integration: reusable panel; Member 5 can embed it in a reception layout. */}
      <OperationalQueueMonitor />
    </main>
  );
}
