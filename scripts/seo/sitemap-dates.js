#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports -- plain Node script */
/**
 * Writes src/lib/sitemapDates.json: for every page (src/app/**\/page.tsx),
 * the date of the last commit that changed it, from the FULL local git
 * history.
 *
 * Why (Search Console, Dec 2026): Vercel builds from a shallow clone, so
 * `git log -- <file>` there stops at the oldest commit it has, and 176 of 185
 * sitemap URLs went out with the same <lastmod> (20 Nov 2026). Google ignores
 * lastmod it can't trust. lib/sitemapData.ts uses git as before, but falls back
 * to this file when the history it sees is cut off.
 *
 * Run after changing pages, before committing:  npm run seo:dates
 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");
const APP = path.join(ROOT, "src", "app");
const OUT = path.join(ROOT, "src", "lib", "sitemapDates.json");

const shallow = execFileSync("git", ["rev-parse", "--is-shallow-repository"], { cwd: ROOT, encoding: "utf8" }).trim();
if (shallow === "true") {
  console.error("This clone is shallow; run this in a full clone (git fetch --unshallow).");
  process.exit(1);
}

const dates = {};
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) {
      if (name === "api" || name === "admin" || name.startsWith("[")) continue;
      walk(full);
    } else if (name === "page.tsx") {
      const rel = path.relative(ROOT, full).replace(/\\/g, "/");
      const route = "/" + path.relative(APP, dir).replace(/\\/g, "/").replace(/\(.*?\)\/?/g, "");
      // --follow --diff-filter=r: a commit that only moved the file (the
      // route-group move, Dec 2026) is not a content change.
      const iso = execFileSync("git", ["log", "-1", "--follow", "--diff-filter=r", "--format=%cI", "--", rel], { cwd: ROOT, encoding: "utf8" }).trim();
      if (iso) dates[route === "/." || route === "/" ? "" : route] = iso;
    }
  }
}
walk(APP);

const sorted = Object.fromEntries(Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
console.log(`Wrote ${Object.keys(sorted).length} page dates to ${path.relative(ROOT, OUT)}`);
