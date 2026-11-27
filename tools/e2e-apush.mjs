// End-to-end run of AP U.S. History in the demo site, in Chromium: the deck's shape, a review set with a map, picture,
// or chart, a topic quiz, a unit test scored by section, and phone width. Serve the repo on :8765 first
// (python3 -m http.server 8765). The Library of Congress pictures are fetched on JD's Mac (tools/fetch-images.mjs), so
// a missing image file is not counted as an error here.
// Usage: node tools/e2e-apush.mjs [outdir]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import deck from "../decks/apush.js";
import { mkdirSync } from "node:fs";

const out = process.argv[2] || "tools/.shots";
mkdirSync(out, { recursive: true });
const BASE = "http://localhost:8765/index.html?demo";
const all = [...deck.items, ...deck.forms.flatMap((f) => f.items)];
const byId = Object.fromEntries(all.map((i) => [i.id, i]));
const errors = [];
const log = (...a) => console.log(...a);
const assert = (c, m) => { if (!c) { errors.push(m); console.log("  FAIL:", m); } };

// The deck
assert(new Set(all.map((x) => x.id)).size === all.length, "every id is unique");
assert(all.every((x) => !x.set || deck.sets[x.set]), "every set exists");
const quizzes = deck.forms.filter((f) => f.id.startsWith("t")), tests = deck.forms.filter((f) => f.id.startsWith("h"));
assert(tests.length === 9 && quizzes.length >= 100, `9 unit tests and a quiz per topic (${quizzes.length})`);
for (const f of deck.forms) {
  const n = (t) => f.items.filter((x) => x.type === t).length;
  if (f.id.startsWith("t")) assert(n("mcq") === 8 && n("fr") === 3 && f.total === 11, `${f.name}: 8 multiple choice, 3 short-answer parts, 11 points`);
  else assert(n("mcq") === 20 && n("fr") === 6 && n("essay") === 1 && f.total === 32, `${f.name}: 20 multiple choice, 6 short-answer parts, 1 LEQ, 32 points`);
  assert(f.items.every((x) => x.skill === "u" + f.id[1]), `${f.name}: every item is in its unit`);
}
const reviewIds = new Set(deck.items.map((x) => x.id));
assert(deck.forms.every((f) => f.items.every((x) => !reviewIds.has(x.id))), "no quiz or test item is in review");
log("deck:", deck.items.length, "review items,", deck.forms.length, "quizzes and tests,", all.length, "items in all");

const browser = await chromium.launch();
const watch = (page) => {
  page.on("console", (m) => { if (m.type() === "error" && !/fonts\.g|ERR_TUNNEL|Failed to load resource/.test(m.text())) errors.push("console: " + m.text()); });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
};
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const page = await (await browser.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
watch(page);
await page.goto(BASE);
await page.evaluate(() => localStorage.clear());
await page.goto(BASE);
await page.click("[data-as=teacher]");
await page.waitForSelector("#coursepick");
await page.selectOption("#coursepick", "apush");
await page.waitForSelector("text=Take a quiz or test");
assert(new RegExp(deck.forms.length + "\\s*quizzes and tests").test(await page.textContent(".panel.mode:has-text('Quizzes and tests')")), "the home page counts the quizzes and tests");

// Review: maps, pictures, and charts only. Every card shows its figure.
await page.click("button[data-focus='maps']");
for (let k = 0; k < 6; k++) {
  await page.waitForSelector("#card");
  const it = byId[await page.getAttribute("#card", "data-item")];
  assert(await page.$("#card svg, #card img, #card table"), "a map, picture, or chart shows for " + it.id);
  if (k === 0) await page.screenshot({ path: `${out}/a01-review-visual.png`, fullPage: true });
  if (it.type === "mcq") await page.click(`#card .opt[data-k="${it.answer}"]`);
  else { await page.fill("#card textarea", "work"); break; }
  await page.click("#next");
  if (await page.$("text=Set done")) break;
}

// Topic 1.1 Quiz: 6 of 8 multiple choice and 2 of 3 short-answer parts: 8 / 11
await page.click("nav a[href='#mock']");
await page.waitForSelector(".fgroup");
assert(/^Unit 1: 1491 to 1607/.test((await page.textContent(".fgroup h3")).trim()), "Unit 1 first");
await page.click("[data-form=t11]");
let k = 0;
for (let i = 0; i < 11; i++) {
  const it = byId[await page.getAttribute("#card", "data-item")];
  if (it.type === "mcq") { await page.click(`#card .opt[data-k="${k < 6 ? it.answer : (it.answer + 1) % 4}"]`); k++; }
  else await page.fill("#card textarea", "My answer for " + it.id);
  await page.click(i < 10 ? "#next" : "#finish");
}
for (let w = 0; w < 3; w++) {
  const id = (await page.$$eval("#card input[type=radio]", (els) => els[0].id)).replace(/^f-/, "").replace(/-\d$/, "");
  await page.check(`#f-${id}-${w < 2 ? 1 : 0}`);
  await page.click("#savewr");
  await page.click("#nextwr");
}
await page.waitForSelector(".scorebig");
const tq = (await page.textContent(".scorebig")).trim();
log("topic quiz:", tq);
assert(tq === "8 / 11", "Topic 1.1 Quiz should be 8 / 11, got " + tq);
await page.click("#again");

// Unit 5 Test: 15 of 20 multiple choice, 4 of 6 short-answer parts, the LEQ in full: 15 + 4 + 6 = 25 / 32
const t5 = deck.forms.find((f) => f.id === "h5a");
await page.click("[data-form=h5a]");
let mc = 0;
for (let i = 0; i < t5.items.length; i++) {
  const it = byId[await page.getAttribute("#card", "data-item")];
  const label = await page.textContent(".row.spread.small.muted span");
  if (i === 0) assert(/Section I, Part A/.test(label), "multiple choice is Section I, Part A: " + label);
  if (i === 20) { assert(/Section I, Part B/.test(label), "short answer is Section I, Part B: " + label); await page.screenshot({ path: `${out}/a02-saq.png`, fullPage: true }); }
  if (i === 26) assert(/Section II/.test(label), "the LEQ is Section II: " + label);
  if (it.type === "mcq") { await page.click(`#card .opt[data-k="${mc < 15 ? it.answer : (it.answer + 1) % 4}"]`); mc++; }
  else await page.fill("#card textarea", "My answer for " + it.id);
  await page.click(i < t5.items.length - 1 ? "#next" : "#finish");
}
for (let w = 0; w < 6; w++) {
  const id = (await page.$$eval("#card input[type=radio]", (els) => els[0].id)).replace(/^f-/, "").replace(/-\d$/, "");
  await page.check(`#f-${id}-${w < 4 ? 1 : 0}`);
  await page.click("#savewr");
  await page.click("#nextwr");
}
const leq = t5.items.find((x) => x.type === "essay");
for (let r = 0; r < leq.rows.length; r++) await page.check(`#r-${leq.id}-${r}-${(leq.rows[r].max ?? 1)}`).catch(() => page.check(`#r-${leq.id}-${r}-1`));
await page.click("#savewr");
await page.click("#nextwr");
await page.waitForSelector(".scorebig");
const score = (await page.textContent(".scorebig")).trim();
log("unit test:", score, "|", (await page.textContent(".scorebig + .muted")).trim());
assert(score === "25 / 32", "Unit 5 Test should be 25 / 32, got " + score);
await page.screenshot({ path: `${out}/a03-done.png`, fullPage: true });
assert((await overflow(page)) <= 0, "no horizontal scroll");

// Phone width: a test with a map and a picture fits.
const phone = await (await browser.newContext({ viewport: { width: 375, height: 800 }, isMobile: true })).newPage();
watch(phone);
await phone.goto(BASE);
await phone.click("[data-as=teacher]").catch(() => {});
await phone.waitForSelector("#coursepick");
await phone.selectOption("#coursepick", "apush");
await phone.click("nav a[href='#mock']").catch(async () => { await phone.goto(BASE + "#mock"); });
await phone.click("[data-form=h8a]");
await phone.waitForSelector("#card");
assert((await overflow(phone)) <= 0, "no horizontal scroll at phone width");
await phone.screenshot({ path: `${out}/a04-phone.png`, fullPage: true });

await browser.close();
console.log(errors.length ? `\n${errors.length} problems:\n` + errors.join("\n") : "\nall checks pass");
process.exit(errors.length ? 1 : 0);
