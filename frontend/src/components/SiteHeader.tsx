"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoutButton } from "./LogoutButton";
import { NotificationBell, useRealtime } from "@/components/realtime";

interface UserProfile {
  userId: string;
  role: "CUSTOMER" | "DOCTOR" | "MANAGER" | "ADMIN";
  fullName: string;
  email: string;
  mustChangePassword: boolean;
}

const ROLE_LINKS: Record<string, { label: string; href: string }> = {
  CUSTOMER: { label: "Patient Dashboard", href: "/patient" },
  DOCTOR: { label: "Doctor Portal", href: "/doctor" },
  MANAGER: { label: "Manager Desk", href: "/manager" },
  ADMIN: { label: "Admin Console", href: "/admin" }
};

export function SiteHeader() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const { userId, identityVersion } = useRealtime();

  // Member 4 integration: account changes/logout refresh the header and cancel stale profile reads.
  useEffect(() => {
    if (!userId) {
      setUser(null); setLoading(identityVersion === 0); return;
    }
    const controller = new AbortController();
    setLoading(true);
    fetch("/api/auth/me", { signal: controller.signal, cache: "no-store" })
      .then(response => response.ok ? response.json() : null)
      .then(profile => {
        if (!controller.signal.aborted) {
          setUser(profile?.userId === userId ? profile : null); setLoading(false);
        }
      }).catch(() => {
        if (!controller.signal.aborted) { setUser(null); setLoading(false); }
      });
    return () => controller.abort();
  }, [userId, identityVersion]);
  const visibleUser = user?.userId === userId ? user : null;

  return (
    <header className="topbar">
      <div className="brand-block">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            +
          </span>
          MediChannel
        </Link>
      </div>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu
      </button>
      <nav id="site-nav" className={menuOpen ? "nav is-open" : "nav"} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
        <Link href="/">Home</Link>
        <Link href="/doctors">Find a Doctor</Link>
        <Link href="/#hospital-info">Hospital information</Link>
        {loading && (Boolean(userId) || identityVersion === 0) ? (
          <span className="nav-muted">Loading…</span>
        ) : visibleUser ? (
          <>
            {ROLE_LINKS[visibleUser.role] && (
              <Link href={ROLE_LINKS[visibleUser.role].href} style={{ fontWeight: 600 }}>
                {ROLE_LINKS[visibleUser.role].label}
              </Link>
            )}
            <span className="nav-profile">
              {visibleUser.fullName}
            </span>
            {!visibleUser.mustChangePassword && <NotificationBell />}
            <LogoutButton />
          </>
        ) : (
          <>
            <Link className="nav-primary" href="/login">
              Patient login
            </Link>
            <Link className="nav-secondary" href="/staff/login">
              Staff login
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
