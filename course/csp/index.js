// AP CSP spring course: a Khan Academy style course on the Course tab (course-ui.js).
// Units in the order the lectures teach them (pseudocode first). A unit with lessons: [] is listed and shows "coming".
// Each lesson file: { id, topic, title, minutes, taught, goals, blocks, practice }. Practice items are new, never on the
// Review tab, the mocks, or a graded AP Classroom quiz or test. Check every file: node tools/verify-course.mjs
import vars from "./u1/vars.js";
import math from "./u1/math.js";
import strings from "./u1/strings.js";
import bool from "./u1/bool.js";
import cond from "./u1/cond.js";
import nested from "./u1/nested.js";
import iter from "./u1/iter.js";
import abstraction from "./u1/abstraction.js";
import lists from "./u1/lists.js";
import traverse from "./u1/traverse.js";
import algos from "./u1/algos.js";

// The CED's topics. Mastery is kept per topic.
export const topics = {
  "1.1": "Collaboration", "1.2": "Program function and purpose", "1.3": "Program design and development", "1.4": "Identifying and correcting errors",
  "2.1": "Binary numbers", "2.2": "Data compression", "2.3": "Extracting information from data", "2.4": "Using programs with data",
  "3.1": "Variables and assignments", "3.2": "Data abstraction", "3.3": "Mathematical expressions", "3.4": "Strings", "3.5": "Boolean expressions",
  "3.6": "Conditionals", "3.7": "Nested conditionals", "3.8": "Iteration", "3.9": "Developing algorithms", "3.10": "Lists", "3.11": "Binary search",
  "3.12": "Calling procedures", "3.13": "Developing procedures", "3.14": "Libraries", "3.15": "Random values", "3.16": "Simulations",
  "3.17": "Algorithmic efficiency", "3.18": "Undecidable problems",
  "4.1": "The Internet", "4.2": "Fault tolerance", "4.3": "Parallel and distributed computing",
  "5.1": "Beneficial and harmful effects", "5.2": "Digital divide", "5.3": "Computing bias", "5.4": "Crowdsourcing", "5.5": "Legal and ethical concerns", "5.6": "Safe computing",
};

// test: the graded AP Classroom test this unit prepares for (shown on the unit page, never given on the site).
export const units = [
  { n: 1, title: "Programming in AP pseudocode, part 1", bigIdea: "Big Idea 3", weight: "30 to 35% of the exam, with unit 2",
    topics: ["3.1", "3.3", "3.4", "3.5", "3.6", "3.7", "3.8", "3.2", "3.10", "3.9"], masteredBy: "2027-02-09", test: { name: "Quiz P1", date: "2027-02-11" },
    lessons: [vars, math, strings, bool, cond, nested, iter, abstraction, lists, traverse, algos],
    quizzes: [{ after: "u1-bool", topics: ["3.1", "3.3", "3.4", "3.5"] }, { after: "u1-traverse", topics: ["3.6", "3.7", "3.8", "3.2", "3.10"] }] },
  { n: 2, title: "Programming in AP pseudocode, part 2", bigIdea: "Big Idea 3", weight: "30 to 35% of the exam, with unit 1",
    topics: ["3.11", "3.12", "3.13", "3.14", "3.15", "3.16", "3.17", "3.18"], masteredBy: "2027-02-19", test: { name: "Big Idea 3 test", date: "2027-02-22" }, lessons: [], quizzes: [] },
  { n: 3, title: "Creative development", bigIdea: "Big Idea 1", weight: "10 to 13% of the exam",
    topics: ["1.1", "1.2", "1.3", "1.4"], masteredBy: "2027-02-25", test: { name: "Quiz CD", date: "2027-02-25" }, lessons: [], quizzes: [] },
  { n: 4, title: "Data", bigIdea: "Big Idea 2", weight: "17 to 22% of the exam",
    topics: ["2.1", "2.2", "2.3", "2.4"], masteredBy: "2027-03-12", test: { name: "Big Idea 2 test", date: "2027-03-16" }, lessons: [], quizzes: [] },
  { n: 5, title: "Computer networks", bigIdea: "Big Idea 4", weight: "11 to 15% of the exam",
    topics: ["4.1", "4.2", "4.3"], masteredBy: "2027-04-09", test: { name: "Big Idea 4 test", date: "2027-04-12" }, lessons: [], quizzes: [] },
  { n: 6, title: "Impact of computing", bigIdea: "Big Idea 5", weight: "21 to 26% of the exam",
    topics: ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6"], masteredBy: "2027-04-21", test: { name: "Big Idea 5 test", date: "2027-04-22" }, lessons: [], quizzes: [] },
];

export const lessons = units.flatMap((u) => u.lessons.map((l) => ({ ...l, unit: u.n })));
export const lessonById = Object.fromEntries(lessons.map((l) => [l.id, l]));
// Every practice item, with the topic it belongs to, for quizzes and unit tests.
export const itemsByTopic = {};
for (const l of lessons) for (const it of l.practice) (itemsByTopic[l.topic] ||= []).push({ ...it, topic: l.topic, lesson: l.id });
