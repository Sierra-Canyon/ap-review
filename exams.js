// Official exams: a form taken once, timed, in a browser lockdown like exam.net's Medium mode.
//
// A teacher makes an exam on the Class tab from one of the deck's forms, or from a private form file
// (tools/export-exam.mjs makes the file, so an exam's questions never have to be in this public repo). It opens and
// closes at set times, and only while its Open switch is on; an access code can be required to start. The questions
// students see (examItems) carry no keys; the keys (examKeys) stay with the teacher until results are released.
//
// The lockdown, in Chrome on a Mac or a Windows laptop:
//   * the exam runs in full screen; leaving full screen, switching tabs, switching to another app or window, or closing
//     or reloading the page locks the exam at once, with the time and what happened logged;
//   * a locked exam stays locked until the teacher presses Unlock on the monitor (the student types what happened);
//   * copy, cut, paste, drag and drop, the right-click menu, printing, saving, find, view source, and the developer
//     tools shortcuts are blocked; Chrome's keyboard lock holds Esc and the browser's own shortcuts while in full screen;
//   * a second screen is noted on the attempt and shown to the teacher.
// A web page cannot stop a second device, a phone, or a student who closes the browser: those show up as a lock, a
// gap in the saved answers, or nothing at all. That is the same limit exam.net's Medium mode has.
//
// Data (backend.js, firestore.rules):
//   exams/{id}         { courses, deck, name, form, opensAt, closesAt, minutes, open, released, needCode, count, total, by, ts }
//   examItems/{id}     { items, sets }   the questions with no keys, each choice item with its fixed letter order
//   examKeys/{id}      { items, sets }   the full questions with keys, rubrics, and model answers
//   examSecrets/{id}   { code }          the access code
//   examAttempts/{exam}__{uid}  { exam, sid, name, courses, started, status, answers, exits, lockReason, screens, unlocks,
//                                 extra, saved, submittedAt }   status: in, locked, or submitted
//   examScores/{exam}__{uid}    { exam, sid, courses, mc, marks, score, total, by, ts }   written by the teacher

const GRACE = 120000;
// What a student's copy of a question keeps: only what the page shows while taking it.
const SHOWN = ["id", "skill", "type", "topic", "calc", "set", "stem", "classes", "methods", "code", "log", "question", "choices", "mono",
  "part", "sub", "lead", "prompt", "title", "given", "sample", "source", "listI", "listII", "labels", "call", "kind"];
const WRITTEN = new Set(["wr", "fr", "code", "frq", "essay"]);

export function examModule(ctx) {
  const { backend, view, $, $$, esc, toast, isChoice } = ctx;
  let all = [];        // every exam (exams/ is readable by everyone signed in)
  let live = null;     // the exam a student is taking: { exam, items, sets, attempt, ... }
  let mon = null;      // the monitor a teacher has open
  const stops = [];    // watchers and timers to stop when the page changes

  const now = () => Date.now();
  const when = (ms) => new Date(ms).toLocaleString("en-US", { weekday: "short", month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" });
  const clock = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
  const localInput = (ms) => { const d = new Date(ms); const p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
  const stopAll = () => { while (stops.length) { try { stops.pop()(); } catch (e) { /* already stopped */ } } };
  const itemMax = (deck, it) => isChoice(it) ? (it.points ?? deck.mock?.partA?.points ?? 1)
    : it.type === "wr" ? 4 : it.type === "fr" ? (it.scale ?? deck.mock?.partB?.scale ?? 1) : ctx.rowsMax(it);
  const state = (e, t = now()) => !e.open ? "closed" : t < e.opensAt ? "scheduled" : t >= e.closesAt ? "ended" : "open";
  const stateLabel = { closed: "Closed", scheduled: "Scheduled", open: "Open now", ended: "Ended" };
  const stateChip = { closed: "", scheduled: "warn", open: "good", ended: "" };
  const deadlineOf = (e, a) => Math.min(a.started + (e.minutes + (a.extra || 0)) * 60000, e.closesAt);
  const isOver = (e, a, t = now()) => a.status !== "submitted" && t > deadlineOf(e, a) + GRACE;
  const handedIn = (e, a) => a && (a.status === "submitted" || isOver(e, a));
  const answered = (it, ans) => ans && (isChoice(it) ? ans.choice !== undefined && ans.choice !== null : !!(ans.text || "").trim());

  async function load() { all = await backend.listExams().catch(() => []); return all; }
  const mineFor = (course) => all.filter((e) => (e.courses || []).includes(course.id));

  // ---------------------------------------------------------------------------------------- building an exam (teacher)
  function partsFrom(deck, formId, items, sets) {
    const orders = ctx.keyOrders(formId, items);
    const used = [...new Set(items.map((it) => it.set).filter(Boolean))];
    const pick = (o) => Object.fromEntries(used.filter((k) => o?.[k]).map((k) => [k, o[k]]));
    const shown = items.map((it) => {
      const x = Object.fromEntries(SHOWN.filter((k) => it[k] !== undefined).map((k) => [k, it[k]]));
      if (isChoice(it)) x.order = orders[it.id]?.order || it.choices.map((_, k) => k);
      x.max = itemMax(deck, it);
      return x;
    });
    const full = items.map((it) => ({ ...it, max: itemMax(deck, it) }));
    const total = full.reduce((t, it) => t + it.max, 0);
    return { items: { items: shown, sets: pick(sets) }, key: { items: full, sets: pick(sets) }, total, count: items.length };
  }

  function renderExamPanel() {
    const box = $("#exampanel"); if (!box) return;
    const deck = ctx.deck(), course = ctx.course();
    const mine = ctx.teacherCourses().filter((c) => c.decks[0] === deck);
    const list = all.filter((e) => e.deck === deck.id && (e.courses || []).some((id) => mine.some((c) => c.id === id))).sort((a, b) => b.opensAt - a.opensAt);
    const forms = (deck.forms || []).filter((f) => f.items?.length);
    const groups = [...new Set(forms.map((f) => f.group || "Forms"))];
    const t = new Date(); t.setMinutes(0, 0, 0); t.setHours(t.getHours() + 1);
    const code = Math.random().toString(36).slice(2, 8);
    box.innerHTML = `<h2>Official exams</h2>
      <p class="small muted">An official exam is taken once, timed, in full screen. Leaving full screen, switching tabs or apps, or reloading locks it until you unlock it from the monitor. Students see no score or key until you release results.</p>
      ${list.length ? `<div class="tablewrap"><table><tbody>${list.map((e) => { const s = state(e); return `<tr><td><b>${esc(e.name)}</b> <span class="chip ${stateChip[s]}">${stateLabel[s]}</span>${e.released ? ` <span class="chip good">Results released</span>` : ""}<br>
        <span class="small muted">${esc(when(e.opensAt))} to ${esc(when(e.closesAt))} · ${e.minutes} minutes · ${e.count} questions, ${e.total} points${e.needCode ? " · access code" : ""}${mine.length > 1 ? " · " + e.courses.map((id) => ctx.courseById(id)?.period || id).join(", ") : ""}</span></td>
        <td class="num"><a class="btn primary small" href="#exammon-${esc(e.id)}">Monitor</a> <button class="btn ghost small" data-xdel="${esc(e.id)}">Delete</button></td></tr>`; }).join("")}</tbody></table></div>` : `<p class="small muted">None yet.</p>`}
      <details id="examadd"><summary><b>Make an official exam</b></summary>
      <form id="examform" class="stack">
        <label class="stack"><span class="small muted">Name students see</span><input name="name" required maxlength="100" placeholder="Semester 1 Midterm" class="wide-in"></label>
        <label class="stack"><span class="small muted">Questions</span><select name="form" class="wide-in">
          ${groups.map((g) => `<optgroup label="${esc(g)}">${forms.filter((f) => (f.group || "Forms") === g).map((f) => `<option value="${esc(f.id)}">${esc(f.name)} (${f.items.length} questions)</option>`).join("")}</optgroup>`).join("")}
          <option value="upload">From a private form file (.json)...</option></select></label>
        <label class="stack" id="xupload" hidden><span class="small muted">Form file made by <code>node tools/export-exam.mjs</code></span><input type="file" name="file" accept=".json,application/json"></label>
        <p class="small muted">A form on the site is public: students can practice it before the exam. For questions no one has seen, write the form in the private folder and upload its file.</p>
        <div class="row">
          <label class="stack"><span class="small muted">Opens</span><input type="datetime-local" name="opens" required value="${localInput(t.getTime())}"></label>
          <label class="stack"><span class="small muted">Closes</span><input type="datetime-local" name="closes" required value="${localInput(t.getTime() + 90 * 60000)}"></label>
          <label class="stack"><span class="small muted">Time limit (minutes)</span><input type="number" name="minutes" min="1" max="600" required value="75" style="max-width:8em"></label>
        </div>
        <div class="row">
          <label class="stack"><span class="small muted">Access code (blank for none)</span><input name="code" maxlength="20" value="${code}" class="mono" style="max-width:10em"></label>
          <label class="small"><input type="checkbox" name="open" checked> Open on schedule (uncheck to keep it closed until you open it from the monitor)</label>
        </div>
        ${mine.length > 1 ? `<div class="row small"><span class="muted">Sections:</span>${mine.map((c) => `<label><input type="checkbox" name="course" value="${c.id}" ${c === course ? "checked" : ""}> ${esc(c.period || c.short)}</label>`).join("")}</div>` : ""}
        <div class="row"><button class="btn primary" type="submit">Make the exam</button><span class="small" id="xmsg"></span></div>
      </form></details>`;
    const form = $("#examform", box);
    form.form.addEventListener("change", () => { $("#xupload", box).hidden = form.form.value !== "upload"; });
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const fd = new FormData(form), msg = $("#xmsg", box);
      const opensAt = new Date(String(fd.get("opens"))).getTime(), closesAt = new Date(String(fd.get("closes"))).getTime();
      const minutes = Math.round(+fd.get("minutes"));
      if (!(closesAt > opensAt)) { msg.textContent = "Closes must be after Opens."; return; }
      if (!(minutes > 0 && minutes <= 600)) { msg.textContent = "The time limit is 1 to 600 minutes."; return; }
      const chosen = mine.length > 1 ? fd.getAll("course") : [course.id];
      if (!chosen.length) { msg.textContent = "Check at least one section."; return; }
      let items, sets = deck.sets || {}, formId = String(fd.get("form"));
      if (formId === "upload") {
        const file = fd.get("file");
        if (!file || !file.size) { msg.textContent = "Choose the form file."; return; }
        try { const j = JSON.parse(await file.text()); items = j.items; sets = { ...sets, ...(j.sets || {}) }; formId = "upload:" + (j.id || file.name); }
        catch (e) { msg.textContent = "That file is not a form file: " + e.message; return; }
        if (!Array.isArray(items) || !items.length || items.some((it) => !it.id || !it.type)) { msg.textContent = "The file has no questions in it."; return; }
      } else items = deck.forms.find((f) => f.id === formId).items;
      const bad = items.find((it) => !isChoice(it) && !WRITTEN.has(it.type));
      if (bad) { msg.textContent = `Question ${bad.id} is a ${bad.type} item, which an exam cannot use yet.`; return; }
      const parts = partsFrom(deck, formId, items, sets);
      const id = "x" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const code = String(fd.get("code") || "").trim();
      const doc = { courses: chosen, deck: deck.id, name: String(fd.get("name")).trim().slice(0, 100), form: formId.slice(0, 200), opensAt, closesAt, minutes,
        open: !!fd.get("open"), released: false, needCode: !!code, count: parts.count, total: parts.total, by: ctx.displayName() || "", ts: now() };
      msg.textContent = "Saving...";
      try { await backend.saveExam(id, doc); await backend.saveExamParts(id, { items: parts.items, key: parts.key, secret: { code } }); }
      catch (err) { msg.textContent = "Not saved: " + (err.code || err.message) + ". Check that the rules in firestore.rules are published."; return; }
      all = [...all.filter((e) => e.id !== id), { id, ...doc }];
      toast(`${doc.name} is set for ${when(opensAt)}.`);
      renderExamPanel();
    });
    $$("[data-xdel]", box).forEach((b) => b.addEventListener("click", async () => {
      if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Delete it and its questions?"; return; }
      try { await backend.deleteExam(b.dataset.xdel); } catch (err) { toast("Not deleted: " + (err.code || err.message)); return; }
      all = all.filter((e) => e.id !== b.dataset.xdel); toast("Deleted. Students' attempts stay in the database."); renderExamPanel();
    }));
  }

  // ---------------------------------------------------------------------------------------- the home page (students)
  function homeHTML() {
    const me = ctx.me(); if (!me) return "";
    const list = mineFor(ctx.course()).filter((e) => (e.open || e.released) && (e.closesAt > now() - 21 * 86400000) && e.opensAt < now() + 14 * 86400000).sort((a, b) => a.opensAt - b.opensAt);
    if (!list.length) return "";
    return `<section class="panel exams-home"><span class="eyebrow">Official exams</span>${list.map((e) => { const s = state(e); return `<div class="row spread"><div><b>${esc(e.name)}</b> <span class="chip ${stateChip[s]}">${s === "open" ? "Open now" : s === "scheduled" ? "Opens " + esc(when(e.opensAt)) : e.released ? "Results released" : "Closed"}</span><br>
      <span class="small muted">${e.minutes} minutes · ${e.count} questions · ${esc(when(e.opensAt))} to ${esc(when(e.closesAt))}</span></div>
      <a class="btn ${s === "open" ? "primary" : ""}" href="#exam-${esc(e.id)}">${s === "open" ? "Go to the exam" : e.released ? "See results" : "Details"}</a></div>`; }).join("")}</section>`;
  }

  // ---------------------------------------------------------------------------------------- taking an exam (students)
  async function renderExam(id) {
    stopAll();
    view.className = "";
    if (!all.some((e) => e.id === id)) await load();
    const exam = all.find((e) => e.id === id);
    const me = ctx.me();
    if (!exam) { view.innerHTML = `<section class="panel"><h1>No such exam</h1><p><a href="#home">Home</a></p></section>`; return; }
    await ctx.switchTo(exam.courses);
    if (!me) { view.innerHTML = `<section class="panel"><h1>${esc(exam.name)}</h1><p>Official exams are for students on the roster. To check the exam, open Monitor on the Class tab.</p><p><a href="#teacher">Class tab</a></p></section>`; return; }
    const aid = backend.attemptId(id);
    const attempt = await backend.getAttempt(aid).catch(() => null);
    if (attempt && handedIn(exam, attempt)) return renderHandedIn(exam, attempt);
    if (attempt) return resume(exam, attempt);
    renderLobby(exam);
    stops.push(backend.watchExam(id, (e) => { if (!e) return; const i = all.findIndex((x) => x.id === id); all[i] = e; if (!live && location.hash === "#exam-" + id) renderLobby(e); }));
    const tick = setInterval(() => { if (!live && location.hash === "#exam-" + id) { const el = $("#xwait"); const e = all.find((x) => x.id === id); if (el && e) { if (state(e) === "scheduled" && e.opensAt - now() <= 0) renderLobby(e); else el.textContent = clock(e.opensAt - now()); } } }, 1000);
    stops.push(() => clearInterval(tick));
  }

  function renderLobby(exam) {
    const s = state(exam);
    const extended = window.screen?.isExtended === true;
    view.innerHTML = `<section class="panel enter">
      <span class="eyebrow">Official exam</span><h1>${esc(exam.name)}</h1>
      <p><b>${exam.minutes} minutes</b> · ${exam.count} questions · ${exam.total} points · open ${esc(when(exam.opensAt))} to ${esc(when(exam.closesAt))}</p>
      ${s === "open" ? `
      <div class="note"><span class="eyebrow">Before you start</span><ul>
        <li>The exam runs in full screen. Close every other tab and app first.</li>
        <li>Leaving full screen, switching tabs or apps, or reloading the page <b>locks the exam</b>. It stays locked until it is unlocked from the teacher's screen. The clock keeps running while it is locked.</li>
        <li>Copy and paste, the right-click menu, and printing are turned off.</li>
        <li>One attempt. Answers save as you go. When time runs out, what you have is handed in.</li>
        <li>Scores and keys appear here after results are released.</li></ul></div>
      ${extended ? `<div class="note trap"><span class="eyebrow">Second screen</span><p>This computer has a second screen connected. Disconnect it before you start. A second screen is noted on your exam.</p></div>` : ""}
      <form id="xstart" class="stack">
        ${exam.needCode ? `<label class="stack"><span class="small muted">Access code</span><input name="code" required autocomplete="off" class="mono" style="max-width:12em"></label>` : ""}
        <label class="small"><input type="checkbox" name="ok" required> I am ready. I will stay in this window until I hand in.</label>
        <div class="row"><button class="btn primary big" type="submit">Start the exam</button><span class="small" id="xmsg"></span></div>
      </form>` : s === "scheduled" ? `<p class="countdown">Opens in <span id="xwait">${clock(exam.opensAt - now())}</span></p><p class="small muted">Keep this page open. The Start button appears when the exam opens.</p>`
      : s === "ended" ? `<p>This exam has closed.</p>` : `<p>This exam is not open. It opens when the teacher opens it.</p>`}
      <div class="row"><a class="btn ghost" href="#home">Home</a></div></section>`;
    $("#xstart")?.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target), msg = $("#xmsg");
      if (!(await enterFullscreen())) { msg.textContent = "Chrome did not go full screen. Press Start again, and allow full screen if Chrome asks."; return; }
      msg.textContent = "Starting...";
      const me = ctx.me();
      const data = { exam: exam.id, sid: me.id, name: (me.name || ctx.user()?.email || "").slice(0, 100), courses: exam.courses, status: "in", answers: {}, exits: [], lockReason: "",
        screens: window.screen?.isExtended ? 2 : 1, code: exam.needCode ? String(fd.get("code") || "").trim() : "", unlocks: 0, extra: 0 };
      const t0 = now();
      let a;
      try { a = await backend.startAttempt(exam.id, data); }
      catch (e) {
        await leaveFullscreen();
        msg.textContent = /permission/i.test(e.code || e.message) ? (exam.needCode ? "That access code is not right, or the exam is not open." : "The exam is not open for you. Check with the teacher.") : "Could not start: " + (e.code || e.message);
        return;
      }
      await beginTaking(exam, a, a.started - t0);
    });
  }

  async function enterFullscreen() {
    try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: "hide" }); } catch (e) { return false; }
    try { await navigator.keyboard?.lock?.(); } catch (e) { /* only some keys can be held */ }
    return !!document.fullscreenElement;
  }
  async function leaveFullscreen() {
    try { navigator.keyboard?.unlock?.(); } catch (e) { /* not locked */ }
    try { if (document.fullscreenElement) await document.exitFullscreen(); } catch (e) { /* already out */ }
  }

  async function loadQuestions(exam) {
    const q = await backend.getExamItems(exam.id);
    const deck = ctx.deck();
    deck.sets = { ...(deck.sets || {}), ...(q?.sets || {}) };
    return q?.items || [];
  }

  async function beginTaking(exam, attempt, skew = 0) {
    stopAll();
    let items;
    try { items = await loadQuestions(exam); } catch (e) { items = null; }
    if (!items?.length) { await leaveFullscreen(); view.innerHTML = `<section class="panel"><h1>${esc(exam.name)}</h1><p>The questions did not load. Check the connection and open the exam again. It opens locked, and the teacher unlocks it.</p></section>`; return; }
    live = { exam, items, attempt, answers: attempt.answers || {}, i: 0, skew, dirty: false, saving: false, status: attempt.status, exits: attempt.exits || [] };
    document.body.classList.add("examlock");
    lockdown(true);
    stops.push(() => lockdown(false));
    stops.push(backend.watchAttempt(attempt.id, (a) => {
      if (!a || !live) return;
      live.attempt = a;
      if (a.status === "in" && live.status === "locked") { live.status = "in"; live.exits = a.exits || live.exits; renderUnlocked(); }
      else if (a.status === "submitted" && live.status !== "submitted") { finish(false); }
      else { live.exits = a.exits || live.exits; updateClock(); }
    }));
    stops.push(backend.watchExam(exam.id, (e) => { if (e && live) { live.exam = e; updateClock(); } }));
    const tick = setInterval(() => { saveNow(); updateClock(); }, 1000);
    stops.push(() => clearInterval(tick));
    if (attempt.status === "locked") { live.status = "locked"; renderLocked(attempt.lockReason || ""); return; }
    renderQuestion();
  }

  // A student who opens an exam they already started (the page was closed, reloaded, or crashed) comes back locked.
  async function resume(exam, attempt) {
    if (attempt.status === "in") {
      const exits = [...(attempt.exits || []), { t: now(), why: "opened the exam again (the page was closed or reloaded)" }];
      try { await backend.saveAttempt(attempt.id, { status: "locked", exits }); attempt = { ...attempt, status: "locked", exits }; }
      catch (e) { attempt = { ...attempt, status: "locked", exits }; }
    }
    view.innerHTML = `<section class="panel enter"><span class="eyebrow">Official exam</span><h1>${esc(exam.name)}</h1>
      <p>This exam was started and then left. It is locked. Press Continue to go back to full screen, then explain what happened. It stays locked until it is unlocked from the teacher's screen.</p>
      <div class="row"><button class="btn primary big" id="xresume">Continue</button></div></section>`;
    $("#xresume").addEventListener("click", async () => { await enterFullscreen(); beginTaking(exam, attempt); });
  }

  // ---- the lockdown itself
  const blockEvents = ["copy", "cut", "paste", "contextmenu", "drop", "dragstart", "beforeprint"];
  const blockKeys = new Set(["c", "x", "v", "p", "s", "f", "g", "u", "o", "n", "t", "w", "r", "l", "h", "j", "d", "k", "e", "i", "m", "q", "y"]);
  const onBlocked = (e) => { if (!live) return; e.preventDefault(); e.stopPropagation(); if (e.type === "paste" || e.type === "copy" || e.type === "cut") toast("Copy and paste are turned off during the exam."); };
  const onKey = (e) => {
    if (!live) return;
    const k = (e.key || "").toLowerCase(), mod = e.ctrlKey || e.metaKey;
    const editingUndo = mod && !e.shiftKey && (k === "z" || k === "a");
    if (editingUndo) return;
    if (k === "f12" || k === "printscreen" || (mod && (e.shiftKey || e.altKey)) || (mod && blockKeys.has(k)) || (e.altKey && (k === "arrowleft" || k === "arrowright"))) { e.preventDefault(); e.stopPropagation(); }
  };
  const onFull = () => { if (live && !document.fullscreenElement) exit("left full screen"); };
  const onVis = () => { if (live && document.hidden) exit("switched tabs or hid the window"); };
  let blurTimer = null;
  const onBlur = () => { clearTimeout(blurTimer); blurTimer = setTimeout(() => { if (live && !document.hasFocus()) exit("switched to another window or app"); }, 300); };
  const onUnload = (e) => { if (!live || live.status !== "in") return; exit("closed or reloaded the page"); e.preventDefault(); e.returnValue = ""; };
  function lockdown(on) {
    const f = on ? "addEventListener" : "removeEventListener";
    for (const ev of blockEvents) document[f](ev, onBlocked, true);
    document[f]("keydown", onKey, true);
    document[f]("fullscreenchange", onFull);
    document[f]("visibilitychange", onVis);
    window[f]("blur", onBlur);
    window[f]("beforeunload", onUnload);
    if (!on) { clearTimeout(blurTimer); document.body.classList.remove("examlock"); }
  }

  function exit(why) {
    if (!live || live.status !== "in") return;
    live.status = "locked";
    live.exits = [...live.exits, { t: now(), why }];
    const patch = { status: "locked", exits: live.exits, answers: live.answers };
    live.dirty = false;
    backend.saveAttempt(live.attempt.id, patch).catch(() => { live && (live.pendingLock = patch); });
    renderLocked("");
  }

  // ---- saving
  function saveSoon() { if (live) { live.dirty = true; live.dirtyAt ||= now(); } }
  async function saveNow(force = false) {
    if (!live || !live.dirty || live.saving || live.status !== "in") return;
    if (!force && now() - live.dirtyAt < 1500) return;
    live.saving = true; live.dirty = false; live.dirtyAt = 0;
    const el = $("#xsaved");
    try { await backend.saveAttempt(live.attempt.id, { answers: live.answers }); if (el) el.textContent = "Saved"; }
    catch (e) { if (live) { live.dirty = true; live.dirtyAt = now(); } if (el) el.textContent = "Not saved yet. Check the connection."; }
    if (live) live.saving = false;
  }

  function timeLeft() {
    const e = live.exam, a = live.attempt;
    return deadlineOf(e, a) - (now() + (live.skew || 0));
  }
  function updateClock() {
    if (!live) return;
    const left = timeLeft();
    const el = $("#xclock"); if (el) { el.textContent = clock(left); el.classList.toggle("bad-t", left < 5 * 60000); }
    const ell = $("#xclock2"); if (ell) ell.textContent = clock(left);
    if (left <= 0 && live.status !== "submitted") finish(true);
  }

  function navHTML() {
    return `<div class="xnav" role="navigation" aria-label="Questions">${live.items.map((it, k) => `<button class="xq ${answered(it, live.answers[it.id]) ? "done" : ""} ${k === live.i ? "here" : ""}" data-q="${k}" aria-label="Question ${k + 1}${answered(it, live.answers[it.id]) ? ", answered" : ""}">${k + 1}</button>`).join("")}</div>`;
  }
  function renderQuestion() {
    const it = live.items[live.i];
    view.className = it.set || WRITTEN.has(it.type) ? "wide" : "";
    view.innerHTML = `<div class="xbar"><b>${esc(live.exam.name)}</b><span class="small muted">Question ${live.i + 1} of ${live.items.length} · ${it.max} point${it.max === 1 ? "" : "s"}</span><span class="small muted" id="xsaved">Saved</span><span class="xclock" id="xclock" title="Time left"></span></div>
      ${navHTML()}
      <section class="panel" id="card"></section>
      <div class="row spread"><button class="btn" id="prev" ${live.i === 0 ? "disabled" : ""}>Back</button>
        ${live.i < live.items.length - 1 ? `<button class="btn primary big" id="next">Next</button>` : `<button class="btn primary big" id="handin">Hand in</button>`}</div>`;
    const saved = live.answers[it.id] || (isChoice(it) ? { order: it.order } : {});
    if (isChoice(it) && !saved.order) saved.order = it.order;
    ctx.mountItem($("#card"), it, { mode: "mock", saved, onAnswer: (a) => { live.answers[it.id] = isChoice(it) ? { choice: a.choice, order: a.order } : { text: (a.text || "").slice(0, 20000) }; saveSoon(); $(`.xq[data-q="${live.i}"]`)?.classList.toggle("done", answered(it, live.answers[it.id])); } });
    const ta = $("#card textarea"); if (ta) { ta.value = saved.text || ""; ta.setAttribute("autocomplete", "off"); ta.spellcheck = false; }
    $$(".xq").forEach((b) => b.addEventListener("click", () => go(+b.dataset.q)));
    $("#prev").addEventListener("click", () => go(live.i - 1));
    $("#next")?.addEventListener("click", () => go(live.i + 1));
    $("#handin")?.addEventListener("click", () => confirmHandIn());
    updateClock();
  }
  function go(k) { if (!live || k < 0 || k >= live.items.length) return; saveNow(true); live.i = k; renderQuestion(); window.scrollTo(0, 0); }
  function confirmHandIn() {
    const blank = live.items.filter((it) => !answered(it, live.answers[it.id])).length;
    view.insertAdjacentHTML("beforeend", `<div class="xover" id="xconfirm"><section class="panel"><h2>Hand in?</h2>
      <p>${blank ? `<b>${blank} question${blank === 1 ? " is" : "s are"} blank.</b> ` : "Every question has an answer. "}After you hand in, the exam cannot be opened again.</p>
      <div class="row"><button class="btn primary big" id="xyes">Hand in</button><button class="btn big" id="xno">Keep working</button></div></section></div>`);
    $("#xno").addEventListener("click", () => $("#xconfirm").remove());
    $("#xyes").addEventListener("click", () => finish(false));
  }

  async function finish(timeUp) {
    if (!live || live.finishing) return;
    live.finishing = true;
    const { exam, attempt } = live;
    if (live.status !== "submitted") {
      try { await backend.saveAttempt(attempt.id, { answers: live.answers, status: "submitted" }); }
      catch (e) { /* past the limit: the saved answers stand, and the monitor shows the time ran out */ }
    }
    live.status = "submitted";
    const a = { ...attempt, status: "submitted", submittedAt: now(), answers: live.answers };
    live = null;
    stopAll();
    await leaveFullscreen();
    renderHandedIn(exam, a, timeUp);
  }

  function renderLocked(reason) {
    view.className = "";
    const last = live.exits[live.exits.length - 1];
    view.innerHTML = `<section class="panel enter xlocked" role="alertdialog" aria-labelledby="xlh">
      <span class="eyebrow">${esc(live.exam.name)} · <span id="xclock2">${clock(timeLeft())}</span> left</span>
      <h1 id="xlh">The exam is locked</h1>
      <p>${last ? `At ${esc(new Date(last.t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" }))} you ${esc(last.why)}. ` : ""}Raise your hand. The exam stays locked until it is unlocked from the teacher's screen. The clock keeps running.</p>
      <label class="stack"><span class="small muted">What happened?</span><textarea id="xwhy" rows="3" maxlength="500">${esc(reason)}</textarea></label>
      <div class="row"><button class="btn" id="xsend">Send</button><span class="small muted" id="xsent"></span></div></section>`;
    $("#xsend").addEventListener("click", async () => {
      const why = $("#xwhy").value.trim().slice(0, 500);
      try {
        if (live.pendingLock) { await backend.saveAttempt(live.attempt.id, live.pendingLock); live.pendingLock = null; }
        await backend.saveAttempt(live.attempt.id, { lockReason: why });
        $("#xsent").textContent = "Sent.";
      } catch (e) { $("#xsent").textContent = "Not sent. Check the connection and press Send again."; }
    });
  }
  function renderUnlocked() {
    view.className = "";
    view.innerHTML = `<section class="panel enter"><span class="eyebrow">${esc(live.exam.name)}</span><h1>Unlocked</h1>
      <p>Press Continue to go back to full screen and keep working.</p>
      <div class="row"><button class="btn primary big" id="xcont">Continue</button></div></section>`;
    $("#xcont").addEventListener("click", async () => {
      if (!(await enterFullscreen())) { toast("Chrome did not go full screen. Press Continue again."); return; }
      renderQuestion();
    });
  }

  async function renderHandedIn(exam, attempt, timeUp = false) {
    view.className = "";
    const over = attempt.status !== "submitted";
    view.innerHTML = `<section class="panel enter"><span class="eyebrow">Official exam</span><h1>${esc(exam.name)}</h1>
      <p>${timeUp || over ? "Time is up. Your saved answers were handed in." : "Handed in."}${attempt.submittedAt ? ` ${esc(when(attempt.submittedAt))}.` : ""}</p>
      <div id="xresults"><p class="muted">${exam.released ? "Loading your results..." : "Scores and the key appear here after results are released."}</p></div>
      <div class="row"><a class="btn" href="#home">Home</a></div></section>`;
    if (!exam.released) return;
    let score, key;
    try { [score, key] = await Promise.all([backend.getScore(attempt.id), backend.getExamKey(exam.id)]); } catch (e) { score = null; }
    const box = $("#xresults"); if (!box) return;
    if (!score || !key) { box.innerHTML = `<p class="muted">Your results are not ready yet.</p>`; return; }
    const deck = ctx.deck();
    deck.sets = { ...(deck.sets || {}), ...(key.sets || {}) };
    box.innerHTML = `<div class="row"><span class="scorebig">${score.score} / ${score.total}</span><span class="muted">multiple choice ${score.mc.got} / ${score.mc.max}${Object.keys(score.marks || {}).length ? ` · written ${score.score - score.mc.got} / ${score.total - score.mc.max}` : ""}</span></div>
      ${resultsHTML(key.items, attempt.answers || {}, score.marks || {})}`;
  }

  // One row per question: the answer given, the points, and the key (choices) or the rubric rows (written).
  function resultsHTML(items, answers, marks) {
    return items.map((it, k) => {
      const a = answers[it.id] || {};
      if (isChoice(it)) {
        const ok = a.choice === it.answer;
        return `<details class="panel" ${ok ? "" : "open"}><summary><span class="chip ${ok ? "good" : "bad"}">${ok ? it.max : 0} / ${it.max}</span> ${k + 1}. ${esc(ctx.skillName(it.skill))}</summary>
          <div class="stack">${it.stem ? `<p>${ctx.prose(it.stem)}</p>` : ""}${it.classes ? ctx.codeBlock(it.classes) : ""}${it.code ? ctx.codeBlock(it.code) : ""}<p><b>${ctx.prose(it.question)}</b></p>
          ${a.choice !== undefined && !ok ? `<div class="feedback no"><span class="verdict">Your answer: ${ctx.choiceText(it.choices[a.choice])}</span><p>${ctx.prose(it.why?.[a.choice] || "")}</p></div>` : a.choice === undefined ? `<div class="feedback no"><span class="verdict">Left blank.</span></div>` : ""}
          <div class="feedback ok"><span class="verdict">Answer: ${ctx.choiceText(it.choices[it.answer])}</span><p>${ctx.prose(it.why?.[it.answer] || "")}</p></div></div></details>`;
      }
      const m = marks[it.id];
      const got = m ? m.score * (it.type === "fr" ? (it.max || 1) : 1) : null;
      return `<details class="panel" open><summary><span class="chip ${got === null ? "" : got === it.max ? "good" : got > 0 ? "warn" : "bad"}">${got === null ? "not marked" : `${got} / ${it.max}`}</span> ${k + 1}. ${esc(it.title || ctx.skillName(it.skill))}</summary>
        <div class="stack"><b>Your answer</b><div class="your">${esc(a.text || "(blank)")}</div>
        ${m?.comment ? `<p><b>Comment:</b> ${esc(m.comment)}</p>` : ""}
        ${it.type === "fr" ? ctx.frExamplesHTML(it, m?.score || 0) : it.type === "wr" ? ctx.modelHTML(it, m?.score || 0, (m?.levels || []).every((x) => x === 2)) : it.rows ? ctx.solutionHTML(it, m?.score || 0) : ""}</div></details>`;
    }).join("");
  }

  // ---------------------------------------------------------------------------------------- the monitor (teachers)
  async function renderMonitor(id) {
    stopAll();
    view.className = "wide";
    view.innerHTML = `<p class="muted">Loading the exam...</p>`;
    await load();
    const exam = all.find((e) => e.id === id);
    if (!exam) { view.innerHTML = `<section class="panel"><h1>No such exam</h1><p><a href="#teacher">Class tab</a></p></section>`; return; }
    await ctx.switchTo(exam.courses);
    let key, secret, roster = [], scores = [];
    try {
      [key, secret, scores] = await Promise.all([backend.getExamKey(id), backend.getExamSecret(id), backend.listScores(id)]);
      for (const c of exam.courses) roster.push(...(await backend.listStudents(c).catch(() => [])));
    } catch (e) { view.innerHTML = `<section class="panel"><h1>Could not load the exam</h1><p>${esc(e.code || e.message)}</p><p class="muted">Check that the rules in firestore.rules are published.</p></section>`; return; }
    roster = roster.filter((r, k) => roster.findIndex((x) => x.id === r.id) === k);
    const deck = ctx.deck();
    deck.sets = { ...(deck.sets || {}), ...(key?.sets || {}) };
    view.innerHTML = "";
    mon = { exam, key: key?.items || [], code: secret?.code || "", roster, attempts: [], scores: Object.fromEntries(scores.map((s) => [s.id, s])), marking: null, open: new Set() };
    stops.push(backend.watchExam(id, (e) => { if (e && mon) { mon.exam = e; const i = all.findIndex((x) => x.id === id); if (i >= 0) all[i] = e; drawMonitor(); } }));
    stops.push(backend.watchAttempts(id, (list, err) => { if (!mon) return; if (err) { toast("Live updates stopped: " + (err.code || err.message)); return; } mon.attempts = list || []; drawMonitor(); }));
    const tick = setInterval(() => { if (mon && location.hash === "#exammon-" + id) drawTimes(); }, 1000);
    stops.push(() => clearInterval(tick), () => { mon = null; });
  }

  const mcOf = (a) => { let got = 0, max = 0; for (const it of mon.key) if (isChoice(it)) { max += it.max; if (a?.answers?.[it.id]?.choice === it.answer) got += it.max; } return { got, max }; };
  const writtenItems = () => mon.key.filter((it) => !isChoice(it));
  const marksOf = (a) => mon.scores[a.id]?.marks || {};
  const writtenGot = (a) => writtenItems().reduce((t, it) => { const m = marksOf(a)[it.id]; return t + (m ? m.score * (it.type === "fr" ? it.max : 1) : 0); }, 0);
  const markedCount = (a) => writtenItems().filter((it) => marksOf(a)[it.id]).length;

  function rowsData() {
    const byId = Object.fromEntries(mon.attempts.map((a) => [a.sid, a]));
    const rows = mon.roster.map((r) => ({ r, a: byId[r.id] || null }));
    for (const a of mon.attempts) if (!mon.roster.some((r) => r.id === a.sid)) rows.push({ r: { id: a.sid, name: a.name || a.sid }, a });
    const rank = ({ a }) => !a ? 3 : a.status === "locked" && !isOver(mon.exam, a) ? 0 : handedIn(mon.exam, a) ? 2 : 1;
    return rows.sort((x, y) => rank(x) - rank(y) || ctx.byLastName(x.r, y.r));
  }
  function statusHTML(a) {
    if (!a) return `<span class="chip">Not started</span>`;
    if (a.status === "submitted") return `<span class="chip good">Handed in</span>`;
    if (isOver(mon.exam, a)) return `<span class="chip">Time ran out</span>`;
    if (a.status === "locked") return `<span class="chip bad">Locked</span>${a.lockReason ? `<br><span class="small">"${esc(a.lockReason)}"</span>` : ""}`;
    return `<span class="chip accent">Working</span>`;
  }
  function drawMonitor() {
    if (!mon || !location.hash.startsWith("#exammon-")) return;
    const e = mon.exam, s = state(e), rows = rowsData();
    if (!$("#xmonroot")) {
      view.innerHTML = `<div id="xmonroot" class="stack"><section class="hero" id="xhead"></section><section class="kpis" id="xkpis"></section>
        <section class="panel"><div class="row" id="xbtns"></div>
          <p class="small muted">Close stops new starts. Students already working keep their time. End for everyone now closes the window, and every open exam is handed in within a minute. Release results lets students see their score, the key, and your marks.</p>
          <details><summary>Change the times</summary><form id="xtimes" class="row">
            <label class="stack"><span class="small muted">Opens</span><input type="datetime-local" name="opens" value="${localInput(e.opensAt)}"></label>
            <label class="stack"><span class="small muted">Closes</span><input type="datetime-local" name="closes" value="${localInput(e.closesAt)}"></label>
            <label class="stack"><span class="small muted">Time limit (minutes)</span><input type="number" name="minutes" min="1" max="600" value="${e.minutes}" style="max-width:8em"></label>
            <button class="btn" type="submit">Save</button></form></details></section>
        <section class="panel"><h2>Students</h2><div class="tablewrap" id="xtable"></div>
          <p class="small muted">Live: this table updates by itself. Reset deletes the attempt and its marks, so the student can start again while the exam is open.</p></section>
        <section class="panel" id="xmarking" hidden></section></div>`;
      $("#xtimes").addEventListener("submit", (ev) => {
        ev.preventDefault(); const fd = new FormData(ev.target);
        const opensAt = new Date(String(fd.get("opens"))).getTime(), closesAt = new Date(String(fd.get("closes"))).getTime(), minutes = Math.round(+fd.get("minutes"));
        if (!(closesAt > opensAt) || !(minutes > 0 && minutes <= 600)) { toast("Closes must be after Opens, and the limit 1 to 600 minutes."); return; }
        updExam({ opensAt, closesAt, minutes }, "Times saved.");
      });
      $("#xmonroot").addEventListener("click", onMonitorClick);
    }
    const counts = { in: 0, locked: 0, done: 0, none: 0 };
    for (const { a } of rows) { if (!a) counts.none++; else if (handedIn(e, a)) counts.done++; else if (a.status === "locked") counts.locked++; else counts.in++; }
    const arm = (key, text, armed, cls = "btn") => `<button class="${cls}" data-act="${esc(key)}">${mon.armed === key ? armed : text}</button>`;
    $("#xhead").innerHTML = `<span class="eyebrow">Official exam · monitor</span><h1>${esc(e.name)}</h1>
      <p><span class="chip ${stateChip[s]}">${stateLabel[s]}</span> ${esc(when(e.opensAt))} to ${esc(when(e.closesAt))} · ${e.minutes} minutes · ${e.count} questions, ${e.total} points${e.needCode ? ` · access code <b class="mono" id="xcode">${esc(mon.code)}</b>` : ""}${e.released ? ` · <span class="chip good">Results released</span>` : ""}</p>`;
    $("#xkpis").innerHTML = `<div class="kpi"><b>${counts.in}</b><span class="small muted">working</span></div>
      <div class="kpi"><b class="${counts.locked ? "bad-t" : ""}">${counts.locked}</b><span class="small muted">locked</span></div>
      <div class="kpi"><b>${counts.done}</b><span class="small muted">handed in</span></div>
      <div class="kpi"><b>${counts.none}</b><span class="small muted">not started</span></div>`;
    const unmarked = mon.attempts.filter((a) => handedIn(e, a) && markedCount(a) < writtenItems().length).length;
    $("#xbtns").innerHTML = `${e.open ? arm("close", "Close it", "Close it?") : arm("open", "Open it", "Open it?", "btn primary")}
      ${s === "open" ? arm("end", "End for everyone now", "End it for everyone?") : ""}
      ${e.released ? arm("hide", "Hide results", "Hide results?") : arm("release", "Release results", unmarked ? `${unmarked} not fully marked. Release anyway?` : "Release results?", "btn primary")}
      <button class="btn" data-act="csv">Download CSV</button><a class="btn ghost" href="#teacher">Class tab</a>`;
    const keepOpen = new Set($$("details.xexits[open]").map((d) => d.dataset.sid));
    $("#xtable").innerHTML = `<table class="xmon"><thead><tr><th>Student</th><th>Status</th><th class="num">Time left</th><th class="num">Answered</th><th>Exits</th><th class="num">Multiple choice</th><th class="num">Written</th><th></th></tr></thead><tbody>
        ${rows.map(({ r, a }) => { const mc = a ? mcOf(a) : null; const n = a ? mon.key.filter((it) => answered(it, a.answers?.[it.id])).length : 0; const w = writtenItems().length; const done = a && handedIn(e, a); return `<tr data-sid="${esc(r.id)}" class="${a?.status === "locked" && !done ? "xrowlock" : ""}">
          <td><b>${esc(r.name || r.login || r.id)}</b>${a?.screens > 1 ? ` <span class="chip warn" title="A second screen was connected at the start">2 screens</span>` : ""}</td>
          <td>${statusHTML(a)}</td>
          <td class="num mono" data-left="${a && !done ? esc(a.id) : ""}"><span>${a && !done ? clock(deadlineOf(e, a) - now()) : "–"}</span>${a?.extra ? ` <span class="small muted">(+${a.extra})</span>` : ""}</td>
          <td class="num">${a ? `${n} / ${mon.key.length}` : "–"}</td>
          <td>${a?.exits?.length ? `<details class="xexits" data-sid="${esc(r.id)}" ${keepOpen.has(r.id) ? "open" : ""}><summary>${a.exits.length}</summary><ul class="small">${a.exits.map((x) => `<li>${esc(new Date(x.t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" }))}: ${esc(x.why)}</li>`).join("")}</ul></details>` : a ? "0" : "–"}</td>
          <td class="num">${a ? `${mc.got} / ${mc.max}` : "–"}</td>
          <td class="num">${a && w && done ? `${writtenGot(a)} / ${e.total - mc.max} <span class="small muted">(${markedCount(a)} of ${w} marked)</span>` : "–"}</td>
          <td class="num" style="white-space:nowrap">${!a ? "" : `${a.status === "locked" && !done ? `<button class="btn primary small" data-act="unlock:${esc(a.id)}">Unlock</button> ` : ""}${!done ? `<button class="btn ghost small" data-act="more:${esc(a.id)}">+5 min</button> ${arm("hand:" + a.id, "Hand in", "Hand it in?", "btn ghost small")} ` : ""}${done && w ? `<button class="btn small" data-act="mark:${esc(a.id)}">Mark</button> ` : ""}${arm("reset:" + a.id, "Reset", "Delete the attempt?", "btn ghost small")}`}</td></tr>`; }).join("")}
      </tbody></table>`;
  }
  function drawTimes() {
    for (const td of $$("[data-left]")) {
      if (!td.dataset.left) continue;
      const a = mon.attempts.find((x) => x.id === td.dataset.left); if (!a) continue;
      if (handedIn(mon.exam, a)) { drawMonitor(); return; }
      td.firstElementChild.textContent = clock(deadlineOf(mon.exam, a) - now());
    }
  }
  async function updExam(patch, ok) { try { await backend.updateExam(mon.exam.id, { ...patch }); toast(ok); } catch (err) { toast("Not saved: " + (err.code || err.message)); } }
  // Every button on the monitor. A button that changes a lot (closing, ending, releasing, resetting) asks once more first.
  async function onMonitorClick(ev) {
    const b = ev.target.closest("[data-act]"); if (!b || !mon) return;
    const act = b.dataset.act, [what, id] = act.split(/:(.*)/s);
    const e = mon.exam, a = id ? mon.attempts.find((x) => x.id === id) : null;
    const needsArm = ["close", "end", "hide", "release", "hand", "reset"].includes(what);
    if (needsArm && mon.armed !== act) { mon.armed = act; drawMonitor(); return; }
    mon.armed = null;
    const tu = async (patch, ok) => { try { await backend.teacherUpdateAttempt(a.id, patch); toast(ok); } catch (err) { toast("Not saved: " + (err.code || err.message)); } };
    if (what === "open") return updExam({ open: true }, "Open. Students can start inside the window.");
    if (what === "close") return updExam({ open: false }, "Closed to new starts.");
    if (what === "end") return updExam({ closesAt: Math.max(e.opensAt + 1, now()) }, "Ended. Open exams hand in within a minute.");
    if (what === "hide") return updExam({ released: false }, "Results hidden.");
    if (what === "release") {
      try { for (const x of mon.attempts.filter((x) => handedIn(e, x))) await saveScore(x); } catch (err) { toast("Scores not saved: " + (err.code || err.message)); return; }
      return updExam({ released: true }, "Released. Students see their results on the exam's page.");
    }
    if (what === "csv") return downloadCSV();
    if (!a) return;
    if (what === "unlock") return tu({ status: "in", unlocks: (a.unlocks || 0) + 1, lockReason: "" }, `Unlocked ${a.name}.`);
    if (what === "more") return tu({ extra: (a.extra || 0) + 5 }, `5 more minutes for ${a.name}.`);
    if (what === "hand") return tu({ status: "submitted" }, `Handed in ${a.name}'s exam.`);
    if (what === "reset") { try { await backend.deleteAttempt(a.id); delete mon.scores[a.id]; toast("Reset. The student can start again while the exam is open."); } catch (err) { toast("Not reset: " + (err.code || err.message)); } return; }
    if (what === "mark") { mon.marking = a.id; drawMarking(); $("#xmarking").scrollIntoView({ block: "start" }); }
  }

  async function saveScore(a, marks = marksOf(a)) {
    const mc = mcOf(a);
    const doc = { exam: mon.exam.id, sid: a.sid, courses: mon.exam.courses, mc, marks, score: mc.got + writtenItems().reduce((t, it) => t + (marks[it.id] ? marks[it.id].score * (it.type === "fr" ? it.max : 1) : 0), 0), total: mon.exam.total, by: ctx.displayName() || "", ts: now() };
    await backend.saveScore(a.id, doc);
    mon.scores[a.id] = { id: a.id, ...doc };
  }

  // Marking one student's written answers with the same rubric rows students use to score their practice.
  function drawMarking() {
    const box = $("#xmarking"); if (!box) return;
    const a = mon.attempts.find((x) => x.id === mon.marking);
    if (!a) { box.hidden = true; return; }
    box.hidden = false;
    const marks = { ...marksOf(a) };
    const list = writtenItems();
    box.innerHTML = `<div class="row spread"><h2>Marking: ${esc(a.name)}</h2><button class="btn ghost" id="xmclose">Close</button></div>
      <p class="small muted">Pick the level in each row and save. A saved mark can be redone. Multiple choice is scored by itself: ${mcOf(a).got} / ${mcOf(a).max}.</p>
      ${list.map((it) => { const m = marks[it.id]; return `<div class="panel" data-mitem="${esc(it.id)}"><div class="row"><span class="chip accent">${esc(ctx.skillName(it.skill))}</span>${m ? `<span class="chip good">marked ${m.score * (it.type === "fr" ? it.max : 1)} / ${it.max}</span>` : `<span class="chip warn">not marked</span>`}</div>
        ${ctx.itemHTML(it, { mode: "mock", sourcesOpen: false }).replace(/<label for="wr-[^"]*"[^>]*>[^<]*<\/label>\s*<textarea[^>]*><\/textarea>/, "")}
        <b>Answer</b><div class="your">${esc(a.answers?.[it.id]?.text || "(blank)")}</div><div class="xmarkarea"></div></div>`; }).join("")}`;
    $("#xmclose").addEventListener("click", () => { mon.marking = null; box.hidden = true; });
    for (const it of list) {
      const area = $(`[data-mitem="${CSS.escape(it.id)}"] .xmarkarea`, box);
      const done = async (score, levels) => {
        marks[it.id] = { score, levels: levels || [score] };
        try { await saveScore(a, marks); toast("Saved."); drawMonitor(); drawMarking(); } catch (err) { toast("Not saved: " + (err.code || err.message)); }
      };
      if (it.type === "fr") ctx.scoreFR(area, it, (s) => done(s), { showExamples: false });
      else if (it.type === "wr") ctx.scoreWR(area, it, a.answers?.[it.id]?.text || "", done, { showModel: false });
      else ctx.scoreRubric(area, it, done, { showModel: false });
      const m = marks[it.id];
      if (m?.levels) m.levels.forEach((lv, r) => { const x = $(`input[name="${it.type === "fr" ? `f-${it.id}` : `r-${it.id}-${r}`}"][value="${lv}"]`, area); if (x) { x.checked = true; x.dispatchEvent(new Event("change", { bubbles: true })); } });
      $$("button#savewr", area).forEach((b) => { b.textContent = "Save the mark"; b.removeAttribute("id"); b.classList.add("xsavemark"); });
      $$("p > b", area).slice(0, 1).forEach((b) => { b.textContent = "Mark the answer."; });
    }
  }

  function downloadCSV() {
    const e = mon.exam;
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const head = ["Name", "Email or id", "Status", "Started", "Handed in", "Exits", "Unlocks", "Extra minutes", "Multiple choice", "Written", "Total", ...mon.key.map((it, k) => `Q${k + 1} ${it.id}`)];
    const lines = [head.map(q).join(",")];
    for (const { r, a } of rowsData()) {
      const mc = a ? mcOf(a) : null;
      const status = !a ? "not started" : a.status === "submitted" ? "handed in" : isOver(e, a) ? "time ran out" : a.status;
      lines.push([r.name || r.login || r.id, r.email || r.id, status, a ? new Date(a.started).toLocaleString() : "", a?.submittedAt ? new Date(a.submittedAt).toLocaleString() : "",
        a?.exits?.length || 0, a?.unlocks || 0, a?.extra || 0, mc ? mc.got : "", a ? writtenGot(a) : "", a ? mc.got + writtenGot(a) : "",
        ...mon.key.map((it) => { const x = a?.answers?.[it.id]; if (!x) return ""; if (isChoice(it)) return x.choice === undefined ? "" : (x.choice === it.answer ? "right" : "ABCD"[(it.order || x.order || []).indexOf(x.choice)] || "wrong"); const m = marksOf(a)[it.id]; return m ? m.score * (it.type === "fr" ? it.max : 1) : "unmarked"; })].map(q).join(","));
    }
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = `${e.name.replace(/[^\w ]+/g, "")}.csv`; link.click();
  }

  function leave() { if (live) return false; stopAll(); return true; }

  return { load, homeHTML, renderExamPanel, renderExam, renderMonitor, leave, taking: () => !!live, all: () => all };
}
