import { test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { once } from "node:events";
import { createHash } from "node:crypto";
import { parseOptions, runChecks, probeUpgrade } from "./verify-hosted-realtime.mjs";

const hosted = ["--frontend", "https://frontend.example.com", "--backend", "https://backend.example.com"];
test("hosted options require HTTPS and derive the HTTP(S) SockJS base", () => {
  const options = parseOptions(hosted);
  assert.equal(options.wsEndpoint, "https://backend.example.com/ws");
  assert.equal(options.probeUpgrade, false);
  assert.equal(parseOptions(["--help"]).help, true);
});
test("local HTTP requires explicit opt-in and permits only literal loopback hosts", () => {
  const local = ["--frontend", "http://localhost:3000", "--backend", "http://127.0.0.1:8080"];
  assert.throws(() => parseOptions(local));
  assert.equal(parseOptions([...local, "--allow-local-http"]).backend, "http://127.0.0.1:8080");
  for (const host of ["example.com", "localhost.example.com", "192.168.1.10"])
    assert.throws(() => parseOptions(["--frontend", `http://${host}`, "--backend", "http://localhost:8080", "--allow-local-http"]));
  assert.ok(parseOptions(["--frontend", "http://[::1]:3000", "--backend", "http://[::1]:8080", "--allow-local-http"]));
});
test("credential URLs, tokens in query strings and invalid protocols are rejected", () => {
  for (const value of ["https://user:password@backend.example.com", "https://backend.example.com?token=secret", "https://backend.example.com/#secret", "wss://backend.example.com/ws"])
    assert.throws(() => parseOptions(["--frontend", "https://frontend.example.com", "--backend", value]));
  assert.throws(() => parseOptions([...hosted, "--ws-endpoint", "https://backend.example.com/ws?ticket=secret"]));
});
test("hosted preflight refuses globally disabled TLS verification", () => {
  assert.throws(() => parseOptions(hosted, { NODE_TLS_REJECT_UNAUTHORIZED: "0" }));
  assert.ok(parseOptions(hosted, {}));
});
test("mixed-content and malformed CLI options are rejected", () => {
  assert.throws(() => parseOptions([...hosted, "--ws-endpoint", "http://localhost:8080/ws", "--allow-local-http"]));
  assert.throws(() => parseOptions([...hosted, "--backend", "https://other.example.com"]));
  assert.throws(() => parseOptions([...hosted, "--token", "secret"]));
  assert.throws(() => parseOptions(["--frontend"]));
  assert.throws(() => parseOptions(["--frontend", "https://frontend.example.com/app", "--backend", "https://backend.example.com"]));
  for (const value of ["0", "999", "30001", "NaN", "1.5"])
    assert.throws(() => parseOptions([...hosted, "--timeout-ms", value]));
});

async function fixture(t, changes = {}) {
  const requests = [];
  const config = { health: { status: "UP", service: "medichannel-api" }, websocket: true, cors: true, ...changes };
  let frontend;
  const sockets = new Set();
  const create = handler => {
    const server = http.createServer(handler);
    server.on("connection", socket => { sockets.add(socket); socket.on("close", () => sockets.delete(socket)); });
    return server;
  };
  const front = create((req, res) => {
    requests.push(req);
    if (config.redirect) { res.writeHead(302, { Location: "https://redirect.example.com" }); res.end(); }
    else { res.writeHead(200, { "Content-Type": "text/html" }); res.end("<html>MediChannel test</html>"); }
  });
  const back = create((req, res) => {
    requests.push(req);
    if (req.url === "/api/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(config.rawHealth ?? JSON.stringify(config.health));
    } else if (req.url === "/ws/info") {
      if (config.cors) res.setHeader("Access-Control-Allow-Origin", config.wildcard ? "*" : frontend);
      res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify({ websocket: config.websocket }));
    } else { res.writeHead(404); res.end(); }
  });
  back.on("upgrade", (req, socket) => {
    requests.push(req);
    if (config.hang) return;
    if (config.reject || req.headers.origin !== frontend) { socket.end("HTTP/1.1 403 Forbidden\r\nContent-Length: 0\r\nConnection: close\r\n\r\n"); return; }
    const accept = createHash("sha1").update(req.headers["sec-websocket-key"] + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64");
    socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${config.invalidAccept ? "invalid" : accept}\r\n\r\n`);
  });
  t.after(() => { for (const socket of sockets) socket.destroy(); front.close(); back.close(); });
  front.listen(0, "127.0.0.1"); back.listen(0, "127.0.0.1");
  await Promise.all([once(front, "listening"), once(back, "listening")]);
  frontend = `http://127.0.0.1:${front.address().port}`;
  const backend = `http://127.0.0.1:${back.address().port}`;
  const options = parseOptions(["--frontend", frontend, "--backend", backend, "--allow-local-http", "--probe-upgrade", "--timeout-ms", "1000"]);
  return { options, requests };
}
test("local public checks and a valid upgrade pass without claiming hosted security", async t => {
  const f = await fixture(t), report = await runChecks(f.options);
  assert.equal(report.publicPreflightPassed, true);
  assert.equal(report.secureUpgradeVerified, false);
  assert.equal(report.fullHostedVerificationPassed, false);
  assert.equal(report.checks.length, 4);
  assert.ok(report.checks.every(row => row.status === "PASS"));
  assert.ok(f.requests.every(req => req.method === "GET" && !req.headers.authorization && !req.headers.cookie));
  assert.ok(f.requests.some(req => req.url === "/ws/websocket" && req.headers.origin === f.options.frontend));
});
test("upgrade is explicitly skipped unless requested", async t => {
  const f = await fixture(t); f.options.probeUpgrade = false;
  const report = await runChecks(f.options);
  assert.equal(report.checks.at(-1).status, "SKIP");
  assert.equal(report.secureUpgradeVerified, false);
  assert.equal(f.requests.filter(req => req.headers.upgrade).length, 0);
});
test("frontend redirects fail instead of following another destination", async t => {
  const f = await fixture(t, { redirect: true }), report = await runChecks(f.options);
  assert.equal(report.checks[0].status, "FAIL"); assert.equal(report.publicPreflightPassed, false);
});
test("health must identify MediChannel and status UP", async t => {
  const f = await fixture(t, { health: { status: "UP", service: "unrelated" } });
  assert.equal((await runChecks(f.options)).checks[1].status, "FAIL");
});
test("malformed and oversized health responses fail without dumping their contents", async t => {
  for (const value of ["private invalid JSON", "x".repeat(65537)]) {
    const f = await fixture(t, { rawHealth: value }), report = await runChecks(f.options);
    assert.equal(report.checks[1].status, "FAIL");
    assert.ok(!JSON.stringify(report).includes(value));
  }
});
test("SockJS fallback availability alone is not WebSocket support", async t => {
  const f = await fixture(t, { websocket: false });
  assert.equal((await runChecks(f.options)).checks[2].status, "FAIL");
});
test("cross-origin discovery requires the exact origin, not wildcard or missing CORS", async t => {
  for (const config of [{ cors: false }, { wildcard: true }]) {
    const f = await fixture(t, config);
    assert.equal((await runChecks(f.options)).checks[2].status, "FAIL");
  }
});
test("a rejected handshake is a failed upgrade", async t => {
  const f = await fixture(t, { reject: true });
  assert.equal((await probeUpgrade(f.options)).status, "FAIL");
});
test("101 with an invalid accept hash is not a valid upgrade", async t => {
  const f = await fixture(t, { invalidAccept: true });
  assert.equal((await probeUpgrade(f.options)).status, "FAIL");
});
test("upgrade timeouts fail and release the connection", async t => {
  const f = await fixture(t, { hang: true });
  assert.equal((await probeUpgrade({ ...f.options, timeoutMs: 40 })).status, "FAIL");
});
