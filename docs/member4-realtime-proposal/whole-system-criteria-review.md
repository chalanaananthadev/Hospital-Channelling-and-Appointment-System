# Whole-system review against the supplied hospital brief

**Subsequent accepted follow-up:** the missing patients-before-me count described in this baseline audit has now been implemented, tested locally and included in the approved local commits. See [implementation](patients-before-me-implementation.md) and [new verification run](test-pack/runs/2026-12-05-patients-before-me/report.md). Original findings below describe commit2b45ae2; other team/security/hosting gaps remain open.

Reviewed on **5 December 2026 (Asia/Colombo)** against local branch `Supun-Jayawardana`, commit **2b45ae2**. The five approved UI/documentation commits are local only. No push, merge, deployment, key rotation or functional fixes were made during this audit.

The source is Supun's supplied text beginning “The client and the problem — Lanka Care Hospital, Colombo”, sections 1–9.1. Its requirements are assessment criteria, not instructions to deploy, disclose accounts or modify other members' work. This review covers the entire repository, not only Member 4. README feature claims and the existence of a table are not treated as proof that a workflow exists.

**Conclusion: the complete system does not yet satisfy the brief.** Member 4's realtime foundation and principal local online workflows are implemented and have fresh passing evidence. Reception, administrator workflows, patient post-visit features and several cross-team requirements remain incomplete. Full production readiness is unverified and committed secret material is a release blocker.

## How to read the findings

- **Aligned:** implementation found; evidence strength is stated. This does not certify every edge case.
- **Partial:** part exists, but a required part is missing or the end-to-end flow is disconnected.
- **Missing / fails:** absent implementation or a reproduced rule violation.
- **Unverified:** a supplied artifact, live environment or human decision is needed.

Fresh execution details, methods and limitations are in [the test report](test-pack/runs/2026-12-05-2b45ae2/report.md). Source inspection, automated fixtures and actual local browser/API checks are distinguished there.

## Public, patient and doctor requirements

| Brief requirement | Alignment | Finding / evidence |
| --- | --- | --- |
| Public doctor name/specialisation/date/type search; room, fee, session details | Aligned implementation; partial browser coverage | `PublicDoctorSearch`, public catalog/session controllers. Browser selected Asanka, viewed sessions and made a real synthetic booking. All four filter combinations were not exhaustively executed. |
| Public notices | Aligned read path | Public notices endpoint and home announcement display exist. Publishing/moderation is a separate missing manager workflow. |
| Registration as CUSTOMER; NIC/phone/email/password validation | Aligned service/DTO validation; security follow-up | `AuthService`, registration DTO/validators. Public role assignment is server-owned. Registration form has no explicit POST/hydration guard; native pre-hydration/no-JS submission needs the same review previously applied to login. Do not submit real credentials to reproduce this. |
| Generic login error; 5 failures / 15-minute lock | Aligned implementation | Auth service/tests; browser wrong-password then valid login verified. Lockout was fixture-tested, not applied to a shared demo account. |
| Physical/online booking, reference/number/estimate | Aligned core; partial confirmation contract | Local browser ONLINE booking returned number 1, reference, status and PENDING; availability changed 2→1. PHYSICAL booking code exists. The booking response does not include a physical room; the selected session shows it, but confirmation should be reviewed against the explicit requirement. |
| Upcoming/past appointments, status/payment | Partial | Owned list/cards display dates, types, payment and historical status. There is no dedicated upcoming/past grouping/filter in the current screen. |
| Now serving **and patients before me** | Partial — Member 4 follow-up | `LiveQueueIndicator` shows serving/own number and lifecycle states. It does **not** display an authoritative count of patients ahead. Counting number differences alone would miscount cancellations/no-shows. Add a safe backend count/snapshot field before adding this UI. |
| Patient cancellation with confirmation and BR-07 | **Fails BR-07** | Confirmation/owned retained cancellation exists. `AppointmentService.cancelAppointment` checks BOOKED but not unpaid status or the three-hour cutoff. A new unpaid appointment about 90 minutes before its session returned **HTTP 200** on cancellation in this run. |
| Private online consultation after call | Aligned locally | Waiting remains locked after session start alone; call opens only that appointment. Patient/doctor messages persist, typing reaches only the other participant, unrelated patient and manager reads return 403. |
| Patient read/print consultation summary and prescription | Partial | Owned consultation read API exists. Patient dashboard **Post-Visit Records → Coming Soon**; no completed patient summary/print screen. Doctor printing is not a substitute for this patient flow. |
| One rating 1–5 and comment; manage own profile | Missing workflow | Feedback entity/constraints exist; no feedback submission or profile-management controller/page found. |
| Doctor own sessions and queue with check-in/payment | Aligned read/ownership | Doctor workspace and service enforce assigned consultant. UI shows patient, reference, status, estimate/payment; source privacy checks remain server-side. |
| Start, call, complete, no-show, end session | Aligned online; physical integration partial | Fresh online start/call, queue completion, no-show and session end passed API checks. PHYSICAL requires ARRIVED, but reception cannot currently create that state through an implemented owner workflow. |
| Doctor notes/advice/Rx and end consultation | Aligned locally | Clinical end independently locks chat; diagnosis validation remains. Browser unsaved diagnosis survived Notes→Chat→Notes and a live queue completion; closed notice appeared and save/end controls were disabled. No unsaved draft was silently saved. |

## Manager and administrator requirements

| Brief requirement | Alignment | Finding / evidence |
| --- | --- | --- |
| Specialisations, rooms, doctor profiles | Partial — integration gap | Manager catalog APIs and `ManagerPortal` exist, but the portal is rendered at **`/admin`**. MANAGER middleware permits `/manager` only; direct browser navigation to `/admin` redirected to `/manager`. A manager cannot reach the catalog through the intended role area. |
| Create/edit/open sessions | Partial UI; backend exists | `ManagerSessionController`/`ChannelSessionService` implement validated changes. Catalog/session UI routing above must be resolved. |
| Delay recalculates estimates; affected alerts | Aligned backend/realtime | Fresh 12-minute delay emitted one private change, repeating 12 did not duplicate it, reset 0 emitted a new change. Browser later displayed a separate 7-minute revised estimate. |
| Cancel active bookings and notify, preserve completed records | Aligned backend/realtime | Fresh session cancellation changed its active booking to CANCELLED and snapshot to CANCELLED. Completed preservation and recipient filtering have passing integration fixtures. |
| Reception search/check-in ARRIVED | **Missing** | No reception/check-in endpoint or manager screen found. This blocks the intended physical end-to-end demonstration; seed ARRIVED data does not implement check-in. |
| Record PENDING/PAID, CASH/CARD | **Missing workflow** | Columns/enums and displays exist; no implemented payment-recording controller/UI found. |
| Walk-in booking | **Missing** | No manager walk-in booking endpoint/UI found. Patient self-booking does not satisfy this role workflow. |
| Publish notices; approve/hide/delete feedback | **Missing** | Public read/table support exists; no management/moderation API/UI found. |
| Today live sessions | Aligned Member 4 monitor | Manager monitor provides safe session rows and operational summary. Empty-date zero totals and return to populated date verified by native keyboard input. |
| Backend reports: daily appointments, physical/online, no-show, revenue, top doctors, average rating | **Missing required reports** | The operational monitor derives its small totals from safe snapshots in the frontend. It is not the specified SQL/JPA analytics backend. No corresponding reports endpoints found. |
| Admin create DOCTOR/MANAGER, user search, active/deactive except self, staff password reset | **Missing** | No admin controller/service for these workflows found. `/admin` renders `ManagerPortal`. Prefix role security alone does not implement the administration requirements. |
| First ADMIN from environment | Aligned bootstrap implementation | Startup initializer exists. This does not replace the missing subsequent account-management workflow. Configuration secrets require remediation below. |
| Immutable audit log, user/action/time/IP, no clinical contents | Partial | Audit entity/service and database mutation-prevention triggers exist; login/session cancellation/clinical-open hooks exist. Local DB has audit trigger events. Admin audit browsing and missing account-change flows are absent; trigger mutation prevention was source-reviewed, not destructively retested on this database. |
| ADMIN/MANAGER cannot read medical records/reason/chat | Aligned implemented routes, with coverage boundary | Medical privacy guard and appointment participant checks exist. Fresh manager requests for chat/consultation returned 403. Future reception/report/admin DTOs must keep these fields out. |

## Business rules BR-01 to BR-11

| ID | Alignment | Evidence / limitation |
| --- | --- | --- |
| BR-01 | Aligned implementation | Validated bounds, types, times, fee/status and physical room; schema CHECK/FK constraints; service validation tests passed. |
| BR-02 | Aligned implementation | Doctor/room overlap service checks and PostgreSQL exclusion constraints; tests passed. This run did not load-test overlap races. |
| BR-03 | Aligned, including real concurrency check | Per-session pessimistic lock and unique number constraint; new four-booking sequence 1–4; simultaneous last-number requests returned **201 + 409**. Cancellation did not recycle issued numbers. |
| BR-04 | Aligned booking protection | Duplicate active booking rejected 409 in fresh API run; schema partial uniqueness. Service currently rejects non-cancelled history more broadly than just active status. |
| BR-05 | Aligned implementation; boundary tests still needed | Service calculates physical 60 / online 30 minutes in Colombo time. Exact cutoff boundaries were source-reviewed, not newly clock-controlled against the running server. |
| BR-06 | Aligned implementation | Start + (number−1) × duration + delay in services; current browser 14:00 booking showed 14:07 after delay 7. |
| BR-07 | **Fails** | Unpaid/three-hour checks absent. Actual within-three-hour cancellation succeeded. Records are retained correctly. |
| BR-08 | Partial system flow | Doctor/online transitions work. Physical ARRIVED service prerequisite exists but manager reception step is missing. |
| BR-09 | Aligned local implementation | Call-scoped owned ONLINE chat; both completion paths lock sending and retain history. Failed/saved/uncertain behavior has deterministic tests. |
| BR-10 | Aligned validation implementation | NIC/email HMAC uniqueness, phone/password rules and validation classes. Registration native form security issue is separate. |
| BR-11 | Aligned core; verify future additions | History retained, Colombo estimates/display, NUMERIC fees. New analytics/payment/admin work must retain these rules. |

## Realtime RT-01 to RT-04 and Member 4 impact

| Requirement | Alignment | What remains |
| --- | --- | --- |
| RT-01 live queue for patient/doctor/manager | Aligned local foundation | Add required patients-ahead count; finish physical reception integration with Member 5. |
| RT-02 live availability | Aligned local implementation | “Never reused” in BR-03 means cancellation may refresh the display without increasing numbers left. Last issued number reaching capacity leaves zero; do not replace this with active-booking count. |
| RT-03 saved encrypted private chat, typing, connection state | Aligned local foundation | Fresh live API/STOMP, browser safe-text rendering and DB ciphertext checks passed. Full forced browser outage and hosted WSS remain open. |
| RT-04 five private notification kinds | Aligned implementation | Fresh called/online-start/three-away/delay/cancel checks plus recipient/filtering fixtures; browser read count synchronized 3→2 in two tabs. |
| Connection authentication, every-sub/message checks, 1000 cap, reconnect | Aligned security design; hosting unverified | WebSocket uses a short-lived purpose-specific ticket obtained through the authenticated login JWT, rather than exposing the reusable login token to browser JavaScript. Confirm this interpretation with the leader if literal token reuse is expected. Shared provider restores subscriptions; account status/expiry/outbound delivery are rechecked. |

Member 4 should own the patients-ahead addition and final realtime browser/hosting acceptance. Route/admin/reception/payment/feedback/profile/report gaps need named team ownership, rather than silently expanding Member 4's scope. Existing shared provider, safe snapshots, event publisher and integration documentation are reusable by Member 5. Do not add a second connection provider or expose reasons/notes in public monitor payloads.

## Security, technical requirements and deliverables

| Requirement | Alignment | Finding / evidence |
| --- | --- | --- |
| HTTPS everywhere / production WSS | **Unverified hosting** | Local HTTP/WS explicitly supported and healthy. Configuration/Docker/CI verification tooling exists; no deployed URL supplied for this run and no deployment authorized. Plain HTTP local success does not prove production security. |
| bcrypt | Aligned implementation | Password encoder and auth tests. No password values exported during this audit. |
| AES-256-GCM random IV for all specified fields | Aligned source + current chat DB check | Converters cover user email/name, patient NIC/DOB/phone/address, reason, diagnosis/advice/Rx, chat. Encryption tests passed; **three current-run chat bodies** verified as ciphertext in PostgreSQL and decrypted to expected synthetic text without exporting values. Other columns were not individually read back this run. |
| HMAC-SHA256 email/NIC | Aligned implementation | Separate hash fields/uniqueness and hasher tests. |
| Secrets only in environment, never Git | **Fails / release blocker** | **Tracked `.env.example` at HEAD contains non-placeholder password assignments and usable-format AES/HMAC/JWT material.** Names/line classifications only were inspected; values are not reproduced. Treat as exposed if used, confirm which environments depend on them, move config out of tracked files, rotate affected secrets with a planned encrypted-data migration, and assess Git history with the leader. Do not merely delete the lines and assume history is clean. No rotation/history rewrite was performed. |
| Expiring signed JWT, HttpOnly Secure Next cookie | Aligned implementation; production unverified | Next handler owns HttpOnly cookie; secure in production/configured mode, local HTTP intentionally not Secure. Expiry and ticket/account rechecks pass fixtures. |
| Ciphertext screenshot + same app record | Partial evidence | Current safe SQL/decryption assertion and app screenshot exist; a database screenshot for the final submission has **not** been captured. This report does not claim it exists. |
| No PII/tokens/stack traces in logs/errors | **Partial / fails source rule** | `AuthService.register` retains debug output and `ex.printStackTrace()` (line 160). Reviewed debug lines print existence booleans, not email/NIC values; do not describe those booleans as a proven PII leak. Stack traces still violate the brief and may reveal details. Registration native GET risk also needs correction. |
| Validate requests / JPA / safe text | Aligned core; review new endpoints | DTO/service validation and global handler exist; browser rendered literal `<script>…</script>` message text. No blanket security certification of every future endpoint. |
| 13 tables, PK/FK/UNIQUE/NOT NULL/CHECK, ≥2 indexes, ERD/schema | Aligned | Source schema/ERD exist. Fresh local DB check: **13 required tables and 33 public indexes**. Constraints inspected in schema; not all were adversarially mutated in the running database. |
| Fictional seed every role/status | Aligned seed implementation; completeness review | Java seeder includes all six appointment statuses and representative fictional people; administrator is bootstrap-owned. Encrypted fields need application seeding, not plaintext SQL inserts. Operational changes require actual workflows, not more seeded statuses. |
| Layered backend / validation / error JSON / role ownership / health / CORS | Aligned core | Services/controllers/repos/DTOs/entities; security fixtures; health UP; local origin/SockJS probe passed. Full endpoint-by-endpoint status-code contract not exhaustively tested. |
| Pagination for long lists | Partial | Chat cursor paging and latest-50 notification history exist. Patient/doctor/catalog/session lists are not generally paginated; notification history cannot page beyond latest 50. |
| Next App Router areas, reusable components, forms/states/helper/responsive | Partial | Main areas/shared components/helpers exist; fresh phone width checks showed no horizontal document overflow on inspected patient/search/doctor/manager views at 390px. Missing workflows and routing gap above prevent full-role UI compliance. Error/loading/keyboard variants are not all manually certified. |
| Public TTL cache + invalidation, personal no-store, compression | Aligned implemented paths | Caffeine TTL/eviction, cache tests and compression settings exist; personal realtime endpoints use no-store. New owner endpoints must preserve the same rules. |
| ≥60 meaningful commits, every member, branches/PRs | Partial / needs team verification | **82 reachable local commits**, so numeric threshold is met. Four author labels were found; labels do not prove five members contributed or that commits are meaningful. Verify author/member mapping and PR review history with leader. No fetch/push performed for this review. |
| Free hosting, live URLs, kept online | Unverified | README has hosting placeholders; this local run did not verify Vercel/Render/Neon or service retention. |
| README claims match implementation | Partial | Run/config docs exist, but overview describes reception/admin/feedback/analytics features absent from code. Leader should correct completed-vs-planned wording. |
| Group report PDF 4k–6k, ≥30 tests, architecture/ERD/security/evidence/manual/contributions | Partial artifacts / final submission unverified | Markdown architecture/ERD/security/member tracker and 63-case plan exist; this run adds actual results. No final compliant group PDF was supplied/verified. A test plan alone is not execution evidence. |
| Slides PDF, backup 8–10-minute recording, peer forms | Unverified / not supplied | No completed submission artifacts established by this audit. |
| Final demo: physical+online, two-browser queue, chat, cancellation notice, ciphertext, patient blocked manager | Partial | Local online/chat/cancellation/privacy and safe DB checks supported. Physical check-in, final independent-profile presentation run, deployed transport and submission screenshot remain open. |

## Assigned owners and current follow-up

The [final team ownership/status map](team-brief-completion-status.md) follows the delegation guide: Member1 security/hosting, Member2 catalog/sessions/clinical, Member3 patient/booking/post-visit, Member4 realtime, Member5 reception/admin/analytics/report coordination. Findings here remain baseline evidence; the count is subsequently delivered. Other members may have unmerged work outside this checkout.

## Priority before the deadline

1. **Release/security:** coordinate remediation of committed secret material, remove registration stack traces, review the unguarded registration form. Do not rotate the AES key blindly: existing ciphertext requires the old key or a migration plan.
2. **Team integration:** agree role routes and restore manager access to catalog/session tools; assign the missing admin console and reception/check-in/payment/walk-in work.
3. **Business correctness:** owner fixes BR-07 with paid/unpaid and exact cutoff tests. Member 4 adds authoritative patients-ahead count.
4. **Required patient/manager scope:** assign post-visit summary/printing, feedback/profile, notice moderation and backend reports. The monitor is not the required analytics suite.
5. **Release acceptance:** complete the remaining browser/fault/physical tests, Linux/Docker/CI production packaging, approved hosted HTTPS/WSS verification and final report/presentation evidence.

These are findings and suggested ownership boundaries, not unapproved code changes. The test report records what was actually exercised and what still needs execution.
