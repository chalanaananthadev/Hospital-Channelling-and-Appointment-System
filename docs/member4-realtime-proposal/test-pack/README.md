# Member 4 demo-account test plan

Latest actual [6 December accepted-fix retest](runs/2026-12-06-acceptance-fixes/report.md) resolves the three recorded failures; [cumulative results](runs/2026-12-06-acceptance-fixes/case-results.md) disclose retained/partial/blocked evidence.

Latest actual [5–6 December browser follow-up](runs/2026-12-05-browser-acceptance/report.md) and [cumulative63-case results](runs/2026-12-05-browser-acceptance/case-results.md) disclose new failures and retained prior evidence. This blank template is not an executed pass record.

Accepted patients-before-me addition: [separate actual verification run](runs/2026-12-05-patients-before-me/report.md). It supplements the original63-case baseline without rewriting its historical results; includes physical readiness, out-of-order calls, null/zero and real preview-backend disconnect/recovery.

Actual execution: [5 December 2026 report](runs/2026-12-05-2b45ae2/report.md) and [all 63 results](runs/2026-12-05-2b45ae2/case-results.md). New-run templates below remain blank intentionally. Whole-project compliance is assessed separately in [the supplied-criteria review](../whole-system-criteria-review.md).

Prepared 5 December 2026 after the five-screen UI work. These are instructions for a **new run**, not a claim every case has passed. Prior evidence is in [five-screen alignment](../five-screen-ui-alignment.md), [UI Block 1](../ui-block1-implementation.md) and [local walkthrough](../local-walkthrough-review.md).

## Accounts and browser setup

Existing local demo password used in the walkthrough: **Demo@2026!**. The seeder uses its configured seed password and does not reset already-existing accounts; if changed, use the team-provided value. Do not reset the database, encryption keys or passwords just to run these cases.

| Account | Role / purpose |
| --- | --- |
| patient.amaya@lankacare.lk | Primary patient; number 1 and chat |
| patient.kamal@lankacare.lk | Second patient; isolation and second completion path |
| patient.dilani@lankacare.lk | Third patient; cancellation recipient |
| patient.saman@lankacare.lk | Fourth patient; number 4 three-away alert |
| doctor.asanka@lankacare.lk | Assigned online doctor |
| doctor.kavindu@lankacare.lk | Physical-session doctor / unrelated-doctor check |
| doctor.rohini@lankacare.lk | Unrelated session/doctor |
| manager@lankacare.lk | Operations/session-management actor |
| Configured local ADMIN | Use existing team-provided account/password; admin credentials are configuration-owned, not hardcoded demo credentials |

Freshly seeded manager may require the existing change-password flow. The tester completes it before ordinary realtime tests. Use a disposable account/automated fixture for password-change, inactive/locked and expiry cases; do not disrupt shared demo accounts.

Use **different browser profiles/browsers** for patient, doctor and manager. Two ordinary tabs share the login cookie; two incognito windows often share one incognito session. Use two SAME-profile patient tabs only for cross-tab read/logout cases.

Run frontend on http://localhost:3000 and backend on http://localhost:8080. Record branch/commit/dirty state. Wait for both startup messages. Never run next build into an active dev server's .next directory; stop dev first or use an isolated checkout.

## Fresh synthetic fixtures

Choose a future date D and free doctor/room times after checking the schedule. Record generated UUIDs. Do not treat earlier completed/cancelled acceptance fixtures as resettable.

| Fixture | Setup | Purpose |
| --- | --- | --- |
| S1 | Asanka ONLINE, OPEN, capacity 4; book Amaya #1, Kamal #2, Dilani #3, Saman #4 in order | Queues, slots, private alerts/chat |
| S2 | New separate Asanka ONLINE slot, >=2 capacity | Independent clinical End & Lock / destructive-case clones |
| S3 | Kavindu PHYSICAL, available room and fresh bookings | BOOKED→ARRIVED→IN_CONSULTATION, no online chat |
| S4 | Rohini, unrelated session/date | Isolation |
| S5 | New clone with empty list or one last remaining number | Empty states and booking race |

Use reason `Synthetic Member 4 test CASE-ID`. Use synthetic diagnosis only when the completion case requires it. Do not edit original seed clinical notes. Completion/cancellation are irreversible workflow transitions: create a fresh clone for independent cases, not raw SQL resets.

The /manager page contains the monitor. Existing schedule/reception actions remain in their owner area. If the current UI does not expose a required operation, use the existing authorized API/integration fixture and record that method; do not pretend the monitor implements Member 5's reception workflow.

## Fast demo sequence

1. Login, dashboard and connection: AUTH-01, WS-01, UI-01.
2. Search/book and remaining numbers: Q-02, UI-02; allocate S1 numbers in order.
3. Start/call #1: Q-01/Q-04, N-01/N-02/N-03.
4. Delay/repeat/reset and same-account reads: N-04/N-06.
5. Messages, validation, typing, clinical draft and doctor badge: C-02/C-03/C-05/C-11/C-12.
6. Both completion paths on separate fixtures: C-07/C-08; closed-card notice UI-04.
7. Manager, drawer keyboard handling and mobile layouts: UI-06/UI-08/UI-09.
8. Logout/isolation and cleanup: AUTH-03/AUTH-04/CLEAN-01.

Run transport fault injection and security fixtures separately. Hosted cases stay Blocked until deployment/URLs/accounts are approved.

## State coverage

| Family | Values / case coverage |
| --- | --- |
| Connection | idle, connecting, connected, reconnecting, disconnected, error; WS-01–07. Several internal states share the visible unavailable wording. |
| Session | SCHEDULED, OPEN, IN_PROGRESS, COMPLETED, CANCELLED; Q-01/Q-04/Q-09/Q-10 |
| Appointment | BOOKED, ARRIVED, IN_CONSULTATION, COMPLETED, NO_SHOW, CANCELLED; Q-02/Q-04/Q-07/Q-08/Q-10, C-07/C-08 |
| Notification | CALLED, THREE_AWAY, SESSION_DELAYED, SESSION_CANCELLED, CONSULTATION_STARTED; N-01–05 |
| Chat | loading, waiting, active, typing, submitted, saved, failed/uncertain, reconnecting, closed/read-only, error/older history; C-01–14 |
| UI data | loading, empty, loaded, stale/error, read/unread, current/historical, desktop/mobile; UI-01–10 |

## Automated companions

From frontend, run these as separate commands:

```powershell
npm.cmd run test:realtime
npm.cmd run test:walkthrough-fixes
npm.cmd run test:patient-dashboard
npm.cmd run test:proposal-ui
npx.cmd tsc --noEmit --incremental false
```

From the repository root with installed Maven: `mvn -f backend/pom.xml test`. The tracker records a Mockito javaagent workaround for the agent sandbox's earlier dynamic-attach limitation; use that documented test-only approach if necessary rather than changing production settings. Focused classes include RealtimeAccessPolicyTest, WebSocketTicketServiceTest, ChatAccessServiceTest, ChatIntegrationTest, NotificationIntegrationTest, SessionRealtimeIntegrationTest and DoctorSessionSerializationTest.

Local public preflight from repository root:

```powershell
node scripts/member4/verify-hosted-realtime.mjs --frontend http://localhost:3000 --backend http://localhost:8080 --allow-local-http --probe-upgrade
```

Read the [hosting runbook](../hosted-wss-verification.md): public preflight does not authenticate or certify private WSS flows.

## Recording a run

Use [cases](test-cases.md) and [execution record](execution-record.md). Set Pass/Fail/Blocked/Not run per case. Record actual observation, timestamp, fixture IDs and evidence. Earlier passes are reference evidence, not a pre-completed manual run. Never include passwords, login JWTs, tickets, cookies or unredacted HAR/STOMP CONNECT frames in evidence.

Known separate release checks: full production packaging (previous Windows EPERM), hosted HTTPS/WSS, actual Docker/remote CI, leader visual acceptance/Member 5 placement, and Member 1's registration-form source review. None is silently marked complete by this pack.
