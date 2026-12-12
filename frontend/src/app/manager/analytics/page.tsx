"use client";

import "@/styles/portal.css";
import { ManagerAnalyticsDashboard } from "@/components/manager/ManagerAnalyticsDashboard";
import { ManagerNav } from "@/components/manager/ManagerNav";

export default function ManagerAnalyticsPage() {
  return (
    <main id="main-content" className="mc-shell">
      <header className="mc-hero">
        <div>
          <span className="mc-hero-kicker">
            Lanka Care Hospital · Manager Reporting
          </span>
          <h1>Analytics &amp; Performance Reports</h1>
          <p>
            Track daily appointment trends, physical vs. online demand, collected vs. pending LKR revenue, no-show rates, doctor performance ratings, and today&apos;s live clinics.
          </p>
        </div>
      </header>

      <ManagerNav active="analytics" />

      <ManagerAnalyticsDashboard apiPrefix="/manager/analytics" />
    </main>
  );
}
