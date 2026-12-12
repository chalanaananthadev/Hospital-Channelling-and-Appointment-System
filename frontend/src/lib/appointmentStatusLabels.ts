/** Patient-facing status labels (always show text; never rely on color alone). */
const LABELS: Record<string, string> = {
  BOOKED: "Confirmed",
  OPEN: "Open for booking",
  SCHEDULED: "Scheduled",
  ARRIVED: "Waiting",
  IN_PROGRESS: "In consultation",
  IN_CONSULTATION: "In consultation",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  CANCELED: "Cancelled",
  NO_SHOW: "No-show",
  PENDING: "Pending payment",
  PAID: "Paid",
  PHYSICAL: "Hospital visit",
  ONLINE: "Online consultation",
  DELAYED: "Delayed",
  ACTIVE: "Active",
  INACTIVE: "Inactive"
};

export function appointmentStatusLabel(value: string): string {
  const key = value.trim().toUpperCase().replace(/\s+/g, "_");
  return LABELS[key] ?? value.replaceAll("_", " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase());
}