import { Suspense } from "react";
import { ManagerPortal } from "@/components/manager/ManagerPortal";

export default function ManagerHomePage() {
  return (
    <Suspense fallback={<main className="mc-shell"><p className="muted">Loading manager portal…</p></main>}>
      <ManagerPortal />
    </Suspense>
  );
}
