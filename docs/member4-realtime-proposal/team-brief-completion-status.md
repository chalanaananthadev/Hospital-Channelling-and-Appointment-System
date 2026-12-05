# Final local handoff: brief coverage and team ownership

Finalised on **5 December 2026 (Asia/Colombo)** at Supun's request to commit the accepted work and identify remaining requirements by member. Development branch: `Supun-Jayawardana`; integration branch: `test`; hosted release branch: `main`. Local commits do not imply push, PR acceptance, merge or deployment.

Sources: the supplied **MediChannel Project Delegation & Architecture Guide**, section2/pages1–3, and the full hospital brief supplied as pasted text, sections1–9.1. Member assignments below follow the delegation guide. The full brief establishes the required behaviour; documents are not authorization to change another member's code or deploy.

**Review boundary:** findings describe this local checkout and its tested baseline/follow-up. Other members may have implementation on unmerged branches. “Missing” means no corresponding working implementation was established here, not a claim about a person's effort. Leader should reconcile with current `test` and PRs before assigning new work.

## Has Member4 completed everything?

**Local feature implementation: complete for the accepted scope. Full CriteriaF/production sign-off: pending.**

The secured STOMP foundation, RT01/02/03/04, five accepted UI areas and patients-before-me count are delivered and locally tested. No currently identified Member4 local feature gap remains from this review. However the guide expressly requires production **wss://**: hosted deployment verification has not happened. Remaining formal browser acceptance cases, leader acceptance and team integration also prevent an unconditional “100% complete” claim.

| Member4 deliverable | Implementation | Verification / remaining acceptance |
| --- | --- | --- |
| Secured Spring STOMP and shared frontend connection | Delivered | Short-lived purpose-specific tickets minted using authenticated login JWT; per-subscribe/send/outbound policy, expiry/account checks, heartbeats, limits and cleanup tested. Leader should accept ticket handoff interpretation instead of literal browser reuse of the HttpOnly login token. |
| RT01 live queue across patient/doctor/manager | Delivered | Local updates and monitor tested; private patients-before-me count now implemented, including physical readiness/out-of-order calls. Reception owner must integrate actual ARRIVED operation. |
| RT02 live availability | Delivered | PostgreSQL concurrent last-number201/409, booking/cancellation refresh and no number reuse verified. BR03 explicitly says never reuse; cancellation need not increase remaining issuable numbers. |
| RT03 consultation chat | Delivered | Private ONLINE participants, typing,1000-character limit, AES-GCM persistence/history, both completion paths, unsaved clinical drafts and read-only state verified by disclosed browser/API/fixture methods. Remaining browser edge cases are listed in the execution record. |
| RT04 targeted alerts | Delivered | Called/three-away/delay/cancel/start, owned history/read, cross-tab sync, drawer/toast/card/shortcut integration tested with stated boundaries. |
| Accepted UI and reusable team foundation | Delivered | Five scoped screen groups, embedded chat, shared provider/hooks/events and responsive styling. Optional home redesign remains outside Member4. Leader visual acceptance pending. |
| Local HTTP/WS and restart/reconnect | Verified locally | Normal3000/8080 now confirmed after user's restart; physical example serving3/own4/count1. Preview outage/restart retained last-known count then recovered without reload. |
| Production HTTPS/WSS | Prepared, **not verified** | Configuration, Docker/CI changes and probe/runbook supplied. Actual approved live URL/browser wss/STOMP/private routing/cookie/origin/reconnect evidence still required jointly with Member1. |
| Final test/report/viva contribution | Evidence delivered, acceptance partial | Latest178 backend/110 frontend plus18 live assertions pass; earlier hosted-tool15 passes. Original63-case record remains26Pass/30Partial/6Blocked/1Not run; follow-up adds stronger count/restart evidence but does not retroactively relabel all baseline cases. Complete remaining steps with leader. |

## Outstanding work by assigned member

| Member / guide scope | Status in reviewed checkout | Missing, incorrect or unverified work | Coordination |
| --- | --- | --- | --- |
| **Member1 — leader: architecture, security, caching, infrastructure; Criteria C/D/I** | Core foundation implemented; release acceptance incomplete | **Release blocker:** tracked `.env.example` has usable-format AES/HMAC/JWT material and non-placeholder passwords. Confirm active use, remove tracked secrets, plan affected rotations/encrypted-data migration and history handling. Registration stack-trace logging must be removed/reviewed. Verify deployed HTTPS, Secure cookie, exact origins, database ciphertext submission evidence, Docker/Linux packaging and remote CI. Final hosted URLs/configuration/retention and contributor/PR verification remain open. | Member3 owns registration form; Member1 reviews its security. Member4 supplies realtime configuration/tests and hosted WSS acceptance. Do not rotate AES blindly or assume deleting current lines removes Git history. |
| **Member2 — catalog, sessions, doctor consultations; Criteria A/B/G** | Principal APIs, queue and clinical workflows implemented and locally exercised | Catalog/session management UI is rendered under `/admin`; normal MANAGER cannot reach it through `/manager`. Final manager access/route placement needs resolution. Complete remaining whole-system scheduling/doctor validation acceptance cases; no additional missing clinical-authoring feature was established by this review. | Joint route fix with Member5. Preserve clinical validation, mounted drafts and shared session-first lifecycle lock when integrating chat/reception. |
| **Member3 — public search, patient forms/booking/post-visit; Criteria B/E/G** | Core search/booking implemented; required rules/features incomplete | **Confirmed BR07 defect:** cancellation ignores unpaid status and3-hour cutoff; new within90-minute cancellation returned200. Patient summary/prescription read/print UI is Coming Soon despite owned read API; patient rating/comment submission missing. Own profile management required by full brief is missing (patient-area ownership follows this slice; leader confirm). Explicit upcoming/past organization incomplete. Registration form lacks safe native POST/hydration handling. Exact booking cutoff boundary tests/complete search combinations still need acceptance. | Security fixes reviewed with Member1; use Member2's owned consultation read endpoint. Backend booking reference/number/display fixes already delivered; do not list them as still missing. |
| **Member4 — realtime/WebSockets; Criteria F** | **Local implementation delivered** | No identified local feature gap after patients-before-me addition. **Still pending:** approved hosted WSS verification, remaining formal browser/visual cases and leader integration/sign-off. Do not claim full CriteriaF complete before production requirement passes. | Coordinate hosting with Member1, queue lifecycle with Member2, patient cards with Member3 and ARRIVED refresh bridge with Member5. |
| **Member5 — reception/admin/analytics/reports; Criteria B/G/H/J/K** | Monitor foundation available; principal assigned business workflows missing here | Reception today's search/check-in ARRIVED, recording payments CASH/CARD, walk-in booking; admin staff creation/search/activate/deactivate/self-protection/reset/must-change management; admin audit viewer; notice publishing and feedback moderation; backend SQL/JPA daily appointments/type/no-show/revenue/top-doctors/ratings reports. Account-change audit events depend on missing admin operations. | Admin portal belongs to **Member5**, not Member1. Immutable audit/security foundation exists from Member1. Operational monitor/client-derived totals from Member4 are reusable support, not the required reception workflow or SQL/JPA reports. |
| **Member5 coordinates; all members contribute final submission** | Local Markdown/tests/evidence exist; final submission not established | Final4k–6k group PDF, updated executed test table, screenshots/security evidence, role manuals/contributions/reflection, slides PDF,8–10-minute backup recording and peer forms were not supplied/verified as finished artifacts. | Leader approves final submission; each member supplies their section, demonstration and viva preparation. “Not verified” is not proof the artifact does not exist elsewhere. |

Registration native-form risk is source-reviewed; no real credentials were submitted without JavaScript. Existing registration debug lines log existence booleans, not a demonstrated email/NIC value leak, but `printStackTrace` still violates the brief. Do not overstate the evidence.

## What to do next, in order

1. **Leader/security owner:** address tracked secret material and production logging/form risks before publishing. Preserve decryption of existing records during any key migration.
2. **Members2+5:** agree manager/admin routes and finish reception/admin/reporting ownership integration. Member5 ARRIVED mutations must publish the existing session refresh after commit.
3. **Member3:** correct BR07 with paid/unpaid/exact-cutoff tests, then finish patient post-visit/profile/feedback flows and registration guard. Do not change permanent appointment-number rules to compensate for cancellations.
4. **Members1+4:** verify Linux/Docker/remote CI build, then approved staging HTTPS/WSS and private destination/reconnect behaviour. No deployment has been authorized by this handoff.
5. **All members:** finish remaining execution cases, independent-profile physical/online demonstration, leader UI acceptance and final submission artifacts. Use actual Pass/Partial/Blocked results rather than converting a test plan into passes.

## Evidence and delivery links

- [Whole-system criteria comparison](whole-system-criteria-review.md): every major brief area and business/realtime rule.
- [Original63-case actual run](test-pack/runs/2026-12-05-2b45ae2/report.md): baseline boundaries and reproduced defects.
- [Patients-before-me implementation](patients-before-me-implementation.md) and [follow-up execution](test-pack/runs/2026-12-05-patients-before-me/report.md):13 new backend tests,12 new frontend tests,18 live API assertions, actual preview disconnect/recovery and normal-port restart evidence.
- [Integration guide](integration-guide.md), [insertion map](integration-map.md) and [tracker](member4-implementation-tracker.md): reusable contracts, source changes and ordered local commits.
- [Hosted WSS runbook](hosted-wss-verification.md): prepared checks still requiring an approved live environment.

No external message was sent to the leader. Review locally, then handle push/PR/merge/deployment as separate authorized actions. Existing tests and source audit establish evidence, not a guarantee about unreviewed remote branches or final assessment marks.
