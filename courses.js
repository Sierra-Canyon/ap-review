// The courses on the site. A roster entry lists the courses a student is in ({ login, name, courses: ["csp"] });
// an entry with no courses list is in AP CSP, the site's first course. The teacher sees every course.
// To add a test: write a deck in decks/, import it here, and put it first in its course's decks.

// Each deck loads when its course is opened (app.js, ready()), so a page load fetches only the course on screen.
// Until then a deck is a stub: its id and how to load it. Every section of a course shares the one stub.
const cspQ3 = { id: "csp-q3", lazy: () => import("./decks/csp-q3.js") };
const cyberU2 = { id: "cyber-u2", lazy: () => import("./decks/cyber-u2.js") };
const csa = { id: "csa", lazy: () => import("./decks/csa.js") };
const whap = { id: "whap", lazy: () => import("./decks/whap.js") };
const calc = { id: "calc", lazy: () => import("./decks/calc.js") };
const calcbc = { id: "calcbc", lazy: () => import("./decks/calcbc.js") };
const gov = { id: "gov", lazy: () => import("./decks/gov.js") };
const precalc = { id: "precalc", lazy: () => import("./decks/precalc.js") };
const phys1 = { id: "phys1", lazy: () => import("./decks/phys1.js") };
const apush = { id: "apush", lazy: () => import("./decks/apush.js") };

export const courses = [
  // course: the spring Course tab (course-ui.js), which opens per student after the Create Task.
  { id: "csp", name: "AP Computer Science Principles", short: "AP CSP", period: "Period D", book: true, course: true, decks: [cspQ3] },
  { id: "csa", name: "AP Computer Science A", short: "AP CSA", period: "Period B", book: false, decks: [csa] },
  { id: "cyber", name: "AP Cybersecurity", short: "AP Cyber", period: "Period F", book: false, decks: [cyberU2] },
  // passwords: students sign in with a school email and a password (a teacher makes their first one), not GitHub.
  // AP World History has more than one section. Each section is its own course (its own roster and Class tab) on the same deck,
  // so its students share one bank, one set of quizzes and tests, and their progress follows them if they change sections.
  // To add a section: copy a line with a new id, short, and period; add the id to the deck's list in firestore.rules
  // (deckCourses, so its teacher may edit questions); and add it to the teacher's courses on the Class tab.
  { id: "whap", name: "AP World History: Modern", short: "AP World (B)", period: "Period B", book: false, passwords: true, decks: [whap] },
  { id: "whap-c", name: "AP World History: Modern", short: "AP World (C)", period: "Period C", book: false, passwords: true, decks: [whap] },
  { id: "whap-d", name: "AP World History: Modern", short: "AP World (D)", period: "Period D", book: false, passwords: true, decks: [whap] },
  // AP Calculus AB (Ms. Bryan) has three sections on one deck, like AP World. Periods A, B, D.
  { id: "calc-a", name: "AP Calculus AB", short: "AP Calc AB (A)", period: "Period A", book: false, passwords: true, decks: [calc] },
  { id: "calc", name: "AP Calculus AB", short: "AP Calc AB (B)", period: "Period B", book: false, passwords: true, decks: [calc] },
  { id: "calc-d", name: "AP Calculus AB", short: "AP Calc AB (D)", period: "Period D", book: false, passwords: true, decks: [calc] },
  // AP U.S. Government and Politics (Ms. Salter) has two sections on one deck, Periods B and H. A student with a GitHub
  // username on the roster signs in with GitHub; everyone else uses a school email and the shared first password.
  { id: "gov-b", name: "AP U.S. Government and Politics", short: "AP Gov (B)", period: "Period B", book: false, passwords: true, decks: [gov] },
  { id: "gov-h", name: "AP U.S. Government and Politics", short: "AP Gov (H)", period: "Period H", book: false, passwords: true, decks: [gov] },
  // AP Precalculus (11/22): built before its teacher and sections are set. No one is on its roster yet, so only an admin
  // sees it. When the sections are known, give each its own line on the same deck (as AP World and AP Gov) and add the
  // ids to deckCourses in firestore.rules.
  { id: "precalc", name: "AP Precalculus", short: "AP Precalc", period: "Sections to come", book: false, passwords: true, decks: [precalc] },
  // AP Physics 1 (11/25): built before its teacher and sections are set; only an admin sees it until a roster names it.
  // When the sections are known, give each its own line on the same deck and add the ids to deckCourses.
  { id: "phys1", name: "AP Physics 1", short: "AP Physics 1", period: "Sections to come", book: false, passwords: true, decks: [phys1] },
  // AP U.S. History (11/28): built before its teacher and sections are set; only an admin sees it until a roster names it.
  { id: "apush", name: "AP U.S. History", short: "AP U.S. History", period: "Sections to come", book: false, passwords: true, decks: [apush] },
  // AP Calculus BC (12/1): a course of its own, with no question shared with AB; built before its sections are set, so only
  // an admin sees it until a roster names it. When the sections are known, give each its own line and add the ids to deckCourses.
  { id: "calcbc", name: "AP Calculus BC", short: "AP Calc BC", period: "Sections to come", book: false, passwords: true, decks: [calcbc] },
];
export const courseById = (id) => courses.find((c) => c.id === id);
export const coursesOf = (rosterEntry) => (rosterEntry?.courses?.length ? rosterEntry.courses : ["csp"]).filter((id) => courseById(id));

// Load a deck in place: the stub becomes the deck, so every course that shares it sees the loaded deck.
export async function loadDeck(d) {
  if (!d.lazy) return d;
  const load = d.lazy;
  d.loading ||= load().then((m) => { Object.assign(d, m.default); delete d.lazy; delete d.loading; });
  await d.loading;
  return d;
}
