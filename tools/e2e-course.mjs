// End-to-end check of the Course tab in the demo site. Serve the repo on :8765 first (python3 -m http.server 8765).
// Usage: node tools/e2e-course.mjs [outdir]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { lessonById } from "../course/csp/index.js";
import { mkdirSync } from "node:fs";
const out = process.argv[2] || "tools/.shots";
mkdirSync(out, { recursive: true });
const BASE = "http://localhost:8765/index.html?demo";
const errors = [];
const assert = (c, m) => { if (!c) { errors.push(m); console.log("  FAIL:", m); } };
const byId = Object.fromEntries(Object.values(lessonById).flatMap((l) => l.practice.map((it) => [it.id, it])));
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
await ctx.clock.install({ time: new Date("2027-01-26T09:00:00") });
const page = await ctx.newPage();
page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
page.on("console", (m) => { if (m.type() === "error" && !/fonts\.g|ERR_TUNNEL|net::/.test(m.text())) errors.push("console: " + m.text()); });
await page.goto(BASE); await page.evaluate(() => localStorage.clear()); await page.goto(BASE);
// student first: locked
await page.click("[data-as=student]"); await page.waitForSelector(".choices-home, .hero");
await page.goto(BASE + "#course"); await page.waitForTimeout(400);
assert(/Opens when your Create Task is done/.test(await page.textContent("#view")), "locked before the checklist");
await page.screenshot({ path: `${out}/c1-locked.png` });
// teacher unlocks
await page.click("#signout"); await page.click("[data-as=teacher]"); await page.waitForTimeout(500);
await page.goto(BASE + "#teacher"); await page.waitForSelector("#coursepanel");
await page.check(`[data-unlock="demo.student@scsstudent.org"]`); await page.waitForTimeout(500);
await page.screenshot({ path: `${out}/c2-teacher.png`, fullPage: true });
await page.click("#signout"); await page.click("[data-as=student]"); await page.waitForTimeout(500);
await page.goto(BASE + "#course"); await page.waitForSelector(".unitcard");
await page.screenshot({ path: `${out}/c3-course.png`, fullPage: true });
await page.click(".unitcard >> nth=0"); await page.waitForSelector("ol.steps");
await page.screenshot({ path: `${out}/c4-unit.png`, fullPage: true });
await page.goto(BASE + "#course-u1-vars"); await page.waitForSelector(".tryit");
await page.click(".tryit [data-act=run] >> nth=0"); await page.waitForSelector(".tryit .run-out .term");
assert((await page.textContent(".tryit .run-out pre")).trim() === "6", "Try it runs");
await page.screenshot({ path: `${out}/c5-lesson.png`, fullPage: true });
// practice, all right
await page.click("[data-act=start]");
for (let k = 0; k < 7; k++) {
  await page.waitForSelector(".sessq");
  const code = await page.$eval(".sessq", (el) => el.querySelector("pre code")?.textContent || "");
  const q = await page.$eval(".sessq .q", (el) => el.textContent);
  const it = Object.values(byId).find((x) => x.q.replace(/\*\*/g, "").replace(/`/g, "") === q.trim() && (x.code || "") === code) || Object.values(byId).find((x) => (x.code || "") === code && code);
  if (!it) { errors.push("could not find item: " + q.slice(0, 60)); break; }
  if (it.type === "mcq") await page.click('.sessq .opt[data-k="0"]'); else { await page.fill("#ans", it.answer); await page.click("[data-act=check]"); }
  if (k === 0) await page.screenshot({ path: `${out}/c6-question.png`, fullPage: false });
  await page.click("[data-act=next]");
}
await page.waitForSelector(".sessdone");
const done = await page.textContent(".sessdone");
assert(/7 of 7 right/.test(done) && /Proficient/.test(done), "practice 7 of 7 makes it Proficient: " + done.slice(0, 120));
await page.screenshot({ path: `${out}/c7-done.png`, fullPage: true });
// mobile width: no sideways scroll
await page.setViewportSize({ width: 390, height: 800 });
for (const h of ["#course", "#course-u1", "#course-u1-lists", "#course-quiz-1-1"]) { await page.goto(BASE + h); await page.waitForTimeout(300); const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); assert(o <= 0, `${h} scrolls sideways by ${o}px at 390px`); }
await page.screenshot({ path: `${out}/c8-mobile-quiz.png`, fullPage: true });
await browser.close();
console.log(errors.length ? errors.join("\n") : "Course e2e: all checks pass.");
process.exit(errors.length ? 1 : 0);
