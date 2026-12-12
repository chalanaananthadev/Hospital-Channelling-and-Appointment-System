# Content integrity — hospital and public copy

## Rules

1. **Contact details** — Do not show phone numbers, street addresses, opening hours, or emergency hotlines in the UI unless the value comes from an approved source listed below (API/seed/docs), with field-level confirmation.
2. **No fabricated marketing** — Do not add testimonials, doctor counts, patient counts, success rates, star ratings, awards, “leading/best” claims, or “24/7” availability unless sourced from live data or verified project documentation.
3. **Live data only for operational facts** — Doctor lists, session times, fees, and queue state must come from backend APIs and PostgreSQL, not hard-coded marketing.
4. **Notices** — Public announcements come only from the notices API (`NoticeBanner`), not static hero copy.
5. **Generic copy is allowed** — Describe what the MediChannel app does (book visits, view queue) without numeric or contact claims.

## Source of truth (verified fields)

| Field | Authoritative source | Notes |
|--------|----------------------|--------|
| Hospital / brand name | Assignment seed & docs: **Lanka Care Hospital** | Fictional teaching hospital for the group project; name only is verified. |
| City / region | Seed/context: **Colombo** | No street address in verified data. |
| Phone, email, fax | `hospital_services` table / manager **Hospital services** API | Use only if populated in DB via manager UI or seed; never hard-code in TSX. |
| Opening hours & emergency | Same as contact — manager-maintained services only | Do not invent ER or hotline text on the homepage. |
| Doctor profiles & fees | `doctors` API + manager module | SLMC numbers and fees from database. |
| Announcements | `notices` API | `NoticeBanner` and manager notices tab. |
| Meta title/description | `layout.tsx` metadata | Product name and neutral description only — no stats. |

## Where public copy lives

- `frontend/src/components/HomeExperience.tsx` — hero, hospital info section, footer
- `frontend/src/components/SiteHeader.tsx` — nav labels (no fake contact)
- `frontend/src/app/layout.tsx` — metadata
- `frontend/src/app/(public)/register/**` — registration copy
- `frontend/src/app/(public)/doctors/**` — search/list (API-driven)
- `frontend/src/components/NoticeBanner.tsx` — API-driven notices
- `frontend/src/components/manager/HospitalServicesTab.tsx` — edit verified contact/services

## Review checklist (before merge)

- [ ] Grep frontend for `tel:`, phone digit patterns, “emergency”, “open 24”, “%”, “★”, “testimonial”, “award”, “patients served”
- [ ] Hospital info section shows name/city + pointer to API or manager-updated services, not invented lines
- [ ] No decorative stat cards on homepage or login pages
- [ ] Metadata description has no unverified superlatives or numbers

## Updating verified contact

Managers maintain rows via **Manager → Hospital services**. The public site should load contact/service lines from `GET /api/public/hospital-services` (or equivalent) when present; until then, show only verified name/city and generic guidance to use in-app booking or announcements.