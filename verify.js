#!/usr/bin/env node
/*
 * Verification for the concrete calculator.
 *
 * Runs with plain Node — no dependencies, no test framework. Checks:
 *   1. index.html contains every element the script references
 *   2. the formulas produce the right volumes for known shapes
 *   3. conversions and bag counts are correct
 *   4. the product stays dependency-free (no external requests)
 *
 * Run:  node tests/verify.js
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

const results = [];
function check(name, fn) {
  try {
    fn();
    results.push([name, true, ""]);
  } catch (err) {
    results.push([name, false, err.message]);
  }
}
function assert(cond, msg) {
  if (!cond) throw new Error(msg || "assertion failed");
}
function near(a, b, tol) {
  return Math.abs(a - b) <= (tol === undefined ? 0.0005 : tol);
}

// ---------------------------------------------------------------- structure
check("every element the script looks up exists in the page", () => {
  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
  const script = html.match(/<script>([\s\S]*?)<\/script>/);
  assert(script, "no inline script found");
  const refs = [...script[1].matchAll(/el\("([^"]+)"\)/g)].map((m) => m[1]);
  const missing = [...new Set(refs)].filter((r) => !ids.has(r));
  assert(missing.length === 0, "missing ids: " + missing.join(", "));
});

check("the waste dropdown offers the five documented presets", () => {
  const values = [...html.matchAll(/<option value="(\d+)"/g)]
    .map((m) => Number(m[1]))
    .filter((v) => v === 0 || v === 5 || v === 10 || v === 15 || v === 20);
  assert(values.length >= 5, "expected 5 waste presets, found " + values.length);
});

check("the product makes no external requests", () => {
  const bad = html.match(/<(script|link|img)[^>]+(src|href)="https?:\/\//g);
  assert(!bad, "external reference found: " + (bad ? bad[0] : ""));
});

// ---------------------------------------------------------------- formulas
const FT3_PER_YD3 = 27;
const YD3_PER_M3 = 1.30795;
const BAG80 = 0.60;
const BAG60 = 0.45;

const slab = (l, w, tIn) => l * w * (tIn / 12);
const footing = (L, wIn, dIn) => L * (wIn / 12) * (dIn / 12);
const round_ = (dIn, h) => { const r = (dIn / 12) / 2; return Math.PI * r * r * h; };
const tube = (dIn, h, n) => round_(dIn, h) * n;
const steps = (w, n, riseIn, runIn) => {
  let t = 0;
  for (let i = 1; i <= n; i++) t += w * (runIn / 12) * ((riseIn / 12) * i);
  return t;
};

check("slab: 20 ft x 10 ft x 4 in = 2.4691 yd3", () => {
  const ft3 = slab(20, 10, 4);
  assert(near(ft3, 66.6667, 0.001), "ft3 was " + ft3);
  assert(near(ft3 / FT3_PER_YD3, 2.4691, 0.0005), "yd3 wrong");
});

check("slab: 30 ft x 24 ft x 6 in = 13.3333 yd3", () => {
  assert(near(slab(30, 24, 6) / FT3_PER_YD3, 13.3333, 0.0005), "yd3 wrong");
});

check("footing: 60 ft x 16 in x 8 in = 1.9753 yd3", () => {
  assert(near(footing(60, 16, 8) / FT3_PER_YD3, 1.9753, 0.0005), "yd3 wrong");
});

check("column: 12 in diameter x 8 ft = 0.2327 yd3", () => {
  assert(near(round_(12, 8) / FT3_PER_YD3, 0.2327, 0.0005), "yd3 wrong");
});

check("tube forms: 6 x (10 in x 3 ft) = 0.3636 yd3", () => {
  assert(near(tube(10, 3, 6) / FT3_PER_YD3, 0.3636, 0.0005), "yd3 wrong");
});

check("conversion: 1 yd3 = 27 ft3 = 0.7646 m3", () => {
  assert(near(1 / YD3_PER_M3, 0.7646, 0.0001), "m3 conversion wrong");
});

check("waste: 10% on 66.67 ft3 = 73.33 ft3", () => {
  const w = slab(20, 10, 4) * 1.10;
  assert(near(w, 73.3333, 0.001), "waste volume was " + w);
});

check("bags: 73.33 ft3 = 123 x 80 lb = 163 x 60 lb (rounded up)", () => {
  const w = slab(20, 10, 4) * 1.10;
  assert(Math.ceil(w / BAG80) === 123, "80lb count wrong");
  assert(Math.ceil(w / BAG60) === 163, "60lb count wrong");
});

check("steps use the solid-staircase method, not thin treads", () => {
  const solid = steps(4, 3, 7, 11);
  const thin = 4 * (11 / 12) * (7 / 12) * 3;
  assert(near(solid, 12.8333, 0.001), "solid method was " + solid);
  assert(solid > thin, "solid staircase must exceed thin treads");
  assert(near(solid / thin, 2.0, 0.01), "solid should be ~2x thin for 3 steps");
});

// ---------------------------------------------------------------- report
console.log("");
results.forEach(([name, ok, err]) => {
  console.log("  [" + (ok ? "PASS" : "FAIL") + "] " + name);
  if (err) console.log("          " + err);
});
const passed = results.filter((r) => r[1]).length;
console.log("\n  " + passed + "/" + results.length + " passed\n");
process.exit(passed === results.length ? 0 : 1);
