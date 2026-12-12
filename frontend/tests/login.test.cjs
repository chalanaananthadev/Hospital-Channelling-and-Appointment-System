const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

// Execute actual TS/TSX modules with only framework/network boundaries replaced.
function load(relative, dependencies) {
  const filename = path.join(__dirname, "..", relative);
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true }
  }).outputText;
  const module = { exports: {} };
  vm.runInNewContext(code, { module, exports: module.exports,
    require: name => Object.hasOwn(dependencies, name) ? dependencies[name] : require(name)
  }, { filename });
  return module.exports;
}

test("initial login HTML uses POST and disables credential controls before hydration", () => {
  const navigation = { useRouter: () => ({}), useSearchParams: () => new URLSearchParams() };
  const passwordInput = load("src/components/auth/PasswordInput.tsx", {});
  const loginForm = load("src/components/auth/PortalLoginForm.tsx", {
    "next/navigation": navigation,
    "next/link": { __esModule: true, default: (props) => React.createElement("a", props) },
    "@/components/auth/PasswordInput": passwordInput
  });
  const { default: LoginPage } = load("src/app/(public)/login/page.tsx", {
    "next/navigation": navigation,
    "@/components/auth/PortalLoginForm": loginForm
  });
  const html = renderToStaticMarkup(React.createElement(LoginPage));
  const form = html.match(/<form\b[^>]*>/)?.[0];
  assert.ok(form);
  assert.match(form, /method="post"/);
  assert.match(form, /action="\/api\/auth\/login"/);
  for (const name of ["email", "password"]) {
    const input = html.match(new RegExp(`<input[^>]*name="${name}"[^>]*>`))?.[0];
    assert.ok(input); assert.match(input, /disabled=""/);
  }
  assert.match(html, /class="auth-show-password"/);
  assert.match(html, /<button[^>]*class="ds-btn[^"]*"[^>]*disabled=""[^>]*>Preparing sign in/);
  assert.match(html, /<noscript>.*Enable JavaScript to sign in/);
});

function loginRoute() {
  let calls = 0;
  const { POST } = load("src/app/api/auth/login/route.ts", {
    "next/server": { NextResponse: { json: (body, options) => ({ body, ...options }) } },
    "@/lib/api": {
      backendFetch: async () => { calls++; return { ok: false, status: 401,
        json: async () => ({ message: "Invalid email or password" }) }; },
      extractClientIp: () => null
    },
    "@/lib/cookies": { ACCESS_COOKIE: "test", cookieOptions: async () => ({}) }
  });
  return { POST, calls: () => calls };
}

test("native or missing content types are rejected without reading credentials or calling backend", async () => {
  for (const type of [null, "application/x-www-form-urlencoded", "multipart/form-data; boundary=test", "text/plain"]) {
    const route = loginRoute();
    const result = await route.POST({ headers: { get: () => type },
      json: async () => { throw Error("Must not read credentials"); } });
    assert.equal(result.status, 415);
    assert.equal(result.headers["Cache-Control"], "no-store");
    assert.equal(route.calls(), 0);
  }
});

test("JSON login without portal is rejected without calling backend", async () => {
  const route = loginRoute();
  const result = await route.POST({ headers: { get: () => "application/json; charset=UTF-8" },
    json: async () => ({ email: "synthetic@example.test", password: "synthetic" }) });
  assert.equal(route.calls(), 0);
  assert.equal(result.status, 415);
});

test("JSON login with charset still reaches existing backend authentication", async () => {
  const route = loginRoute();
  const result = await route.POST({ headers: { get: () => "application/json; charset=UTF-8" },
    json: async () => ({ email: "synthetic@example.test", password: "synthetic", portal: "patient" }) });
  assert.equal(route.calls(), 1);
  assert.equal(result.status, 401);
  assert.equal(result.body.message, "Invalid email or password");
});

test("BFF rejects staff role for patient portal without setting session cookie", async () => {
  const cookieCalls = [];
  const { POST } = load("src/app/api/auth/login/route.ts", {
    "next/server": {
      NextResponse: {
        json: (body, options) => ({
          body,
          cookies: { set: (...args) => { cookieCalls.push(args); } },
          headers: { set() {} },
          ...options
        })
      }
    },
    "@/lib/api": {
      backendFetch: async () => ({
        ok: true,
        status: 200,
        json: async () => ({
          accessToken: "should-not-set",
          role: "DOCTOR",
          userId: "id",
          fullName: "Doc",
          mustChangePassword: false
        })
      }),
      extractClientIp: () => null
    },
    "@/lib/cookies": { ACCESS_COOKIE: "mc_access", cookieOptions: async () => ({}) }
  });
  const result = await POST({
    headers: { get: () => "application/json" },
    json: async () => ({
      email: "doctor@lankacare.lk",
      password: "secret",
      portal: "patient"
    })
  });
  assert.equal(result.status, 401);
  assert.equal(result.body.message, "Invalid email or password");
  assert.ok(cookieCalls.some((args) => args[1] === "" && args[2]?.maxAge === 0));
});
