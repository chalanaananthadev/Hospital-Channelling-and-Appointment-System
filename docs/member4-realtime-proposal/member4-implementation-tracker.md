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

ChatService, ChatMessagingController, ChatMessageRepository, chat constructor-test changes, and the chat records/validation imports in RealtimeModels remain uncommitted. Their working-file contents were preserved while staging only the notification portion of the mixed model file. No push, deployment, main/test branch update or commit of chat drafts is included.

## Remaining draft files and future review

Some initial backend drafts were added before the learning/acceptance workflow was clarified. They are uncommitted and are not counted as completed or accepted features. They remain subject to explanation, revision and acceptance in later blocks:

- `RealtimeModels.java`: chat shapes remain drafts; public session/monitor records are accepted under Block 6 and notification records under Block 7.
- Earlier notification drafts were superseded by accepted Block 7 services/controllers. Chat history controller branches preserved outside the active code remain for later review. Ticket, snapshot and monitor endpoints are accepted.
- `ChatMessagingController.java`: STOMP chat and typing entry points.
- `ChatService.java`: lifecycle, encrypted persistence, history, typing and private message delivery. Shared ownership checks are accepted under Block 4.
- Chat state event handlers remain later work. Notification creation/private delivery are accepted under Block 7; safe snapshot/monitor reads and queue/slot broadcasts under Block 6.
- `ChatMessageRepository.java`: chat history queries remain drafts. User-owned notification repository queries are accepted under Block 7.

Queue/slot integration is implemented under Block 6; notifications and header synchronization under Block 7. Notification-service/controller/event branches described above as earlier drafts are superseded by the accepted Block 7 implementation. Chat UI/lifecycle and hosted `wss://` verification remain incomplete. No database migration, push or deployment was performed for Blocks 1–7; synthetic test-data changes are recorded above. The local commit checkpoints are recorded below.

## Blocks 1–4 commit checkpoint

On 4 December 2026, Supun requested that Blocks 1–4 be committed before starting Block 5 and supplied the commit description. A separate snapshot of the approved code passed all 51 focused tests. The commit contains the ticket endpoint and shared chat-authorization foundation only; other controller endpoints, chat delivery, notification generation and repository-query drafts remain outside it. Constructor dependencies in the committed controller/chat service and their tests are limited to the accepted functionality. The working tree preserves the fuller drafts for later review.

Commit: `b4ded88` — `feat(realtime): add Member 4 connection security foundation`. This is a local branch checkpoint; no push or deployment is included. Block 5 had not started at that checkpoint.

Block 5 checkpoint: `572295d` — `feat(realtime): add shared frontend connection provider`, using Supun's seven-bullet description. Block 6's approved four-commit delivery is recorded above.

## Future entry format

For each accepted block record: acceptance date, intended behavior, files/blocks changed, reason, affected screens and other-member integration, verification command/results, and remaining limitations. Mark a feature complete only when its required tests and walkthrough checks pass.
