"use client";

import { useRealtime } from "./RealtimeProvider";
import styles from "./realtime.module.css";

export function ConnectionIndicator({ syncing = false, error = false, lastSyncedAt }: {
  syncing?: boolean; error?: boolean; lastSyncedAt?: number | null;
}) {
  const { status } = useRealtime();
  const healthy = status === "connected" && !error;
  const staleDetail = lastSyncedAt ? " · showing last known data" : "";
  const label = error ? `Refresh unavailable${staleDetail}`
    : status === "connected" ? syncing || lastSyncedAt === null ? "Syncing live data…" : "Live updates connected"
    : status === "connecting" ? "Connecting…"
    : status === "reconnecting" ? `Reconnecting${staleDetail}`
    : `Live updates unavailable${staleDetail}`;
  return <span className={`${styles.connection} ${healthy ? styles.healthy : styles.stale}`} role="status">
    <span className={styles.dot} aria-hidden="true" />{label}
  </span>;
}
