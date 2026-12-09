import "@/styles/portal.css";

export default function AdminHomePage() {
  return (
    <main className="mc-shell">
      <header className="mc-hero">
        <div>
          <span className="mc-hero-kicker">
            Lanka Care Hospital · System Administration
          </span>
          <h1>Admin Console</h1>
          <p>
            Staff account governance and immutable security audit review. Clinic schedules, doctor profiles, rooms, and clinical notes are intentionally separated and blocked from this console.
          </p>
        </div>
      </header>

      <section className="mc-stats-grid" aria-label="Admin scope overview">
        <div className="mc-stat-card">
          <div className="mc-stat-label">Staff Provisioning</div>
          <div className="mc-stat-sub">
            Doctor &amp; Manager account creation and status control (pending Member 5 endpoints).
          </div>
        </div>
        <div className="mc-stat-card">
          <div className="mc-stat-label">Password Governance</div>
          <div className="mc-stat-sub">
            Staff password resets with forced change on next login (pending Member 5 endpoints).
          </div>
        </div>
        <div className="mc-stat-card">
          <div className="mc-stat-label">Immutable Audit Logs</div>
          <div className="mc-stat-sub">
            Database append-only triggers active; Admin audit log viewer UI pending Member 5.
          </div>
        </div>
        <div className="mc-stat-card">
          <div className="mc-stat-label">Privacy Guard</div>
          <div className="mc-stat-sub">
            Medical notes, prescriptions, reasons for visit, and patient chat remain strictly blocked.
          </div>
        </div>
      </section>

      <section className="mc-panel" aria-label="Admin implementation status">
        <div className="mc-panel-header">
          <div>
            <h2 className="mc-panel-title">Member 5 Admin Modules Pending</h2>
            <p className="mc-panel-subtitle">
              Role-based access boundaries are active on both frontend routing and backend Spring Security (`/api/admin/**`). Manager operations have been restored to `/manager`.
            </p>
          </div>
        </div>
        <p className="muted">
          Staff management (`/api/admin/**`) and immutable audit log viewer screens will appear here once implemented by Member 5.
        </p>
      </section>
    </main>
  );
}
