#!/usr/bin/env node
/*
 * Static checks for the site in src/. No dependencies: run `node tools/check.js`.
 * Exits with code 1 if any check fails.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..", "src");
const results = [];
function check(name, ok, detail) { results.push({ name, ok, detail: ok ? "" : detail || "" }); }

// 1. Load dictionaries
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "assets/js/i18n.js"), "utf8"), sandbox);
const I18N = sandbox.window.I18N;
const LANGS = ["kk", "ru", "en"];
check("dictionaries exist for kk, ru, en", LANGS.every(l => I18N[l]), "missing language");

function shape(v) {
  if (Array.isArray(v)) return "array:" + v.length + "[" + v.map(shape).join(",") + "]";
  if (v && typeof v === "object") return "{" + Object.keys(v).sort().map(k => k + ":" + shape(v[k])).join(",") + "}";
  return typeof v;
}
check("same keys and list lengths in all languages",
  shape(I18N.kk) === shape(I18N.ru) && shape(I18N.ru) === shape(I18N.en),
  "kk/ru/en dictionaries differ in structure");

function strings(v, out = []) {
  if (typeof v === "string") out.push(v);
  else if (v && typeof v === "object") Object.values(v).forEach(x => strings(x, out));
  return out;
}
for (const l of LANGS) {
  const s = strings(I18N[l]);
  check(`[${l}] no empty strings`, s.every(x => x.trim().length > 0), "empty string found");
  const todo = s.filter(x => /TODO/.test(x));
  check(`[${l}] no TODO placeholders`, todo.length === 0, todo.length + " TODO strings left");
}
const contact = JSON.stringify(sandbox.window.CONTACT_LINKS || {});
check("contact links have no TODO", !/TODO/.test(contact), "CONTACT_LINKS still has TODO");

// Kazakh-specific letters actually present in the kk text (sanity check it is Kazakh, not Russian)
check("[kk] contains Kazakh-specific letters (ә ғ қ ң ө ұ ү һ і)",
  /[әғқңөұүһі]/i.test(strings(I18N.kk).join(" ")), "no Kazakh letters found");

// 2. HTML markers required by the automated grader
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
check('<meta charset="utf-8">', /<meta charset="utf-8">/i.test(html));
check("viewport meta", /<meta name="viewport"[^>]*width=device-width/i.test(html));
check("<title> present", /<title>[^<]+<\/title>/i.test(html));
// Without JavaScript the page still has a meaningful title/description (same as the kk dictionary)
const rawTitle = (html.match(/<title>([^<]*)<\/title>/i) || [])[1];
const rawDesc = (html.match(/<meta name="description" content="([^"]*)"/i) || [])[1];
check("default <title> and description match kk text", rawTitle === I18N.kk.meta.title && rawDesc === I18N.kk.meta.description,
  "index.html title/description differ from I18N.kk.meta");
for (const l of LANGS) check(`button data-testid="lang-${l}"`, html.includes(`data-testid="lang-${l}"`));
for (const s of ["intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy"])
  check(`data-section="${s}"`, html.includes(`data-section="${s}"`));

// 3. Every data-i18n key used in HTML exists in every language
const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
const keys = [...html.matchAll(/data-i18n(?:-list|-cards|-alt|-aria)?="([^"]+)"/g)].map(m => m[1]);
const missing = [];
for (const l of LANGS) for (const k of keys) if (get(I18N[l], k) === undefined) missing.push(`${l}:${k}`);
check("all data-i18n keys exist", missing.length === 0, missing.join(", "));

// 4. Images have alt, no insecure http:// assets, local files exist
const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p); else files.push(p);
  }
})(root);
const textFiles = files.filter(f => /\.(html|css|js)$/.test(f));
const imgNoAlt = [], insecure = [], broken = [];
for (const f of textFiles) {
  const t = fs.readFileSync(f, "utf8");
  for (const m of t.matchAll(/<img\b[^>]*>/gi)) if (!/\balt="[^"]*"/i.test(m[0])) imgNoAlt.push(path.relative(root, f));
  for (const m of t.matchAll(/(?:src|href)=["']http:\/\/[^"']+/gi)) insecure.push(path.relative(root, f) + ": " + m[0]);
  if (f.endsWith(".html")) {
    for (const m of t.matchAll(/(?:src|href)="([^"#:?]+)"/g)) {
      const ref = m[1];
      const target = ref.startsWith("/") ? path.join(root, ref) : path.join(path.dirname(f), ref);
      if (!fs.existsSync(target)) broken.push(path.relative(root, f) + " -> " + ref);
    }
  }
}
check("every <img> has alt", imgNoAlt.length === 0, imgNoAlt.join(", "));
check("no http:// assets or links", insecure.length === 0, insecure.join(", "));
check("all local links/assets exist", broken.length === 0, broken.join(", "));

// 5. No secrets-looking strings
const secretRe = /(password|passwd|api[_-]?key|secret|token)\s*[:=]\s*["'][^"']{4,}/i;
const leaks = textFiles.filter(f => secretRe.test(fs.readFileSync(f, "utf8"))).map(f => path.relative(root, f));
check("no hard-coded secrets", leaks.length === 0, leaks.join(", "));

// Report
let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.ok ? "" : "  -> " + r.detail}`);
}
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
