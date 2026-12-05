# UI review against the five approved Member 4 proposals

Reviewed 4–5 December 2026, source `77a6a86`, internal browser at localhost:3000. **Result: realtime features are substantially implemented, but the screens are only a partial visual match. Do not describe the complete mockup presentation as delivered or leader-approved.** This review records gaps; it does not change application code or approve a redesign automatically.

The original AI-generated boards are design concepts, not pixel-perfect specifications. Sample doctors, dates, numbers and decorative assets are illustrative. The comparison evaluates promised entry points, information hierarchy, state communication and scoped visual direction while preserving other members' workflows. Screenshots were captured at the internal browser's approximately 828-pixel-wide pane; this is not an exhaustive desktop/mobile breakpoint audit.

## Current five-screen alignment

Supun subsequently requested completion of all five areas. [Five-screen implementation, verification and current screenshots](five-screen-ui-alignment.md) supersede the original gaps below. Current local delivery includes dashboard/search icons and compact cards, appointment status/type/payment pills and historical context, scoped doctor styling/local new-message badge, manager summaries/observed activity, full-width chat composer/consistent messages and typed notification styling. The shared-header overflow was corrected and all five page groups checked at 390px without page overflow. Changes are delivered as approved local commits; leader visual acceptance is pending.

Embedded chat/full-height notification drawer and the existing manager mount are documented adaptations. Operations activity is view-local observation, not persistent audit. The original boards remain concepts, not a claim of pixel-perfect output or a replacement for Member 5's reception work.

## Original proposal-by-proposal review baseline

Subsequent UI Block 1 delivery: active-consultation shortcuts, recent saved alerts, scoped dashboard typography and responsive statistics are now implemented and verified locally. Supun approved separate local commits recorded in the tracker. [Current screenshots and limits](ui-block1-implementation.md) supersede the dashboard gaps below; the table and earlier images retain the original review baseline. Search, appointment cards, doctor/manager layout and chat refinements remain separate UI blocks. Shared-header overflow at 390px remains open.

| Original proposal | Present in the running UI | Gap or adaptation | Result |
| --- | --- | --- | --- |
| [01 dashboard/search](images/01-patient-dashboard-and-search.png) | Dashboard totals/quick actions, notification bell/summary, live search availability and preserved booking input/actions | No active-consultation Join shortcut or Recent Alerts list; generic welcome remains. Existing serif theme/plain tiles differ from the proposal's icons, sans-serif cards and teal header. | Partial: functional additions present; planned dashboard entry/presentation incomplete |
| [02 My Appointments](images/02-my-appointments.png) | Relevant private alert, matching live queue, online-only chat entry, closed-visit state, existing cancellation action | Long text-heavy cards rather than compact icon/detail rows and status/payment pills. Session alerts share amber styling. Historical unread start alerts can remain on completed cards. | Functional flow passes after backend restart; visual hierarchy/type treatment incomplete |
| [03 doctor workspace](images/03-doctor-workspace.png) | Existing queue/counters/clinical editor retained; live connection status and online-only Notes/Chat controls; unsaved text survives tab/background changes | Original workspace theme retained rather than the proposed teal treatment; no Chat unread-count badge. OPEN session can show #undefined before call. | Core integration present; initial-state defect and presentation differences remain |
| [04 manager monitor](images/04-manager-monitor.png) | Reusable date-filtered live table with serving number, ready/waiting, remaining numbers, status/delay; private clinical content absent | No active-session/waiting/delay summary tiles, activity panel or combined schedule/action area. Existing Member 5 placeholder remains above the monitor. | Monitor functional; wider board layout/route integration needs Member 5 agreement |
| [05 chat/notification states](images/05-chat-and-notification-states.png) | Private chat, saved messages, typing logic, 1000-character count, before-start lock, reconnect logic, read-only finish; shared drawer with owned read actions | Chat is embedded in an expanded appointment card/doctor tab instead of a dedicated page/sidebar. Names appear in header, but no avatar/appointment sidebar. Composer inherits a 460px global form limit inside the wider card; fonts are mixed. Drawer uses a full-height side panel with latest 50/read actions. | Embedded workspace is an accepted Block 8 adaptation; modern presentation only partially matches the board |

The home/index redesign is excluded, as agreed. The unchanged announcements page is not a Member 4 UI failure. Post-visit records, reception, notices/reporting and clinical authoring remain owned by the assigned members.

## Current evidence

### Patient dashboard — actual

![Current patient dashboard](evidence/local-review/01-patient-dashboard.jpg)

Compare with [proposal 01](images/01-patient-dashboard-and-search.png). The bell/summary work, but the active consultation shortcut, recent-alert list, icons and compact four-stat presentation are not present. At this pane width, the fourth statistic wraps to a second row.

### Manager monitor — actual live update

![Current manager monitor with live serving number](evidence/local-review/06-manager-monitor-live.jpg)

Compare with [proposal 04](images/04-manager-monitor.png). The safe live table is implemented. The placeholder, absence of summary tiles and separate existing session-management route explain the larger layout difference.

### Other screens

- [Doctor search and booking confirmation](evidence/local-review/02-doctor-search-booking.jpg): original filters/reason/booking remain; confirmation Status is blank, and result cards do not match the compact proposal layout.
- [Appointment live queue and active chat](evidence/local-review/09-patient-chat-and-live-queue.jpg): correct session correlation, delay/time, matching alert and online chat entry are present. Opening chat expands its card across the grid.
- [Doctor Notes/Chat integration](evidence/local-review/07-doctor-chat.jpg) and [preserved unsaved diagnosis](evidence/local-review/08-doctor-notes-preserved.jpg): the editor remains mounted. No synthetic draft was saved through those controls.
- [Read-only chat](evidence/local-review/10-patient-chat-readonly.jpg): confirmed history remains visible; the unsent draft is retained locally but input/send are disabled after completion.
- [Notification drawer](evidence/local-review/04-notification-drawer.jpg): functional bell/read actions and a scoped sans-serif drawer; baseline rows include earlier read history and seed alerts.
- [Cancelled manager row](evidence/local-review/11-manager-cancelled.jpg): zero waiting/remaining and cancelled status, with delay retained as history.

## Concrete defects, separate from visual preferences

Subsequent accepted correction: AUTH-01, UI-01 and UI-02 now have separate local commits recorded in the tracker. See [correction details](walkthrough-fixes.md) for completed browser/live-response verification and pending production-build checks. This table retains the original observations; UI-03 and the wider visual gaps remain open.

| ID | Severity | Evidence / affected code | Recommended correction for review |
| --- | --- | --- | --- |
| AUTH-01 | High | Before hydration, login's native submit used GET and included demo email/password in the URL. `frontend/src/app/(public)/login/page.tsx` form has onSubmit but no method. | Member 1: define a safe native submission/hydration strategy, then test with JavaScript unavailable/slow. Never place credentials in a GET query. Registration has a similar static pattern and needs review. |
| UI-01 | Medium | `DoctorCockpit.tsx` checks nowServing !== null; a missing field renders #undefined. `DoctorSessionDto` is subject to global NON_NULL. | Handle both null and undefined in the consumer and/or explicitly preserve nullable contract fields. Add a pre-start rendering regression check. |
| UI-02 | Medium | `PublicDoctorSearch.tsx` expects bookingResults.appointmentStatus; PatientAppointmentResponse provides status. Actual confirmation leaves Status blank. | Align shared response types/display; verify a real browser booking confirmation after correction. |
| UI-03 | Medium UX | A completed card can still show an unread consultation-started alert as a current-looking amber notice. | Add historical timestamp/context or status-aware presentation; keep saved notification history and read ownership. |

These are findings, not fixes. Application source was unchanged during this review. The login issue uses the original authentication form and needs owner coordination; it is not evidence that private WebSocket authorization was bypassed.

## Proposed UI alignment order — requires explanation/acceptance before coding

1. **Correct the concrete defects first.** Coordinate AUTH-01 with Member 1 and the response/display fixes with Members 2/3. Keep business validation intact.
2. **Finish patient entry points.** Add the promised active-consultation shortcut derived from actual IN_CONSULTATION appointments, not from unread notifications that may be historical. Show a small recent-alert list with explicit timestamps. Retain current totals/actions and Member 3's data flow.
3. **Align scoped components.** Standardize the Member 4 component typography, spacing, icons and state colors; make the chat composer fill its own panel. Add compact card status/payment presentation without changing booking/cancellation rules. Do not replace the global stylesheet or restyle unrelated owner pages implicitly.
4. **Complete the manager panel with Member 5.** Agree whether summary tiles/activity belong in this delivery and where the existing schedule actions should live. The current monitor already exposes a controlled date/title/session-selection callback; avoid a second connection or exposing clinical records.
5. **Repeat visual acceptance.** Capture the same screens/states after agreed changes, check narrow/wide layouts and a real browser network interruption, then ask the leader to accept the adaptation or request revisions.

Preserving the current shared header/global font and embedding chat were implementation choices to avoid taking over other members' layouts. They explain differences but do not establish that the original full visual design has been delivered. No new UI change is authorized merely by this comparison document.
