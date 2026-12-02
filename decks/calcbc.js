// AP Calculus BC: all ten units, a course of its own (no question is shared with AP Calculus AB, decks/calc.js).
// decks/calcbc/u1.js to u10.js: free response for review, scored point by point, and multiple choice the generator does not cover.
// decks/calcbc/u1g.js to u10g.js: review multiple choice generated and key-checked by tools/gen-calc (bc_pool.py, bc_build.py).
// decks/calcbc-topic/q101.js ...: a quiz for each of the 111 BC topics (6 multiple choice and a 3 or 4 point free response).
// decks/calcbc-tests/c1.js to c10.js: a unit test per unit in the AP exam's shape (15 multiple choice, 10 without a calculator
// then 5 with; two 9-point free-response questions, the calculator one first), 33 points.
// decks/calcbc-exams/e1.js, e2.js: full practice exams in the BC exam's shape, 99 points.
// Nothing in a quiz, test or exam is in review. Every key was checked by computation, then by a second reader.
// Rebuild the generated parts: python3 tools/gen-calc/bc_pool.py <unit> /tmp/bc/pool<unit>.json for each unit, then
// python3 tools/gen-calc/bc_build.py, then node tools/gen-calc/bc_merge.mjs (see tools/gen-calc/bc_build.py).
import * as u1 from "./calcbc/u1.js";
import * as u1g from "./calcbc/u1g.js";
import * as u2 from "./calcbc/u2.js";
import * as u2g from "./calcbc/u2g.js";
import * as u3 from "./calcbc/u3.js";
import * as u3g from "./calcbc/u3g.js";
import * as u4 from "./calcbc/u4.js";
import * as u4g from "./calcbc/u4g.js";
import * as u5 from "./calcbc/u5.js";
import * as u5g from "./calcbc/u5g.js";
import * as u6 from "./calcbc/u6.js";
import * as u6g from "./calcbc/u6g.js";
import * as u7 from "./calcbc/u7.js";
import * as u7g from "./calcbc/u7g.js";
import * as u8 from "./calcbc/u8.js";
import * as u8g from "./calcbc/u8g.js";
import * as u9 from "./calcbc/u9.js";
import * as u9g from "./calcbc/u9g.js";
import * as u10 from "./calcbc/u10.js";
import * as u10g from "./calcbc/u10g.js";
import * as c1 from "./calcbc-tests/c1.js";
import * as c2 from "./calcbc-tests/c2.js";
import * as c3 from "./calcbc-tests/c3.js";
import * as c4 from "./calcbc-tests/c4.js";
import * as c5 from "./calcbc-tests/c5.js";
import * as c6 from "./calcbc-tests/c6.js";
import * as c7 from "./calcbc-tests/c7.js";
import * as c8 from "./calcbc-tests/c8.js";
import * as c9 from "./calcbc-tests/c9.js";
import * as c10 from "./calcbc-tests/c10.js";
import * as q101 from "./calcbc-topic/q101.js";
import * as q102 from "./calcbc-topic/q102.js";
import * as q103 from "./calcbc-topic/q103.js";
import * as q104 from "./calcbc-topic/q104.js";
import * as q105 from "./calcbc-topic/q105.js";
import * as q106 from "./calcbc-topic/q106.js";
import * as q107 from "./calcbc-topic/q107.js";
import * as q108 from "./calcbc-topic/q108.js";
import * as q109 from "./calcbc-topic/q109.js";
import * as q110 from "./calcbc-topic/q110.js";
import * as q111 from "./calcbc-topic/q111.js";
import * as q112 from "./calcbc-topic/q112.js";
import * as q113 from "./calcbc-topic/q113.js";
import * as q114 from "./calcbc-topic/q114.js";
import * as q115 from "./calcbc-topic/q115.js";
import * as q116 from "./calcbc-topic/q116.js";
import * as q201 from "./calcbc-topic/q201.js";
import * as q202 from "./calcbc-topic/q202.js";
import * as q203 from "./calcbc-topic/q203.js";
import * as q204 from "./calcbc-topic/q204.js";
import * as q205 from "./calcbc-topic/q205.js";
import * as q206 from "./calcbc-topic/q206.js";
import * as q207 from "./calcbc-topic/q207.js";
import * as q208 from "./calcbc-topic/q208.js";
import * as q209 from "./calcbc-topic/q209.js";
import * as q210 from "./calcbc-topic/q210.js";
import * as q301 from "./calcbc-topic/q301.js";
import * as q302 from "./calcbc-topic/q302.js";
import * as q303 from "./calcbc-topic/q303.js";
import * as q304 from "./calcbc-topic/q304.js";
import * as q305 from "./calcbc-topic/q305.js";
import * as q306 from "./calcbc-topic/q306.js";
import * as q401 from "./calcbc-topic/q401.js";
import * as q402 from "./calcbc-topic/q402.js";
import * as q403 from "./calcbc-topic/q403.js";
import * as q404 from "./calcbc-topic/q404.js";
import * as q405 from "./calcbc-topic/q405.js";
import * as q406 from "./calcbc-topic/q406.js";
import * as q407 from "./calcbc-topic/q407.js";
import * as q501 from "./calcbc-topic/q501.js";
import * as q502 from "./calcbc-topic/q502.js";
import * as q503 from "./calcbc-topic/q503.js";
import * as q504 from "./calcbc-topic/q504.js";
import * as q505 from "./calcbc-topic/q505.js";
import * as q506 from "./calcbc-topic/q506.js";
import * as q507 from "./calcbc-topic/q507.js";
import * as q508 from "./calcbc-topic/q508.js";
import * as q509 from "./calcbc-topic/q509.js";
import * as q510 from "./calcbc-topic/q510.js";
import * as q511 from "./calcbc-topic/q511.js";
import * as q512 from "./calcbc-topic/q512.js";
import * as q601 from "./calcbc-topic/q601.js";
import * as q602 from "./calcbc-topic/q602.js";
import * as q603 from "./calcbc-topic/q603.js";
import * as q604 from "./calcbc-topic/q604.js";
import * as q605 from "./calcbc-topic/q605.js";
import * as q606 from "./calcbc-topic/q606.js";
import * as q607 from "./calcbc-topic/q607.js";
import * as q608 from "./calcbc-topic/q608.js";
import * as q609 from "./calcbc-topic/q609.js";
import * as q610 from "./calcbc-topic/q610.js";
import * as q611 from "./calcbc-topic/q611.js";
import * as q612 from "./calcbc-topic/q612.js";
import * as q613 from "./calcbc-topic/q613.js";
import * as q614 from "./calcbc-topic/q614.js";
import * as q701 from "./calcbc-topic/q701.js";
import * as q702 from "./calcbc-topic/q702.js";
import * as q703 from "./calcbc-topic/q703.js";
import * as q704 from "./calcbc-topic/q704.js";
import * as q705 from "./calcbc-topic/q705.js";
import * as q706 from "./calcbc-topic/q706.js";
import * as q707 from "./calcbc-topic/q707.js";
import * as q708 from "./calcbc-topic/q708.js";
import * as q709 from "./calcbc-topic/q709.js";
import * as q801 from "./calcbc-topic/q801.js";
import * as q802 from "./calcbc-topic/q802.js";
import * as q803 from "./calcbc-topic/q803.js";
import * as q804 from "./calcbc-topic/q804.js";
import * as q805 from "./calcbc-topic/q805.js";
import * as q806 from "./calcbc-topic/q806.js";
import * as q807 from "./calcbc-topic/q807.js";
import * as q808 from "./calcbc-topic/q808.js";
import * as q809 from "./calcbc-topic/q809.js";
import * as q810 from "./calcbc-topic/q810.js";
import * as q811 from "./calcbc-topic/q811.js";
import * as q812 from "./calcbc-topic/q812.js";
import * as q813 from "./calcbc-topic/q813.js";
import * as q901 from "./calcbc-topic/q901.js";
import * as q902 from "./calcbc-topic/q902.js";
import * as q903 from "./calcbc-topic/q903.js";
import * as q904 from "./calcbc-topic/q904.js";
import * as q905 from "./calcbc-topic/q905.js";
import * as q906 from "./calcbc-topic/q906.js";
import * as q907 from "./calcbc-topic/q907.js";
import * as q908 from "./calcbc-topic/q908.js";
import * as q909 from "./calcbc-topic/q909.js";
import * as q1001 from "./calcbc-topic/q1001.js";
import * as q1002 from "./calcbc-topic/q1002.js";
import * as q1003 from "./calcbc-topic/q1003.js";
import * as q1004 from "./calcbc-topic/q1004.js";
import * as q1005 from "./calcbc-topic/q1005.js";
import * as q1006 from "./calcbc-topic/q1006.js";
import * as q1007 from "./calcbc-topic/q1007.js";
import * as q1008 from "./calcbc-topic/q1008.js";
import * as q1009 from "./calcbc-topic/q1009.js";
import * as q1010 from "./calcbc-topic/q1010.js";
import * as q1011 from "./calcbc-topic/q1011.js";
import * as q1012 from "./calcbc-topic/q1012.js";
import * as q1013 from "./calcbc-topic/q1013.js";
import * as q1014 from "./calcbc-topic/q1014.js";
import * as q1015 from "./calcbc-topic/q1015.js";
import * as e1 from "./calcbc-exams/e1.js";
import * as e2 from "./calcbc-exams/e2.js";

const reviews = [u1, u1g, u2, u2g, u3, u3g, u4, u4g, u5, u5g, u6, u6g, u7, u7g, u8, u8g, u9, u9g, u10, u10g];
const tests = [c1, c2, c3, c4, c5, c6, c7, c8, c9, c10];
const quizzes = [q101, q102, q103, q104, q105, q106, q107, q108, q109, q110, q111, q112, q113, q114, q115, q116, q201, q202, q203, q204, q205, q206, q207, q208, q209, q210, q301, q302, q303, q304, q305, q306, q401, q402, q403, q404, q405, q406, q407, q501, q502, q503, q504, q505, q506, q507, q508, q509, q510, q511, q512, q601, q602, q603, q604, q605, q606, q607, q608, q609, q610, q611, q612, q613, q614, q701, q702, q703, q704, q705, q706, q707, q708, q709, q801, q802, q803, q804, q805, q806, q807, q808, q809, q810, q811, q812, q813, q901, q902, q903, q904, q905, q906, q907, q908, q909, q1001, q1002, q1003, q1004, q1005, q1006, q1007, q1008, q1009, q1010, q1011, q1012, q1013, q1014, q1015];
const points = (f) => f.items.reduce((t, it) => t + (it.type === "frq" ? it.rows.length : 1), 0);
const skills = [
    { id: "u1", name: "Unit 1: Limits and Continuity", from: "Topics 1.1 to 1.16", short: "U1" },
    { id: "u2", name: "Unit 2: Differentiation: Definition and Fundamental Properties", from: "Topics 2.1 to 2.10", short: "U2" },
    { id: "u3", name: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions", from: "Topics 3.1 to 3.6", short: "U3" },
    { id: "u4", name: "Unit 4: Contextual Applications of Differentiation", from: "Topics 4.1 to 4.7", short: "U4" },
    { id: "u5", name: "Unit 5: Analytical Applications of Differentiation", from: "Topics 5.1 to 5.12", short: "U5" },
    { id: "u6", name: "Unit 6: Integration and Accumulation of Change", from: "Topics 6.1 to 6.14", short: "U6" },
    { id: "u7", name: "Unit 7: Differential Equations", from: "Topics 7.1 to 7.9", short: "U7" },
    { id: "u8", name: "Unit 8: Applications of Integration", from: "Topics 8.1 to 8.13", short: "U8" },
    { id: "u9", name: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", from: "Topics 9.1 to 9.9", short: "U9" },
    { id: "u10", name: "Unit 10: Infinite Sequences and Series", from: "Topics 10.1 to 10.15", short: "U10" },
];
const group = (n) => skills[n - 1].name;
// Each unit lists its topic quizzes, then its test. The Class tab gives the quizzes their own column.
const unitOf = (f) => +f.id.match(/^bq(10|\d)/)[1];
const forms = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap((n) => [
  ...quizzes.flatMap((m) => m.default.forms).filter((f) => unitOf(f) === n)
    .map((f) => ({ ...f, group: group(n), col: `Unit ${n} topic quizzes`, short: f.name.match(/Topic ([\d.]+)/)[1], total: points(f) })),
  ...tests[n - 1].default.forms.map((f) => ({ ...f, group: group(n), short: "U" + n, total: points(f) })),
]);

// Full practice exams in the AP exam's shape, after every unit's quizzes and tests.
const exams = [e1, e2];
const examForms = exams.flatMap((m) => m.default.forms).map((f, i) => ({ ...f, group: "Practice exams", short: "PE" + (i + 1), total: points(f) }));

export default {
  id: "calcbc",
  course: "AP Calculus BC",
  title: "Review: all ten units",
  lang: "math",
  typeNames: { mcq: "Multiple choice", frq: "Free response" },
  blurb: "Multiple choice and free response for every BC unit, with graphs, tables, and the AP scoring guidelines. Each question says whether a calculator is allowed.",
  focus: [
    { id: "mcq", name: "Multiple choice", types: ["mcq"] },
    { id: "frq", name: "Free response", types: ["frq"], size: 4 },
  ],
  skills,
  sets: Object.assign({}, ...exams.map((m) => m.sets), ...reviews.map((u) => u.sets), ...tests.map((m) => m.sets), ...quizzes.map((m) => m.sets)),
  forms: [...forms, ...examForms],
  mock: {
    name: "Quizzes and tests",
    title: "Topic quizzes and unit tests",
    cta: "Take a quiz or test",
    stat: [forms.length + examForms.length, "quizzes, tests, and exams"],
    total: 33,
    clock: null,
    blurb: "A quiz for every topic and a test for every unit, in the shape of the AP exam. None of their questions are in review.",
    intro: [
      ["Practice exams", "are the whole AP exam: Section I is 45 multiple-choice questions, 30 without a calculator and 15 with one; Section II is six free-response questions of 9 points, the two calculator ones first. 99 points."],
      ["Topic quizzes", "check one topic at a time: 6 multiple-choice questions and one free-response question, about 10 points."],
      ["Unit tests", "are the AP exam in miniature: Section I is 15 multiple-choice questions, 10 without a calculator and 5 with one; Section II is two free-response questions of 9 points, the calculator one first. 33 points."],
      ["How scoring works.", "Multiple choice is scored for you. When you finish, you score each free-response part yourself against the scoring guidelines, one point at a time, before the solutions appear. Work on paper as on the exam."],
      ["On the exam,", "Section I is 45 questions in 105 minutes (30 without a calculator, 15 with), and Section II is six free-response questions in 90 minutes (2 with a calculator, 4 without)."],
    ],
    sections: { mcq: "Section I, Part A (no calculator)", "mcq-calc": "Section I, Part B (calculator)", "frq-calc": "Section II, Part A (calculator)", frq: "Section II, Part B (no calculator)" },
    partA: { points: 1, slots: [] },
    partB: { kind: "rubric" },
  },
  items: reviews.flatMap((u) => u.default),
};
