# Five-screen Member 4 UI alignment

Supun requested completion of all five approved proposals on 5 December 2026 after UI Block 1. Implementation is based on local checkpoint fed43fb. Changes are delivered as approved local commits; no push, merge or deployment. The optional public home/index redesign remains excluded.

## Scope and insertion points

| Proposal | Implemented presentation | Existing behavior preserved |
| --- | --- | --- |
| 01 Patient dashboard/search | Dashboard icons and consistent actions; compact search filters, doctor cards, session metadata/icons, available-number emphasis and status badges | Existing filters, reasons, fee values, booking request/validation and live refresh; private booking results reset on identity changes and stale callbacks are ignored |
| 02 My Appointments | Compact icon/detail grid, separate status/type/payment pills, readable reference, completion/cancellation queue treatments, dated alert context | Existing owned appointment reads, cancellation conditions/actions, exact session tracking and online-only chat entry |
| 03 Doctor workspace | Scoped teal workspace accents, existing queue/KPIs, Notes/Chat icon and local new-message count | Clinical pad stays mounted; draft, validation, queue actions, lifecycle locking and server permissions unchanged |
| 04 Manager monitor | Four summary tiles, status pills, responsive table and observed-change feed; professional manager-page heading | Existing /manager mount, date filter, refresh and optional onSessionSelect callback; no reception business actions moved/replaced |
| 05 Chat/notifications | Full-width composer, consistent typography, participant/message avatar treatment, appointment context, dated message times, state labels, typed notification color/icon accents | Same private history/send/typing contracts, 1000-character limit, confirmation semantics, drawer/read ownership and lifecycle rules |

Shared navigation wraps safely on small screens and retains all existing role links/profile/bell/logout actions. This changes the shared header styling, not the global page font/theme. Appointment/search/dashboard styles use CSS modules. Doctor overrides are scoped to the DoctorCockpit wrapper, preserving Member 5's use of portal.css.

## Files and learning notes

- New `UiIcon.tsx`, `StatusPill.tsx` and `proposal-ui.module.css`: reusable icons/presentation without new packages. Badge text always states the status; meaning is not color-only.
- New `lib/uiPresentation.ts`: terminal-appointment detection, five notification tones, manager summary projection and observed-snapshot differences. Terminal sessions are excluded from waiting/available/delayed totals; historical delay values still remain visible on their rows.
- New `useChatUnread.ts`: count only newly observed other-participant saved message IDs while the selected chat tab is hidden. Opening chat resets it; resource/identity switches clear it; duplicate echoes do not increment it. It is a view-local counter capped at 99, not saved read receipts or an inbox count after reload. Uses the existing shared connection/subscription registry.
- `PublicDoctorSearch.tsx`: scoped search/cards plus identity-version-bound result handling. Logout/account changes clear confirmation/reason/error state; stale success/error/finally callbacks cannot affect a newer identity's booking.
- `patient/appointments/page.tsx`: layout-only metadata grouping, safe status/type/payment badges and appointmentStatus passed into AppointmentAlerts. Booking cancellation logic remains unchanged.
- `NotificationAlerts.tsx`: additive optional appointmentStatus prop. Terminal cards label an unread notice as an earlier update on a closed appointment and show its timestamp; saved history/read actions remain intact. Unread notices are not silently deleted.
- `OperationalQueueMonitor.tsx`: derives totals from its existing authorized REST snapshot. Activity compares successful snapshots for the same user/identity/date; retains eight observations and resets on date/account/remount. It contains doctor/session tracking values, not patient identifiers or clinical data.
- `DoctorCockpit.tsx`: scoped theme plus Notes/Chat new-message indicator. Existing ClinicalPad remains mounted; no clinical editor or backend implementation was replaced.
- `ConsultationChat.tsx` and chat CSS: participant context, avatars/date metadata and local composer max-width override. Message payloads, encryption and send eligibility are unchanged.
- `SiteHeader.tsx` / globals.css: remove fixed inline navigation layout; wrap links/profile/controls within the viewport.
- `NotificationDrawer.tsx`, `NotificationToast.tsx`, notification/queue CSS: consistent severity treatment and terminal queue styling.
- `patient/page.tsx` / dashboard CSS: icon labels and semantic link actions; preserve the active shortcut/recent-alert data flow from UI Block 1.
- `index.ts`: export useChatUnread as an optional reusable helper. `frontend/package.json`: add test:proposal-ui. No dependency/package-lock changes.

## Important adaptations

The original images are concept boards, not a pixel-perfect specification. Embedded patient chat and doctor Notes/Chat remain the accepted Block 8 adaptation; no duplicate standalone chat connection/page was added. The notification drawer remains the accepted full-height drawer.

Manager activity is explicitly labelled **Updates in this view**, reflecting observations during that mounted date only. It is not persistent audit/reporting. Existing session-management routes/actions remain in their owner area. Member 5 can embed OperationalQueueMonitor and supply onSessionSelect; this task does not claim a completed Member 5 reception workflow or final leader-approved route integration.

## Verification checkpoint

- `npm.cmd run test:proposal-ui`: 10 passed, covering manager terminal exclusion/zero totals, snapshot changes, historical context, status labels and local chat-count lifecycle/duplicates/identity changes.
- `npm.cmd run test:patient-dashboard`: 9 passed; `test:walkthrough-fixes`: 3 passed; `test:realtime`: 76 passed. Total: 98 frontend checks.
- Final combined frontend run after source corrections: **98 passed, zero failures/skips**; TypeScript no-emit check passed. The doctor text encoding issue found in browser review was corrected; no known mojibake remains in the edited page files.
- Browser checks already passed manager summary/observed delay, fresh patient booking confirmation, active shortcut, saved doctor-message display, browser patient reply, notification drawer and full-width composer (1000px form in 1001px panel).
- At the 390px check, manager, doctor search and active patient chat/appointment pages each reported document width 375px: the earlier header overflow did not recur.
- After Supun restarted backend in VS Code, browser verification resumed: doctor Chat displayed one new patient message while Notes was selected, cleared the badge on Chat, and displayed the saved browser reply. Unsaved synthetic diagnosis survived Notes→Chat→Notes and a manager delay refresh.
- Actual doctor browser Queue Complete finished Amaya. Unsaved text remained in the mounted clinical pad; End & Lock was disabled and the existing closedElsewhere/readOnly guard preserves that text without saving it. No synthetic doctor draft was submitted.
- The separate existing clinical End & Lock API completed Saman with a synthetic diagnosis and independently made its chat read-only. Patient browser confirmed Amaya's closed-chat input disabled/history retained and the appointment notice labelled EARLIER UPDATE · APPOINTMENT CLOSED with timestamp.
- At 390px, doctor and dashboard also reported document width 375px. Doctor queue cells extend inside their existing horizontal table scroller rather than widening the page. This checks five page groups at a narrow breakpoint, not every device/browser.
- Full production packaging remains subject to the previously recorded Windows EPERM; no build was run against the active .next folder. Hosted HTTPS/WSS, Docker and remote CI remain separate pending checks.

## Browser evidence and synthetic cleanup

Session 6d30bc71-4bf8-4d7b-be23-88ded0e4ca6b, Asanka ONLINE, 5 December 2026 22:40–23:00, capacity 3, fee LKR 103. Amaya browser booking c2a79efd-10ba-4607-949f-2b544a975d8f (MC-C3CBB6272B54490F8); Saman booking 159c4f64-c06c-4515-9d66-fb94f0fbba1a. Final independent reads confirmed both bookings COMPLETED and the session CANCELLED; test notifications marked read. New synthetic messages/consultation rows and Saman's synthetic diagnosis remain for audit. Amaya's unsaved diagnosis was discarded on logout. Original seed appointments/clinical data/unread flags were not edited by these actions. Browser left signed out at /login; temporary viewport reset.

| Screen / state | Evidence |
| --- | --- |
| Dashboard with active shortcut | [Desktop](evidence/five-screen-alignment/patient-dashboard-active.jpg), [mobile after completion](evidence/five-screen-alignment/dashboard-mobile.jpg) |
| Search and fresh booking | [Desktop](evidence/five-screen-alignment/doctor-search-booking.jpg), [mobile](evidence/five-screen-alignment/doctor-search-mobile.jpg) |
| Appointment cards | [Full page](evidence/five-screen-alignment/appointment-cards.jpg), [historical context viewport](evidence/five-screen-alignment/appointment-overview.jpg) |
| Doctor Notes/new-message badge | [Badge and unsaved notes](evidence/five-screen-alignment/doctor-unread-notes.jpg), [Chat](evidence/five-screen-alignment/doctor-chat.jpg), [notes after completion](evidence/five-screen-alignment/doctor-notes-after-complete.jpg), [mobile](evidence/five-screen-alignment/doctor-mobile.jpg) |
| Manager | [Observed updates](evidence/five-screen-alignment/manager-updates.jpg), [mobile](evidence/five-screen-alignment/manager-mobile.jpg) |
| Chat and notifications | [Active chat](evidence/five-screen-alignment/patient-chat-active.jpg), [closed chat](evidence/five-screen-alignment/patient-completed-chat.jpg), [mobile chat](evidence/five-screen-alignment/patient-chat-mobile.jpg), [drawer](evidence/five-screen-alignment/notification-drawer.jpg) |
| Cleanup | [Credential-free result](evidence/five-screen-alignment/proposal-ui-browser-result.json) |

Local alignment is implemented across all five concepts with the adaptations above. Leader visual acceptance, Member 5's eventual placement/integration, actual hosted WSS and full production packaging are separate unfinished checks. No pixel-perfect reproduction, persistent read receipts, durable operations history or completed reception workflow is claimed.
