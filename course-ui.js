// The Course tab (AP CSP, spring): a Khan Academy style course. Units of lessons; each lesson has a video slot, an
// article with "Try it" boxes that run AP pseudocode, and a practice set. Quizzes and a unit test on each unit page.
// Mastery per CED topic, with no points: 0 Not started, 1 Attempted, 2 Familiar, 3 Proficient, 4 Mastered.
// Progress lives in the student's progress document as profile.course: { m: { topic: level }, l: { lessonId: {...} }, s: [sessions] }.
// The course opens for a student when a teacher ticks their Create Task checklist on the Class tab (student record: unlocks.csp).
import { units, lessons, lessonById, topics, itemsByTopic } from "./course/csp/index.js";
import { run as runAP } from "./runner/apcsp.js";
import { makeEditor, esc } from "./editor.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const LEVELS = ["Not started", "Attempted", "Familiar", "Proficient", "Mastered"];
const LEVEL_CLASS = ["l0", "l1", "l2", "l3", "l4"];
export const PRACTICE_N = 7;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const daysTo = (iso) => Math.round((Date.parse(iso + "T12:00:00") - Date.parse(today() + "T12:00:00")) / 864e5);
const niceDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

export { units as courseUnits, lessons as courseLessons, topics as courseTopics };
const prog = (api) => { const p = api.course(); p.m ||= {}; p.l ||= {}; p.s ||= []; return p; };
const level = (p, t) => p.m?.[t] || 0;

// ------------------------------------------------------------------ text: the book's markdown, plus tables and ``` code
function inline(s) {
  return String(s).split(/(`[^`]*`)/g).map((p) => (p.startsWith("`") && p.endsWith("`") && p.length > 1
    ? `<code>${esc(p.slice(1, -1))}</code>`
    : esc(p).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, "$1<em>$2</em>"))).join("");
}
export function md(src) {
  const out = [];
  const text = String(src ?? "").replace(/\r\n/g, "\n");
  // fenced code first, so blank lines inside it stay
  const parts = text.split(/```\n?([\s\S]*?)```/g);
  parts.forEach((part, i) => {
    if (i % 2) { out.push(`<pre class="code ap"><code>${esc(part.replace(/\n$/, ""))}</code></pre>`); return; }
    for (const b of part.split(/\n{2,}/).map((x) => x.trim()).filter(Boolean)) {
      const lines = b.split("\n");
      if (/^###\s/.test(lines[0])) { out.push(`<h4>${inline(lines[0].replace(/^###\s+/, ""))}</h4>`); if (lines.length > 1) out.push(md(lines.slice(1).join("\n"))); continue; }
      if (/^##\s/.test(lines[0])) { out.push(`<h3>${inline(lines[0].replace(/^##\s+/, ""))}</h3>`); if (lines.length > 1) out.push(md(lines.slice(1).join("\n"))); continue; }
      if (lines.length >= 2 && lines.every((l) => /^\|.*\|$/.test(l.trim())) && /^\|[\s:|-]+\|$/.test(lines[1].trim())) {
        const cells = (l) => l.trim().slice(1, -1).split("|").map((c) => c.trim());
        out.push(`<div class="tablewrap"><table class="ctable"><thead><tr>${cells(lines[0]).map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${lines.slice(2).map((l) => `<tr>${cells(l).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        continue;
      }
      if (lines.every((l) => /^\s*-\s/.test(l))) { out.push(`<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*-\s+/, ""))}</li>`).join("")}</ul>`); continue; }
      if (lines.every((l) => /^\s*\d+\.\s/.test(l))) { out.push(`<ol>${lines.map((l) => `<li>${inline(l.replace(/^\s*\d+\.\s+/, ""))}</li>`).join("")}</ol>`); continue; }
      out.push(`<p>${lines.map(inline).join("<br>")}</p>`);
    }
  });
  return out.join("");
}

// ------------------------------------------------------------------ mastery
const bar = (counts, total, label) => `<div class="mbar" role="img" aria-label="${esc(label)}">${[4, 3, 2, 1].map((l) => counts[l] ? `<i class="${LEVEL_CLASS[l]}" style="width:${(100 * counts[l]) / total}%"></i>` : "").join("")}</div>`;
function countsOf(p, tps) { const c = [0, 0, 0, 0, 0]; tps.forEach((t) => c[level(p, t)]++); return c; }
export function masteryShare(p, tps) { return tps.length ? tps.reduce((s, t) => s + (p?.m?.[t] || 0), 0) / (4 * tps.length) : 0; }
const legend = () => `<div class="mlegend small">${[4, 3, 2, 1, 0].map((l) => `<span><i class="${LEVEL_CLASS[l]}"></i>${LEVELS[l]}</span>`).join("")}</div>`;
// A unit is on track when every topic is Familiar or better.
export const onTrack = (p, u) => u.topics.every((t) => (p?.m?.[t] || 0) >= 2);
const chipFor = (l) => `<span class="lvl ${LEVEL_CLASS[l]}">${LEVELS[l]}</span>`;

// Practice can only raise a topic: 7 of 7 makes it Proficient, 5 or 6 Familiar, anything less Attempted.
// A quiz raises a topic one level (up to Proficient) when every one of its questions on that topic is right, and
// lowers it one level (not below Attempted) when one is wrong. A unit test does the same, up to Mastered.
function applySession(p, kind, results) {
  const changes = [];
  const byTopic = {};
  results.forEach((r) => { (byTopic[r.topic] ||= []).push(r.right); });
  for (const [t, rs] of Object.entries(byTopic)) {
    const old = level(p, t);
    let next = old;
    if (kind === "practice") {
      const right = rs.filter(Boolean).length, share = right / rs.length;
      next = Math.max(old, share === 1 ? 3 : share >= 5 / 7 ? 2 : 1);
    } else {
      const cap = kind === "test" ? 4 : 3;
      if (rs.every(Boolean)) next = old >= cap ? old : Math.max(2, Math.min(cap, old + 1));
      else next = Math.max(1, old - 1);
      if (old === 0 && !rs.every(Boolean)) next = 1;
    }
    p.m[t] = next;
    if (next !== old) changes.push({ t, old, next });
  }
  return changes;
}

// ------------------------------------------------------------------ the lock
function lockedHTML() {
  return `<section class="panel lockpanel"><span class="eyebrow">AP CSP · Course</span><h1>Opens when your Create Task is done</h1>
    <p>This course is for after the Create Task. It opens as soon as you finish the Create Task checklist and your teacher marks it done on the class list.</p>
    <p class="muted small">Until then, everything you need is in your crawler and your Create Task plan.</p></section>`;
}

// ------------------------------------------------------------------ course home
export function renderCourseHome(view, api) {
  view.className = "";
  if (!api.unlocked()) { view.innerHTML = lockedHTML(); return; }
  const p = prog(api);
  const all = Object.keys(topics);
  const next = units.flatMap((u) => u.lessons).find((l) => !p.l[l.id]?.done);
  view.innerHTML = `
  <section class="hero"><span class="eyebrow">AP Computer Science Principles</span><h1>Course</h1>
    <p class="muted">Six units, in the order class teaches them. Each lesson has a video, an article you can run code in, and practice. Your mastery of each AP topic shows here.</p></section>
  <section class="panel"><div class="row spread"><h2>Course mastery</h2><span class="small muted">${all.filter((t) => level(p, t) >= 2).length} of ${all.length} topics Familiar or better</span></div>
    ${bar(countsOf(p, all), all.length, "course mastery")}${legend()}
    ${next ? `<a class="btn primary big" href="#course-${next.id}">Up next: ${esc(next.topic)} ${esc(next.title)}</a>` : ""}</section>
  ${units.map((u) => unitCard(u, p)).join("")}`;
}
function unitCard(u, p) {
  const c = countsOf(p, u.topics), d = daysTo(u.masteredBy), ok = onTrack(p, u), late = d < 0 && !ok;
  return `<a class="panel unitcard ${late ? "late" : ""}" href="#course-u${u.n}">
    <div class="row spread"><span class="eyebrow">Unit ${u.n} · ${esc(u.bigIdea)} · ${esc(u.weight)}</span>${u.lessons.length ? "" : `<span class="chip">Lessons coming</span>`}</div>
    <h2>${esc(u.title)}</h2>
    ${bar(c, u.topics.length, `unit ${u.n} mastery`)}
    <div class="row spread small"><span>${u.topics.length} topics · ${u.lessons.length} lessons</span>
      <span class="${late ? "bad-t" : ok ? "good-t" : "muted"}">${ok ? "On track" : late ? `Behind: was due ${niceDate(u.masteredBy)}` : `Familiar on every topic by ${niceDate(u.masteredBy)}${d >= 0 ? ` (${d === 0 ? "today" : d === 1 ? "tomorrow" : `${d} days`})` : ""}`}</span></div></a>`;
}

// ------------------------------------------------------------------ unit page
export function renderUnit(view, n, api) {
  view.className = "";
  if (!api.unlocked()) { view.innerHTML = lockedHTML(); return; }
  const u = units.find((x) => x.n === n);
  if (!u) { view.innerHTML = `<section class="panel"><h1>No such unit</h1><p><a href="#course">Back to the course</a></p></section>`; return; }
  const p = prog(api);
  const steps = [];
  u.lessons.forEach((l) => {
    steps.push({ kind: "lesson", l });
    u.quizzes.forEach((q, k) => { if (q.after === l.id) steps.push({ kind: "quiz", q, k }); });
  });
  view.innerHTML = `
    <nav class="crumbs small"><a href="#course">Course</a> / <span>Unit ${u.n}</span></nav>
    <section class="hero"><span class="eyebrow">Unit ${u.n} · ${esc(u.bigIdea)} · ${esc(u.weight)}</span><h1>${esc(u.title)}</h1>
      <p class="muted">Familiar on every topic by <b>${niceDate(u.masteredBy)}</b>. In class: ${esc(u.test.name)} on ${niceDate(u.test.date)}.</p></section>
    <section class="panel"><h2>Unit mastery</h2>${bar(countsOf(p, u.topics), u.topics.length, "unit mastery")}${legend()}
      <div class="topicgrid">${u.topics.map((t) => `<div class="topic"><span class="mono small">${esc(t)}</span><span>${esc(topics[t])}</span>${chipFor(level(p, t))}</div>`).join("")}</div></section>
    ${u.lessons.length ? `<section class="panel"><h2>Lessons</h2><ol class="steps">${steps.map((s) => s.kind === "lesson"
      ? `<li><a href="#course-${s.l.id}"><span class="mono small">${esc(s.l.topic)}</span><span>${esc(s.l.title)}<span class="small muted"> · about ${s.l.minutes} min</span></span>${p.l[s.l.id]?.done ? `<span class="chip good">✓ ${p.l[s.l.id].best} / ${PRACTICE_N}</span>` : p.l[s.l.id] ? `<span class="chip">started</span>` : ""}</a></li>`
      : `<li class="quizstep"><a href="#course-quiz-${u.n}-${s.k + 1}"><span class="eyebrow">Quiz ${s.k + 1}</span><span>Topics ${s.q.topics.join(", ")} · ${s.q.topics.length * 2} questions</span>${p.l[`q${u.n}-${s.k + 1}`] ? `<span class="chip good">✓ ${p.l[`q${u.n}-${s.k + 1}`].best} / ${s.q.topics.length * 2}</span>` : ""}</a></li>`).join("")}
      <li class="quizstep"><a href="#course-test-${u.n}"><span class="eyebrow">Unit test</span><span>Every topic · ${u.topics.length * 2} questions · can raise a topic to Mastered</span>${p.l[`t${u.n}`] ? `<span class="chip good">✓ ${p.l[`t${u.n}`].best} / ${u.topics.length * 2}</span>` : ""}</a></li></ol>
      <p class="small muted">The quizzes and the unit test here are practice, and they move your mastery. The graded quizzes and tests are in AP Classroom.</p></section>`
    : `<section class="panel"><h2>Lessons coming</h2><p class="muted">This unit's lessons open before class reaches it.</p></section>`}`;
}

// ------------------------------------------------------------------ lesson page
export function renderLesson(view, id, api) {
  view.className = "book";
  if (!api.unlocked()) { view.innerHTML = lockedHTML(); return; }
  const l = lessonById[id];
  if (!l) { view.innerHTML = `<section class="panel"><h1>No such lesson</h1><p><a href="#course">Back to the course</a></p></section>`; return; }
  const p = prog(api);
  const u = units.find((x) => x.n === l.unit);
  const rec = (p.l[l.id] ||= {});
  rec.t = Date.now(); api.saveSoon();
  const i = u.lessons.findIndex((x) => x.id === l.id), prev = u.lessons[i - 1], next = u.lessons[i + 1];
  view.innerHTML = `
    <nav class="crumbs small"><a href="#course">Course</a> / <a href="#course-u${u.n}">Unit ${u.n}</a></nav>
    <header class="sec-head"><span class="eyebrow">Topic ${esc(l.topic)} · ${esc(topics[l.topic])} · about ${l.minutes} minutes</span><h1>${esc(l.title)}</h1>
      <div class="row">${chipFor(level(p, l.topic))}<span class="small muted">your mastery of ${esc(l.topic)}</span></div></header>
    ${videoHTML(l)}
    ${l.goals?.length ? `<aside class="goals"><b>After this lesson you can</b><ul>${l.goals.map((g) => `<li>${inline(g)}</li>`).join("")}</ul></aside>` : ""}
    <div class="blocks"></div>
    <section class="panel practice" id="practice"><div class="row spread"><h2>Practice</h2><span class="small muted">${PRACTICE_N} questions, a new mix each time</span></div>
      <p class="small muted">7 of 7 right makes this topic Proficient; 5 or 6 makes it Familiar. Practice never lowers your mastery.</p>
      <div class="sess"><button class="btn primary big" data-act="start">Start practice</button>${rec.best !== undefined ? `<span class="small muted">Your best: ${rec.best} of ${PRACTICE_N}</span>` : ""}</div></section>
    <nav class="sec-nav">${prev ? `<a class="btn" href="#course-${prev.id}">← ${esc(prev.title)}</a>` : `<a class="btn" href="#course-u${u.n}">Unit ${u.n}</a>`}${next ? `<a class="btn primary" href="#course-${next.id}">${esc(next.title)} →</a>` : `<a class="btn primary" href="#course-u${u.n}">Back to unit ${u.n}</a>`}</nav>`;
  const host = $(".blocks", view);
  for (const b of l.blocks) {
    const el = document.createElement("div");
    el.className = "blk blk-" + b.type;
    host.append(el);
    if (b.type === "text") el.innerHTML = md(b.md);
    else if (b.type === "note") el.innerHTML = `<div class="note ${b.kind === "trap" ? "trap" : ""}"><span class="eyebrow">${b.kind === "trap" ? "Trap" : "Note"}</span>${md(b.md)}</div>`;
    else if (b.type === "ap") el.innerHTML = `<div class="note ap"><span class="eyebrow">On the AP exam</span>${md(b.md)}</div>`;
    else if (b.type === "summary") el.innerHTML = `<div class="summary"><h3>Summary</h3><ul>${b.items.map((x) => `<li>${inline(x)}</li>`).join("")}</ul></div>`;
    else if (b.type === "pseudo") tryIt(el, b);
  }
  const sess = $(".sess", view.querySelector("#practice"));
  sess.addEventListener("click", (e) => {
    if (e.target.closest("[data-act=start]")) {
      const items = shuffle(l.practice).slice(0, PRACTICE_N).map((it) => ({ ...it, topic: l.topic }));
      runSession(sess, items, "practice", api, (right) => { rec.best = Math.max(rec.best || 0, right); if (right >= 5) rec.done = Date.now(); });
    }
  });
}
function videoHTML(l) {
  if (l.video) return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(l.video)}" title="Video: ${esc(l.title)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
  return `<div class="video soon" role="note"><span class="play" aria-hidden="true">▶</span><div><b>Video coming</b><p class="small muted">The article below covers everything the video will. Read it, run the code, then practice.</p></div></div>`;
}

// ------------------------------------------------------------------ Try it: run AP pseudocode
const toArrows = (s) => s.replace(/<-/g, "←").replace(/!=/g, "≠").replace(/>=/g, "≥").replace(/<=/g, "≤");
function tryIt(el, b) {
  el.innerHTML = `<div class="runner tryit"><div class="row spread"><span class="eyebrow">Try it · AP pseudocode</span><span class="small muted">Type &lt;- for ←, != for ≠, &gt;= and &lt;= for ≥ and ≤</span></div>
    <div class="ed-host"></div>
    <div class="row run-bar"><button class="btn primary" data-act="run">Run</button><button class="btn ghost" data-act="reset">Reset</button></div>
    ${b.note ? `<p class="small muted">${inline(b.note)}</p>` : ""}<div class="run-out" aria-live="polite"></div></div>`;
  const ed = makeEditor($(".ed-host", el), { code: b.code, label: "AP pseudocode" });
  const out = $(".run-out", el);
  el.addEventListener("click", (e) => {
    const a = e.target.closest("[data-act]")?.dataset.act;
    if (a === "reset") { ed.value = b.code; out.innerHTML = ""; return; }
    if (a !== "run") return;
    const src = toArrows(ed.value);
    if (src !== ed.value) ed.value = src;
    const r = runAP(src, { input: b.input, grid: b.grid });
    out.innerHTML = (r.ok ? `<div class="term"><div class="term-h">Displayed</div><pre class="out">${esc(r.out) || '<span class="muted">(nothing displayed)</span>'}</pre></div>`
      : `<div class="term bad"><div class="term-h">${r.out ? "Displayed, then an error" : "Error"}</div>${r.out ? `<pre class="out">${esc(r.out)}</pre>` : ""}<div class="diag err">${r.error.line ? `Line ${r.error.line}: ` : ""}${esc(r.error.message)}</div></div>`)
      + (r.vars.length ? `<details class="vars"><summary class="small">Variables at the end</summary><table class="st-vt"><tbody>${r.vars.map((v) => `<tr><td class="mono">${esc(v.name)}</td><td class="mono">${esc(v.value)}</td></tr>`).join("")}</tbody></table></details>` : "");
    ed.mark(r.ok ? 0 : r.error.line || 0, "bad");
  });
}

// ------------------------------------------------------------------ a set of questions, one at a time
const normOut = (s) => toArrows(String(s)).replace(/\s+/g, " ").trim().replace(/^"(.*)"$/, "$1");
function runSession(host, items, kind, api, onDone) {
  const p = prog(api);
  const results = [];
  let k = 0;
  const show = () => {
    const it = items[k];
    const order = it.type === "mcq" ? shuffle(it.choices.map((_, j) => j)) : [];
    host.innerHTML = `<div class="sessq"><div class="row spread"><span class="eyebrow">Question ${k + 1} of ${items.length}</span><div class="dots">${items.map((_, j) => `<span class="${j < results.length ? (results[j].right ? "ok" : "no") : j === k ? "cur" : ""}"></span>`).join("")}</div></div>
      <div class="q">${md(it.q)}</div>${it.code ? `<pre class="code ap"><code>${esc(it.code)}</code></pre>` : ""}
      ${it.type === "mcq" ? `<div class="opts">${order.map((j, pos) => `<button class="opt ${it.mono ? "mono" : ""}" data-k="${j}"><span class="letter">${"ABCD"[pos]}</span><span class="txt">${esc(it.choices[j])}</span></button>`).join("")}</div>`
        : `<label class="small muted" for="ans">Type exactly what is displayed</label><div class="row"><input id="ans" class="mono" autocomplete="off" spellcheck="false"><button class="btn primary" data-act="check">Check</button></div>`}
      <div class="fb" aria-live="polite"></div></div>`;
    const finish = (right, picked) => {
      results.push({ id: it.id, topic: it.topic, right });
      $$(".opt", host).forEach((b) => { b.disabled = true; if (+b.dataset.k === 0) b.classList.add("right"); if (picked !== undefined && +b.dataset.k === picked && !right) b.classList.add("wrong"); });
      const why = it.type === "mcq" ? (right ? it.why[0] : `${it.why[picked]}<br><b>Right answer:</b> ${esc(it.choices[0])}. ${it.why[0]}`) : `${right ? "" : `<b>It displays:</b> <code>${esc(it.answer)}</code>. `}${it.why}`;
      $(".fb", host).innerHTML = `<div class="feedback ${right ? "ok" : "no"}"><span class="verdict">${right ? "Right." : "Not this time."}</span><p>${why}</p></div>
        <button class="btn primary" data-act="next">${k + 1 < items.length ? "Next question" : "See how you did"}</button>`;
      $("[data-act=next]", host).focus();
    };
    host.onclick = (e) => {
      const opt = e.target.closest(".opt");
      if (opt && !opt.disabled) { const j = +opt.dataset.k; finish(j === 0, j); return; }
      const a = e.target.closest("[data-act]")?.dataset.act;
      if (a === "check") { const v = $("#ans", host).value; if (!v.trim()) return; $("#ans", host).disabled = true; e.target.disabled = true; finish(normOut(v) === normOut(it.answer)); }
      if (a === "next") { k++; if (k < items.length) show(); else done(); }
    };
    $("#ans", host)?.addEventListener("keydown", (e) => { if (e.key === "Enter") $("[data-act=check]", host)?.click(); });
    ($("#ans", host) || $(".opt", host))?.focus({ preventScroll: true });
  };
  const done = () => {
    const right = results.filter((r) => r.right).length;
    const changes = applySession(p, kind, results);
    p.s.push({ k: kind, t: Date.now(), right, n: results.length, miss: results.filter((r) => !r.right).map((r) => r.id) });
    if (p.s.length > 300) p.s.splice(0, p.s.length - 300);
    onDone?.(right);
    api.saveSoon();
    host.innerHTML = `<div class="sessdone"><h3>${right} of ${results.length} right</h3>
      ${changes.length ? `<ul class="changes">${changes.map((c) => `<li>${esc(c.t)} ${esc(topics[c.t])}: ${chipFor(c.old)} → ${chipFor(c.next)}</li>`).join("")}</ul>` : `<p class="small muted">Your mastery did not change.</p>`}
      ${results.some((r) => !r.right) ? `<p class="small">Missed: ${results.filter((r) => !r.right).map((r) => { const l = lessonById[itemsLesson(r.id)]; return l ? `<a href="#course-${l.id}">${esc(l.title)}</a>` : ""; }).filter((x, i, a) => x && a.indexOf(x) === i).join(" · ")}</p>` : ""}
      <button class="btn" data-act="again">Another set</button></div>`;
    host.onclick = (e) => { if (e.target.closest("[data-act=again]")) { host.onclick = null; host.dispatchEvent(new CustomEvent("again", { bubbles: false })); } };
  };
  host.addEventListener("again", () => runSession(host, reshuffle(items), kind, api, onDone), { once: true });
  show();
}
const itemLessonMap = Object.fromEntries(lessons.flatMap((l) => l.practice.map((it) => [it.id, l.id])));
const itemsLesson = (id) => itemLessonMap[id];
// Another set draws fresh questions on the same topics.
function reshuffle(items) {
  const tps = items.map((x) => x.topic);
  const lessonsOf = [...new Set(items.map((x) => itemsLesson(x.id)))];
  if (lessonsOf.length === 1) return shuffle(lessonById[lessonsOf[0]].practice).slice(0, items.length).map((it) => ({ ...it, topic: lessonById[lessonsOf[0]].topic }));
  return drawByTopic([...new Set(tps)], 2);
}
function drawByTopic(tps, per) { return shuffle(tps.flatMap((t) => shuffle(itemsByTopic[t] || []).slice(0, per))); }

// ------------------------------------------------------------------ unit quizzes and the unit test
export function renderUnitQuiz(view, n, k, api) {
  view.className = "";
  if (!api.unlocked()) { view.innerHTML = lockedHTML(); return; }
  const u = units.find((x) => x.n === n);
  const test = k === "test";
  const q = test ? { topics: u?.topics } : u?.quizzes[k - 1];
  if (!u || !q || !u.lessons.length) { view.innerHTML = `<section class="panel"><h1>Not open yet</h1><p><a href="#course">Back to the course</a></p></section>`; return; }
  const key = test ? `t${n}` : `q${n}-${k}`;
  const p = prog(api);
  const rec = (p.l[key] ||= {});
  const N = q.topics.length * 2;
  view.innerHTML = `<nav class="crumbs small"><a href="#course">Course</a> / <a href="#course-u${n}">Unit ${n}</a></nav>
    <section class="hero"><span class="eyebrow">Unit ${n} · practice</span><h1>${test ? "Unit test" : `Quiz ${k}`}</h1>
      <p class="muted">${N} questions, two on each topic: ${q.topics.map((t) => `${esc(t)} ${esc(topics[t])}`).join(", ")}. All right on a topic moves it up a level${test ? ", up to Mastered" : ", up to Proficient"}; a miss moves it down one.</p></section>
    <section class="panel"><div class="sess"><button class="btn primary big" data-act="start">Start</button>${rec.best !== undefined ? `<span class="small muted">Your best: ${rec.best} of ${N}</span>` : ""}</div></section>`;
  const sess = $(".sess", view);
  sess.addEventListener("click", (e) => {
    if (e.target.closest("[data-act=start]")) runSession(sess, drawByTopic(q.topics, 2), test ? "test" : "quiz", api, (right) => { rec.best = Math.max(rec.best || 0, right); rec.t = Date.now(); });
  });
}

// ------------------------------------------------------------------ the Class tab panel
// rows: [{ id, name, login, unlocks, user (progress) }]. setUnlock(row, on) saves the student record.
export function coursePanelHTML(rows) {
  const u1 = units.filter((u) => u.lessons.length);
  return `<section class="panel" id="coursepanel"><h2>Course</h2>
    <p class="small muted">Tick a student when they finish the Create Task checklist: their Course tab opens right away. Unit bars show mastery of each unit's topics; "on track" means every topic is Familiar or better.</p>
    <div class="tablewrap"><table><thead><tr><th>Student</th><th>Checklist done</th>${u1.map((u) => `<th>Unit ${u.n}<br><span class="small muted">by ${niceDate(u.masteredBy)}</span></th>`).join("")}<th class="num">Lessons done</th><th>Last practice</th></tr></thead><tbody>
    ${rows.map((r) => { const p = r.user?.course || {}; const last = (p.s || []).at(-1);
      return `<tr><td>${esc(r.name || r.login || r.email)}</td>
        <td><label class="small"><input type="checkbox" data-unlock="${esc(r.id)}" ${r.unlocks?.csp ? "checked" : ""}> ${r.unlocks?.csp ? esc(niceDate(r.unlocks.csp)) : ""}</label></td>
        ${u1.map((u) => { const late = daysTo(u.masteredBy) < 0 && !onTrack(p, u); return `<td>${bar(countsOf(p, u.topics), u.topics.length, `unit ${u.n}`)}<span class="small ${onTrack(p, u) ? "good-t" : late ? "bad-t" : "muted"}">${onTrack(p, u) ? "on track" : late ? "behind" : `${Math.round(100 * masteryShare(p, u.topics))}%`}</span></td>`; }).join("")}
        <td class="num">${lessons.filter((l) => p.l?.[l.id]?.done).length} / ${lessons.length}</td>
        <td class="small">${last ? `${new Date(last.t).toLocaleDateString("en-US", { month: "short", day: "numeric" })}, ${last.right} / ${last.n}` : "–"}</td></tr>`; }).join("")}
    </tbody></table></div>
    ${u1.map((u) => `<details><summary><b>Unit ${u.n} by topic</b></summary><div class="tablewrap"><table class="mgrid"><thead><tr><th>Student</th>${u.topics.map((t) => `<th title="${esc(topics[t])}">${esc(t)}</th>`).join("")}</tr></thead><tbody>
      ${rows.map((r) => `<tr><td>${esc(r.name || r.login || r.email)}</td>${u.topics.map((t) => { const l = r.user?.course?.m?.[t] || 0; return `<td><span class="lvl ${LEVEL_CLASS[l]}" title="${LEVELS[l]}">${LEVELS[l].slice(0, 1)}</span></td>`; }).join("")}</tr>`).join("")}
    </tbody></table></div></details>`).join("")}
    ${legend()}</section>`;
}
export function wireCoursePanel(root, rows, setUnlock) {
  $$("[data-unlock]", root).forEach((box) => box.addEventListener("change", async () => {
    const r = rows.find((x) => x.id === box.dataset.unlock);
    box.disabled = true;
    try { await setUnlock(r, box.checked); } finally { box.disabled = false; }
  }));
}
