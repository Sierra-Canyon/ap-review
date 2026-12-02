// AP Calculus BC: puts each quiz, test and exam together from its generated multiple choice (bc_build.py) and its
// hand-written part (free response and any extra multiple choice), and copies the hand-written review files.
// Usage, from the repo root: node tools/gen-calc/bc_merge.mjs <gen dir> <hand dir>
// The output files keep both parts as source text, so they can be edited by hand afterward.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const [GEN = "/tmp/bc/gen", HAND = "/home/claude/bc/hand"] = process.argv.slice(2);
const NEED = JSON.parse(readFileSync("tools/gen-calc/bc_need.json", "utf8"));
const UNITS = ["Limits and Continuity", "Differentiation: Definition and Fundamental Properties", "Differentiation: Composite, Implicit, and Inverse Functions",
  "Contextual Applications of Differentiation", "Analytical Applications of Differentiation", "Integration and Accumulation of Change", "Differential Equations",
  "Applications of Integration", "Parametric Equations, Polar Coordinates, and Vector-Valued Functions", "Infinite Sequences and Series"];
const group = (u) => `Unit ${u}: ${UNITS[u - 1]}`;

// Short quiz titles: the AB course's for the shared topics, and these for the BC topics.
const TITLES = {
  "6.11": "Integration by Parts", "6.12": "Linear Partial Fractions", "6.13": "Improper Integrals", "7.5": "Euler's Method", "7.9": "Logistic Models",
  "8.13": "Arc Length and Distance Traveled", "9.1": "Parametric Equations and Derivatives", "9.2": "Second Derivatives of Parametric Equations",
  "9.3": "Arc Length of Parametric Curves", "9.4": "Vector-Valued Functions and Derivatives", "9.5": "Integrating Vector-Valued Functions",
  "9.6": "Motion with Parametric and Vector Functions", "9.7": "Polar Coordinates and Derivatives", "9.8": "Area of a Polar Region", "9.9": "Area Between Two Polar Curves",
  "10.1": "Convergent and Divergent Series", "10.2": "Geometric Series", "10.3": "The nth Term Test", "10.4": "The Integral Test", "10.5": "Harmonic Series and p-Series",
  "10.6": "Comparison Tests", "10.7": "The Alternating Series Test", "10.8": "The Ratio Test", "10.9": "Absolute and Conditional Convergence",
  "10.10": "Alternating Series Error Bound", "10.11": "Taylor Polynomials", "10.12": "Lagrange Error Bound", "10.13": "Radius and Interval of Convergence",
  "10.14": "Taylor and Maclaurin Series", "10.15": "Representing Functions as Power Series",
};
for (const tp of Object.keys(NEED)) if (!TITLES[tp]) {
  const [u, k] = tp.split(".");
  const src = readFileSync(`decks/calc-topic/q${u}${k.padStart(2, "0")}.js`, "utf8");
  TITLES[tp] = src.match(/name: "Topic [\d.]+ Quiz: ([^"]+)"/)[1];
}

// The parts of a deck module: the text inside `export const sets = { ... };` and inside `export default [ ... ];`.
function parts(file) {
  const s = readFileSync(file, "utf8");
  const a = s.indexOf("export const sets = {"), b = s.indexOf("\n};", a), c = s.indexOf("export default ["), d = s.lastIndexOf("\n];");
  if (a < 0 || b < 0 || c < 0 || d < c) throw new Error("unexpected layout: " + file);
  const body = (t) => t.replace(/^\n+|\s+$/g, "");
  return { sets: body(s.slice(a + "export const sets = {".length, b)), items: body(s.slice(c + "export default [".length, d)) };
}
const join = (...xs) => xs.filter(Boolean).join("\n");

// Multiple choice first (without a calculator, then with), then free response (calculator questions first).
// A stable sort keeps each question's parts together and in order.
const ORDER = `const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);`;

function form(fid, outFile, meta, head) {
  const g = parts(`${GEN}/${fid}.js`), h = parts(`${HAND}/${fid}.js`);
  const src = [head, 'import { graph } from "../../plot.js";', "", "export const sets = {", join(g.sets, h.sets), "};", "", "const items = [",
    join(g.items, h.items), "];", "", ORDER, `export default { forms: [{ ${meta}, items: items.sort((a, b) => rank(a) - rank(b)) }] };`, ""].join("\n");
  mkdirSync(outFile.replace(/\/[^/]+$/, ""), { recursive: true });
  writeFileSync(outFile, src);
}

const HEAD = "// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the\n" +
  "// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.";
let n = 0;
for (const tp of Object.keys(NEED)) {
  const [u, k] = tp.split(".");
  const fid = `bq${u}${k.padStart(2, "0")}`;
  form(fid, `decks/calcbc-topic/q${u}${k.padStart(2, "0")}.js`, `id: "${fid}", name: "Topic ${tp} Quiz: ${TITLES[tp]}", group: ${JSON.stringify(group(+u))}`, HEAD);
  n++;
}
for (let u = 1; u <= 10; u++) {
  form(`bc${u}t`, `decks/calcbc-tests/c${u}.js`, `id: "bc${u}t", name: "Unit ${u} Test", group: ${JSON.stringify(group(u))}`, HEAD);
  const r = readFileSync(`${HAND}/bc${u}r.js`, "utf8");
  writeFileSync(`decks/calcbc/u${u}.js`, `// AP Calculus BC review, Unit ${u}: free response (and multiple choice the generator does not cover), written for this course.\n` + r);
  n += 2;
}
for (const e of [1, 2]) { form(`bce${e}`, `decks/calcbc-exams/e${e}.js`, `id: "bce${e}", name: "Practice Exam ${e}", group: "Practice exams"`, HEAD); n++; }
console.log(n, "files written");
