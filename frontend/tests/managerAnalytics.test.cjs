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
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true
    }
  }).outputText;
  const module = { exports: {} };
  vm.runInNewContext(
    code,
    {
      module,
      exports: module.exports,
      React,
      require: (name) => (Object.hasOwn(dependencies, name) ? dependencies[name] : require(name))
    },
    { filename }
  );
  return module.exports;
}

const helpers = load("src/lib/analyticsHelpers.ts");

test("preset date ranges calculate Today, Last 7 Days, Last 30 Days, and This Month", () => {
  const today = "2026-12-12";
  assert.deepEqual(helpers.buildPresetRange("today", today), { fromDate: "2026-12-12", toDate: "2026-12-12" });
  assert.deepEqual(helpers.buildPresetRange("7d", today), { fromDate: "2026-12-06", toDate: "2026-12-12" });
  assert.deepEqual(helpers.buildPresetRange("30d", today), { fromDate: "2026-11-13", toDate: "2026-12-12" });
  assert.deepEqual(helpers.buildPresetRange("month", today), { fromDate: "2026-12-01", toDate: "2026-12-12" });
});

test("date range validator rejects empty, malformed, and inverted date ranges", () => {
  assert.equal(helpers.validateDateRange("2026-12-01", "2026-12-12"), null);
  assert.ok(helpers.validateDateRange("2026-12-13", "2026-12-12"));
  assert.ok(helpers.validateDateRange("", "2026-12-12"));
  assert.ok(helpers.validateDateRange("12/01/2026", "2026-12-12"));
});

test("doctor rating formatting returns 'Not yet rated' when unrated", () => {
  assert.equal(helpers.formatDoctorRating(null, 0), "Not yet rated");
  assert.equal(helpers.formatDoctorRating(4.5, 0), "Not yet rated");
  assert.equal(helpers.formatDoctorRating(4.5, 3), "4.50 / 5.0");
});

test("consultation split computes accurate percentages and handles zero bookings", () => {
  const emptySplit = helpers.buildConsultationSplit([]);
  assert.equal(emptySplit[0].count, 0);
  assert.equal(emptySplit[0].percentage, 0);
  assert.equal(emptySplit[1].count, 0);
  assert.equal(emptySplit[1].percentage, 0);

  const split = helpers.buildConsultationSplit([
    { type: "PHYSICAL", count: 3, revenue: 9000 },
    { type: "ONLINE", count: 1, revenue: 2500 }
  ]);
  assert.equal(split[0].percentage, 75);
  assert.equal(split[1].percentage, 25);
});

const Link = ({ href, children, ...props }) => React.createElement("a", { href, ...props }, children);

test("ManagerNav exposes all 9 required sections and links Analytics & Reports to /manager/analytics", () => {
  const { ManagerNav } = load("src/components/manager/ManagerNav.tsx", {
    "next/link": Link
  });
  const html = renderToStaticMarkup(React.createElement(ManagerNav, { active: "analytics" }));
  for (const label of [
    "Overview",
    "Sessions",
    "Doctors",
    "Rooms",
    "Specialisations",
    "Reception",
    "Hospital Notices",
    "Feedback Moderation",
    "Analytics &amp; Reports"
  ]) {
    assert.ok(html.includes(label), `Missing nav section: ${label}`);
  }
  assert.ok(html.includes('href="/manager/analytics"'));
  assert.ok(html.includes('href="/manager/reception"'));
});

test("ManagerAnalyticsDashboard renders accessible loading state without crashing", () => {
  const { ManagerAnalyticsDashboard } = load("src/components/manager/ManagerAnalyticsDashboard.tsx", {
    "next/link": Link,
    "@/components/portal/FeedbackStates": {
      AlertBanner: ({ message }) => React.createElement("div", { role: "status" }, message),
      EmptyState: ({ title, description }) => React.createElement("div", null, title, description),
      TableSkeleton: () => React.createElement("div", null, "Loading skeleton")
    },
    "@/components/portal/StatusBadge": {
      StatusBadge: ({ value, label }) => React.createElement("span", null, label || value)
    },
    "@/components/realtime": {
      ConnectionIndicator: () => React.createElement("span", null, "Live"),
      useRealtime: () => ({ userId: "mgr-1" }),
      useSessionRefresh: () => ({ syncing: false, error: null, lastSyncedAt: null })
    },
    "@/components/realtime/UiIcon": {
      UiIcon: () => React.createElement("span")
    },
    "@/lib/analyticsHelpers": helpers,
    "@/lib/appointmentStatusLabels": {
      appointmentStatusLabel: (v) => v
    },
    "@/lib/portalClient": {
      buildQuery: () => "",
      formatLkr: (n) => `LKR ${Number(n || 0).toFixed(2)}`,
      formatTime12h: (t) => t,
      portalRequest: async () => null,
      todayColomboIso: () => "2026-12-12"
    }
  });

  const html = renderToStaticMarkup(React.createElement(ManagerAnalyticsDashboard));
  assert.match(html, /Hospital Analytics/);
  assert.match(html, /Today/);
  assert.match(html, /Last 7 Days/);
  assert.match(html, /Last 30 Days/);
  assert.match(html, /This Month/);
  assert.match(html, /aria-busy="true"/);
});
