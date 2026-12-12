const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const ts = require("typescript");

function loadPortalAccess() {
  const target = path.join(__dirname, "../src/lib/portalAccess.ts");
  const source = require("node:fs").readFileSync(target, "utf8");
  const exports = {};
  const module = { exports };
  const fn = new Function(
    "exports",
    "module",
    ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
    }).outputText
  );
  fn(exports, module);
  return module.exports;
}

const { safeNext, roleMayAccessPath, isStaffArea, loginPathForArea } = loadPortalAccess();

test("patient cannot use staff next URL", () => {
  assert.equal(safeNext("/admin", "CUSTOMER"), null);
  assert.equal(safeNext("/doctor", "CUSTOMER"), null);
  assert.equal(safeNext("/patient/appointments", "CUSTOMER"), "/patient/appointments");
});

test("doctor cannot use patient next URL", () => {
  assert.equal(safeNext("/patient", "DOCTOR"), null);
  assert.equal(safeNext("/doctor", "DOCTOR"), "/doctor");
});

test("open redirect blocked", () => {
  assert.equal(safeNext("//evil.com", "ADMIN"), null);
  assert.equal(safeNext("https://evil.com", "ADMIN"), null);
});

test("staff areas use staff login path", () => {
  assert.equal(loginPathForArea("/admin"), "/staff/login");
  assert.equal(loginPathForArea("/patient"), "/login");
  assert.equal(isStaffArea("/manager/sessions"), true);
  assert.equal(roleMayAccessPath("MANAGER", "/doctor"), false);
});
