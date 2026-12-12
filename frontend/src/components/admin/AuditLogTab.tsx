"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertBanner, EmptyState, TableSkeleton } from "@/components/portal/FeedbackStates";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { auditActionLabel } from "@/lib/auditActionLabels";
import { buildQuery, portalRequest } from "@/lib/portalClient";
import type { AuditLogEntry, PageResponse } from "@/types/portal";

const ACTION_FILTERS = [
  "",
  "LOGIN_SUCCESS",
  "LOGIN_FAILURE",
  "ACCOUNT_LOCKED",
  "ACCOUNT_CREATED",
  "ACCOUNT_ACTIVATED",
  "ACCOUNT_DEACTIVATED",
  "ADMIN_PASSWORD_RESET",
  "PASSWORD_CHANGED"
];

export function AuditLogTab() {
  const [data, setData] = useState<PageResponse<AuditLogEntry> | null>(null);
  const [action, setAction] = useState("");
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = buildQuery({
        action: action || undefined,
        page,
        size: 20
      });
      const res = await portalRequest<PageResponse<AuditLogEntry>>(`/admin/audit-logs${qs}`);
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load audit log");
    } finally {
      setLoading(false);
    }
  }, [action, page]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section className="mc-panel" aria-label="Audit log">
      <div className="mc-panel-header">
        <div>
          <h2 className="mc-panel-title">Security audit log</h2>
          <p className="mc-panel-subtitle">
            Append-only records from the database. Entries cannot be edited or deleted from the application.
          </p>
        </div>
      </div>

      {error && <AlertBanner tone="error" message={error} onDismiss={() => setError(null)} />}

      <div className="mc-toolbar">
        <select
          className="mc-select"
          aria-label="Filter by action"
          value={action}
          onChange={(e) => { setAction(e.target.value); setPage(0); }}
        >
          {ACTION_FILTERS.map((value) => (
            <option key={value || "all"} value={value}>
              {value ? auditActionLabel(value) : "All actions"}
            </option>
          ))}
        </select>
      </div>

      {loading && <TableSkeleton rows={8} />}

      {!loading && data && data.items.length === 0 && (
        <EmptyState
          title="No audit entries"
          description="Try clearing the action filter or check again after staff activity."
        />
      )}

      {!loading && data && data.items.length > 0 && (
        <>
          <div className="mc-table-wrap">
            <table className="mc-table">
              <thead>
                <tr>
                  <th>When</th>
                  <th>Action</th>
                  <th>Actor</th>
                  <th>Entity</th>
                  <th>IP address</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((row) => (
                  <tr key={row.id}>
                    <td style={{ whiteSpace: "nowrap", fontSize: "0.85rem" }}>
                      {new Date(row.createdAt).toLocaleString("en-LK")}
                    </td>
                    <td>{auditActionLabel(row.action)}</td>
                    <td>
                      {row.actorName}
                      {row.actorRole && (
                        <span className="muted" style={{ display: "block", fontSize: "0.8rem" }}>
                          {row.actorRole}
                        </span>
                      )}
                    </td>
                    <td className="muted" style={{ fontSize: "0.85rem" }}>
                      {row.entityType}
                      {row.entityId && (
                        <span style={{ display: "block", fontSize: "0.75rem" }}>{row.entityId}</span>
                      )}
                    </td>
                    <td className="muted">{row.ipAddress ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PaginationBar
            page={data.page}
            size={data.size}
            totalElements={data.totalElements}
            totalPages={data.totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </section>
  );
}