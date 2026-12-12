"use client";

import { useEffect, useState } from "react";
import { AlertBanner, EmptyState, TableSkeleton } from "@/components/portal/FeedbackStates";
import { portalRequest } from "@/lib/portalClient";

interface PublicNotice {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
}

export function HospitalServicesTab() {
  const [notices, setNotices] = useState<PublicNotice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    portalRequest<PublicNotice[]>("/public/notices", { signal: controller.signal })
      .then((rows) => setNotices(rows))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("Could not load published notices.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="mc-panel-grid">
      <section className="mc-panel" aria-labelledby="notices-heading">
        <h2 id="notices-heading" className="mc-panel-title">Published hospital notices</h2>
        <p className="mc-panel-subtitle">
          Read-only view of notices shown on the public homepage. Publishing and moderation tools use the hospital notices workflow on the server when configured.
        </p>
        {error && <AlertBanner tone="error" message={error} />}
        {loading && <TableSkeleton rows={3} />}
        {!loading && notices.length === 0 && (
          <EmptyState title="No published notices" description="Patients will not see an announcements section on the homepage when the list is empty." />
        )}
        {!loading && notices.length > 0 && (
          <ul className="mc-notice-list">
            {notices.map((notice) => (
              <li key={notice.id} className="mc-notice-item">
                <h3>{notice.title}</h3>
                <p>{notice.body}</p>
                <small className="muted">
                  Published {new Date(notice.publishedAt).toLocaleString("en-LK")}
                </small>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mc-panel" aria-labelledby="reports-heading">
        <h2 id="reports-heading" className="mc-panel-title">Analytics &amp; feedback</h2>
        <p className="mc-panel-subtitle">
          Session and catalog tools on this portal support day-to-day operations. Detailed revenue, no-show, and rating reports require the analytics endpoints described in the assignment brief — use the live monitor and session tables until those reports are connected.
        </p>
        <AlertBanner
          tone="info"
          message="Patient feedback is submitted after visits from the patient portal. Moderation screens appear here when manager feedback APIs are available."
        />
      </section>
    </div>
  );
}