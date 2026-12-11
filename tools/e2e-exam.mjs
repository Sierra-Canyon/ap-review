// End-to-end run of an official exam in the demo site, in Chromium, with a teacher tab and a student tab side by side:
// the teacher makes an exam from an AP CSP form with an access code; the student cannot start with a wrong code, starts
// in full screen, answers, cannot paste, leaves full screen and is locked; the teacher sees the lock and unlocks; the
// student hands in; the teacher marks the written answer and releases results; the student sees the score and key.
// Then a second exam ends early for everyone, and an open attempt is handed in by itself.
// Serve the repo on :8765 first (python3 -m http.server 8765). Usage: node tools/e2e-exam.mjs [outdir]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import deck from "../decks/csp-q3.js";
import { mkdirSync } from "node:fs";

const out = process.argv[2] || "tools/.shots";
mkdirSync(out, { recursive: true });
const BASE = "http://localhost:8765/index.html?demo";
const form = deck.forms.find((f) => f.id === "mid14");
const errors = [];
const log = (...a) => console.log(...a);
const assert = (c, m) => { if (!c) { errors.push(m); console.log("  FAIL:", m); } else console.log("  ok:", m); };
const pad = (n) => String(n).padStart(2, "0");
const local = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
const watch = (p, who) => {
  p.on("console", (m) => { if (m.type() === "error" && !/fonts\.g|ERR_TUNNEL|ERR_CERT/.test(m.text())) errors.push(`${who} console: ${m.text()}`); });
  p.on("pageerror", (e) => errors.push(`${who} pageerror: ${e.message}`));
};
const teacher = await ctx.newPage(); watch(teacher, "teacher");
const exams = () => teacher.evaluate(() => JSON.parse(localStorage.getItem("ap-review-demo-exams") || "{}"));

await teacher.goto(BASE); await teacher.evaluate(() => localStorage.clear()); await teacher.goto(BASE);
await teacher.click("[data-as=teacher]");
await teacher.waitForSelector("#coursepick");
await teacher.selectOption("#coursepick", { label: "AP CSP" });
await teacher.click("nav a[href='#teacher']");
await teacher.waitForSelector("#exampanel h2");

// 1. The teacher makes the exam: the WR14 practice form, open from 5 minutes ago for an hour, 30 minutes, code "kestrel9".
await teacher.click("#examadd > summary");
await teacher.fill("#examform input[name=name]", "Test Exam");
await teacher.selectOption("#examform select[name=form]", "mid14");
await teacher.fill("#examform input[name=opens]", local(Date.now() - 5 * 60000));
await teacher.fill("#examform input[name=closes]", local(Date.now() + 60 * 60000));
await teacher.fill("#examform input[name=minutes]", "30");
await teacher.fill("#examform input[name=code]", "kestrel9");
await teacher.screenshot({ path: `${out}/x01-make.png` });
await teacher.click("#examform button[type=submit]");
await teacher.waitForSelector(".toast:has-text('is set for')");
let st = await exams();
const [examId, exam] = Object.entries(st.exams)[0] || [];
assert(exam && exam.name === "Test Exam" && exam.minutes === 30 && exam.needCode && exam.count === 4 && exam.total === 10, "the exam is saved: 4 questions, 10 points, a code: " + JSON.stringify(exam));
const pub = st.items[examId].items;
assert(pub.every((it) => it.answer === undefined && it.why === undefined && it.rows === undefined && it.model === undefined), "the student copy has no keys, rubrics, or model answers");
assert(pub.filter((it) => it.type === "mcq").every((it) => Array.isArray(it.order) && it.order.length === 4), "each choice item has a fixed letter order");
assert(st.keys[examId].items.length === 4 && st.keys[examId].items.every((it) => it.type !== "mcq" || Number.isInteger(it.answer)), "the key copy has the answers");
assert(st.secrets[examId].code === "kestrel9", "the code is kept apart");

// 2. The student: Home shows it; a wrong code does not start it.
const student = await ctx.newPage(); watch(student, "student");
await student.goto(BASE);
// The two tabs share the demo's store: sign this tab out (the teacher's tab keeps its own sign-in in memory).
await student.evaluate(() => { const s = JSON.parse(localStorage.getItem("ap-review-demo-v4")); s.session = null; localStorage.setItem("ap-review-demo-v4", JSON.stringify(s)); });
await student.reload();
await student.click("[data-as=student]");
await student.waitForSelector("#coursepick");
await student.selectOption("#coursepick", { label: "AP CSP" });
await student.waitForSelector(".exams-home");
assert(/Test Exam/.test(await student.textContent(".exams-home")) && /Open now/.test(await student.textContent(".exams-home")), "Home lists the exam as open now");
await student.click(".exams-home a[href^='#exam-']");
await student.waitForSelector("#xstart");
await student.screenshot({ path: `${out}/x02-lobby.png` });
await student.fill("#xstart input[name=code]", "wrong");
await student.check("#xstart input[name=ok]");
await student.click("#xstart button[type=submit]");
await student.waitForFunction(() => /access code is not right/.test(document.querySelector("#xmsg")?.textContent || ""));
assert(!(await student.evaluate(() => document.fullscreenElement)), "a wrong code leaves full screen");
st = await exams();
assert(!Object.keys(st.attempts).length, "a wrong code makes no attempt");

// 3. The right code starts it in full screen, with the bar hidden.
await student.fill("#xstart input[name=code]", "kestrel9");
await student.click("#xstart button[type=submit]");
await student.waitForSelector(".xbar");
assert(await student.evaluate(() => !!document.fullscreenElement), "the exam is in full screen");
assert(await student.evaluate(() => getComputedStyle(document.querySelector("#bar")).display === "none"), "the site's bar is hidden");
st = await exams();
const aid = Object.keys(st.attempts)[0];
assert(st.attempts[aid]?.status === "in" && st.attempts[aid].started > 0, "the attempt is started");

// Answer: question 1 right, question 2 wrong, question 3 blank, question 4 written.
const key = st.keys[examId].items;
const pickChoice = async (it, k) => { await student.click(`#card .opt[data-k="${k}"]`); };
await pickChoice(key[0], key[0].answer);
await student.click("#next");
await pickChoice(key[1], (key[1].answer + 1) % 4);
// Copy and paste are blocked.
const pasteBlocked = await student.evaluate(() => { const e = new ClipboardEvent("paste", { bubbles: true, cancelable: true }); document.body.dispatchEvent(e); return e.defaultPrevented; });
assert(pasteBlocked, "paste is blocked");
const ctxBlocked = await student.evaluate(() => { const e = new MouseEvent("contextmenu", { bubbles: true, cancelable: true }); document.body.dispatchEvent(e); return e.defaultPrevented; });
assert(ctxBlocked, "the right-click menu is blocked");
const keyBlocked = await student.evaluate(() => { const e = new KeyboardEvent("keydown", { key: "p", ctrlKey: true, bubbles: true, cancelable: true }); document.body.dispatchEvent(e); return e.defaultPrevented; });
assert(keyBlocked, "Ctrl+P is blocked");
await student.click(".xq[data-q='3']");
await student.fill("#card textarea", "The loop stops when i reaches the count, because the condition i < list.Count is then false.");
await student.screenshot({ path: `${out}/x03-taking.png` });
await student.waitForTimeout(2200);
st = await exams();
assert(st.attempts[aid].answers[key[0].id]?.choice === key[0].answer && /loop stops/.test(st.attempts[aid].answers[key[3].id]?.text || ""), "answers save as the student goes");

// 4. Leaving full screen locks it.
await student.evaluate(() => document.exitFullscreen());
await student.waitForSelector(".xlocked");
await student.fill("#xwhy", "I pressed Esc by mistake.");
await student.click("#xsend");
await student.waitForSelector("#xsent:has-text('Sent')");
await student.screenshot({ path: `${out}/x04-locked.png` });
st = await exams();
assert(st.attempts[aid].status === "locked" && st.attempts[aid].exits.length === 1 && /full screen/.test(st.attempts[aid].exits[0].why) && /Esc/.test(st.attempts[aid].lockReason), "the attempt is locked, with the exit and the reason");
// 5. The teacher's monitor shows it locked; Unlock.
await teacher.goto(BASE + "#exammon-" + examId);
await teacher.waitForSelector("#xtable table");
await teacher.waitForSelector("tr.xrowlock");
assert(/Esc by mistake/.test(await teacher.textContent("tr.xrowlock")), "the monitor shows the lock and the reason");
await teacher.screenshot({ path: `${out}/x05-monitor-locked.png` });
await teacher.click("tr.xrowlock [data-act^='unlock:']");
await student.waitForSelector("#xcont");
await student.click("#xcont");
await student.waitForSelector(".xbar");
assert(await student.evaluate(() => !!document.fullscreenElement), "after the unlock the student is back in full screen");

// 6. Switching tabs locks it again (visibility), then the teacher adds time and unlocks; the student hands in.
await student.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); Object.defineProperty(document, "hidden", { configurable: true, get: () => false }); });
await student.waitForSelector(".xlocked");
await teacher.waitForSelector("tr.xrowlock");
await teacher.click("tr.xrowlock [data-act^='more:']");
await teacher.waitForFunction(() => /\(\+5\)/.test(document.querySelector("tr.xrowlock")?.textContent || ""));
await teacher.click("tr.xrowlock [data-act^='unlock:']");
await student.waitForSelector("#xcont"); await student.click("#xcont"); await student.waitForSelector(".xbar");
st = await exams();
assert(st.attempts[aid].extra === 5 && st.attempts[aid].unlocks === 2 && st.attempts[aid].exits.length === 2, "two exits, two unlocks, 5 extra minutes");
await student.click(".xq[data-q='3']");
await student.click("#handin");
assert(/1 question is blank/.test(await student.textContent("#xconfirm")), "hand in warns about the blank question");
await student.click("#xyes");
await student.waitForSelector("text=Handed in.");
assert(!(await student.evaluate(() => document.fullscreenElement)), "handing in leaves full screen");
assert(/after results are released/.test(await student.textContent("#xresults")), "no score before release");
st = await exams();
assert(st.attempts[aid].status === "submitted", "the attempt is handed in");
await student.screenshot({ path: `${out}/x06-handed-in.png` });
// Opening it again shows the same page, not the questions.
await student.goto(BASE + "#exam-" + examId);
await student.waitForSelector("text=Handed in.");
assert(!(await student.$(".xbar")), "a handed-in exam does not open again");

// 7. The teacher marks the written answer (3 of 4) and releases.
await teacher.waitForSelector("[data-act^='mark:']");
assert(/2 \/ 6/.test(await teacher.textContent("#xtable")), "multiple choice is scored by itself: 2 / 6");
await teacher.click("[data-act^='mark:']");
await teacher.waitForSelector("#xmarking .xmarkarea input");
const rowsN = key[3].rows.length;
for (let r = 0; r < rowsN; r++) await teacher.check(`#xmarking input[name="r-${key[3].id}-${r}"][value="${r === 0 ? 2 : 1}"]`);
await teacher.screenshot({ path: `${out}/x07-marking.png` });
await teacher.click("#xmarking .xsavemark");
await teacher.waitForSelector(".toast:has-text('Saved.')");
await teacher.click("[data-act=release]");
await teacher.click("[data-act=release]");
await teacher.waitForSelector(".toast:has-text('Released')");
st = await exams();
const sc = st.scores[aid];
assert(sc && sc.mc.got === 2 && sc.mc.max === 6 && sc.score === 5 && sc.total === 10 && st.exams[examId].released, "the score: 2 of 6 multiple choice plus 3 written = 5 / 10; released: " + JSON.stringify(sc));
await teacher.screenshot({ path: `${out}/x08-released.png` });

// 8. The student sees results: score, the key with reasons, and the mark.
await student.goto(BASE + "#home");
await student.goto(BASE + "#exam-" + examId);
await student.waitForSelector(".scorebig");
assert(/5 \/ 10/.test(await student.textContent(".scorebig")), "the student sees 5 / 10");
assert((await student.$$("#xresults .feedback.ok")).length >= 3, "the key is shown for each choice question");
await student.screenshot({ path: `${out}/x09-results.png`, fullPage: true });

// 9. A second exam with no code, ended early: the open attempt hands in by itself; reloading mid-exam comes back locked.
await teacher.goto(BASE + "#teacher");
await teacher.waitForSelector("#exampanel h2");
await teacher.click("#examadd > summary");
await teacher.fill("#examform input[name=name]", "Second Exam");
await teacher.selectOption("#examform select[name=form]", "mid15");
await teacher.fill("#examform input[name=opens]", local(Date.now() - 5 * 60000));
await teacher.fill("#examform input[name=closes]", local(Date.now() + 60 * 60000));
await teacher.fill("#examform input[name=code]", "");
await teacher.click("#examform button[type=submit]");
await teacher.waitForSelector(".toast:has-text('is set for')");
st = await exams();
const id2 = Object.entries(st.exams).find(([, e]) => e.name === "Second Exam")[0];
await student.goto(BASE + "#exam-" + id2);
await student.waitForSelector("#xstart");
assert(!(await student.$("#xstart input[name=code]")), "no code box when there is no code");
await student.check("#xstart input[name=ok]");
await student.click("#xstart button[type=submit]");
await student.waitForSelector(".xbar");
await student.click(`#card .opt[data-k="0"]`);
// Reload: it comes back locked.
await student.reload();
await student.waitForSelector("#xresume");
st = await exams();
const aid2 = Object.keys(st.attempts).find((k) => k.startsWith(id2));
assert(st.attempts[aid2].status === "locked", "reloading the page locks the exam");
await student.click("#xresume");
await student.waitForSelector(".xlocked");
await teacher.goto(BASE + "#exammon-" + id2);
await teacher.waitForSelector("tr.xrowlock");
await teacher.click("tr.xrowlock [data-act^='unlock:']");
await student.waitForSelector("#xcont"); await student.click("#xcont"); await student.waitForSelector(".xbar");
await teacher.click("[data-act=end]"); await teacher.click("[data-act=end]");
await teacher.waitForSelector(".toast:has-text('Ended')");
await student.waitForSelector("text=Time is up", { timeout: 10000 });
st = await exams();
assert(st.attempts[aid2].status === "submitted", "ending the exam hands in the open attempt");
await student.screenshot({ path: `${out}/x10-ended.png` });
// A closed exam cannot be started by someone new (the backend refuses).
await teacher.waitForSelector("#xtable");
assert(/Ended/.test(await teacher.textContent("#xhead")), "the monitor says Ended");

// 10. A private form file (tools/export-exam.mjs) uploads as an exam: AP Cybersecurity's second practice free response.
const { execFileSync } = await import("node:child_process");
const { copyFileSync } = await import("node:fs");
copyFileSync("decks/cyber-u2-mocks/pfr.js", `${out}/pfr-private.js`);
execFileSync("node", ["tools/export-exam.mjs", `${out}/pfr-private.js`, "pfr2"]);
await teacher.goto(BASE + "#teacher");
await teacher.waitForSelector("#coursepick");
await teacher.selectOption("#coursepick", { label: "AP Cyber" });
await teacher.waitForSelector("#exampanel h2");
await teacher.click("#examadd > summary");
await teacher.fill("#examform input[name=name]", "Uploaded Exam");
await teacher.selectOption("#examform select[name=form]", "upload");
await teacher.setInputFiles("#examform input[name=file]", `${out}/pfr2.json`);
await teacher.click("#examform button[type=submit]");
await teacher.waitForSelector(".toast:has-text('is set for')");
st = await exams();
const [id3, ex3] = Object.entries(st.exams).find(([, e]) => e.name === "Uploaded Exam");
assert(ex3.count === 13 && ex3.total === 13 && ex3.form === "upload:pfr2" && JSON.stringify(ex3.courses) === '["cyber"]', "the uploaded form makes a 13-point exam: " + JSON.stringify(ex3));
assert(Object.keys(st.items[id3].sets).length === 1 && st.items[id3].items.every((it) => it.earns === undefined && it.yes === undefined && it.example === undefined), "its student copy has the exhibits and no scoring notes");

await browser.close();
console.log(errors.length ? `\n${errors.length} problems:\n` + errors.join("\n") : "\nall checks pass");
process.exit(errors.length ? 1 : 0);
