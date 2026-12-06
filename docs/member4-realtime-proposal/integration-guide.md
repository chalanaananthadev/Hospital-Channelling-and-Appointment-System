# Shared realtime foundation — team integration guide

Owner: Supun Jayawardana, Member 4. Contract introduced in Blocks 1–8. This guide covers queue/slot tracking, the operational monitor, private notifications and appointment-scoped consultation chat.

## Start here

Accepted patients-before-me addition (5 December 2026): [implementation and integration contract](patients-before-me-implementation.md). The owned patient appointment response adds `sessionStatus`, `delayMinutes` and nullable `patientsBeforeMe`. Its queue card consumes that coherent private snapshot through the existing list refresh; public topics keep their six-field contract. Member5 ARRIVED changes should use the existing after-commit refresh bridge. Legacy public-only indicator callers remain supported.

- Frontend components/hooks: import from `@/components/realtime`.
- Shared transport types: import from `@/types/realtime`.
- Backend refresh bridge: inject `com.medichannel.realtime.RealtimeSessionEvents`.
- Existing queue/session events already trigger updates. Do not publish a second refresh for the same operation unless necessary.
- [Integration map](integration-map.md) identifies each insertion into an existing member-owned file. Search `Member 4 integration` in source to find the main integration blocks.
- [Implementation tracker](member4-implementation-tracker.md) distinguishes accepted work, tests and unfinished drafts.

## Member 5: embed the operational monitor

The root layout already mounts one `RealtimeProvider` per tab. Do not add another provider, SockJS instance or STOMP client to a reception screen.

```tsx
"use client";
import { OperationalQueueMonitor } from "@/components/realtime";

export function ReceptionOverview() {
  return <OperationalQueueMonitor />;
}
```

Optional controlled integration:

```tsx
<OperationalQueueMonitor
  date={selectedDate}
  title="Reception session activity"
  onSessionSelect={sessionId => setSelectedSessionId(sessionId)}
/>
```

`date` is `YYYY-MM-DD`; omit it to use the built-in date picker, defaulting to today in Asia/Colombo. `onSessionSelect` lets your layout open its own reception panel. The monitor does not navigate or mutate sessions. Only MANAGER/ADMIN can fetch its protected endpoint. Physical waiting counts ARRIVED appointments; online waiting counts BOOKED appointments. Completed/cancelled sessions show zero waiting/available numbers.

## Refresh your own reception, doctor or appointment view

Use the shared hook around your existing authorized REST read. It coalesces event bursts, refreshes on reconnect and aborts requests when the resource/filter/account changes.

```tsx
import { ConnectionIndicator, useRealtime, useSessionRefresh } from "@/components/realtime";

const { userId } = useRealtime();
const live = useSessionRefresh({
  sessionId: selectedSessionId,
  enabled: Boolean(userId && selectedSessionId),
  resourceKey: selectedSessionId ?? "none",
  refresh: async signal => {
    const rows = await loadYourExistingAuthorizedView({ signal });
    if (!signal.aborted) setRows(rows);
  }
});

// Render beside your existing view:
<ConnectionIndicator
  syncing={live.syncing}
  error={Boolean(live.error)}
  lastSyncedAt={live.lastSyncedAt}
/>
```

For a date-filtered list, replace `sessionId` with `allSessions: true` and include the submitted filter/date in `resourceKey`. An optional `accepts(update)` callback narrows which session events refresh your list. `initial: false` preserves an existing initial loader; a connected/reconnected transport still triggers a refresh. `live.refresh()` queues a manual refresh. It does not return a persistence acknowledgment.

Always pass the supplied `AbortSignal` into your fetch and check `signal.aborted` before applying results. Keep unsaved forms in separate state. Background reads must not automatically select another patient or replace clinical input. On sign-out, clear private view data; the provider stopping delivery does not automatically erase state owned by another component.

For a simple public session snapshot:

```tsx
const { snapshot, refresh, error, connectionStatus } = useLiveSession(sessionId);
```

For a patient booking card:

```tsx
<LiveQueueIndicator
  sessionId={appointment.sessionId}
  appointmentNumber={appointment.appointmentNumber}
  appointmentStatus={appointment.status}
/>
```

## Member 5: publish a refresh after your new business change

Inject the bridge into your Spring service. Call it from the same transaction that saves the reception/session change:

```java
private final RealtimeSessionEvents realtimeEvents;

// Add realtimeEvents to your service's existing constructor injection.

@Transactional
public void performReceptionChange(UUID sessionId) {
    // Existing authorization, validation and save operations go here.
    realtimeEvents.refreshAfterCommit(sessionId);
}
```

The bridge requires an active Spring transaction (`MANDATORY`). It publishes an application event, not a WebSocket message immediately. Rollback suppresses delivery; after commit the listener opens a fresh read transaction, recalculates the safe snapshot and broadcasts it. Use this for a new arrival/check-in workflow so doctor waiting counts and the operational monitor refresh together. If you call an existing service that already publishes `QueueUpdatedEvent` or `SessionChangedEvent`, its event is sufficient.

Do not call `new RealtimeSessionEvents(...)`, invoke the listener directly, or send entities/private reception data onto `/topic`. A transport failure after commit is logged; it does not report a successful database change as a failed booking. Clients can reload snapshots or reconnect to recover current state. This is not a durable event replay system.

## Stable public transport contract

| Destination | Purpose | Access |
| --- | --- | --- |
| `/topic/sessions` | Invalidate session lists/operational views | Public safe tracking values |
| `/topic/session.{sessionId}.queue` | Track one session | Public safe tracking values |
| `/topic/session.{sessionId}.slots` | Track one session's issued-number capacity | Public safe tracking values |

All three use this payload:

```json
{
  "sessionId": "11111111-1111-1111-1111-111111111111",
  "nowServing": 4,
  "numbersLeft": 12,
  "delayMinutes": 10,
  "status": "IN_PROGRESS",
  "timestamp": "2026-12-04T12:00:00Z"
}
```

Statuses: SCHEDULED, OPEN, IN_PROGRESS, COMPLETED, CANCELLED. `nowServing` can be null. Do not add names, patient IDs, booking references, reasons, notes, chat or full entities to this contract. The frontend validates this exact shape. Coordinate any contract change with Member 4 and update both types, validation and tests.

`numbersLeft` matches existing number allocation: `maxPatients - highestIssuedNumber`, clamped to zero, with zero for closed sessions. Cancelled numbers are not reused. It is not the same as subtracting active bookings. Changing that rule belongs to booking/session owners, not the WebSocket layer.

## HTTP reads and caching

- Public snapshot: `GET /api/public/realtime/sessions/{sessionId}`.
- Protected monitor: `GET /api/manager/realtime/sessions?date=YYYY-MM-DD`.
- From React, use `portalRequest` paths without the leading `/api/`; the existing proxy handles cookies.
- Snapshot and public session-list responses use `Cache-Control: no-store` through the proxy. Doctor/specialisation catalog caching remains unchanged.
- Initial REST reads and re-fetching after reconnect are required; STOMP does not replay missed messages.

## Connection ownership and security

The shared provider owns connection creation, tickets, reconnects, account/expiry checks and cross-tab logout. Consumers use hooks and clean up subscriptions. Tickets remain in memory; never log frames or place a login JWT in storage, a URL or browser-readable cookie. `publish()` currently permits only authorized chat paths; it is not a general-purpose client-to-broker publishing API. New destinations need an explicit backend access-policy review.

Development: `NEXT_PUBLIC_WS_URL=http://localhost:8080/ws`. Production requires the deployed HTTPS SockJS endpoint (WebSocket transport uses wss). `API_URL` remains the server-side REST backend address. Never commit real environment credentials.

## Checks before changing an integration

1. Locate the source marker and this map; preserve business authorization/validation and form state.
2. Use existing exports instead of copying connection logic.
3. Keep REST response/type changes additive and update consumers/tests together.
4. Run `npm run test:realtime`, TypeScript checks and the focused backend realtime tests. Run the frontend production build with the development server stopped if both use `.next`.
5. Verify two views update after a successful change, remain isolated by session, and recover after reconnect. Document any contract change in this folder and the tracker.

## Private notifications (Block 7)

### Patient dashboard additions (accepted UI Block 1)

Import ActiveConsultations and RecentAlerts from @/components/realtime. ActiveConsultations accepts the current user's appointments, loading and optional unavailable props; it makes no requests. RecentAlerts reuses NotificationProvider to show the latest three saved rows/read states/Colombo timestamps and opens the existing drawer. Do not add another provider/client.

The chat query parameter is only an opening intent: appointments/page.tsx matches it against the current owned active ONLINE list before setting ConsultationChatEntry's optional autoOpen prop (default false). Bind REST snapshots to userId and identityVersion. Reload/unmount retains existing draft-discard behavior; a mounted reconnect retains its draft. Details: [UI Block 1 notes](ui-block1-implementation.md).

### Subsequent five-screen UI alignment

Use the optional `useChatUnread(appointmentId, visible)` export for a local new-message badge; it shares the existing subscription registry, counts only new unique messages from the other participant and resets on view/resource/identity changes. It does not implement persistent read receipts. Keep ConsultationPad mounted while switching Notes/Chat.

AppointmentAlerts accepts optional appointmentStatus to label terminal-appointment notices as historical with a timestamp. Existing callers can omit the prop. StatusPill/UiIcon and proposal-ui.module.css supply scoped presentation; doctor overrides must stay under its wrapper rather than altering shared portal.css.

OperationalQueueMonitor now derives four summary totals and eight observed snapshot changes for the current user/identity/date. Terminal rows do not inflate active waiting/available/delay totals. Date/account/remount resets observed history. Preserve the optional date/title/onSessionSelect API when Member 5 embeds it; do not mistake the observations for persisted business audit events. [Full alignment notes](five-screen-ui-alignment.md) identify each changed file and verification boundary.

The root mounts one `NotificationProvider` inside `RealtimeProvider`, with the shared drawer and toast. Do not add a second notification provider or subscription on another screen. Import `useNotifications`, `NotificationSummary` and `AppointmentAlerts` from `@/components/realtime`.

```tsx
const { unreadCount, openDrawer, refresh, markRead } = useNotifications();
// Call openDrawer() from your own navigation control.
// markRead(notificationId) returns Promise<boolean>; errors remain visible in shared state.
```

`NotificationSummary` embeds the patient's unread summary. `AppointmentAlerts` accepts `appointmentId` and `sessionId` and shows the latest matching unread alert (falling back to the session only when an alert has no appointment link). Both reuse the shared state. Never render one account's data after an identity change or store private alert bodies in localStorage.

| Contract | Behavior |
| --- | --- |
| `GET /api/realtime/notifications` | Current user's latest 50 rows plus total `unreadCount`, including unread rows older than that window; no-store |
| `PATCH /api/realtime/notifications/{id}/read` | Owned row only; idempotent 204, foreign/missing row 404; no-store |
| `/user/queue/notifications` | Authenticated private signal `{ "id": "notification UUID", "kind": "CREATED" }` or kind `READ`; no title/body/account IDs on the wire |

From React use `portalRequest("realtime/notifications")` without `/api/`. `NotificationStore` validates signals/pages, coalesces reads, aborts stale work, refreshes on reconnect and synchronizes read counts across connected tabs. Initial saved history does not replay toasts. Only new live unread alerts enter the sequential toast queue. Links use the fixed My Appointments route and appointment anchor. The proxy must return a **null body** for HTTP 204; an empty string makes the Response constructor throw and incorrectly returns 502.

Backend delivery is separate from public broadcasts. Existing committed `QueueUpdatedEvent.PATIENT_CALLED` generates CALLED, online CONSULTATION_STARTED, and active number `nowServing + 3` THREE_AWAY. Existing `SessionChangedEvent.DELAYED`/CANCELLED generates one alert per affected patient account. Same-value delay updates publish UPDATED, refreshing views without duplicate alerts. A changed delay of zero produces an updated-time alert too.

For Member 5: keep calling the authorized existing session delay/cancellation services. Their events already drive public updates and private alerts; do not call both the listener and service or duplicate events. New reception check-in uses `RealtimeSessionEvents.refreshAfterCommit` for public refresh only; it does not invent a private alert. New notification business rules need an explicit event mapping and tests in `NotificationService` rather than browser-authored messages.

Recipient IDs must be **UserAccount IDs**, not Patient record IDs. The service validates appointment ownership and active CUSTOMER recipients. It saves notifications in a new transaction after the original business commit; private signals follow the notification commit. A delivery failure leaves saved history available on reconnect. A storage failure is logged and leaves the original business action committed; there is no durable outbox/retry guarantee. Keep notification bodies generic and free of clinical notes or diagnoses.

## Consultation chat (Block 8)

```tsx
import { ConsultationChat, ConsultationChatEntry, useConsultationChat } from "@/components/realtime";

// Embedded workspace, for an authorized ONLINE appointment:
<ConsultationChat appointmentId={selectedAppointmentId} />

// Collapsible patient-card entry:
<ConsultationChatEntry appointmentId={appointment.appointmentId} status={appointment.status} />
```

The component/hook reuses the root RealtimeProvider; do not instantiate another STOMP client. The hook returns history, messages, pending confirmations, draft/setDraft, canSend/send, typing/sendTyping, loading/error, refresh and loadOlder. A component's state belongs to one account/appointment; switching either clears it and aborts old reads. Closing/unmounting a patient entry discards its local draft. A reconnect preserves the mounted component's in-memory draft. No chat body or credential is stored in browser storage.

| Contract | Purpose |
| --- | --- |
| `GET /api/realtime/chat/{appointmentId}?cursor=...` | Owned history/current eligibility; no-store; omit cursor for latest page |
| `/app/chat/{appointmentId}/send` | `{ body, clientId }`; nonblank text, max 1000 UTF-16 code units, UUID reference |
| `/app/chat/{appointmentId}/typing` | `{ typing: true/false }` for an active chat |
| `/user/queue/chat.{appointmentId}` | Saved message: id, appointmentId, senderId/name, body, ISO createdAt, nullable clientId |
| `/user/queue/chat-state.{appointmentId}` | `{ appointmentId, kind: "REFRESH" or "TYPING", senderId: null or UUID, typing }` |
| `/user/queue/errors` | Chat application error: nullable appointmentId/clientId plus safe message; correlated to the sending socket |

All identifiers in chat destinations are **appointment IDs**, not session IDs. Only the assigned patient and treating doctor of an ONLINE appointment may read/subscribe. ADMIN/MANAGER and unrelated participants are rejected. History remains available after completion, no-show or cancellation; sending/typing additionally require IN_CONSULTATION, session IN_PROGRESS and an existing consultation with no endedAt/readOnly flag. Starting the session alone does not open chat.

History returns up to 100 messages in chronological order, hasMore and nextCursor. A cursor combines timestamp and UUID so equal timestamps do not skip rows. Treat it as opaque and URL-encode it. The latest-page refresh resets the older-history cursor, preserving loaded messages while permitting gaps of more than 100 missed messages to be retrieved with Load older. History reads and live responses merge by server message ID.

STOMP publish success means transport submission, not database persistence. The UI shows pending until the saved server echo, then confirms by clientId/server ID. After disconnect or an eight-second confirmation timeout it reports uncertain delivery and refreshes history; it never automatically resends. clientId is an acknowledgement correlation reference, **not durable idempotency**. If an echo is missed, an uncertain pending entry may coexist with its recovered history row; check history before manually sending again. Business errors mark the matching pending item failed while retaining its text. The message UI renders plain React text, not HTML.

Typing signals go only to the other participant, are throttled in the browser and expire locally after three seconds. They are transient and not persisted. All saved chat bodies reuse the existing AES-256-GCM JPA converter. Encryption is at rest; authorized recipients receive plaintext over the configured transport. Hosted HTTPS/wss still requires deployment verification.

### Shared lifecycle locking: preserve the order

Inject `ConsultationChatLock` in a transaction-bound service and call `appointment(id)` **before loading appointment/consultation state**. The helper performs a scalar session-ID lookup, locks the session, then locks the appointment. If a session ID is already known/locked, use `appointment(id, expectedSessionId)`; this rejects a mismatched URL before locking another session. Never acquire an appointment lock before a session lock.

Chat send/typing, doctor start/call/complete/no-show/end, clinical open/save/end and manager session mutations now share the session-first order. Session-wide cancellation needs the session lock; all chat writes must acquire it first. Existing booking/cancellation also uses the session row lock. New reception workflows that change these lifecycle states must follow this order before reading mutable state. Avoid loading an entity first and locking later, which can retain stale state in the persistence context.

Both queue Complete and clinical End & Lock retain their original business validation. `ChatEventListener` consumes committed queue/session events and sends private REFRESH signals, separately from public tracking. A failed private delivery is logged and does not undo a committed message; history recovers saved content. There is no durable outbox/replay guarantee.

### Preserve clinical drafts

DoctorCockpit keeps ConsultationPad mounted while switching Notes/Chat and hides its wrapper with scoped CSS. Keep that structure: conditional rendering of the pad would discard unsaved clinical state. Background updates must not force a reload of the same clinical record. ConsultationPad disables writes on an externally closed appointment while retaining local unsaved text; it does not save it implicitly. Changing appointment or leaving/signing out still ends that editor view.

Block 8's full production build passed in Supun's normal VS Code terminal (user-supplied output, 4 December 2026). Hosted wss verification remains pending. Optional home cosmetics remain outside Member 4 scope.

## Local and hosted configuration preparation (Block 9)

See the [verification runbook](hosted-wss-verification.md) for the environment matrix and commands. Local npm and Compose retain `http://localhost:8080/ws`; hosted builds supply their backend's HTTPS `/ws` address. Docker Compose passes the browser endpoint as a build argument, while the frontend container's REST API_URL uses its separately reachable backend address. Direct Docker builds must explicitly supply NEXT_PUBLIC_WS_URL; a new image is required when that public value changes.

The standalone `scripts/member4/verify-hosted-realtime.mjs` supports HTTPS by default and explicit loopback-only local HTTP checks. It performs public connectivity checks and an optional native upgrade, with no authentication or data mutation. Its report always leaves fullHostedVerificationPassed false. The prepared CI additions run realtime/tool tests and a build; they do not deploy. Actual hosted browser WSS/STOMP/private-feature verification remains pending review.
