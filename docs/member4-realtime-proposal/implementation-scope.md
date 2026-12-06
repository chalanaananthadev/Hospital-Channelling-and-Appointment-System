# Member 4 scope and integration

## Requirements and existing foundations

The delegation guide assigns Member 4 Criteria F: secured Spring Boot STOMP messaging over `wss://` in production, RT-01 live serving numbers across roles, RT-02 live remaining slots, RT-03 private consultation chat, and RT-04 targeted user alerts. Follow the existing [WebSocket security contract snapshot](references/websocket-security-contract.md), with the authentication/consultation isolation refinements below reviewed by the leader. The snapshot is included for standalone review; the maintained source remains `docs/websocket-security-contract.md`.

Existing foundations include `WebSocketConfig`, `JwtService`, `AuthenticatedUser`, the AES-GCM converter, `ChatMessage`, `AppNotification`, `QueueUpdatedEvent` and `SessionChangedEvent`. Booking, queue and consultation services already publish events. Member 4 connects these foundations to authorized browser updates.

## Backend additions

- Authenticate STOMP connections and authorize both subscriptions and sends. Keep public queue/slot payloads separate from private messages and identities.
- Deliver session/queue updates after the database transaction commits. Add notification generation and private user delivery using the five existing notification types: called, three numbers away, session delayed, session cancelled and consultation started.
- Implement chat persistence/history and message delivery using the existing encrypted `ChatMessage.body` mapping. Check assigned doctor/patient ownership and appointment state on every protected operation.
- Validate nonblank chat content and the 1,000-character limit server-side; add authorized typing events and enforce read-only completion on both existing consultation-ending paths.
- Correct notification recipient IDs where necessary. `SessionChangedEvent` expects user-account IDs, while the current delay/cancellation service populates patient-record IDs. Do not change unrelated scheduling rules.
- Recover browser state after reconnecting and verify production `wss://` behavior.

The regular login JWT is held in an HttpOnly cookie. Review a compatible WebSocket authentication handoff with Member 1; do not remove HttpOnly protection or move the ordinary login token into local storage. A short-lived WebSocket-specific token is a proposed option, not an already accepted contract.

Private chat must be scoped to one appointment/consultation. Multiple patients belonging to the same doctor session must not gain access to one another's conversations.

## Frontend additions

Create reusable Member 4 components/hooks for connection management, queue indicators, contextual alerts, notification bell/drawer, text chat and the operational monitor. Use scoped styles for the proposed modern appearance.

Small integration edits will be needed in the existing patient dashboard, `PublicDoctorSearch`, appointment page, `DoctorCockpit`, consultation-panel wrapper, shared header and the agreed manager/session view. Keep current REST actions, initial data loading, booking validation, clinical fields and role restrictions. Do not replace shared styles globally or rewrite other members' workflows.

New UI required: one private chat workspace, a shared notification drawer, and an operational queue panel. The drawer and panel can be embedded components rather than new standalone routes. A notification-history route can be deferred.

## Ownership and coordination

| Owner | Integration agreement |
| --- | --- |
| Member 1 | Authentication handoff, destination authorization, encryption reuse, production configuration |
| Member 2 | Consume existing queue/consultation events; preserve clinical editor and start/finish rules |
| Member 3 | Add live search/appointment updates and chat entry; preserve booking/cancellation forms and rules |
| Member 5 | Agree operational monitor placement and route wiring; consume session events without exposing clinical data |

At the reviewed baseline, `/manager` is a placeholder and `/admin` renders `ManagerPortal`. This route arrangement needs agreement with Member 5. It is not authorization to take over reception, staff-account management or reporting work.

No Member 4 functional changes are proposed for login, registration, password change, doctor-profile/room/specialisation forms or patient post-visit records. The optional home-page redesign is outside this scope.

## Acceptance checks

- [ ] A doctor calls a patient; the same session's patient and operational views update without a page refresh. Other sessions do not change.
- [ ] Booking/cancellation updates remaining slots in another browser; existing capacity/concurrency rules still hold.
- [ ] Each of the five private alert types reaches only the intended account and opens the appropriate appointment/consultation.
- [ ] Chat stays locked before start and becomes available only to the assigned doctor and patient for an active online consultation.
- [ ] Unrelated users, admins and managers cannot subscribe, send or retrieve private chat. Public topics carry no sensitive patient data.
- [ ] Typing works, oversized/blank messages are rejected, and persisted message bodies use the existing encryption format.
- [ ] Ending the consultation through either existing path prevents new messages; authorized history remains read-only.
- [ ] Disconnection shows a truthful reconnecting state, preserves an in-memory draft and resynchronizes state after reconnection.
- [ ] The hosted connection uses `wss://`; current REST and clinical workflows pass regression checks.

## Delivery order

Implement secure connection management first, then RT-01/RT-02 updates, notification delivery, and chat/lifecycle states. Apply agreed visual changes alongside those components. Defer optional home cosmetics and a separate notification-history route. Submit through `Supun-Jayawardana` to `test`; `main` remains the hosted release branch.
