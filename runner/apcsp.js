// An interpreter for the AP CSP exam reference sheet's text language (AP pseudocode), for the spring course's
// "Try it" boxes and for checking every code segment's key (tools/verify-course.mjs).
//
// What it runs, as the reference sheet writes it:
//   a ← expression            (typing <- works too)
//   DISPLAY(expression)       prints the value followed by a space, as the exam shows it
//   INPUT()                   the next line of input
//   + - * / MOD, RANDOM(a, b)
//   = ≠ > < ≥ ≤               (typing != >= <= works too)
//   NOT, AND, OR, true, false
//   IF (condition) { } ELSE { }
//   REPEAT n TIMES { }, REPEAT UNTIL (condition) { }, FOR EACH item IN aList { }
//   PROCEDURE name(p1, p2) { RETURN(expression) }
//   aList ← [1, 2, 3], aList[i] (the first element is aList[1]), INSERT, APPEND, REMOVE, LENGTH
//   MOVE_FORWARD(), ROTATE_LEFT(), ROTATE_RIGHT(), CAN_MOVE(direction) on a grid given to run()
// Two string procedures that exam questions define for you when they need them: concat(a, b) and
// substring(str, start, length), whose first character is at position 1.
// Anything outside that list is an error with a line number, never a guess.

export class APError extends Error {
  constructor(message, line) { super(message); this.line = line; }
}

// ------------------------------------------------------------------ tokens
const KEYWORDS = new Set(["IF", "ELSE", "REPEAT", "TIMES", "UNTIL", "FOR", "EACH", "IN", "PROCEDURE", "RETURN", "NOT", "AND", "OR", "MOD", "true", "false"]);
const SYMBOLS = [["<-", "←"], ["!=", "≠"], [">=", "≥"], ["<=", "≤"], ["←", "←"], ["≠", "≠"], ["≥", "≥"], ["≤", "≤"],
  ["(", "("], [")", ")"], ["[", "["], ["]", "]"], ["{", "{"], ["}", "}"], [",", ","], ["+", "+"], ["-", "-"], ["*", "*"], ["/", "/"], ["=", "="], ["<", "<"], [">", ">"]];

export function tokenize(src) {
  const toks = [];
  const s = String(src).replace(/\r\n?/g, "\n").replace(/[“”]/g, '"').replace(/[−–]/g, "-");
  let i = 0, line = 1;
  while (i < s.length) {
    const c = s[i];
    if (c === "\n") { toks.push({ t: "nl", line }); line++; i++; continue; }
    if (c === " " || c === "\t") { i++; continue; }
    if (c === "/" && s[i + 1] === "/") { while (i < s.length && s[i] !== "\n") i++; continue; } // a note to the reader, ignored
    if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(s[i + 1] || ""))) {
      let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
      toks.push({ t: "num", v: Number(s.slice(i, j)), line }); i = j; continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i; while (j < s.length && /[A-Za-z0-9_]/.test(s[j])) j++;
      const w = s.slice(i, j);
      toks.push(KEYWORDS.has(w) ? { t: "kw", v: w, line } : { t: "id", v: w, line }); i = j; continue;
    }
    if (c === '"') {
      let j = i + 1; while (j < s.length && s[j] !== '"' && s[j] !== "\n") j++;
      if (s[j] !== '"') throw new APError("A string starts with \" but never ends on this line.", line);
      toks.push({ t: "str", v: s.slice(i + 1, j), line }); i = j + 1; continue;
    }
    const sym = SYMBOLS.find(([k]) => s.startsWith(k, i));
    if (sym) { toks.push({ t: "sym", v: sym[1], line }); i += sym[0].length; continue; }
    throw new APError(`The character ${c} is not part of AP pseudocode.`, line);
  }
  toks.push({ t: "eof", line });
  return toks;
}

// ------------------------------------------------------------------ parser
export function parse(src) {
  const toks = tokenize(src);
  let k = 0;
  const peek = (o = 0) => toks[k + o];
  const at = (t, v) => peek().t === t && (v === undefined || peek().v === v);
  const next = () => toks[k++];
  const skipNl = () => { while (at("nl")) k++; };
  const expect = (t, v, what) => {
    if (!at(t, v)) throw new APError(`Expected ${what || v || t} here${peek().t === "eof" ? ", but the code ends" : peek().v !== undefined ? `, not ${peek().v}` : ""}.`, peek().line);
    return next();
  };

  function block() {
    skipNl();
    expect("sym", "{", "{");
    const body = [];
    skipNl();
    while (!at("sym", "}")) {
      if (at("eof")) throw new APError("A block that starts with { never ends with }.", peek().line);
      body.push(statement());
      skipNl();
    }
    next();
    return body;
  }

  function statement() {
    const tok = peek(), line = tok.line;
    if (tok.t === "kw" && tok.v === "IF") {
      next();
      expect("sym", "(", "( after IF");
      const cond = expr();
      expect("sym", ")", ") to close the IF condition");
      const then = block();
      let els = null;
      const save = k; skipNl();
      if (at("kw", "ELSE")) {
        next();
        if (at("kw", "IF")) els = [statement()]; else els = block();
      } else k = save;
      return { s: "if", cond, then, els, line };
    }
    if (tok.t === "kw" && tok.v === "REPEAT") {
      next();
      if (at("kw", "UNTIL")) {
        next();
        expect("sym", "(", "( after REPEAT UNTIL");
        const cond = expr();
        expect("sym", ")", ") to close the REPEAT UNTIL condition");
        return { s: "until", cond, body: block(), line };
      }
      const n = expr();
      expect("kw", "TIMES", "TIMES after REPEAT n");
      return { s: "times", n, body: block(), line };
    }
    if (tok.t === "kw" && tok.v === "FOR") {
      next(); expect("kw", "EACH", "EACH after FOR");
      const v = expect("id", undefined, "a variable name after FOR EACH").v;
      expect("kw", "IN", "IN after the variable");
      const list = expr();
      return { s: "foreach", v, list, body: block(), line };
    }
    if (tok.t === "kw" && tok.v === "PROCEDURE") {
      next();
      const name = expect("id", undefined, "the procedure's name").v;
      expect("sym", "(", "( after the procedure's name");
      const params = [];
      if (!at("sym", ")")) {
        do { params.push(expect("id", undefined, "a parameter name").v); } while (at("sym", ",") && next());
      }
      expect("sym", ")", ") to close the parameter list");
      return { s: "proc", name, params, body: block(), line };
    }
    if (tok.t === "kw" && tok.v === "RETURN") {
      next();
      if (at("nl") || at("sym", "}")) return { s: "return", e: null, line };
      return { s: "return", e: expr(), line };
    }
    // assignment to a variable or a list element, or a procedure call on its own line
    if (tok.t === "id") {
      const save = k;
      const target = postfix(primary());
      if (at("sym", "←")) {
        if (target.e !== "var" && target.e !== "index") throw new APError("Only a variable or a list element can be on the left of ←.", line);
        next();
        return { s: "assign", target, e: expr(), line };
      }
      if (target.e === "call") return { s: "expr", e: target, line };
      k = save;
    }
    throw new APError(peek().t === "eof" ? "The code ends in the middle of a statement." : `This line does not start a statement AP pseudocode knows${peek().v !== undefined ? ` (it starts with ${peek().v})` : ""}.`, line);
  }

  // precedence, lowest first: OR, AND, NOT, comparison, + -, * / MOD, unary -
  function expr() { return or(); }
  function or() { let l = and(); while (at("kw", "OR")) { const line = next().line; l = { e: "bin", op: "OR", l, r: and(), line }; } return l; }
  function and() { let l = not(); while (at("kw", "AND")) { const line = next().line; l = { e: "bin", op: "AND", l, r: not(), line }; } return l; }
  function not() { if (at("kw", "NOT")) { const line = next().line; return { e: "not", x: not(), line }; } return cmp(); }
  function cmp() {
    let l = add();
    while (peek().t === "sym" && ["=", "≠", "<", ">", "≤", "≥"].includes(peek().v)) { const t = next(); l = { e: "bin", op: t.v, l, r: add(), line: t.line }; }
    return l;
  }
  function add() { let l = mul(); while (at("sym", "+") || at("sym", "-")) { const t = next(); l = { e: "bin", op: t.v, l, r: mul(), line: t.line }; } return l; }
  function mul() {
    let l = unary();
    while (at("sym", "*") || at("sym", "/") || at("kw", "MOD")) { const t = next(); l = { e: "bin", op: t.v, l, r: unary(), line: t.line }; }
    return l;
  }
  function unary() { if (at("sym", "-")) { const line = next().line; return { e: "neg", x: unary(), line }; } return postfix(primary()); }
  function postfix(x) {
    while (at("sym", "[")) { const line = next().line; const i = expr(); expect("sym", "]", "] to close the index"); x = { e: "index", list: x, i, line }; }
    return x;
  }
  function primary() {
    const t = peek();
    if (t.t === "num") { next(); return { e: "lit", v: t.v }; }
    if (t.t === "str") { next(); return { e: "lit", v: t.v }; }
    if (t.t === "kw" && (t.v === "true" || t.v === "false")) { next(); return { e: "lit", v: t.v === "true" }; }
    if (t.t === "sym" && t.v === "(") { next(); const x = expr(); expect("sym", ")", ")"); return x; }
    if (t.t === "sym" && t.v === "[") {
      next(); const items = [];
      if (!at("sym", "]")) { do { items.push(expr()); } while (at("sym", ",") && next()); }
      expect("sym", "]", "] to close the list");
      return { e: "list", items, line: t.line };
    }
    if (t.t === "id") {
      next();
      if (at("sym", "(")) {
        next(); const args = [];
        if (!at("sym", ")")) { do { args.push(expr()); } while (at("sym", ",") && next()); }
        expect("sym", ")", ") to close the call");
        return { e: "call", name: t.v, args, line: t.line };
      }
      return { e: "var", name: t.v, line: t.line };
    }
    throw new APError(t.t === "eof" ? "The code ends in the middle of an expression." : t.t === "nl" ? "This line ends in the middle of an expression." : `${t.v} cannot start an expression.`, t.line);
  }

  const prog = [];
  skipNl();
  while (!at("eof")) { prog.push(statement()); if (!at("eof") && !at("nl") && !at("sym", "}")) throw new APError(`Something follows the end of this statement (${peek().v ?? peek().t}).`, peek().line); skipNl(); }
  return prog;
}

// ------------------------------------------------------------------ values
export function show(v) {
  if (Array.isArray(v)) return "[" + v.map((x) => (typeof x === "string" ? `"${x}"` : show(x))).join(", ") + "]";
  if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e6) / 1e6);
  if (typeof v === "boolean") return v ? "true" : "false";
  if (v === undefined || v === null) return "(no value)";
  return String(v);
}
const kind = (v) => (Array.isArray(v) ? "a list" : typeof v === "number" ? "a number" : typeof v === "boolean" ? "a Boolean" : typeof v === "string" ? "a string" : "no value");

// ------------------------------------------------------------------ the robot's grid
// grid: rows of characters: "." open, "#" blocked, "G" goal, and the robot as ^ > v <.
const DIRS = { "^": [-1, 0], ">": [0, 1], "v": [1, 0], "<": [0, -1] };
const ORDER = ["^", ">", "v", "<"];
function makeRobot(grid) {
  if (!grid) return null;
  const g = grid.map((r) => r.split(""));
  let r = -1, c = -1, d = "^";
  g.forEach((row, i) => row.forEach((ch, j) => { if (DIRS[ch]) { r = i; c = j; d = ch; row[j] = "."; } }));
  if (r < 0) throw new APError("The grid has no robot (^, >, v, or <).", 0);
  const open = (i, j) => i >= 0 && j >= 0 && i < g.length && j < g[i].length && g[i][j] !== "#";
  const turn = (d0, n) => ORDER[(ORDER.indexOf(d0) + n + 4) % 4];
  return {
    get state() { return { r, c, d }; },
    view() { return g.map((row, i) => row.map((ch, j) => (i === r && j === c ? d : ch)).join("")); },
    atGoal() { return g[r][c] === "G"; },
    forward(line) { const [dr, dc] = DIRS[d]; if (!open(r + dr, c + dc)) throw new APError("MOVE_FORWARD() would move the robot off the grid or into a blocked square, so the program ends.", line); r += dr; c += dc; },
    left() { d = turn(d, -1); }, right() { d = turn(d, 1); },
    can(dir, line) {
      const n = { forward: 0, right: 1, backward: 2, left: -1 }[dir];
      if (n === undefined) throw new APError(`CAN_MOVE takes left, right, forward, or backward, not ${show(dir)}.`, line);
      const [dr, dc] = DIRS[turn(d, n)]; return open(r + dr, c + dc);
    },
  };
}

// ------------------------------------------------------------------ interpreter
class Return { constructor(v) { this.v = v; } }

// run(src, { input: ["line", ...], grid: [...], random: () => number in [0, 1), maxSteps })
// → { ok, out, error: { message, line } | null, vars, robot }
export function run(src, opts = {}) {
  let prog;
  const out = [];
  try { prog = parse(src); }
  catch (e) { if (e instanceof APError) return { ok: false, out: "", error: { message: e.message, line: e.line }, vars: [], robot: null }; throw e; }
  const input = [...(opts.input || [])];
  const random = opts.random || Math.random;
  const maxSteps = opts.maxSteps || 200000;
  let steps = 0;
  const procs = {};
  const globals = new Map();
  let robot = null;
  try { robot = makeRobot(opts.grid); } catch (e) { return { ok: false, out: "", error: { message: e.message, line: 0 }, vars: [], robot: null }; }

  // Procedures are known before the program runs, so a call may come before the PROCEDURE in the code.
  const hoist = (body) => body.forEach((st) => { if (st.s === "proc") procs[st.name] = st; });
  hoist(prog);

  const tick = (line) => { if (++steps > maxSteps) throw new APError(`Stopped after ${maxSteps.toLocaleString("en-US")} steps. A loop that never ends looks like this: check that something in the loop moves it toward its end.`, line); };
  const num = (v, line, what) => { if (typeof v !== "number") throw new APError(`${what} needs a number, and this is ${kind(v)} (${show(v)}).`, line); return v; };
  const bool = (v, line, what) => { if (typeof v !== "boolean") throw new APError(`${what} needs true or false, and this is ${kind(v)} (${show(v)}).`, line); return v; };
  const list = (v, line, what) => { if (!Array.isArray(v)) throw new APError(`${what} needs a list, and this is ${kind(v)} (${show(v)}).`, line); return v; };
  const idx = (L, i, line, len = L.length) => {
    num(i, line, "A list index");
    if (!Number.isInteger(i) || i < 1 || i > len) throw new APError(`The index ${show(i)} is out of range: this list has ${L.length} element${L.length === 1 ? "" : "s"}, at indexes 1 to ${L.length}. An index out of range ends the program.`, line);
    return i;
  };
  const copy = (v) => (Array.isArray(v) ? v.map(copy) : v);

  function lookup(scope, name, line) {
    if (scope.has(name)) return scope.get(name);
    if (scope !== globals && globals.has(name)) return globals.get(name);
    throw new APError(`${name} has no value yet. Assign it with ${name} ← ... before this line uses it.`, line);
  }
  function setVar(scope, name, v) {
    if (scope !== globals && !scope.has(name) && globals.has(name)) globals.set(name, v); else scope.set(name, v);
  }

  const BUILTINS = {
    DISPLAY: (a, line) => { if (a.length !== 1) throw new APError("DISPLAY takes one value.", line); out.push(show(a[0]) + " "); },
    INPUT: (a, line) => { if (a.length) throw new APError("INPUT() takes no values.", line); if (!input.length) throw new APError("INPUT() was called, and there is no input left.", line); const s = input.shift(); return s !== "" && !isNaN(Number(s)) ? Number(s) : s; },
    RANDOM: (a, line) => { const [lo, hi] = [num(a[0], line, "RANDOM"), num(a[1], line, "RANDOM")]; if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo > hi) throw new APError("RANDOM(a, b) needs whole numbers with a ≤ b.", line); return lo + Math.floor(random() * (hi - lo + 1)); },
    LENGTH: (a, line) => list(a[0], line, "LENGTH").length,
    APPEND: (a, line) => { list(a[0], line, "APPEND").push(copy(a[1])); },
    INSERT: (a, line) => { const L = list(a[0], line, "INSERT"); idx(L, a[1], line, L.length + 1); L.splice(a[1] - 1, 0, copy(a[2])); },
    REMOVE: (a, line) => { const L = list(a[0], line, "REMOVE"); idx(L, a[1], line); L.splice(a[1] - 1, 1); },
    concat: (a, line) => { if (a.length !== 2) throw new APError("concat takes two values.", line); return show(a[0]) + show(a[1]); },
    substring: (a, line) => {
      if (typeof a[0] !== "string") throw new APError(`substring needs a string, and this is ${kind(a[0])}.`, line);
      const s = a[0], st = num(a[1], line, "substring"), n = num(a[2], line, "substring");
      if (st < 1 || st + n - 1 > s.length) throw new APError(`substring("${s}", ${st}, ${n}) goes past the end of the string, which has ${s.length} characters.`, line);
      return s.slice(st - 1, st - 1 + n);
    },
    MOVE_FORWARD: (a, line) => { needRobot(line); robot.forward(line); },
    ROTATE_LEFT: (a, line) => { needRobot(line); robot.left(); },
    ROTATE_RIGHT: (a, line) => { needRobot(line); robot.right(); },
    CAN_MOVE: (a, line) => { needRobot(line); return robot.can(a[0], line); },
  };
  const needRobot = (line) => { if (!robot) throw new APError("This code moves a robot, and there is no grid here.", line); };
  // left, right, forward, backward are the words CAN_MOVE takes
  const DIRWORDS = new Set(["left", "right", "forward", "backward"]);

  function ev(x, scope) {
    switch (x.e) {
      case "lit": return x.v;
      case "list": return x.items.map((i) => copy(ev(i, scope)));
      case "var": if (DIRWORDS.has(x.name) && !scope.has(x.name) && !globals.has(x.name)) return x.name; return lookup(scope, x.name, x.line);
      case "index": { const L = list(ev(x.list, scope), x.line, "An index [ ]"); const i = ev(x.i, scope); idx(L, i, x.line); return L[i - 1]; }
      case "neg": return -num(ev(x.x, scope), x.line, "A minus sign");
      case "not": return !bool(ev(x.x, scope), x.line, "NOT");
      case "call": return call(x, scope);
      case "bin": {
        if (x.op === "AND") { return bool(ev(x.l, scope), x.line, "AND") ? bool(ev(x.r, scope), x.line, "AND") : false; }
        if (x.op === "OR") { return bool(ev(x.l, scope), x.line, "OR") ? true : bool(ev(x.r, scope), x.line, "OR"); }
        const l = ev(x.l, scope), r = ev(x.r, scope);
        switch (x.op) {
          case "+": return num(l, x.line, "+") + num(r, x.line, "+");
          case "-": return num(l, x.line, "-") - num(r, x.line, "-");
          case "*": return num(l, x.line, "*") * num(r, x.line, "*");
          case "/": { const d = num(r, x.line, "/"); if (d === 0) throw new APError("Division by zero ends the program.", x.line); return num(l, x.line, "/") / d; }
          case "MOD": { const a = num(l, x.line, "MOD"), b = num(r, x.line, "MOD"); if (b <= 0 || a < 0) throw new APError("a MOD b needs a ≥ 0 and b > 0 on the exam.", x.line); return a % b; }
          case "=": return equal(l, r);
          case "≠": return !equal(l, r);
          case "<": return num(l, x.line, "<") < num(r, x.line, "<");
          case ">": return num(l, x.line, ">") > num(r, x.line, ">");
          case "≤": return num(l, x.line, "≤") <= num(r, x.line, "≤");
          case "≥": return num(l, x.line, "≥") >= num(r, x.line, "≥");
        }
      }
    }
    throw new APError("This expression is not AP pseudocode.", x.line);
  }
  const equal = (a, b) => (Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((v, i) => equal(v, b[i])) : a === b);

  function call(x, scope) {
    tick(x.line);
    if (procs[x.name]) {
      const p = procs[x.name];
      if (x.args.length !== p.params.length) throw new APError(`${p.name} takes ${p.params.length} value${p.params.length === 1 ? "" : "s"} (${p.params.join(", ")}), and this call gives ${x.args.length}.`, x.line);
      // A list is passed as the same list (a change inside the procedure changes it); numbers and strings are copied.
      const vals = x.args.map((a) => ev(a, scope));
      const local = new Map(p.params.map((n, i) => [n, vals[i]]));
      try { exec(p.body, local); } catch (e) { if (e instanceof Return) return e.v; throw e; }
      return undefined;
    }
    const b = BUILTINS[x.name];
    if (!b) throw new APError(`There is no procedure named ${x.name}.${BUILTINS[x.name.toUpperCase()] ? ` Did you mean ${x.name.toUpperCase()}?` : ""}`, x.line);
    return b(x.args.map((a) => ev(a, scope)), x.line);
  }

  function exec(body, scope) {
    for (const st of body) {
      tick(st.line);
      switch (st.s) {
        case "proc": if (scope !== globals) throw new APError("A PROCEDURE cannot be inside another block.", st.line); break;
        case "assign": {
          const v = copy(ev(st.e, scope));
          if (st.target.e === "var") setVar(scope, st.target.name, v);
          else { const L = list(ev(st.target.list, scope), st.line, "An index [ ]"); const i = ev(st.target.i, scope); idx(L, i, st.line); L[i - 1] = v; }
          break;
        }
        case "expr": {
          const v = ev(st.e, scope);
          if (v !== undefined && st.e.e === "call" && procs[st.e.name]) { /* a returned value nobody uses is fine */ }
          break;
        }
        case "if": if (bool(ev(st.cond, scope), st.line, "IF")) exec(st.then, scope); else if (st.els) exec(st.els, scope); break;
        case "times": { const n = num(ev(st.n, scope), st.line, "REPEAT n TIMES"); for (let i = 0; i < n; i++) { tick(st.line); exec(st.body, scope); } break; }
        case "until": while (!bool(ev(st.cond, scope), st.line, "REPEAT UNTIL")) { tick(st.line); exec(st.body, scope); } break;
        case "foreach": { const L = list(ev(st.list, scope), st.line, "FOR EACH"); for (const item of [...L]) { tick(st.line); setVar(scope, st.v, copy(item)); exec(st.body, scope); } break; }
        case "return": { if (scope === globals) throw new APError("RETURN is only inside a PROCEDURE.", st.line); throw new Return(st.e ? ev(st.e, scope) : undefined); }
      }
    }
  }

  let error = null;
  try { exec(prog, globals); }
  catch (e) {
    if (e instanceof APError) error = { message: e.message, line: e.line };
    else if (e instanceof Return) error = { message: "RETURN is only inside a PROCEDURE.", line: 0 };
    else if (e instanceof RangeError) error = { message: "A procedure calls itself too many times.", line: 0 };
    else throw e;
  }
  const vars = [...globals.entries()].map(([name, v]) => ({ name, value: show(v), kind: kind(v) }));
  return { ok: !error, out: out.join("").replace(/ $/, ""), error, vars, robot: robot ? robot.view() : null, atGoal: robot ? robot.atGoal() : null };
}

// What the exam would show for a program: DISPLAY's values, each followed by a space (trimmed at the end).
export const displayOf = (src, opts) => { const r = run(src, opts); return r.ok ? r.out : null; };
