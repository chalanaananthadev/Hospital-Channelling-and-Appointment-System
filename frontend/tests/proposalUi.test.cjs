const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm"), ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
function load(file, dependencies = {}) {
  const filename = path.join(__dirname, "..", file), module = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true
  } }).outputText;
  vm.runInNewContext(code, { module, exports: module.exports,
    require: name => Object.hasOwn(dependencies, name) ? dependencies[name] : require(name) }, { filename });
  return module.exports;
}
const presentation = load("src/lib/uiPresentation.ts");
test("doctor active KPI excludes terminal visits and terminal sessions", () => {
  const queue = ["BOOKED", "ARRIVED", "IN_CONSULTATION", "COMPLETED", "NO_SHOW", "CANCELLED"].map(status => ({ status }));
  assert.equal(presentation.activeAppointmentCount("IN_PROGRESS", queue), 3);
  for (const status of ["CANCELLED", "COMPLETED"]) assert.equal(presentation.activeAppointmentCount(status, queue), 0);
  assert.equal(presentation.activeAppointmentCount("OPEN", []), 0);
});
test("doctor serving number requires an ongoing session and a current consultation", () => {
  assert.equal(presentation.doctorServingNumber("IN_PROGRESS", { appointmentNumber: 4 }), 4);
  assert.equal(presentation.doctorServingNumber("IN_PROGRESS", null), null);
  for (const status of ["SCHEDULED", "OPEN", "COMPLETED", "CANCELLED"])
    assert.equal(presentation.doctorServingNumber(status, { appointmentNumber: 4 }), null);
});
test("connection retry is offered only for a retained identity in the error state", () => {
  let state = { status: "error", userId: "synthetic", refreshSession: async () => {} };
  const { ConnectionIndicator } = load("src/components/realtime/ConnectionIndicator.tsx", {
    "./RealtimeProvider": { useRealtime: () => state }, "./realtime.module.css": {}
  });
  const render = () => renderToStaticMarkup(React.createElement(ConnectionIndicator));
  assert.match(render(), /Retry live updates/);
  state = { ...state, userId: null }; assert.doesNotMatch(render(), /Retry live updates/);
  state = { ...state, userId: "synthetic", status: "reconnecting" }; assert.doesNotMatch(render(), /Retry live updates/);
});
const row = extra => ({ sessionId: "one", doctorName: "Synthetic Doctor", status: "OPEN", waiting: 3,
  numbersLeft: 2, delayMinutes: 0, nowServing: null, ...extra });
test("operations totals exclude terminal waits/availability and historical delays", () => {
  const result = presentation.monitorSummary([row({ status: "IN_PROGRESS", delayMinutes: 10 }), row({ sessionId: "two" }),
    row({ sessionId: "closed", status: "COMPLETED", waiting: 99, numbersLeft: 99, delayMinutes: 99 }), row({ status: "CANCELLED" })]);
  assert.deepEqual(JSON.parse(JSON.stringify(result)), { active: 1, waiting: 6, available: 4, delayed: 1 });
});
test("operations empty snapshot has zero summary", () => {
  assert.equal(Object.values(presentation.monitorSummary([])).reduce((a, b) => a + b, 0), 0);
});
test("observed activity reports changes once and never invents private fields", () => {
  const before = [row({ patientName: "Must not appear" })], after = [row({ nowServing: 1, waiting: 2, status: "IN_PROGRESS" })];
  const changes = presentation.monitorChanges(before, after);
  assert.equal(changes.length, 1); assert.match(changes[0], /serving #1/); assert.match(changes[0], /2 ready/);
  assert.ok(!changes[0].includes("Must not appear")); assert.equal(presentation.monitorChanges(after, after).length, 0);
});
test("delay reset and new session observation are explicit", () => {
  assert.match(presentation.monitorChanges([row({ delayMinutes: 12 })], [row()])[0], /delay 0 min/);
  assert.match(presentation.monitorChanges([], [row()])[0], /added to this view/);
});
test("all terminal appointments are historical and notifications use distinct tones", () => {
  for (const value of ["COMPLETED", "CANCELLED", "NO_SHOW"]) assert.equal(presentation.isTerminalAppointment(value), true);
  for (const value of ["BOOKED", "ARRIVED", "IN_CONSULTATION"]) assert.equal(presentation.isTerminalAppointment(value), false);
  assert.equal(presentation.notificationTone("SESSION_CANCELLED"), "danger");
  assert.equal(presentation.notificationTone("SESSION_DELAYED"), "warning");
  assert.equal(presentation.notificationTone("CONSULTATION_STARTED"), "success");
  assert.equal(presentation.notificationTone("CALLED"), "info");
  assert.equal(presentation.notificationTone("THREE_AWAY"), "info");
});
const css = new Proxy({}, { get: (_, key) => key === "__esModule" ? false : String(key) });
const { appointmentStatusLabel } = load("src/lib/appointmentStatusLabels.ts");
const { StatusPill } = load("src/components/realtime/StatusPill.tsx", {
  "./proposal-ui.module.css": css, "@/lib/appointmentStatusLabels": { appointmentStatusLabel }
});
test("status pills retain readable labels rather than relying on color", () => {
  for (const status of ["BOOKED", "ARRIVED", "IN_CONSULTATION", "COMPLETED", "NO_SHOW", "CANCELLED", "SCHEDULED", "OPEN", "IN_PROGRESS", "PAID", "PENDING"])
    assert.ok(renderToStaticMarkup(React.createElement(StatusPill, { value: status })).includes(appointmentStatusLabel(status)));
});
const ID = "11111111-1111-1111-1111-111111111111", OTHER = "22222222-2222-2222-2222-222222222222";
test("closed-card alerts label their historical meaning and preserve the read action", () => {
  const { AppointmentAlerts } = load("src/components/realtime/NotificationAlerts.tsx", {
    "next/link": () => null, "@/lib/notifications": {}, "@/lib/uiPresentation": presentation,
    "@/lib/patientDashboard": { alertDate: () => "Synthetic timestamp" },
    "./notifications.module.css": css, "./patient-dashboard.module.css": css,
    "./NotificationProvider": { useNotifications: () => ({ items: [{ id: ID, appointmentId: ID, read: false,
      title: "Earlier start", body: "Synthetic notice", type: "CONSULTATION_STARTED", createdAt: "2026-12-05T00:00:00Z" }], marking: [], markRead: () => {} }) }
  });
  const html = renderToStaticMarkup(React.createElement(AppointmentAlerts, { appointmentId: ID, sessionId: OTHER, appointmentStatus: "COMPLETED" }));
  assert.match(html, /EARLIER UPDATE/); assert.match(html, /APPOINTMENT CLOSED/);
  assert.match(html, /<time /); assert.match(html, /Mark as read/); assert.match(html, /data-tone="history"/);
});

// Deterministic hook lifecycle runner: execute the real hook with React boundaries supplied.
function unreadHarness() {
  const cells = []; let cursor = 0, effects = [], callback, destination, userId = ID;
  const hooks = {
    useRef: value => { const i = cursor++; return cells[i] ??= { current: value }; },
    useState: value => { const i = cursor++; if (!cells[i]) cells[i] = { value };
      return [cells[i].value, update => { cells[i].value = typeof update === "function" ? update(cells[i].value) : update; }]; },
    useEffect: (effect, deps) => { const i = cursor++; if (!cells[i] || deps.some((d, j) => d !== cells[i][j])) { cells[i] = deps; effects.push(effect); } }
  };
  const chat = load("src/lib/chat.ts", { "./liveSession": {} });
  const { useChatUnread } = load("src/components/realtime/useChatUnread.ts", {
    react: hooks, "@/lib/chat": chat, "./RealtimeProvider": {
      useRealtime: () => ({ userId, identityVersion: userId ? 1 : 2 }),
      useRealtimeSubscription: (path, listener) => { destination = path; callback = listener; }
    }
  });
  const render = (id = OTHER, visible = false) => { cursor = 0; effects = []; let result = useChatUnread(id, visible); effects.forEach(fn => fn()); return result; };
  return { render, emit: m => callback(m), logout: () => { userId = null; }, destination: () => destination };
}
const message = extra => ({ id: "33333333-3333-3333-3333-333333333333", appointmentId: OTHER, senderId: OTHER,
  senderName: "Synthetic Patient", body: "Synthetic message", createdAt: "2026-12-05T00:00:00Z", clientId: null, ...extra });
test("chat tab counts only unseen other-participant live messages", () => {
  const h = unreadHarness(); h.render(); h.emit(message()); h.emit(message());
  assert.equal(h.render(), 1);
  h.emit(message({ id: "44444444-4444-4444-4444-444444444444", senderId: ID }));
  h.emit(message({ appointmentId: ID })); assert.equal(h.render(), 1);
});
test("opening chat clears local count and visible messages do not add unread", () => {
  const h = unreadHarness(); h.render(); h.emit(message()); assert.equal(h.render(), 1);
  assert.equal(h.render(OTHER, true), 0); h.emit(message({ id: "44444444-4444-4444-4444-444444444444" }));
  assert.equal(h.render(OTHER, true), 0); h.render(OTHER, false); assert.equal(h.render(), 0);
});
test("appointment switches and logout hide the old local chat count", () => {
  const h = unreadHarness(); h.render(); h.emit(message()); assert.equal(h.render(), 1);
  assert.equal(h.render(ID), 0); h.logout(); assert.equal(h.render(ID), 0); assert.equal(h.destination(), null);
});
