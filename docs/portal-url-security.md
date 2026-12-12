# Portal URL security (patient vs staff)

## Login URLs (use the correct one)

| Audience | URL | Portal sent to API |
|----------|-----|-------------------|
| Patients | `/login` | `patient` |
| Doctors, managers, admins | `/staff/login` | `staff` |

Patients must **not** use `/staff/login` to obtain a staff session — credentials are rejected server-side.

## Defence layers

1. **Spring Boot** — `LoginRequest.portal` is required. `AuthService.portalAllows()` issues **no JWT** when role and portal mismatch (same generic error as wrong password).
2. **Next.js BFF** — `POST /api/auth/login` requires JSON + `portal`; re-checks role; **clears cookie** on mismatch.
3. **Middleware** — Reads HttpOnly cookie, verifies JWT, **redirects by role**:
   - `CUSTOMER` cannot open `/doctor`, `/manager`, `/admin`, or `/staff/login` (sent to `/patient`).
   - Staff cannot open `/patient`, `/login`, or `/register` (sent to their portal home).
   - Cross-role staff URLs (e.g. manager hitting `/admin`) redirect to the correct home.
4. **`safeNext`** — Post-login `?next=` only allows paths that match the signed-in role (no open redirects).
5. **API authorization** — Spring Security enforces role on `/api/admin/**`, `/api/manager/**`, etc. A stolen patient token still cannot call staff APIs.

## Quick manual checks

| Step | Expected |
|------|----------|
| Patient at `/login` with patient account | `/patient` |
| Patient credentials at `/staff/login` | Error, **no** `mc_token` cookie |
| Patient (signed in) visits `/admin` | Redirect `/patient` |
| Doctor at `/staff/login` | `/doctor` |
| Doctor (signed in) visits `/patient` | Redirect `/doctor` |
| `/login?next=/admin` as patient after login | Lands `/patient`, not admin |

## Automated tests

```bash
cd frontend && node --test tests/login.test.cjs tests/portal-access.test.cjs
cd backend && mvn -q test -Dtest=AuthServiceTest   # Java 21
```

Ensure `JWT_SECRET` in frontend `.env` matches the backend so middleware can verify cookies.