# Local execution report — 5 December 2026

**The system is not ready for a full requirements sign-off.** Automated suites passed, and fresh local online/realtime workflows work. The supplied brief also exposes missing team features and a reproduced cancellation defect. Read [the whole-system comparison](../../../whole-system-criteria-review.md) before treating Member 4 completion as whole-project completion.

Baseline: branch **Supun-Jayawardana**, **2b45ae2**, clean before execution. Five approved local commits: `499736a`, `629090c`, `a29cc74`, `33ad440`, `2b45ae2`. No source changes, push, merge or deployment during this review. Audit/report/tracker artifacts are included in the approved local documentation commits; no remote delivery.

Environment: Windows / Next.js 15.5.29 frontend `http://localhost:3000`, Spring Boot backend `http://localhost:8080`, local PostgreSQL. Recorded date/time uses Asia/Colombo; raw event timestamps in JSON use UTC. Actors were existing fictional Amaya/Kamal/Dilani/Saman patients, Asanka doctor and manager. Passwords/tokens/keys/cookies are not included in these run artifacts.

## Results and evidence strength

| Execution | Actual result | Evidence |
| --- | --- | --- |
| Complete backend Maven test suite | **165 passed**, zero failures/errors/skips | [Per-suite/test names and results](evidence/backend-test-results.json) |
| Combined frontend state/auth/dashboard/presentation suite | **98 passed**, zero failed/skipped | [Node test output](evidence/criteria-run-frontend.log) |
| Hosted verification-script unit tests | **15 passed**, zero failed/skipped | [Tool test output](evidence/criteria-run-host-tool.log) |
| Fresh live API/STOMP synthetic runner | **37 passing recorded assertions**, plus **one BR-07 failure** | [Live results and fixture IDs](evidence/criteria-live-result.json) |
| Real shared-client reconnect against running backend | **Passed integration check**: fresh ticket, recovered missed message, retained draft, no automatic publish | [Result](evidence/criteria-live-reconnect.log); Native Node WebSocket transport, **not** forced browser network outage |
| Safe PostgreSQL inspection | **Passed**: three current chat messages AES-GCM encrypted/decrypt correctly; 13 required tables; 33 indexes | [Assertions only](evidence/criteria-run-database.log); no keys/ciphertext exported |
| Local transport/health | **Passed local probe** including upgrade101 | [Probe](evidence/criteria-run-local-probe.log); probe explicitly does not prove hosted WSS or authenticated STOMP by itself |
| Isolated production build | Compile, types and all18 pages succeeded; standalone copy failed **EPERM** | [Build log](evidence/criteria-run-isolated-build.log); overall build **blocked**, not passed |

These are **278 automated test passes**, not 278 manual browser cases. Backend integration fixtures include mocked repositories/controlled transaction managers; they are not all real PostgreSQL integration tests. The concurrent last-number check and ciphertext inspection above did use the running PostgreSQL-backed app.

All **63 planned case IDs** have a [detailed actual execution record](case-results.md) and [machine-readable results](case-results.json): **26 Pass, 30 Partial, 6 Blocked, 1 Not run**. Partial checks and unexecuted steps are not counted as passes. Fixture alternatives are counted only with their actual method disclosed. No previous checkpoint was silently imported as a new execution.

## What was exercised in the browser

- Wrong-password generic error, valid patient login and initial disabled login controls.
- Patient statistics/recent alerts, active consultation shortcut, exact owned deep link, saved chat and literal HTML text rendering.
- Real doctor search/session selection, reason entry and successful synthetic booking; remaining numbers changed2→1; correct reference/number/status/payment confirmation.
- Appointment terminal treatment, physical/online and paid/pending displays; historical “EARLIER UPDATE · APPOINTMENT CLOSED” notice on completed/cancelled cards.
- Drawer focus/Escape return, mark-read action and two-tab unread count synchronization3→2; same-profile cross-tab logout cleared private state.
- Account switch to Kamal without Amaya data; doctor session/queue/notes/chat layout; unsaved diagnosis persisted across tabs and live completion with closed notice/save disabled.
- Manager summary/table, empty date with zero totals and restored populated date; MANAGER `/admin` navigation redirected to `/manager`, confirming the catalog route gap.
- 390px checks on inspected patient/search/doctor/manager pages, with saved screenshots. Internal tables scroll horizontally; absence of document overflow is not proof that every table column is visible at once.

Selected evidence: [patient dashboard](evidence/patient-dashboard.jpg), [appointments](evidence/appointments.jpg), [active chat](evidence/active-chat.jpg), [doctor](evidence/doctor-active.jpg), [mobile search](evidence/mobile-search.jpg), [mobile doctor](evidence/mobile-doctor.jpg), [mobile manager](evidence/mobile-manager.jpg), [draft after completion](evidence/doctor-draft-after-complete.txt), [cross-tab read](evidence/notification-read-sync.txt), [new browser booking](evidence/browser-booking.txt), [cancelled browser booking](evidence/cancelled-browser-booking.txt).

Date-input testing note: a fill-only automation attempt briefly changed the native value without persisting React state. Native keyboard month navigation correctly updated the manager date and data; this is **not reported as a confirmed application date bug**. A transient script expectation of404 for unrelated chat history received403; this was a test-harness assumption, not a privacy failure. The subsequent explicit403 privacy checks passed. No product code was changed to make either test pass.

## Defects and incomplete requirements

| Priority | Finding | Reproduction/evidence | Next responsibility |
| --- | --- | --- | --- |
| Release blocker | Tracked `.env.example` contains usable-format AES/HMAC/JWT keys and non-placeholder passwords | [Values-free tracked-config metadata](evidence/tracked-config-review.json); reviewed at committed HEAD | Leader/security owner: identify active use, remove from tracked configuration, plan rotations/data re-encryption/history remediation. Do not rotate AES blindly. |
| High | BR-07 cancellation has no unpaid/three-hour checks | New unpaid booking at about90 minutes before session: PATCH cancel returned200; result JSON `BR07-CUTOFF` | Appointment owner: implement exact rule and paid/unpaid/boundary tests. |
| High | Manager catalog/session portal is mounted at admin-only route | `app/admin/page.tsx` renders ManagerPortal; manager browser redirected to `/manager` | Role/navigation owners coordinate route placement. |
| High | Reception ARRIVED/payment/walk-in workflows missing | No corresponding owner controllers/pages; physical test Q-07 blocked | Member5/assigned owner, using shared realtime events and safe monitor contract. |
| High | Admin account management/audit console missing | No admin workflow controller; current admin page is manager portal | Assigned admin-feature owner. |
| Required Member4 follow-up | Patients-before-me count absent | LiveQueueIndicator shows serving/own number only | Member4 + snapshot owner: authoritative safe count, excluding terminal/skipped rows. |
| Required team follow-up | Patient post-visit print/summary UI, profile/feedback, notices moderation and SQL/JPA reports missing | Whole-system comparison lists source gaps; patient records button Coming Soon | Assign each feature explicitly; operational monitor is not analytics. |
| Security follow-up | Registration unguarded native form and registration `printStackTrace` | Source review; no real credentials submitted without JS | Auth/registration owner. |

These findings are not converted into failures of unrelated Member4 test IDs. The 63-case pack is a realtime/UI acceptance pack, not complete coverage of every section of the full brief. In particular, the **one reproduced whole-system BR-07 failure is additional to the pack totals**.

## Remaining execution

The record gives the precise gap for every Partial case. Complete those steps before final sign-off, especially independent patient/doctor browser actions, visible typing/badge behavior, all six patient-card statuses and mounted patient drafts on both completion paths.

Concrete blocked dependencies: browser socket/network and selective-request fault controls (WS-02/WS-04); owner reception/check-in feature (Q-07); leader visual decision (UI-10); approved deployed URLs (HOST-02); Windows standalone packaging plus absent Docker/remote CI execution (HOST-03). The live production-client reconnect and deterministic failure fixtures provide useful supporting evidence but do not replace the blocked browser methods.

**WS-03 backend stop/restart was not run during this execution.** The existing user-owned backend terminal remained running. It needs a coordinated stop/restart with loaded patient and manager views; prior restart checks are not a pass for this run. No remote CI run, TLS/cookie check on hosting, physical live walkthrough, final database screenshot or leader acceptance is claimed.

## Fixture cleanup and retained history

Fresh sessions used in this run:

| Session | Purpose | Final state |
| --- | --- | --- |
| `69fa6107-6152-4278-b9e4-15d698b14579` | Four patients, notifications, chat/both completion paths/no-show | COMPLETED; Amaya/Kamal completed, Dilani no-show, Saman cancelled |
| `d03d1b91-ca74-41f7-abcc-3ea168a035a7` | Simultaneous last-number test | CANCELLED |
| `e6f90c89-f4e3-4f63-bc9c-376471b03b96` | BR-07 near-start reproduction | CANCELLED; booking retained cancelled |
| `1ee8bd85-db6f-4fdc-89e3-5eca49c3f8fc` | Actual browser booking/delay/read-sync/cancel | CANCELLED; booking retained |
| `291a91c5-6ff6-40b6-aff9-c585e0e0c348` | Actual production state/client reconnect | COMPLETED |

All newly generated test alerts were marked read using owner APIs. Original seed appointments and clinical records were not edited by this execution. Test history/audit rows remain intentionally; no destructive cleanup. Browser left signed out, extra test tabs closed, viewport override reset. Both original local services remain running.

## Repeat commands

Frontend: `node --test tests/realtime.test.cjs tests/liveSession.test.cjs tests/notifications.test.cjs tests/chat.test.cjs tests/login.test.cjs tests/patientDashboard.test.cjs tests/proposalUi.test.cjs` from frontend.

Backend: Maven `test -B -ntp` with this workspace's configured local dependency cache and Mockito Java agent; exact passed suites/names in JSON. Verification tool: `node --test scripts/member4/verify-hosted-realtime.test.mjs`. Local probe: `node scripts/member4/verify-hosted-realtime.mjs --frontend http://localhost:3000 --backend http://localhost:8080 --allow-local-http --probe-upgrade`.

Production build was executed in a separate source/dependency copy under the Codex workspace, preserving the active frontend `.next` cache. Synthetic live runners remain local workspace tools, not a new public credential-bearing script. Create new fixture dates/time ranges when repeating; do not re-run mutations blindly against completed fixtures. Review and approve any fixes separately before implementation.
