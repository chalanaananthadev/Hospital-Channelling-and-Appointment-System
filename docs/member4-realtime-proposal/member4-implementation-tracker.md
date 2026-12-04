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
| 5 Frontend connection provider and session lifecycle | 4 December 2026 | Implemented; 35 frontend tests, TypeScript, live STOMP checks and full production build passed; approved for local commit | Share one connection per browser tab and handle ticket refresh, reconnect, account changes and logout cleanup |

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

## Remaining draft files and future review

Some initial backend drafts were added before the learning/acceptance workflow was clarified. They are uncommitted and are not counted as completed or accepted features. They remain subject to explanation, revision and acceptance in later blocks:

- `RealtimeModels.java`: safe transport response/request shapes.
- `RealtimeController.java`: notification, snapshot, monitor and history HTTP endpoints; only the ticket method is accepted and tested under Block 3.
- `ChatMessagingController.java`: STOMP chat and typing entry points.
- `ChatService.java`: lifecycle, encrypted persistence, history, typing and private message delivery. Shared ownership checks are accepted under Block 4.
- `RealtimeService.java`: safe session snapshots, operational monitor and notification access.
- `RealtimeEventListener.java`: delivery after business transactions commit.
- `ChatMessageRepository.java` and `AppNotificationRepository.java`: history and user-owned notification queries.

Live-screen integration, accepted UI, complete end-to-end security checks and hosted `wss://` verification remain incomplete. No database migration, application-data change, push or deployment was performed for Blocks 1–5. The local Blocks 1–4 commit checkpoint is recorded below.

## Blocks 1–4 commit checkpoint

On 4 December 2026, Supun requested that Blocks 1–4 be committed before starting Block 5 and supplied the commit description. A separate snapshot of the approved code passed all 51 focused tests. The commit contains the ticket endpoint and shared chat-authorization foundation only; other controller endpoints, chat delivery, notification generation and repository-query drafts remain outside it. Constructor dependencies in the committed controller/chat service and their tests are limited to the accepted functionality. The working tree preserves the fuller drafts for later review.

Commit: `b4ded88` — `feat(realtime): add Member 4 connection security foundation`. This is a local branch checkpoint; no push or deployment is included. Block 5 had not started at that checkpoint.

## Future entry format

For each accepted block record: acceptance date, intended behavior, files/blocks changed, reason, affected screens and other-member integration, verification command/results, and remaining limitations. Mark a feature complete only when its required tests and walkthrough checks pass.
