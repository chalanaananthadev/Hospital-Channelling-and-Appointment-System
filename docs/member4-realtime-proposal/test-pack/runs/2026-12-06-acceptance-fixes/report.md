# Accepted Member4 fixes: verification follow-up

**6 December2026, Asia/Colombo.** Supun accepted the explained three fixes and authorized local commits. Tested on local3000/8080 and PostgreSQL; branch `Supun-Jayawardana`. Code commits: `99cefbb` (recovery), `c52a7a7` (doctor UI), `4de901b` (terminal cancellation). No push, merge or deployment.

**All three recorded failures passed their focused retests.** Cumulative63-case status: **42 Pass,15 Partial,0 Fail,6 Blocked**. These totals retain earlier evidence for unchanged cases; they are not63 fresh browser passes. [Results](case-results.md), [JSON](case-results.json). The [earlier failing run](../2026-12-05-browser-acceptance/report.md) is preserved unchanged.

## What changed and why

1. RealtimeConnection no longer invents HTTP403 for every STOMP ERROR. Generic broker failure stops the transport, retains the same identity/listeners, rechecks the session and obtains a fresh ticket. Three broker failures within60seconds pause automatic recovery with a manual Retry control. Confirmed REST401/403 still clear private identity. Login-expiry tracking now belongs to the identity and survives transport cleanup; logout/account changes clear it. Existing shared provider API remains compatible.
2. Doctor Notes/Chat uses explicit dark inactive text and keyboard focus outline. Serving display requires IN_PROGRESS and a current consultation. Active KPI counts unresolved queue entries and is0 for terminal sessions. Existing `totalActiveBookings` DTO remains unchanged for other consumers; its session-list label is clarified as retained bookings. Clinical pad mounting/write rules are preserved.
3. Session cancellation changes only BOOKED/ARRIVED/IN_CONSULTATION. NO_SHOW/COMPLETED/previously CANCELLED keep their history and are excluded from newly affected recipients. Existing locking/event/audit contracts remain; NotificationService itself did not need a code change. Member2 owner-service integration is clearly commented and tested.

## Actual verification

| Check | Actual result |
| --- | --- |
| Frontend complete existing test files | **119 passed**,0failed/skipped, including41 realtime lifecycle tests and three new presentation/retry checks |
| Backend complete suite | **181 passed**,0failures/errors/skips; three additional service/notification/chat regression cases |
| TypeScript | No-emit passed; repeated with incremental cache disabled after frontend cache regeneration |
| Generic broker regression | New test failed on old handling (`error` instead of `reconnecting`), then passed after fix. Checked bounded rejection/manual resume, original expiry during unavailable session checks, fresh session/tickets/listeners, stale callbacks and logout cancellation |
| WS03 actual browser restart | Independent IAB patient, Edge normal doctor, Edge InPrivate manager all mounted. Real VS Code backend stop; patient reconnecting/send-disabled, draft retained and both staff identities present. Same command restarted. All three returned connected without reload, identities/date/queue retained; patient draft unchanged, send enabled, history still exactly1saved message. No automatic resend |
| UI05 actual browser | Both inactive tab colours confirmed; Tab focus outline observed. CANCELLED selected session: active0/serving—/completed1/no-show1.390px viewport had no page-wide overflow; screenshot inspected |
| N05 live PostgreSQL/API/STOMP | Completed and no-show preserved/not notified; active/booked cancelled/notified once. Three owned histories readable/locked; terminal writes rejected. Mounted patient updated live; doctor/manager terminal snapshots correct |

Fresh fixture date2026-12-10, ONLINE10:00–11:00, fee114/cap4. [Safe fixture IDs/checks](evidence/live-fixture-and-checks.json). Used existing fictional demo accounts; no shared password, key, schema or original seed appointment/session business states changed.

## Boundaries and cleanup

The older restart failure's exact broker/network trigger remains unproven. Source review and a failing-before/passing-after regression establish the unsafe error-classification path; this fresh actual three-role restart establishes the corrected run passed. No claim that every possible outage/security failure was reproduced in browsers. Forced generic broker errors, retry limit and expiry faults use deterministic fixtures; no raw auth frames or private medical data exported.

The first new chat test needed its owner-service bean/repository response wired into the test fixture. Mockito dynamic agent attachment stalled under this environment; preloading the existing Mockito5.14.2 agent allowed the full181 suite to complete. This was a test command option, not a production/POM change. The initial incomplete run is not a pass.

A second frontend dev process briefly used the same cache; it was stopped. The original frontend was stopped in VS Code, `.next` moved to a verified workspace backup, and the frontend restarted in the existing VS Code terminal. Application source unchanged by that repair; no additional dev/build process remains. No full production packaging pass claimed.

Fresh session now CANCELLED/terminal; only its alerts marked read, saved synthetic messages/clinical/audit history retained. All test actors explicitly signed out; only our Edge tab/InPrivate window closed, existing user tabs preserved; IAB fields cleared and viewport restored. Original3000/8080 left running.

Remaining15Partial/6Blocked cases retain their original limits: hosted HTTPS/WSS, production packaging/Linux/Docker/remote CI, missing reception ARRIVED flow, leader visual sign-off, isolated actual patient transport interruption, selective browser REST fault and remaining detailed UI/concurrency matrices. Accepted local fixes are complete; full CriteriaF/production sign-off is still pending. Historical NO_SHOW rows already changed by earlier operations were not automatically rewritten.
