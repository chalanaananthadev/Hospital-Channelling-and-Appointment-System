# MediChannel — UX evaluation (Sections 17–19)

Assignment 2 leader integration: Shneiderman Golden Rules, Nielsen heuristics, and color-blind-friendly patterns. **Implementation evidence** references the current codebase.

## 17. Shneiderman’s Eight Golden Rules (summary)

| Rule | Application | Evidence |
|------|-------------|----------|
| Consistency | Shared tokens, `design-system.css`, Inter, portal `mc-*` + public `ds-*` | `tokens.css`, `SiteHeader`, login forms |
| Shortcuts | Patient/staff login links, homepage specialty chips, doctor search URL params | `/`, `/doctors?specialisationId=` |
| Informative feedback | Loading on login, `ConnectionIndicator`, booking success panel, toasts | `PortalLoginForm`, realtime components |
| Closure | Booking confirmation, password change success, appointment status labels | `PublicDoctorSearch`, `/change-password` |
| Simple error handling | Generic login error, field errors on register | `AuthService`, register page |
| Reversal | Cancel appointment where BR allows, clear filters on doctor search | appointments UI, `PublicDoctorSearch` |
| User control | Back links, logout, optional filters in `<details>` | patient appointments, homepage |
| Reduced memory load | Patient-friendly specialties, status text labels, booking reference shown | `specialities.ts`, `appointmentStatusLabels.ts` |

## 18. Nielsen’s ten heuristics (selected screens)

| Heuristic | Screen | Improvement | Status |
|-----------|--------|-------------|--------|
| Visibility of system status | Patient dashboard | Live connection + queue refresh | Implemented |
| Match system / real world | Homepage specialties | “Heart care” + Cardiology | Implemented |
| User control | Login | Show password, staff ↔ patient links | Implemented |
| Consistency | All portals | Teal design system | Implemented |
| Error prevention | Login | JSON-only POST, disabled double-submit | Implemented |
| Recognition not recall | Specialty picker | Search + “All types of specialists” | Implemented |
| Flexibility | Doctor search | More filters collapsed by default | Implemented |
| Minimalist design | Portals | Flat cards, no decorative KPI gradients | Implemented |
| Error recovery | Notices | Error + empty states on homepage | Implemented |
| Help | Hospital info section | `/` #hospital-info, no invented phone numbers | Implemented |

Full per-screen tables can be extended in the report appendix; core flows above are verified in browser against localhost.

## 19. Color-blind-friendly design

1. **Text + symbol:** `StatusPill` / `StatusBadge` show explicit labels (Confirmed, Waiting, Cancelled, …) via `appointmentStatusLabels.ts`, not color alone.
2. **Minimalism:** Removed heavy gradients/shadows from queue, monitor, chat header.
3. **Patterns/textures:** Status dot is supplementary (`aria-hidden`); label is primary.
4. **Contrast:** WCAG AA pairs documented in `tokens.css` comments.
5. **Avoid red/green only:** Semantic tones always paired with words; payment uses “Paid” / “Pending payment”.

**Grayscale check:** Run browser devtools emulation or desaturate screenshots — status remains readable from labels.

## Standard UI/UX pass (consistency)

- **Neutral default buttons** in `globals.css` — primary styling only on `type="submit"` (without `ds-btn`/`mc-btn`), `.ds-btn-*`, and `.mc-btn-*`, so combobox and secondary controls are not teal by mistake.
- **Skip link** → `#main-content` on public and auth flows.
- **Auth surfaces** — login, register, and change-password share `auth-main` / `auth-card` layout and design-system fields (44px touch targets, visible `:focus-visible`).
- **Register** — removed one-off inline styles; uses shared tokens and `aria-invalid` on fields.
- **Homepage search** — two-column layout from 720px; announcements use token-based `.notice-card` styles.

## Design system index (Section 8)

| Need | Location |
|------|----------|
| Tokens | `frontend/src/styles/tokens.css` |
| Components CSS | `frontend/src/styles/design-system.css` |
| React wrappers | `frontend/src/components/ui/` |
| Combobox | `SpecialisationPicker.tsx` |
| Icons | `UiIcon` (realtime) + letter marks on specialties (with text) |
| Tables / pagination / modal | `portal/*` + `mc-table`, `PaginationBar`, `Modal` |
| Notifications | `NotificationDrawer`, `NotificationToast` |
| Skeleton / empty / error | `FeedbackStates.tsx` |