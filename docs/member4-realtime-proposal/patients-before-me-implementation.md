# Patients before me — accepted implementation

Accepted by Supun on **5 December 2026** after reviewing the file/block explanation. Implemented over local commit `2b45ae2`; **delivered in the approved local commit split recorded in the tracker**, with no push or deployment. Earlier audit/report changes were preserved.

## What the patient sees

The existing queue card now shows an authoritative **Patients before you** count during a running session. It counts the patient currently consulting plus ready patients with smaller appointment numbers, excluding the viewer and terminal entries. It is not appointment-number subtraction.

Example: Now Serving3 / Your number4 can legitimately show3 patients before you when1 and2 are still waiting. When2 cancels and1 becomes no-show, the count becomes1. When3 completes, it becomes0 even though the session retains Now Serving3 until the next call. Zero says “Waiting for the doctor to call”, not a promise of an immediate call.

| Situation | Backend count / UI |
| --- | --- |
| ONLINE, own BOOKED, session IN_PROGRESS | Earlier BOOKED rows + other IN_CONSULTATION row |
| PHYSICAL, own ARRIVED, session IN_PROGRESS | Earlier ARRIVED rows + other IN_CONSULTATION row |
| PHYSICAL, own BOOKED, session IN_PROGRESS | null; check in at reception to join the queue |
| Own IN_CONSULTATION | 0; UI says consultation is in progress |
| CANCELLED / NO_SHOW / COMPLETED appointment | null; terminal card, no active count |
| SCHEDULED / OPEN / COMPLETED / CANCELLED session | null; no active count |
| Missing/invalid count on an otherwise running waiting card | Unavailable; never invented0 |
| Disconnected or private REST refresh failed | Keep value with “Last known patients before you” and existing connection/error indication |

An out-of-order active consultation counts even when its number is greater than the viewer's number. Other higher-number waiting patients do not count. This describes the current number-ordered queue, not a guarantee that the doctor cannot choose another patient manually.

## Files and learning map

| File | Changed block | Why / what happens |
| --- | --- | --- |
| `backend/.../repository/AppointmentRepository.java` | `QueuePositionRow` projection and `findQueuePositions` | Read only session ID, appointment ID, number and status in one batch; avoid loading/decrypting other patients' personal/clinical fields. Projection is internal, not a REST/STOMP payload. |
| `backend/.../dto/appointment/PatientAppointmentResponse.java` | Append `sessionStatus`, `delayMinutes`, nullable `patientsBeforeMe`; explicit null serialization | Preserve all existing response fields and distinguish not-applicable from true zero. This is the private owned endpoint. |
| `backend/.../service/AppointmentService.java` | `getMyAppointments`, readiness/count helpers | Only sessions with this user's running, ready appointments need a scalar queue read. Group one batch by session and calculate independent counts. Read-only REPEATABLE_READ keeps owned rows/session state/count source on one database snapshot. No booking/cancellation writes changed. |
| `frontend/src/types/portal.ts` | `PatientAppointment` fields | Match the additive private response. |
| `frontend/src/lib/liveSession.ts` | `PatientQueueSnapshot`, `patientsBeforePresentation` | Centralize count/physical/stale/zero/closed text; validate integer/non-negative count and never derive it from numbers. Existing public event validator stays unchanged. |
| `frontend/src/app/patient/appointments/page.tsx` | Existing indicator call passes private snapshot and refresh state | Serving/status/delay/count use the same owned response. Existing all-session refresh/reconnect and identity-bound snapshot protect freshness/account switching. |
| `frontend/src/components/realtime/LiveQueueIndicator.tsx` | Optional `patientQueue` / `refreshState` props | Patient page disables the redundant per-card public read and reuses its list refresh. Existing public-only callers keep their original API/behaviour. Reads provider status without creating another connection. |
| `frontend/src/components/realtime/realtime.module.css` | `queuePosition` | Small responsive count section, no global styling changes. |
| `backend/src/test/java/com/medichannel/service/PatientQueuePositionTest.java` | 13 new tests | Actual-entry counting, physical readiness, out-of-order/current/own/foreign rows, null/zero, batch lookup and response/isolation contract. Repository collaborators mocked in these unit tests; actual PostgreSQL query checked separately. |
| `frontend/tests/patientQueue.test.cjs` | 12 new tests | Presentation and rendered component states, including disconnected/REST-error stale values, disabled public fetch and legacy caller compatibility. |
| `frontend/package.json` | Extend `test:realtime` | New tests run through the existing CI realtime test command; no dependency changes. |

The existing private controller/role gate/no-store headers, public six-field WebSocket contract, three-away notification rule and shared provider remain intact. No new endpoint, subscription destination, table, migration, encryption setting or environment variable is needed.

## Member5 and team integration

After reception saves ARRIVED, publish the existing session refresh **after commit** through `RealtimeSessionEvents.refreshAfterCommit(sessionId)` within the business transaction. The patient list will refetch and recompute its count. Existing doctor/booking/session events already trigger refreshes; do not duplicate them or create another STOMP client.

The private patient response is not an endpoint for manager screens. Keep all cross-patient rows inside the backend. Count follows the existing physical ready-status rule, so it is useful to Member5 without implementing reception here. The missing reception check-in/payment/walk-in workflow remains owner work; this block does not claim to deliver it.

For custom patient layouts, pass **both** the owned `patientQueue` object and the corresponding `refreshState` from `useSessionRefresh`. Keep userId/identityVersion-bound rows and aborted/stale-request protection when rearranging the page. Never put the private count or queue projection on public topics. Existing public-only `LiveQueueIndicator` usage remains supported.

## Verification and runtime

[Actual verification report and evidence](test-pack/runs/2026-12-05-patients-before-me/report.md): **178 backend tests, 110 combined frontend tests, TypeScript no-emit**, and **18 actual PostgreSQL-backed API assertions** passed. Existing CI entry `npm run test:realtime` passed88 tests, including the12 new tests.

Internal-browser checks observed unstarted/no count, out-of-order count3, real preview-backend disconnect retaining “Last known…3”, restart/recovery to1, completion giving true0, terminal count removal, logout clearing private cards and390px layout without document overflow. REST-failure-only presentation was fixture-tested; no selective browser request interception is claimed. Physical checked-in count was read-only verified against the existing fictional doctor's queue; unchecked/ARRIVED differences and terminal rules were tested in controlled fixtures. No live reception API was fabricated and no seed status was modified.

Verification used a separate source/cache preview at frontend3004/backend8081. Both preview processes stopped afterward; original frontend3000/backend8080 remained healthy. **Normal backend restart completed and verified:** after Supun restarted8080, the owned endpoint returned the new fields with no-store and the browser on3000 displayed serving3 / own4 / patients-before1 with live updates connected. No reseed or key change. See the follow-up report evidence. A full production build was not repeated; the earlier Windows standalone packaging issue and hosted WSS acceptance remain separate open checks.

Synthetic session `14a03778-947e-4c4d-a1c6-061851cf810e` ended COMPLETED: two completed appointments, one no-show, one cancellation; generated alerts read and history retained. Existing physical seed rows were inspected only. Browser signed out, preview tab closed and viewport reset. Approved local commits are recorded in the tracker; no push or deployment.
