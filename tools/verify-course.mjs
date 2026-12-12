// Checks the spring course (course/csp): every Try it block runs, every practice key is the real output of its code,
// ids are unique, every choice has its explanation, and the prose follows JD's rules (no dashes as punctuation).
// Usage: node tools/verify-course.mjs
import { units, lessons } from "../course/csp/index.js";
import { run } from "../runner/apcsp.js";

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const norm = (s) => String(s).replace(/\s+/g, " ").trim();
const ids = new Set();
let checked = 0, items = 0;
const prose = [];

for (const l of lessons) {
  if (!l.id || !l.topic || !l.title || !l.taught) fail(l.id || "?", "lesson needs id, topic, title, taught");
  prose.push([l.id, l.title], ...(l.goals || []).map((g) => [l.id, g]));
  for (const b of l.blocks) {
    if (b.md) prose.push([l.id, b.md.replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "")]);
    if (b.note) prose.push([l.id, b.note]);
    if (b.items) b.items.forEach((x) => prose.push([l.id, x.replace(/`[^`]*`/g, "")]));
    if (b.type === "pseudo") {
      const r = run(b.code, { input: b.input, grid: b.grid, random: () => 0.5 });
      if (!r.ok && !b.error) fail(l.id, `Try it does not run: ${r.error.message} (line ${r.error.line})\n${b.code}`);
      checked++;
    }
  }
  if ((l.practice || []).length < 8) fail(l.id, `only ${l.practice?.length || 0} practice items (8 or more, so a set of 7 can vary)`);
  for (const it of l.practice || []) {
    items++;
    if (ids.has(it.id)) fail(it.id, "duplicate id"); ids.add(it.id);
    prose.push([it.id, it.q], ...[].concat(it.why || []).map((w) => [it.id, w]));
    if (it.type === "mcq") {
      if (it.answer !== 0) fail(it.id, "the right choice is written first (answer: 0)");
      if (!Array.isArray(it.why) || it.why.length !== it.choices.length) fail(it.id, "one why per choice");
      if (new Set(it.choices).size !== it.choices.length) fail(it.id, "two choices are the same");
    } else if (it.type === "out") {
      if (typeof it.why !== "string") fail(it.id, "an out item has one why");
    } else fail(it.id, `unknown type ${it.type}`);
    if (it.cases) {
      // Choices that are inputs: each case is [assignments before the code, what it should display].
      for (const [pre, want] of it.cases) { const r = run(pre + "\n" + it.code, { random: () => 0.5 }); if (!r.ok || norm(r.out) !== norm(want)) fail(it.id, `with ${pre} it displays ${r.ok ? JSON.stringify(r.out) : r.error.message}, not ${JSON.stringify(want)}`); checked++; }
      continue;
    }
    if (!it.code || /<MISSING>/.test(it.code)) continue;
    const r = run(it.code, { random: () => 0.5 });
    if (it.expectError) { if (r.ok) fail(it.id, "should end with an error, and it runs"); checked++; continue; }
    if (!r.ok) { fail(it.id, `code does not run: ${r.error.message}`); continue; }
    if (it.type === "out") { if (norm(r.out) !== norm(it.answer)) fail(it.id, `key is ${JSON.stringify(it.answer)}, and the code displays ${JSON.stringify(r.out)}`); checked++; }
    else if (/displayed\?/i.test(it.q)) {
      const want = it.choices[0] === "nothing" ? "" : it.choices[0];
      if (norm(r.out) !== norm(want)) fail(it.id, `key is ${JSON.stringify(it.choices[0])}, and the code displays ${JSON.stringify(r.out)}`);
      for (const c of it.choices.slice(1)) if (norm(c) === norm(r.out)) fail(it.id, `a wrong choice equals the output: ${c}`);
      checked++;
    }
  }
}
for (const u of units) for (const q of u.quizzes) if (!u.lessons.some((l) => l.id === q.after)) fail(`unit ${u.n}`, `quiz after ${q.after}: no such lesson`);
for (const [where, text] of prose) {
  if (/[—–]/.test(text)) fail(where, `a dash in prose: ${text.slice(0, 80)}`);
  if (/\w - \w/.test(text)) fail(where, `" - " between words: ${text.slice(0, 80)}`);
  if (/\b(we|us|our)\b/i.test(text)) fail(where, `"we/us/our": ${text.slice(0, 80)}`);
}
// The key should not be a give-away: how often the right choice is the longest or the shortest.
const mcqs = lessons.flatMap((l) => l.practice.filter((x) => x.type === "mcq"));
const longest = mcqs.filter((x) => x.choices[0].length > Math.max(...x.choices.slice(1).map((c) => c.length))).length;
const shortest = mcqs.filter((x) => x.choices[0].length < Math.min(...x.choices.slice(1).map((c) => c.length))).length;
console.log(`${lessons.length} lessons, ${items} practice items, ${checked} code checks. Multiple choice: key longest in ${longest} of ${mcqs.length}, shortest in ${shortest}.`);
if (errors.length) { console.log(errors.join("\n")); process.exit(1); }
console.log("All checks pass.");
