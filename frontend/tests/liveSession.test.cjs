const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
require.extensions[".ts"] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
}).outputText, filename);
const { createRefreshQueue, readSessionUpdate, sessionTopic, queuePresentation } = require("../src/lib/liveSession.ts");
const { proxyCacheControl } = require("../src/lib/proxyCache.ts");
const ID = "11111111-1111-1111-1111-111111111111";
const flush = () => new Promise(resolve => setImmediate(resolve));
const deferred = () => { let resolve; const promise = new Promise(done => { resolve = done; }); return { promise, resolve }; };
const valid = () => ({ sessionId: ID, nowServing: 4, numbersLeft: 12, delayMinutes: 10,
  status: "IN_PROGRESS", timestamp: "2026-12-04T12:00:00Z" });

test("public update accepts only the defined safe shape", () => {
  assert.deepEqual(readSessionUpdate(valid()), valid());
  for (const change of [{ patientName: "private" }, { sessionId: "bad" }, { numbersLeft: -1 },
    { nowServing: 0 }, { delayMinutes: 1.5 }, { status: "OTHER" }, { timestamp: "invalid" }])
    assert.equal(readSessionUpdate({ ...valid(), ...change }), null);
  assert.equal(readSessionUpdate(null), null); assert.equal(readSessionUpdate([]), null);
  const missing = valid(); delete missing.nowServing; assert.equal(readSessionUpdate(missing), null);
  assert.notEqual(readSessionUpdate({ ...valid(), nowServing: null }), null);
});
test("session topics accept valid IDs and stay isolated", () => {
  assert.equal(sessionTopic(ID), `/topic/session.${ID}.queue`);
  assert.equal(sessionTopic(ID, "slots"), `/topic/session.${ID}.slots`);
  assert.throws(() => sessionTopic("../other"));
});
test("terminal visits never show an active serving indicator", () => {
  assert.equal(queuePresentation("IN_PROGRESS", 4, "COMPLETED").title, "Visit completed");
  assert.equal(queuePresentation("IN_PROGRESS", 4, "CANCELLED").title, "Appointment cancelled");
  assert.equal(queuePresentation("IN_PROGRESS", 4, "NO_SHOW").title, "Marked as no-show");
});
test("session states accurately describe an active booking", () => {
  assert.equal(queuePresentation("OPEN", null, "BOOKED").title, "Queue has not started");
  assert.equal(queuePresentation("IN_PROGRESS", 4, "BOOKED").title, "Now Serving #4");
  assert.equal(queuePresentation("IN_PROGRESS", null, "BOOKED").title, "Waiting for the next call");
  assert.equal(queuePresentation("CANCELLED", 4, "BOOKED").title, "Session cancelled");
  assert.equal(queuePresentation("COMPLETED", 4, "BOOKED").title, "Session ended");
});
test("availability and snapshots bypass cache while catalog caching stays in place", () => {
  for (const path of [["public", "sessions"], ["public", "realtime", "sessions", ID], ["manager", "realtime", "sessions"]])
    assert.equal(proxyCacheControl(path), "no-store");
  assert.equal(proxyCacheControl(["public", "doctors"]), "public, max-age=120");
  assert.equal(proxyCacheControl(["public", "specialisations"]), "public, max-age=120");
});
test("bursts coalesce into one read", async t => {
  let calls = 0; const queue = createRefreshQueue(async () => { calls++; }); t.after(() => queue.dispose());
  queue.request(); queue.request(); queue.request(); await flush(); assert.equal(calls, 1);
});
test("events during a request guarantee exactly one follow-up read", async t => {
  const pending = deferred(); let calls = 0;
  const queue = createRefreshQueue(async () => { if (++calls === 1) await pending.promise; }); t.after(() => queue.dispose());
  queue.request(); await flush(); queue.request(); queue.request(); assert.equal(calls, 1);
  pending.resolve(); await flush(); assert.equal(calls, 2);
});
test("resource change/disposal aborts the old fetch and suppresses its follow-up", async () => {
  const pending = deferred(); let signal, calls = 0, errors = 0;
  const queue = createRefreshQueue(async next => { signal = next; calls++; await pending.promise; throw Error("aborted"); }, () => errors++);
  queue.request(); await flush(); queue.request(); queue.dispose();
  assert.equal(signal.aborted, true); pending.resolve(); await flush(); queue.request(); await flush();
  assert.equal(calls, 1); assert.equal(errors, 0);
});
test("a failed refresh can be retried without losing the queue", async t => {
  let calls = 0, errors = 0;
  const queue = createRefreshQueue(async () => { if (++calls === 1) throw Error("offline"); }, () => errors++);
  t.after(() => queue.dispose()); queue.request(); await flush(); queue.request(); await flush();
  assert.equal(calls, 2); assert.equal(errors, 1);
});
