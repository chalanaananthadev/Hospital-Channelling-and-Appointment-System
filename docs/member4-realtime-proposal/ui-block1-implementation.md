# UI Block 1 — patient dashboard entry points

Accepted by Supun on 5 December 2026: implement/test the active consultation shortcut and recent alerts, then update the tracker, initially without committing. Supun subsequently reviewed and approved three separate local commits: c855720 for reusable components/tests, c0c4dab for page/chat integration, and this documentation commit. Based on checkout 2dae5f0. No push or deployment is authorized. Test-pack authoring is paused until the agreed UI blocks are delivered. This implements the dashboard part of proposal 01, not every remaining screen redesign.

## Changed files and purpose

| File / block | Change and reason |
| --- | --- |
| frontend/src/lib/patientDashboard.ts (new) | Active ONLINE/IN_CONSULTATION selection, UUID links/query parsing, latest-three sorting and Colombo alert dates; reusable testable projections |
| frontend/src/components/realtime/ActiveConsultations.tsx (new) | Active appointment cards, loading/empty/unavailable states and Open consultation action; reuses the dashboard's owned REST snapshot |
| frontend/src/components/realtime/NotificationAlerts.tsx | New RecentAlerts export: latest three saved records, read/unread labels, timestamps, fixed appointment links and shared drawer action |
| frontend/src/components/realtime/patient-dashboard.module.css (new) | Scoped dashboard typography, four-stat grid, consultation/alert panels, focus treatment and mobile stacking; global theme unchanged |
| frontend/src/app/patient/page.tsx | Compose new panels, retain totals/actions, display refresh errors and bind appointment snapshots to user/identity version |
| frontend/src/app/patient/appointments/page.tsx | Read chat query intent after mount/popstate; auto-open only a matching owned ONLINE IN_CONSULTATION card; identity-bound snapshot |
| frontend/src/components/realtime/ConsultationChat.tsx | Optional autoOpen prop, default false; opens when intent becomes active, not on each background render |
| frontend/src/components/realtime/index.ts | Stable shared exports for ActiveConsultations and RecentAlerts |
| frontend/tests/patientDashboard.test.cjs; frontend/package.json | Nine focused projection/render checks and test:patient-dashboard command |

## Learn the data flow

1. The existing dashboard REST read loads this patient's appointments. The shared refresh hook reloads after committed session changes/reconnect. No additional WebSocket/provider is created.
2. Snapshots record owner and identityVersion with rows. The render uses rows only when both match the current provider identity, including before cleanup effects run.
3. ActiveConsultations selects ONLINE appointments with status IN_CONSULTATION. BOOKED, ARRIVED, PHYSICAL and terminal records cannot generate active shortcuts. Notification text never grants eligibility. Sorting leaves the original list unchanged.
4. Open consultation navigates to /patient/appointments?chat=APPOINTMENT_UUID#appointment-APPOINTMENT_UUID. This is an intent, not authorization: only the matching active item in the owned REST list may auto-open. The backend independently checks participant/current-state access.
5. ConsultationChatEntry opens through the optional prop. Refreshing a valid active link reopens its chat. A manual close is not reversed by ordinary background renders. Reload/unmount still discards local drafts, as documented in Block 8; mounted reconnect retains them.
6. RecentAlerts consumes the same NotificationProvider as the bell/drawer, including read history. It does not replay toasts or mark rows read merely by rendering/opening a link. A drawer read updates the dashboard automatically.

No backend, schema, JWT/ticket/encryption, numbering or clinical-authoring code changed. Existing NotificationSummary and AppointmentAlerts remain exported for other members. Owner booking/clinical actions stay authoritative.

## Verification on localhost:3000 / 8080

| Check | Result / boundary |
| --- | --- |
| npm.cmd run test:patient-dashboard | 9 passed: active-only selection, immutable sorting, safe links/query, recent ordering, timezone, rendered escaping/links, loading/empty/error and read labels |
| npm.cmd run test:walkthrough-fixes | 3 passed |
| npm.cmd run test:realtime | 76 passed, including shared reconnect, ownership cleanup, notification refresh and chat lifecycle |
| npx.cmd tsc --noEmit --incremental false | Passed |
| Browser waiting → active | Doctor API start/call changed mounted dashboard from no shortcut to one active card, adding two current unread alerts without reload |
| Browser shortcut | Exact appointment chat expanded and reached connected state; reload reopened it; manual Close chat worked |
| Foreign/malformed/terminal link | Each opened zero chats; stale completed target did not auto-open |
| Browser read action | View all notifications opened existing drawer; marking the new start alert read updated its dashboard label and bell count 4→3 |
| Browser completion | Queue Complete API removed active shortcut without reload; saved alerts remained |
| Logout/account switch | Private panels/totals cleared; Kamal login had no Amaya shortcut or links to her test appointment |
| Desktop 1100px | Four statistic columns and two overview panels; document width did not exceed viewport |
| Mobile 390px | Two statistic columns, stacked overview; no new main-content element exceeded viewport |
| Shared mobile header | Existing navigation caused document width 478px at viewport 390px; outside scoped dashboard CSS. A complete mobile-page pass is not claimed |
| Reconnect boundary | Unchanged shared hook/provider tests passed; render tests cover failed refresh/saved history. A forced browser-network outage was not performed in this UI block |
| Production build | Not rerun against active dev folder; earlier standalone-packaging Windows EPERM remains open. Hosted/Docker/remote CI remain pending |

Setup/lifecycle operations used separate authorized API actors. Dashboard navigation, chat entry/refresh/close, drawer/read, logout and account switching were actual browser interactions; session setup was not an all-clicks workflow.

## Evidence and cleanup

- [Desktop after completion/cleanup](evidence/ui-block1/dashboard-desktop.jpg)
- [Waiting dashboard](evidence/ui-block1/dashboard-waiting.jpg)
- [Active dashboard, narrow layout](evidence/ui-block1/dashboard-active.jpg)
- [390px layout with shared-header limitation](evidence/ui-block1/dashboard-mobile.jpg)
- [Chat opened from shortcut](evidence/ui-block1/shortcut-chat.jpg)
- [Completed state](evidence/ui-block1/dashboard-completed.jpg)
- [Credential-free fixture/cleanup result](evidence/ui-block1/ui1-browser-result.json)

Synthetic session 959175c5-5cce-4802-95a6-93461fa8c1d5: Asanka ONLINE, 5 December 2026 23:00–23:30, capacity 2, fee LKR 102. Amaya appointment 7f6c3634-5fca-4c3a-9356-1db03c9a3146 completed via queue Complete; Kamal appointment ccbc421e-4dd6-4357-8172-c50552fc4908 cancelled with session. Test alerts marked read; audit rows retained. No clinical note written or chat draft submitted. Original seed appointments/clinical notes/unread flags were not edited by these test actions. Browser left signed out at /login; viewport override reset.

Remaining UI: appointment cards/historical-alert context, chat composer/theme consistency, manager summary/layout and Member 5 placement. Shared-header responsiveness needs a reviewed follow-up. Optional home redesign stays excluded. Approved local commit checkpoints are recorded in the Member 4 tracker; no push, merge or deployment.
