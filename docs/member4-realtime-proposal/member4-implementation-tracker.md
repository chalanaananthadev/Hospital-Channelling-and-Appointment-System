# Member 4 implementation tracker

Owner: Supun Jayawardana (Member 4). Started: 4 December 2026.

This tracker records the accepted implementation blocks, what was changed, why it was needed, affected files and verification. Each next block is explained in the learning walkthrough and requires Supun's acceptance before further implementation. Supun's acceptance is separate from the group leader's review and pull-request approval.

## Scope and branch workflow

Member 4 owns Criteria F: secure STOMP connections, RT-01 live queues, RT-02 remaining slots, RT-03 private consultation chat and RT-04 targeted notifications. The home-page redesign is optional and outside Member 4 scope. See the [proposal package](README.md) for the UI concepts and ownership boundaries.

Work stays on `Supun-Jayawardana`, synchronized with `origin/test`. Implementation changes go to `test` for review. `main` remains the hosted release branch.

## Accepted blocks

| Block | Accepted by Supun | Status | Reason |
| --- | --- | --- | --- |
| 1 Frontend messaging dependencies | 4 December 2026 | Installed; no live feature activated by installation alone | Use STOMP messages with the existing Spring SockJS endpoint and TypeScript |
| 2 WebSocket ticket service | 4 December 2026 | Focused verification passed (8 tests) | Keep the normal login JWT protected in its HttpOnly cookie and provide a short-lived, purpose-specific connection ticket |
| 3 WebSocket ticket HTTP endpoint | 4 December 2026 | Implemented; 13 endpoint tests passed, plus 8 service regression tests | Allow the existing authenticated frontend proxy to request a ticket without exposing the normal login token |
| 4 WebSocket access policy and shared chat ownership | 4 December 2026 | Implemented; 30 new checks and 21 prior checks passed (51 total) | Enforce connection identity, destination permissions and ongoing private-delivery checks without coupling security to chat delivery |
| 5 Frontend connection provider and session lifecycle | 4 December 2026 | Committed as `572295d`; 35 frontend tests, TypeScript, live STOMP checks and full production build passed | Share one connection per browser tab and handle ticket refresh, reconnect, account changes and logout cleanup |
| 6 Live queues, remaining numbers and team integration | 4 December 2026 | Delivered through the approved four-commit split below; 63 backend and 44 frontend tests, TypeScript, live checks and full production build passed | Connect safe committed session updates to patient, search, doctor and manager views and provide a reusable foundation for the team |

## Block 1 Frontend messaging dependencies

Affected files:

- `frontend/package.json`
- `frontend/package-lock.json`

Added `@stomp/stompjs` for STOMP connection/subscription/publish support, `sockjs-client` for the existing `/ws` transport and `@types/sockjs-client` for TypeScript definitions. Existing Next.js/React dependencies remain in place. This block does not change page behavior, booking rules or backend endpoints.

Verification: dependency installation completed successfully. Actual browser connection behavior belongs to later blocks and is not yet verified.

## Block 2 WebSocket ticket service

Affected files:

- `backend/src/main/java/com/medichannel/realtime/WebSocketTicketService.java`
- `backend/src/test/java/com/medichannel/realtime/WebSocketTicketServiceTest.java`

Why: the existing browser login token lives in an HttpOnly cookie. JavaScript should not obtain that normal access token simply to open a WebSocket connection.

What was added:

1. A dedicated signing key derived from the existing JWT secret using HMAC-SHA256 and a WebSocket-specific label. No additional environment secret is introduced.
2. A signed ticket containing the server-selected user ID, `purpose=websocket`, original login expiry and a connection deadline.
3. A connection deadline capped at two minutes, shortened when the original login expires earlier.
4. Signature, expiry and purpose verification for incoming tickets.

The two-minute deadline controls when a ticket can establish a connection; it is not a two-minute consultation limit. Enforcing the original login expiry on the ongoing connection belongs to the subsequent access-policy block. The original `JwtService`, password handling, login endpoints and HttpOnly cookie configuration are unchanged by this block.

Focused checks: valid identity/purpose, original login-expiry preservation, two-minute limit, earlier login expiry, expired tickets, tampered signatures, separation from ordinary REST login tokens and rejection under a different signing configuration. These tests do not use a database.

Verification result: WebSocketTicketServiceTest passed: 8 tests, 0 failures, 0 errors, 0 skipped. Acceptance of this service does not establish that the whole WebSocket feature is working.

## Block 3 WebSocket ticket HTTP endpoint

Accepted by Supun on 4 December 2026. Member 4 finalized the ticket method from the earlier controller draft and added focused HTTP tests.

Affected files and blocks:

- `backend/src/main/java/com/medichannel/realtime/RealtimeController.java`: JWT imports and the `ticket(...)` method mapped to `POST /api/realtime/ticket`.
- `backend/src/test/java/com/medichannel/realtime/RealtimeTicketEndpointTest.java`: new standalone MockMvc endpoint tests using real login JWTs and ticket signing.
- This tracker: acceptance, purpose, behavior and verification evidence.

Why: the frontend needs a short-lived connection credential for Member 4's live queue, notification and consultation-chat features. The normal access token remains in its HttpOnly cookie; the existing Next.js server proxy forwards it to the backend as a bearer token. No frontend change is needed for this endpoint. The browser-facing path is `POST /api/proxy/realtime/ticket`, which forwards to `POST /api/realtime/ticket` on the backend.

What the endpoint does:

1. Uses the authenticated Spring principal as the ticket owner. A missing principal or mandatory password change returns `403` at controller level. The existing security chain can reject unauthenticated requests before the controller runs.
2. Requires the forwarded bearer login token; missing, empty, malformed, expired or incorrectly signed tokens return `401`.
3. Checks that the login token belongs to the authenticated principal and has an expiry. Another user's login token or a WebSocket ticket cannot mint a new ticket.
4. Returns only `token` (the WebSocket ticket), `userId` and `loginExpiresAt`. The expiry is an explicit ISO-8601 string, independent of Jackson timestamp configuration. The original login token is not included in the response.
5. Sends `Cache-Control: no-store` on successful and controller-rejected ticket requests. Ticket lifetime and signing remain delegated to Block 2.

Impact on other members: the existing authentication filter, login endpoints, cookies and frontend proxy are reused without edits. Booking, clinical records, session management and database data are unchanged by Block 3. No visible screen behavior changes yet. The controller's other draft endpoints remain outside this acceptance.

Verification on 4 December 2026:

```text
mvn -Dtest=RealtimeTicketEndpointTest,WebSocketTicketServiceTest test -B -ntp
RealtimeTicketEndpointTest: 13 tests, 0 failures, 0 errors, 0 skipped
WebSocketTicketServiceTest: 8 tests, 0 failures, 0 errors, 0 skipped
Total: 21 tests passed; BUILD SUCCESS
```

The command used the workspace's portable Maven and dependency repository. Endpoint tests cover successful issuance and response contents, cache headers, absent principal, mandatory password change, missing/wrong/empty/malformed bearer credentials, expired login, wrong signing key, mismatched user, attempted ticket reuse, missing login expiry and rejection of GET. An initial test exposed variable date serialization; explicitly returning `expires.toString()` fixed it before the successful run.

Verification boundary: standalone MockMvc uses an explicitly supplied authenticated principal and real signing services. It does not start PostgreSQL, the full Spring application, the application security filter chain, the Next.js proxy or a WebSocket connection. Full browser/security-chain integration and hosted `wss://` checks remain future work.

## Block 4 WebSocket access rules and shared chat authorization

Accepted by Supun on 4 December 2026, including extraction of `ChatAccessService` and stricter outbound checks. Member 4 finalized the earlier access-policy/configuration drafts and verified them with focused tests.

Affected production files and blocks:

- `backend/src/main/java/com/medichannel/realtime/ChatAccessService.java` (new): shared transactional appointment-participant and online-appointment checks using the existing `AppointmentRepository`.
- `backend/src/main/java/com/medichannel/realtime/ChatService.java`: constructor injection of `ChatAccessService`; `authorize(...)` delegates to the shared check. Chat persistence, history, typing and consultation lifecycle remain draft work for later acceptance.
- `backend/src/main/java/com/medichannel/realtime/RealtimeAccessPolicy.java`: CONNECT authentication; allowlisted SUBSCRIBE/SEND handling; recorded subscription destinations; expiry/account rechecks; per-connection limits; strict outbound delivery; disconnect cleanup.
- `backend/src/main/java/com/medichannel/config/WebSocketConfig.java`: accepted and verified the existing draft's inbound/outbound interceptor registration, ten-second heartbeat scheduler and transport limits; added comments describing their purpose.

Why these changes were needed:

1. A REST login alone does not authorize every STOMP destination. Each connection must use a valid purpose-specific ticket, and private destinations must enforce the authenticated identity.
2. Chat ownership must be the same for subscriptions and chat operations. Extracting a repository-only service removes the dependency chain from `WebSocketConfig` through access policy and chat delivery back to Spring's messaging template.
3. Permission can change after subscription. Private delivery must recheck account status, original login expiry and chat ownership.
4. Unknown connections or mismatched destinations must not receive application data. The earlier outbound draft allowed missing connections to pass; the accepted implementation rejects them.

Implemented behavior:

- CONNECT validates the WebSocket ticket, establishes a server-selected principal and records the original login expiry. Invalid supplied credentials, including blank credentials, are rejected. A connection without credentials is anonymous.
- Anonymous clients may subscribe only to `/topic/sessions` and UUID-specific `.queue`/`.slots` session topics. Public message payload safety remains part of the event-delivery implementation review.
- Authenticated clients may subscribe to their own `/user/queue/notifications`, `/user/queue/appointments` and `/user/queue/errors`. Chat and chat-state subscriptions additionally require that appointment's patient or assigned doctor and an online appointment. Unrelated patients/doctors, managers and administrators cannot access another consultation.
- Client SEND destinations are restricted to `/app/chat/{appointmentId}/send` and `/typing`, with the same participant checks. Direct broker publishing and arbitrary application destinations are denied.
- A connection allows at most 128 subscriptions and 15 chat/typing sends per fixed one-second window. Duplicate subscription IDs are rejected. Unsubscribing frees the subscription entry.
- Outbound application messages require a tracked connection, a recorded subscription ID and the exact matching destination. Private queue destinations must match Spring's resolved `/queue/...-user{sessionId}` form. Anonymous delivery is restricted to the recorded public topic.
- Authenticated outbound delivery rechecks account existence, active/locked/password-change state and login expiry; chat delivery also rechecks appointment ownership. Denied application messages return `null` from the interceptor and are not delivered. Protocol-control frames remain available so the connection can receive connection/error responses.
- DISCONNECT frames and transport disconnect events remove connection records. Login expiry blocks further authenticated activity and application delivery; this block does not schedule immediate closure of an idle socket.
- The configured frontend origin and `/ws` SockJS endpoint remain in use. Heartbeats are ten seconds; limits are 16 KiB per transport message, 512 KiB send buffer and 15 seconds send time. These do not replace the later chat business validation.
- A package-private clock-injection constructor permits deterministic expiry/rate-limit tests. Production uses the UTC system clock; no environment setting is added.

Tests added:

- `backend/src/test/java/com/medichannel/realtime/RealtimeTestData.java`: in-memory repository fixtures and appointment/account data; no production database or Mockito instrumentation.
- `backend/src/test/java/com/medichannel/realtime/ChatAccessServiceTest.java`: participant access, rejection across unrelated roles, physical/missing appointments, missing actor and delegation from `ChatService`.
- `backend/src/test/java/com/medichannel/realtime/RealtimeAccessPolicyTest.java`: valid identity, invalid/expired/login tokens, account restrictions, public/private destinations, ownership, send/subscription limits, outbound subscription matching, ongoing expiry/revocation, control frames and disconnect cleanup.
- `backend/src/test/java/com/medichannel/realtime/WebSocketConfigurationTest.java`: actual Spring messaging context starts with the policy and `ChatService` without a circular dependency. A real Spring user-destination resolver and simple broker deliver a private notification through the configured outbound interceptor.

Verification on 4 December 2026:

```text
mvn -Dtest=RealtimeAccessPolicyTest,ChatAccessServiceTest,WebSocketConfigurationTest,RealtimeTicketEndpointTest,WebSocketTicketServiceTest test -B -ntp
ChatAccessServiceTest: 10 passed
RealtimeAccessPolicyTest: 19 passed
WebSocketConfigurationTest: 1 passed (startup and private broker routing)
RealtimeTicketEndpointTest: 13 passed
WebSocketTicketServiceTest: 8 passed
Total: 51 tests, 0 failures, 0 errors, 0 skipped; BUILD SUCCESS
```

Used the workspace portable Maven and cached dependency repository. A test-fixture generic type mismatch was corrected before the successful run.

Impact and verification boundary: the new ownership service reuses existing repository queries; no schema, seed data, booking rules, clinical editor, frontend page or login implementation was changed. Tests use in-memory repositories and an isolated Spring messaging context. They do not establish full application startup against PostgreSQL, browser SockJS/STOMP connectivity, the HTTP security filter chain, origin enforcement over a network connection or hosted `wss://`. Chat start/end rules, encryption/persistence, notification generation, public payload review and visible UI remain later blocks. No commit, push or deployment was performed.

## Block 5 Frontend connection provider and session lifecycle

Accepted by Supun on 4 December 2026, including logout, successful password-change refresh and cross-tab logout. Supun subsequently required committing Blocks 1–4 before starting this block. That checkpoint was created first as `b4ded88`. After reviewing the Block 5 commit proposal, Supun supplied its seven-bullet description for the local commit titled `feat(realtime): add shared frontend connection provider`.

Affected files:

- `frontend/src/types/realtime.ts` (new): connection-state, session and ticket types.
- `frontend/src/lib/realtimeClient.ts` (new): browser-only SockJS setup, endpoint validation, ticket request, session lookup and a React-independent connection lifecycle class.
- `frontend/src/lib/realtimeLogout.ts` (new): credential-free logout signals over BroadcastChannel, with a storage-event fallback.
- `frontend/src/components/realtime/RealtimeProvider.tsx` (new): React context, shared connection, route/focus checks and subscription hook.
- `frontend/src/app/layout.tsx`: mount the client provider around the existing header and children; keep the layout as a server component.
- `frontend/src/components/LogoutButton.tsx`: stop local delivery/reconnection before the existing logout request and announce logout to other tabs afterward.
- `frontend/src/app/(public)/change-password/page.tsx`: refresh connection eligibility after an HTTP 204 password-change response.
- `frontend/.env.example`: document `NEXT_PUBLIC_WS_URL=http://localhost:8080/ws`. No existing secret or local environment value was changed.
- `frontend/package.json`: add `test:realtime` using Node's built-in test runner. No additional dependency was installed for this block.
- `frontend/tests/realtime.test.cjs` (new): 35 focused tests. Uses existing TypeScript to compile tested modules in memory; separate `tsc` checks types.
- This tracker: implementation reasons, integration impact and verification boundaries.

Why: appointment screens, notifications and chat need a shared live transport. A separate connection per card/component would duplicate connections and subscriptions. Session transitions must stop the previous identity's private delivery and prevent late asynchronous requests from restarting an old connection.

Implemented behavior:

1. SockJS is imported only during browser initialization. The provider's construction does not start network activity during server rendering.
2. Signed-in clients request tickets through the existing `POST /api/proxy/realtime/ticket`. Every authenticated reconnect requests a fresh ticket. Credentials remain in memory and STOMP CONNECT headers; frame debugging is disabled. The normal login JWT remains in its HttpOnly cookie.
3. Anonymous connections use no ticket and attach public subscriptions only. Accounts requiring a password change remain disconnected until session eligibility is refreshed.
4. A five-second retry delay, ten-second connection timeout and ten-second incoming/outgoing heartbeats handle connection availability. Authentication/configuration failures stop retries; temporary failures retry after checking the current session.
5. Navigation and focus checks reuse the same active connection when identity is unchanged. Identity/eligibility changes clear old subscriptions. Generation checks prevent stale profile, factory, ticket, shutdown and message callbacks from affecting a newer connection.
6. A per-destination registry shares broker subscriptions, restores current subscriptions after reconnect, bounds subscription count at 128, and unsubscribes when the last listener leaves. Stable provider action functions avoid re-subscribing on every status change. The hook also re-registers mounted listeners after identity transitions.
7. Publishing accepts only chat/send and chat/typing paths, requires an authenticated connected session and checks login expiry. Disconnected messages are not buffered. A `true` result means transport submission, not database persistence.
8. Logout pauses reconnect, clears listener/credential state and closes the transport. Other tabs receive only a logout signal, not a token/profile. Original login expiry also disconnects; synchronous send/receive checks cover browser timer delays. The existing logout endpoint clears cookies and does not implement server-side JWT revocation.
9. The context exposes connection status, user identity, subscription/publish operations and session refresh/disconnect. There are no new visible queue/notification/chat UI components in this block.
10. Endpoint validation allows development localhost defaults but requires explicit hosted configuration, rejects URL credentials/query parameters and mixed HTTP content on HTTPS pages. Hosted HTTPS SockJS/WebSocket behavior still needs deployment verification.

Verification on 4 December 2026:

```text
npm run test:realtime
35 tests passed; 0 failed, skipped or cancelled

node_modules/.bin/tsc --noEmit --incremental false
Passed

Local frontend / and backend /api/health
Both HTTP 200 after granting localhost socket permission

Live RealtimeConnection using the existing Next.js cookie proxy and backend STOMP endpoint
Authenticated STOMP connection: PASS; fresh ticket requests: 1
Anonymous STOMP connection: PASS; ticket requests: 0
```

Live connection verification used the same connection lifecycle class with a native Node WebSocket transport against `/ws/websocket`; it does not replace a browser SockJS transport inspection. A browser walkthrough using the seeded Amaya account successfully logged in, loaded the patient dashboard and logged out to the login page, with no captured console errors/warnings. The browser was left signed out. No actual password was changed. Eligibility refresh and cross-tab connection shutdown were covered by automated tests, not a live password reset or a manual two-tab walkthrough.

Tests cover fresh reconnect tickets, anonymous/blocked accounts, connection reuse, shared subscriptions and cleanup, identity transitions, allowed publishing, malformed messages, subscription limits, expiry, HTTP/auth errors, stale asynchronous responses, stale socket callbacks, simulated Strict Mode cleanup/restart, BroadcastChannel and storage fallback, and cross-tab shutdown of an active connection. React Strict Mode itself was not mounted by the Node tests.

Production-build result: **passed**, based on Supun's VS Code terminal output supplied on 4 December 2026. Running `npm.cmd run build` from the repository's `frontend` folder with Next.js 15.5.29 completed compilation, lint/type checks, page-data collection, generation of all 18 pages, build-trace collection and final optimization. This user-supplied full-build evidence clears the earlier Windows `EPERM` verification blocker. No source/configuration workaround was introduced.

Existing UI finding: `SiteHeader` fetches its account profile only on mount, so the displayed account/navigation can stay stale after client-side login/logout until a reload. This behavior predates Block 5; changing the shared header should be explained and accepted in the later UI integration block. The provider's own identity and connection state update independently.

Impact: the root layout gains a client wrapper and two existing flows gain lifecycle calls. Login/cookie implementation, booking, clinical notes, seed data, database schema and backend draft functionality are unchanged by Block 5. Remaining work includes explicit browser SockJS/reconnect inspection, visible connection indicators, initial-data reload after reconnect, event/payload integration and hosted `wss://`. The Block 5 local commit includes its frontend changes and this tracker update; backend drafts are excluded. No push or deployment is included.

## Block 6 Live queues, remaining slots and reusable team foundation

Accepted by Supun on 4 December 2026, including the operational monitor, appointment `sessionId` and cache fix. Supun additionally requested that Member 5 and other members can reuse the foundation and easily identify Member 4 edits inside their existing work.

### What changed and why

- `RealtimeModels.java`: accepted the public `SessionUpdate` and protected `MonitorSession` records. Public updates contain only session ID, serving number, remaining issued numbers, delay, status and timestamp. Explicit null inclusion preserves `nowServing: null` despite the application's global `non_null` setting; timestamp is an ISO string. A browser check found the missing-null-field issue and a regression test now covers it.
- `RealtimeService.java`: snapshot and operational-monitor read models. Remaining numbers match existing booking allocation (`maxPatients - highestIssued`, zero for completed/cancelled sessions); cancelled numbers are not recycled. Physical waiting counts ARRIVED, online waiting counts BOOKED. After-commit snapshots use a fresh read transaction.
- `RealtimeEventListener.java`: broadcast queue/slot snapshots only after existing queue/session transactions commit. No broadcast on rollback/outside a transaction. Post-commit transport failures are logged without reporting the successful business mutation as failed. Earlier unapproved notification/chat branches were removed from this active listener; the original drafts were preserved outside the repository for later review.
- `RealtimeSessionEvents.java` (new): transaction-required refresh bridge for new reception/Member 5 workflows. It reuses the same after-commit delivery; new features do not need to create a broker/client or invent another public payload.
- `RealtimeController.java`: accepted public no-store snapshot and MANAGER/ADMIN monitor endpoints alongside the existing ticket endpoint. Earlier unapproved notification/history routes were kept outside this block and preserved in the draft backup.
- `RealtimeAccessPolicy.java`: make DISCONNECT cleanup idempotent when a transport-disconnect event already removed the connection. Real network testing exposed duplicate teardown frames; application-data authorization remains unchanged.
- `PatientAppointmentResponse.java` / `AppointmentService.java` / `frontend/src/types/portal.ts`: additive session ID and mapping for the correct session topic. Existing booking locks, deadlines, numbering and cancellation rules remain intact. The dashboard now uses the shared appointment response type instead of its mismatched duplicate.
- `frontend/src/lib/proxyCache.ts` (new) and proxy `route.ts`: use no-store for live snapshots and public session availability lists, retaining catalog caching for doctors/specialisations.
- `frontend/src/lib/liveSession.ts` (new): validated safe message shape, topic builder, coalesced/abortable refresh queue and terminal-visit presentation. Events received during an in-flight read guarantee a follow-up read; stale callbacks cannot overwrite a new resource.
- `frontend/src/components/realtime/useSessionRefresh.ts` and `useLiveSession.ts` (new): shared resource refresh and snapshot hooks. Initial reads, validated matching events and reconnects reload REST data. Resource/account changes abort old requests. Stable reusable exports are collected in `index.ts`.
- `LiveQueueIndicator.tsx`, `ConnectionIndicator.tsx`, `OperationalQueueMonitor.tsx` and `realtime.module.css` (new): scoped modern queue cards, truthful connection/sync status and an embeddable date-filtered monitor. Completed/cancelled/no-show visits do not show an active serving indicator. The monitor accepts a controlled date, title and session-selection callback for Member 5's layouts.
- Patient dashboard, My Appointments, PublicDoctorSearch and DoctorCockpit: small marked integration blocks for live refresh. Search keeps submitted filters, reason text and booking results; late availability responses are guarded. Doctor background reads preserve the selected appointment and keep the clinical editor mounted. Private view data is cleared when the provider reports sign-out.
- `frontend/src/app/manager/page.tsx`: embed the monitor below the existing Member 5 placeholder. Reception, account management, notices and reports remain Member 5 work.
- Root layout: add an integration marker identifying the already-existing single shared provider.

### Team handoff

See [integration-guide.md](integration-guide.md) for public imports, component props, hook examples, backend transaction usage, destinations, payloads, caching and extension constraints. See [integration-map.md](integration-map.md) for the owner-file-by-file insertion map. Existing files have short `Member 4 integration` comments at primary insertion points. Other members should use `@/components/realtime`, `@/types/realtime` and `RealtimeSessionEvents`, rather than copying connection code. No message was sent to teammates and no hosting/main-branch change was made.

### Verification

```text
Focused backend realtime tests: 63 passed (51 previous + 12 session integration tests)
Frontend npm run test:realtime: 44 passed (35 previous + 9 live-data tests)
TypeScript --noEmit --incremental false: passed
Production build: passed in Supun's VS Code terminal (user-supplied output), including all 18 pages, traces and final optimization
```

Backend checks use real Spring transaction synchronization, MVC and method security with in-memory repositories: safe shape/null serialization, numbering, closed sessions, manager authorization, date filtering, waiting counts, existing events, Member 5 mandatory transaction bridge, rollback suppression and post-commit failure handling. They do not replace a PostgreSQL concurrency stress test.

Build result: Supun supplied successful `npm.cmd run build` output from the normal repository frontend folder on 4 December 2026. Next.js 15.5.29 completed compilation, lint/type checking, page-data collection, all 18 pages, build traces and final optimization. This user-supplied terminal evidence clears the earlier agent-environment Windows EPERM packaging blocker. No source/configuration workaround was introduced.

Live local checks ran a separate backend on 8081 (demo seeding disabled) and a matching isolated frontend preview on 3001. Normal 8080/3000 processes/configuration were not replaced. Actual PostgreSQL-backed REST operations and STOMP observers verified booking broadcasts, no-reuse capacity after cancellation, correct session IDs, no-store responses, customer denial on the manager endpoint, and isolation from an unrelated session topic.

Browser checks: Amaya's already-open card changed from not-started to Now Serving #1 / IN CONSULTATION after a doctor API call without reloading. Original other-session cards retained their correct states. The manager monitor changed the synthetic session to COMPLETED / zero waiting / zero numbers without reloading. A synthetic unsaved diagnosis value survived a same-session background event in the doctor workspace, then was discarded by navigation without saving. Connection recovery after the preview backend restart reloaded the previously missing not-started queue state. No browser console errors were captured during these checks. Existing header account-label staleness remains the separately recorded UI issue.

Test data: one separate synthetic ONLINE session for Dr. Asanka at 22:00–22:30 on 4 December 2026, capacity 3, fee LKR 100, session ID `8d5be72a-41c1-44b4-a1db-c496185627f8`. One new demo booking was completed, another cancelled, and the session ended. Those audit-compatible test rows remain; original demo appointments and saved clinical notes were not changed. No actual clinical draft was saved. The browser was left signed out.

Remaining scope: targeted notifications, consultation chat lifecycle/UI, optional homepage cosmetics, shared-header profile refresh, and hosted wss verification are later blocks. Supun approved splitting Block 6 into four focused local commits rather than one. No push or deployment is included.

### Approved Block 6 commit split

| Order | Commit | Scope |
| --- | --- | --- |
| 1 | `7a1eec1` — `feat(realtime): add committed session updates and monitoring APIs` | Backend snapshots/events, monitor endpoint, session IDs, shared refresh bridge, teardown fix and backend tests |
| 2 | `cf44327` — `feat(realtime): add reusable live data hooks and components` | Shared frontend types, hooks, widgets, cache fix and tests |
| 3 | `0f96dea` — `feat(ui): connect patient doctor and manager screens to live updates` | Five existing screen integrations |
| 4 | This documentation commit — `docs(realtime): document team integration and Block 6 delivery` | Team guide, file map, source integration comments and tracker |

Each scoped snapshot was checked for dependencies: commit 1 passed all 63 focused backend tests and frontend TypeScript checks without the unfinished chat/notification models or services; commit 2 passed all 44 frontend tests and TypeScript checks before any screen integration; commit 3 passed TypeScript checks with the integrated screens. The fourth commit adds documentation and comments only. The prior live checks and Supun's successful production build apply to the complete accepted implementation. Unaccepted backend drafts remain outside all four commits.

## Block 7 Private notifications and alerts

Accepted by Supun on 4 December 2026, including the recipient-ID fix and shared-header refresh fix. Supun subsequently approved the four local commits below. No push or deployment is included.

### What changed and why

- New `NotificationService.java`, `NotificationEventListener.java` and `NotificationController.java`: save all five required alert kinds, deliver private change signals after notification commit, list current-user history and mark owned alerts read. Existing `AppNotification` schema is reused; no migration. Repository queries and notification DTOs are now accepted; chat DTOs remain drafts.
- `ChannelSessionService.java`: use patient **user-account IDs** in affected recipients, with deduplication. Patient-record IDs did not match private destinations. Repeating an unchanged delay still refreshes views through UPDATED but does not repeat a private alert. Existing booking/time/status rules remain authoritative.
- `NotificationIntegrationTest.java`: real Spring transactions, MVC and security with in-memory repositories cover all five kinds, owner/account filtering, cancelled/gap cases, rollback, post-commit failure, unchanged delay/zero reset, no-store, idempotent owned reads, foreign 404 and latest-50/total unread behavior.
- `frontend/src/lib/notifications.ts` and notification types: validated private signals/history, coalesced abortable reads, explicit account ownership, sequential new-alert toasts, idempotent writes and stale-callback protection.
- `NotificationProvider.tsx`: one shared store and existing WebSocket subscription, reconnect refresh and logout cleanup. No second socket or browser-readable credentials are introduced.
- `NotificationBell`, `NotificationDrawer`, `NotificationToast`, `NotificationAlerts` and scoped `notifications.module.css`: unread badge, accessible drawer with read actions, transient toast, dashboard summary and card-specific alert. Fixed appointment links target stable card anchors. The drawer shows the latest 50; the badge counts all unread rows.
- Root layout, patient dashboard and appointment cards: small marked integrations; source files keep their existing business actions and layouts. Shared exports are in `@/components/realtime` for other members.
- `SiteHeader.tsx`: reload and match the profile to the current realtime identity, cancel old fetches and clear stale names/role navigation on logout. This resolves the header issue recorded during Blocks 5–6.
- Proxy `route.ts`: live cleanup exposed that constructing a Response with an empty-string body for a successful 204 throws and returns 502. Preserve null bodies for 204/205/304. Two route regression tests exercise the actual forwarding code. Read-count signals had visually hidden this HTTP error; corrected HTTP status was verified live afterward.

### Team integration and boundaries

Updated [integration-guide.md](integration-guide.md) and [integration-map.md](integration-map.md) with notification hooks, REST/private destination contracts, recipient semantics and extension instructions. Member 5 can call existing authorized delay/cancellation services and reuse the shared hooks/components; existing events already trigger alerts. Public refresh alone does not create a private notification. No clinical content is placed on public topics or new alert bodies. Chat drafts are preserved and remain uncommitted.

### Verification on 4 December 2026

```text
Focused backend realtime suite: 78 passed (63 previous + 15 notification tests)
Frontend npm run test:realtime: 60 passed (44 previous + 16 notification/proxy tests)
TypeScript --noEmit --incremental false: passed after the proxy fix
Production build: passed in Supun's normal VS Code terminal (user-supplied output),
including compilation, lint/types, all 18 pages, build traces and final optimization.
```

The full existing Mockito suite was not rerun; these focused tests do not replace PostgreSQL concurrency/load testing. Supun supplied successful Block 7 `npm.cmd run build` output on 4 December 2026 from the repository's frontend folder using Next.js 15.5.29. This full-build evidence clears the earlier agent-environment Windows EPERM packaging blocker. The final source also passed TypeScript, the full frontend focused suite and live HTTP checks. No source/configuration workaround was introduced.

Live PostgreSQL/REST/STOMP checks used a separate backend 8082 and frontend preview 3002 with seeding disabled. Normal VS Code 8080/3000 processes were not replaced. Actual doctor call-next generated CALLED and online CONSULTATION_STARTED for Amaya only, THREE_AWAY for number 4 (Saman), and no call alert for Kamal. Delay and cancellation reached all four affected account owners. Repeating the same delay generated no extra alert. Private frames contained only notification ID/kind. Another user could not mark Amaya's alert read (404).

Browser walkthrough: badge increased 2→4 without reload after call-next; the toast and dashboard summary updated. Marking the new called alert read changed both tabs to 3 unread. A delay updated the appointment notice, estimated time and live queue; cancellation updated status and card alert automatically. Drawer links reached the matching appointment anchor. Patient→doctor→manager sign-ins displayed the correct names/role links without a reload. Cross-tab logout removed the notification badge/summary and private data. No browser console errors were captured. The browser was left signed out. These checks used browser SockJS connections as well as native STOMP observers; hosted wss remains unverified.

Test data: one synthetic ONLINE Asanka session at 22:30–23:30 on 4 December 2026, capacity 6, fee LKR 100, with demo bookings 1 Amaya, 2 Kamal, 3 Dilani and 4 Saman. The synthetic session/bookings were cancelled and its notifications marked read through the corrected proxy (204). Audit-compatible test rows remain. Original demo bookings, notifications and saved clinical notes were not modified. No real password or clinical draft was changed.

Remaining: separately explained/accepted Block 8 consultation chat. Optional homepage styling remains outside Member 4 scope. Notification persistence follows the business commit in a separate transaction; storage failures are logged, with no durable outbox/replay guarantee.

### Approved Block 7 commit split

Supun approved these four separate commits on `Supun-Jayawardana`, with unfinished chat changes kept uncommitted:

| Order | Commit | Scope |
| --- | --- | --- |
| 1 | `2f1e74d` — `feat(notifications): add private appointment alerts and owned history` | Backend notifications, recipient-ID/unchanged-delay fixes, owned endpoints and 15 integration tests |
| 2 | `8557a9c` — `feat(notifications): add shared frontend notification state and components` | Shared state, provider, reusable components, proxy response fix, contracts and tests |
| 3 | `385f149` — `feat(ui): connect appointment alerts and refresh account navigation` | Root mounting, patient dashboard/cards and shared-header synchronization |
| 4 | This documentation commit — `docs(realtime): record Block 7 delivery and notification integration` | Tracker, API/team integration guide and owner-file integration map |

Commit snapshots were checked independently of unfinished chat: the first snapshot passed all 78 focused backend tests using the committed minimal ChatService and original constructor tests, with only notification records added to RealtimeModels. The second snapshot passed all 60 frontend tests and TypeScript checks before screen mounting. The third snapshot passed TypeScript with the integrated screens. The full accepted implementation additionally has the live walkthrough and Supun's successful production build recorded above. The fourth commit changes documentation only.

At the Block 7 checkpoint, ChatService, ChatMessagingController, ChatMessageRepository, chat constructor-test changes, and the chat records/validation imports in RealtimeModels remained uncommitted. Their working-file contents were preserved while staging only the notification portion of the mixed model file. Block 7 did not push, deploy, update main/test or commit those chat drafts; their later accepted revision is recorded under Block 8 below.

## Block 8 Private consultation chat and shared lifecycle locking

Accepted by Supun on 4 December 2026, including shared lifecycle locking, both existing completion paths, preservation of unsaved clinical notes and this tracker update. Supun subsequently reviewed and approved the four local commits recorded below. The earlier uncommitted chat drafts were revised into this accepted implementation. No push or deployment is included.

### Backend: what changed and why

- `ConsultationChatLock.java` (new) and `AppointmentRepository.java`: mandatory-transaction helper resolves the session ID without hydrating mutable appointment state, locks session first, then appointment. An expected-session overload rejects mismatched URL IDs before taking a different session lock. This prevents inverted lock order and makes chat sends serialize with lifecycle changes.
- `DoctorWorkspaceService.java`: start/call/complete/no-show/end acquire the shared session lock before reading state; appointment changes then lock the matching appointment. Existing ownership, readiness, single-active-patient and completion validations/events remain intact.
- `ConsultationService.java`: clinical open/save/end acquire the same lifecycle locks before reading. Both queue Complete and clinical End & Lock prevent later chat writes. The diagnosis requirement and existing encrypted clinical field handling remain authoritative.
- `ChannelSessionService.java`: existing update/status/delay/cancel mutations acquire the same first session lock. A session-wide cancellation serializes against all chat writes without reversing session/appointment order. Existing booking/cancellation services already lock the session; no new numbering/capacity rule is introduced.
- `ChatService.java`: revise the draft into transactional send, authorized history and typing. Only the assigned doctor/patient of an ONLINE appointment may participate. Sending requires IN_CONSULTATION, session IN_PROGRESS and an existing unended, writable consultation. Save uses the original AES-GCM converter; saved-message events publish inside the transaction and deliver only after commit.
- `ChatMessageRepository.java`: latest/older queries order by createdAt then UUID. The composite timestamp/UUID cursor prevents missing rows sharing a timestamp. Pages contain at most 100 messages in chronological order; history remains readable after closing.
- `RealtimeModels.java`: accepted/refined chat records, ISO timestamp serialization, explicit nullable fields, UUID message references, history cursor and correlated error DTO. Explicit null senderId in lifecycle signals is required under global NON_NULL serialization.
- `ChatController.java` (new): no-store current-user history endpoint, including password-change eligibility restriction. `ChatMessagingController.java`: accept validated send/typing commands and return safe application errors associated with the appointment/client reference to the sending socket.
- `ChatEventListener.java` (new): separate private saved-message, typing and lifecycle delivery. Existing committed queue/session events trigger participant REFRESH signals. Failed delivery to one participant does not prevent trying the other; committed messages remain recoverable from history. No chat body is placed on public topics.

### Frontend: what changed and why

- `types/realtime.ts`, `lib/chat.ts` (new), `useConsultationChat.ts` (new): shared validated contracts, one account/appointment-owned state store, abortable/coalesced history reads, pagination, server-ID merging, draft and typing state. Reuse the existing root connection, tickets and private subscriptions.
- A transport submission remains pending until the saved server echo. Disconnection/eight-second timeout shows uncertain delivery and refreshes history without automatic resend. `clientId` correlates acknowledgements; it is not durable idempotency. A missed echo can leave a pending item alongside recovered history, clearly labelled uncertain.
- Typing is sent to the other participant, throttled to at most one true signal per second and expires locally after three seconds. It is not saved. Logout/account/appointment changes clear private state and abort stale reads. Mounted reconnects retain in-memory drafts; closing a patient entry or leaving the view discards its draft.
- `ConsultationChat.tsx` and `consultation-chat.module.css` (new): reusable message workspace and collapsible patient entry with safe plain-text rendering, saved/pending messages, older history, character counter, loading/error/waiting/reconnecting/read-only states and scoped styles. An open patient chat card spans the grid width to avoid a cramped three-column composer.
- Patient `appointments/page.tsx`: add online-only chat entries beside existing appointment tracking/actions. Existing booking/cancellation behavior is retained.
- `DoctorCockpit.tsx`: add Clinical Notes / Chat controls around the existing mounted ConsultationPad. Hiding its wrapper rather than conditionally unmounting it preserves unsaved clinical text across switches and background updates.
- `ConsultationPad.tsx`: external completion/no-show/cancellation disables clinical writes while retaining any local unsaved text and explaining that it was not saved. Chat/lifecycle updates do not implicitly save or replace clinical fields.
- `components/realtime/index.ts`: stable team exports for components/hook. `package.json` adds the chat test file to the existing focused frontend test command.

### Verification on 4 December 2026

```text
Full backend Maven suite: 163 passed; 0 failures/errors/skips
  Includes 19 new chat integration tests and existing realtime/security/business/cache tests.
Frontend npm run test:realtime: 76 passed (60 previous + 16 chat tests)
TypeScript --noEmit --incremental false: passed after final frontend changes
git diff --check: passed
Full Block 8 production build: passed in Supun's normal VS Code terminal
  (user-supplied output), including compilation, lint/types, all 18 pages,
  build traces and final optimization.
```

The wider backend suite ran successfully with Mockito 5.14.2 supplied explicitly as a test JVM javaagent, avoiding the earlier sandbox dynamic-attach problem. No production dependency/configuration workaround was added. Existing owner-service tests and the cache-test wiring were updated for the injected lock collaborator. Notification integration fakes support session locking. New chat checks use real Spring transactions, MVC and security with deterministic repositories; PostgreSQL behavior is checked separately below. Supun supplied successful Block 8 `npm.cmd run build` output on 4 December 2026 from the normal repository frontend folder using Next.js 15.5.29. Compilation, lint/type checks, page-data collection, all 18 pages, build traces and final optimization completed. This clears the earlier isolated agent-build Windows EPERM packaging blocker and verifies the final frontend changes. No build configuration workaround was introduced.

### Live chat, encryption and locking checks

Separate preview backend 8083/frontend 3003, with seeding disabled; normal VS Code 8080/3000 processes/configuration were not replaced. Synthetic test data only:

- Before call-next, history is read-only and sends are rejected. Starting/calling the target appointment opens only that appointment's chat.
- Native STOMP observers verified bidirectional saved messages, client reference echoes, typing only to the other participant, correlated blank/oversized errors and persistent authorized history. Unrelated patient/doctor, MANAGER and ADMIN REST history requests returned 403; existing access-policy tests cover subscribe/send/outbound privacy.
- Browser SockJS walkthrough: the patient sent a message, saw pending change to a saved timestamp, and received doctor messages. Text containing `<b>plain text</b>` appeared literally. The doctor saw the same history and sent a browser reply.
- An unsaved synthetic diagnosis survived switching Notes→Chat→Notes, a chat reply and the queue completion background refresh. It was not saved; leaving/signing out discarded it. The chat changed to read-only without reload after queue Complete, preserving all saved messages. The final external-close clinical guard was added after this walkthrough and passed TypeScript.
- Both actual queue Complete and clinical End & Lock API operations rejected subsequent sends and retained readable history. The latter saved a synthetic diagnosis only in the new test consultation.
- A separate JDBC transaction held the synthetic session's PostgreSQL row lock. Both a chat send and session cancellation remained blocked until release; after cancellation committed, another send was rejected. This checks actual shared-row serialization, not a general concurrency/load stress test. The completion paths also passed real service integration tests.
- A raw JDBC read verified four first-appointment and one second-appointment stored message bodies were valid AES-256-GCM ciphertext, differed from plaintext and decrypted using the existing key. Credentials/ciphertext were not logged. A possible racing third message is not included in that count.
- No browser console errors were captured. Logout removed private workspace data and the browser was left signed out. Typing expiry, reconnect draft preservation, stale reads, pagination and no automatic resend were covered by frontend tests; an actual transport restart with an active chat draft has not been performed in this block.

Test session: `d2791032-a149-4cc6-89e9-f527946f6f9d`, Asanka ONLINE, 4 December 2026 at 23:30–23:59, capacity 3, eight minutes per patient, fee LKR 100. New bookings: Amaya #1 `9a183f44-871a-4b99-804d-9b896afac033`; Kamal #2 `9d55f096-3ae5-45cf-8101-7848e7b13763`; Dilani #3 `a24a8ce6-27f5-4cd0-988e-5050afb7adbc`. First two completed through different paths; the third and the session were cancelled. Test notifications were marked read. Audit-compatible synthetic appointments, consultation/messages and test diagnosis remain. Original demo bookings/clinical notes/messages were not modified, and no password changed.

### Team handoff and remaining work

Updated integration guide/map with the hook, component props, REST/STOMP payloads, composite cursor, confirmation semantics, mandatory lock order and clinical-draft preservation rules. Added a current-contract notice to `docs/websocket-security-contract.md`: its historical normal-JWT/passcode and session-scoped chat examples are superseded by the accepted ticket/appointment-scoped guide. Member 5 can keep using existing authorized session operations; new lifecycle mutations must acquire the shared lock before state reads. No reception business feature or clinical role permission was added.

Remaining: hosted HTTPS/wss deployment verification. No migration, durable outbox, exactly-once sending, attachment/video support, push or deployment is included. Optional home-page cosmetics remain outside Member 4 scope. There are no separately preserved unfinished chat files left to exclude from Block 8: all revised chat files belong to its accepted commit scope.

### Approved Block 8 commit split

Supun approved these four separate local commits on `Supun-Jayawardana` after reviewing their titles/descriptions:

| Order | Commit | Scope |
| --- | --- | --- |
| 1 | `3aeeb6f` — `feat(chat): add private consultation messaging and lifecycle locking` | Backend chat endpoints, encrypted persistence/history, private events, shared locks, owner-service integrations and tests |
| 2 | `f03a5ed` — `feat(chat): add reusable frontend chat state and components` | Shared contracts/store/hook, reusable UI/styles, exports and 16 chat tests |
| 3 | `84791d6` — `feat(ui): connect consultation chat and preserve clinical drafts` | Patient chat entries, doctor Notes/Chat views and external-close clinical write guards |
| 4 | This documentation commit — `docs(realtime): document Block 8 chat delivery and lifecycle contracts` | Tracker, integration guide/map and current-contract notice |

The backend commit contains the same complete backend source that passed all 163 tests; no application code was changed during commit preparation. The second staged snapshot was exported independently before the screen integrations and passed all 76 frontend tests and TypeScript checks. The third staged snapshot passed TypeScript with the patient/doctor integrations. Supun's successful final production build and the live checks above apply to the complete accepted implementation. The documentation commit records these checkpoints and changes documentation only. No push or main/test branch mutation is included.

## Block 9 Local/hosted configuration and verification preparation

Accepted by Supun on 4 December 2026: prepare configuration, Docker changes, CI checks and verification script, then update the tracker, with **no push or deployment until review**. Supun additionally required support for both local development and hosting, then reviewed and approved the four local commits below. Main/test branches and hosting settings were not changed.

### What changed and why

- `frontend/Dockerfile`: add builder-stage ARG/ENV for NEXT_PUBLIC_WS_URL before the production build and require a nonempty argument. Next.js embeds this public value in browser code at build time; setting it only on the running container is too late.
- `docker-compose.yml`: pass NEXT_PUBLIC_WS_URL into the frontend build, defaulting to `http://localhost:8080/ws`. Local browser requests use localhost while container REST defaults to `http://backend:8080`. Document overriding an existing root API_URL setting when using Compose. Hosted builds explicitly supply an HTTPS `/ws` URL. No services/volumes were started or changed.
- `frontend/.env.example`: retain local npm development values and add hosted/build-time/Docker explanations. No real environment file, credential or encryption key was changed. Existing production Secure/HttpOnly cookie behavior and exact-origin backend restrictions remain intact.
- `.github/workflows/ci.yml`: preserve existing triggers and add test/Supun-Jayawardana push/PR coverage; use npm ci with lockfile-based caching, run 76 frontend realtime tests and the standalone preflight tests, then build with a clearly labelled public HTTPS CI placeholder. Backend Maven test job remains. Workflow permissions are contents:read; no deployment step was added.
- `scripts/member4/verify-hosted-realtime.mjs` (new): Node 22, dependency-free public preflight. Check frontend HTTP 200, MediChannel health, SockJS discovery/exact CORS origin and optional native `/ws/websocket` upgrade including the accept hash. Use the supplied browser Origin and close the temporary socket without STOMP/authentication. Bound JSON size, timeout requests, reject redirects as successful results, reject credentials/query strings/fragments, require HTTPS by default, and allow HTTP only with an explicit flag for loopback addresses. Reject globally disabled TLS verification for HTTPS checks.
- The JSON report distinguishes publicPreflightPassed, secureUpgradeVerified and fullHostedVerificationPassed (always false). An HTTP local upgrade cannot count as secure hosted evidence. The script neither logs in nor requests tickets, subscribes, sends messages or modifies data; it accepts no credentials.
- `scripts/member4/verify-hosted-realtime.test.mjs` (new): local fixtures cover parsing/local-hosted separation, disabled TLS, safe URL inputs, malformed/oversized bodies, redirect handling, exact origin, fallback-vs-WebSocket distinction, valid/invalid/rejected upgrades and deadlines. No external host or real account is used.
- New [hosted-wss-verification.md](hosted-wss-verification.md): local npm/Compose/hosted environment matrix, build commands, public preflight usage/results, CI behavior and the separate pending hosted browser/security checklist. README, integration guide and map link/explain this preparation for other members.

### Verification

```text
Standalone verification-tool tests: 15 passed; 0 failed/skipped
Existing frontend npm run test:realtime: 76 passed; 0 failed/skipped
Actual local preview public preflight (3003/8083): all four checks passed,
  including a valid HTTP 101 WebSocket upgrade with the exact frontend Origin.
  secureUpgradeVerified=false; fullHostedVerificationPassed=false (correct for this local probe).
Docker image build / Compose runtime: not run; Docker CLI unavailable here.
GitHub Actions execution of edited workflow: pending; no changes pushed.
Hosted HTTPS/wss and authenticated browser verification: pending review/test deployment.
```

The application source and backend security/business behavior are unchanged by Block 9. The earlier Block 8 full build/backend tests are recorded above; they are not container/hosted/CI verification evidence for these configuration edits. Dockerfile, Compose and workflow edits were inspected locally, but no container execution or remote CI pass is claimed. Local npm HTTP connectivity was exercised against the already-running separate preview, not the user's normal VS Code processes. Local Compose runs production-mode frontend code with existing Secure cookies; browser login/container behavior still needs a Docker runtime check.

Remaining for review: staged deployment URLs/commit IDs, host build/runtime variables and single backend instance; then public HTTPS preflight and actual browser wss/101/STOMP/authentication/private delivery/reconnect/logout checks with synthetic test data. Record evidence without tickets, cookies, clinical bodies or raw unredacted HAR files. Hosted verification remains incomplete. No push, merge, deployment, credential rotation, database migration or hosted test-data mutation was performed in this block.

### Approved Block 9 commit split

Supun reviewed the titles/descriptions and approved these four separate local commits on `Supun-Jayawardana`, explicitly retaining the no-push/no-deployment boundary:

| Order | Commit | Scope |
| --- | --- | --- |
| 1 | `466d954` — `build(frontend): configure realtime endpoints for local and hosted builds` | Docker build argument, Compose localhost default and environment examples |
| 2 | `0a6ebf7` — `feat(tooling): add local and hosted realtime connectivity checks` | Standalone public preflight and 15 tests |
| 3 | `62426e6` — `ci: validate realtime features and verification tooling` | Branch coverage, locked install/cache, realtime/tool checks and build-only endpoint |
| 4 | This documentation commit — `docs(realtime): document Block 9 configuration and verification preparation` | Runbook, tracker, README and integration guide/map |

Each staged scope passed git diff --cached --check. The dependency-free tool's 15 tests passed again before commit 2. Commit 3 follows commit 2 so its referenced tool/test files already exist. The existing 76 frontend test pass and actual local preflight evidence remain recorded above; application source was not changed during commit preparation. Docker execution and remote CI/hosted verification are still pending, not claimed as passed by these commits. No push, main/test update or deployment is included.

## Blocks 1–4 commit checkpoint

On 4 December 2026, Supun requested that Blocks 1–4 be committed before starting Block 5 and supplied the commit description. A separate snapshot of the approved code passed all 51 focused tests. The commit contains the ticket endpoint and shared chat-authorization foundation only; other controller endpoints, chat delivery, notification generation and repository-query drafts remain outside it. Constructor dependencies in the committed controller/chat service and their tests are limited to the accepted functionality. The working tree preserves the fuller drafts for later review.

Commit: `b4ded88` — `feat(realtime): add Member 4 connection security foundation`. This is a local branch checkpoint; no push or deployment is included. Block 5 had not started at that checkpoint.

Block 5 checkpoint: `572295d` — `feat(realtime): add shared frontend connection provider`, using Supun's seven-bullet description. Block 6's approved four-commit delivery is recorded above.

## Block 10 Local walkthrough, UI comparison and team handoff review

Requested by Supun after Block 9: validate patient, doctor and manager flows, compare actual screens with the five approved design concepts, and prepare the leader handoff. Review conducted 4–5 December 2026 on source `77a6a86`, using the internal browser at localhost:3000 and backend 8080. **This block changes documentation/evidence only. No application fixes, commit, push, merge, deployment or message to the leader is included.**

### What was reviewed and why

- Added [local walkthrough](local-walkthrough-review.md), [UI proposal comparison](ui-proposal-comparison.md) and [leader handoff](leader-handoff.md), with ten demo-only browser screenshots and credential-free results under `evidence/local-review/`. Updated the folder index and original visual-board introduction to distinguish original proposals from current delivery.
- The first backend process was outdated and omitted session correlation fields. After restart, the required response fields were present and live checks resumed. The reviewed checkout is known; the application does not independently report its running process SHA.
- Browser booking, patient queue/chat, manager live row, targeted alerts, cross-tab read/logout and doctor draft preservation passed. Authorized API actors exercised session start/delay/cancellation and both queue Complete and clinical End & Lock while browser views observed updates. The report distinguishes API actions from browser clicks.
- Actual production connection/store classes reconnected against the live backend with a fresh ticket, recovered a missed message and retained a draft without sending it. This used native Node WebSocket transport; a forced browser-network outage remains untested.
- Created one isolated synthetic session and four bookings. Final independent reads confirmed two completed appointments, two cancelled appointments, a cancelled session and read test notifications. Audit rows/synthetic messages and one synthetic clinical diagnosis remain; unsaved clinical text was discarded on logout. Original seed records were not edited by these test actions.

### Verification

```text
Fresh full backend suite: 163 passed, zero failures/errors/skips.
Fresh frontend realtime suite: 76 passed.
Verification-tool suite: 15 passed.
Public preflight against normal localhost:3000/8080: four checks passed,
  valid 101 upgrade; secureUpgradeVerified=false; fullHostedVerificationPassed=false.
Prior full production build: Supun's successful Block 8 build; not repeated for docs only.
Docker execution, remote CI and hosted HTTPS/WSS: still pending.
```

### Findings and team impact

Core local realtime workflows passed, but the full approved visual presentation is **only partially implemented**. The dashboard lacks the proposed active-consultation shortcut/recent-alert list; manager summary/activity and final route placement need Member 5 agreement; typography, card hierarchy and state treatments differ. Embedded chat is an accepted Block 8 adaptation. The optional home redesign remains excluded.

Concrete findings require a separately explained/accepted correction block: login before hydration can submit credentials through native GET (High, Member 1); doctor pre-start rendering can show `#undefined` (Members 2/4); booking confirmation reads `appointmentStatus` rather than response `status` (Member 3); historical consultation alerts need clearer context (Member 4). The login reproduction used synthetic demo credentials only; unsafe URLs/authentication material are excluded from the evidence. Registration's similar form pattern was identified in source, not reproduced.

Cancellation preserves existing non-recycled appointment numbering: a filled session remains at zero available numbers after a cancellation. Leader/Member 3 must confirm this against RT-02 before changing owner business rules. Integration guide/map remain the reusable foundation for other members; no duplicate connection or unrelated clinical/reception workflow was introduced.

Prepared handoff records these limits and pending decisions. It has not been sent or accepted by the leader. Latest remote `test` integration was not checked in this review. Browser left signed out; private views clear in both tabs. Supun subsequently reviewed and approved including these review files in the separate documentation commit below.

## Accepted walkthrough corrections — 5 December 2026

Supun reviewed the exact proposed code blocks and accepted three corrections following Block 10. See [walkthrough-fixes.md](walkthrough-fixes.md) for the learning notes, file ownership and verification boundaries.

- AUTH-01: login page explicitly uses POST, waits for hydration before enabling credential controls, guards submit and explains JavaScript requirement. Login API rejects non-JSON requests with 415/no-store before backend authentication. Existing JSON login/cookie/redirect logic remains. Registration is a separate follow-up, not silently included.
- UI-01: DoctorCockpit treats missing/null serving values as the placeholder. DoctorSessionDto explicitly serializes null nowServing while preserving other global NON_NULL behavior.
- UI-02: PublicDoctorSearch BookingResponse uses appointmentId/status and displays status, matching the backend response. Booking business rules remain unchanged.
- Added three executable login regression checks and two DTO serialization checks. Full backend suite: **165 passed**, zero failures/errors/skips. Frontend login checks: **3 passed**; existing realtime checks: **76 passed**. The new npm script is test:walkthrough-fixes.
- Local HTTP check: native form POST returns 415; initial HTML uses POST/disabled controls. After preserving the mixed generated cache outside the repository and Supun restarting frontend again, the internal browser completed all three screen checks: invalid login stays at /login with generic error; valid login loads the authenticated dashboard; a new synthetic booking shows Status: BOOKED; the matching OPEN doctor session shows an em dash, not #undefined. Screenshots/results are linked in the correction notes. Login with JavaScript disabled/throttled was covered at the initial-HTML/route-test boundary, not by a browser throttling feature.
- Build compiled, passed lint/type checks and generated all 18 pages, then failed Windows standalone packaging with EPERM. Full production build is not recorded as passed for this correction block. Supun subsequently restarted the backend and the DTO response was verified live as recorded below. Hosting/Docker/remote CI are still pending.

Browser follow-up: before restart, the running backend omitted null nowServing, so the browser placeholder check proved compatibility with the older response. The isolated test session (015c3f6b-e5d4-45da-8fc3-9a4fb0da34e1) and browser booking (bd8966a5-fcf1-45d1-b968-914c8bc02186) were cancelled after checks; audit rows remain. No original seed booking/clinical note was changed by the checks. Browser left signed out at /login. Source was not changed during this browser follow-up, so the recorded 165 backend / 3 login / 76 realtime test results remain applicable; no redundant test run or new production build is claimed.

Backend restart follow-up, 5 December 2026 at 10:41 Asia/Colombo: Supun restarted the existing backend command in VS Code and reported startup on port 8080. A fresh demo-doctor login and read of /api/doctor/sessions?date=2026-12-05 through the localhost:3000 proxy returned HTTP 200. An OPEN session (d646486e-f868-4d6d-8081-ce223b2d6f98) had an own nowServing property whose value was null. Both property presence and null equality were asserted, closing the pending live serialization check. Credential-free [response evidence](evidence/walkthrough-fixes/explicit-null-verification.json) is saved separately from the pre-restart browser result. This check did not mutate sessions, appointments or clinical data. It verifies the response behavior, not an independently exposed build SHA. Full production packaging and hosting checks remain pending. No commit, push, merge or deployment was performed.

Files: login page and Next login route; DoctorCockpit; DoctorSessionDto; PublicDoctorSearch; frontend/tests/login.test.cjs; backend DoctorSessionSerializationTest; frontend/package.json test command; this tracker, folder index and correction notes. No backend authentication rule, database migration, global theme or unrelated member workflow changed. Supun reviewed the four titles/descriptions and approved separate local commits; no push, merge or deployment.

### Approved correction and review commit split

| Order | Commit | Scope |
| --- | --- | --- |
| 1 | `88cc1eb` — `fix(auth): prevent native GET login submissions` | Login page, Next login route, three regression tests and npm test command |
| 2 | `db08ad3` — `fix(doctor): handle empty serving numbers consistently` | Doctor placeholder, explicit-null DTO and two serialization tests |
| 3 | `6e209ef` — `fix(booking): align confirmation with appointment response` | BookingResponse field names and status display |
| 4 | This documentation commit — `docs(member4): record walkthrough findings and verified fixes` | Earlier local review/handoff package, visual comparison, tracker, correction notes and demo-only evidence |

Each staged scope passed git diff --cached --check and its file list was inspected before commit. Source was unchanged during commit preparation; the recorded 165 backend, 3 login and 76 realtime test passes and browser/post-restart checks apply to the final code. Documentation links and evidence references were checked. Existing review documents were updated to reflect local commits while retaining historical observations. The documentation commit refers to itself by title to avoid a self-referential hash. These are local checkpoints on Supun-Jayawardana; test/main and hosting were not changed. Full production packaging remains blocked by the recorded Windows EPERM; no successful Docker, remote CI or hosted WSS check is claimed.

## UI Block 1 — dashboard consultation shortcut and recent alerts

Accepted by Supun on 5 December 2026, initially with explicit instruction not to commit. After reviewing the three titles/descriptions, Supun approved the separate local commits below, retaining the no-push/no-deployment boundary. Implemented over local checkpoint 2dae5f0. Test-pack authoring is paused while the accepted UI sequence is completed.

Added reusable ActiveConsultations and RecentAlerts, safe dashboard selection/link/date helpers, scoped responsive dashboard CSS and nine focused tests. PatientHome reuses owned appointment reads and shared notification state; MyAppointmentsPage validates a chat query against owned active ONLINE records and passes optional autoOpen to the existing chat entry. Both patient snapshots are bound to user/identityVersion so previous-account data is not rendered. Existing totals, booking/cancellation, clinical controls, provider count and backend access rules remain intact. Detailed files, learning notes and evidence: [UI Block 1 implementation](ui-block1-implementation.md).

Verification: **9 dashboard tests + 3 login tests + 76 realtime tests passed**; TypeScript no-emit check passed. Actual internal-browser checks verified waiting/active/closed states, live shortcut/alert insertion after an authorized doctor API call, exact chat auto-open and refresh/manual close, rejection of foreign/malformed/completed query targets, drawer read synchronization (4→3), live completion removal, logout cleanup and Kamal account isolation. At 1100px statistics use four columns; at 390px they use two columns and stacked panels. New main-content elements fit the narrow viewport; existing shared header caused 478px document width at 390px and is recorded as an open follow-up, not a full mobile-page pass.

Reconnect uses the unchanged shared hook/provider and passed deterministic shared tests; a forced browser-network outage was not performed in this UI block. No new full production build was run against the active development folder; prior Windows standalone-packaging EPERM and hosted/Docker/remote CI checks remain open. Backend source was unchanged, so the earlier 165-test backend result was not repeated or claimed as a fresh run.

Synthetic session 959175c5-5cce-4802-95a6-93461fa8c1d5 and two bookings were used: Amaya completed via queue Complete, Kamal/session cancelled, test alerts marked read. Audit rows remain; original seed clinical data/bookings were not edited by these checks. Browser left signed out and temporary viewport reset. UI Block 1 code/evidence are included in the approved local checkpoints below; no push, merge or deployment. Next blocks: appointment cards/historical alerts, chat styling, manager summary/layout; optional home remains excluded.

### Approved UI Block 1 commit split

| Order | Commit | Scope |
| --- | --- | --- |
| 1 | `c855720` — `feat(ui): add reusable patient dashboard consultation and alert panels` | Active selection/link/date helpers, reusable panels/styles/exports, nine tests and npm test command |
| 2 | `c0c4dab` — `feat(patient): connect dashboard shortcuts to owned consultation chat` | Patient dashboard/appointment page integration, identity-bound snapshots and optional chat auto-open |
| 3 | This documentation commit — `docs(member4): record UI Block 1 delivery and verification` | Tracker, learning notes, integration guide/map, proposal comparison, folder index and demo-only screenshot/cleanup evidence |

Each staged file list was inspected and passed git diff --cached --check before commit. Documentation links and evidence references were checked. Application code was unchanged during commit preparation: the recorded 9 dashboard + 3 login + 76 realtime tests, TypeScript pass and live browser checks remain the validation evidence; no new test/build execution is claimed here. The documentation commit refers to itself by title to avoid a self-referential hash. All checkpoints are local on Supun-Jayawardana; test/main and hosting were not changed. Production packaging, forced browser-network interruption, shared-header mobile overflow and hosted/Docker/remote CI limitations remain as recorded above.

## Remaining five-screen UI alignment — 5 December 2026

Supun requested "do all 5" after reviewing the remaining UI gaps, then asked to continue the ongoing work. Implemented over fed43fb; Supun subsequently reviewed and approved the five local commits below. No push/deployment. Scope: dashboard/search, appointment cards/historical alerts, scoped doctor theme/local Chat new-message badge, manager summaries/observed activity, chat/notification consistency and shared-header mobile wrapping. Optional home redesign and Member 5's reception business implementation remain excluded. Full changed-file/behavior notes: [five-screen alignment](five-screen-ui-alignment.md).

Current checkpoint: 10 new presentation/hook tests + 9 dashboard + 3 login + 76 realtime checks passed (98 total); TypeScript passed. Browser verified manager summary/observed delay, new browser booking, active chat, browser reply, drawer and full-width composer. Manager/search/patient-chat pages fit the 390px test viewport, correcting the earlier shared-header overflow. Source text encoding found during doctor review was corrected.

After Supun's backend restart, final live checks passed: doctor local badge 1→0, saved patient/doctor messages, unsaved diagnosis retained through tab switches and a delay refresh, actual browser Queue Complete, separate clinical End & Lock API, patient closed-chat lock/history and dated historical notice. All five page groups fit the 390px test viewport (375px document width); doctor queue uses its horizontal table scroller. The shared header overflow is corrected in this checked layout. TypeScript and the 10 new presentation tests passed again after final source changes; total recorded frontend checks remain 98.

Synthetic session 6d30bc71-4bf8-4d7b-be23-88ded0e4ca6b is CANCELLED; both test bookings independently confirmed COMPLETED; test notifications marked read. New synthetic messages/consultations and one synthetic diagnosis remain; unsaved notes discarded on logout. Original seed appointments/clinical data/unread flags were not edited by these actions. Screenshots and credential-free cleanup result are linked in the implementation note. Browser left signed out, viewport reset. No backend/schema/authentication permission changes were made. Full production packaging, hosted WSS, Docker and remote CI checks remain pending. Current UI source/docs are included in the approved local commits; no push, merge or deployment.

Coverage boundary: all five approved concept areas are aligned to the existing app with documented adaptations, not a pixel-perfect standalone redesign. Chat stays embedded, its doctor count is view-local, manager activity is observed snapshot history for the mounted view (not durable audit/reporting), and existing Member 5 routes/business actions are retained. Leader visual acceptance and Member 5's eventual integration remain separate decisions.

Final source checkpoint: combined frontend execution after corrections passed all **98 tests with zero failures/skips**, and TypeScript no-emit passed. Documentation validation checked 164 relative file/anchor references with no missing targets; git diff --check passed. No production build was run against the active dev directory at the verification checkpoint; the later approved commit split is recorded below.

## Demo-account test scenarios and execution pack

After completing the prioritized UI work, fulfilled Supun's earlier request for test scenarios/cases using the demo accounts. Added [test-pack/README.md](test-pack/README.md), [63 detailed cases](test-pack/test-cases.md) and [execution record](test-pack/execution-record.md). Coverage: all connection/session/appointment states, five private notification kinds, remaining-number policy, chat limits/history/typing/pending/uncertain/closed states, both completion paths, unsaved clinical notes, local badge, private permissions/tickets/outbound checks, reconnect/logout, all five UI areas, responsive behavior and local/hosted transport boundaries.

The plan includes existing local demo logins, separate-browser-profile instructions, fresh synthetic fixtures, quick presentation order and cleanup. Admin credentials remain configuration-owned; account-lock/password tests use disposable fixtures. Advanced security/concurrency/history tests are identified as automated/integration cases instead of implying missing UI actions exist. Every new execution result starts Not run; previous 98 frontend/165-backend checkpoint and browser evidence are linked only as reference, not prefilled manual passes. Pack/docs are included in the approved documentation commit. No additional test-account/database mutation was performed merely to author these cases; no push/deployment.

## Approved five-screen commit checkpoint

Supun reviewed the five titles/descriptions and approved them before committing, retaining no-push/no-deployment. Staged file lists were inspected and each passed git diff --cached --check.

| Order | Commit | Scope |
| --- | --- | --- |
| 1 | `499736a` — `feat(realtime-ui): add shared presentation and state components` | Shared UI/helpers/hooks/styles/exports and presentation tests |
| 2 | `629090c` — `feat(patient): align dashboard search and appointment cards` | Patient dashboard, appointments and public search |
| 3 | `a29cc74` — `feat(portals): align doctor workspace and manager overview` | Existing staff page integrations |
| 4 | `33ad440` — `fix(ui): prevent shared navigation overflow on mobile` | Shared header and responsive navigation styles |
| 5 | This documentation commit — `docs(member4): record UI alignment and demo-account test plan` | Tracker/handoff/comparison/integration notes, five-screen evidence and 63-case plan |

No source changes were introduced during commit preparation; the 98 frontend/TypeScript and live-browser evidence above applies. The documentation commit identifies itself by title. Supun additionally supplied the complete written brief and requested a whole-system criteria comparison followed by case execution/reporting against this committed baseline. Those new results will be recorded separately after this checkpoint, without passing unexecuted cases by inference. No main/test update, push or deployment.

## Accepted patients-before-me follow-up — 5 December 2026

Supun accepted the explained private-response count, physical check-in rules, out-of-order handling and stale-data behaviour, with **no commit**. Implemented and verified; [file/block learning note](patients-before-me-implementation.md), [actual verification report](test-pack/runs/2026-12-05-patients-before-me/report.md).

Changed AppointmentRepository (one scalar queue batch), PatientAppointmentResponse (sessionStatus/delayMinutes/nullable count), AppointmentService (read-only repeatable-read calculation), portal types, liveSession presentation helper, patient page/LiveQueueIndicator optional private snapshot+refresh props, scoped CSS,13 new backend tests,12 new frontend tests and existing npm realtime test command. Purpose: count real eligible entries rather than number gaps, keep serving/status/count consistent, preserve private ownership and make Member5 arrival changes integrate through existing after-commit events. No schema, new endpoint, public payload, provider or owner write-rule change.

Verified **178 backend and110 combined frontend tests passed**, TypeScript no-emit passed; CI realtime command now includes new tests and passed88. Actual PostgreSQL API run passed18 assertions, including higher-number consultation ahead of a lower waiting patient, cancellation/no-show/completion exclusion, true0/null, private no-store, role restrictions, unchanged public shape and existing physical queue count matching doctor's queue. Unit/representation fixtures cover unchecked physical BOOKED vs ARRIVED and selective REST failure; no reception workflow was invented or seeded state mutated.

Browser observed count3→1→0, no count before start/after completion, checked-in physical count, logout clearing private rows and390px layout. Actual preview backend stopped/restarted while mounted: Last known count3 during disconnect, recovered current1 without reload. Separate preview3004/8081 protected active dev cache; both preview processes stopped afterward, original3000/8080 healthy. Normal8080 needs restarting in its existing terminal to load the new DTO/service. Full production packaging and hosted WSS remain open.

Fresh synthetic session14a03778-947e-4c4d-a1c6-061851cf810e COMPLETED; #1 no-show, #2 cancelled, #3/#4 completed, generated alerts read/history retained. Browser signed out, preview tab closed, viewport reset. Integration guide/map and criteria follow-up note updated. Existing audit artifacts preserved; all feature/documentation changes remain uncommitted; no push/deploy.

## Future entry format

For each accepted block record: acceptance date, intended behavior, files/blocks changed, reason, affected screens and other-member integration, verification command/results, and remaining limitations. Mark a feature complete only when its required tests and walkthrough checks pass.

## Whole-system criteria audit and actual test execution — 5 December 2026

Supun approved the previously proposed five commits and requested comparison with the newly supplied complete hospital brief, followed by actual test execution. The five local checkpoints are `499736a`, `629090c`, `a29cc74`, `33ad440`, `2b45ae2`; no push, merge or deployment. Baseline was clean at `2b45ae2` before this audit.

Created [whole-system criteria review](whole-system-criteria-review.md), [actual run report](test-pack/runs/2026-12-05-2b45ae2/report.md), [63-case result record](test-pack/runs/2026-12-05-2b45ae2/case-results.md), machine-readable results and values-free evidence. Purpose: distinguish implemented Member4 functionality from incomplete team requirements, and passing tests from partial/manual/hosting work. These documents are uncommitted pending review; no application implementation was changed by this audit.

Fresh results: **165 backend + 98 frontend + 15 verification-tool tests passed**, zero failures/skips in those suites. Fresh local API/STOMP runner recorded **37 passing assertions** and reproduced **BR07 within-three-hour cancellation failure (HTTP200)**. Production shared-client reconnect against the live backend recovered a missed message with a new ticket, retained an unsent draft and did not publish it. This used native Node WebSocket, not a forced browser outage. Read-only PostgreSQL inspection verified three new chat messages are AES-GCM ciphertext/decrypt correctly, all13 required tables and33 indexes. Isolated frontend build compiled/type-checked/generated18pages, but Windows EPERM blocked standalone packaging; full production build is not passed. Active frontend cache was preserved.

Browser checks covered patient login/error, dashboard/shortcut, literal-text chat, booking confirmation and2→1 availability, doctor notes/chat and unsaved draft preservation through queue completion, manager date/empty totals,390px layouts, historical notices, cross-tab logout/read synchronization and account switch. Full record: **26 Pass,30 Partial,6 Blocked,1 Not run**. This is not63 manual passes. Browser fault controls/physical reception/leader/hosting/build dependencies are explicit; backend stop/restart WS03 was not repeated and earlier evidence was not imported as a new pass.

Whole-system findings: committed `.env.example` contains usable-format keys/non-placeholder passwords (values omitted); BR07 lacks unpaid/cutoff checks; manager catalog is at admin-only route; reception/payment/walk-in, admin workflows, patient post-visit/profile/feedback, notice moderation and required backend analytics are missing/incomplete. Member4 also needs an authoritative **patients-before-me count**, which current queue UI lacks. Registration native-form guard and AuthService stack-trace logging require owner review. Assign fixes with the leader; existing monitor/provider does not substitute for missing owner workflows. No keys rotated or other-member code silently altered.

Five fresh synthetic sessions are terminal, generated test alerts marked read, original seed records unchanged, history/audit retained. Browser signed out, extra test tabs closed, viewport restored; local services left running. Final TLS/WSS/deployment, Linux/Docker/remote CI, remaining partial/browser cases and leader acceptance remain open. Review the report before approving follow-up implementation. The subsequent approved final commit checkpoint below supersedes the earlier uncommitted status.

## Approved final local commit checkpoint — 5 December 2026

Supun requested “now commit and finalise”, including marking outstanding work by member according to the supplied brief. This authorizes the ordered local commits below and supersedes the earlier instruction to leave the accepted count and audit artifacts uncommitted. No push, merge, deployment or external message is authorized/performed.

| Order | Commit | Scope |
| --- | --- | --- |
| 1 | `4e804d1` — `feat(queue): calculate owned patients-before-me counts` | Scalar batch query, owned response, repeatable-read calculation and13 backend tests |
| 2 | `cea145e` — `feat(realtime-ui): display private queue position and stale states` | Private snapshot/count UI, stale labels, legacy compatibility,12 tests and existing CI test entry |
| 3 | `59adc1e` — `docs(verification): record criteria audit and executed test evidence` | Whole-system audit, original63-case results, count follow-up and normal-port restart evidence; includes8 intentionally tracked values-free verification logs |
| 4 | This commit — `docs(member4): finalise team ownership and acceptance handoff` | Final member ownership/status map, leader handoff, index, reusable integration guide/map and tracker |

Staged file scopes were inspected and passed git diff --cached --check. Document targets and test/evidence counts were checked; changed text and included verification logs were scanned for copies of known committed secret values without exporting those values. Application code did not change during final commit preparation: latest178 backend/110 frontend tests, TypeScript,18 live API assertions,88-test CI realtime command and observed browser checks remain applicable. No additional production build or hosted acceptance pass is claimed.

After Supun restarted the normal8080 backend, the owned response returned new fields and no-store; the internal browser on3000 showed Saman's PHYSICAL ARRIVED example Now Serving3 / own4 / patients-before1 with live updates connected. This resolves the earlier runtime restart instruction. The two preview processes were already stopped; ordinary3000/8080 remained running. No reseeding or key change.

**Current Member4 status: accepted local implementation delivered; full CriteriaF/production sign-off pending.** Hosted WSS, remaining formal browser/visual cases, leader acceptance and cross-member integration remain open. The original63-case baseline remains26Pass/30Partial/6Blocked/1Not run; later count/restart evidence is separate and does not fabricate baseline passes. Other members' missing features are mapped in [final team brief status](team-brief-completion-status.md); reconcile unmerged branches before assigning work. Member5 owns reception/admin/analytics, Member3 patient rules/post-visit/forms, Member2 catalog/session/clinical, Member1 security/hosting. Source/documentation are committed locally by this checkpoint; no remote delivery implied.

## Browser acceptance follow-up — 5–6 December2026

Supun requested remaining Member4 browser acceptance tests and an honest Pass/Blocked tracker update. Executed against `2404527` on3000/8080 using independent IAB patient, Edge doctor and InPrivate manager profiles; final report saved6 December. [Report](test-pack/runs/2026-12-05-browser-acceptance/report.md), [63-case cumulative record](test-pack/runs/2026-12-05-browser-acceptance/case-results.md). **39 Pass / 15 Partial / 3 Fail / 6 Blocked** combines disclosed retained baseline evidence and new follow-up observations; original26/30/6/1 run is unchanged. This is not63 fresh manual passes.

Actual browser checks added send/reply/typing/badge, both completion buttons, unsaved clinical notes through tabs/delay/completion, no-show/cancelled history, fixed-number browser cancellation, account-switch confirmation clearing, no-JavaScript login guard, keyboard drawer, negative chat links and390/1100 role layouts. Real normal-backend stop/restart: patient recovered with mounted draft/no resend, but doctor/manager identity cleared and needed manual reload. One actual application browser websocket101 captured. Empty native AX exports are disclosed/omitted, not cited as proof. No new full automated suite/build claimed.

**Local acceptance requires follow-up:** BA01/WS03 automatic staff recovery failure (Member4, auth coordination1); BA02/UI05 enabled inactive Chat white-on-pale text plus terminal doctor serving/KPI presentation (Member4 scoped UI, Member2 DTO semantics); BA03/N05 session cancellation overwrites NO_SHOW and sends a new cancellation alert (Member2 owner mutation + Member4 recipient integration). Root cause of BA01 unproven. These findings supersede earlier “no identified local feature gap”/unconditional local completion wording. Explain proposed code/files before implementing fixes.

Still blocked: isolated actual patient transport outage; selective browser GET fault with socket alive; missing reception check-in; leader acceptance; actual hosted WSS; production packaging/Linux/Docker/remote CI. Remaining partial browser/race cases are enumerated in the report. Reusable APIs/contracts remain delivered; full CriteriaF acceptance is **pending correction/retest and hosting**.

Cleanup: all3 new sessions terminal via normal APIs, saved clinical/chat/audit history retained, only their alerts read, no original seed appointment/session edits, password/key/schema/source changes. Browser scripting/network/request-blocking restored, viewport reset, IAB signed out/fields cleared, only test Edge tab/InPrivate closed; other user tabs preserved. Documentation/evidence only, **uncommitted**. No push, merge, deployment or external leader message by this test run.

## Accepted acceptance corrections and local commits — 6 December2026

Supun accepted all three explained fixes and requested commits. Implemented [file/block learning note](acceptance-fixes.md) and [fresh verification report](test-pack/runs/2026-12-06-acceptance-fixes/report.md). Prior failing report remains unchanged; new cumulative record is **42Pass/15Partial/0Fail/6Blocked**, with retained evidence disclosed. All three identified failures passed focused retests.

| Order | Commit / title | Scope |
| --- | --- | --- |
| 1 | `99cefbb` — fix(realtime): recover broker failures without clearing login | Generic STOMP recovery, session/ticket checks, bounded rejection/manual Retry, identity-scoped expiry and lifecycle regression tests |
| 2 | `c52a7a7` — fix(doctor-ui): correct tab contrast and terminal queue indicators | Scoped readable tabs/focus, current serving display, active KPI, compatible existing DTO and presentation tests |
| 3 | `4de901b` — fix(sessions): preserve terminal visits during cancellation | Member2 owner cancellation allowlist, affected recipients, no-show/history regression tests |
| 4 | This documentation checkpoint — docs(member4): record accepted fixes and verified recovery | Original acceptance evidence, new follow-up, learning note, current team/leader status and tracker |

**Verification:**181 backend tests/119 frontend tests passed,0failures/errors/skips; TypeScript no-emit passed. New generic-broker test failed before implementation and passed afterward. Mockito was preloaded as test-command agent to avoid stalled dynamic attachment, without POM/production change. Fresh PostgreSQL/API/STOMP cancellation preserved completed/no-show, notified only active bookings and retained/locked histories. Real normal8080 backend stop/restart with independent patient/doctor/manager browsers: all identities retained, sends paused, all recovered without reload; patient draft kept and exactly1saved message/no resend. Doctor inactive colours/focus and terminal0/dash verified; mobile390fit. Earlier failure's exact trigger remains unproven, so no blanket outage claim.

Only new session `f7231c20-c33e-42dc-b6f2-24a3e62935db`/date2026-12-10 used and made terminal; only its alerts read; original seed business states/passwords/keys/schema unaffected. History/audit retained. Test browsers signed out, temporary tab/profile closed, viewport reset; normal frontend/backend left running in VS Code. Development cache repair backed up `.next` after stopping servers; no second dev process retained. Historical earlier failures are not rewritten.

**Current status:** accepted local fixes delivered and verified;15partial/6blocked formal cases, leader acceptance and hosted HTTPS/WSS/production checks remain. Reusable provider/hooks/event/DTO contracts preserved for Members2/3/5; NotificationService/DoctorWorkspaceService implementation unchanged. All work committed locally at this checkpoint; no push/merge/deployment or external leader message.

## Latest main integration repair — 12 December 2026

Supun requested fixes for the latest-main review and checks for additional issues. Baseline was the clean local `main` checkout at `58cd77e`. The [integration fix record](main-integration-fixes-2026-12-12.md) maps every affected file, explains the lock/read/save/after-commit sequence, and records test coverage and limits.

Fixed the backend JWT mock compilation blocker, reception lifecycle locking and live refresh publication, closed-session arrivals, frontend test loaders/aliases/VM comparisons and Docker's optional public directory. CI now runs all frontend test files. Further verification found and fixed an outdated login fixture missing its required portal field and stale UI text assertions. Production frontend UI and existing realtime destinations/hooks remain unchanged.

Fresh results: **212 backend, 131 frontend and 15 verification-tool tests passed**, with zero failures/skips; frontend TypeScript, production build and backend executable-JAR packaging passed. Integration tests prove reception publication after commit and suppression on rollback using the existing Spring/in-memory fixture; a PostgreSQL race and hosted multi-role retest are not claimed. Supun subsequently authorized the local commit containing these fixes and records. No push/deploy, database reset, seed run, credential change or modification of the separately hosted demo was performed.
