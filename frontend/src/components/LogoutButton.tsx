"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useRealtime } from "./realtime/RealtimeProvider";
import { announceRealtimeLogout } from "@/lib/realtimeLogout";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const { disconnect } = useRealtime();

  async function handleLogout() {
    setPending(true);
    try {
      // Member 4 integration: stop private delivery before clearing the login cookie.
      await disconnect();
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // quiet fallback
    } finally {
      announceRealtimeLogout();
      router.push("/login");
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={pending}
      style={{
        background: "transparent",
        color: "inherit",
        border: "1px solid currentColor",
        padding: "6px 14px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "0.88rem"
      }}
    >
      {pending ? "Logging out…" : "Log out"}
    </button>
  );
}
