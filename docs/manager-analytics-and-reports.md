# MediChannel — Manager Analytics & Reports Module

## 1. Architecture & Integration Overview

The **Manager Analytics & Reports** module integrates Member 5's PostgreSQL aggregation backend into the Manager Portal (`/manager` and `/manager/analytics`) while keeping the Admin Console (`/admin`) focused on staff account governance and security audit logs.

### Manager Portal Navigation (9 Sections)
All Manager pages share `ManagerNav` (`frontend/src/components/manager/ManagerNav.tsx`):
1. **Overview** (`/manager?tab=monitor`) — Member 4's `OperationalQueueMonitor`
2. **Sessions** (`/manager?tab=sessions`) — `SessionsTab`
3. **Doctors** (`/manager?tab=doctors`) — `DoctorsTab`
4. **Rooms** (`/manager?tab=rooms`) — `RoomsTab`
5. **Specialisations** (`/manager?tab=specialisations`) — `SpecialisationsTab`
6. **Reception** (`/manager/reception`) — Reception Check-In Desk
7. **Hospital Notices** (`/manager?tab=notices`) — `NoticesTab` (`apiPrefix="/manager"`)
8. **Feedback Moderation** (`/manager?tab=feedback`) — `FeedbackModerationTab` (`apiPrefix="/manager"`)
9. **Analytics & Reports** (`/manager/analytics`) — `ManagerAnalyticsDashboard`

Real-time updates on `/manager/analytics` reuse Member 4's existing `RealtimeProvider` + `useSessionRefresh` subscription (`ALL_SESSION_UPDATES`) without creating duplicate WebSocket connections.

---

## 2. API Endpoints

All endpoints below are enforced server-side by Spring Security (`SecurityConfig`: `/api/manager/**` requires `ROLE_MANAGER`) and `@PreAuthorize("hasRole('MANAGER')")`, and return `Cache-Control: no-store`.

| Method & Path | Query Params | Purpose |
|---|---|---|
| `GET /api/manager/analytics/summary` | `from`, `to` (`YYYY-MM-DD`, optional) | Full dashboard payload: KPIs, consultation split, top doctors with ratings, daily trend, today's sessions |
| `GET /api/manager/analytics/appointments` | `from`, `to` | Appointment totals, no-show rate, consultation type breakdown, daily counts |
| `GET /api/manager/analytics/revenue` | `from`, `to` | Collected vs. pending revenue totals, revenue by type, daily collected & pending revenue |
| `GET /api/manager/analytics/doctors` | `from`, `to` | Top doctors leaderboard with ranking criteria, rating eligibility, and average ratings |
| `GET /api/analytics/summary` | `from`, `to` | Existing shared summary endpoint (`ADMIN` or `MANAGER`) backed by `AnalyticsService` |
| `GET/POST/PUT/PATCH/DELETE /api/manager/notices/**` | `page`, `size` | Manager hospital notice management (delegates to `AdminModerationService`) |
| `GET/PATCH /api/manager/feedback/**` | `status`, `page`, `size` | Manager feedback moderation (delegates to `AdminModerationService`) |

---

## 3. Metric Definitions & SQL/JPA Aggregation

All date calculations use the **`Asia/Colombo`** timezone and evaluate appointment scope against `sessions.session_date BETWEEN :fromDate AND :toDate`. Default range when `from`/`to` are omitted is the last 30 days ending today (`Asia/Colombo`). If `from > to`, the backend throws `400 Bad Request`.

| Metric | Definition |
|---|---|
| **Total Appointments** | `COUNT(a)` across all appointments whose session falls in `[fromDate, toDate]`. |
| **Completed Appointments** | `COUNT(a)` where `status = COMPLETED`. |
| **Cancelled Appointments** | `COUNT(a)` where `status = CANCELLED`. |
| **No-Show Appointments & Rate** | `noShowAppointments` = `COUNT(a)` where `status = NO_SHOW`. Denominator = `nonCancelled = totalAppointments - cancelledAppointments`. `noShowRatePercent = nonCancelled <= 0 ? 0.0 : round1((noShowAppointments * 100.0) / nonCancelled)`. |
| **Collected Revenue (LKR)** | `BigDecimal` `SUM(a.session.fee)` where `paymentStatus = PAID` **and** `status <> CANCELLED`. Unpaid (`PENDING`) and cancelled appointments are never counted as collected revenue. |
| **Pending Revenue (LKR)** | `BigDecimal` `SUM(a.session.fee)` where `paymentStatus = PENDING` **and** `status <> CANCELLED`. |
| **Physical vs. Online Split** | `GROUP BY a.appointmentType` (`PHYSICAL`, `ONLINE`) returning counts, percentages (`count / total * 100`), and collected revenue. |
| **Daily Appointment & Revenue Trend** | `GROUP BY a.session.sessionDate` for non-cancelled appointments (`status <> CANCELLED`), returning daily appointment count, collected revenue, and pending revenue. |
| **Today's Sessions & Active Sessions** | `todaySessionsCount`: non-cancelled sessions on `today` (`Asia/Colombo`). `activeSessionsCount`: sessions today with `status IN (OPEN, IN_PROGRESS)`. |
| **Top Doctors Ranking** | Top 10 doctors in `[fromDate, toDate]` (non-cancelled appointments) ordered by `completedAppointments DESC`, then `totalAppointments DESC`, then `collectedRevenue DESC`. |
| **Average Doctor Rating** | `AVG(f.rating)` and `COUNT(f)` per doctor where `f.status = FeedbackStatus.APPROVED` (`PENDING`, `HIDDEN`, `DELETED` reviews are excluded). Displayed as `"Not yet rated"` when `ratingCount == 0`. |

### Database Indexes Utilised (`database/schema.sql`)
- `idx_sessions_doctor_date (doctor_id, session_date)`
- `idx_appointments_session_status (session_id, status)`
- `idx_feedback_doctor_status (doctor_id, status)`

All aggregations execute in PostgreSQL via JPQL (`COUNT`, `SUM`, `AVG`, `GROUP BY`). Only the top N (`<= 10`) doctor rows and today's session rows are fetched with `@EntityGraph` rather than loading entire tables into memory.

---

## 4. Security & Medical Privacy

- **Backend Enforcement:** `/api/manager/analytics/**` requires `ROLE_MANAGER` via `SecurityConfig` and `@PreAuthorize("hasRole('MANAGER')")`. `CUSTOMER`, `DOCTOR`, and unauthenticated callers receive `403 Forbidden` or `401 Unauthorized`.
- **Medical Privacy:** DTOs return strictly aggregated numbers, LKR totals, doctor names/specialisations, and ratings. Patient NICs, patient names, contact details, reasons for visit, clinical diagnoses, advice, prescriptions, chat messages, passwords, and JWTs are never queried or serialized.
- **No-Store Caching:** All analytics responses explicitly set `Cache-Control: no-store`.

---

## 5. Manager User Instructions

1. Sign in at `/staff/login` with a `MANAGER` account.
2. From the Manager Operations Portal (`/manager`), select **Analytics & Reports** in the navigation bar (or visit `/manager/analytics`).
3. Choose a date preset (**Today**, **Last 7 Days**, **Last 30 Days**, **This Month**) or enter custom **From** / **To** dates and click **Apply Range**.
4. Review the 8 KPI cards, Daily Appointment Trend bar chart, Physical vs. Online donut chart, Collected vs. Pending Revenue breakdown, Top Doctors & Patient Ratings table, and Today's Live Sessions panel.

---

## 6. Assignment Coverage & Verification Status

### Assignment Section 3.3 Coverage
- Today's sessions with live status: **Implemented**
- Appointments per day: **Implemented**
- Physical vs. online appointment statistics: **Implemented**
- No-show rate: **Implemented**
- Revenue (collected vs. pending): **Implemented**
- Top doctors: **Implemented**
- Average rating per doctor (`APPROVED` feedback + `"Not yet rated"`): **Implemented**

### Verification Status
- **Implemented & statically verified:** All backend repositories, services, DTOs, controllers, tests (`AnalyticsServiceTest`, `ManagerAnalyticsControllerSecurityTest`), frontend pages/components, and frontend tests (`managerAnalytics.test.cjs`).
- **Pending local runtime/CI execution:** `node`, `npm`, `npx`, and `mvn` were not installed in the authoring Windows environment, so `mvn test`, `npm ci`, `npx tsc --noEmit`, `npm run build`, `node --test`, and live local browser walkthroughs remain to be executed in an environment with JDK/Maven and Node.js installed.
