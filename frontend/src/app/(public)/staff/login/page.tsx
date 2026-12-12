"use client";

import { Suspense } from "react";
import { PortalLoginForm } from "@/components/auth/PortalLoginForm";

export default function StaffLoginPage() {
  return (
    <Suspense fallback={<main><div className="card">Loading…</div></main>}>
      <PortalLoginForm portal="staff" />
    </Suspense>
  );
}
