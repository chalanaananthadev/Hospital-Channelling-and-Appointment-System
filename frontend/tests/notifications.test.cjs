const { test } = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript"), fs = require("node:fs");
require.extensions[".ts"] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
}).outputText, filename);
const { NotificationStore, readNotificationPage, readNotificationChange, notificationHref } = require("../src/lib/notifications.ts");
const vm = require("node:vm"), path = require("node:path");
function proxyRoute(upstream) {
  const source = fs.readFileSync(path.join(__dirname, "../src/app/api/proxy/[...path]/route.ts"), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const exports = {};
  class NextResponse extends Response {
    static json(value, init) { return new NextResponse(JSON.stringify(value), init); }
  }
  vm.runInNewContext(compiled, { exports, require(name) {
    if (name === "next/server") return { NextResponse };
    if (name === "@/lib/api") return { backendFetch: async () => upstream, extractClientIp: () => null };
    if (name === "@/lib/cookies") return { getAccessToken: async () => "test-only" };
    if (name === "@/lib/proxyCache") return { proxyCacheControl: () => "no-store" };
    throw Error(`Unexpected import ${name}`);
  }});
  return exports;
}
test("notification mark-read proxy preserves a successful bodyless 204", async () => {
  const route = proxyRoute(new Response(null, { status: 204 }));
  const response = await route.PATCH({ method: "PATCH", nextUrl: { search: "" }, text: async () => "" },
    { params: Promise.resolve({ path: ["realtime", "notifications", "test", "read"] }) });
  assert.equal(response.status, 204); assert.equal(await response.text(), "");
  assert.equal(response.headers.get("Cache-Control"), "no-store");
});
test("notification list proxy preserves its JSON body and status", async () => {
  const payload = JSON.stringify({ items: [], unreadCount: 0 });
  const route = proxyRoute(new Response(payload, { headers: { "Content-Type": "application/json" } }));
  const response = await route.GET({ method: "GET", nextUrl: { search: "" } },
    { params: Promise.resolve({ path: ["realtime", "notifications"] }) });
  assert.equal(response.status, 200); assert.equal(await response.text(), payload);
});
const A = "11111111-1111-1111-1111-111111111111", B = "22222222-2222-2222-2222-222222222222";
const flush = () => new Promise(resolve => setImmediate(resolve));
const deferred = () => { let resolve; const promise = new Promise(done => { resolve = done; }); return { promise, resolve }; };
const item = (id = A) => ({ id, type: "CALLED", title: "Your number was called", body: "Please attend", read: false,
  sessionId: B, appointmentId: B, createdAt: "2026-12-04T12:00:00Z" });
function fixture(t, options = {}) {
  const f = { page: { items: [], unreadCount: 0 }, states: [], marks: [], loads: 0 };
  f.store = new NotificationStore({ load: async () => { f.loads++; return f.page; },
    mark: async id => { f.marks.push(id); f.page = { items: f.page.items.map(n => n.id === id ? { ...n, read: true } : n), unreadCount: Math.max(0, f.page.unreadCount - 1) }; },
    changed: state => f.states.push(state), ...options });
  t.after(() => f.store.setOwner(null)); return f;
}
test("private signal validates UUID and supported change kind", () => {
  assert.deepEqual(readNotificationChange({ id: A, kind: "READ" }), { id: A, kind: "READ" });
  for (const value of [null, {}, { id: "bad", kind: "CREATED" }, { id: A, kind: "OTHER" }, { id: A, kind: "READ", userId: B }]) assert.equal(readNotificationChange(value), null);
});
test("notification page validates nullable links, counts and duplicate IDs", () => {
  const page = { items: [item()], unreadCount: 1 }; assert.deepEqual(readNotificationPage(page), page);
  assert.ok(readNotificationPage({ items: [{ ...item(), sessionId: null, appointmentId: null }], unreadCount: 1 }));
  for (const value of [{ ...page, unreadCount: -1 }, { items: [item(), item()], unreadCount: 2 },
    { items: [{ ...item(), createdAt: "bad" }], unreadCount: 1 }, { items: [{ ...item(), type: "OTHER" }], unreadCount: 1 },
    { items: [{ ...item(), appointmentId: "javascript:alert(1)" }], unreadCount: 1 }]) assert.equal(readNotificationPage(value), null);
});
test("notification links stay on the known appointment route", () => {
  assert.equal(notificationHref(item()), `/patient/appointments#appointment-${B}`);
  assert.equal(notificationHref({ ...item(), appointmentId: "https://evil.test" }), "/patient/appointments");
});
test("initial saved history loads without replaying toasts", async t => {
  const f = fixture(t); f.page = { items: [item()], unreadCount: 1 }; f.store.setOwner(A); await flush();
  assert.equal(f.states.at(-1).unreadCount, 1); assert.equal(f.states.at(-1).toast, null);
});
test("a live created signal refreshes and displays only one toast", async t => {
  const f = fixture(t); f.store.setOwner(A); await flush();
  f.page = { items: [item()], unreadCount: 1 };
  f.store.signal({ id: A, kind: "CREATED" }); f.store.signal({ id: A, kind: "CREATED" }); await flush();
  assert.equal(f.states.at(-1).toast.id, A); f.store.dismissToast();
  f.store.signal({ id: A, kind: "CREATED" }); await flush(); assert.equal(f.states.at(-1).toast, null);
});
test("multiple live notifications queue instead of overlapping", async t => {
  const f = fixture(t); f.store.setOwner(A); await flush();
  f.page = { items: [item(), item(B)], unreadCount: 2 };
  f.store.signal({ id: A, kind: "CREATED" }); f.store.signal({ id: B, kind: "CREATED" }); await flush();
  assert.equal(f.states.at(-1).toast.id, A); f.store.dismissToast(); assert.equal(f.states.at(-1).toast.id, B);
});
test("read signals refresh counts without producing a toast", async t => {
  const f = fixture(t); f.page = { items: [item()], unreadCount: 1 }; f.store.setOwner(A); await flush();
  f.page = { items: [{ ...item(), read: true }], unreadCount: 0 };
  f.store.signal({ id: A, kind: "READ" }); await flush();
  assert.equal(f.states.at(-1).unreadCount, 0); assert.equal(f.states.at(-1).toast, null);
});
test("marking read re-fetches authoritative count and repeated reads are harmless", async t => {
  const f = fixture(t); f.page = { items: [item()], unreadCount: 1 }; f.store.setOwner(A); await flush();
  assert.equal(await f.store.markRead(A), true); await flush(); await f.store.markRead(A);
  assert.equal(f.states.at(-1).unreadCount, 0); assert.deepEqual(f.marks, [A]);
});
test("an already read item cannot toast after a delayed created signal", async t => {
  const f = fixture(t); f.store.setOwner(A); await flush();
  f.page = { items: [{ ...item(), read: true }], unreadCount: 0 };
  f.store.signal({ id: A, kind: "CREATED" }); await flush(); assert.equal(f.states.at(-1).toast, null);
});
test("account change clears items count toast and pending writes", async t => {
  const f = fixture(t); f.page = { items: [item()], unreadCount: 1 }; f.store.setOwner(A); await flush();
  f.store.setOwner(B); assert.deepEqual(f.states.at(-1).items, []); assert.equal(f.states.at(-1).unreadCount, 0);
  assert.equal(f.states.at(-1).toast, null); f.page = { items: [], unreadCount: 0 }; await flush();
});
test("late fetch from the previous account cannot populate the next account", async t => {
  const pending = deferred(); let calls = 0;
  const f = fixture(t, { load: async () => ++calls === 1 ? pending.promise : { items: [], unreadCount: 0 } });
  f.store.setOwner(A); await flush(); f.store.setOwner(B); await flush();
  pending.resolve({ items: [item()], unreadCount: 1 }); await flush();
  assert.equal(f.states.at(-1).ownerId, B); assert.deepEqual(f.states.at(-1).items, []);
});
test("logout prevents delayed read completion from restoring private state", async t => {
  const pending = deferred(); let signal;
  const f = fixture(t, { mark: async (id, next) => { signal = next; await pending.promise; } });
  f.page = { items: [item()], unreadCount: 1 }; f.store.setOwner(A); await flush();
  const marking = f.store.markRead(A); f.store.setOwner(null); assert.equal(signal.aborted, true);
  pending.resolve(); assert.equal(await marking, false); await flush(); assert.deepEqual(f.states.at(-1).items, []);
});
test("network errors preserve last known data and allow retry", async t => {
  let broken = false;
  const f = fixture(t, { load: async () => { if (broken) throw Error("offline"); return { items: [item()], unreadCount: 1 }; } });
  f.store.setOwner(A); await flush(); broken = true; f.store.refresh(); await flush();
  assert.equal(f.states.at(-1).items.length, 1); assert.equal(f.states.at(-1).error, "offline");
  broken = false; f.store.refresh(); await flush(); assert.equal(f.states.at(-1).error, null);
});
test("invalid responses never replace private notification state", async t => {
  const f = fixture(t, { load: async () => ({ items: [item()], unreadCount: "wrong" }) });
  f.store.setOwner(A); await flush(); assert.equal(f.states.at(-1).hasLoaded, false);
  assert.deepEqual(f.states.at(-1).items, []); assert.ok(f.states.at(-1).error);
});
