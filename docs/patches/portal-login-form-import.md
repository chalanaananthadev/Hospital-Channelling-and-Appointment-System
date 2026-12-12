In `frontend/src/components/auth/PortalLoginForm.tsx`:

1. Remove local `ROLE_HOME` and `safeNext` definitions.
2. Add: `import { ROLE_HOME, safeNext } from "@/lib/portalAccess";`
3. Optional staff footer links:
   - `Patient login` → `/login`
   - `Back to the public website` → `/`

`safeNext` and role helpers now live in `frontend/src/lib/portalAccess.ts`.