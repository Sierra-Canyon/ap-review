// AP Cybersecurity · review deck: Unit 2 (Securing Spaces) and Unit 3 (Securing Networks).
// The id stays "cyber-u2" so students' progress and the Firestore rules carry over.
// Unit 3 items open on a schedule (decks/cyber-u2/meetings.js): a word opens the day before its meeting, a scenario
// on its meeting day, so review never shows a term before it is taught.
// Scenario items are in decks/cyber-u2/mc-*.js, the free responses in fr-*.js, and the vocabulary
// (built from the course Anki deck by tools/build-cyber-vocab.mjs) in vocab.js.
// In a multiple-choice item the right choice is always written first; the site shuffles them.
// Every word in an answer or a distractor is a term from the course Anki deck (Units 1 and 2).

import frameworks from "./cyber-u2/mc-frameworks.js";
import physical from "./cyber-u2/mc-physical.js";
import risk from "./cyber-u2/mc-risk.js";
import vocab from "./cyber-u2/vocab.js";
import vocabU3 from "./cyber-u2/vocab-u3.js";
import mcU3 from "./cyber-u2/mc-u3.js";
import { MEETINGS, QUIZZES } from "./cyber-u2/meetings.js";
import library, { set as librarySet } from "./cyber-u2/fr-library.js";
import storage, { set as storageSet } from "./cyber-u2/fr-storage.js";
import theater, { set as theaterSet } from "./cyber-u2/fr-theater.js";
// Three fixed mock tests, written only for the mocks: none of their items is in review.
import mock1, { set as mock1Set } from "./cyber-u2-mocks/mock1.js";
import mock2, { set as mock2Set } from "./cyber-u2-mocks/mock2.js";
import mock3, { set as mock3Set } from "./cyber-u2-mocks/mock3.js";
// Midterm practice (12/7): two practice free responses in the Meeting 44 format (Tue 12/8, 13 points each, scored as
// printed: their items carry scale 1) and two practice midterms in the midterm's shape (Fri 12/11: 50 multiple choice,
// a building free response like the Unit 2 Test's, and a log free response like Meeting 44's). None of their items is in review.
import pfr, { sets as pfrSets } from "./cyber-u2-mocks/pfr.js";
import pmidA, { sets as pmidASets } from "./cyber-u2-mocks/pmid-a.js";
import pmidB, { sets as pmidBSets } from "./cyber-u2-mocks/pmid-b.js";
import pmidC, { sets as pmidCSets } from "./cyber-u2-mocks/pmid-c.js";
const extraSets = Object.fromEntries([...pfrSets, ...pmidASets, ...pmidBSets, ...pmidCSets].map((x) => [x.id, x]));
// A form's points: 2 per multiple choice; a free-response subpart is its own scale, or 2.5 as on the Unit 2 Test.
// 12/12: the second free response of Practice Midterms A and B (13 points as printed, Meeting 44's format) counts 25 points,
// like each free response on the midterm: every point there is worth 2, and the last one (part H) 1.
const to25 = (f) => (/^pm[ab]$/.test(f.id) ? { ...f, items: f.items.map((it) => (it.type === "fr" && it.scale === 1 ? { ...it, scale: it.part === "H" ? 1 : 2 } : it)) } : f);
const formTotal = (items) => items.reduce((t, it) => t + (it.type === "fr" ? it.scale ?? 2.5 : 2), 0);

const scenariosU3 = mcU3.map((it) => ({ ...it, opens: MEETINGS[it.meeting] }));
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
// The next daily quiz that has Unit 3 words (Quiz 23, on 11/3, is all Unit 2).
const nextQuiz = () => QUIZZES.map(([name, m]) => ({ name, m, date: MEETINGS[m] })).find((q) => q.date >= todayISO());
const short = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short", month: "numeric", day: "numeric" }); };

export default {
  id: "cyber-u2",
  course: "AP Cybersecurity",
  title: "Unit 3: Securing Networks",
  // The countdown shows the next of these.
  dates: [
    { name: "Quiz 23", date: "2026-11-03" },
    ...QUIZZES.map(([name, m]) => ({ name, date: MEETINGS[m] })),
    { name: "The practice free response", date: "2026-12-08" },
    { name: "The practice midterm", date: "2026-12-11" },
    { name: "The midterm", date: "2026-12-16" },
    { name: "The Unit 3 Test", date: "2027-01-12" },
  ],
  lang: "none",
  typeNames: { mcq: "Scenario", vocab: "Vocabulary", fr: "Free response" },
  blurb: "Vocabulary from the course deck, scenario questions at Riverside and elsewhere, and free-response parts scored the way the AP exam scores them.",
  // Review (12/12): one button per unit, then multiple choice and free response.
  focus: [
    { id: "unit1", name: "Unit 1: Introduction to Security", skills: ["social"] },
    { id: "unit2", name: "Unit 2: Securing Spaces", skills: ["cia", "layers", "controls", "governance", "physical", "environment", "risk", "adversaries", "killchain", "fr-policy", "fr-risk", "fr-control"] },
    { id: "unit3", name: "Unit 3: Securing Networks", skills: ["net-basics", "net-attacks", "wireless", "segmentation", "firewalls", "net-logs", "detection", "fr-log"] },
    { id: "mc", name: "Multiple choice", types: ["mcq"] },
    { id: "fr", name: "Free response", types: ["fr"], size: 5 },
  ],
  skills: [
    { id: "cia", name: "The CIA triad and AAA", from: "M11, M12", short: "CIA" },
    { id: "layers", name: "Defense in depth", from: "M12", short: "Layers" },
    { id: "controls", name: "Function and nature", from: "M12 to M14", short: "Controls" },
    { id: "governance", name: "Governance and the principles", from: "M14 to M16", short: "Gov." },
    { id: "physical", name: "Physical security", from: "M16 to M19", short: "Physical" },
    { id: "environment", name: "Environmental controls", from: "M20", short: "Env." },
    { id: "risk", name: "Rating and treating risk", from: "M21 to M23", short: "Risk" },
    { id: "adversaries", name: "Adversaries", from: "M23, M24", short: "Adv." },
    { id: "killchain", name: "The kill chain and OSINT", from: "M24 to M26", short: "Kill chain" },
    { id: "social", name: "Social engineering", from: "Unit 1", short: "Social" },
    { id: "net-basics", name: "How a network works", from: "M28 to M30", short: "Net" },
    { id: "net-attacks", name: "Network attacks", from: "M31 to M35", short: "Attacks" },
    { id: "wireless", name: "Wireless", from: "M36, M37", short: "Wi-Fi" },
    { id: "segmentation", name: "Segmentation", from: "M38", short: "Zones" },
    { id: "firewalls", name: "Firewalls and rules", from: "M39 to M41", short: "Firewall" },
    { id: "net-logs", name: "Reading a server's logs", from: "M42 to M44", short: "Logs" },
    { id: "detection", name: "Detection", from: "M47 to M50", short: "Detect" },
    { id: "fr-policy", name: "The policy (Part A)", from: "Free response", short: "FR: A" },
    { id: "fr-log", name: "Reading the log (Parts B and C)", from: "Free response", short: "FR: B, C" },
    { id: "fr-risk", name: "Rating a risk (Part D)", from: "Free response", short: "FR: D" },
    { id: "fr-control", name: "Classify, then what remains (Part E)", from: "Free response", short: "FR: E" },
  ],
  sets: { library: librarySet, storage: storageSet, theater: theaterSet, [mock1Set.id]: mock1Set, [mock2Set.id]: mock2Set, [mock3Set.id]: mock3Set, ...extraSets },
  forms: [
    { id: "m1", name: "Mock Test 1", items: mock1, group: "Unit 2 Test", date: "2026-11-02" },
    { id: "m2", name: "Mock Test 2", items: mock2, group: "Unit 2 Test", date: "2026-11-02" },
    { id: "m3", name: "Mock Test 3", items: mock3, group: "Unit 2 Test", date: "2026-11-02" },
    ...pfr.forms.map((f) => ({ ...f, total: formTotal(f.items) })),
    // Three practice midterms in the midterm's shape (150 points each); the midterm is 12/16.
    ...[...pmidA.forms, ...pmidB.forms, ...pmidC.forms].map(to25).map((f) => ({ ...f, group: "Practice midterms (the midterm is 12/16)", date: "2026-12-16", total: formTotal(f.items) })),
  ],
  mock: {
    name: "Mock test",
    title: "Unit 2 Test and midterm practice",
    total: 75,
    clock: null,
    blurb: "Two practice free responses like Meeting 44's, three practice midterms in the midterm's shape (Units 1 to 3), and three Unit 2 mock tests. None of their questions are in review.",
    intro: [
      ["Part A.", "Twenty-five multiple-choice questions, 2 points each (50 points)."],
      ["Part B.", "One free response at a building you have never seen: four sources, five parts, ten subparts at 1 point each. Your raw score times 2.5 is your Part B score out of 25."],
      ["Practice free response (12/8).", "One log question like Meeting 44's: a firewall rule table, a network log, an authentication log, and a policy, parts A to H, 13 points as printed."],
      ["Practice midterms.", "Three, in the midterm's shape: 50 multiple choice on Units 1 to 3 (100 points) and two free responses (25 points each), 150 points in all."],
      ["", "No feedback until the end. You score Part B yourself, one subpart at a time, with the scoring guidelines. None of these questions are in review, so each mock test shows how you do on questions you have not practiced."],
    ],
    partA: {
      points: 2,
      slots: [
        ["cia"], ["cia"], ["layers"], ["controls"], ["controls"], ["controls"], ["governance"], ["governance"],
        ["physical"], ["physical"], ["physical"], ["physical"], ["physical"], ["environment"],
        ["risk"], ["risk"], ["risk"], ["risk"], ["risk"], ["adversaries"], ["adversaries"],
        ["social"], ["social"], ["killchain"], ["killchain"],
      ],
    },
    partB: { kind: "fr", scale: 2.5 },
  },
  items: [...vocab, ...frameworks, ...physical, ...risk, ...library, ...storage, ...theater, ...vocabU3, ...scenariosU3],
};
