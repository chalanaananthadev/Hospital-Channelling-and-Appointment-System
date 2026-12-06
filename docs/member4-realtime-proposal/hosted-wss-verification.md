# Block 9 — local and hosted realtime configuration and verification

Owner: Supun Jayawardana, Member 4. Configuration/tooling preparation accepted on 4 December 2026 and delivered in four reviewed local commits recorded in the implementation tracker. **No push, merge, deployment or hosting-settings change is included. Hosted verification remains pending review and a team-approved test deployment.**

## 1. Choose settings for the environment

The frontend has two backend addresses: server-side REST uses API_URL, while the browser uses NEXT_PUBLIC_WS_URL. Docker's service name `backend` is reachable by the frontend container, not by the user's browser.

| Setting | Local npm development | Local Docker Compose | Hosted example |
| --- | --- | --- | --- |
| Frontend address | `http://localhost:3000` | `http://localhost:3000` | `https://frontend.example.com` |
| Backend API_URL in frontend | `http://localhost:8080` | `http://backend:8080` | `https://backend.example.com` (or an approved server-reachable internal REST address) |
| NEXT_PUBLIC_WS_URL at frontend build | `http://localhost:8080/ws` | `http://localhost:8080/ws` | `https://backend.example.com/ws` |
| FRONTEND_URL in backend | `http://localhost:3000` | `http://localhost:3000` | `https://frontend.example.com` |
| COOKIE_SECURE | `false` in development | Production cookie code still sets Secure | `true` |

Replace example.com values with the actual reviewed deployment addresses. SockJS takes HTTP(S) here; it establishes ws/wss transport underneath. Do not put `wss://` into NEXT_PUBLIC_WS_URL. An HTTPS frontend requires an HTTPS SockJS endpoint. Origins must match exactly, including scheme/port, without a path or trailing slash. Use one stable test frontend origin with the current exact-origin backend configuration.

The backend port remains the host's PORT environment setting. The HTTPS public URL usually terminates TLS at the host proxy and forwards to Spring's HTTP port. Existing forwarded-header handling and exact-origin checks are retained. The login JWT stays in the frontend's HttpOnly cookie; short-lived WebSocket tickets travel in STOMP CONNECT, not URL parameters.

### Local npm development

Use the values in `frontend/.env.example`, copied into your ignored `.env.local`, and the existing backend configuration. `NEXT_PUBLIC_WS_URL` must be present when the frontend starts/builds. Restart development after changing it; rebuild a production bundle after changing it. This block does not alter existing secret values or backend environment files.

### Local Docker Compose

Compose now passes NEXT_PUBLIC_WS_URL into the frontend build, defaulting to localhost:8080/ws. This value is independent of the internal API_URL. If the root .env already sets API_URL to localhost for npm use, it overrides Compose's internal default: explicitly use `http://backend:8080` for the container.

Example PowerShell settings for a future reviewed local Docker run, from the repository root:

```powershell
$env:API_URL = 'http://backend:8080'
$env:NEXT_PUBLIC_WS_URL = 'http://localhost:8080/ws'
$env:FRONTEND_URL = 'http://localhost:3000'
docker compose build frontend
```

Existing database/secret settings must already be available locally. These public URL overrides apply only to that terminal; use a fresh terminal for npm development or remove the overrides afterward. Building the frontend image does not start services. Starting the complete Compose stack is a separate local action; it uses the existing PostgreSQL initialization/seed mounts and may conflict with your running local ports. It was not performed for Block 9.

The local Compose image runs NODE_ENV=production. Existing cookie code enables Secure in production even if COOKIE_SECURE=false; it was not weakened in this block. Verify login/cookie behavior in the actual localhost browser when the Docker stack is available. Local npm development remains the directly tested HTTP development path. A browser on another computer needs explicit reachable addresses and HTTPS; the localhost defaults are for the same computer.

### Hosted frontend build

Set API_URL and COOKIE_SECURE in the host's frontend environment. Make NEXT_PUBLIC_WS_URL available during the build, then rebuild; changing it only on an already-built running container will not change the browser bundle.

For a Docker-based frontend build, the new builder argument is supplied as:

```text
docker build --build-arg NEXT_PUBLIC_WS_URL=https://backend.example.com/ws -t medichannel-web ./frontend
```

The Dockerfile checks the argument is nonempty before building. Direct Docker builds must supply it; Compose supplies the local default automatically. This public URL is safe to bake into the image. JWT/AES/HMAC/password values must never be passed as public variables or frontend build arguments. A platform that builds Next.js directly supplies NEXT_PUBLIC_WS_URL through its build environment instead.

The backend needs FRONTEND_URL set to that frontend origin. Keep the existing database and cryptographic settings; do not rotate encryption keys to test connectivity. Keep demo seeding off for a shared hosted database; use team-approved synthetic accounts/data. Verify one backend instance for the current in-memory simple broker. Multi-instance event/user routing needs additional broker coordination beyond this block.

## 2. Run the public preflight

Requires Node.js 22+. The script has no npm dependencies and accepts no credentials.

Local npm defaults, from the repository root:

```powershell
node scripts/member4/verify-hosted-realtime.mjs --frontend http://localhost:3000 --backend http://localhost:8080 --allow-local-http --probe-upgrade
```

Hosted, only after the actual URLs and deployment have been reviewed:

```powershell
node scripts/member4/verify-hosted-realtime.mjs --frontend https://frontend.example.com --backend https://backend.example.com --probe-upgrade
```

The default SockJS base is BACKEND/ws. Use `--ws-endpoint https://backend.example.com/ws` for an explicit override. `--timeout-ms` accepts 1000–30000; default 10000 per check. `--help` makes no requests.

The script makes only GET requests and an optional transient WebSocket upgrade probe. It sends the supplied frontend Origin, checks the RFC accept hash, then closes its test socket without STOMP CONNECT, tickets, subscriptions, messages or database writes. It does not send cookies/Authorization, follow redirects, accept credentials/query strings/fragments in URLs, disable TLS verification, log response bodies, or request private data. HTTP is allowed only with explicit `--allow-local-http` and literal localhost/loopback endpoints; an HTTPS page still cannot use HTTP SockJS. JSON reads are bounded to 64 KiB and requests have deadlines.

| Result | Meaning |
| --- | --- |
| frontend PASS | HTTP 200 at the supplied frontend origin |
| backend-health PASS | `/api/health` identifies medichannel-api with status UP |
| sockjs-discovery PASS | `/ws/info` advertises WebSockets and permits the exact cross-origin frontend |
| websocket-upgrade PASS | `/ws/websocket` returned a valid 101 response for the supplied Origin |
| secureUpgradeVerified true | The explicit upgrade probe passed over HTTPS/TLS |
| fullHostedVerificationPassed false | Always false: this tool cannot certify browser authentication/private feature behavior |

Exit codes: 0 public preflight passed (upgrade may be SKIP unless requested), 1 one or more checks failed, 2 invalid CLI arguments. A local upgrade is plaintext and never counts as hosted WSS evidence. A successful native probe also does not prove the browser bundle contains the correct endpoint or that the browser selected WebSocket instead of a SockJS HTTP fallback.

## 3. Future hosted browser checks — pending

Record the frontend/backend deployment commit IDs first. Use separate doctor/patient browser sessions and synthetic test appointments. Review the test environment/accounts and data changes before executing this stage; it is not performed by the public script.

- [ ] Frontend/backend use the intended Blocks 1–8 code and reviewed Block 9 configuration.
- [ ] Browser Network shows an actual `wss://.../ws/...` upgrade with HTTP 101 and STOMP CONNECTED, not only `/ws/info` or an HTTP fallback.
- [ ] No mixed-content/certificate/origin error; the exact frontend Origin is allowed and an unrelated origin is rejected.
- [ ] Login cookie is HttpOnly/Secure; ticket response is no-store; tickets/JWTs are absent from URLs and saved evidence.
- [ ] Invalid/expired tickets and ineligible accounts are rejected; approved anonymous public feeds still work.
- [ ] Queue/availability update across the intended views after committed actions.
- [ ] Notifications reach only the target user; read counts synchronize.
- [ ] Chat is isolated by appointment; unrelated patients/doctors and ADMIN/MANAGER cannot read/subscribe/send.
- [ ] Chat stays locked before call, supports typing/1000-character validation, and both completion paths stop sends while history remains readable.
- [ ] Brief browser-only connection interruption reconnects with a fresh ticket, refreshes state, preserves the mounted draft and does not automatically resend uncertain messages.
- [ ] Logout/cross-tab logout clears private state; unsaved clinical text survives switching Notes/Chat before leaving the view.
- [ ] Test-only notifications/data are cleaned up through normal workflows and evidence is recorded without tokens, cookies, clinical text or ciphertext.

Do not attach an unredacted HAR or raw STOMP CONNECT frame; these can contain authentication material. Record status codes, transport, safe destinations, timestamps and pass/fail observations instead.

## 4. CI and local evidence

CI now preserves existing branch triggers and adds `test` and `Supun-Jayawardana`. The frontend job uses npm ci/package-lock caching, runs all realtime tests and the standalone preflight-tool tests, then builds. Its public `https://realtime-ci.invalid/ws` value is a build-only placeholder, not a reachable service or deployment setting. Backend Maven tests remain in the existing job. No deployment step was added.

Local results on 4 December 2026:

- 15 preflight-tool tests passed: hosted/local URL rules, TLS-disable rejection, no credential inputs, response/body bounds, explicit upgrade scope, exact-origin checks, valid/invalid/rejected upgrades and timeout handling.
- All 76 frontend realtime tests passed with the existing application source unchanged.
- Actual local preflight against preview frontend 3003/backend 8083 passed all four public checks, including a valid 101 upgrade. Report correctly kept secureUpgradeVerified and fullHostedVerificationPassed false.
- Docker CLI is unavailable in this environment: image build/Compose runtime were not executed. Dockerfile/Compose/workflow edits were inspected locally; GitHub Actions has not run these edits because nothing was pushed.

Hosted URLs/results, container execution and CI run links remain unfilled until the next reviewed stage. This preparation is not a hosted WSS pass.

References: [Next.js build-time public environment variables](https://nextjs.org/docs/app/guides/environment-variables), [Render WebSocket transport and instance routing](https://render.com/docs/websocket).
