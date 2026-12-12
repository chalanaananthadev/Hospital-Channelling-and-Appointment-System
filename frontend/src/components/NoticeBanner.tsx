
"use client";

import { useEffect, useState } from "react";
import { portalRequest } from "@/lib/portalClient";

interface Notice {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
}

export default function NoticeBanner({ compact = false }: { compact?: boolean }) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadNotices() {
      try {
        const data = await portalRequest<Notice[]>("/public/notices");
        setNotices(data);
      } catch (err) {
        console.error("Failed to load notices:", err);
        setError("Unable to load hospital announcements.");
      } finally {
        setLoading(false);
      }
    }

    loadNotices();
  }, []);

  const visibleNotices = compact ? notices.slice(0, 2) : notices;

  if (loading) {
    return (
      <section className={compact ? "notices notices-compact" : "notices"} aria-live="polite">
        <p className="muted">{compact ? "Loading announcements…" : "Loading hospital announcements…"}</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className={compact ? "notices notices-compact" : "notices"} role="status">
        <p className="error">{error}</p>
      </section>
    );
  }

  if (notices.length === 0) {
    if (compact) return null;
    return (
      <section className="notices home-section" aria-labelledby="announcements-heading">
        <h2 id="announcements-heading">Hospital announcements</h2>
        <p className="muted">There are no hospital announcements right now.</p>
      </section>
    );
  }

  return (
    <section
      className={compact ? "notices notices-compact home-section" : "notices home-section"}
      aria-labelledby="announcements-heading"
    >
      <h2 id="announcements-heading">Hospital announcements</h2>

      <div className="notice-list">
        {visibleNotices.map((notice) => (
          <article key={notice.id} className="notice-card">
            <h3>{notice.title}</h3>
            <p>{notice.body}</p>
            <small className="muted">
              Published:{" "}
              {new Date(notice.publishedAt).toLocaleDateString("en-LK")}
            </small>
          </article>
        ))}
      </div>
    </section>
  );
}