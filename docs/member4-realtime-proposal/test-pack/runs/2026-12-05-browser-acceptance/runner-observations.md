# Runner observations and evidence limitations

Executed5 December and finalised6 December2026, Asia/Colombo, baseline2404527.

These are disclosed operator observations from the live tool session, not a replacement for source screenshots or an automated assertion log.

- Independent browser composers saved Amaya's literal markup/quote text and the doctor's reply. Other-party typing was observed in both views and cleared without saving a typing row.
- Doctor Notes held `UNSAVED synthetic acceptance draft`. Notes→Chat→Notes and delay9 refresh preserved it. Queue Complete retained the local draft with closed-unsaved notice; owned clinical read independently confirmed it was not saved.
- New patient message while Notes open changed doctor Chat badge to1; opening Chat cleared it.
- Clinical End & Lock first rejected empty diagnosis, then accepted the synthetic diagnosis through the existing confirmation dialog. Kamal patient view became read-only with draft retained. The separate saved history/write-negative check corroborates closure.
- Stop/restart: patient recovered automatically; Edge doctor/manager remained signed out/unavailable until manual reload. Manual reload restored valid identity in the same profiles during that test. Root cause needs controlled reproduction; no specific authentication defect is established. Later overnight expiry is a separate observation and does not prove the restart cause.

Several native AX exports contained only an object-replacement character/empty text (14 or23bytes). Those files were omitted from archived evidence, not cited as proof. Omitted filenames:
- `clinical-diagnosis-validation.txt`
- `doctor-badge-and-unsaved.txt`
- `doctor-chat-first-message.txt`
- `doctor-observed-patient-typing.txt`
- `doctor-sent-reply.txt`
- `draft-after-delay-refresh.txt`
- `draft-after-notes-chat-notes.txt`
- `queue-complete-doctor-draft.txt`

Some filenames include “recovered” from an intended checkpoint while their contents actually show failure. Interpret actual text and final results, not filenames. Original observations.json predates the finished result table; case-results.json is authoritative.
