const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
// Compile only the modules under test in memory; tsc separately checks their types.
require.extensions[".ts"] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
  }).outputText, filename);
};
const { RealtimeConnection, resolveRealtimeEndpoint, RealtimeConfigurationError, loadRealtimeSession } = require("../src/lib/realtimeClient.ts");
const { announceRealtimeLogout, listenForRealtimeLogout } = require("../src/lib/realtimeLogout.ts");
const ID = "11111111-1111-1111-1111-111111111111";
const OTHER = "22222222-2222-2222-2222-222222222222";
const PUBLIC = "/topic/sessions";
const PRIVATE = "/user/queue/notifications";
const SEND = `/app/chat/${ID}/send`;
const flush = () => new Promise(resolve => setImmediate(resolve));
const deferred = () => { let resolve; const promise = new Promise(done => { resolve = done; }); return { promise, resolve }; };

class FakeClient {
  active = false; connected = false; connectHeaders = {};
  beforeConnect = async () => {}; onConnect = () => {}; onStompError = () => {};
  onWebSocketClose = () => {}; onWebSocketError = () => {};
  subscriptions = []; published = []; closed = 0;
  activate() {
    this.active = true;
    this.ready = Promise.resolve(this.beforeConnect()).then(() => {
      if (this.active) { this.connected = true; this.onConnect({}); }
    });
  }
  async deactivate() { this.active = false; this.connected = false; this.closed++; }
  subscribe(destination, callback) {
    const item = { destination, callback, removed: false, id: `${this.subscriptions.length}` };
    item.unsubscribe = () => { item.removed = true; };
    this.subscriptions.push(item); return item;
  }
  publish(message) { this.published.push(message); }
  async reconnect() {
    this.connected = false; this.onWebSocketClose({});
    await this.beforeConnect();
    if (this.active) { this.connected = true; this.onConnect({}); }
  }
}

function fixture(t, overrides = {}) {
  const state = { profile: { userId: ID, mustChangePassword: false }, now: Date.now(), tickets: 0,
    clients: [], statuses: [], identities: [] };
  const connection = new RealtimeConnection({
    createClient: async () => { const client = new FakeClient(); state.clients.push(client); return client; },
    loadSession: async () => state.profile,
    requestTicket: async () => ({ token: `ticket-${++state.tickets}`, userId: state.profile.userId,
      loginExpiresAt: new Date(state.now + 3600000).toISOString() }),
    onStatus: value => state.statuses.push(value),
    onIdentityChange: value => state.identities.push(value),
    now: () => state.now,
    ...overrides
  });
  t.after(() => connection.disconnect());
  return { state, connection, async start() {
    await connection.refreshSession(true); await state.clients.at(-1)?.ready;
    return state.clients.at(-1);
  }};
}

test("authenticated connection uses a fresh purpose-specific ticket on every reconnect", async t => {
  const f = fixture(t); const client = await f.start();
  assert.deepEqual(client.connectHeaders, { Authorization: "Bearer ticket-1" });
  await client.reconnect();
  assert.deepEqual(client.connectHeaders, { Authorization: "Bearer ticket-2" });
  assert.equal(f.state.tickets, 2); assert.equal(f.state.statuses.at(-1), "connected");
});
test("anonymous connections use no tickets and attach public subscriptions only", async t => {
  const f = fixture(t); f.state.profile = null;
  f.connection.subscribe(PUBLIC, () => {}); f.connection.subscribe(PRIVATE, () => {});
  const client = await f.start();
  assert.deepEqual(client.connectHeaders, {}); assert.equal(f.state.tickets, 0);
  assert.deepEqual(client.subscriptions.map(s => s.destination), [PUBLIC]);
  assert.equal(f.connection.publish(SEND, {}), false);
});
test("password-change-required account stays disconnected until eligibility refresh", async t => {
  const f = fixture(t); f.state.profile.mustChangePassword = true;
  await f.start(); assert.equal(f.state.clients.length, 0); assert.equal(f.state.statuses.at(-1), "idle");
  f.state.profile.mustChangePassword = false; await f.start(); assert.equal(f.state.clients.length, 1);
});
test("navigation and focus checks keep the same account's active socket", async t => {
  const f = fixture(t); const client = await f.start();
  await f.connection.refreshSession(); await f.connection.refreshSession(true);
  assert.equal(f.state.clients.length, 1); assert.equal(client.closed, 0);
});
test("listeners share one broker subscription and final cleanup unsubscribes", async t => {
  const f = fixture(t); const client = await f.start(); const events = [];
  const first = f.connection.subscribe(PRIVATE, data => events.push([1, data]));
  const second = f.connection.subscribe(PRIVATE, data => events.push([2, data]));
  assert.equal(client.subscriptions.length, 1);
  client.subscriptions[0].callback({ body: '{"ok":true}' }); assert.equal(events.length, 2);
  first(); assert.equal(client.subscriptions[0].removed, false);
  second(); assert.equal(client.subscriptions[0].removed, true);
});
test("reconnect restores only the currently registered subscriptions", async t => {
  const f = fixture(t); const client = await f.start();
  f.connection.subscribe(PRIVATE, () => {});
  const remove = f.connection.subscribe(PUBLIC, () => {}); remove();
  await client.reconnect();
  assert.deepEqual(client.subscriptions.slice(2).map(s => s.destination), [PRIVATE]);
});
test("callbacks from a lost socket cannot deliver after reconnect", async t => {
  const f = fixture(t); const client = await f.start(); let events = 0;
  f.connection.subscribe(PRIVATE, () => events++); const old = client.subscriptions[0];
  await client.reconnect(); old.callback({ body: "{}" });
  assert.equal(events, 0); client.subscriptions.at(-1).callback({ body: "{}" }); assert.equal(events, 1);
});
test("disconnect rejects publishing and clears callbacks and retries", async t => {
  const f = fixture(t); const client = await f.start(); let events = 0;
  f.connection.subscribe(PRIVATE, () => events++);
  await f.connection.disconnect();
  client.subscriptions[0].callback({ body: "{}" });
  await f.connection.refreshSession();
  assert.equal(events, 0); assert.equal(client.active, false);
  assert.equal(f.state.clients.length, 1); assert.equal(f.connection.publish(SEND, {}), false);
  assert.deepEqual(client.connectHeaders, {});
});
test("identity changes close the previous socket and discard private listeners", async t => {
  const f = fixture(t); const first = await f.start(); let events = 0;
  f.connection.subscribe(PRIVATE, () => events++);
  f.state.profile = { userId: OTHER, mustChangePassword: false };
  const second = await f.start();
  first.subscriptions[0].callback({ body: "{}" });
  assert.equal(events, 0); assert.equal(first.active, false); assert.equal(second.subscriptions.length, 0);
  assert.deepEqual(f.state.identities, [ID, OTHER]);
});
test("old listener cleanup cannot remove a new identity's listener", async t => {
  const f = fixture(t); await f.start();
  const oldCleanup = f.connection.subscribe(PRIVATE, () => {});
  f.state.profile = { userId: OTHER, mustChangePassword: false }; const client = await f.start();
  f.connection.subscribe(PRIVATE, () => {}); oldCleanup();
  assert.equal(client.subscriptions[0].removed, false);
});
test("publishing only submits allowed chat paths while connected", async t => {
  const f = fixture(t); assert.equal(f.connection.publish(SEND, {}), false);
  const client = await f.start(); assert.equal(f.connection.publish(SEND, { body: "hello" }), true);
  assert.equal(client.published[0].body, '{"body":"hello"}');
  assert.equal(f.connection.publish(PUBLIC, {}), false);
  client.connected = false; assert.equal(f.connection.publish(SEND, {}), false);
  assert.equal(client.published.length, 1);
});
test("malformed JSON and a failing listener do not interrupt another listener", async t => {
  const f = fixture(t); const client = await f.start(); let events = 0;
  f.connection.subscribe(PRIVATE, () => { throw new Error("consumer"); });
  f.connection.subscribe(PRIVATE, () => events++);
  client.subscriptions[0].callback({ body: "broken" });
  client.subscriptions[0].callback({ body: "{}" }); assert.equal(events, 1);
});
test("unsupported destinations are rejected before subscribing", t => {
  const f = fixture(t);
  for (const path of ["/queue/notifications", "/user/other/queue/errors", "/topic/session.bad.queue"])
    assert.throws(() => f.connection.subscribe(path, () => {}));
});
test("late profile response cannot restart a logged-out connection", async t => {
  const pending = deferred(); const f = fixture(t, { loadSession: () => pending.promise });
  const refresh = f.connection.refreshSession(true); await f.connection.disconnect();
  pending.resolve({ userId: ID, mustChangePassword: false }); await refresh;
  assert.equal(f.state.clients.length, 0);
});
test("an older profile response cannot overwrite a newer identity", async t => {
  const old = deferred(); let loads = 0;
  const f = fixture(t, { loadSession: () => ++loads === 1 ? old.promise
    : Promise.resolve({ userId: OTHER, mustChangePassword: false }),
    requestTicket: async () => ({ token: "new-owner", userId: OTHER,
      loginExpiresAt: new Date(Date.now() + 3600000).toISOString() }) });
  const outdated = f.connection.refreshSession(true);
  await f.start(); old.resolve({ userId: ID, mustChangePassword: false }); await outdated;
  assert.deepEqual(f.state.identities, [OTHER]); assert.equal(f.state.clients.length, 1);
});
test("late client factory response is deactivated after logout", async t => {
  const pending = deferred(); const client = new FakeClient();
  const f = fixture(t, { createClient: () => pending.promise });
  const refresh = f.connection.refreshSession(true); await flush(); await f.connection.disconnect();
  pending.resolve(client); await refresh; assert.equal(client.active, false); assert.equal(client.closed, 1);
});
test("late ticket cannot authenticate a stopped connection", async t => {
  const pending = deferred(); const f = fixture(t, { requestTicket: () => pending.promise });
  await f.connection.refreshSession(true); const client = f.state.clients[0];
  await f.connection.disconnect();
  pending.resolve({ token: "late", userId: ID, loginExpiresAt: new Date(Date.now() + 3600000).toISOString() });
  await client.ready; assert.deepEqual(client.connectHeaders, {}); assert.equal(client.connected, false);
});
test("strict-mode style cleanup and restart leaves exactly one active client", async t => {
  const f = fixture(t); const first = await f.start();
  await f.connection.disconnect(); const second = await f.start();
  assert.equal(first.active, false); assert.equal(second.active, true);
  assert.equal(f.state.clients.filter(client => client.active).length, 1);
});
test("old asynchronous shutdown cannot overwrite a new connected status", async t => {
  const f = fixture(t); const first = await f.start(); const shutdown = deferred();
  first.deactivate = () => { first.active = false; first.connected = false; return shutdown.promise; };
  const stopping = f.connection.disconnect(); await f.start();
  shutdown.resolve(); await stopping;
  assert.equal(f.state.statuses.at(-1), "connected");
});
test("subscription count is bounded and cleanup frees capacity", t => {
  const f = fixture(t); const cleanups = [];
  for (let i = 0; i < 128; i++) {
    const id = i.toString(16).padStart(8, "0") + "-1111-1111-1111-111111111111";
    cleanups.push(f.connection.subscribe(`/topic/session.${id}.queue`, () => {}));
  }
  assert.throws(() => f.connection.subscribe(PUBLIC, () => {}));
  cleanups[0](); assert.doesNotThrow(() => f.connection.subscribe(PUBLIC, () => {}));
});
for (const status of [401, 403]) test(`ticket ${status} stops reconnection attempts`, async t => {
  const f = fixture(t, { requestTicket: async () => { throw { status }; } });
  const client = await f.start(); await f.connection.refreshSession();
  assert.equal(client.active, false); assert.equal(f.state.statuses.at(-1), "error");
  assert.equal(f.state.clients.length, 1);
});
test("wrong-owner and expired ticket responses cannot establish a connection", async t => {
  for (const ticket of [
    { token: "x", userId: OTHER, loginExpiresAt: new Date(Date.now() + 3600000).toISOString() },
    { token: "x", userId: ID, loginExpiresAt: new Date(Date.now() - 10000).toISOString() }
  ]) {
    const f = fixture(t, { requestTicket: async () => ticket });
    const client = await f.start(); assert.equal(client.connected, false); assert.deepEqual(client.connectHeaders, {});
  }
});
test("login expiry timer disconnects the authenticated connection", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const f = fixture(t); const client = await f.start();
  f.state.now += 3600001; t.mock.timers.tick(3600001); await flush();
  assert.equal(client.active, false); assert.equal(f.connection.publish(SEND, {}), false);
});
test("expiry guards sending and receiving even before a delayed timer runs", async t => {
  const f = fixture(t); const client = await f.start(); let events = 0;
  f.connection.subscribe(PRIVATE, () => events++); f.state.now += 3600001;
  assert.equal(f.connection.publish(SEND, {}), false);
  client.subscriptions[0].callback({ body: "{}" }); assert.equal(events, 0);
});
test("temporary ticket failure retries with a new client and ticket request", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] }); let calls = 0;
  const f = fixture(t, { requestTicket: async () => {
    if (++calls === 1) throw { status: 502 };
    return { token: "fresh", userId: ID, loginExpiresAt: new Date(Date.now() + 3600000).toISOString() };
  }});
  const first = await f.start(); assert.equal(first.active, false);
  t.mock.timers.tick(5000); await flush(); await f.state.clients.at(-1).ready;
  assert.equal(f.state.clients.length, 2); assert.equal(f.state.clients[1].connected, true);
});
test("a generic broker error preserves identity and retries with a fresh ticket", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const f = fixture(t); const client = await f.start(); client.onStompError({}); await flush();
  assert.equal(client.active, false); assert.equal(f.state.statuses.at(-1), "reconnecting");
  assert.deepEqual(f.state.identities, [ID]);
  t.mock.timers.tick(5000); await flush(); await f.state.clients.at(-1).ready;
  assert.equal(f.state.clients.at(-1).connected, true); assert.equal(f.state.tickets, 2);
});

test("three broker failures in a minute stop retrying without clearing identity; explicit Retry restores listeners", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const f = fixture(t); await f.start(); let received = 0;
  f.connection.subscribe(PRIVATE, () => received++);
  for (let failure = 0; failure < 3; failure++) {
    f.state.clients.at(-1).onStompError({}); await flush();
    if (failure < 2) { t.mock.timers.tick(5000); await flush(); await f.state.clients.at(-1).ready; }
  }
  assert.equal(f.state.statuses.at(-1), "error"); assert.deepEqual(f.state.identities, [ID]);
  t.mock.timers.tick(5000); await flush(); assert.equal(f.state.clients.length, 3);
  await f.start(); const recovered = f.state.clients.at(-1);
  assert.equal(recovered.connected, true); assert.equal(recovered.subscriptions.length, 1);
  recovered.subscriptions[0].callback({ body: "{}" }); assert.equal(received, 1);
  assert.equal(f.state.clients.filter(c => c.active).length, 1);
});

for (const status of [401, 403]) test(`broker recovery with confirmed session ${status} clears private identity`, async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] }); let forbidden = false;
  const f = fixture(t, { loadSession: async () => {
    if (forbidden) throw { status };
    return { userId: ID, mustChangePassword: false };
  }});
  const client = await f.start(); f.connection.subscribe(PRIVATE, () => assert.fail("old delivery"));
  forbidden = true; client.onStompError({}); await flush();
  t.mock.timers.tick(5000); await flush();
  assert.equal(f.state.identities.at(-1), null); assert.equal(f.state.statuses.at(-1), "error");
  client.subscriptions[0].callback({ body: "{}" }); assert.equal(f.connection.publish(SEND, {}), false);
  t.mock.timers.tick(5000); await flush(); assert.equal(f.state.clients.length, 1);
});

test("original login expiry still clears identity while broker recovery session checks are unavailable", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] }); let unavailable = false;
  const f = fixture(t, {
    loadSession: async () => { if (unavailable) throw { status: 502 }; return { userId: ID, mustChangePassword: false }; },
    requestTicket: async () => ({ token: "short-lived", userId: ID, loginExpiresAt: new Date(f.state.now + 10000).toISOString() })
  });
  const client = await f.start(); unavailable = true; client.onStompError({}); await flush();
  f.state.now += 5000; t.mock.timers.tick(5000); await flush();
  assert.deepEqual(f.state.identities, [ID]);
  f.state.now += 5001; t.mock.timers.tick(5001); await flush();
  assert.equal(f.state.identities.at(-1), null); assert.equal(f.state.statuses.at(-1), "disconnected");
  t.mock.timers.tick(10000); await flush(); assert.equal(f.state.clients.length, 1);
});

test("broker recovery checks the session again and restores current listeners without accepting old callbacks", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] }); let loads = 0;
  const f = fixture(t, { loadSession: async () => { loads++; return { userId: ID, mustChangePassword: false }; } });
  const first = await f.start(); let received = 0;
  f.connection.subscribe(PRIVATE, () => received++); const stale = first.subscriptions[0];
  first.onStompError({}); await flush(); assert.equal(f.connection.publish(SEND, {}), false);
  t.mock.timers.tick(5000); await flush(); await f.state.clients.at(-1).ready;
  assert.equal(loads, 2); stale.callback({ body: "{}" }); assert.equal(received, 0);
  f.state.clients.at(-1).subscriptions[0].callback({ body: "{}" }); assert.equal(received, 1);
});

test("logout during broker recovery cancels the retry and clears retained identity", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const f = fixture(t); const client = await f.start(); client.onStompError({}); await flush();
  await f.connection.disconnect(); t.mock.timers.tick(60000); await flush();
  assert.equal(f.state.clients.length, 1); assert.equal(f.state.identities.at(-1), null);
  assert.equal(f.state.statuses.at(-1), "disconnected");
});
test("logout clears a pending network retry", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const f = fixture(t, { loadSession: async () => { throw { status: 502 }; } });
  await f.start(); await f.connection.disconnect(); t.mock.timers.tick(10000); await flush();
  assert.equal(f.state.statuses.at(-1), "disconnected"); assert.equal(f.state.clients.length, 0);
});
test("session endpoint distinguishes signed-out from unavailable and forbidden", async t => {
  t.mock.method(globalThis, "fetch", async () => new Response("", { status: 401 }));
  assert.equal(await loadRealtimeSession(), null);
  for (const status of [403, 502]) {
    globalThis.fetch = async () => new Response("", { status });
    await assert.rejects(loadRealtimeSession(), error => error.status === status);
  }
  globalThis.fetch = async () => Response.json({ userId: ID, mustChangePassword: false });
  assert.equal((await loadRealtimeSession()).userId, ID);
});
test("endpoint accepts development localhost and configured HTTPS", () => {
  assert.equal(resolveRealtimeEndpoint(undefined, { hostname: "localhost", protocol: "http:" }, false), "http://localhost:8080/ws");
  assert.equal(resolveRealtimeEndpoint("https://api.example.test/ws", { hostname: "app.example.test", protocol: "https:" }, true), "https://api.example.test/ws");
});
test("endpoint rejects missing hosted configuration, mixed content and credential URLs", () => {
  const remote = { hostname: "app.example.test", protocol: "https:" };
  for (const value of [undefined, "http://api.example.test/ws", "https://u:p@api.example.test/ws", "https://api.example.test/ws?token=secret", "ws://api.example.test/ws", "https://localhost:8080/ws", "broken"])
    assert.throws(() => resolveRealtimeEndpoint(value, remote, true), RealtimeConfigurationError);
});

function mockWindow(t) {
  const target = new EventTarget(); const records = [];
  target.localStorage = { setItem: (key, value) => records.push([key, value]), removeItem: () => {} };
  const original = globalThis.window; globalThis.window = target;
  t.after(() => { if (original === undefined) delete globalThis.window; else globalThis.window = original; });
  return { target, records };
}
test("cross-tab BroadcastChannel logout is delivered and listener cleanup closes it", async t => {
  mockWindow(t); let calls = 0; const arrived = deferred();
  const cleanup = listenForRealtimeLogout(() => { calls++; arrived.resolve(); }); t.after(cleanup);
  announceRealtimeLogout();
  await Promise.race([arrived.promise, new Promise((_, reject) => {
    const timer = setTimeout(() => reject(new Error("logout broadcast timed out")), 1000); timer.unref();
  })]);
  assert.equal(calls, 1); cleanup(); announceRealtimeLogout(); await flush(); assert.equal(calls, 1);
});
test("storage fallback carries only a logout signal and listener cleanup removes it", t => {
  const { target, records } = mockWindow(t); const original = globalThis.BroadcastChannel;
  globalThis.BroadcastChannel = undefined; t.after(() => { globalThis.BroadcastChannel = original; });
  let calls = 0; const cleanup = listenForRealtimeLogout(() => calls++); t.after(cleanup);
  announceRealtimeLogout(); assert.equal(records.length, 1);
  assert.deepEqual(Object.keys(JSON.parse(records[0][1])).sort(), ["id", "type"]);
  const event = new Event("storage"); event.key = records[0][0]; event.newValue = records[0][1];
  target.dispatchEvent(event); assert.equal(calls, 1);
  cleanup(); target.dispatchEvent(event); assert.equal(calls, 1);
});
test("a cross-tab logout signal stops the other tab's active connection", async t => {
  mockWindow(t); const f = fixture(t); const client = await f.start(); const stopped = deferred();
  const cleanup = listenForRealtimeLogout(() => {
    void f.connection.disconnect().then(stopped.resolve);
  }); t.after(cleanup);
  announceRealtimeLogout();
  const timeout = setTimeout(() => stopped.resolve(), 1000);
  await stopped.promise; clearTimeout(timeout);
  assert.equal(client.active, false); assert.equal(f.state.statuses.at(-1), "disconnected");
});
test("disabled storage does not prevent same-tab logout cleanup", t => {
  const { target } = mockWindow(t); const original = globalThis.BroadcastChannel;
  globalThis.BroadcastChannel = undefined; t.after(() => { globalThis.BroadcastChannel = original; });
  target.localStorage.setItem = () => { throw new Error("blocked"); };
  assert.doesNotThrow(announceRealtimeLogout);
});
