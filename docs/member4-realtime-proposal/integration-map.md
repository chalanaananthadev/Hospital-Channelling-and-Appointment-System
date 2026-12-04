# Member 4 integration map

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
- Proxy `route.ts`: bodyless upstream responses retain a null body, required by mark-read's HTTP 204.

Notifications are accepted under Block 7. Backend chat drafts remain separately reviewable; their presence in an uncommitted working tree is not a supported chat feature. No Member 5 reception business logic is implemented or replaced by these blocks.
