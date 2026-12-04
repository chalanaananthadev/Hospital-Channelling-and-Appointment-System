import { OperationalQueueMonitor } from "@/components/realtime";

export default function ManagerHome() {
  return (
    <main>
      <section className="card">
        <h1>Manager desk</h1>
        <p className="muted">Member 5 will add reception, notices and reports. Clinical notes stay blocked.</p>
      </section>
      {/* Member 4 integration: reusable panel; Member 5 can embed it in a reception layout. */}
      <OperationalQueueMonitor />
    </main>
  );
}
