"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertBanner,
  EmptyState,
  TableSkeleton
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { buildQuery, PortalApiError, portalRequest } from "@/lib/portalClient";
import type { PageResponse, StaffAccount, StaffRole } from "@/types/portal";

const ROLE_LABEL: Record<StaffRole, string> = {
  DOCTOR: "Doctor",
  MANAGER: "Manager",
  ADMIN: "Administrator"
};

interface StaffAccountsTabProps {
  onChanged?: () => void;
}

export function StaffAccountsTab({ onChanged }: StaffAccountsTabProps) {
  const [data, setData] = useState<PageResponse<StaffAccount> | null>(null);
  const [roleFilter, setRoleFilter] = useState("");
  const [activeFilter, setActiveFilter] = useState("");
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [createOpen, setCreateOpen] = useState(false);
  const [resetTarget, setResetTarget] = useState<StaffAccount | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"DOCTOR" | "MANAGER">("DOCTOR");
  const [tempPassword, setTempPassword] = useState("");
  const [resetPassword, setResetPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = buildQuery({
        role: roleFilter || undefined,
        active: activeFilter === "" ? undefined : activeFilter,
        page,
        size: 15
      });
      const res = await portalRequest<PageResponse<StaffAccount>>(`/admin/staff${qs}`);
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load staff accounts");
    } finally {
      setLoading(false);
    }
  }, [roleFilter, activeFilter, page]);

  useEffect(() => {
    void load();
  }, [load]);

  function openCreate() {
    setFullName("");
    setEmail("");
    setRole("DOCTOR");
    setTempPassword("");
    setFormError(null);
    setCreateOpen(true);
  }

  async function submitCreate(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    setSubmitting(true);
    try {
      await portalRequest<StaffAccount>("/admin/staff", {
        method: "POST",
        body: JSON.stringify({
          fullName,
          email,
          role,
          temporaryPassword: tempPassword
        })
      });
      setCreateOpen(false);
      setFeedback(`${ROLE_LABEL[role]} account created. The user must change their password at first sign-in.`);
      setPage(0);
      await load();
      onChanged?.();
    } catch (err) {
      setFormError(err instanceof PortalApiError ? err.message : "Unable to create account");
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleActive(account: StaffAccount) {
    if (account.role === "ADMIN") return;
    const next = !account.active;
    const message = next
      ? `Reactivate ${account.fullName}?`
      : `Deactivate ${account.fullName}? They will not be able to sign in.`;
    if (!window.confirm(message)) return;

    setActionId(account.id);
    try {
      await portalRequest<StaffAccount>(`/admin/staff/${account.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ active: next })
      });
      setFeedback(next ? "Account activated." : "Account deactivated.");
      await load();
      onChanged?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setActionId(null);
    }
  }

  async function submitReset(event: FormEvent) {
    event.preventDefault();
    if (!resetTarget) return;
    setFormError(null);
    setSubmitting(true);
    try {
      await portalRequest<StaffAccount>(`/admin/staff/${resetTarget.id}/reset-password`, {
        method: "POST",
        body: JSON.stringify({ temporaryPassword: resetPassword })
      });
      setFeedback(`Temporary password set for ${resetTarget.fullName}. They must change it at next sign-in.`);
      setResetTarget(null);
      setResetPassword("");
      await load();
    } catch (err) {
      setFormError(err instanceof PortalApiError ? err.message : "Password reset failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mc-panel" aria-label="Staff accounts">
      <div className="mc-panel-header">
        <div>
          <h2 className="mc-panel-title">Staff accounts</h2>
          <p className="mc-panel-subtitle">
            Create Doctor and Manager login accounts. Professional doctor profiles are still managed in the Manager portal.
          </p>
        </div>
        <button type="button" className="mc-btn mc-btn-primary" onClick={openCreate}>
          Create staff account
        </button>
      </div>

      {feedback && (
        <AlertBanner tone="success" message={feedback} onDismiss={() => setFeedback(null)} />
      )}
      {error && <AlertBanner tone="error" message={error} onDismiss={() => setError(null)} />}

      <div className="mc-toolbar">
        <select
          className="mc-select"
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) => { setRoleFilter(e.target.value); setPage(0); }}
        >
          <option value="">All staff roles</option>
          <option value="DOCTOR">Doctor</option>
          <option value="MANAGER">Manager</option>
          <option value="ADMIN">Administrator</option>
        </select>
        <select
          className="mc-select"
          aria-label="Filter by status"
          value={activeFilter}
          onChange={(e) => { setActiveFilter(e.target.value); setPage(0); }}
        >
          <option value="">Active and inactive</option>
          <option value="true">Active only</option>
          <option value="false">Inactive only</option>
        </select>
      </div>

      {loading && <TableSkeleton rows={6} />}
      {!loading && data && data.items.length === 0 && (
        <EmptyState
          title="No staff accounts"
          description="Create a Doctor or Manager login, then link Doctor accounts to profiles in the Manager portal."
          action={
            <button type="button" className="mc-btn mc-btn-secondary" onClick={openCreate}>
              Create staff account
            </button>
          }
        />
      )}

      {!loading && data && data.items.length > 0 && (
        <>
          <div className="mc-table-wrap">
            <table className="mc-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Sign-in</th>
                  <th>Doctor profile</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {data.items.map((row) => {
                  const busy = actionId === row.id;
                  const adminRow = row.role === "ADMIN";
                  const statusValue = !row.active ? "INACTIVE" : row.locked ? "ARRIVED" : "ACTIVE";
                  const statusLabel = !row.active ? "Inactive" : row.locked ? "Locked" : "Active";
                  return (
                    <tr key={row.id}>
                      <td>{row.fullName}</td>
                      <td>{row.email}</td>
                      <td>{ROLE_LABEL[row.role]}</td>
                      <td>
                        <StatusBadge value={statusValue} label={statusLabel} />
                        {row.mustChangePassword && row.active && (
                          <span className="muted" style={{ display: "block", fontSize: "0.8rem", marginTop: 4 }}>
                            Must change password
                          </span>
                        )}
                      </td>
                      <td className="muted" style={{ fontSize: "0.85rem" }}>
                        {row.lastLoginAt
                          ? new Date(row.lastLoginAt).toLocaleString("en-LK")
                          : "Never"}
                      </td>
                      <td>
                        {row.role === "DOCTOR" ? (
                          row.doctorProfileLinked ? (
                            <StatusBadge value="ACTIVE" label="Profile linked" />
                          ) : (
                            <StatusBadge value="PENDING" label="No profile yet" />
                          )
                        ) : (
                          <span className="muted">—</span>
                        )}
                      </td>
                      <td>
                        <div className="mc-actions">
                          {!adminRow && (
                            <>
                              <button
                                type="button"
                                className="mc-btn mc-btn-ghost mc-btn-sm"
                                disabled={busy}
                                onClick={() => toggleActive(row)}
                              >
                                {row.active ? "Deactivate" : "Activate"}
                              </button>
                              <button
                                type="button"
                                className="mc-btn mc-btn-secondary mc-btn-sm"
                                disabled={busy}
                                onClick={() => {
                                  setResetTarget(row);
                                  setResetPassword("");
                                  setFormError(null);
                                }}
                              >
                                Reset password
                              </button>
                            </>
                          )}
                          {adminRow && (
                            <span className="muted" style={{ fontSize: "0.8rem" }}>
                              Protected
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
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

      <Modal
        open={createOpen}
        title="Create staff account"
        onClose={() => !submitting && setCreateOpen(false)}
        footer={
          <>
            <button type="button" className="mc-btn mc-btn-ghost" disabled={submitting} onClick={() => setCreateOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="admin-create-staff" className="mc-btn mc-btn-primary" disabled={submitting}>
              {submitting ? "Creating…" : "Create account"}
            </button>
          </>
        }
      >
        <form id="admin-create-staff" onSubmit={submitCreate} className="mc-form">
          <div className="mc-field">
            <label className="mc-label" htmlFor="staff-name">Full name</label>
            <input id="staff-name" className="mc-input" value={fullName} onChange={(e) => setFullName(e.target.value)} required maxLength={120} />
          </div>
          <div className="mc-field">
            <label className="mc-label" htmlFor="staff-email">Email address</label>
            <input id="staff-email" className="mc-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="off" />
          </div>
          <div className="mc-field">
            <label className="mc-label" htmlFor="staff-role">Role</label>
            <select id="staff-role" className="mc-select" value={role} onChange={(e) => setRole(e.target.value as "DOCTOR" | "MANAGER")}>
              <option value="DOCTOR">Doctor</option>
              <option value="MANAGER">Manager</option>
            </select>
          </div>
          <div className="mc-field">
            <label className="mc-label" htmlFor="staff-temp-password">Temporary password</label>
            <input
              id="staff-temp-password"
              className="mc-input"
              type="password"
              value={tempPassword}
              onChange={(e) => setTempPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
            <span className="mc-field-hint">8+ characters with a letter, number and symbol. User must change it at first sign-in.</span>
          </div>
          {formError && <AlertBanner tone="error" message={formError} />}
        </form>
      </Modal>

      <Modal
        open={Boolean(resetTarget)}
        title={resetTarget ? `Reset password — ${resetTarget.fullName}` : "Reset password"}
        onClose={() => !submitting && setResetTarget(null)}
        footer={
          <>
            <button type="button" className="mc-btn mc-btn-ghost" disabled={submitting} onClick={() => setResetTarget(null)}>
              Cancel
            </button>
            <button type="submit" form="admin-reset-password" className="mc-btn mc-btn-primary" disabled={submitting}>
              {submitting ? "Saving…" : "Set temporary password"}
            </button>
          </>
        }
      >
        <form id="admin-reset-password" onSubmit={submitReset} className="mc-form">
          <p className="muted">
            Set a temporary password. The staff member must change it after signing in at{" "}
            <strong>/staff/login</strong>.
          </p>
          <div className="mc-field">
            <label className="mc-label" htmlFor="reset-temp-password">Temporary password</label>
            <input
              id="reset-temp-password"
              className="mc-input"
              type="password"
              value={resetPassword}
              onChange={(e) => setResetPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
          </div>
          {formError && <AlertBanner tone="error" message={formError} />}
        </form>
      </Modal>
    </section>
  );
}