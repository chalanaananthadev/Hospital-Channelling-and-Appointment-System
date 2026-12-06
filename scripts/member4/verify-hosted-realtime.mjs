#!/usr/bin/env node
/** Public connectivity preflight only. Never logs in, requests tickets, publishes or modifies data. */
import http from "node:http";
import https from "node:https";
import { createHash, randomBytes } from "node:crypto";
import { pathToFileURL } from "node:url";

export const HELP = `MediChannel public realtime preflight (Node.js 22+)

Hosted:
  node scripts/member4/verify-hosted-realtime.mjs --frontend https://frontend.example.com --backend https://backend.example.com --probe-upgrade
Local:
  node scripts/member4/verify-hosted-realtime.mjs --frontend http://localhost:3000 --backend http://localhost:8080 --allow-local-http --probe-upgrade

Options:
  --frontend URL          Frontend origin, required
  --backend URL           Backend origin, required
  --ws-endpoint URL       HTTP(S) SockJS base; defaults to BACKEND/ws
  --probe-upgrade         Also probe a raw WebSocket upgrade at SOCKJS/websocket
  --allow-local-http      Allow HTTP only for literal localhost/loopback addresses
  --timeout-ms NUMBER     Per-check timeout, 1000..30000 (default 10000)
  --help                  Show this help without making requests

No credentials are accepted. Results do not establish STOMP authentication,
private delivery, frontend build configuration or full hosted feature verification.
Exit code: 0 public checks passed, 1 a check failed, 2 invalid arguments.
`;

const LOOPBACK = new Set(["localhost", "127.0.0.1", "[::1]"]);
function endpoint(value, allowLocalHttp, originOnly) {
  let url;
  try { url = new URL(value); } catch { throw Error("Supply an absolute HTTP(S) URL."); }
  if (url.username || url.password || url.search || url.hash)
    throw Error("URLs must not contain credentials, query parameters or fragments.");
  if (url.protocol !== "https:" && !(allowLocalHttp && url.protocol === "http:" && LOOPBACK.has(url.hostname)))
    throw Error("Use HTTPS, or explicitly allow HTTP for a literal loopback address.");
  if (originOnly && url.pathname !== "/") throw Error("Frontend/backend settings must be origins without paths.");
  return url.toString().replace(/\/$/, "");
}

export function parseOptions(args, environment = process.env) {
  const values = {}, flags = new Set();
  const valueNames = new Set(["--frontend", "--backend", "--ws-endpoint", "--timeout-ms"]);
  const flagNames = new Set(["--allow-local-http", "--probe-upgrade", "--help"]);
  for (let i = 0; i < args.length; i++) {
    const name = args[i];
    if (flags.has(name) || Object.hasOwn(values, name)) throw Error("Duplicate option.");
    if (flagNames.has(name)) flags.add(name);
    else if (valueNames.has(name)) {
      const value = args[++i];
      if (!value || value.startsWith("--")) throw Error("An option value is missing.");
      values[name] = value;
    } else throw Error("Unknown option. Use --help.");
  }
  if (flags.has("--help")) return { help: true };
  if (!values["--frontend"] || !values["--backend"]) throw Error("--frontend and --backend are required.");
  const local = flags.has("--allow-local-http");
  const frontend = endpoint(values["--frontend"], local, true);
  const backend = endpoint(values["--backend"], local, true);
  const wsEndpoint = endpoint(values["--ws-endpoint"] ?? `${backend}/ws`, local, false);
  if ([frontend, backend, wsEndpoint].some(value => value.startsWith("https:"))
      && environment.NODE_TLS_REJECT_UNAUTHORIZED === "0")
    throw Error("Enable TLS certificate verification before checking HTTPS endpoints.");
  if (new URL(frontend).protocol === "https:" && new URL(wsEndpoint).protocol !== "https:")
    throw Error("An HTTPS frontend requires an HTTPS SockJS endpoint.");
  const rawTimeout = values["--timeout-ms"] ?? "10000";
  if (!/^\d+$/.test(rawTimeout)) throw Error("Timeout must be an integer from 1000 to 30000.");
  const timeoutMs = Number(rawTimeout);
  if (timeoutMs < 1000 || timeoutMs > 30000) throw Error("Timeout must be an integer from 1000 to 30000.");
  return { frontend, backend, wsEndpoint, timeoutMs, probeUpgrade: flags.has("--probe-upgrade"), localHttp: local };
}

async function jsonBody(response) {
  const reader = response.body?.getReader();
  if (!reader) throw Error("Missing JSON body.");
  let size = 0;
  const chunks = [];
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 65536) throw Error("JSON response exceeded 64 KiB.");
      chunks.push(Buffer.from(value));
    }
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } finally { await reader.cancel().catch(() => {}); }
}

/** Native upgrade probe with the same browser Origin; no STOMP frame or authorization is sent. */
export function probeUpgrade(options) {
  return new Promise(resolve => {
    const url = new URL(`${options.wsEndpoint}/websocket`);
    const key = randomBytes(16).toString("base64");
    const expected = createHash("sha1").update(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64");
    let finished = false;
    const finish = result => { if (!finished) { finished = true; clearTimeout(timer); resolve(result); } };
    const request = (url.protocol === "https:" ? https : http).request(url, {
      method: "GET",
      rejectUnauthorized: true,
      headers: { Origin: options.frontend, Connection: "Upgrade", Upgrade: "websocket",
        "Sec-WebSocket-Version": "13", "Sec-WebSocket-Key": key }
    });
    const timer = setTimeout(() => {
      finish({ status: "FAIL", detail: "WebSocket upgrade timed out." }); request.destroy();
    }, options.timeoutMs);
    request.on("upgrade", (response, socket) => {
      socket.on("error", () => {}); // This short-lived probe owns the upgraded socket until cleanup.
      const valid = response.statusCode === 101
        && response.headers["upgrade"]?.toLowerCase() === "websocket"
        && response.headers["connection"]?.toLowerCase().split(/\s*,\s*/).includes("upgrade")
        && response.headers["sec-websocket-accept"] === expected;
      // Send a masked normal close, then release this test connection.
      if (valid) {
        const mask = randomBytes(4), payload = Buffer.from([0x03, 0xe8]);
        for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i % 4];
        socket.end(Buffer.concat([Buffer.from([0x88, 0x82]), mask, payload]));
      }
      socket.destroy();
      finish({ status: valid ? "PASS" : "FAIL", detail: valid
        ? `${url.protocol === "https:" ? "TLS secure" : "Local plaintext"} WebSocket upgrade returned a valid 101 response. STOMP remains untested.`
        : "The server returned an invalid WebSocket upgrade response." });
    });
    request.on("response", response => {
      response.resume();
      finish({ status: "FAIL", detail: `WebSocket upgrade returned HTTP ${response.statusCode}; expected 101.` });
      request.destroy();
    });
    request.on("error", () => finish({ status: "FAIL", detail: "WebSocket network or TLS connection failed." }));
    request.end();
  });
}

export async function runChecks(options) {
  const check = async (name, task) => {
    try { return { name, ...(await task()) }; }
    catch { return { name, status: "FAIL", detail: "Request failed, timed out or returned an invalid response." }; }
  };
  const get = (url, headers) => fetch(url, { redirect: "manual", credentials: "omit", headers,
    signal: AbortSignal.timeout(options.timeoutMs) });
  const checks = await Promise.all([
    check("frontend", async () => {
      const response = await get(options.frontend);
      await response.body?.cancel();
      return { status: response.status === 200 ? "PASS" : "FAIL", detail: `Frontend returned HTTP ${response.status}; expected 200.` };
    }),
    check("backend-health", async () => {
      const response = await get(`${options.backend}/api/health`);
      if (response.status !== 200) { await response.body?.cancel(); return { status: "FAIL", detail: `Backend health returned HTTP ${response.status}.` }; }
      const body = await jsonBody(response);
      const valid = body.status === "UP" && body.service === "medichannel-api";
      return { status: valid ? "PASS" : "FAIL", detail: valid ? "MediChannel health reports UP." : "Health body does not identify the expected service." };
    }),
    check("sockjs-discovery", async () => {
      const response = await get(`${options.wsEndpoint}/info`, { Origin: options.frontend });
      if (response.status !== 200) { await response.body?.cancel(); return { status: "FAIL", detail: `SockJS discovery returned HTTP ${response.status}.` }; }
      const body = await jsonBody(response);
      const origin = response.headers.get("access-control-allow-origin");
      const crossOrigin = new URL(options.frontend).origin !== new URL(options.wsEndpoint).origin;
      const valid = body.websocket === true && (!crossOrigin || origin === options.frontend);
      return { status: valid ? "PASS" : "FAIL", detail: valid
        ? "SockJS advertises WebSocket support and permits the supplied frontend origin."
        : "SockJS WebSocket support or the exact frontend CORS origin is missing." };
    })
  ]);
  checks.push(options.probeUpgrade
    ? { name: "websocket-upgrade", ...(await probeUpgrade(options)) }
    : { name: "websocket-upgrade", status: "SKIP", detail: "Use --probe-upgrade to check an actual upgrade." });
  return {
    scope: "Public connectivity preflight only",
    frontend: options.frontend, backend: options.backend, wsEndpoint: options.wsEndpoint,
    publicPreflightPassed: checks.every(row => row.status !== "FAIL"),
    secureUpgradeVerified: new URL(options.wsEndpoint).protocol === "https:"
      && checks.some(row => row.name === "websocket-upgrade" && row.status === "PASS"),
    fullHostedVerificationPassed: false,
    checks,
    remaining: ["Deployed commit IDs and frontend build settings", "Browser wss transport and STOMP CONNECTED",
      "Ticket/cookie/origin security", "Private queue, notification and chat isolation", "Both completion paths and reconnect/logout behavior"]
  };
}

export async function main(args) {
  let options;
  try { options = parseOptions(args); }
  catch (error) { console.error(error.message); return 2; }
  if (options.help) { console.log(HELP); return 0; }
  const report = await runChecks(options);
  console.log(JSON.stringify(report, null, 2));
  return report.publicPreflightPassed ? 0 : 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = await main(process.argv.slice(2));
