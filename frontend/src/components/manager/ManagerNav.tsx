"use client";

import Link from "next/link";

export type ManagerSectionKey =
  | "monitor"
  | "sessions"
  | "doctors"
  | "rooms"
  | "specialisations"
  | "reception"
  | "notices"
  | "feedback"
  | "analytics";

interface NavItem {
  key: ManagerSectionKey;
  label: string;
  href: string;
  isDedicatedPage?: boolean;
}

const MANAGER_NAV_ITEMS: NavItem[] = [
  { key: "monitor", label: "Overview", href: "/manager?tab=monitor" },
  { key: "sessions", label: "Sessions", href: "/manager?tab=sessions" },
  { key: "doctors", label: "Doctors", href: "/manager?tab=doctors" },
  { key: "rooms", label: "Rooms", href: "/manager?tab=rooms" },
  { key: "specialisations", label: "Specialisations", href: "/manager?tab=specialisations" },
  { key: "reception", label: "Reception", href: "/manager/reception", isDedicatedPage: true },
  { key: "notices", label: "Hospital Notices", href: "/manager?tab=notices" },
  { key: "feedback", label: "Feedback Moderation", href: "/manager?tab=feedback" },
  { key: "analytics", label: "Analytics & Reports", href: "/manager/analytics", isDedicatedPage: true }
];

export function ManagerNav({
  active,
  onSelectTab
}: {
  active: ManagerSectionKey;
  onSelectTab?: (tab: Exclude<ManagerSectionKey, "analytics" | "reception">) => void;
}) {
  return (
    <nav className="mc-tabs" aria-label="Manager sections">
      {MANAGER_NAV_ITEMS.map((item) => {
        const isActive = active === item.key;
        const classes = `mc-tab${isActive ? " mc-tab-active" : ""}`;

        if (item.isDedicatedPage || !onSelectTab) {
          return (
            <Link
              key={item.key}
              href={item.href}
              className={classes}
              aria-current={isActive ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        }

        const tabKey = item.key as Exclude<ManagerSectionKey, "analytics" | "reception">;
        return (
          <button
            key={item.key}
            type="button"
            className={classes}
            aria-pressed={isActive}
            onClick={() => onSelectTab(tabKey)}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
