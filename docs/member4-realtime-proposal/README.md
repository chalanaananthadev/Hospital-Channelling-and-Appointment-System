# Member 4 realtime UI proposal for leader acceptance

**Latest6 December2026:** all three accepted local corrections are implemented and passed focused retests: [verified fixes](test-pack/runs/2026-12-06-acceptance-fixes/report.md) and [file/block explanation](acceptance-fixes.md). Cumulative42Pass/15Partial/0Fail/6Blocked retains disclosed earlier evidence. The prior failure narrative below records the earlier checkpoint; it is superseded for BA01/BA02/BA03 by this accepted-fix follow-up. Hosted WSS, remaining acceptance and leader sign-off remain pending. Local commits only; no push/deployment.

Supun Jayawardana proposes the following UI additions for Criteria F: secure WebSockets, live queues, remaining slots, private consultation chat and targeted notifications. The visual direction has been approved by Supun; **group leader acceptance is pending**. The images are the original design concepts. Blocks 1–9 now provide the realtime implementation; the 4–5 December review found a partial visual match and follow-up defects.

| Review detail | Value |
| --- | --- |
| Prepared | 4 December 2026 |
| Owner | Supun Jayawardana, Member 4 |
| Review requested from | Chalana Anantha, group leader |
| Development branch | `Supun-Jayawardana` |
| Integration branch | `test` |
| Hosted release branch | `main` |
| Reviewed code baseline | `2082969` |

## Final local delivery status

[Final team ownership/completion map](team-brief-completion-status.md) identifies missing requirements by the delegation guide. Member4 implementation is delivered; the [5–6 December acceptance follow-up](test-pack/runs/2026-12-05-browser-acceptance/report.md) recorded local recovery/UI/terminal-recipient defects; the accepted6 December fixes resolve those defects. Hosted WSS and remaining formal acceptance are pending. [Patients-before-me delivery](patients-before-me-implementation.md) includes normal3000/8080 verification after restart. The final handoff and tracker record the approved local commits; no push/deployment.

## Implementation tracking

[Demo-account test pack](test-pack/README.md): setup/accounts, quick demonstration order, 63 detailed WebSocket/status/UI cases and a separate execution record. Blank new-run templates remain Not run; actual baseline and follow-up results are linked in the pack and are not all passes.

[Five-screen UI alignment](five-screen-ui-alignment.md) records Supun's subsequent request to finish all approved screens, shared presentation changes, adaptations and the current verification checkpoint. These changes are delivered as approved local commits recorded in the tracker.

[UI Block 1 implementation and verification](ui-block1-implementation.md) records the accepted dashboard shortcut/recent-alert delivery, scoped styling, integration points and remaining UI gaps. Supun subsequently approved three separate local commits, recorded in the tracker; no push or deployment is included.

[Accepted walkthrough corrections](walkthrough-fixes.md) explains the login safety, doctor serving placeholder and booking response fixes accepted on 5 December, with current verification limits.

[Leader handoff](leader-handoff.md), [local walkthrough and verification](local-walkthrough-review.md), and [actual UI versus the five proposals](ui-proposal-comparison.md) record the current review against source `77a6a86`. Local functional checks passed, but UI corrections, owner decisions and hosted verification remain. These review documents are prepared locally, not sent to the leader.

[Member 4 implementation tracker](member4-implementation-tracker.md) records accepted changes, their purpose, affected files and verification results.

[Team integration guide](integration-guide.md) explains shared hooks, components and the backend refresh bridge. [Integration map](integration-map.md) identifies the Member 4 changes inside existing member-owned files.

[Local and hosted WSS verification runbook](hosted-wss-verification.md) documents the prepared Block 9 Docker/build settings, public preflight script and the hosted checks still pending review. Preparation does not indicate a deployment or hosted verification pass.

## Five proposals within Member 4 scope

| Proposal | Member 4 additions | Requirement |
| --- | --- | --- |
| [Patient dashboard and doctor search](images/01-patient-dashboard-and-search.png) | Private alert summary, active consultation shortcut, live remaining slots and availability states | RT-02, RT-04; entry to RT-03 |
| [My Appointments](images/02-my-appointments.png) | Live Now Serving, relevant session alerts, online chat entry and completed-visit state | RT-01, RT-03, RT-04 |
| [Doctor workspace](images/03-doctor-workspace.png) | Live queue/counters, connection status and online-only Chat tab beside the existing clinical editor | RT-01, RT-03 |
| [Manager operational monitor](images/04-manager-monitor.png) | Serving numbers, waiting counts, remaining capacity, delay/cancellation status; integration with Member 5 | RT-01, RT-02; operational support for RT-04 |
| [Chat and notification states](images/05-chat-and-notification-states.png) | Private text chat, typing, message limit, start/finish access rules, notification drawer and reconnection states | RT-03, RT-04 |

The layouts modernize the presentation of the affected pages. They do not transfer ownership of booking, clinical notes, catalog management or reception to Member 4. Existing actions, validation and access rules remain authoritative.

[View the five full-size proposals](visual-proposals.md). [Review scope, integration and acceptance checks](implementation-scope.md).

## Optional home page proposal outside Member 4 scope

The [home/index design](optional/home-page.md) is a separate, optional visual suggestion. It retains the existing hospital announcements and opening hours. **It is not a Member 4 deliverable or dependency and is excluded from the five proposals above.** Implementation would require separate agreement with the relevant page/announcement owners. The shared signed-in notification bell remains a Member 4 component wherever it is mounted.

## Decision requested from the leader

- [ ] Accept the five Member 4 proposals, subject to the existing business and security rules.
- [ ] Agree with Member 5 where the operational monitor will be mounted; the current `/manager` route is a placeholder.
- [ ] Accept new reusable components, hooks and scoped styles with small reviewed integration edits to shared pages.
- [ ] Review the WebSocket authentication approach with Member 1 before implementation.
- [ ] Defer the optional home-page visual refresh, or approve it separately with its owner.

Leader decision: **Pending**  
Required revisions: **To be recorded by the leader**

The original proposal package did not change application code. Subsequent accepted Blocks 1–9 and the three walkthrough corrections are recorded in the tracker and local commits. The review/handoff package is committed separately as documentation/evidence only, with Supun's approval. No push, merge or deployment is included. Before team integration, compare with the latest `origin/test`, review the findings and agree the remaining UI work. The original security-proposal decision above now requires review of the implemented ticket-based approach rather than approval to begin implementation.
