#!/usr/bin/env node
/**
 * Generate all_code.txt using git ls-files (avoids find on restricted folders).
 * Run from repo root: node scripts/generate-all-code.mjs
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "all_code.txt");

const EXCLUDE_PREFIX = ["docs/Github reports/"];
const EXCLUDE_NAME = new Set(["all_code.txt", ".env", "package-lock.json"]);

function included(rel) {
  if (EXCLUDE_NAME.has(rel)) return false;
  if (rel.includes("node_modules/") || rel.includes(".next/") || rel.includes("/target/")) {
    return false;
  }
  return !EXCLUDE_PREFIX.some((p) => rel.startsWith(p));
}

function exts(rel) {
  return /\.(java|ts|tsx|css|sql|cjs|mjs|yml|yaml|properties|xml|sh|md|txt|json|html|example)$/i.test(
    rel
  );
}

function walk(dir, base = "") {
  const found = [];
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    if (name.name === "node_modules" || name.name === ".next" || name.name === "target" || name.name === ".git") {
      continue;
    }
    const rel = base ? `${base}/${name.name}` : name.name;
    const abs = path.join(dir, name.name);
    if (name.isDirectory()) {
      found.push(...walk(abs, rel));
    } else if (name.isFile() && included(rel) && exts(rel)) {
      found.push(rel);
    }
  }
  return found;
}

let files;
try {
  const raw = execSync("git ls-files", { cwd: ROOT, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
  files = raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((rel) => included(rel) && exts(rel));
} catch {
  console.warn("git ls-files unavailable; walking filesystem from repo root...");
  files = walk(ROOT);
}

files.sort();

let out =
  `MediChannel — full source bundle (auto-generated)\n` +
  `Generated: ${new Date().toISOString()}\n` +
  `Repository: ${ROOT}\n` +
  `Files: ${files.length}\n` +
  `${"=".repeat(80)}\n\n`;

for (const rel of files) {
  const abs = path.join(ROOT, rel);
  let body;
  try {
    body = fs.readFileSync(abs, "utf8");
  } catch {
    continue;
  }
  out += `\n${"#".repeat(80)}\n# FILE: ${rel}\n${"#".repeat(80)}\n\n${body}\n`;
}

fs.writeFileSync(OUT, out, "utf8");
const stats = fs.statSync(OUT);
console.log(`Wrote ${OUT} (${files.length} files, ${stats.size} bytes)`);