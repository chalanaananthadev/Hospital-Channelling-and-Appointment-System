# Member 4 realtime UI proposal for leader acceptance

Supun Jayawardana proposes the following UI additions for Criteria F: secure WebSockets, live queues, remaining slots, private consultation chat and targeted notifications. The visual direction has been approved by Supun; **group leader acceptance is pending**. The images are design concepts, not implemented screens.

| Review detail | Value |
| --- | --- |
| Prepared | 4 December 2026 |
| Owner | Supun Jayawardana, Member 4 |
| Review requested from | Chalana Anantha, group leader |
| Development branch | `Supun-Jayawardana` |
| Integration branch | `test` |
| Hosted release branch | `main` |
| Reviewed code baseline | `2082969` |

## Implementation tracking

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

No application code is changed by this proposal package. No pull request or hosting change is included. On acceptance, implement on `Supun-Jayawardana`, synchronize from `origin/test`, and submit changes to `test` for review.
