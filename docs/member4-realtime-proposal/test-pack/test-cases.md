# Detailed Member 4 test cases

All cases start Not run for a new execution. Setup/accounts refer to [the plan](README.md).

<a id="auth-01"></a>
## AUTH-01 — Normal / invalid login

**Setup/accounts:** Amaya; signed out.
**Method:** Browser

**Steps:**

1. Submit one deliberately wrong password at /login.
2. Check error/address bar, then sign in with known demo password.

**Expected:** Generic error, no credential query URL; valid login loads patient profile/dashboard/live state.

**Actual / result / evidence:** Not run — complete during execution.

<a id="auth-02"></a>
## AUTH-02 — Before hydration / no JavaScript

**Setup/accounts:** Signed out disposable test browser.
**Method:** Browser + fixture

**Steps:**

1. Disable JavaScript or delay page scripts and reload /login.
2. Inspect initial controls, then restore JavaScript; run test:walkthrough-fixes.

**Expected:** Initial credential controls disabled, explicit POST, noscript explanation; native non-JSON POST rejected 415 before auth, never credentials in URL.

**Actual / result / evidence:** Not run — complete during execution.

<a id="auth-03"></a>
## AUTH-03 — Same-tab / cross-tab logout

**Setup/accounts:** Two SAME-profile Amaya tabs.
**Method:** Browser

**Steps:**

1. Open dashboard and appointment chat in separate tabs.
2. Log out from one; observe both.

**Expected:** Private panels/history/bell clear and sending stops in both; old private state cannot return.

**Actual / result / evidence:** Not run — complete during execution.

<a id="auth-04"></a>
## AUTH-04 — Account switch and booking state

**Setup/accounts:** Amaya has history/confirmation; Kamal signs in next.
**Method:** Browser

**Steps:**

1. View Amaya dashboard/search confirmation.
2. Log out, log in as Kamal, revisit dashboard/search/appointments.

**Expected:** No Amaya shortcut, confirmation, reason, alert or chat for Kamal; stale callbacks cannot restore them.

**Actual / result / evidence:** Not run — complete during execution.

<a id="auth-05"></a>
## AUTH-05 — Required password change

**Setup/accounts:** Disposable must-change account; not shared demo credentials.
**Method:** Browser or fixture

**Steps:**

1. Attempt realtime access before required change.
2. Tester completes existing password-change flow and rechecks.

**Expected:** Private access blocked before change; eligibility refreshed afterward; use fixture if no disposable account.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ws-01"></a>
## WS-01 — Initial connection and transport

**Setup/accounts:** Patient signed in; both servers running.
**Method:** Browser

**Steps:**

1. Open appointments; observe Connecting/Syncing then connected.
2. Inspect transport without exporting authentication frames.

**Expected:** Initial REST state and truthful connected label; record actual 101 or SockJS fallback separately.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ws-02"></a>
## WS-02 — Brief patient transport outage

**Setup/accounts:** S1 active; patient draft; doctor in independent profile.
**Method:** Browser

**Steps:**

1. Interrupt patient transport without reloading; confirm actual socket closes.
2. Doctor sends while patient disconnected; restore patient network.

**Expected:** Reconnecting/last-known, send paused, fresh ticket/history recovery, mounted draft retained and never auto-sent. If control does not close socket, record Blocked.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ws-03"></a>
## WS-03 — Backend restart and recovery

**Setup/accounts:** Loaded patient and manager views; synthetic session.
**Method:** Browser

**Steps:**

1. Stop backend; watch state.
2. Restart same command and wait for recovery.

**Expected:** Stale values not labelled live; reconnect/refetch restores current data/subscriptions without duplicates/resends.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ws-04"></a>
## WS-04 — REST refresh failure

**Setup/accounts:** Loaded view; request blocking available.
**Method:** Browser

**Steps:**

1. Block only snapshot/list GET, keeping socket active.
2. Trigger synthetic change, restore GET and Retry/Refresh.

**Expected:** Refresh failure/last-known indication; honest stale values; retry recovers current snapshot.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ws-05"></a>
## WS-05 — Shared connection / cleanup

**Setup/accounts:** Signed-in patient.
**Method:** Browser

**Steps:**

1. Navigate dashboard/search/appointments repeatedly.
2. Open/close chat five times; inspect transport behavior.

**Expected:** One shared stable client per tab; no accumulating subscriptions/messages/toasts. Reconnect attempts are not extra stable clients.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ws-06"></a>
## WS-06 — Login expiry on existing socket

**Setup/accounts:** Clock-controlled fixtures.
**Method:** Automated fixture

**Steps:**

1. Run expiry/identity tests in realtime.test.cjs and RealtimeAccessPolicyTest.
2. Inspect sending/outbound cleanup outcomes.

**Expected:** Expired login blocks private send/delivery; connect-ticket deadline is distinct from original login expiry.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ws-07"></a>
## WS-07 — Invalid endpoint / mixed content

**Setup/accounts:** Isolated endpoint/configuration fixtures.
**Method:** Automated fixture

**Steps:**

1. Test missing hosted URL, credentials/query/fragment and wrong protocol.
2. Test HTTPS page configured with HTTP backend.

**Expected:** Invalid endpoint rejected; actionable unavailable state. Local HTTP SockJS remains supported; hosting requires HTTPS/WSS.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-01"></a>
## Q-01 — Unstarted / explicit null

**Setup/accounts:** Fresh S1 OPEN, not called.
**Method:** Browser

**Steps:**

1. Select S1 in doctor workspace.
2. Inspect matching GET /api/doctor/sessions row and patient queue.

**Expected:** nowServing exists and is null; doctor em dash, never #undefined; patient queue not started.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-02"></a>
## Q-02 — Book / live remaining numbers

**Setup/accounts:** S1 capacity four; Amaya first.
**Method:** Browser

**Steps:**

1. Search S1, enter synthetic reason and book.
2. Observe confirmation and another live availability view.

**Expected:** BOOKED/reference/number/payment shown; remaining 4 to 3; validation preserved and subscribed view updates.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-03"></a>
## Q-03 — Concurrent last number

**Setup/accounts:** Fresh clone with one remaining; two patient profiles.
**Method:** Browser or integration fixture

**Steps:**

1. Submit competing bookings near-simultaneously.
2. Inspect saved allocations and availability.

**Expected:** One success only, no negative capacity, honest loser response; use integration fixture for deterministic race.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-04"></a>
## Q-04 — Call / correct session

**Setup/accounts:** S1 patients 1-4; unrelated S4 visible.
**Method:** Browser

**Steps:**

1. Doctor starts S1 and calls next.
2. Observe Amaya, doctor KPIs, manager and unrelated S4.

**Expected:** S1 IN_PROGRESS, Amaya IN_CONSULTATION, serving #1; unrelated session values stay correct.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-05"></a>
## Q-05 — Cancellation allocation policy

**Setup/accounts:** S1 issued numbers 1-4, full; cancellable Saman booking.
**Method:** Browser

**Steps:**

1. Cancel Saman through existing action.
2. Observe refresh and fixed appointment numbers.

**Expected:** Numbers not renumbered/recycled; numbersLeft stays zero under current owner rule. Record leader RT-02 interpretation rather than silently changing policy.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-06"></a>
## Q-06 — Manager date and empty states

**Setup/accounts:** Manager; D with rows, another empty date.
**Method:** Browser

**Steps:**

1. Change D to empty day then back during pending reads.
2. Inspect rows, totals and local activity.

**Expected:** No cross-date stale data; empty totals zero; observations reset for date/account/view.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-07"></a>
## Q-07 — Physical arrival / no chat

**Setup/accounts:** Fresh PHYSICAL S3, Amaya BOOKED.
**Method:** Browser

**Steps:**

1. Use existing authorized check-in (or owner API) to ARRIVED.
2. Start/call and inspect patient/doctor.

**Expected:** Physical waiting counts arrived patients; correct ARRIVED/IN_CONSULTATION; no online chat. Mark unavailable owner step Blocked.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-08"></a>
## Q-08 — No-show

**Setup/accounts:** Fresh synthetic eligible booking; doctor.
**Method:** Browser

**Steps:**

1. Use existing No-Show action following its validation.
2. Inspect queue, patient card and monitor.

**Expected:** NO_SHOW terminal state; not active/waiting or send-eligible; retained owned online history read-only.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-09"></a>
## Q-09 — Session lifecycle states

**Setup/accounts:** Separate clones for SCHEDULED/OPEN and finishable IN_PROGRESS.
**Method:** Browser

**Steps:**

1. Inspect scheduled/open, start and resolve all active patients.
2. End through existing doctor action.

**Expected:** SCHEDULED/OPEN no fictitious number; IN_PROGRESS serves; COMPLETED closes queue/availability; invalid transitions rejected.

**Actual / result / evidence:** Not run — complete during execution.

<a id="q-10"></a>
## Q-10 — Session cancellation

**Setup/accounts:** Fresh clone with active and completed bookings; manager.
**Method:** Browser

**Steps:**

1. Cancel synthetic session through authorized operation.
2. Observe cards/search/monitor.

**Expected:** CANCELLED, no availability/waiting; active bookings cancelled; completed consultations stay completed.

**Actual / result / evidence:** Not run — complete during execution.

<a id="n-01"></a>
## N-01 — Called recipient

**Setup/accounts:** S1 Amaya #1; other patients visible.
**Method:** Browser

**Steps:**

1. Doctor calls Amaya.
2. Inspect bell/drawer/toast/card for all users.

**Expected:** CALLED private alert only for Amaya; public queue tracking may update for everyone.

**Actual / result / evidence:** Not run — complete during execution.

<a id="n-02"></a>
## N-02 — Three-away recipient

**Setup/accounts:** S1 active numbers 1-4, Saman #4.
**Method:** Browser

**Steps:**

1. Call #1.
2. Inspect Saman and nearer patients.

**Expected:** THREE_AWAY targets nowServing+3, not all waiting users; terminal recipients excluded.

**Actual / result / evidence:** Not run — complete during execution.

<a id="n-03"></a>
## N-03 — Online-start notification

**Setup/accounts:** S1 ONLINE BOOKED; physical comparison fixture.
**Method:** Browser

**Steps:**

1. Start session without calling, then call Amaya.
2. Inspect alerts/shortcut and compare physical call.

**Expected:** Session start alone does not open chat; ONLINE call produces CONSULTATION_STARTED plus CALLED; no online-start alert for physical.

**Actual / result / evidence:** Not run — complete during execution.

<a id="n-04"></a>
## N-04 — Delay / duplicate / reset

**Setup/accounts:** Synthetic active session with affected users.
**Method:** Browser

**Steps:**

1. Set delay 12, repeat 12, then reset 0.
2. Observe matching estimated times/alerts/monitor.

**Expected:** Changed delays notify affected users; same value no repeat; zero reset produces updated-time context; other sessions untouched.

**Actual / result / evidence:** Not run — complete during execution.

<a id="n-05"></a>
## N-05 — Cancel recipient filtering

**Setup/accounts:** Fresh clone with active/completed/cancelled rows.
**Method:** Browser

**Steps:**

1. Cancel session.
2. Inspect private recipient lists.

**Expected:** SESSION_CANCELLED for affected active patients; completed/already-cancelled rows not newly cancelled/notified as waiting.

**Actual / result / evidence:** Not run — complete during execution.

<a id="n-06"></a>
## N-06 — Read / cross-tab / ownership

**Setup/accounts:** Two same-account tabs; new unread test alert.
**Method:** Browser + fixture

**Steps:**

1. Mark only new test alert read.
2. Inspect drawer/bell/recent list in both; use fixture for foreign ID.

**Expected:** Counts/read states synchronize, owned read idempotent; foreign/missing notification 404.

**Actual / result / evidence:** Not run — complete during execution.

<a id="n-07"></a>
## N-07 — Recent and latest-50 history

**Setup/accounts:** Read/unread history; large-history fixture.
**Method:** Browser + fixture

**Steps:**

1. Reload dashboard and inspect newest three/time/link.
2. Inspect drawer latest 50 and total unread.

**Expected:** Read history retained; initial history no toast replay; total unread can exceed latest-50 unread; no private bodies in localStorage.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-01"></a>
## C-01 — Waiting / session start only

**Setup/accounts:** S1 ONLINE BOOKED.
**Method:** Browser

**Steps:**

1. Open chat before call.
2. Start session without call; attempt send.

**Expected:** Waiting label/history eligibility; Send disabled and backend rejects send; start alone does not activate appointment chat.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-02"></a>
## C-02 — Bidirectional saved messages

**Setup/accounts:** Active S1; independent patient/doctor profiles.
**Method:** Browser

**Steps:**

1. Send synthetic message/reply.
2. Observe pending to saved timestamp in both; refresh history.

**Expected:** Same saved rows, no duplicate echoes, authorized history retained, unrelated chat unchanged.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-03"></a>
## C-03 — Blank and character boundaries

**Setup/accounts:** Active synthetic chat.
**Method:** Browser + fixture

**Steps:**

1. Try whitespace; send exactly 1000 ordinary characters.
2. Test 1001 through controlled server fixture.

**Expected:** Blank blocked, 1000 accepted, UI maxLength/count; server rejects oversize. Limit is UTF-16 code units.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-04"></a>
## C-04 — Plain text

**Setup/accounts:** Active synthetic chat.
**Method:** Browser

**Steps:**

1. Send harmless literal <b>synthetic</b> and quote/ampersand samples.
2. Inspect both views.

**Expected:** Literal text, no HTML interpretation; names/avatars/times readable.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-05"></a>
## C-05 — Typing

**Setup/accounts:** Active two-participant chat.
**Method:** Browser

**Steps:**

1. Type without sending, then blur/stop.
2. Observe other participant for more than three seconds.

**Expected:** Other-only transient typing, expiry, no saved typing history or own echo.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-06"></a>
## C-06 — Uncertain delivery / no resend

**Setup/accounts:** Active chat; controlled confirmation fault.
**Method:** Fault injection or chat fixture

**Steps:**

1. Interrupt saved echo and wait beyond eight seconds.
2. Restore and inspect history before retry.

**Expected:** Uncertain label/text retained, no automatic resend. clientId is correlation not durable idempotency; check history first.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-07"></a>
## C-07 — Queue Complete path

**Setup/accounts:** Active S1 saved chat and unsent patient draft.
**Method:** Browser

**Steps:**

1. Doctor uses queue Complete.
2. Observe without reload and attempt further send.

**Expected:** Closed/read-only, input/send blocked, history and mounted draft retained; server rejects send.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-08"></a>
## C-08 — Clinical End & Lock path

**Setup/accounts:** Fresh active S2, synthetic diagnosis and saved chat.
**Method:** Browser

**Steps:**

1. Use clinical End & Lock with existing validation.
2. Check patient history/send.

**Expected:** Independent completion locks chat and retains history; clinical validation unchanged.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-09"></a>
## C-09 — Cancel / no-show history

**Setup/accounts:** Separate ONLINE clones with saved history.
**Method:** Browser

**Steps:**

1. Apply CANCELLED or NO_SHOW.
2. Read owned history and try send/typing.

**Expected:** History readable to assigned participants; send/typing rejected; no active shortcut.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-10"></a>
## C-10 — Pagination / equal timestamps

**Setup/accounts:** Controlled >100-message fixture.
**Method:** Integration/frontend fixture

**Steps:**

1. Load latest then older pages including equal timestamps.
2. Refresh latest after a disconnected gap.

**Expected:** Chronological ID merge, no skipped equal-time rows/duplicates, opaque composite cursor, older gaps retrievable.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-11"></a>
## C-11 — Unsaved clinical draft

**Setup/accounts:** Active S1 selected in doctor Notes.
**Method:** Browser

**Steps:**

1. Enter UNSAVED synthetic diagnosis; Notes to Chat to Notes.
2. Trigger delay/queue refresh, then queue completion.

**Expected:** Draft retained, not implicitly saved; closed editor blocks writes; logout/leaving discards local draft.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-12"></a>
## C-12 — Doctor new-message badge

**Setup/accounts:** Doctor Notes, selected ONLINE appointment.
**Method:** Browser

**Steps:**

1. Patient sends new saved ID; use duplicate echo fixture.
2. Open Chat, switch appointment/account.

**Expected:** Other-participant ID counted once, clear on opening/switch; own messages excluded; local count is not persistent read receipts.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-13"></a>
## C-13 — Private participant/role isolation

**Setup/accounts:** Known synthetic ONLINE ID; unrelated Kamal/Kavindu, manager/admin.
**Method:** Security fixtures

**Steps:**

1. Attempt history/subscribe/send with each unauthorized identity in fixtures.
2. Compare assigned doctor/Amaya.

**Expected:** Unauthorized access denied, physical chat rejected, correct participant access only; no auth values in saved evidence.

**Actual / result / evidence:** Not run — complete during execution.

<a id="c-14"></a>
## C-14 — Shortcut / draft lifecycle

**Setup/accounts:** Active owned ONLINE link.
**Method:** Browser

**Steps:**

1. Open shortcut, refresh, manually close.
2. Try foreign/malformed/completed IDs; compare reconnect with unmount/reload.

**Expected:** Only exact owned active intent auto-opens. Mounted reconnect retains draft; unmount/reload discards. Ordinary refresh does not force manual close open.

**Actual / result / evidence:** Not run — complete during execution.

<a id="sec-01"></a>
## SEC-01 — Ticket purpose / expiry / tamper

**Setup/accounts:** Ticket/access-policy fixtures.
**Method:** Automated fixture

**Steps:**

1. Run WebSocketTicketServiceTest and RealtimeAccessPolicyTest.
2. Inspect blank/tampered/expired/normal-JWT negatives.

**Expected:** Connect-by up to 120 sec capped by login expiry; ticket cannot be REST token; ordinary JWT not connection ticket.

**Actual / result / evidence:** Not run — complete during execution.

<a id="sec-02"></a>
## SEC-02 — Anonymous public allowlist

**Setup/accounts:** Policy fixture/approved synthetic client.
**Method:** Automated fixture

**Steps:**

1. Subscribe anonymously to approved public feeds.
2. Attempt private subscription, public-topic SEND and arbitrary app path.

**Expected:** Public safe feed allowed; private/arbitrary/anonymous publishing denied.

**Actual / result / evidence:** Not run — complete during execution.

<a id="sec-03"></a>
## SEC-03 — Outbound current-account recheck

**Setup/accounts:** Controlled accounts/clock; not shared demo mutation.
**Method:** Automated fixture

**Steps:**

1. Connect/subscribe, then expire/lock/deactivate/must-change actor or change ownership.
2. Attempt existing delivery/new sends.

**Expected:** Existing subscription cannot bypass current policy; private delivery fails closed.

**Actual / result / evidence:** Not run — complete during execution.

<a id="sec-04"></a>
## SEC-04 — Limits / heartbeat / cleanup

**Setup/accounts:** Isolated fixtures, not manual flooding.
**Method:** Automated fixture

**Steps:**

1. Test >15 SEND/sec, 128 subscriptions, duplicate IDs/unsubscribe.
2. Check heartbeat/control and disconnect cleanup.

**Expected:** Limits enforced/reset, unsubscribe releases tracking, disconnect clears records, required control frames deliverable; not a general load test.

**Actual / result / evidence:** Not run — complete during execution.

<a id="sec-05"></a>
## SEC-05 — Lifecycle locking / rollback

**Setup/accounts:** Synthetic transactional fixtures.
**Method:** Automated fixture

**Steps:**

1. Race send against completion/cancel; roll back queue change.
2. Simulate after-commit delivery failure.

**Expected:** No write after committed close; no success broadcast for rollback; committed action not undone by transport failure. No durable outbox claim.

**Actual / result / evidence:** Not run — complete during execution.

<a id="sec-06"></a>
## SEC-06 — Safe payload / encryption

**Setup/accounts:** Synthetic persistence/security fixture.
**Method:** Fixture + safe inspection

**Steps:**

1. Inspect public field names and notification signal shape only.
2. Run existing chat encryption/serialization checks.

**Expected:** Safe tracking only, no public patient/clinical data; signal id/kind; saved chat uses AES-GCM. No key/ciphertext/auth dumps.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-01"></a>
## UI-01 — Dashboard

**Setup/accounts:** Active/terminal/physical/empty owned fixtures.
**Method:** Browser

**Steps:**

1. Compare proposal 01; exercise loading/empty/error/last-known.
2. Use shortcut/drawer and original actions.

**Expected:** Responsive stats/icons, correct active selection, dated recent alerts; no old alert activates consultation.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-02"></a>
## UI-02 — Search and booking

**Setup/accounts:** Available/full/non-OPEN fixtures.
**Method:** Browser

**Steps:**

1. Exercise all filters/reason/clear/book.
2. Compare fees, slot display and confirmation.

**Expected:** Validation and original requests preserved; full/closed booking blocked; correct result; live refresh keeps in-progress reason.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-03"></a>
## UI-03 — Appointment status/type/payment cards

**Setup/accounts:** All six statuses, ONLINE/PHYSICAL, PAID/PENDING.
**Method:** Browser

**Steps:**

1. Inspect cards desktop/mobile.
2. Cancel only eligible booking; open owned online history.

**Expected:** Readable pills/icons/reference, terminal queue treatment, owner action rules unchanged; meaning not color-only.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-04"></a>
## UI-04 — Historical closed-card notice

**Setup/accounts:** Completed row with earlier unread start/delay alert.
**Method:** Browser

**Steps:**

1. Inspect notice and timestamp.
2. Mark it read.

**Expected:** Earlier update / appointment closed context and neutral styling; saved history/read ownership preserved.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-05"></a>
## UI-05 — Doctor layout

**Setup/accounts:** Active ONLINE and PHYSICAL fixtures.
**Method:** Browser

**Steps:**

1. Compare proposal 03 KPIs/serving/Notes/Chat/badge.
2. Use original controls with unsaved draft.

**Expected:** Scoped teal layout, retained editor/validation, no physical chat, no global portal.css takeover.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-06"></a>
## UI-06 — Manager layout

**Setup/accounts:** Loaded monitor on synthetic date.
**Method:** Browser

**Steps:**

1. Compare proposal 04; trigger delay/queue/status from authorized actor.
2. Change date/reload.

**Expected:** Correct derived totals/observed changes; view history resets and excludes private data; no invented persistent audit or moved reception actions.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-07"></a>
## UI-07 — Chat states

**Setup/accounts:** Waiting/active/reconnect/error/closed fixtures.
**Method:** Browser

**Steps:**

1. Compare proposal 05 context/avatars/times/typing/count/composer.
2. Exercise states/errors.

**Expected:** Consistent typography/full-width form; truthful disabled/state UI. Embedded card/tab is documented adaptation.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-08"></a>
## UI-08 — Drawer and toast keyboard access

**Setup/accounts:** Patient with synthetic unread alert.
**Method:** Browser

**Steps:**

1. Open bell with keyboard; Tab within drawer, Escape, reopen/overlay close.
2. Use read/link actions.

**Expected:** Labelled dialog/focus containment/return; readable icon/color accents, no history toast replay.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-09"></a>
## UI-09 — Five-page responsive review

**Setup/accounts:** 390px and 1100px; three role profiles.
**Method:** Browser

**Steps:**

1. Inspect dashboard/search/appointments+chat/doctor/manager.
2. Check header/controls/focus and table scrollers; restore viewport.

**Expected:** No page-wide overflow/clipped controls/composer overlap; tables may scroll within wrappers; record actual widths/screenshots.

**Actual / result / evidence:** Not run — complete during execution.

<a id="ui-10"></a>
## UI-10 — Leader visual acceptance

**Setup/accounts:** Original boards/current screenshots.
**Method:** Review

**Steps:**

1. Review entry points/state hierarchy/adaptations.
2. Record leader revisions/acceptance and Member 5 placement.

**Expected:** No false pixel-perfect/standalone-chat/persistent-audit/read-receipt/reception/home redesign claim.

**Actual / result / evidence:** Not run — complete during execution.

<a id="host-01"></a>
## HOST-01 — Local HTTP

**Setup/accounts:** Local 3000/8080.
**Method:** Browser

**Steps:**

1. Run public preflight with --allow-local-http --probe-upgrade.
2. Check browser/private flow separately.

**Expected:** HTTP/101 may pass; secureUpgradeVerified=false/fullHostedVerificationPassed=false. No hosted pass inferred.

**Actual / result / evidence:** Not run — complete during execution.

<a id="host-02"></a>
## HOST-02 — Hosted HTTPS/WSS

**Setup/accounts:** Reviewed deployed URLs/commits/accounts; one backend instance.
**Method:** Hosted browser

**Steps:**

1. Follow hosted runbook for actual wss/101/STOMP/private flows.
2. Check exact origin, Secure/HttpOnly, reconnect/logout.

**Expected:** Actual hosted evidence, no mixed content/auth export. Blocked until deployment approved; preflight alone insufficient.

**Actual / result / evidence:** Not run — complete during execution.

<a id="host-03"></a>
## HOST-03 — Production / CI / Docker

**Setup/accounts:** Reviewed isolated checkout or dev stopped.
**Method:** Build/CI

**Steps:**

1. Run full build and approved CI/container checks; retain safe logs.
2. Restart dev afterward.

**Expected:** No full pass inferred from compile/types/pages; previous EPERM remains open until packaging succeeds; remote/container need actual runs.

**Actual / result / evidence:** Not run — complete during execution.

<a id="clean-01"></a>
## CLEAN-01 — Synthetic cleanup

**Setup/accounts:** Fixture IDs recorded for each branch.
**Method:** Browser

**Steps:**

1. Complete/cancel only new bookings/session via normal actions; read only test alerts.
2. Record retained audit/diagnosis/messages, sign out, restore network/viewport.

**Expected:** No original seed mutation/key/schema reset or abandoned active tests; safe evidence without credentials/JWT/tickets/cookies/HAR.

**Actual / result / evidence:** Not run — complete during execution.
