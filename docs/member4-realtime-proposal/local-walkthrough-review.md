# Local Member 4 walkthrough — 4–5 December 2026

Source baseline: `77a6a86`, `Supun-Jayawardana`. Browser: internal browser at `http://localhost:3000`, backend `http://localhost:8080`. The application source was not modified during this review. The browser was left signed out, with the manager view open. No push, merge, deployment or message to the leader was performed.

## Runtime correction before acceptance checks

The initial backend process predated committed changes: owned appointment responses lacked sessionId and public snapshots omitted nowServing when null. This caused appointment widgets to remain loading and prevented correlating the browser booking in the test helper. After the backend restart, both fields were present and the functional walkthrough resumed. This was a running-version mismatch, not a change to the tested source. Source commit is known; the app does not expose a deployed/build SHA endpoint, so a process SHA was not independently reported.

An attempted separate preview on 3004/8084 was abandoned when localhost/database socket permissions initially prevented startup. Local socket permission was granted; checks continued on the user's requested 3000/8080. The temporary 3004 frontend was stopped. Normal frontend configuration and environment files were not changed.

## Fresh automated checks

| Check | Result |
| --- | --- |
| Full Maven backend suite, explicit Mockito 5.14.2 test javaagent | 163 passed, 0 failures/errors/skips |
| npm run test:realtime | 76 passed |
| node --test scripts/member4/verify-hosted-realtime.test.mjs | 15 passed |
| Local public preflight with --allow-local-http --probe-upgrade | All four checks passed; valid 101; secure/hosted flags false |
| Full production build | Previously passed from Supun's normal terminal under Block 8; not repeated for documentation-only review |

## Live steps and observations

| Step | Actor/action | Observed result |
| --- | --- | --- |
| 1 | Manager API creates isolated ONLINE test session | Four numbers available; patient denied protected monitor (403) |
| 2 | Amaya books through browser doctor search | Confirmation/reference/number 1 shown; availability changes 4→3. Confirmation's Status text is blank: recorded defect. |
| 3 | Three other demo patients book through authorized API | Session fills to zero remaining numbers; pre-start chat history is read-only |
| 4 | Doctor API starts session/calls first patient | Amaya receives two private signals; Saman at number 4 receives three-away. Matching manager row updates live from not-started/4 waiting to #1/3 waiting; unrelated rows retain their values. |
| 5 | Doctor sends saved greeting; patient opens chat | Browser shows saved doctor message and correct appointment/queue; patient browser reply is saved and echoed with timestamp |
| 6 | Doctor enters synthetic unsaved diagnosis, switches Notes→Chat→Notes | Text remains intact and is not saved |
| 7 | Manager delay API sets 12 minutes, then repeats 12 | Matching patient time/queue/alert update; same-value delay produces no repeat private alert; doctor's unsaved diagnosis remains after background refresh |
| 8 | Patient marks the new delay notification read | Both browser tabs change from 5 unread to 4; existing seed alerts are untouched |
| 9 | Live shared-client disconnect/reconnect | Production connection/store code reconnects with a fresh ticket, retrieves a missed doctor message, preserves its in-memory draft and publishes no draft automatically |
| 10 | Queue Complete API finishes Amaya | New sends rejected; browser chat switches to read-only with history retained; browser's unsent draft remains visible but disabled |
| 11 | Clinical End & Lock API finishes Kamal | Independent completion path rejects subsequent chat and retains readable history; synthetic diagnosis saved only in the new test consultation |
| 12 | Saman booking cancelled through existing PATCH endpoint | Cancellation refreshes state; numbersLeft remains zero because issued numbers are not recycled |
| 13 | Manager cancels test session | Remaining booking cancelled; manager row shows CANCELLED, zero waiting and zero remaining numbers; completed consultations remain completed |
| 14 | Browser logout | Notification bell/private views clear in both tabs; the second tab reports sign-in required |
| 15 | Read only test-session notifications during cleanup | Original seed notifications remain as they were; audit-compatible synthetic rows remain |

Business mutations above used browser or separate authenticated API actors as specified. This was not an all-clicks-only test: manager session mutations and doctor lifecycle actions were exercised through their existing authorized APIs while browser views observed the results. Chat messages, booking, Notes/Chat switching, mark-read and logout were exercised in the browser.

## Reconnect and test boundaries

Reconnect used the actual frontend RealtimeConnection and ChatStore source with a native Node WebSocket transport against the running backend. The transport was closed, reconnecting status was observed, a doctor saved a message while that client was disconnected, and history recovered it after a new ticket/reconnect. The mounted store retained its draft and made zero publish calls. This is live transport/state verification, not a forced browser-network outage. Browser SockJS messaging and same-tab/cross-tab logout were checked separately. Hosted wss and exhaustive browser/device coverage remain pending.

The date-input automation did not retain the requested search date during the early search. The synthetic session was identified by its unique doctor/time/fee instead. No date-filter defect is claimed from this automation limitation. The manager's new current date (5 December) selected the test day automatically on the resumed review.

## Findings requiring follow-up

1. Login's native GET fallback before hydration included form credentials in the URL. Only known synthetic demo credentials were used; the URL was immediately replaced, and no screenshot/report includes it. Source has form onSubmit without an explicit method. Do not export unredacted navigation logs/HAR files. Member 1 should review a safe native submission/hydration strategy; registration has a similar source pattern but was not submitted here.
2. An OPEN doctor session displayed #undefined because nowServing is omitted under NON_NULL serialization and the component checks only !== null.
3. Browser booking confirmation displayed a blank Status because its frontend field is appointmentStatus while the response field is status. It was observed before the restart; the current source contract confirms the mismatch still needs correction.
4. A completed card can retain a historical unread consultation-started alert. Clarify historical context without deleting saved history.
5. Design differences are detailed in the [UI proposal comparison](ui-proposal-comparison.md). No UI or business-code fixes were made during this review.

## Synthetic data and cleanup

Created on 4 December for 5 December 2026, 20:00–21:00, Asanka ONLINE, capacity 4, ten minutes per patient, fee LKR 100. Session: `9d0b0989-7578-4c18-bcf6-bcb569a33629`.

| Patient | Number | New appointment | Final state |
| --- | --- | --- | --- |
| Amaya | 1 | `1859d4de-1eab-4c13-b5f4-9226334a17da` | COMPLETED through queue |
| Kamal | 2 | `5e94353c-b527-47db-b4d4-e46732fd9ee4` | COMPLETED through clinical End & Lock |
| Dilani | 3 | `41c7ab06-e65d-4964-9af3-9877a4bb4917` | CANCELLED with session |
| Saman | 4 | `2ef6a723-73c7-4304-9c0d-a5a75081352d` | CANCELLED individually |

Test session is CANCELLED, delay 12 retained as audit history. New consultations, synthetic messages and Kamal's synthetic diagnosis remain; test notifications were marked read. The unsaved doctor draft was discarded on logout, not saved. Original demo appointments, saved clinical notes/messages and seed unread flags were not modified by the test actions. No password, encryption key or schema was changed.

A final independent read checked all four appointment states, their matching session IDs, the cancelled public snapshot and read test notifications: PASS. The credential-free [walkthrough results](evidence/local-review/walkthrough-results.json) retain this checkpoint. Its source field identifies the reviewed checkout, not an independently reported running-process SHA.

## Browser evidence

[Dashboard](evidence/local-review/01-patient-dashboard.jpg), [search/booking](evidence/local-review/02-doctor-search-booking.jpg), [drawer](evidence/local-review/04-notification-drawer.jpg), [manager baseline](evidence/local-review/05-manager-monitor-before.jpg), [manager live #1](evidence/local-review/06-manager-monitor-live.jpg), [doctor chat](evidence/local-review/07-doctor-chat.jpg), [preserved clinical text](evidence/local-review/08-doctor-notes-preserved.jpg), [active patient chat](evidence/local-review/09-patient-chat-and-live-queue.jpg), [read-only patient chat](evidence/local-review/10-patient-chat-readonly.jpg), [cancelled manager row](evidence/local-review/11-manager-cancelled.jpg).

Screenshots show only demo/synthetic data. Dashboard/search/drawer baseline images were captured before the backend restart; final live/closed-state images were captured after it. No credentials, tokens or cookie values are included in the evidence package.
