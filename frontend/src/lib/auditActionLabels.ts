const LABELS: Record<string, string> = {
  LOGIN_SUCCESS: "Sign-in succeeded",
  LOGIN_FAILURE: "Sign-in failed",
  ACCOUNT_LOCKED: "Account locked",
  ACCOUNT_CREATED: "Account created",
  ACCOUNT_UPDATED: "Account updated",
  ACCOUNT_ACTIVATED: "Account activated",
  ACCOUNT_DEACTIVATED: "Account deactivated",
  ADMIN_PASSWORD_RESET: "Password reset by admin",
  PASSWORD_CHANGED: "Password changed",
  SESSION_CANCELLED: "Session cancelled",
  CLINICAL_RECORD_OPENED: "Clinical record opened"
};

export function auditActionLabel(action: string): string {
  return LABELS[action] ?? action.replaceAll("_", " ").toLowerCase();
}