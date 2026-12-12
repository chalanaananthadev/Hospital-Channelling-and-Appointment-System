"use client";

import "@/styles/portal.css";
import { useCallback, useEffect, useState } from "react";
import { StaffAccountsTab } from "@/components/admin/StaffAccountsTab";
import { AuditLogTab } from "@/components/admin/AuditLogTab";
import { portalRequest } from "@/lib/portalClient";
import type { AdminDashboardSummary } from "@/types/portal";

type AdminTab = "dashboard" | "staff" | "audit";

export function AdminPortal() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [summary, setSummary] = useState<AdminDashboardSummary | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const refreshSummary = useCallback(async () => {
    try {
      const data = await portalRequest<AdminDashboardSummary>("/admin/dashboard");
      setSummary(data);
      setLoadError(null);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Dashboard unavailable");
    }
  }, []);

  useEffect(() => {
    void refreshSummary();
  }, [refreshSummary]);

  return (
    <main id="main-content" className="mc-shell">
      <header className="mc-hero">
        <div>
          <span className="mc-hero-kicker">Lanka Care Hospital · System Administration</span>
          <h1>Admin Console</h1>
          <p>
            Staff account governance and read-only security audit review. Clinical schedules, doctor profiles, rooms, consultation notes, and patient chat are not available in this portal.
          </p>
        </div>
      </header>

      {activeTab === "dashboard" && summary && (
        <section className="mc-stats-grid" aria-label="System overview">
          <div className="mc-stat-card">
            <div className="mc-stat-label">Active doctors</div>
            <div className="mc-stat-value">{summary.activeDoctors}</div>
            <div className="mc-stat-sub">{summary.inactiveDoctors} inactive</div>
          </div>
          <div className="mc-stat-card">
            <div className="mc-stat-label">Active managers</div>
            <div className="mc-stat-value">{summary.activeManagers}</div>
            <div className="mc-stat-sub">{summary.inactiveManagers} inactive</div>
          </div>
          <div className="mc-stat-card">
            <div className="mc-stat-label">Administrators</div>
            <div className="mc-stat-value">{summary.adminAccounts}</div>
            <div className="mc-stat-sub">Bootstrap-managed accounts</div>
          </div>
          <div className="mc-stat-card">
            <div className="mc-stat-label">Audit events (24h)</div>
            <div className="mc-stat-value">{summary.auditEventsLast24Hours}</div>
            <div className="mc-stat-sub">{summary.lockedStaffAccounts} locked staff accounts</div>
          </div>
        </section>
      )}

      {loadError && activeTab === "dashboard" && (
        <p className="error" role="alert">{loadError}</p>
      )}

      <nav className="mc-tabs" aria-label="Admin sections">
        <button
          type="button"
          className={`mc-tab${activeTab === "dashboard" ? " mc-tab-active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>
        <button
          type="button"
          className={`mc-tab${activeTab === "staff" ? " mc-tab-active" : ""}`}
          onClick={() => setActiveTab("staff")}
        >
          Staff accounts
        </button>
        <button
          type="button"
          className={`mc-tab${activeTab === "audit" ? " mc-tab-active" : ""}`}
          onClick={() => setActiveTab("audit")}
        >
          Audit log
        </button>
      </nav>

      {activeTab === "dashboard" && (
        <section className="mc-panel" aria-label="Admin guidance">
          <h2 className="mc-panel-title">What belongs here</h2>
          <ul className="muted" style={{ margin: 0, paddingLeft: "1.25rem", lineHeight: 1.7 }}>
            <li>Create <strong>Doctor</strong> and <strong>Manager</strong> login accounts with temporary passwords.</li>
            <li>Activate or deactivate staff logins; reset passwords when required.</li>
            <li>After creating a Doctor login, a Manager must link the <strong>doctor professional profile</strong> in the Manager portal.</li>
            <li>Review immutable audit entries for sign-in and account changes.</li>
          </ul>
          <p className="muted" style={{ marginTop: 16 }}>
            Patient accounts are created only through public registration at <strong>/register</strong>.
          </p>
        </section>
      )}

      {activeTab === "staff" && (
        <StaffAccountsTab onChanged={refreshSummary} />
      )}

      {activeTab === "audit" && <AuditLogTab />}
    </main>
  );
}