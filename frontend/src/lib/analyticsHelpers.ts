import type { AnalyticsTypeBreakdown } from "@/types/admin";

export type DatePreset = "today" | "7d" | "30d" | "month" | "custom";

export function shiftIsoDate(iso: string, deltaDays: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

export function startOfMonthIso(iso: string): string {
  return `${iso.slice(0, 8)}01`;
}

export function buildPresetRange(
  preset: Exclude<DatePreset, "custom">,
  todayIso: string
): { fromDate: string; toDate: string } {
  if (preset === "today") {
    return { fromDate: todayIso, toDate: todayIso };
  }
  if (preset === "7d") {
    return { fromDate: shiftIsoDate(todayIso, -6), toDate: todayIso };
  }
  if (preset === "month") {
    return { fromDate: startOfMonthIso(todayIso), toDate: todayIso };
  }
  return { fromDate: shiftIsoDate(todayIso, -29), toDate: todayIso };
}

export function validateDateRange(fromDate: string, toDate: string): string | null {
  if (!fromDate || !toDate) {
    return "Both start date and end date are required.";
  }
  const isoPattern = /^\d{4}-\d{2}-\d{2}$/;
  if (!isoPattern.test(fromDate) || !isoPattern.test(toDate)) {
    return "Dates must be in YYYY-MM-DD format.";
  }
  if (fromDate > toDate) {
    return "'From' date cannot be after 'To' date.";
  }
  return null;
}

export function formatDoctorRating(
  averageRating: number | null | undefined,
  ratingCount: number
): string {
  if (!ratingCount || averageRating === null || averageRating === undefined) {
    return "Not yet rated";
  }
  return `${averageRating.toFixed(2)} / 5.0`;
}

export interface ConsultationSplitEntry {
  type: "PHYSICAL" | "ONLINE";
  label: string;
  count: number;
  percentage: number;
  revenue: number;
  color: string;
}

export function buildConsultationSplit(
  items: AnalyticsTypeBreakdown[]
): ConsultationSplitEntry[] {
  const map = new Map<string, AnalyticsTypeBreakdown>();
  for (const item of items) {
    map.set(item.type, item);
  }
  const physical = map.get("PHYSICAL") ?? { type: "PHYSICAL" as const, count: 0, revenue: 0 };
  const online = map.get("ONLINE") ?? { type: "ONLINE" as const, count: 0, revenue: 0 };
  const total = physical.count + online.count;
  const pct = (count: number) => (total > 0 ? Math.round((count / total) * 1000) / 10 : 0);

  return [
    {
      type: "PHYSICAL",
      label: "Hospital visit (Physical)",
      count: physical.count,
      percentage: pct(physical.count),
      revenue: physical.revenue,
      color: "#0f766e"
    },
    {
      type: "ONLINE",
      label: "Online consultation",
      count: online.count,
      percentage: pct(online.count),
      revenue: online.revenue,
      color: "#0369a1"
    }
  ];
}
