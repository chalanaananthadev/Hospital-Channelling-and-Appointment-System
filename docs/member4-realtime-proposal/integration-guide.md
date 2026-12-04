# Shared realtime foundation — team integration guide

Owner: Supun Jayawardana, Member 4. Contract introduced in Blocks 1–6. This guide covers queue/slot tracking and the operational monitor. Notifications and consultation chat have separate later acceptance blocks.

## Start here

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

Current limits: targeted notifications, chat lifecycle, header account-label synchronization and hosted wss verification remain later work. This guide does not mark unfinished drafts as supported APIs.
