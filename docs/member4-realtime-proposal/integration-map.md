# Member 4 integration map

Patients-before-me follow-up: AppointmentRepository adds a scalar batch projection; AppointmentService computes a repeatable-read owned count; PatientAppointmentResponse/portal types append private queue fields; the existing appointment page passes optional private snapshot/refresh props to LiveQueueIndicator. See [file/block explanation](patients-before-me-implementation.md). Preserve the PHYSICAL ARRIVED rule, out-of-order current consultation handling and last-known/error labels; do not expose projection rows publicly.

Subsequent [five-screen alignment](five-screen-ui-alignment.md) adds scoped proposal-ui.module.css, StatusPill/UiIcon, uiPresentation projections and optional useChatUnread. PublicDoctorSearch keeps its original requests/actions while clearing identity-bound booking results; AppointmentAlerts adds historical context; OperationalQueueMonitor adds derived totals/observed changes; DoctorCockpit retains its mounted clinical editor. Shared header wrapping is the only global style addition. Preserve the documented owner boundaries and existing route/selection APIs.

UI Block 1 adds ActiveConsultations/RecentAlerts, lib/patientDashboard.ts and patient-dashboard.module.css. PatientHome composes these from its existing owned REST snapshot/shared notification provider; MyAppointmentsPage validates an optional chat query against its owned active ONLINE records and passes autoOpen to ConsultationChatEntry. Both patient snapshots bind rows to userId/identityVersion. Default chat entry behavior and owner booking/clinical actions remain. See [UI Block 1 implementation](ui-block1-implementation.md) before editing those blocks.

Use this map when another member edits an existing screen or service. Source markers beginning `Member 4 integration` identify the main insertion points. The shared internals live under `frontend/src/components/realtime`, `frontend/src/lib/realtimeClient.ts`, `frontend/src/lib/liveSession.ts` and `backend/src/main/java/com/medichannel/realtime`. Prefer the stable APIs in the [integration guide](integration-guide.md).

| Existing file | Original responsibility | Member 4 insertion | Preserve when editing |
| --- | --- | --- | --- |
| `frontend/src/app/layout.tsx` | Shared page/header shell | Single `RealtimeProvider`, nested `NotificationProvider`, global drawer/toast | Keep one instance above consumers; keep layout server-rendered |
| `frontend/src/components/LogoutButton.tsx` | Cookie logout/navigation | Disconnect and credential-free cross-tab signal (Block 5) | Stop private delivery before logout; retain the existing endpoint |
| `frontend/src/app/(public)/change-password/page.tsx` | Password form | Refresh eligibility after HTTP 204 (Block 5) | Only refresh after success; do not expose credentials |
| `frontend/src/app/api/proxy/[...path]/route.ts` | REST forwarding/auth cookies | `proxyCacheControl` for live reads | Do not restore public catalog caching to mutable availability |
| `backend/src/main/java/com/medichannel/dto/appointment/PatientAppointmentResponse.java` | Member 3 booking response | Additive `sessionId` field | Needed to correlate one appointment with its session topic |
| `backend/src/main/java/com/medichannel/service/AppointmentService.java` | Member 3 booking/cancellation | Populate response `sessionId` | Keep locks, numbering, capacity, cancellation and existing event publication |
| `frontend/src/types/portal.ts` | Shared REST shapes | `PatientAppointment.sessionId` | Match the backend DTO; do not confuse appointment/session IDs |
| `frontend/src/app/patient/appointments/page.tsx` | Member 3 cards/cancellation | Session refresh hook, connection badge, `LiveQueueIndicator`, appointment alerts and stable card anchors | Keep booking details/cancellation rules and notification deep links; terminal visits must not show active queues |
| `frontend/src/app/patient/page.tsx` | Member 3 dashboard | Shared appointment type, background summary refresh and `NotificationSummary` | Keep existing statistics/links; use correct response field names |
| `frontend/src/components/SiteHeader.tsx` | Shared account/navigation | Notification bell; abortable profile reload on realtime identity changes | Match fetched profile to current user; clear stale roles/names on logout/account switch |
| `backend/src/main/java/com/medichannel/service/ChannelSessionService.java` | Member 2 session delay/cancellation | Correct affected user-account IDs; unchanged delay publishes UPDATED | Preserve existing validations/time calculations; do not restore patient-record IDs |
| `frontend/src/components/PublicDoctorSearch.tsx` | Member 3 search/booking | Refresh submitted filters and live capacity/status | Preserve unsent reason text, prices, filters and booking results; avoid stale request overwrites |
| `frontend/src/components/doctor/DoctorCockpit.tsx` | Member 2 queues/clinical workspace | Background session/queue reads and connection status | Preserve selected patient; do not unmount or overwrite the consultation editor on refresh |
| `frontend/src/components/doctor/ConsultationPad.tsx` | Member 2 clinical draft/editor | Closed-appointment write guards without replacing unsaved text | Keep existing clinical validation; never save or reset drafts implicitly on chat/lifecycle updates |
| `backend/src/main/java/com/medichannel/service/DoctorWorkspaceService.java` | Member 2 start/call/complete/no-show/end | Shared session-first lifecycle locks; reuse existing events for chat state | Both queue completion and chat send must serialize; validate expected session before locking an appointment |
| `backend/src/main/java/com/medichannel/service/ConsultationService.java` | Member 2 clinical open/save/end | Appointment lifecycle lock before reads/writes | Preserve diagnosis requirement, encrypted fields, privacy checks and clinical completion behavior |
| `backend/src/main/java/com/medichannel/repository/AppointmentRepository.java` | Shared booking/appointment queries | Scalar session-ID lookup for lock ordering | Do not hydrate mutable state before acquiring lifecycle locks |
| `frontend/src/app/manager/page.tsx` | Member 5 reception/operations entry | Embeddable `OperationalQueueMonitor` below the existing placeholder | Member 5 can rearrange/embed the panel and add reception features through its public props/hooks |

## Shared files and extension points

- `frontend/src/components/realtime/index.ts`: stable consumer imports. Internal file names may evolve without changing team imports.
- `useSessionRefresh`: refresh your existing authorized REST view on events/reconnect; use a resource key and AbortSignal.
- `useLiveSession` / `LiveQueueIndicator`: one-session read/visual tracking.
- `OperationalQueueMonitor`: optional controlled date/title/selection callback for reception layouts.
- `backend/src/main/java/com/medichannel/realtime/RealtimeSessionEvents.java`: transaction-bound refresh bridge for new Member 5 workflows.
- `RealtimeEventListener`: queue/slot delivery after commit; no clinical payloads.
- `RealtimeAccessPolicy`: security allowlist. Coordinate new destinations rather than bypassing it.
- `NotificationService` / `NotificationEventListener`: private event mapping, persistence and after-commit signals; separate from public topics.
- `NotificationProvider` / `useNotifications`: one shared private store, unread counts, drawer control and mark-read; reuse for new navigation surfaces.
- `frontend/src/lib/notifications.ts`: validated notification contracts and abortable account-owned state.
- `ConsultationChat` / `ConsultationChatEntry` / `useConsultationChat`: reusable patient/doctor chat workspace and state integration.
- `frontend/src/lib/chat.ts`: validated message/history contracts, pending confirmations, pagination, draft and typing lifecycle.
- `ChatController` / `ChatMessagingController` / `ChatService` / `ChatEventListener`: owned history, STOMP handlers, encrypted persistence and committed private delivery.
- `ConsultationChatLock`: mandatory-transaction session-before-appointment ordering shared with lifecycle services.
- Proxy `route.ts`: bodyless upstream responses retain a null body, required by mark-read's HTTP 204.

Notifications are accepted under Block 7. Chat drafts were revised and implemented under accepted Block 8, delivered in four approved local commits recorded in the tracker. The doctor workspace now wraps the mounted ConsultationPad with Notes/Chat controls. Patient cards have an online-only chat entry and an open-chat card spans the grid width. Manager session mutations also acquire the shared session lock before state reads. No Member 5 reception business logic is implemented or replaced by these blocks.

## Block 9 configuration and verification tooling

| File | Member 4 preparation | Preserve when editing |
| --- | --- | --- |
| `frontend/Dockerfile` | Builder ARG/ENV for NEXT_PUBLIC_WS_URL before next build; reject missing argument | Public browser endpoint is a build-time value; keep secrets out of build arguments |
| `docker-compose.yml` | Pass local-default/explicit browser endpoint into frontend build | Browser localhost address differs from container REST API_URL; rebuild after changes |
| `frontend/.env.example` | Local npm values and hosted/Docker configuration comments | Preserve both modes and existing cookie security behavior |
| `.github/workflows/ci.yml` | Add test/Supun branch coverage, locked frontend install, realtime/tool tests and build-only endpoint | Keep existing branch triggers/backend tests; no deployment or production credentials |
| `scripts/member4/verify-hosted-realtime.mjs` | Public preflight and optional native upgrade probe | No login/tickets/messages; HTTPS default, explicit loopback HTTP; never claim full hosted verification |
| `scripts/member4/verify-hosted-realtime.test.mjs` | Deterministic local HTTP/upgrade fixtures and URL/security validation | Tests must not contact hosted systems or require credentials |

Full hosted verification is a separate reviewed execution stage. Use the [runbook](hosted-wss-verification.md) rather than weakening origin/cookie/TLS restrictions to make a check pass.
