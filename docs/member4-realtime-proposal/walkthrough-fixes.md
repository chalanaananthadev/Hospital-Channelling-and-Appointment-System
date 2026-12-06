# Accepted walkthrough corrections — 5 December 2026

Supun accepted the three explained fixes before implementation, then approved four separate local commits for the fixes and documentation. Code checkpoints: 88cc1eb (login), db08ad3 (doctor serving), 6e209ef (booking confirmation). The documentation checkpoint is this commit, recorded in the tracker. This is a small correction block following the local review, not approval for the larger visual redesign. No push, merge or deployment.

## 1 Login safety (AUTH-01)

Files: `frontend/src/app/(public)/login/page.tsx`, `frontend/src/app/api/auth/login/route.ts`.

The original form relied on React's submit handler to prevent native browser submission. Before hydration it could submit using the default GET method. The corrected form explicitly specifies POST to the existing login API, disables both credential inputs and submit until the mounting effect marks the form ready, and guards the handler while not ready/pending. A noscript message explains that JavaScript is needed. Normal login still sends JSON using the existing handler, cookie and redirect behavior.

The API checks Content-Type before reading the body or calling backend authentication. Non-JSON requests receive 415 and no-store rather than falling into JSON parsing and a misleading service-unavailable error. Native form submission is intentionally not a supported alternative login path. This is not a replacement for hosted HTTPS.

The ownership boundary is Member 1. A short integration comment identifies the Member 4 walkthrough correction. Registration has a similar source pattern but was not included in the accepted three-fix scope; it remains a separate follow-up.

## 2 Doctor serving placeholder (UI-01)

Files: `frontend/src/components/doctor/DoctorCockpit.tsx`, `backend/src/main/java/com/medichannel/dto/doctor/DoctorSessionDto.java`.

The display now uses `nowServing != null` to cover both null and missing values. A waiting session displays an em dash rather than #undefined; a called number remains numeric. The DTO annotates only nowServing with JsonInclude.ALWAYS, preserving an explicit null under global NON_NULL serialization. Other nullable DTO properties retain existing behavior. Members 2/4 can identify this as a display/contract correction; queue control, lifecycle and numbering rules are unchanged. Supun restarted the backend and the explicit-null response was verified live on 5 December 2026.

## 3 Booking response contract (UI-02)

File: `frontend/src/components/PublicDoctorSearch.tsx`.

BookingResponse now declares appointmentId and status, matching PatientAppointmentResponse. Confirmation reads status directly from the response. The former appointmentStatus field caused an empty label because TypeScript does not rename JSON properties at runtime. This corrects Member 3's response consumer without modifying the booking API or allocation rules.

## Verification checkpoint

- New `frontend/tests/login.test.cjs`: three passing tests execute the real TS/TSX modules with framework/network boundaries substituted. Server-rendered login HTML uses POST, disabled inputs/button and a noscript message; native/missing content types are rejected without reading credentials/calling backend; JSON with charset reaches existing authentication. This tests initial HTML, not an actual throttled/JavaScript-disabled browser session.
- Run with `npm.cmd run test:walkthrough-fixes`. Existing `npm.cmd run test:realtime`: all 76 passed.
- New DoctorSessionSerializationTest: two tests confirm explicit null and numeric serving values, while other nullable fields remain omitted. Fresh full Maven suite: 165 passed, zero failures/errors/skips.
- Actual localhost login API: unauthenticated /me returned 401; native URL-encoded POST returned 415. HTTP login HTML contained POST and initially disabled controls.
- Internal browser after cache regeneration/restart: invalid demo password displayed the generic login error at /login; the form's DOM method/action were POST and /api/auth/login. Valid demo login loaded Amaya's authenticated dashboard, counts, notifications and connected live status. No credential-query URL was used. Logout cleared the private doctor view; browser left signed out at /login.
- A fresh browser booking in the isolated 22:00–22:30 ONLINE session showed **Status: BOOKED**, Payment: PENDING, number 1 and remaining slots 2→1. Backend read confirmed the booking's BOOKED state before cleanup.
- Doctor browser selected the same OPEN test session and showed an em dash for Now Serving, with its matching booking in the queue. Before the backend restart, the response omitted null nowServing: this verified the frontend's compatibility with missing values. After Supun restarted the backend, a fresh authenticated read of /api/doctor/sessions?date=2026-12-05 returned HTTP 200 and an OPEN session with an own nowServing property equal to JSON null. This verifies the running DTO contract as well as the earlier two automated serialization tests. No start/call/clinical write was needed.
- Production build compiled, passed lint/type checks and generated all 18 pages, but failed in standalone packaging with Windows EPERM creating a directory under .next/standalone. This is **not a full successful build**.

The build was run in the folder used by the existing development server and disrupted its generated scripts: requests for several development chunks returned 404. The first restart did not clear the mixed artifacts. The generated .next folder was preserved outside the repository in the agent workspace's work/frontend-cache-before-walkthrough-recheck folder; no source/configuration files were removed. Supun restarted again, and the normal browser login, booking confirmation and doctor display checks then passed. No further production build was run against the active dev folder. Full successful production packaging, hosted HTTPS/WSS, Docker and remote CI remain pending.

## Browser evidence and cleanup

- [Correct booking status](evidence/walkthrough-fixes/booking-status.jpg)
- [Doctor serving placeholder](evidence/walkthrough-fixes/doctor-serving-placeholder.jpg)
- [Signed-out login ready](evidence/walkthrough-fixes/login-ready.jpg)
- [Credential-free result and cleanup record](evidence/walkthrough-fixes/walkthrough-fixes-browser-result.json)
- [Post-restart explicit-null verification](evidence/walkthrough-fixes/explicit-null-verification.json): checked 5 December 2026 at 10:41 Asia/Colombo (05:11 UTC), via the existing same-origin proxy to localhost:8080. The earlier browser-result false flag describes the pre-restart response and is retained as historical evidence.

Synthetic session: 015c3f6b-e5d4-45da-8fc3-9a4fb0da34e1, 5 December 2026 22:00–22:30, Asanka ONLINE, capacity 2, fee LKR 101. New appointment: bd8966a5-fcf1-45d1-b968-914c8bc02186, reference MC-E40AF46A1EDB4C7CA. The new appointment and session were cancelled after screenshots; audit rows remain. Original seed appointments and clinical notes were not edited by these checks. No test consultation was started and no clinical note was written. These screenshots show synthetic/demo data only.
