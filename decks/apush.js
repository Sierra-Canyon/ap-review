// AP U.S. History: all nine periods of the CED (effective fall 2026, exam from May 2027), modeled on a full read of
// Albert's AP U.S. History bank (notes in ../private/albert-notes/apush*); no question, source excerpt, or picture is
// taken from Albert or the College Board. Primary texts are public domain and quoted word for word from fetched pages;
// secondary views are labeled practice passages; charts are drawn from cited data; maps are drawn by
// tools/build-maps.mjs from tools/maps/apush-*.mjs; pictures are Library of Congress items (tools/images/apush.mjs).
// decks/apush/u<N>*.js: review. decks/apush-topic/t<U><T>.js: a quiz per topic (8 multiple choice and one SAQ).
// decks/apush-mocks/h<N>a.js: a test per unit (20 multiple choice, two SAQs, one LEQ; 32 points).

import * as r_u1 from "./apush/u1.js";
import * as r_u2 from "./apush/u2.js";
import * as r_u3a from "./apush/u3a.js";
import * as r_u3b from "./apush/u3b.js";
import * as r_u4a from "./apush/u4a.js";
import * as r_u4b from "./apush/u4b.js";
import * as r_u5a from "./apush/u5a.js";
import * as r_u5b from "./apush/u5b.js";
import * as r_u6a from "./apush/u6a.js";
import * as r_u6b from "./apush/u6b.js";
import * as r_u7a from "./apush/u7a.js";
import * as r_u7b from "./apush/u7b.js";
import * as r_u8a from "./apush/u8a.js";
import * as r_u8b from "./apush/u8b.js";
import * as r_u9 from "./apush/u9.js";
import * as t11 from "./apush-topic/t11.js";
import * as t12 from "./apush-topic/t12.js";
import * as t13 from "./apush-topic/t13.js";
import * as t14 from "./apush-topic/t14.js";
import * as t15 from "./apush-topic/t15.js";
import * as t16 from "./apush-topic/t16.js";
import * as t17 from "./apush-topic/t17.js";
import * as t21 from "./apush-topic/t21.js";
import * as t22 from "./apush-topic/t22.js";
import * as t23 from "./apush-topic/t23.js";
import * as t24 from "./apush-topic/t24.js";
import * as t25 from "./apush-topic/t25.js";
import * as t26 from "./apush-topic/t26.js";
import * as t27 from "./apush-topic/t27.js";
import * as t28 from "./apush-topic/t28.js";
import * as t31 from "./apush-topic/t31.js";
import * as t32 from "./apush-topic/t32.js";
import * as t33 from "./apush-topic/t33.js";
import * as t34 from "./apush-topic/t34.js";
import * as t35 from "./apush-topic/t35.js";
import * as t36 from "./apush-topic/t36.js";
import * as t37 from "./apush-topic/t37.js";
import * as t38 from "./apush-topic/t38.js";
import * as t39 from "./apush-topic/t39.js";
import * as t310 from "./apush-topic/t310.js";
import * as t311 from "./apush-topic/t311.js";
import * as t312 from "./apush-topic/t312.js";
import * as t313 from "./apush-topic/t313.js";
import * as t41 from "./apush-topic/t41.js";
import * as t42 from "./apush-topic/t42.js";
import * as t43 from "./apush-topic/t43.js";
import * as t44 from "./apush-topic/t44.js";
import * as t45 from "./apush-topic/t45.js";
import * as t46 from "./apush-topic/t46.js";
import * as t47 from "./apush-topic/t47.js";
import * as t48 from "./apush-topic/t48.js";
import * as t49 from "./apush-topic/t49.js";
import * as t410 from "./apush-topic/t410.js";
import * as t411 from "./apush-topic/t411.js";
import * as t412 from "./apush-topic/t412.js";
import * as t413 from "./apush-topic/t413.js";
import * as t414 from "./apush-topic/t414.js";
import * as t51 from "./apush-topic/t51.js";
import * as t52 from "./apush-topic/t52.js";
import * as t53 from "./apush-topic/t53.js";
import * as t54 from "./apush-topic/t54.js";
import * as t55 from "./apush-topic/t55.js";
import * as t56 from "./apush-topic/t56.js";
import * as t57 from "./apush-topic/t57.js";
import * as t58 from "./apush-topic/t58.js";
import * as t59 from "./apush-topic/t59.js";
import * as t510 from "./apush-topic/t510.js";
import * as t511 from "./apush-topic/t511.js";
import * as t512 from "./apush-topic/t512.js";
import * as t61 from "./apush-topic/t61.js";
import * as t62 from "./apush-topic/t62.js";
import * as t63 from "./apush-topic/t63.js";
import * as t64 from "./apush-topic/t64.js";
import * as t65 from "./apush-topic/t65.js";
import * as t66 from "./apush-topic/t66.js";
import * as t67 from "./apush-topic/t67.js";
import * as t68 from "./apush-topic/t68.js";
import * as t69 from "./apush-topic/t69.js";
import * as t610 from "./apush-topic/t610.js";
import * as t611 from "./apush-topic/t611.js";
import * as t612 from "./apush-topic/t612.js";
import * as t613 from "./apush-topic/t613.js";
import * as t614 from "./apush-topic/t614.js";
import * as t71 from "./apush-topic/t71.js";
import * as t72 from "./apush-topic/t72.js";
import * as t73 from "./apush-topic/t73.js";
import * as t74 from "./apush-topic/t74.js";
import * as t75 from "./apush-topic/t75.js";
import * as t76 from "./apush-topic/t76.js";
import * as t77 from "./apush-topic/t77.js";
import * as t78 from "./apush-topic/t78.js";
import * as t79 from "./apush-topic/t79.js";
import * as t710 from "./apush-topic/t710.js";
import * as t711 from "./apush-topic/t711.js";
import * as t712 from "./apush-topic/t712.js";
import * as t713 from "./apush-topic/t713.js";
import * as t714 from "./apush-topic/t714.js";
import * as t715 from "./apush-topic/t715.js";
import * as t81 from "./apush-topic/t81.js";
import * as t82 from "./apush-topic/t82.js";
import * as t83 from "./apush-topic/t83.js";
import * as t84 from "./apush-topic/t84.js";
import * as t85 from "./apush-topic/t85.js";
import * as t86 from "./apush-topic/t86.js";
import * as t87 from "./apush-topic/t87.js";
import * as t88 from "./apush-topic/t88.js";
import * as t89 from "./apush-topic/t89.js";
import * as t810 from "./apush-topic/t810.js";
import * as t811 from "./apush-topic/t811.js";
import * as t812 from "./apush-topic/t812.js";
import * as t813 from "./apush-topic/t813.js";
import * as t814 from "./apush-topic/t814.js";
import * as t815 from "./apush-topic/t815.js";
import * as t91 from "./apush-topic/t91.js";
import * as t92 from "./apush-topic/t92.js";
import * as t93 from "./apush-topic/t93.js";
import * as t94 from "./apush-topic/t94.js";
import * as t95 from "./apush-topic/t95.js";
import * as t96 from "./apush-topic/t96.js";
import * as t97 from "./apush-topic/t97.js";
import * as h1a from "./apush-mocks/h1a.js";
import * as h2a from "./apush-mocks/h2a.js";
import * as h3a from "./apush-mocks/h3a.js";
import * as h4a from "./apush-mocks/h4a.js";
import * as h5a from "./apush-mocks/h5a.js";
import * as h6a from "./apush-mocks/h6a.js";
import * as h7a from "./apush-mocks/h7a.js";
import * as h8a from "./apush-mocks/h8a.js";
import * as h9a from "./apush-mocks/h9a.js";

const units = [r_u1, r_u2, r_u3a, r_u3b, r_u4a, r_u4b, r_u5a, r_u5b, r_u6a, r_u6b, r_u7a, r_u7b, r_u8a, r_u8b, r_u9];
const tests = [h1a, h2a, h3a, h4a, h5a, h6a, h7a, h8a, h9a];
const topics = [t11, t12, t13, t14, t15, t16, t17, t21, t22, t23, t24, t25, t26, t27, t28, t31, t32, t33, t34, t35, t36, t37, t38, t39, t310, t311, t312, t313, t41, t42, t43, t44, t45, t46, t47, t48, t49, t410, t411, t412, t413, t414, t51, t52, t53, t54, t55, t56, t57, t58, t59, t510, t511, t512, t61, t62, t63, t64, t65, t66, t67, t68, t69, t610, t611, t612, t613, t614, t71, t72, t73, t74, t75, t76, t77, t78, t79, t710, t711, t712, t713, t714, t715, t81, t82, t83, t84, t85, t86, t87, t88, t89, t810, t811, t812, t813, t814, t815, t91, t92, t93, t94, t95, t96, t97];
const rowsMax = (it) => (it.rows || []).reduce((t, r) => t + (r.max ?? (r.levels ? r.levels.length - 1 : 1)), 0);
const total = (f) => f.items.reduce((t, it) => t + (it.type === "essay" ? rowsMax(it) : 1), 0);
const unitOf = (id) => id.match(/^[th](\d)/)[1];
const quizzes = topics.flatMap((m) => m.default.forms).map((f) => ({ ...f, short: unitOf(f.id) + "." + f.id.slice(2), col: `Unit ${unitOf(f.id)} topic quizzes`, total: total(f) }));
const unitTests = tests.flatMap((m) => m.default.forms).map((f) => ({ ...f, short: "U" + unitOf(f.id), total: total(f) }));
// Each unit lists its topic quizzes, then its test.
const forms = [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((n) => [...quizzes, ...unitTests].filter((f) => unitOf(f.id) === String(n)));

const SETS = Object.assign({}, ...units.map((u) => u.sets), ...tests.map((m) => m.sets), ...topics.map((m) => m.sets));
// A question on a map, chart, picture, or table: its set has a source with an svg, img, or table block.
const isVisual = (it) => !!SETS[it.set]?.sources?.some((src) => (src.blocks || []).some((b) => b.svg || b.img || b.table));

export default {
  id: "apush",
  course: "AP U.S. History",
  title: "Review: all nine periods",
  lang: "none",
  typeNames: { mcq: "Multiple choice", fr: "Short answer", essay: "Essay" },
  blurb: "Source-based multiple choice on texts, pictures, maps, and data, short-answer questions, and LEQ and DBQ essays scored with the AP rubric, for every period from 1491 to the present.",
  focus: [
    { id: "mcq", name: "Multiple choice", types: ["mcq"] },
    { id: "saq", name: "Short answer", types: ["fr"], size: 6 },
    { id: "essay", name: "Essays", types: ["essay"], size: 2 },
    { id: "maps", name: "Maps, pictures, and charts", filter: isVisual },
  ],
  mix: { filter: isVisual, per: 2 },
  skills: [
    { id: "u1", name: "Unit 1: 1491 to 1607", from: "Period 1", short: "U1" },
    { id: "u2", name: "Unit 2: 1607 to 1754", from: "Period 2", short: "U2" },
    { id: "u3", name: "Unit 3: 1754 to 1800", from: "Period 3", short: "U3" },
    { id: "u4", name: "Unit 4: 1800 to 1848", from: "Period 4", short: "U4" },
    { id: "u5", name: "Unit 5: 1844 to 1877", from: "Period 5", short: "U5" },
    { id: "u6", name: "Unit 6: 1865 to 1898", from: "Period 6", short: "U6" },
    { id: "u7", name: "Unit 7: 1890 to 1945", from: "Period 7", short: "U7" },
    { id: "u8", name: "Unit 8: 1945 to 1980", from: "Period 8", short: "U8" },
    { id: "u9", name: "Unit 9: 1980 to the Present", from: "Period 9", short: "U9" },
  ],
  sets: SETS,
  forms,
  mock: {
    name: "Quizzes and tests",
    title: "Topic quizzes and unit tests",
    cta: "Take a quiz or test",
    stat: [forms.length, "quizzes and tests"],
    total: 32,
    clock: null,
    blurb: "A quiz for every topic and a test for every unit in the shape of the AP exam. None of their sources or questions are in review.",
    intro: [
      ["Topic quizzes", "check one topic at a time: 8 multiple-choice questions on sources and one short-answer question of three parts, 11 points."],
      ["Unit tests", "are the AP exam in miniature: 20 multiple-choice questions on sources, two short-answer questions of three parts each, and one long essay question. 32 points."],
      ["How scoring works.", "Multiple choice is scored for you. When you finish, you score each short-answer part and the essay yourself, with the AP scoring guidelines and rubric, before the model answers appear."],
      ["On the exam (May 2027),", "Section I is 55 multiple-choice questions in 55 minutes and three short-answer questions in 40 minutes; Section II is a DBQ with seven documents (7 points) and one long essay (6 points)."],
    ],
    sections: { mcq: "Section I, Part A", fr: "Section I, Part B", essay: "Section II" },
    partA: { points: 1, slots: [] },
    partB: { kind: "rubric" },
  },
  items: units.flatMap((u) => u.default),
};
