# Patients-before-me verification — 5 December 2026

Accepted addition over `2b45ae2`, delivered in the approved local commit split in the tracker. This is a **separate follow-up run**; the original63-case baseline results are historical and have not been retroactively changed.

| Check | Actual result / method | Evidence |
| --- | --- | --- |
| Backend suite | **178 passed**,0 failures/errors/skips; includes13 new queue tests | [Suite/test results](evidence/backend-test-results.json) |
| Combined frontend suite | **110 passed**,0 failures/skips; includes12 new queue tests | [Test log](evidence/frontend-tests.log) |
| CI realtime entry | **88 passed**, including new tests via updated npm script | [Command log](evidence/realtime-command.log) |
| TypeScript | No-emit check passed | `node node_modules/typescript/bin/tsc --noEmit --incremental false`; exit0, no diagnostics |
| Real PostgreSQL-backed API | **18 passing assertions** against freshly started current backend | [Live results](evidence/live-results.json) |
| Browser / real backend outage | Passed observed states below | [Browser evidence](#browser-observations) |

Backend unit tests use mocked repositories and are not themselves PostgreSQL integration tests. The real API checks validated the new JPQL projection against the existing PostgreSQL database. All exported evidence excludes keys, passwords, cookies and JWTs.

## Actual coverage

| Scenario | Outcome / boundary |
| --- | --- |
| Fresh OPEN session | Private count explicitlynull; browser no active count |
| Out-of-order call #3 while #1 and #2 waiting | #1's private count1; #4's private count3; browser #4 displayed3 |
| Current appointment | Own count0; progress display covered by frontend test |
| Cancellation / no-show | #4 count3→2→1 in actual API; browser recovered to1 |
| Current consultation completion | #4 count0 while Now Serving remained3; browser correctly says waiting for doctor |
| Terminal appointment/session | Privatenull count; browser active count disappeared after completion/end |
| PHYSICAL, own ARRIVED | Actual current private count matched independently calculated doctor queue and browser showed1; existing fictional seed read only |
| PHYSICAL, own BOOKED; earlier BOOKED vs ARRIVED | Controlled backend/frontend tests passed; no missing reception workflow simulated through raw SQL |
| True zero vs absent/invalid count | Backend serialization plus frontend null/undefined/negative/fraction/string tests passed |
| Batch / privacy | Multiple cards use one scalar batch; no queue query for empty/ineligible owned list; foreign sessions/own row excluded; actual DOCTOR/MANAGER access to patient endpoint403 |
| Public compatibility | Actual public snapshot retained exact6 fields; existing public-only component render passed; count stays private |
| Stale / restart | Stopped owned preview backend8081 while browser mounted; original8080 remained200. Browser showed Reconnecting and Last known count3. Restarted preview; cancelled/marked no-show on fresh fixture; browser recovered to current1 without reload |
| Selective REST failure while socket stays up | Rendered-component fixture verified stale count and Retry action. No selective browser interception executed |
| Logout / responsive | Browser private cards cleared on logout. At viewport390, document scroll width375; count styles fit. Viewport reset |

## Browser observations

- [Unstarted snapshot](evidence/unstarted.txt)
- [Existing physical ARRIVED row](evidence/physical-arrived.txt)
- [Out-of-order count3](evidence/out-of-order-count3.txt)
- [Actual disconnected last-known count3](evidence/disconnected-count3.txt)
- [Recovered current count1](evidence/reconnected-count1.txt)
- [True zero](evidence/true-zero.txt)
- [Closed appointment](evidence/closed.txt)
- [Logout clears rows](evidence/logout.txt)
- [Mobile screenshot](evidence/mobile-count1.jpg)

Test session `14a03778-947e-4c4d-a1c6-061851cf810e` on2026-12-08: #1 no-show, #2 cancelled, #3/#4 completed; session COMPLETED. Generated alerts marked read; audit/history retained. Existing physical seed rows unchanged. Preview3004/8081 stopped, original3000/8080 healthy, browser signed out and viewport reset.

Approved local commits only; no push or deployment. **Normal backend restart is now verified:** [API fields/no-store](evidence/normal-port-restart.json), [browser on3000](evidence/normal-port-browser.txt). Saman physical ARRIVED example shows serving3 / own4 / patients-before1, connected. The user-facing tab was left open for review. Full production packaging/hosted WSS and the existing missing reception workflow are not claimed passed by this block. File-by-file explanation and team contract: [implementation note](../../../patients-before-me-implementation.md).
