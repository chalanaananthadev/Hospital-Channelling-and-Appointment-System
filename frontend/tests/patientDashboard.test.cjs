const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

function load(relative, dependencies = {}) {
  const filename = path.join(__dirname, "..", relative);
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true }
  }).outputText;
  const module = { exports: {} };
  vm.runInNewContext(code, { module, exports: module.exports, URLSearchParams,
    require: name => Object.hasOwn(dependencies, name) ? dependencies[name] : require(name)
  }, { filename });
  return module.exports;
}
const helpers = load("src/lib/patientDashboard.ts");
const statusLabels = load("src/lib/appointmentStatusLabels.ts");
const ID = "11111111-1111-1111-1111-111111111111";
const SECOND = "22222222-2222-2222-2222-222222222222";
const appointment = (extra = {}) => ({ appointmentId: ID, sessionType: "ONLINE", status: "IN_CONSULTATION",
  doctorName: "Synthetic Doctor", specialisationName: "Paediatrics", appointmentNumber: 1,
  sessionDate: "2026-12-05", estimatedTime: "20:00:00", ...extra });
const notice = (n, extra = {}) => ({ id: String(n), title: `Alert ${n}`, body: `Synthetic body ${n}`,
  read: false, createdAt: `2026-12-05T0${n}:00:00Z`, appointmentId: ID, ...extra });
const Link = ({ href, children, ...props }) => React.createElement("a", { href, ...props }, children);
const css = new Proxy({}, { get: (_, key) => key === "__esModule" ? false : String(key) });

test("only active ONLINE owned records produce consultation shortcuts", () => {
  const rows = [appointment(), ...["BOOKED", "ARRIVED", "COMPLETED", "CANCELLED", "NO_SHOW"].map(status => appointment({ status })),
    appointment({ sessionType: "PHYSICAL" }), appointment({ appointmentId: "../foreign" })];
  assert.equal(helpers.activeOnlineConsultations(rows).length, 1);
  assert.equal(helpers.activeOnlineConsultations([]).length, 0);
});
test("active shortcuts are ordered without mutating the source list", () => {
  const rows = [appointment({ appointmentId: SECOND, estimatedTime: "21:00:00" }), appointment()];
  assert.equal(helpers.activeOnlineConsultations(rows)[0].appointmentId, ID);
  assert.equal(rows[0].appointmentId, SECOND);
});
test("deep link round trips a valid ID and rejects malformed or unrelated URL values", () => {
  assert.equal(helpers.consultationHref(ID), `/patient/appointments?chat=${ID}#appointment-${ID}`);
  assert.equal(helpers.requestedConsultation(`?chat=${ID}`), ID);
  for (const input of ["", "?chat=../other", "?chat=https://elsewhere.test", "?chat=<script>", "?appointmentId=" + ID])
    assert.equal(helpers.requestedConsultation(input), null);
  assert.throws(() => helpers.consultationHref("../other"));
});
test("recent alerts use newest three saved dates and preserve input order/read flags", () => {
  const rows = [notice(1), notice(4, { read: true }), notice(2), notice(3)];
  const recent = helpers.recentNotifications(rows);
  assert.equal(recent.map(n => n.id).join(","), "4,3,2");
  assert.equal(rows.map(n => n.id).join(","), "1,4,2,3");
  assert.equal(recent[0].read, true);
});
test("alert dates use Asia/Colombo rather than the execution timezone", () => {
  assert.match(helpers.alertDate("2026-12-05T00:00:00Z"), /05:30|5:30/);
});
const { ActiveConsultations } = load("src/components/realtime/ActiveConsultations.tsx", {
  "next/link": Link, "@/lib/patientDashboard": helpers,
  "@/lib/appointmentStatusLabels": statusLabels, "./patient-dashboard.module.css": css
});
test("active panel links to actual appointment, escapes names, and does not infer eligibility from alerts", () => {
  const html = renderToStaticMarkup(React.createElement(ActiveConsultations, {
    appointments: [appointment({ doctorName: "<script>synthetic</script>" })], loading: false
  }));
  assert.ok(html.includes(helpers.consultationHref(ID)));
  assert.match(html, /Open consultation/); assert.match(html, /&lt;script&gt;/);
  assert.ok(!html.includes("<script>"));
});
test("active panel distinguishes loading, empty and failed refresh states", () => {
  const render = props => renderToStaticMarkup(React.createElement(ActiveConsultations, { appointments: [], loading: false, ...props }));
  assert.match(render({ loading: true }), /Checking your consultations/);
  assert.match(render({}), /You are not in a consultation right now/);
  assert.match(render({ unavailable: true }), /Visit status is unavailable/);
  assert.ok(!render({ unavailable: true }).includes("Open consultation"));
});
let alertState;
const { RecentAlerts } = load("src/components/realtime/NotificationAlerts.tsx", {
  "next/link": Link, "@/lib/patientDashboard": helpers,
  "@/lib/uiPresentation": load("src/lib/uiPresentation.ts"),
  "@/lib/notifications": { notificationHref: n => `/patient/appointments#appointment-${n.appointmentId}` },
  "./NotificationProvider": { useNotifications: () => alertState },
  "./notifications.module.css": css, "./patient-dashboard.module.css": css
});
const renderAlerts = state => {
  alertState = { items: [], hasLoaded: true, error: null, openDrawer: () => {}, ...state };
  return renderToStaticMarkup(React.createElement(RecentAlerts));
};
test("recent alert view displays three timestamps, read labels and appointment links", () => {
  const html = renderAlerts({ items: [notice(1), notice(2), notice(3), notice(4, { read: true })] });
  assert.ok(!html.includes("Alert 1")); assert.ok(html.indexOf("Alert 4") < html.indexOf("Alert 3"));
  assert.equal((html.match(/<time /g) || []).length, 3);
  assert.match(html, />Read</); assert.match(html, />Unread</);
  assert.match(html, />View all<\/button>/); assert.ok(html.includes(`#appointment-${ID}`));
});
test("recent alert view has distinct loading, empty and error states without hiding saved history", () => {
  assert.match(renderAlerts({ hasLoaded: false }), /Loading recent alerts/);
  assert.match(renderAlerts({}), /No alerts yet/);
  const failed = renderAlerts({ error: "Synthetic refresh error", items: [notice(1)] });
  assert.match(failed, /Showing last saved alerts/); assert.match(failed, /Alert 1/);
  assert.match(renderAlerts({ error: "Synthetic refresh error" }), /temporarily unavailable/);
});
