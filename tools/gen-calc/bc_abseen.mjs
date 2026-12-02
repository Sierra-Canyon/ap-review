import { readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const out = [];
const norm = (s) => String(s).replace(/\s+/g, "");
const add = (it) => { if (it.type === "mcq") out.push(norm(it.question) + "|" + norm(it.choices[it.answer ?? 0])); };
for (const d of ["calc", "calc-topic", "calc-tests", "calc-exams"]) for (const f of readdirSync("decks/" + d)) {
  const m = await import(resolve("decks", d, f));
  const v = m.default; (Array.isArray(v) ? v : v.forms.flatMap((x) => x.items)).forEach(add);
}
writeFileSync("/tmp/bc/abseen.json", JSON.stringify(out)); console.log(out.length);
