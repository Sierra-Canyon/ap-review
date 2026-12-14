// AP World History: Modern · review bank, all nine units of the CED.
// Each unit (decks/whap/u1.js to u9.js) has stimulus-based multiple choice in sets of three or four questions on one source,
// three short-answer questions (SAQ), two long essay questions (LEQ), and, for Units 3 to 9, a document-based question (DBQ).
// Every primary source is a public-domain text quoted verbatim, with its citation and the page it was copied from.
// Passages that summarize historians' interpretations were written for this bank and are labeled so; no historian is quoted.
// Modeled on the AP exam's format (which Albert's bank also follows); no question is taken from Albert or the College Board.
// In a multiple-choice item the right choice is always written first; the site shuffles them.
import * as u1 from "./whap/u1.js";
import * as u2 from "./whap/u2.js";
import * as u3 from "./whap/u3.js";
import * as u4 from "./whap/u4.js";
import * as u5 from "./whap/u5.js";
import * as u6 from "./whap/u6.js";
import * as u7 from "./whap/u7.js";
import * as u8 from "./whap/u8.js";
import * as u9 from "./whap/u9.js";
// Maps and charts for Units 1 to 3 (decks/whap/visual.js): maps drawn by tools/build-maps.mjs, charts of cited data.
import * as visual from "./whap/visual.js";
// More review for Units 1 to 3 (11/6), to bring each topic closer to the coverage of Albert's practice by topic.
import * as u1x from "./whap/u1x.js";
import * as u2x from "./whap/u2x.js";
import * as u3x from "./whap/u3x.js";
// Maps, a chart, and pictures for Units 4 to 6 (decks/whap/visual2.js), and more review for Units 4 to 6 (11/6), also aligned with Albert.
import * as visual2 from "./whap/visual2.js";
import * as u4x from "./whap/u4x.js";
import * as u5x from "./whap/u5x.js";
import * as u6x from "./whap/u6x.js";
import * as u7x from "./whap/u7x.js";
import * as u8x from "./whap/u8x.js";
import * as u9x from "./whap/u9x.js";
// Maps, pictures, and primary sources for Units 1 to 6 (11/7), modeled on Albert's items read one by one.
import * as visual3 from "./whap/visual3.js";

// Unit assessments (decks/whap-mocks/): one form per unit, two for Unit 2, written only for the mocks. No item or source in them is in review.
// Each is the AP exam in miniature: 15 source-based multiple choice, two short-answer questions (6 parts), and one long essay, 27 points.
import * as w1a from "./whap-mocks/w1a.js";
import * as w2a from "./whap-mocks/w2a.js";
import * as w2b from "./whap-mocks/w2b.js";
import * as w3a from "./whap-mocks/w3a.js";
import * as w3b from "./whap-mocks/w3b.js";
import * as w4a from "./whap-mocks/w4a.js";
import * as w5a from "./whap-mocks/w5a.js";
import * as w6a from "./whap-mocks/w6a.js";
import * as w7a from "./whap-mocks/w7a.js";
import * as w8a from "./whap-mocks/w8a.js";
import * as w9a from "./whap-mocks/w9a.js";
// Topic quizzes (decks/whap-topic/): one for each CED topic in Units 1 to 9, 8 source-based multiple choice and one
// short-answer question (3 parts), 11 points. Written only for the quizzes: no item or source in them is in review or a unit assessment.
import * as t11 from "./whap-topic/t11.js";
import * as t12 from "./whap-topic/t12.js";
import * as t13 from "./whap-topic/t13.js";
import * as t14 from "./whap-topic/t14.js";
import * as t15 from "./whap-topic/t15.js";
import * as t16 from "./whap-topic/t16.js";
import * as t17 from "./whap-topic/t17.js";
import * as t21 from "./whap-topic/t21.js";
import * as t22 from "./whap-topic/t22.js";
import * as t23 from "./whap-topic/t23.js";
import * as t24 from "./whap-topic/t24.js";
import * as t25 from "./whap-topic/t25.js";
import * as t26 from "./whap-topic/t26.js";
import * as t27 from "./whap-topic/t27.js";
import * as t31 from "./whap-topic/t31.js";
import * as t32 from "./whap-topic/t32.js";
import * as t33 from "./whap-topic/t33.js";
import * as t34 from "./whap-topic/t34.js";
import * as t41 from "./whap-topic/t41.js";
import * as t42 from "./whap-topic/t42.js";
import * as t43 from "./whap-topic/t43.js";
import * as t44 from "./whap-topic/t44.js";
import * as t45 from "./whap-topic/t45.js";
import * as t46 from "./whap-topic/t46.js";
import * as t47 from "./whap-topic/t47.js";
import * as t48 from "./whap-topic/t48.js";
import * as t51 from "./whap-topic/t51.js";
import * as t52 from "./whap-topic/t52.js";
import * as t53 from "./whap-topic/t53.js";
import * as t54 from "./whap-topic/t54.js";
import * as t55 from "./whap-topic/t55.js";
import * as t56 from "./whap-topic/t56.js";
import * as t57 from "./whap-topic/t57.js";
import * as t58 from "./whap-topic/t58.js";
import * as t59 from "./whap-topic/t59.js";
import * as t510 from "./whap-topic/t510.js";
import * as t61 from "./whap-topic/t61.js";
import * as t62 from "./whap-topic/t62.js";
import * as t63 from "./whap-topic/t63.js";
import * as t64 from "./whap-topic/t64.js";
import * as t65 from "./whap-topic/t65.js";
import * as t66 from "./whap-topic/t66.js";
import * as t67 from "./whap-topic/t67.js";
import * as t68 from "./whap-topic/t68.js";
import * as t71 from "./whap-topic/t71.js";
import * as t72 from "./whap-topic/t72.js";
import * as t73 from "./whap-topic/t73.js";
import * as t74 from "./whap-topic/t74.js";
import * as t75 from "./whap-topic/t75.js";
import * as t76 from "./whap-topic/t76.js";
import * as t77 from "./whap-topic/t77.js";
import * as t78 from "./whap-topic/t78.js";
import * as t79 from "./whap-topic/t79.js";
import * as t81 from "./whap-topic/t81.js";
import * as t82 from "./whap-topic/t82.js";
import * as t83 from "./whap-topic/t83.js";
import * as t84 from "./whap-topic/t84.js";
import * as t85 from "./whap-topic/t85.js";
import * as t86 from "./whap-topic/t86.js";
import * as t87 from "./whap-topic/t87.js";
import * as t88 from "./whap-topic/t88.js";
import * as t89 from "./whap-topic/t89.js";
import * as t91 from "./whap-topic/t91.js";
import * as t92 from "./whap-topic/t92.js";
import * as t93 from "./whap-topic/t93.js";
import * as t94 from "./whap-topic/t94.js";
import * as t95 from "./whap-topic/t95.js";
import * as t96 from "./whap-topic/t96.js";
import * as t97 from "./whap-topic/t97.js";
import * as t98 from "./whap-topic/t98.js";
import * as t99 from "./whap-topic/t99.js";
import * as whe1 from "./whap-exams/e1.js";
import * as whe2 from "./whap-exams/e2.js";
// Semester 1 Final practice (12/14): two forms in the final's shape, 55 multiple choice on Units 1 to 4 (24 on Unit 4) and a DBQ.
import * as faEarly from "./whap-final/fa-early.js";
import * as faU4 from "./whap-final/fa-u4.js";
import * as faDbq from "./whap-final/fa-dbq.js";
import * as fbEarly from "./whap-final/fb-early.js";
import * as fbU4 from "./whap-final/fb-u4.js";
import * as fbDbq from "./whap-final/fb-dbq.js";
const finalParts = [faEarly, faU4, faDbq, fbEarly, fbU4, fbDbq];

const units = [u1, u2, u3, u4, u5, u6, u7, u8, u9, visual, u1x, u2x, u3x, visual2, u4x, u5x, u6x, u7x, visual3, u8x, u9x];
const mocks = [w1a, w2a, w2b, w3a, w3b, w4a, w5a, w6a, w7a, w8a, w9a];
const rowsMax = (it) => (it.rows || []).reduce((t, r) => t + (r.max ?? (r.levels ? r.levels.length - 1 : 1)), 0);
const topics = [t11, t12, t13, t14, t15, t16, t17, t21, t22, t23, t24, t25, t26, t27, t31, t32, t33, t34, t41, t42, t43, t44, t45, t46, t47, t48, t51, t52, t53, t54, t55, t56, t57, t58, t59, t510, t61, t62, t63, t64, t65, t66, t67, t68, t71, t72, t73, t74, t75, t76, t77, t78, t79, t81, t82, t83, t84, t85, t86, t87, t88, t89, t91, t92, t93, t94, t95, t96, t97, t98, t99];
const total = (f) => f.items.reduce((t, it) => t + (it.type === "essay" ? rowsMax(it) : 1), 0);
// On the page each unit lists its topic quizzes, then its assessments. The Class tab gives the quizzes their own column.
const assessments = mocks.flatMap((m) => m.default.forms).map((f) => ({ ...f, short: { w2a: "U2A", w2b: "U2B", w3a: "U3A", w3b: "U3B" }[f.id] || "U" + f.id[1], total: total(f) }));
const quizzes = topics.flatMap((m) => m.default.forms).map((f) => ({ ...f, short: f.id[1] + "." + f.id.slice(2), col: `Unit ${f.id[1]} topic quizzes`, total: total(f) }));
const forms = [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((n) => {
  const unit = [...quizzes, ...assessments].filter((f) => f.id[1] === String(n));
  const date = unit.find((f) => f.date)?.date;
  // Units 1 to 4 are on the Semester 1 Final (12/14 and 12/15): they stay open on the page, not under "Earlier this year".
  if (n <= 4) return unit.map(({ date: _d, past: _p, ...f }) => f);
  return unit.map((f) => ({ ...f, ...(date ? { date } : {}) }));
});

// Full practice exams in the AP exam's shape, after every unit's quizzes and tests.
const exams = [whe1, whe2];
const SETS = Object.assign({}, ...finalParts.map((m) => m.sets), ...exams.map((m) => m.sets), ...units.map((u) => u.sets), ...mocks.map((m) => m.sets), ...topics.map((m) => m.sets));
// A question on a map, chart, picture, or table: its set has a source with an svg, img, or table block.
const isVisual = (it) => !!SETS[it.set]?.sources?.some((src) => (src.blocks || []).some((b) => b.svg || b.img || b.table));

const FINAL = { group: "Semester 1 Final practice (Units 1 to 4)", date: "2026-12-15" };
const finalForms = [
  { id: "fa", name: "Semester 1 Final Practice A", items: [...faEarly.items, ...faU4.items, ...faDbq.items], ...FINAL },
  { id: "fb", name: "Semester 1 Final Practice B", items: [...fbEarly.items, ...fbU4.items, ...fbDbq.items], ...FINAL },
].map((f) => ({ ...f, short: "F" + f.id[1].toUpperCase(), total: total(f) }));
const examForms = exams.flatMap((m) => m.default.forms).map((f, i) => ({ ...f, group: "Practice exams", short: "PE" + (i + 1), total: total(f) }));

export default {
  id: "whap",
  course: "AP World History: Modern",
  title: "Review: all nine units",
  lang: "none",
  dates: [{ name: "The Unit 2 Test", date: "2026-11-04" }, { name: "The Semester 1 Final (Period B: 12/14)", date: "2026-12-15" }],
  typeNames: { mcq: "Multiple choice", fr: "Short answer", essay: "Essay" },
  blurb: "Source-based multiple choice, short-answer questions, and LEQ and DBQ essays scored with the AP rubric, for every unit.",
  focus: [
    // The Semester 1 Final: 55 multiple choice on Units 1 to 4 (44% Unit 4) and a DBQ from Units 1 to 3.
    { id: "final", name: "Semester 1 Final: Units 1 to 4", skills: ["u1", "u2", "u3", "u4"], types: ["mcq"] },
    { id: "final-dbq", name: "Final DBQ practice (Units 1 to 3)", filter: (it) => it.kind === "dbq" && ["u1", "u2", "u3"].includes(it.skill), size: 2 },
    { id: "u1", name: "Unit 1", skills: ["u1"] },
    { id: "u2", name: "Unit 2", skills: ["u2"] },
    { id: "u3", name: "Unit 3", skills: ["u3"] },
    { id: "u4", name: "Unit 4", skills: ["u4"] },
    { id: "mcq", name: "Multiple choice", types: ["mcq"] },
    { id: "saq", name: "Short answer", types: ["fr"], size: 6 },
    { id: "essay", name: "Essays", types: ["essay"], size: 2 },
    { id: "maps", name: "Maps and charts", filter: isVisual },
  ],
  // Ordinary review sets carry at least two map, chart, or picture questions while any are left to see.
  mix: { filter: isVisual, per: 2 },
  skills: [
    { id: "u1", name: "Unit 1: The Global Tapestry", from: "c. 1200 to c. 1450", short: "U1" },
    { id: "u2", name: "Unit 2: Networks of Exchange", from: "c. 1200 to c. 1450", short: "U2" },
    { id: "u3", name: "Unit 3: Land-Based Empires", from: "c. 1450 to c. 1750", short: "U3" },
    { id: "u4", name: "Unit 4: Transoceanic Interconnections", from: "c. 1450 to c. 1750", short: "U4" },
    { id: "u5", name: "Unit 5: Revolutions", from: "c. 1750 to c. 1900", short: "U5" },
    { id: "u6", name: "Unit 6: Consequences of Industrialization", from: "c. 1750 to c. 1900", short: "U6" },
    { id: "u7", name: "Unit 7: Global Conflict", from: "c. 1900 to the present", short: "U7" },
    { id: "u8", name: "Unit 8: Cold War and Decolonization", from: "c. 1900 to the present", short: "U8" },
    { id: "u9", name: "Unit 9: Globalization", from: "c. 1900 to the present", short: "U9" },
  ],
  sets: SETS,
  forms: [...finalForms, ...forms, ...examForms],
  mock: {
    name: "Quizzes and tests",
    title: "Topic quizzes and unit assessments",
    cta: "Take a quiz or test",
    stat: [finalForms.length + forms.length + examForms.length, "quizzes, tests, and exams"],
    total: 27,
    clock: null,
    blurb: "A quiz for each topic in Units 1 and 2, and an assessment for each unit in the shape of the AP exam. None of their sources or questions are in review.",
    intro: [
      ["Semester 1 Final practice", "is the final's shape: 55 multiple-choice questions on Units 1 to 4 (24 of them on Unit 4) and one DBQ from Units 1 to 3, 62 points."],
      ["Practice exams", "are the whole AP exam: 55 multiple-choice questions on sources, three short-answer questions, a DBQ with seven documents, and an LEQ."],
      ["Topic quizzes", "(Units 1 and 2) check one topic at a time: 8 multiple-choice questions on sources and one short-answer question of three parts, 11 points."],
      ["Unit assessments", "are the AP exam in miniature: Section I, Part A is 15 multiple-choice questions on sources; Section I, Part B is two short-answer questions of three parts each; Section II is one long essay question. 27 points: 1 for each multiple-choice question, 1 for each short-answer part, and up to 6 for the essay."],
      ["How scoring works.", "Multiple choice is scored for you. When you finish, you score each short-answer part and the essay yourself, with the AP scoring guidelines and rubric, before the model answers appear."],
      ["On the exam,", "Section I, Part A is 55 minutes for 55 questions, Part B is 40 minutes for three short answers, and the long essay is 40 minutes."],
    ],
    sections: { mcq: "Section I, Part A", fr: "Section I, Part B", essay: "Section II" },
    partA: { points: 1, slots: [] },
    partB: { kind: "rubric" },
  },
  items: units.flatMap((u) => u.default),
};
