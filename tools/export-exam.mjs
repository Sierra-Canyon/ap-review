// Makes the form file for an official exam whose questions must stay out of this public repo.
// Write the form in the private folder, in the same shape as a deck's form file (see decks/csa-year/pm3.js or
// decks/cyber-u2-mocks/pfr.js): `export default { forms: [{ id, name, items }] }`, and `export const sets = [...]` or
// `{ id: set }` when questions share sources. Then, in this repo:
//   node tools/export-exam.mjs ../private/exams/csa-midterm.js            the first form
//   node tools/export-exam.mjs ../private/exams/csa-midterm.js mida       the form with id "mida"
// It writes ../private/exams/<form id>.json. Upload that file on the Class tab: Official exams > Make an official exam >
// Questions: From a private form file. The file holds the keys, so keep it in the private folder.
import { pathToFileURL } from "node:url";
import { writeFileSync } from "node:fs";
import { dirname, resolve, join } from "node:path";

const [file, formId] = process.argv.slice(2);
if (!file) { console.error("Usage: node tools/export-exam.mjs <form file.js> [form id]"); process.exit(1); }
const mod = await import(pathToFileURL(resolve(file)).href);
const forms = mod.default?.forms || mod.forms || [];
const form = formId ? forms.find((f) => f.id === formId) : forms[0];
if (!form) { console.error(`No form ${formId || ""} in ${file}. Forms: ${forms.map((f) => f.id).join(", ") || "none"}`); process.exit(1); }
const rawSets = mod.sets || mod.default?.sets || {};
const allSets = Array.isArray(rawSets) ? Object.fromEntries(rawSets.map((s) => [s.id, s])) : rawSets;
const used = [...new Set(form.items.map((it) => it.set).filter(Boolean))];
const missing = used.filter((k) => !allSets[k]);
if (missing.length) { console.error("These sets are used but not exported: " + missing.join(", ")); process.exit(1); }
const types = new Set(["mcq", "vocab", "wr", "fr", "code", "frq", "essay"]);
const bad = form.items.filter((it) => !types.has(it.type));
if (bad.length) { console.error("An exam cannot use these question types yet: " + bad.map((it) => `${it.id} (${it.type})`).join(", ")); process.exit(1); }
const out = { id: form.id, name: form.name, items: form.items, sets: Object.fromEntries(used.map((k) => [k, allSets[k]])) };
const dest = join(dirname(resolve(file)), `${form.id}.json`);
writeFileSync(dest, JSON.stringify(out));
console.log(`wrote ${dest}: ${form.items.length} questions (${form.items.filter((it) => it.type === "mcq" || it.type === "vocab").length} multiple choice), ${used.length} source sets`);
