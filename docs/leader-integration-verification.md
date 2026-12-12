# MediChannel — Leader Integration Verification (Assignment 2)

This checklist maps the leader integration brief to the **current repository** and how to **verify** each item locally with **PostgreSQL (pgAdmin 4)** and the running app.

## Stack (verified locally)

| Layer | Version / note |
|------|----------------|
| Frontend | Next.js 15 App Router, TypeScript |
| Backend | Spring Boot 3.4.5, Java 21 |
| Database | PostgreSQL 17 (`medichannel` on `127.0.0.1:5432`) |
| pgAdmin 4 | Server registration **MediChannel** → same database |

## Database via pgAdmin 4

1. Open **pgAdmin 4** → **Servers** → **MediChannel** (or register manually):
   - Host: `127.0.0.1`, Port: `5432`, Database: `medichannel`
   - Username: your local superuser (e.g. Homebrew: `bimsaraimalka`)
2. First-time init: run `database/schema.sql` then `database/seed-data.sql` in Query Tool.
3. Confirm in pgAdmin: **Schemas → public → Tables** shows all **13** tables; `specialisations` has **15** rows.
4. Spring Boot `.env` must use the **same** host, port, database, and user as pgAdmin.

## UI / integration requirements

| Requirement | Status | How to verify |
|-------------|--------|----------------|
| Public homepage `/` with doctor search | Implemented | Open http://localhost:3000 — hero search, specialties, how-it-works, notices |
| Search uses live APIs (no fake data) | Implemented | Homepage → **Find a Doctor** → `/doctors` shows real doctors/sessions from DB |
| Patient-friendly specialty labels | Implemented | Labels e.g. “Heart care” + official “Cardiology”; IDs from API |
| Separate **Patient** login `/login` | Implemented | Only `CUSTOMER` succeeds |
| Separate **Staff** login `/staff/login` | Implemented | Only `DOCTOR`, `MANAGER`, `ADMIN` succeed |
| Portal check (no cross-portal session) | Implemented | Next.js login route + Spring `AuthService.portalAllows`; generic error |
| Patient registration `/register` | Implemented | Creates `CUSTOMER` only |
| Staff portals `/doctor`, `/manager`, `/admin` | Preserved | Member modules unchanged; role middleware |
| Restrained teal palette | Implemented | `frontend/src/styles/tokens.css`, `globals.css`, `portal.css` |
| Hospital notices on homepage | Implemented | `/api/proxy/public/notices` → `notices` table |
| All five members’ features preserved | Verified by structure | No removal of manager/doctor/patient/realtime/admin route trees |

## Section 4 — Preserve all five members’ work

**Delegation source:** The assignment’s **MediChannel Project Delegation & Architecture Guide** (Section 2) is the authority for ownership. This repo cross-checks that guide via [`docs/member4-realtime-proposal/team-brief-completion-status.md`](member4-realtime-proposal/team-brief-completion-status.md) (criteria A–K) and the code layout below. Leader integration (homepage, design tokens, separate logins, portal UX) **extends** member modules; it does not replace them.

**Integration principles applied here**

- No working member APIs or route trees were deleted for visual redesign.
- **Manager vs Admin separation is preserved and corrected:** `/manager` → `ManagerPortal` + `/api/manager/**` (`MANAGER` only). `/admin` → `AdminPortal` + `/api/admin/**` (`ADMIN` only). Catalog/sessions/reception/monitor stay on the manager side; staff accounts and audit stay on admin. Admin UI explicitly states clinical/catalog tools are out of scope there.
- Changes to another member’s area are limited to **integration seams** (shared header, auth BFF, scoped CSS) unless fixing a documented defect (e.g. login `method="post"` / portal gate for Member 1).
- **Uncommitted work:** This verification describes the **current workspace checkout only**. Do not force-push or bulk-revert branches; reconcile with teammates’ branches/PRs before merging.

### Member responsibility vs repository (delegation guide)

| Member | Delegation scope (assignment) | Primary code / routes | Preserved? | Honest gaps (still Member-owned) |
|--------|------------------------------|------------------------|------------|----------------------------------|
| **1 — Leader** | Architecture, authentication, security, DB infra, encryption, caching, env, deployment | `backend/config/*`, `security/*`, `AuthService`, `database/schema.sql`, `CacheConfig`, `PublicDoctorCatalogCache`, `docker-compose.yml`, `.github/workflows/ci.yml`, `frontend/src/app/api/auth/*`, `middleware.ts` | **Yes** — core intact; portal login hardened | Hosted HTTPS/WSS verification, secret rotation in tracked `.env.example`, full packaging/CI on Linux (see team-brief) |
| **2** | Doctor profiles, specialisations, rooms, sessions, doctor workspace, consultations | `ManagerCatalogController`, `ManagerSessionController`, `DoctorWorkspaceController`, `ConsultationController`, `ChannelSessionService`, `DoctorCockpit`, `ConsultationPad`, manager **Doctors/Rooms/Specialisations/Sessions** tabs | **Yes** | Some acceptance cases for scheduling edge cases; route placement was historically under `/admin` in older handoff — **current tree uses `/manager`** |
| **3** | Public search, registration, patient dashboard, booking, cancellation, history, post-visit | `PublicCatalogController`, `PublicDoctorSearch`, `/register`, `AppointmentController`, `AppointmentService`, `/patient`, `/patient/appointments`, post-visit & rating pages | **Yes** | BR-07 cancellation rules, full post-visit summary UI, profile management per full brief (team-brief lists as Member 3) |
| **4** | Real-time queue, live slots, private chat, notifications, WebSocket security | `backend/realtime/*`, `WebSocketConfig`, `WebSocketTicketService`, `RealtimeProvider`, `useSessionRefresh`, `OperationalQueueMonitor`, chat/notification components | **Yes** — not removed for redesign | Production `wss://` sign-off; reception **ARRIVED** must call existing refresh bridge (Member 5) |
| **5** | Reception, walk-in, arrival/payment, admin staff, audit viewer, notices, feedback moderation, analytics | `AdminController` / `AdminService`, `AdminPortal`, `StaffAccountsTab`, `AuditLogTab`, `Notice` entity, `HospitalServicesTab`, `ReceptionDeskTab` (UI) | **Partial** — **admin staff + audit UI delivered**; monitor reused from M4 | Reception check-in/payment/walk-in **APIs**, feedback moderation, SQL/JPA analytics reports still missing or stubbed (see manager **Reception** / **Notices & reports**) |

### Quick structural proof (no feature removal)

| Area | Evidence |
|------|----------|
| Patient realtime + chat | `frontend/src/components/realtime/*`, patient dashboard cards |
| Doctor clinical flow | `DoctorCockpit`, `ConsultationPad`, `/api/doctor/**`, `/api/consultations/**` |
| Manager operations | `/manager` tabs: reception, monitor, sessions, doctors, rooms, specialisations, services |
| Admin governance | `/admin` only: dashboard, staff accounts, audit log |
| Security boundaries | `SecurityConfig`: `/api/admin/**` ADMIN, `/api/manager/**` MANAGER; clinical guard blocks MANAGER/ADMIN from clinical/chat |

## Section 5 — Development priorities (ordered brief)

Status for **this integration branch** as of leader work — follow this order; do not start unrelated features.

| Priority | Brief task | Status | Notes |
|----------|------------|--------|-------|
| **1** | Analyse and verify existing functionality | **Done (baseline)** | `team-brief-completion-status.md`, commit history, local UI/API smoke tests; gaps documented per member above |
| **2** | Public homepage | **Done** | `HomeExperience.tsx`, `SiteHeader.tsx`, notices + search entry |
| **3** | Specialisation selection UX | **Done** | `SpecialisationPicker.tsx`, `lib/specialities.ts`, friendly labels |
| **4** | Separate patient/staff login | **Done** | §11 in this doc; portal gate on backend + BFF |
| **5** | Reusable design system | **Done (foundation)** | `tokens.css`, `design-system.css`, `components/ui/*`; portals still mix legacy `portal.css` |
| **6** | Improve role-based interfaces | **In progress** | Patient/doctor/manager/admin UX passes completed; manager reception/reporting UIs partly placeholder |
| **7** | Integration, accessibility, functional fixes | **In progress** | Skip link, contrast tokens, login POST/portal; Member 3 BR-07, registration native POST review; Member 4 hosted WSS |
| **8** | Cloud deployment preparation | **Not executed** | Docker/CI files exist; no verified Vercel/Render/Neon deployment in this checkout |
| **9** | Comprehensive testing | **Partial** | Backend unit tests + `frontend/tests/login.test.cjs`; full brief test table / browser pack not re-run end-to-end here |
| **10** | Documentation and final verification | **In progress** | This file, `ux-evaluation.md`, `pgadmin-setup-guide.md`; group PDF/viva artifacts out of scope for code repo |

**Rule:** Priorities 8–10 and remaining Member 5/Member 3 brief items should not be skipped by new leader-only features (e.g. optional analytics) unless the assignment explicitly requires them.

## End-to-end verification (UI ↔ API ↔ PostgreSQL)

Run backend (`cd backend && mvn spring-boot:run`) and frontend (`cd frontend && npm run dev`).

1. **Health:** http://localhost:8080/api/health → `{"status":"UP"}`
2. **Public catalog from DB:** http://localhost:3000/doctors — lists doctors seeded in PostgreSQL
3. **Patient login:** `/login` with demo patient → `/patient`
4. **Staff login:** `/staff/login` with demo doctor → `/doctor`; patient credentials → “Invalid email or password”
5. **pgAdmin cross-check:** Query `SELECT name FROM specialisations ORDER BY 1` — names match homepage/doctor search

## Demo accounts

See `docs/instructions/demo-accounts-and-dummy-data.txt` (passwords from `.env` `SEED_PASSWORD` / `ADMIN_PASSWORD`).

## Design system (Section 8)

- Tokens: `frontend/src/styles/tokens.css` (colors, type, spacing, breakpoints, radius, shadows)
- Shared CSS: `frontend/src/styles/design-system.css` (full primitive set — see checklist below)
- Portal CSS: `frontend/src/styles/portal.css` (`mc-*` for admin/doctor/manager shells)
- React API: `frontend/src/components/ui/index.ts`
- Coverage checklist: [`docs/design-system-checklist.md`](design-system-checklist.md)
- Local gallery: `/design-system` (not indexed)
- Specialty combobox: `SpecialisationPicker` (`ds-combo`) + `lib/specialities.ts`

## Sections 9–12 (homepage, specialties, login)

| Item | Status |
|------|--------|
| Homepage `/` hero + search + steps + consultation links | Done (`HomeExperience.tsx`) |
| Header: brand, Home, Find a Doctor, Hospital information, Patient/Staff login | Done (`SiteHeader.tsx`) |
| Staff `/staff/login` vs Patient `/login` + backend portal check | Done |
| Patient-friendly specialties (15 mapped, fallback for new) | Done |

## Section 11 — Separate patient and staff login

| Requirement | Implementation |
|-------------|----------------|
| Patient UI `/login` | `PortalLoginForm` `portal="patient"` — heading, email/password, show/hide, links to `/register` and `/staff/login`, `role="alert"` errors, loading states |
| Staff UI `/staff/login` | Same component `portal="staff"` — Hospital Staff Login, authorised-staff copy, link to `/`; no registration or role picker |
| Patient registration `/register` | Public only; auto-login issues `CUSTOMER` session via register API |
| Portals | `/patient`, `/doctor`, `/manager`, `/admin` unchanged |
| Shared auth | Single `AuthService`, JWT, bcrypt, lockout, audit, HttpOnly cookie via BFF |
| Portal gate (server) | `LoginRequest.portal` required (`patient` \| `staff`); `AuthService.portalAllows()` after password check; wrong portal → generic 401, **no JWT** |
| BFF defence | `frontend/src/app/api/auth/login/route.ts` re-checks role vs portal; clears cookie on mismatch; requires JSON + `portal`; 415 on native form POST |
| Role redirect | `ROLE_HOME` in `PortalLoginForm` + middleware UX routing |
| `next` URL | `safeNext()` — relative path only, role-scoped prefixes (open-redirect safe) |
| Must change password | `mustChangePassword` → `/change-password` before portal home |
| Credential transport | `fetch` POST JSON only; duplicate submit blocked via `pending`; form `method="post"` + noscript message |
| Token exposure | Access token only in HttpOnly cookie; not in localStorage or response body for normal login |
| Protected routes | `middleware.ts` — staff areas → `/staff/login`, patient → `/login`; cross-role redirect to role home |

### §11 manual QA matrix

| Step | Expected |
|------|----------|
| Patient at `/login` with demo patient | Lands on `/patient` |
| Patient credentials at `/staff/login` | “Invalid email or password”; no cookie (DevTools → Application → Cookies) |
| Doctor at `/staff/login` | `/doctor` (or `/change-password` if flagged) |
| Doctor at `/login` | Generic failure; no session |
| Direct `/admin` with no cookie | Redirect `/staff/login?next=/admin` |
| 5× wrong password on one portal | Lockout; same generic error (see `AuthServiceTest`) |
| `POST /api/auth/login` without `portal` (JSON) | 415 from BFF; backend validation if hit directly |

Automated: `mvn -q test -Dtest=AuthServiceTest` (portal + lockout); `node --test frontend/tests/login.test.cjs`.

## Section 12 — Account creation & roles

| Requirement | Implementation | Verify |
|-------------|----------------|--------|
| Public patient registration only | `POST /api/auth/register` → `AuthService.registerPatient` sets `Role.CUSTOMER`; BFF strips `role` from body | Register at `/register`; inspect DB `users.role` |
| No staff self-registration UI | Only `/register` (patient); `/staff/login` has no signup | Browse `/staff/login`, `/login` |
| Staff (Doctor/Manager) created by Admin | `POST /api/admin/staff` (`AdminController`, `@PreAuthorize ADMIN`) | Manager token → 403 on `/api/admin/staff` |
| First Admin bootstrap | `DataSeeder.bootstrapAdministrator()` + `ADMIN_PASSWORD` env; no second ADMIN row | Fresh DB + startup |
| Doctor **login** vs **profile** | Admin creates `UserAccount` DOCTOR; Manager `POST /api/manager/doctors` links `userId` → `Doctor` entity | Admin staff list “Profile linked”; Manager doctors tab |
| Activation / deactivation | `PATCH /api/admin/staff/{id}/status` | Admin UI deactivate → login fails (generic error) |
| Password reset (staff) | `POST /api/admin/staff/{id}/reset-password` → `mustChangePassword=true` | Staff login → `/change-password` |
| Mandatory password change | `mustChangePassword` on login response; `PortalLoginForm` → `/change-password` | Demo `manager@lankacare.lk` seed |
| Inactive accounts cannot sign in | `AuthService.login` checks `isActive()` | Deactivate → login rejected |
| Unauthorized staff creation blocked | Spring Security on `/api/admin/**`; `AdminService` rejects CUSTOMER/ADMIN roles | `AdminServiceTest`, `SecurityIntegrationTest` |

Single admin staff UI: `/admin` → Staff accounts (not duplicated under Manager).

## Section 16 — Admin portal (`/admin`)

| Feature | API | UI |
|---------|-----|-----|
| Dashboard | `GET /api/admin/dashboard` | Stats + guidance |
| Staff create (Doctor/Manager) | `POST /api/admin/staff` | Create modal, `mustChangePassword` |
| Activate / deactivate | `PATCH /api/admin/staff/{id}/status` | Confirm + status badges |
| Password reset | `POST /api/admin/staff/{id}/reset-password` | Temporary password modal |
| Audit log (read-only) | `GET /api/admin/audit-logs` | Filterable table |
| Admin accounts | Listed, **protected** (no deactivate/reset from UI) | — |

Verify: sign in as demo admin → `/admin` → create manager, deactivate, audit log shows `ACCOUNT_CREATED`.

## Sections 13–15 (doctor & manager portals)

| Portal | Improvements |
|--------|----------------|
| **Doctor** (`/doctor`) | Today/upcoming session groups, default-select live clinic, confirm before call-next/complete/no-show, shared session cards, payment/status labels |
| **Manager** (`/manager`) | 9-section nav (`Overview`, `Sessions`, `Doctors`, `Rooms`, `Specialisations`, `Reception`, `Hospital Notices`, `Feedback Moderation`, `Analytics & Reports` at `/manager/analytics`); privacy banners; reception check-in/payment/walk-in at `/manager/reception` |

**Preserved:** realtime `useSessionRefresh`, `OperationalQueueMonitor`, session CRUD/delay/cancel, doctor profiles, `ConsultationPad` + chat. See [manager-analytics-and-reports.md](manager-analytics-and-reports.md) for analytics APIs, metric definitions, and verification status.

## Section 13 (patient portal)

| Area | Status |
|------|--------|
| Dashboard upcoming visits + empty CTA | `UpcomingAppointmentsPanel`, stats relabelled |
| Appointment cards | `PatientAppointmentCard` — number, queue, ETA, payment, type, booking ref |
| History vs upcoming | `/patient/appointments` sections |
| Current visit | `ActiveConsultations` (online + hospital in consultation) |
| Cancel | BOOKED only (unchanged rule) |
| Chat, alerts, live queue | Preserved (`ConsultationChatEntry`, `LiveQueueIndicator`, `AppointmentAlerts`) |
| Post-visit & feedback | Links on completed visits; summary uses booking reference |

## UX evaluation (Sections 17–19)

See [docs/ux-evaluation.md](ux-evaluation.md).

## Accessibility & design tokens

- Source of truth: `frontend/src/styles/tokens.css`
- **Inter** loaded in `app/layout.tsx` and applied via `--font-sans` on `body`
- **Semantic states:** success, warning, error, info, disabled, focus (ring + offset)
- Core text/background pairs checked ≥ **4.5:1** (WCAG AA normal text), including primary buttons and semantic surfaces
- Avoided in global/portal/realtime CSS: decorative gradients, glass blur, heavy shadows, oversized stat numerals

## Remaining work (priorities 7–10 — see Section 5)

- Priority **7:** BR-07 cancellation, registration form hardening, hosted WSS with Member 4
- Priority **8:** Execute deployment runbook (Vercel + Render + Neon or approved stack)
- Priority **9:** Full executed test matrix / regression after merge with all members’ branches
- Priority **10:** Group submission PDF, viva evidence, per-member contribution statements

These do not block local pgAdmin + UI functional verification in the tables above.