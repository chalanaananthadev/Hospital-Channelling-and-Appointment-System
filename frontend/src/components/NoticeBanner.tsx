
"use client";

import { useEffect, useState } from "react";
import { portalRequest } from "@/lib/portalClient";

interface Notice {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
}

export default function NoticeBanner() {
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

  if (loading) {
    return (
      <section style={styles.container}>
        <p>Loading hospital announcements...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section style={styles.container}>
        <p>{error}</p>
      </section>
    );
  }

  if (notices.length === 0) {
    return null;
  }

  return (
    <section style={styles.container}>
      <h2 style={styles.heading}>📢 Hospital Announcements</h2>

      <div style={styles.noticeList}>
        {notices.map((notice) => (
          <article key={notice.id} style={styles.notice}>
            <h3 style={styles.title}>{notice.title}</h3>

            <p style={styles.body}>{notice.body}</p>

            <small style={styles.date}>
              Published:{" "}
              {new Date(notice.publishedAt).toLocaleDateString("en-LK")}
            </small>
          </article>
        ))}
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: "100%",
    maxWidth: "1100px",
    margin: "30px auto",
    padding: "20px",
    boxSizing: "border-box",
  },
  heading: {
    fontSize: "26px",
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: "20px",
  },
  noticeList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "16px",
  },
  notice: {
    backgroundColor: "#eff6ff",
    borderLeft: "5px solid #0284c7",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.06)",
  },
  title: {
    color: "#075985",
    fontSize: "18px",
    marginTop: 0,
    marginBottom: "10px",
  },
  body: {
    color: "#334155",
    lineHeight: 1.6,
    whiteSpace: "pre-wrap",
  },
  date: {
    color: "#64748b",
    display: "block",
    marginTop: "12px",
  },
};
