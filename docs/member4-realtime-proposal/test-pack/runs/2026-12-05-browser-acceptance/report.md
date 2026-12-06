# Member4 browser acceptance follow-up

Executed **5–6 December2026 (Asia/Colombo)** against local3000/8080, branch `Supun-Jayawardana`, source `2404527`. Finalised6 December. No application source changes, commits, push, merge or deployment performed by this test run.

**Cumulative acceptance: 39 Pass, 15 Partial, 3 Fail, 6 Blocked;63 cases.** This combines explicitly retained baseline evidence with the new observations. It does not mean63 cases were freshly executed, nor that all Member4 work is accepted. [Per-case record](case-results.md) and [JSON](case-results.json) disclose method/evidence/result changes. Original [26/30/6/1 baseline](../2026-12-05-2b45ae2/report.md) is unchanged.

## Confirmed failures and owner coordination

| Finding | Actual behaviour / impact | Next owner / retest |
| --- | --- | --- |
| **BA01 — WS-03 restart recovery** | Patient paused sends, kept draft and recovered without reload. Edge doctor/manager cleared identity and remained unavailable until manual reload; that reload restored valid identity/connection during the test. Automatic recovery failed across roles. | **Member4**, coordinate auth with1. Reproduce with timestamped REST statuses and sanitized broker errors, then explain proposed fix before implementation. Do not infer token expiry/root cause from this observation. Repeat three-role stop/restart, isolated outage and logout after accepted fix. |
| **BA02 — UI-05 staff presentation** | Enabled inactive Chat text is white on almost-white (`rgb(241,246,249)`, opacity1), confirmed by computed styles/screenshots. CANCELLED doctor session still says Now Serving4 and Active Bookings2 although both remaining rows are completed; manager correctly hides serving and waiting0. | **Member4** scoped tab/serving presentation; **Member2** owns DTO activeBookings semantics (currently every non-CANCELLED row). Agree label/count policy; preserve clinical editor/drafts. |
| **BA03 — N-05 terminal cancellation filtering** | Doctor No-Show correctly closed Dilani's chat first. Later manager session cancellation changed NO_SHOW to CANCELLED and issued that terminal patient one new cancellation alert. Completed Amaya/Kamal stayed completed with no cancellation alerts; active Saman correctly cancelled/notified. | **Member2 + Member4**. `ChannelSessionService.cancelSession` excludes only COMPLETED/CANCELLED; recipient list derives from changed rows. Confirm terminal NO_SHOW preservation with leader, then test owner mutation, recipient filtering/history/delivery together. |

These failures supersede earlier broad “no local gap remains” language. Member4's accepted implementation has been delivered, but **local acceptance needs correction/retest before sign-off**. Hosted WSS is also still unverified.

## Newly exercised checks

- Actual independent patient/doctor browser send/reply, literal text, typing in both directions, doctor live badge and read-only saved history. Waiting chat stayed locked after Start Session alone; Call Next activated it.
- Actual Queue Complete and clinical End & Lock (including required diagnosis/confirmation). Mounted patient drafts and unsaved doctor diagnosis survived prescribed transitions; live owned reads/negative socket sends corroborated closure and no implicit clinical save.
- Actual No-Show with saved history, then owner API session cancellation with live patient update/history lock/shortcut removal. Session cancellation's terminal-recipient defect is recorded above.
- Browser bookings issued numbers1/2, slots2→1→0, references/status/payment; actual patient cancel retained fixed numbers and zero issuable numbers. Account switch removed prior confirmation/reason. SCHEDULED booking disabled.
- Actual browser application WebSocket101 (HMR excluded). Patient five chat reopen cycles produced no duplicate reply; same-patient stable socket/subscription count for all route cycles remains partial.
- Actual normal backend stop/restart with all three role profiles, including stale labels/send pause/draft preservation; observed cross-role recovery failure rather than calling this a pass.
- Actual JavaScript-disabled login: disabled credential controls and noscript explanation. Restored scripts/reloaded to enabled fields; no credentials were submitted in the no-script state.
- Drawer keyboard focus wrap, Escape/focus return and overlay dismissal. Live toast keyboard-dismiss remains unverified.
- Five page groups at390/1100 with screenshots and overflow measurements. Nested staff tables scroll internally; mobile composer fits. Full focus/soft-keyboard and every status/width combination remain partial, not pixel-perfect leader acceptance.

## Remaining partial and blocked checks

**Blocked:** WS-02 isolated patient socket outage (DevTools Offline did not demonstrate existing socket closure); WS-04 selective snapshot GET failure with socket alive (reliable rule/fault setup not completed); Q-07 fresh physical reception ARRIVED workflow missing; UI-10 leader visual acceptance; HOST-02 approved hosted HTTPS/WSS; HOST-03 full production packaging/Linux/Docker/remote CI evidence. No new production build was run here; previous Windows EPERM/container limitations remain.

**Partial:** dashboard/search error/filter/reason-refresh matrix; every patient status/type/payment combination at both widths; toast keyboard dismissal; manual-close/refresh shortcut matrix; same-patient socket/subscription counts across route cycles; simultaneous all-recipient three-away/call inspection; full physical online-notification comparison; fresh End Session/invalid transitions; true concurrent database send-vs-close race. Full per-case boundaries are in the result table. Baseline automated expiry/security/history/uncertain-delivery tests remain prior evidence, not newly rerun suites.

## Fixture and cleanup record

Fresh ONLINE sessions on2026-12-09: main10:00–11:00 fee111/cap4; booking12:00–12:45 fee112/cap2; scheduled14:00–14:30 fee113/cap1. IDs and final states: [fixtures and cleanup](evidence/fixtures-and-cleanup.json). Demo patients Amaya/Kamal/Dilani/Saman and assigned doctor Asanka/manager used; existing demo passwords and original seed appointment/session business states were not changed.

All three sessions are now CANCELLED/terminal through normal owner APIs. Main completed consultations remain completed; saved synthetic diagnosis/messages/audit retained. Only generated alerts for these session IDs were marked read. No raw SQL or encryption/schema change. Browser scripts/network/blocking restored, viewport reset, internal browser signed out/fields cleared, our Edge test tab and InPrivate window closed, user's other tabs preserved. [Cleanup notes](evidence/browser-cleanup.txt), [settings](evidence/fault-settings-restored.txt).

## Evidence quality and limits

Archived DOM/native text, screenshots, transport metadata, computed tab style, safe live assertions and fixture IDs are in [evidence](evidence/). No HAR, cookies, JWT, ticket, authentication frames or environment values exported. [Runner notes](runner-observations.md) distinguish direct observations from empty native AX exports; those empty files are omitted. Screenshot filenames are actual captured page states, not new design proposals. [Manifest](evidence-manifest.json) records sizes/SHA256.

No new feature/fix has been implemented under this acceptance request. Explain files/code/behaviour for BA01/BA02 and coordinate BA03 before acceptance and implementation. Further commits remain subject to the user's normal review of titles/splits; no push/deployment.
