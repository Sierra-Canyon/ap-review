// AP Computer Science A · Unit 2: Selection and Iteration · review deck
// Review items are in decks/csa-u2/review-*.js; the mock quizzes and tests in decks/csa-u2/mocks-*.js.
// Every block of Java here was compiled and run with Java 21 by tools/verify-java.mjs.
// In a multiple-choice item the right choice is always written first; the site shuffles them.
// Modeled on the class's AP Classroom quizzes and tests (Q3 to Q5, U2T) and the AP exam's format, without reusing their items.

import reviewA from "./csa-u2/review-a.js";
import reviewB from "./csa-u2/review-b.js";
import reviewFrq from "./csa-u2/review-frq.js";
import mocks1 from "./csa-u2/mocks-1.js";
import mocks2 from "./csa-u2/mocks-2.js";
// Review and a third Quiz 5 mock built on the crawler quests (13 to 17), added 11/3.
import reviewCrawler from "./csa-u2/review-crawler.js";
import mocks3 from "./csa-u2/mocks-3.js";
// Before the Unit 2 Test (11/11): review for 2.1 to 2.6 where the site was thin against Albert's Unit 2 (review-c),
// harder items and two free responses for 2.7 to 2.12 (review-d), and Unit 2 Test Practice 4 and 5 (mocks-4).
import reviewC from "./csa-u2/review-c.js";
import reviewD from "./csa-u2/review-d.js";
import mocks4 from "./csa-u2/mocks-4.js";
// Mock assessments for the whole year, two forms of each (decks/csa-year/).
import q1q2 from "./csa-year/q1-q2.js";
import u1 from "./csa-year/u1.js";
import q3q4 from "./csa-year/q3-q4.js";
import ps from "./csa-year/ps.js";
import mt from "./csa-year/mt.js";
import u3 from "./csa-year/u3.js";
import u4a from "./csa-year/u4a.js";
import u4 from "./csa-year/u4.js";
import apa from "./csa-year/apa.js";
import apb from "./csa-year/apb.js";
// Midterm warm-ups (11/29): review drills for the six warm-up topics, and a practice form for each warm-up
// (2 multiple choice and a 4-row free response, the warm-up's shape).
import reviewWu from "./csa-u2/review-wu.js";
import wu from "./csa-year/wu.js";
// Cumulative Review (12/2): 20 multiple choice on Units 1 and 2. After any form, the results list each CED topic missed
// with its CSAwesome lesson (guide, below) and practice on this site.
import cr from "./csa-year/cr.js";
// Cumulative Free Response (12/4): two 7-row free responses (about 40 minutes) on what the Cumulative Review showed.
import cfr from "./csa-year/cfr.js";
// Practice midterms (12/8 to 12/10, on exam.net in class): practice forms for Practice Midterms 2 and 3 (two each), and
// review drills on what the warm-ups showed students missing (review-pm, ids rpm-). Practice Midterm 1 is the AP Practice
// Section (ps.js). Warm-ups 5 and 6 were replaced in class; their practice forms stay as extra midterm practice.
import pm2 from "./csa-year/pm2.js";
import pm3 from "./csa-year/pm3.js";
import reviewPm from "./csa-u2/review-pm.js";
// Unit 1 review (12/2): 1.1 to 1.15, modeled on Albert's Unit 1 practice (scanned 12/2); every block of Java run by verify-java.
import reviewU1a from "./csa-u1/review-a.js";
import reviewU1b from "./csa-u1/review-b.js";
import reviewU1c from "./csa-u1/review-c.js";

const fallForms = [...mocks1.forms, ...mocks2.forms, ...mocks3.forms, ...mocks4.forms].map((f) => ({
  ...f,
  group: f.id.startsWith("q5") ? "Quiz 5: String Algorithms" : "Unit 2 Test",
  date: f.id.startsWith("q5") ? "2026-11-06" : "2026-11-17",
}));
// Home's warm-up buttons: the drills for that warm-up's topic (review-wu ids rwu-<n>-).
const WU = [["1", "Warm-up 1: Strings (11/30)"], ["2", "Warm-up 2: Objects (12/2)"], ["3", "Warm-up 3: Traversing (12/3)"], ["4", "Warm-up 4: if and Boolean (12/4)"], ["5", "Drill: while loops with objects"], ["6", "Drill: words in a String"]];
const shortName = (f) => f.name.replace(/^Quiz (\d+) Practice /, "Q$1 ").replace(/^Unit (\w+) Test Practice /, "U$1 ").replace(/^Unit 4A Checkpoint Practice /, "4A ")
  .replace(/^AP Practice Section /, "PS ").replace(/^Midterm Practice /, "Mid ").replace(/^AP Practice Exam /, "AP ").replace(/^Warm-up (\d) Practice.*/, "WU$1").replace(/^Cumulative Review.*/, "CR").replace(/^Cumulative Free Response.*/, "CFR").replace(/^Practice Midterm (\d) Practice (\w)$/, "PM$1 $2");

export default {
  id: "csa",
  course: "AP Computer Science A",
  title: "Units 1 and 2",
  // The countdown shows the next of these.
  dates: [
    { name: "Quiz 5", date: "2026-11-06" },
    { name: "The Unit 2 Progress Check", date: "2026-11-13" },
    { name: "The Unit 2 Test", date: "2026-11-17" },
    { name: "Warm-up 1", date: "2026-11-30" },
    { name: "Warm-up 2", date: "2026-12-02" },
    { name: "Warm-up 3", date: "2026-12-03" },
    { name: "Warm-up 4", date: "2026-12-04" },
    { name: "Practice Midterm 1 (the AP Practice Section)", date: "2026-12-08" },
    { name: "Practice Midterm 2", date: "2026-12-09" },
    { name: "Practice Midterm 3", date: "2026-12-10" },
    { name: "The midterm", date: "2026-12-14" },
    { name: "Quiz 6", date: "2027-01-12" },
    { name: "Quiz 7", date: "2027-01-19" },
    { name: "The Unit 3 Test", date: "2027-01-28" },
    { name: "Quiz 8", date: "2027-02-04" },
    { name: "The Unit 4A Checkpoint", date: "2027-02-23" },
    { name: "The Unit 4 Test", date: "2027-03-18" },
    { name: "The AP Practice Exam", date: "2027-04-05" },
    { name: "The AP exam", date: "2027-05-12" },
  ],
  // CED topics: the class's CSAwesome 2 book on Runestone (the after-form report links each missed topic to its lesson).
  guide: {
    "1.1": { name: "Algorithms, Programming, and Compilers", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-1-intro-algorithms.html" },
    "1.2": { name: "Variables and Data Types", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-2-variables.html" },
    "1.3": { name: "Expressions and Output", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-3-expressions.html" },
    "1.4": { name: "Assignment and Input", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-4-assignment.html" },
    "1.5": { name: "Casting and Ranges of Values", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-5-casting.html" },
    "1.6": { name: "Compound Assignment Operators", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-6-compound-operators.html" },
    "1.7": { name: "APIs and Libraries", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-7-APIs-and-libraries.html" },
    "1.8": { name: "Comments and Preconditions", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-8-comments.html" },
    "1.9": { name: "Method Signatures", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-9-method-signatures.html" },
    "1.10": { name: "Calling Class Methods", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-10-calling-class-methods.html" },
    "1.11": { name: "The Math Class", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-11-Math.html" },
    "1.12": { name: "Objects: Instances of Classes", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-12-objects.html" },
    "1.13": { name: "Creating Objects: Constructors", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-13-constructors.html" },
    "1.14": { name: "Calling Instance Methods", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-14-calling-instance-methods.html" },
    "1.15": { name: "Strings", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-1-15-strings.html" },
    "2.1": { name: "Algorithms with Selection and Repetition", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-1-algorithms.html" },
    "2.2": { name: "Boolean Expressions", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-2-booleans.html" },
    "2.3": { name: "if Statements", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-3-ifs.html" },
    "2.4": { name: "Nested if Statements", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-4-nested-ifs.html" },
    "2.5": { name: "Compound Boolean Expressions", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-5-compound-ifs.html" },
    "2.6": { name: "Comparing Boolean Expressions", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-6-comparing-booleans.html" },
    "2.7": { name: "while Loops", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-7-while-loops.html" },
    "2.8": { name: "for Loops", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-8-for-loops.html" },
    "2.9": { name: "Selection and Iteration Algorithms", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-9-loop-algorithms.html" },
    "2.10": { name: "String Algorithms", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-10-strings-loops.html" },
    "2.11": { name: "Nested Iteration", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-11-nested-loops.html" },
    "2.12": { name: "Informal Run-Time Analysis", url: "https://runestone.academy/ns/books/published/sierracanyonschool_csawesome2_26_27/topic-2-12-loop-analysis.html" },
  },
  lang: "java",
  typeNames: { mcq: "Code reading", output: "Type the output", code: "Free response" },
  blurb: "Code-reading questions, type-the-output questions, and free responses scored row by row like the test's rubric.",
  focus: [
    { id: "pmiss", name: "Practice midterms: the warm-up misses", filter: (it) => it.id.startsWith("rpm-") },
    ...WU.map(([n, name]) => ({ id: "wu" + n, name, filter: (it) => it.id.startsWith(`rwu-${n}-`) })),
    { id: "unit1", name: "Unit 1: Using Objects and Methods", filter: (it) => it.id.startsWith("u1r-") },
    { id: "midterm", name: "Midterm (12/14)", skills: ["types", "arith", "objects", "design", "bool", "if", "while", "for", "algo", "string", "nested", "runtime", "frq"] },
    { id: "u2test", name: "Unit 2 Test (11/17)", skills: ["design", "bool", "if", "while", "for", "algo", "string", "nested", "runtime", "frq"] },
    { id: "quests", name: "Quests 13 to 17", filter: (it) => it.id.startsWith("u2c-") },
    { id: "read", name: "Code reading", types: ["mcq", "output"] },
    { id: "code", name: "Free response", types: ["code"], size: 3 },
  ],
  skills: [
    { id: "design", name: "Algorithms with selection and repetition", from: "2.1", short: "Design" },
    { id: "bool", name: "Boolean expressions", from: "2.2, 2.5, 2.6", short: "Boolean" },
    { id: "if", name: "if statements", from: "2.3, 2.4", short: "if" },
    { id: "while", name: "while loops", from: "2.7", short: "while" },
    { id: "for", name: "for loops", from: "2.8", short: "for" },
    { id: "algo", name: "Selection and iteration algorithms", from: "2.9", short: "Algorithms" },
    { id: "string", name: "String algorithms", from: "2.10", short: "Strings" },
    { id: "nested", name: "Nested loops", from: "2.11", short: "Nested" },
    { id: "runtime", name: "Informal run-time analysis", from: "2.12", short: "Run time" },
    { id: "frq", name: "Writing the code", from: "Free response", short: "FRQ" },
    // Unit 1 (review in decks/csa-u1/, from 12/2).
    { id: "types", name: "Types, output, and concatenation", from: "1.1 to 1.4", short: "Types" },
    { id: "arith", name: "Arithmetic and casting", from: "1.5, 1.6", short: "Arith." },
    { id: "objects", name: "Objects, methods, String and Math", from: "1.7 to 1.15", short: "Objects" },
    { id: "classes", name: "Writing classes", from: "Unit 3", short: "Classes" },
    { id: "arrays", name: "Arrays", from: "Unit 4", short: "Arrays" },
    { id: "arraylist", name: "ArrayList", from: "Unit 4", short: "ArrayList" },
    { id: "search", name: "Searching and sorting", from: "Unit 4", short: "Search" },
    { id: "twod", name: "2D arrays", from: "Unit 4", short: "2D" },
    { id: "files", name: "Text files and data sets", from: "Unit 4", short: "Files" },
    { id: "recursion", name: "Recursion tracing", from: "Unit 4", short: "Recursion" },
  ],
  forms: [...q1q2.forms, ...u1.forms, ...q3q4.forms, ...fallForms, ...ps.forms.map((f) => ({ ...f, group: "Practice Midterm 1 (AP Practice Section)" })),
    // Warm-ups 5 and 6 were replaced by the practice midterms: their forms stay, as extra practice before the midterm.
    ...wu.forms.map((f) => (/^wu[56]/.test(f.id) ? { ...f, group: "Extra midterm practice", date: "2026-12-14" } : f)),
    ...cr.forms, ...cfr.forms, ...pm2.forms, ...pm3.forms, ...mt.forms, ...u3.forms, ...u4a.forms, ...u4.forms, ...apa.forms, ...apb.forms]
    .map((f) => ({
      ...f,
      short: shortName(f),
      // 1 point per multiple choice, 1 per rubric row
      total: f.items.reduce((t, it) => t + (it.type === "code" ? it.rows.length : 1), 0),
    }))
    .sort((a, b) => a.date.localeCompare(b.date)),
  mock: {
    name: "Mock test",
    title: "Practice for every assessment this year",
    total: 27,
    clock: null,
    blurb: "Practice forms for every quiz and test this year, from Quiz 1 to the AP Practice Exam, each the same shape as the real one. None of their questions are in review.",
    intro: [
      ["", "Each quiz and test this year has practice forms in the same shape as the real one: quizzes are six multiple choice (Quiz 5 is twelve), tests add free responses, and the AP Practice Exam is the full exam (42 multiple choice and four free responses). Multiple choice is 1 point each; a free response is 1 point per rubric row."],
      ["", "No IDE and no compiler, as on the real assessments. No feedback until the end. You score free responses yourself, row by row. None of these questions are in review, so each form shows how you do on code you have not practiced."],
    ],
    partA: { points: 1, slots: [] },
    partB: { kind: "rubric" },
  },
  items: [...reviewPm, ...reviewU1a, ...reviewU1b, ...reviewU1c, ...reviewA, ...reviewB, ...reviewFrq, ...reviewCrawler, ...reviewC, ...reviewD, ...reviewWu],
};
