// AP Precalculus Practice Exam 1: 40 multiple choice (28 without a calculator, then 12 with one) on Units 1 to 3,
// then four free-response questions of 6 points (two with a calculator, then two without).
// Unit weights: Unit 1 13 questions, Unit 2 13, Unit 3 14.
import { graph } from "../../plot.js";

const R = String.raw;
const PI = Math.PI;

// G() wraps graph() with tick labels written by hand (xt, yt), so angles read as multiples of pi.
function G(o) {
  const w = o.width || 360, h = o.height || 260;
  const kx = (w - 60) / (o.x[1] - o.x[0]), ky = (h - 60) / (o.y[1] - o.y[0]);
  const clampY = Math.min(o.y[1], Math.max(o.y[0], 0)), clampX = Math.min(o.x[1], Math.max(o.x[0], 0));
  const labels = [...(o.labels || [])];
  for (const [x, t] of o.xt || []) labels.push([x - (t.length * 3.4) / kx, clampY - 15 / ky, t]);
  for (const [y, t] of o.yt || []) labels.push([clampX - (t.length * 7 + 6) / kx, y - 4 / ky, t]);
  return graph({ ...o, labels, labelEvery: 1e9 });
}

// A polar curve r = f(theta) drawn as short straight pieces in the xy-plane.
function polar(f, n = 720) {
  const s = [];
  for (let i = 0; i < n; i++) {
    const a = (2 * PI * i) / n, b = (2 * PI * (i + 1)) / n;
    s.push([f(a) * Math.cos(a), f(a) * Math.sin(a), f(b) * Math.cos(b), f(b) * Math.sin(b)]);
  }
  return s;
}

// The functions the graphs draw. A verification script recomputes every key from these same rules.
const pF = (x) => -0.5 * (x + 2) * (x - 1) ** 2 * (x - 3); // M01
const cubF = (x) => x ** 3 / 6 - x ** 2 / 2 - 1.5 * x + 1; // M02
const fPts = [[-2, 0], [0, 2], [2, -1], [3, 1]]; // M05, the graph of f
const rF = (x) => (2 * x + 2) / (x - 2); // M06
const gLog = (x) => Math.log2(x + 3) - 1; // M16
const wF = (x) => -3 * Math.cos((PI * x) / 2) + 1; // M21
const sK = (t) => 2 * Math.sin((PI * (t - 1)) / 2) - 1; // M22 key
const sL = (t) => 2 * Math.sin((PI * (t + 1)) / 2) - 1;
const sU = (t) => 2 * Math.sin((PI * (t - 1)) / 2) + 1;
const sP = (t) => 2 * Math.sin(PI * (t - 1)) - 1;
const tanF = (x) => 2 * Math.tan(3 * x); // M23
const limF = (a) => 1 + 2 * Math.sin(a); // M28

const poly = (pts) => { const s = []; for (let i = 0; i + 1 < pts.length; i++) s.push([...pts[i], ...pts[i + 1]]); return s; };
const small = (pts, name, alt) => ({ title: name, blocks: [{ svg: graph({
  x: [-4, 6], y: [-3, 4], step: 1, labelEvery: 2, width: 250, height: 190, xname: "x", yname: "y",
  segments: poly(pts), dots: [pts[0], pts[pts.length - 1]].map(([x, y]) => [x, y, "closed"]), alt,
}) }] });
const smallS = (f, name, alt) => ({ title: name, blocks: [{ svg: graph({
  x: [0, 4], y: [-4, 4], step: 1, labelEvery: 1, width: 250, height: 190, xname: "t", yname: "y",
  fns: [{ f, from: 0, to: 4 }], alt,
}) }] });

export const sets = {
  "pce1-s1": {
    name: "A polynomial graph",
    label: "Graph",
    intro: R`The graph of the polynomial function $p$ is shown. It crosses the $x$-axis at $x = -2$ and $x = 3$, touches the $x$-axis at $x = 1$, and has $y$-intercept $(0, 3)$. The graph continues in the same directions beyond the part shown.`,
    sources: [{ title: "", blocks: [{ svg: graph({
      x: [-3, 4], y: [-6, 10], step: { x: 1, y: 2 }, labelEvery: 1, xname: "x", yname: "y",
      fns: [{ f: pF, from: -3, to: 4 }],
      dots: [[-2, 0, "closed"], [1, 0, "closed"], [3, 0, "closed"], [0, 3, "closed"]],
      alt: "Graph of p. It comes up from the bottom left, crosses the x-axis at x = -2, rises to a high point near (-0.9, 9) at the top, falls to touch the x-axis at x = 1 from above, rises slightly to a high point near (2, 2) and then falls across the x-axis at x = 3 toward the bottom right. The y-intercept is (0, 3).",
    }) }] }],
  },
  "pce1-s2": {
    name: "A curve with five labeled points",
    label: "Graph",
    intro: R`The graph of the function $g$ is shown, with five labeled points $P$, $Q$, $R$, $S$, and $T$. The graph has a relative maximum at $Q$, a relative minimum at $S$, and its concavity changes at $R$.`,
    sources: [{ title: "", blocks: [{ svg: graph({
      x: [-4, 5.5], y: [-5, 3], step: 1, labelEvery: 1, xname: "x", yname: "y",
      fns: [{ f: cubF, from: -4, to: 5.5 }],
      dots: [-3, -1, 1, 3, 4.5].map((x) => [x, cubF(x), "closed"]),
      labels: [[-2.8, cubF(-3) - 0.1, "P"], [-0.8, cubF(-1) + 0.2, "Q"], [1.2, cubF(1) - 0.6, "R"], [3.0, cubF(3) - 0.55, "S"], [4.6, cubF(4.5) - 0.55, "T"]],
      alt: "Graph of g. It rises from P at the lower left to a high point Q, then falls through R, which is where the graph changes from concave down to concave up, down to a low point S, and then rises through T toward the upper right. P, Q, R, S, and T are at x = -3, -1, 1, 3, and 4.5.",
    }) }] }],
  },
  "pce1-s3": {
    name: "The graph of f and four candidate graphs",
    label: "Graph",
    intro: R`The graph of a function $f$ is shown. It is made of line segments joining $(-2, 0)$, $(0, 2)$, $(2, -1)$, and $(3, 1)$. Four other graphs, A through D, are also shown.`,
    sources: [
      { title: "The graph of f", blocks: [{ svg: graph({
        x: [-4, 6], y: [-3, 4], step: 1, labelEvery: 2, width: 250, height: 190, xname: "x", yname: "y",
        segments: poly(fPts), dots: [[-2, 0, "closed"], [3, 1, "closed"]],
        alt: "The graph of f: line segments from (-2, 0) up to (0, 2), down to (2, -1), and up to (3, 1).",
      }) }] },
      small([[-1, 1], [1, 2], [3, 0.5], [4, 1.5]], "Graph A", "Graph A. Line segments from (-1, 1) up to (1, 2), down to (3, 0.5), and up to (4, 1.5)."),
      small([[-1, 1], [1, 0], [3, 1.5], [4, 0.5]], "Graph B", "Graph B. Line segments from (-1, 1) down to (1, 0), up to (3, 1.5), and down to (4, 0.5)."),
      small([[-1, -0.5], [1, -1.5], [3, 0], [4, -1]], "Graph C", "Graph C. Line segments from (-1, -0.5) down to (1, -1.5), up to (3, 0), and down to (4, -1)."),
      small([[-3, 1], [-1, 0], [1, 1.5], [2, 0.5]], "Graph D", "Graph D. Line segments from (-3, 1) down to (-1, 0), up to (1, 1.5), and down to (2, 0.5)."),
    ],
  },
  "pce1-s4": {
    name: "A rational function graph",
    label: "Graph",
    intro: R`The graph of a rational function $r$ is shown. The dashed lines are its asymptotes. The graph passes through $(-1, 0)$ and $(0, -1)$.`,
    sources: [{ title: "", blocks: [{ svg: graph({
      x: [-7, 8], y: [-7, 8], step: 1, labelEvery: 2, xname: "x", yname: "y",
      fns: [{ f: rF, from: -7, to: 8 }],
      vlines: [{ x: 2 }], hlines: [{ y: 2 }],
      dots: [[-1, 0, "closed"], [0, -1, "closed"]],
      alt: "Graph of r with a vertical asymptote at x = 2 and a horizontal asymptote at y = 2. The left branch passes through (-1, 0) and (0, -1) and falls toward negative infinity as x approaches 2 from the left. The right branch comes down from positive infinity beside x = 2 and levels off toward y = 2 as x increases.",
    }) }] }],
  },
  "pce1-s5": {
    name: "A table of a polynomial function",
    label: "Table",
    intro: R`The table gives values of a polynomial function $f$ at equally spaced inputs.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$0$", "$1$", "$2$", "$3$", "$4$", "$5$"], rows: [["$f(x)$", "$3$", "$5$", "$11$", "$27$", "$59$", "$113$"]] } }] }],
  },
  "pce1-s6": {
    name: "A table of an exponential function",
    label: "Table",
    intro: R`The table gives values of an exponential function $h$.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$t$", "$1$", "$3$", "$5$"], rows: [["$h(t)$", "$6$", "$24$", "$96$"]] } }] }],
  },
  "pce1-s7": {
    name: "A logarithmic graph",
    label: "Graph",
    intro: R`The graph of a logarithmic function $g$ is shown. The dashed line is the vertical asymptote. The graph passes through $(-1, 0)$, $(1, 1)$, and $(5, 2)$.`,
    sources: [{ title: "", blocks: [{ svg: graph({
      x: [-5, 7], y: [-4, 4], step: 1, labelEvery: 1, xname: "x", yname: "y",
      fns: [{ f: gLog, from: -2.95, to: 7 }], vlines: [{ x: -3 }],
      dots: [[-1, 0, "closed"], [1, 1, "closed"], [5, 2, "closed"]],
      alt: "Graph of g with a vertical asymptote at x = -3. The curve rises from the bottom, beside the asymptote, through (-1, 0), (1, 1), and (5, 2), and keeps rising more and more slowly to the right.",
    }) }] }],
  },
  "pce1-s8": {
    name: "A semi-log plot",
    label: "Graph",
    intro: R`A quantity $y$ is measured at several values of $x$. The graph plots $x$ against $\log_{10} y$, and the points lie on a line.`,
    sources: [{ title: "", blocks: [{ svg: graph({
      x: [-1, 7], y: [0, 5], step: 1, labelEvery: 1, xname: "x", yname: "log y (base 10)",
      segments: [[0, 1, 6, 4]],
      dots: [[0, 1, "closed"], [2, 2, "closed"], [4, 3, "closed"], [6, 4, "closed"]],
      alt: "A line through four plotted points (0, 1), (2, 2), (4, 3), and (6, 4). The horizontal axis is x and the vertical axis is the base 10 logarithm of y. The line rises one unit for every two units to the right.",
    }) }] }],
  },
  "pce1-s9": {
    name: "A periodic graph and a horizontal line",
    label: "Graph",
    intro: R`The graph of a sinusoidal function $f$ for $0 \le x \le 8$ is shown, with the horizontal line $y = 2$.`,
    sources: [{ title: "", blocks: [{ svg: graph({
      x: [-0.5, 8.5], y: [-3, 5], step: 1, labelEvery: 1, xname: "x", yname: "y",
      fns: [{ f: wF, from: 0, to: 8 }], hlines: [{ y: 2 }],
      dots: [[0, -2, "closed"], [2, 4, "closed"], [4, -2, "closed"], [6, 4, "closed"], [8, -2, "closed"]],
      alt: "Graph of f on 0 to 8. It starts at its minimum (0, -2), rises to its maximum (2, 4), falls to the minimum (4, -2), rises to the maximum (6, 4), and falls to (8, -2). A dashed horizontal line at y = 2 crosses the graph twice in each cycle.",
    }) }] }],
  },
  "pce1-s10": {
    name: "Four graphs of sinusoids",
    label: "Graph",
    intro: R`Four graphs, A through D, are shown for $0 \le t \le 4$.`,
    sources: [
      smallS(sL, "Graph A", "Graph A. A wave with period 4 that starts at its maximum value 1 at t = 0, falls to its minimum -3 at t = 2, and returns to 1 at t = 4."),
      smallS(sU, "Graph B", "Graph B. A wave with period 4 that starts at its minimum value -1 at t = 0, rises to its maximum 3 at t = 2, and returns to -1 at t = 4."),
      smallS(sK, "Graph C", "Graph C. A wave with period 4 that starts at its minimum value -3 at t = 0, rises to its maximum 1 at t = 2, and returns to -3 at t = 4."),
      smallS(sP, "Graph D", "Graph D. A wave with period 2 and midline -1 that starts at its midline -1 at t = 0 and has maximum 1 and minimum -3, so it completes two full cycles on the interval."),
    ],
  },
  "pce1-s11": {
    name: "A tangent graph",
    label: "Graph",
    intro: R`The graph of a function $f$ is shown on $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$. The dashed lines are vertical asymptotes, and the graph passes through the origin and $\left(\dfrac{\pi}{12}, 2\right)$.`,
    sources: [{ title: "", blocks: [{ svg: G({
      x: [-1.75, 1.75], y: [-6, 6], step: { x: 1, y: 2 }, xname: "x", yname: "y", width: 400, height: 260,
      fns: [{ f: tanF, from: -PI / 2 + 0.005, to: -PI / 6 - 0.005 }, { f: tanF, from: -PI / 6 + 0.005, to: PI / 6 - 0.005 }, { f: tanF, from: PI / 6 + 0.005, to: PI / 2 - 0.005 }], vlines: [{ x: -PI / 6 }, { x: PI / 6 }, { x: -PI / 2 }, { x: PI / 2 }],
      dots: [[0, 0, "closed"], [PI / 12, 2, "closed"]],
      xt: [[-PI / 2, "-π/2"], [-PI / 6, "-π/6"], [PI / 6, "π/6"], [PI / 2, "π/2"]], yt: [[-4, "-4"], [-2, "-2"], [2, "2"], [4, "4"]],
      alt: "Graph of f with vertical asymptotes at x = -pi/2, -pi/6, pi/6, and pi/2. Between pi/6 and negative pi/6 the graph rises from the bottom to the top through the origin and through (pi/12, 2). The same shape repeats between pi/6 and pi/2 and between negative pi/2 and negative pi/6.",
    }) }] }],
  },
  "pce1-s12": {
    name: "A polar graph",
    label: "Graph",
    intro: R`The polar curve $r = 1 + 2\sin\theta$ for $0 \le \theta \le 2\pi$ is shown. The curve has a large loop and a smaller loop, and both loops pass through the pole.`,
    sources: [{ title: "", blocks: [{ svg: graph({
      x: [-2.5, 2.5], y: [-1.5, 3.5], step: 1, labelEvery: 1, xname: "x", yname: "y", width: 340, height: 300,
      segments: polar(limF),
      alt: "A limacon with an inner loop. The large loop passes through (1, 0), the top point (0, 3), and (-1, 0) and closes through the origin. The smaller loop lies inside the large loop, above the origin, and reaches up to the point (0, 1).",
    }) }] }],
  },
  "pce1-s13": {
    name: "Reservoir water level data",
    label: "Table",
    intro: R`The table gives the water level $h$, in inches, of a reservoir $t$ weeks after the start of a study.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$t$ (weeks)", "$0$", "$2$", "$4$", "$6$", "$8$", "$10$"], rows: [["$h$ (inches)", "$42.1$", "$38.0$", "$35.2$", "$36.9$", "$44.3$", "$60.1$"]] } }] }],
  },
  "pce1-s14": {
    name: "Practice time and score",
    label: "Table",
    intro: R`The table gives the score $y$ that a student earned on a skills test after $x$ hours of practice.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$ (hours)", "$1$", "$2$", "$4$", "$8$", "$16$"], rows: [["$y$ (points)", "$12$", "$26$", "$38$", "$52$", "$65$"]] } }] }],
  },
  "pce1-sf1": {
    name: "A rational function",
    label: "Free response",
    intro: R`Let $r$ be the function given by $r(x) = \dfrac{2x^{2} - 8x}{x^{2} - 2x - 3}$.`,
    sources: [{ title: "", blocks: [{ p: R`A graphing calculator is allowed on this question. Show the work that leads to each answer.` }] }],
  },
  "pce1-sf2": {
    name: "Air pressure and altitude",
    label: "Free response",
    intro: R`The air pressure $P(h)$, in kilopascals (kPa), at an altitude of $h$ kilometers above sea level is modeled by an exponential function $P(h) = a \cdot b^{h}$, where $a$ and $b$ are positive constants. Pressure readings at two altitudes are given in the table.`,
    sources: [{ title: "", blocks: [
      { table: { head: ["Altitude $h$ (km)", "$2$", "$6$"], rows: [["Pressure $P(h)$ (kPa)", "$78.4$", "$47.0$"]] } },
      { p: R`A graphing calculator is allowed on this question. Show the work that leads to each answer.` },
    ] }],
  },
  "pce1-sf3": {
    name: "A water wheel",
    label: "Free response",
    intro: R`A water wheel turns at a constant rate. The height $h(t)$, in meters, of the tip of one paddle above the surface of the water is a sinusoidal function of $t$, the number of seconds after a timer starts. The tip is at its greatest height, $7$ meters, when $t = 1$, and at its least height, $-1$ meter (below the surface), when $t = 7$. The wheel makes one full turn every $12$ seconds.`,
    sources: [{ title: "", blocks: [{ p: R`A calculator is not allowed on this question. Show the work that leads to each answer.` }] }],
  },
  "pce1-sf4": {
    name: "Symbolic manipulations",
    label: "Free response",
    intro: R`The three parts of this question are independent of each other.`,
    sources: [{ title: "", blocks: [{ p: R`A calculator is not allowed on this question. Show the work that leads to each answer.` }] }],
  },
};

const items = [
  // ===== Section I, Part A: no calculator =====
  { id: "pce1-m01", type: "mcq", skill: "u1", topic: "1.6", calc: false, difficulty: "easy", set: "pce1-s1",
    question: R`Which of the following could be an equation for $p$?`,
    choices: [R`$p(x) = -0.5(x + 2)(x - 1)^{2}(x - 3)$`, R`$p(x) = 0.5(x + 2)(x - 1)^{2}(x - 3)$`, R`$p(x) = -0.5(x + 2)^{2}(x - 1)(x - 3)$`, R`$p(x) = -0.5(x + 2)(x - 1)(x - 3)$`],
    why: [
      R`The graph falls at both ends, so the degree is even and the leading coefficient is negative. It touches the axis at $x = 1$, so $(x - 1)$ is squared, and it crosses at $-2$ and $3$. Also $p(0) = -0.5(2)(1)(-3) = 3$, which matches the $y$-intercept.`,
      R`The leading coefficient is positive, so both ends would rise. Also $p(0) = 0.5(2)(1)(-3) = -3$, not $3$.`,
      R`The squared factor is at $x = -2$, so the graph would touch the axis there and cross at $x = 1$. The graph crosses at $-2$ and touches at $1$.`,
      R`This has degree $3$ with a negative leading coefficient, so the ends would go in opposite directions, and the graph would cross the axis at $x = 1$.`,
    ], answer: 0 },
  { id: "pce1-m02", type: "mcq", skill: "u1", topic: "1.2", calc: false, difficulty: "easy", set: "pce1-s2",
    question: R`On which interval is $g$ increasing and the rate of change of $g$ also increasing?`,
    choices: [R`From $S$ to $T$`, R`From $P$ to $Q$`, R`From $Q$ to $R$`, R`From $R$ to $S$`],
    why: [
      R`From $S$ to $T$ the graph rises, so $g$ is increasing, and it is concave up (to the right of $R$), so its rate of change is increasing.`,
      R`From $P$ to $Q$ the graph rises, but it is concave down there, so the rate of change is decreasing.`,
      R`From $Q$ to $R$ the graph falls and is concave down, so $g$ is decreasing and its rate of change is decreasing.`,
      R`From $R$ to $S$ the graph is concave up, so the rate of change is increasing, but the graph falls, so $g$ is decreasing.`,
    ], answer: 0 },
  { id: "pce1-m03", type: "mcq", skill: "u1", topic: "1.5", calc: false, difficulty: "moderate",
    question: R`A polynomial $p$ of degree $4$ has real coefficients and leading coefficient $1$. Three of its zeros are $3$, $-1$, and $1 + 2i$. What is $p(0)$?`,
    choices: [R`$-15$`, R`$15$`, R`$-3$`, R`$5$`],
    why: [
      R`Complex zeros of a real polynomial come in conjugate pairs, so $1 - 2i$ is also a zero. Then $p(x) = (x - 3)(x + 1)(x^{2} - 2x + 5)$ and $p(0) = (-3)(1)(5) = -15$.`,
      R`This drops the sign of the factor $(x - 3)$ at $x = 0$. Each factor $(x - a)$ gives $-a$ at $x = 0$, and $(-3)(1)(5) = -15$.`,
      R`This leaves out the conjugate pair. Without $x^{2} - 2x + 5$ the polynomial would not have degree $4$ or real coefficients.`,
      R`This uses only the conjugate pair factor, $x^{2} - 2x + 5$, at $x = 0$ and ignores the real zeros.`,
    ], answer: 0 },
  { id: "pce1-m04", type: "mcq", skill: "u1", topic: "1.10", calc: false, difficulty: "easy",
    stem: R`Let $r(x) = \dfrac{x^{2} - x - 6}{x^{2} - 2x - 3}$.`,
    question: R`What is $\displaystyle \lim_{x \to 3} r(x)$?`,
    choices: [R`$\dfrac{5}{4}$`, R`The limit does not exist.`, R`$0$`, R`$1$`],
    why: [
      R`Factor: $r(x) = \dfrac{(x - 3)(x + 2)}{(x - 3)(x + 1)} = \dfrac{x + 2}{x + 1}$ for $x \neq 3$. The common factor leaves a hole at $x = 3$, and the limit is $\dfrac{3 + 2}{3 + 1} = \dfrac{5}{4}$.`,
      R`A zero of the denominator at $x = 3$ does not always give an asymptote. The factor $(x - 3)$ also divides the numerator, so there is a hole and the limit exists.`,
      R`The numerator is zero at $x = 3$, but so is the denominator, and the quotient of the remaining factors is not zero.`,
      R`This divides the leading coefficients, $\dfrac{1}{1}$. That gives the limit as $x$ grows without bound, not at $x = 3$.`,
    ], answer: 0 },
  { id: "pce1-m05", type: "mcq", skill: "u1", topic: "1.12", calc: false, difficulty: "difficult", set: "pce1-s3",
    question: R`Which graph is the graph of $y = -\dfrac{1}{2}f(x - 1) + 1$?`,
    choices: ["Graph B", "Graph A", "Graph C", "Graph D"],
    why: [
      R`Each point $(x, y)$ on $f$ moves to $\left(x + 1, -\dfrac{1}{2}y + 1\right)$. The vertices become $(-1, 1)$, $(1, 0)$, $(3, 1.5)$, and $(4, 0.5)$, which is Graph B.`,
      R`Graph A leaves out the reflection: its vertices are $\left(x + 1, \dfrac{1}{2}y + 1\right)$, so the graph rises where $f$ rises.`,
      R`Graph C applies the shift before the reflection and the scaling, $-\dfrac{1}{2}\bigl(f(x - 1) + 1\bigr)$, which puts the vertical shift at $-\dfrac{1}{2}$ instead of $1$.`,
      R`Graph D shifts the graph left by $1$, which is $f(x + 1)$, instead of right by $1$.`,
    ], answer: 0 },
  { id: "pce1-m06", type: "mcq", skill: "u1", topic: "1.9", calc: false, difficulty: "easy", set: "pce1-s4",
    question: R`Which of the following could be an equation for $r$?`,
    choices: [R`$r(x) = \dfrac{2x + 2}{x - 2}$`, R`$r(x) = \dfrac{2(x + 1)}{x + 2}$`, R`$r(x) = \dfrac{x - 2}{2(x + 1)}$`, R`$r(x) = \dfrac{2(x - 1)}{x - 2}$`],
    why: [
      R`The vertical asymptote $x = 2$ comes from the denominator $x - 2$. The horizontal asymptote $y = 2$ is the ratio of the leading coefficients, $\dfrac{2}{1}$. The numerator is zero at $x = -1$, and $r(0) = \dfrac{2}{-2} = -1$.`,
      R`The denominator $x + 2$ puts the vertical asymptote at $x = -2$, and $r(0) = 1$, not $-1$.`,
      R`This is the reciprocal. Its horizontal asymptote is $y = \dfrac{1}{2}$, and its vertical asymptote is $x = -1$.`,
      R`The numerator $2x - 2$ is zero at $x = 1$, so the graph would pass through $(1, 0)$, not $(-1, 0)$.`,
    ], answer: 0 },
  { id: "pce1-m07", type: "mcq", skill: "u1", topic: "1.4", calc: false, difficulty: "moderate", set: "pce1-s5",
    question: R`What is the least possible degree of $f$?`,
    choices: ["3", "2", "4", "5"],
    why: [
      R`The first differences are $2, 6, 16, 32, 54$, the second differences are $4, 10, 16, 22$, and the third differences are $6, 6, 6$. For equally spaced inputs, constant third differences mean a cubic.`,
      R`The second differences are not constant, so the data do not come from a quadratic.`,
      R`The third differences are already constant, so a degree $4$ polynomial is not needed.`,
      R`This counts the number of intervals between the six inputs. The degree comes from the pattern of differences, not the number of data points.`,
    ], answer: 0 },
  { id: "pce1-m08", type: "mcq", skill: "u1", topic: "1.8", calc: false, difficulty: "difficult",
    question: R`For which values of $x$ is $\dfrac{(x - 4)^{2}(x + 1)}{x - 2} \le 0$?`,
    choices: [R`$[-1, 2) \cup \{4\}$`, R`$[-1, 2)$`, R`$[-1, 2] \cup \{4\}$`, R`$(-\infty, -1] \cup (2, \infty)$`],
    why: [
      R`The sign of the expression is the sign of $\dfrac{x + 1}{x - 2}$, except at $x = 4$. That quotient is negative on $(-1, 2)$ and zero at $x = -1$. The factor $(x - 4)^{2}$ never changes the sign but makes the expression zero at $x = 4$. The expression is undefined at $x = 2$. The solution set is $[-1, 2) \cup \{4\}$.`,
      R`This leaves out $x = 4$, where the numerator is zero, so the expression equals $0$ and satisfies $\le 0$.`,
      R`This includes $x = 2$, where the denominator is zero and the expression is undefined.`,
      R`This is where the expression is positive, $x < -1$ and $x > 2$, with $x = -1$ added. It reverses the inequality.`,
    ], answer: 0 },
  { id: "pce1-m09", type: "mcq", skill: "u1", topic: "1.3", calc: false, difficulty: "easy",
    question: R`The quadratic function $q$ satisfies $q(1) = q(7)$. The average rate of change of $q$ over the interval $[1, 3]$ is $-4$. What is the average rate of change of $q$ over the interval $[3, 7]$?`,
    choices: ["$2$", "$-2$", "$10$", "$-4$"],
    why: [
      R`Since $q(1) = q(7)$, the axis of symmetry is $x = 4$, so $q(x) = a(x - 4)^{2} + k$. On $[x_1, x_2]$ the average rate of change is $a(x_1 + x_2 - 8)$. On $[1, 3]$ it is $-4a = -4$, so $a = 1$. On $[3, 7]$ it is $1 \cdot (10 - 8) = 2$.`,
      R`This has the right size but the wrong sign. The graph is concave up and moves toward the right of the vertex, so the average rate of change on $[3, 7]$ is positive.`,
      R`This adds the endpoints, $3 + 7$. The average rate of change is $a(x_1 + x_2 - 8)$, not the sum of the endpoints.`,
      R`This repeats the average rate of change on $[1, 3]$. A quadratic has different average rates of change on different intervals.`,
    ], answer: 0 },
  { id: "pce1-m10", type: "mcq", skill: "u1", topic: "1.11", calc: false, difficulty: "easy",
    question: R`Which of the following is equivalent to $\dfrac{2x^{2} - 3x - 5}{x - 3}$ for $x \neq 3$?`,
    choices: [R`$2x + 3 + \dfrac{4}{x - 3}$`, R`$2x + 3 - \dfrac{4}{x - 3}$`, R`$2x + 3$`, R`$2x - 3 + \dfrac{4}{x - 3}$`],
    why: [
      R`Dividing, $2x^{2} - 3x - 5 = (x - 3)(2x + 3) + 4$, so the quotient is $2x + 3$ with remainder $4$, which gives $2x + 3 + \dfrac{4}{x - 3}$.`,
      R`The remainder is $+4$, since $(x - 3)(2x + 3) = 2x^{2} - 3x - 9$ and $-9 + 4 = -5$. The sign of the remainder term was changed.`,
      R`This drops the remainder. $(x - 3)(2x + 3) = 2x^{2} - 3x - 9$, which is not the numerator.`,
      R`The quotient is $2x + 3$. A quotient of $2x - 3$ would give $(x - 3)(2x - 3) = 2x^{2} - 9x + 9$.`,
    ], answer: 0 },
  { id: "pce1-m11", type: "mcq", skill: "u2", topic: "2.1", calc: false, difficulty: "easy",
    question: R`An arithmetic sequence has $a_5 = 17$ and $a_9 = 29$. Which of the following gives $a_n$ for $n \ge 1$?`,
    choices: [R`$a_n = 3n + 2$`, R`$a_n = 17 + 3(n - 1)$`, R`$a_n = 3n + 17$`, R`$a_n = 29 + 3(n - 1)$`],
    why: [
      R`The common difference is $\dfrac{29 - 17}{9 - 5} = 3$. Then $a_n = a_5 + 3(n - 5) = 17 + 3n - 15 = 3n + 2$. Check: $a_5 = 17$ and $a_9 = 29$.`,
      R`This starts the sequence at $a_1 = 17$, but $17$ is the fifth term.`,
      R`This uses $a_0 = 17$, so it shifts every term. With this formula $a_5 = 32$, not $17$.`,
      R`This starts the sequence at $a_1 = 29$, but $29$ is the ninth term.`,
    ], answer: 0 },
  { id: "pce1-m12", type: "mcq", skill: "u2", topic: "2.2", calc: false, difficulty: "moderate", set: "pce1-s6",
    question: R`What is $h(6)$?`,
    choices: ["$192$", "$384$", "$132$", "$105$"],
    why: [
      R`Over each increase of $2$ in $t$, the output is multiplied by $4$, so the output is multiplied by $2$ for each increase of $1$ (since $b^{2} = 4$ and $b > 0$). Then $h(6) = 96 \cdot 2 = 192$.`,
      R`This multiplies by $4$, the factor for an increase of $2$ in $t$, but $t$ increases by $1$ from $5$ to $6$.`,
      R`This treats $h$ as linear. The average rate of change from $t = 3$ to $t = 5$ is $\dfrac{96 - 24}{2} = 36$, and $96 + 36 = 132$.`,
      R`This uses the average rate of change from $t = 1$ to $t = 3$, $\dfrac{24 - 6}{2} = 9$, and adds it to $96$. The table shows growth by a constant factor, not by a constant amount.`,
    ], answer: 0 },
  { id: "pce1-m13", type: "mcq", skill: "u2", topic: "2.4", calc: false, difficulty: "easy",
    question: R`A radioactive sample has mass $M(t) = 80\left(\dfrac{1}{2}\right)^{t/6}$ grams after $t$ days. What is the mass of the sample after $15$ days?`,
    choices: [R`$10\sqrt{2}$ grams`, R`$20\sqrt{2}$ grams`, R`$20$ grams`, R`$5\sqrt{2}$ grams`],
    why: [
      R`$M(15) = 80\left(\dfrac{1}{2}\right)^{5/2} = \dfrac{80}{2^{5/2}} = \dfrac{80}{4\sqrt{2}} = \dfrac{20}{\sqrt{2}} = 10\sqrt{2}$.`,
      R`This takes $2^{5/2}$ to be $2\sqrt{2}$, but $2^{5/2} = 2^{2} \cdot 2^{1/2} = 4\sqrt{2}$.`,
      R`This rounds the exponent $\dfrac{15}{6} = 2.5$ down to $2$, so $\dfrac{80}{4} = 20$.`,
      R`This takes $2^{5/2}$ to be $8\sqrt{2}$, which is $2^{7/2}$.`,
    ], answer: 0 },
  { id: "pce1-m14", type: "mcq", skill: "u2", topic: "2.9", calc: false, difficulty: "easy",
    question: R`Let $\log_5 x = a$ and $\log_5 y = b$. Which of the following equals $\log_5\left(\dfrac{25x^{3}}{\sqrt{y}}\right)$?`,
    choices: [R`$2 + 3a - \dfrac{b}{2}$`, R`$25 + 3a - \dfrac{b}{2}$`, R`$2 + 3a + \dfrac{b}{2}$`, R`$2 + 3a - \sqrt{b}$`],
    why: [
      R`$\log_5 25 = 2$, $\log_5 x^{3} = 3a$, and $\log_5 \sqrt{y} = \dfrac{1}{2}\log_5 y = \dfrac{b}{2}$. A quotient becomes a difference, so the result is $2 + 3a - \dfrac{b}{2}$.`,
      R`This leaves $25$ as a constant, but $\log_5 25 = 2$.`,
      R`A quotient becomes a difference of logarithms, so the term for $\sqrt{y}$ is subtracted.`,
      R`The logarithm of a square root is one half of the logarithm, $\dfrac{b}{2}$, not the square root of $b$.`,
    ], answer: 0 },
  { id: "pce1-m15", type: "mcq", skill: "u2", topic: "2.10", calc: false, difficulty: "moderate",
    question: R`The function $f$ is given by $f(x) = 5 + 2^{x - 3}$. Which of the following is $f^{-1}(x)$?`,
    choices: [R`$\log_2(x - 5) + 3$`, R`$\log_2(x - 5) - 3$`, R`$\log_2(x - 8)$`, R`$\log_2(x + 3) - 5$`],
    why: [
      R`Set $y = 5 + 2^{x - 3}$ and interchange: $x = 5 + 2^{y - 3}$. Then $2^{y - 3} = x - 5$, so $y - 3 = \log_2(x - 5)$ and $y = \log_2(x - 5) + 3$.`,
      R`This subtracts the horizontal shift instead of adding it. From $y - 3 = \log_2(x - 5)$ the $3$ moves to the other side with a plus sign.`,
      R`This subtracts $5$ and $3$ inside the logarithm, which treats the shifts as if they were applied to the input.`,
      R`This undoes the shifts in the wrong order and with the wrong signs, and puts $+3$ inside the logarithm.`,
    ], answer: 0 },
  { id: "pce1-m16", type: "mcq", skill: "u2", topic: "2.11", calc: false, difficulty: "easy", set: "pce1-s7",
    question: R`Which of the following could be an equation for $g$?`,
    choices: [R`$g(x) = \log_2(x + 3) - 1$`, R`$g(x) = \log_2(x - 3) - 1$`, R`$g(x) = \log_2(x + 3) + 1$`, R`$g(x) = \log_2(x - 1) + 3$`],
    why: [
      R`The vertical asymptote $x = -3$ gives $\log_2(x + 3)$. Then $g(-1) = \log_2 2 - 1 = 0$, $g(1) = \log_2 4 - 1 = 1$, and $g(5) = \log_2 8 - 1 = 2$, all matching the graph.`,
      R`The asymptote of this graph would be $x = 3$, not $x = -3$.`,
      R`The asymptote is correct, but $g(-1) = \log_2 2 + 1 = 2$, not $0$.`,
      R`The asymptote of this graph would be $x = 1$, and the graph does not pass through $(-1, 0)$.`,
    ], answer: 0 },
  { id: "pce1-m17", type: "mcq", skill: "u2", topic: "2.13", calc: false, difficulty: "difficult",
    question: R`What are all real solutions of $9^{x} - 4 \cdot 3^{x} - 21 = 0$?`,
    choices: [R`$\log_3 7$`, R`$\log_3 7$ and $-1$`, R`$7$ and $-3$`, R`$\dfrac{\ln 3}{\ln 7}$`],
    why: [
      R`Let $u = 3^{x}$. Then $u^{2} - 4u - 21 = (u - 7)(u + 3) = 0$, so $u = 7$ or $u = -3$. Since $3^{x} > 0$, only $3^{x} = 7$ works, and $x = \log_3 7$.`,
      R`This solves $3^{x} = -3$ as $x = -1$. An exponential function with base $3$ is never negative.`,
      R`This gives the values of $u = 3^{x}$ as if they were the values of $x$.`,
      R`This reverses the base and the argument. $3^{x} = 7$ gives $x = \log_3 7$.`,
    ], answer: 0 },
  { id: "pce1-m18", type: "mcq", skill: "u2", topic: "2.15", calc: false, difficulty: "moderate", set: "pce1-s8",
    question: R`Which of the following equations relates $y$ and $x$?`,
    choices: [R`$y = 10\left(\sqrt{10}\right)^{x}$`, R`$y = 10 + 0.5x$`, R`$y = 10(0.5)^{x}$`, R`$y = 0.5 \cdot 10^{x}$`],
    why: [
      R`The line has $y$-intercept $1$ and slope $\dfrac{1}{2}$, so $\log y = 1 + 0.5x$. Then $y = 10^{1 + 0.5x} = 10 \cdot 10^{0.5x} = 10\left(\sqrt{10}\right)^{x}$.`,
      R`This treats the plotted line as the graph of $y$ itself. The vertical axis shows $\log y$, so the relationship between $y$ and $x$ is exponential.`,
      R`This uses the slope $0.5$ as the base. The slope of the line is the exponent of $10$ per unit of $x$, so the base of $y$ is $10^{0.5}$.`,
      R`This gives $\log y = \log 0.5 + x \approx -0.30 + x$, a line with slope $1$ and intercept $-0.30$. The plotted line has intercept $1$ and slope $0.5$.`,
    ], answer: 0 },
  { id: "pce1-m19", type: "mcq", skill: "u2", topic: "2.7", calc: false, difficulty: "difficult",
    question: R`Let $f(x) = \sqrt{4 - x^{2}}$ and $g(x) = \log_2 x$. What is the domain of $f(g(x))$?`,
    choices: [R`$\dfrac{1}{4} \le x \le 4$`, R`$-2 \le x \le 2$`, R`$0 < x \le 4$`, R`$0 < x \le 2$`],
    why: [
      R`$g(x)$ is defined for $x > 0$, and $f$ needs $4 - (\log_2 x)^{2} \ge 0$, which means $-2 \le \log_2 x \le 2$. Then $\dfrac{1}{4} \le x \le 4$.`,
      R`This is the domain of $f$. The inputs of $f(g(x))$ are values of $x$ for which $g(x)$ lies in the domain of $f$, and $x$ must also be positive.`,
      R`This keeps $\log_2 x \le 2$ but ignores $\log_2 x \ge -2$, which fails for $0 < x < \dfrac{1}{4}$.`,
      R`This uses $x \le 2$, the upper bound on $x$ from the domain of $f$, instead of the upper bound on $\log_2 x$.`,
    ], answer: 0 },
  { id: "pce1-m20", type: "mcq", skill: "u3", topic: "3.2", calc: false, difficulty: "easy",
    question: R`The angle $\theta$ is in standard position with $\pi < \theta < \dfrac{3\pi}{2}$ and $\cos\theta = -\dfrac{3}{5}$. What is $\tan\theta$?`,
    choices: [R`$\dfrac{4}{3}$`, R`$-\dfrac{4}{3}$`, R`$\dfrac{3}{4}$`, R`$-\dfrac{3}{4}$`],
    why: [
      R`In Quadrant III both sine and cosine are negative. With $\cos\theta = -\dfrac{3}{5}$, $\sin\theta = -\sqrt{1 - \dfrac{9}{25}} = -\dfrac{4}{5}$, so $\tan\theta = \dfrac{-4/5}{-3/5} = \dfrac{4}{3}$.`,
      R`This takes $\sin\theta$ to be $+\dfrac{4}{5}$. In Quadrant III both sine and cosine are negative, so the tangent is positive.`,
      R`This is $\dfrac{\cos\theta}{\sin\theta}$, the cotangent, not the tangent.`,
      R`This is the cotangent with the sign of $\sin\theta$ taken as positive.`,
    ], answer: 0 },
  { id: "pce1-m21", type: "mcq", skill: "u3", topic: "3.4", calc: false, difficulty: "easy", set: "pce1-s9",
    question: R`How many solutions does the equation $f(x) = 2$ have on the interval $0 < x < 8$?`,
    choices: ["$4$", "$2$", "$3$", "$8$"],
    why: [
      R`The function $f$ has period $4$, so $0 < x < 8$ covers two full cycles. In each cycle the graph rises above $y = 2$ and comes back, crossing the line twice. So there are $2 \cdot 2 = 4$ solutions.`,
      R`This counts the crossings in one cycle only. The interval contains two cycles.`,
      R`This treats the line as tangent to the graph at one point. The maximum is $4$, so the line crosses twice in each cycle.`,
      R`This takes the number of units in the interval as the number of solutions.`,
    ], answer: 0 },
  { id: "pce1-m22", type: "mcq", skill: "u3", topic: "3.6", calc: false, difficulty: "moderate", set: "pce1-s10",
    question: R`Which graph is the graph of $g(t) = 2\sin\left(\dfrac{\pi}{2}(t - 1)\right) - 1$ for $0 \le t \le 4$?`,
    choices: ["Graph C", "Graph A", "Graph B", "Graph D"],
    why: [
      R`The amplitude is $2$, the midline is $y = -1$, and the period is $\dfrac{2\pi}{\pi/2} = 4$. The graph is the sine curve shifted right $1$, so it crosses the midline going up at $t = 1$. At $t = 0$, $g(0) = 2\sin\left(-\dfrac{\pi}{2}\right) - 1 = -3$, the minimum, so the maximum $1$ is at $t = 2$. This is Graph C.`,
      R`Graph A has its maximum at $t = 0$. That is the graph of $2\sin\left(\dfrac{\pi}{2}(t + 1)\right) - 1$, shifted left by $1$ instead of right.`,
      R`Graph B has midline $y = 1$. That is the graph of $2\sin\left(\dfrac{\pi}{2}(t - 1)\right) + 1$, with the wrong vertical shift.`,
      R`Graph D has period $2$. That is the graph of $2\sin\bigl(\pi(t - 1)\bigr) - 1$, which uses $b = \pi$ instead of $\dfrac{\pi}{2}$.`,
    ], answer: 0 },
  { id: "pce1-m23", type: "mcq", skill: "u3", topic: "3.8", calc: false, difficulty: "easy", set: "pce1-s11",
    question: R`Which of the following could be an equation for $f$?`,
    choices: [R`$f(x) = 2\tan(3x)$`, R`$f(x) = 2\tan\left(\dfrac{x}{3}\right)$`, R`$f(x) = 3\tan\left(2x\right)$`, R`$f(x) = 2\tan\left(6x\right)$`],
    why: [
      R`The period of $a\tan(bx)$ is $\dfrac{\pi}{b}$. The asymptotes at $\pm\dfrac{\pi}{6}$ are $\dfrac{\pi}{3}$ apart, so $b = 3$. The point $\left(\dfrac{\pi}{12}, 2\right)$ gives $a\tan\dfrac{\pi}{4} = a = 2$.`,
      R`With $b = \dfrac{1}{3}$ the period is $3\pi$, so the asymptotes would be at $\pm\dfrac{3\pi}{2}$.`,
      R`With $b = 2$ the asymptotes would be at $\pm\dfrac{\pi}{4}$, and $f\left(\dfrac{\pi}{12}\right) = 3\tan\dfrac{\pi}{6} \ne 2$.`,
      R`With $b = 6$ the asymptotes would be at $\pm\dfrac{\pi}{12}$, so the graph would not pass through $\left(\dfrac{\pi}{12}, 2\right)$.`,
    ], answer: 0 },
  { id: "pce1-m24", type: "mcq", skill: "u3", topic: "3.9", calc: false, difficulty: "moderate",
    question: R`What is the value of $\tan\left(\sin^{-1}\left(-\dfrac{3}{5}\right)\right)$?`,
    choices: [R`$-\dfrac{3}{4}$`, R`$\dfrac{3}{4}$`, R`$-\dfrac{3}{5}$`, R`$-\dfrac{4}{3}$`],
    why: [
      R`The angle $\theta = \sin^{-1}\left(-\dfrac{3}{5}\right)$ is in $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ with $\sin\theta = -\dfrac{3}{5}$, so it is in Quadrant IV and $\cos\theta = \dfrac{4}{5}$. Then $\tan\theta = \dfrac{-3/5}{4/5} = -\dfrac{3}{4}$.`,
      R`This drops the sign. The inverse sine of a negative number is an angle in Quadrant IV, where tangent is negative.`,
      R`This gives the sine, not the tangent. The adjacent side of the reference triangle is $4$.`,
      R`This divides the adjacent side by the opposite side, which is the cotangent.`,
    ], answer: 0 },
  { id: "pce1-m25", type: "mcq", skill: "u3", topic: "3.10", calc: false, difficulty: "difficult",
    question: R`For $0 \le x < 2\pi$, which of the following is the solution set of $2\cos^{2}x + \cos x - 1 < 0$?`,
    choices: [R`$\left(\dfrac{\pi}{3}, \pi\right) \cup \left(\pi, \dfrac{5\pi}{3}\right)$`, R`$\left(\dfrac{\pi}{3}, \dfrac{5\pi}{3}\right)$`, R`$\left[0, \dfrac{\pi}{3}\right) \cup \left(\dfrac{5\pi}{3}, 2\pi\right)$`, R`$\left(\dfrac{2\pi}{3}, \dfrac{4\pi}{3}\right)$`],
    why: [
      R`Factor: $(2\cos x - 1)(\cos x + 1) < 0$, which holds when $-1 < \cos x < \dfrac{1}{2}$. $\cos x < \dfrac{1}{2}$ on $\left(\dfrac{\pi}{3}, \dfrac{5\pi}{3}\right)$, and $\cos x = -1$ at $x = \pi$, which must be removed.`,
      R`This leaves in $x = \pi$, where $\cos x = -1$ and the expression equals $0$, not a negative number.`,
      R`This is where $\cos x > \dfrac{1}{2}$, so the expression is positive there.`,
      R`This is where $\cos x < -\dfrac{1}{2}$. It ignores the factor $2\cos x - 1$, whose zero is at $\cos x = \dfrac{1}{2}$.`,
    ], answer: 0 },
  { id: "pce1-m26", type: "mcq", skill: "u3", topic: "3.12", calc: false, difficulty: "moderate",
    question: R`For all $x$ at which both sides are defined, $\sin x \tan x + \cos x$ is equivalent to which of the following?`,
    choices: [R`$\sec x$`, R`$1$`, R`$2\cos x$`, R`$\csc x$`],
    why: [
      R`$\sin x \tan x + \cos x = \dfrac{\sin^{2}x}{\cos x} + \dfrac{\cos^{2}x}{\cos x} = \dfrac{1}{\cos x} = \sec x$.`,
      R`This uses $\sin^{2}x + \cos^{2}x = 1$ but forgets that the sum is divided by $\cos x$.`,
      R`This replaces $\tan x$ with $\dfrac{\cos x}{\sin x}$, which is $\cot x$. Then $\sin x \cot x = \cos x$.`,
      R`The Pythagorean identity gives $\dfrac{1}{\cos x}$, the secant. The cosecant is $\dfrac{1}{\sin x}$.`,
    ], answer: 0 },
  { id: "pce1-m27", type: "mcq", skill: "u3", topic: "3.13", calc: false, difficulty: "easy",
    question: R`A point has polar coordinates $\left(-4, \dfrac{5\pi}{6}\right)$. What are its rectangular coordinates?`,
    choices: [R`$\left(2\sqrt{3}, -2\right)$`, R`$\left(-2\sqrt{3}, 2\right)$`, R`$\left(-2\sqrt{3}, -2\right)$`, R`$\left(-2, -2\sqrt{3}\right)$`],
    why: [
      R`$x = r\cos\theta = -4\cos\dfrac{5\pi}{6} = -4\left(-\dfrac{\sqrt{3}}{2}\right) = 2\sqrt{3}$ and $y = r\sin\theta = -4\sin\dfrac{5\pi}{6} = -4\left(\dfrac{1}{2}\right) = -2$.`,
      R`This uses $r = 4$. A negative $r$ places the point on the opposite side of the pole.`,
      R`This uses $r = -4$ but takes $\cos\dfrac{5\pi}{6}$ to be $+\dfrac{\sqrt{3}}{2}$, which gives the wrong sign for $x$.`,
      R`This swaps the roles of sine and cosine ($x = r\sin\theta$, $y = r\cos\theta$) and takes $\cos\dfrac{5\pi}{6}$ to be positive.`,
    ], answer: 0 },
  { id: "pce1-m28", type: "mcq", skill: "u3", topic: "3.14", calc: false, difficulty: "difficult", set: "pce1-s12",
    question: R`For $0 \le \theta \le 2\pi$, which interval of $\theta$ traces the smaller loop?`,
    choices: [R`$\dfrac{7\pi}{6} \le \theta \le \dfrac{11\pi}{6}$`, R`$\pi \le \theta \le 2\pi$`, R`$\dfrac{\pi}{6} \le \theta \le \dfrac{5\pi}{6}$`, R`$0 \le \theta \le \pi$`],
    why: [
      R`The curve passes through the pole when $1 + 2\sin\theta = 0$, which is $\sin\theta = -\dfrac{1}{2}$, at $\theta = \dfrac{7\pi}{6}$ and $\dfrac{11\pi}{6}$. Between those angles $r < 0$, so the points are plotted opposite the angle, above the pole, and form the smaller loop.`,
      R`This is where $\sin\theta < 0$. For $\pi < \theta < \dfrac{7\pi}{6}$ the value of $r$ is still positive, so the curve is still on the large loop.`,
      R`This is where $\sin\theta > \dfrac{1}{2}$, the angles where $r > 2$, near the top of the large loop.`,
      R`This is where $\sin\theta \ge 0$, so $r \ge 1$ and the curve is on the large loop.`,
    ], answer: 0 },

  // ===== Section I, Part B: graphing calculator =====
  { id: "pce1-m29", type: "mcq", skill: "u1", topic: "1.4", calc: true, difficulty: "easy",
    question: R`The polynomial function $p$ is given by $p(x) = x^{4} - 3x^{3} - x^{2} + 6x - 1$. What is the greatest real zero of $p$?`,
    choices: ["$2.508$", "$1.680$", "$0.174$", "$-1.362$"],
    why: [
      R`Graph $y = p(x)$ and find where it crosses the $x$-axis. The real zeros are about $-1.362$, $0.174$, $1.680$, and $2.508$, so the greatest is $2.508$.`,
      R`This is the second zero from the right. The graph crosses the axis once more at a larger value of $x$.`,
      R`This is the second zero from the left, not the greatest.`,
      R`This is the least zero.`,
    ], answer: 0 },
  { id: "pce1-m30", type: "mcq", skill: "u1", topic: "1.14", calc: true, difficulty: "moderate", set: "pce1-s13",
    question: R`A cubic regression model $h(t)$ is fit to the data. According to the model, what is the water level, in inches, when $t = 7$?`,
    choices: ["$39.658$", "$41.125$", "$45.927$", "$44.895$"],
    why: [
      R`Enter the data and find the cubic regression, $h(t) \approx 0.0453t^{3} - 0.0525t^{2} - 2.2034t + 42.1317$. Then $h(7) \approx 39.658$.`,
      R`This uses quadratic regression. The data decrease and then increase with a change of concavity, which a quadratic cannot describe as well.`,
      R`This uses linear regression, which ignores the turning point in the data.`,
      R`This uses exponential regression, which cannot decrease and then increase.`,
    ], answer: 0 },
  { id: "pce1-m31", type: "mcq", skill: "u1", topic: "1.14", calc: true, difficulty: "difficult",
    stem: R`A closed cylindrical can holds $500$ cubic centimeters. For a can with base radius $r$ centimeters, the total surface area is $S(r) = 2\pi r^{2} + \dfrac{1000}{r}$ square centimeters.`,
    question: R`What is the height of the can, in centimeters, that has the least surface area?`,
    choices: ["$8.603$", "$4.301$", "$348.734$", "$17.205$"],
    why: [
      R`Graph $S$ and find its minimum, at $r \approx 4.301$. The volume is $\pi r^{2}h = 500$, so $h = \dfrac{500}{\pi(4.301)^{2}} \approx 8.603$.`,
      R`This is the radius that minimizes the surface area, not the height.`,
      R`This is the least surface area itself, in square centimeters.`,
      R`This divides $1000$ instead of $500$ by $\pi r^{2}$. The volume of the can is $500$ cubic centimeters.`,
    ], answer: 0 },
  { id: "pce1-m32", type: "mcq", skill: "u2", topic: "2.13", calc: true, difficulty: "easy",
    question: R`A video channel has $1200$ subscribers and gains $3.5\%$ more subscribers each week. If the number of subscribers is modeled by $S(t) = 1200(1.035)^{t}$, where $t$ is in weeks, for what value of $t$ does the model give $3000$ subscribers?`,
    choices: ["$26.635$", "$42.857$", "$3.053$", "$71.429$"],
    why: [
      R`The model is $1200(1.035)^{t}$. Solve $1200(1.035)^{t} = 3000$: $t = \dfrac{\ln 2.5}{\ln 1.035} \approx 26.635$.`,
      R`This treats the growth as linear, $42$ more subscribers per week: $\dfrac{3000 - 1200}{42} \approx 42.857$.`,
      R`This uses $1.35$ as the weekly factor. A $3.5\%$ increase is multiplication by $1.035$.`,
      R`This divides $2.5$ by $0.035$, which skips the logarithms.`,
    ], answer: 0 },
  { id: "pce1-m33", type: "mcq", skill: "u2", topic: "2.14", calc: true, difficulty: "moderate", set: "pce1-s14",
    question: R`A logarithmic regression model $y = a + b\ln x$ is fit to the data. According to the model, what score is expected after $10$ hours of practice?`,
    choices: ["$56.049$", "$202.636$", "$50.741$", "$46.702$"],
    why: [
      R`Logarithmic regression gives $y \approx 12.200 + 19.044\ln x$. Then $y(10) \approx 12.200 + 19.044(2.3026) \approx 56.049$.`,
      R`This puts $x = 10$ into $a + bx$ instead of $a + b\ln x$.`,
      R`This uses linear regression, which does not describe data that increase by smaller amounts as $x$ grows.`,
      R`This uses exponential regression, which would curve upward instead of flattening.`,
    ], answer: 0 },
  { id: "pce1-m34", type: "mcq", skill: "u2", topic: "2.5", calc: true, difficulty: "difficult",
    question: R`A bacteria colony grows exponentially. It has $340$ cells $2$ days after an experiment starts and $1180$ cells $5$ days after it starts. According to the model, how many days after the experiment starts will the colony have $5000$ cells?`,
    choices: ["$8.481$", "$6.481$", "$18.643$", "$4.160$"],
    why: [
      R`The factor from day $2$ to day $5$ is $\dfrac{1180}{340}$, so the daily factor is $b = \left(\dfrac{1180}{340}\right)^{1/3} \approx 1.514$. Counting from day $2$, $340b^{x} = 5000$ gives $x \approx 6.481$ days after day $2$, which is day $2 + 6.481 = 8.481$.`,
      R`This stops at $6.481$ days after day $2$. The question asks for days after the experiment starts, so $2$ must be added.`,
      R`This treats growth as linear, $\dfrac{1180 - 340}{3} = 280$ cells per day: $2 + \dfrac{5000 - 340}{280} \approx 18.643$.`,
      R`This uses the factor for three days, $\dfrac{1180}{340}$, as the daily factor, and then adds $2$.`,
    ], answer: 0 },
  { id: "pce1-m35", type: "mcq", skill: "u2", topic: "2.13", calc: true, difficulty: "easy",
    question: R`How many real solutions does the equation $1.6^{x} = 8x$ have?`,
    choices: ["Two", "Exactly one", "None", "Three"],
    why: [
      R`Graph $y = 1.6^{x}$ and $y = 8x$. The line crosses the curve near $x = 0.133$, where the curve is below the line, and again near $x = 9.130$, where the exponential growth passes the line. There are $2$ solutions.`,
      R`This finds the first crossing only. The exponential function grows faster than the line, so it passes the line again.`,
      R`The exponential function is positive and the line is positive for $x > 0$, and the graphs do cross.`,
      R`There is no crossing for $x < 0$, because $1.6^{x} > 0$ and $8x < 0$ there.`,
    ], answer: 0 },
  { id: "pce1-m36", type: "mcq", skill: "u3", topic: "3.7", calc: true, difficulty: "easy",
    question: R`The top of a piston in an engine is $h(t) = 50 - 14\cos(1.5t)$ millimeters above the base of the cylinder, where $t$ is the time in seconds since the engine was started. For $t \ge 0$, at what time is the top of the piston first $58$ millimeters above the base?`,
    choices: ["$1.453$ seconds", "$2.179$ seconds", "$2.736$ seconds", "$4.104$ seconds"],
    why: [
      R`Solve $50 - 14\cos(1.5t) = 58$, so $\cos(1.5t) = -\dfrac{8}{14}$. The first solution is $1.5t = \cos^{-1}\left(-\dfrac{4}{7}\right) \approx 2.179$, so $t \approx 1.453$.`,
      R`This is the value of $1.5t$. It was not divided by $1.5$.`,
      R`This is the second time the height is $58$ millimeters, on the way back down.`,
      R`This is the second value of $1.5t$, without dividing by $1.5$.`,
    ], answer: 0 },
  { id: "pce1-m37", type: "mcq", skill: "u3", topic: "3.10", calc: true, difficulty: "moderate",
    question: R`What is the greatest solution of $2\sin(3x) = 1.4$ on the interval $0 \le x \le \pi$?`,
    choices: ["$2.883$", "$2.353$", "$0.789$", "$0.258$"],
    why: [
      R`Solve $\sin(3x) = 0.7$ with $0 \le 3x \le 3\pi$. The values of $3x$ are $0.775$, $2.366$, $7.059$, and $8.649$. The greatest gives $x = \dfrac{8.649}{3} \approx 2.883$.`,
      R`This is the third solution. There is a fourth solution at a greater $x$.`,
      R`This is the second solution, the first on the descending part of the first cycle.`,
      R`This is the least solution, $\dfrac{0.775}{3}$.`,
    ], answer: 0 },
  { id: "pce1-m38", type: "mcq", skill: "u3", topic: "3.8", calc: true, difficulty: "easy",
    question: R`What is the least positive solution of $3\tan(2x - 1) = 7$?`,
    choices: ["$1.083$", "$1.166$", "$0.583$", "$2.654$"],
    why: [
      R`Solve $\tan(2x - 1) = \dfrac{7}{3}$, so $2x - 1 = \tan^{-1}\left(\dfrac{7}{3}\right) + k\pi$. With $k = 0$, $2x - 1 \approx 1.166$ and $x \approx 1.083$. With $k = -1$, $x \approx -0.488$, which is negative, so $1.083$ is the least positive solution.`,
      R`This is $2x - 1$, the value of the inverse tangent. The equation was not solved for $x$.`,
      R`This divides $\tan^{-1}\left(\dfrac{7}{3}\right)$ by $2$ and leaves out the $+1$ from $2x - 1 = 1.166$.`,
      R`This is the next solution, $k = 1$, not the least positive one.`,
    ], answer: 0 },
  { id: "pce1-m39", type: "mcq", skill: "u3", topic: "3.15", calc: true, difficulty: "moderate",
    question: R`A polar curve is given by $r(\theta) = 5 - 4\cos\theta$, where $r$ is in centimeters. What is the average rate of change of $r$ with respect to $\theta$ over the interval $\dfrac{\pi}{3} \le \theta \le \dfrac{2\pi}{3}$, in centimeters per radian?`,
    choices: ["$3.820$", "$4.000$", "$1.273$", "$7.639$"],
    why: [
      R`$r\left(\dfrac{2\pi}{3}\right) = 5 + 2 = 7$ and $r\left(\dfrac{\pi}{3}\right) = 5 - 2 = 3$. The average rate of change is $\dfrac{7 - 3}{2\pi/3 - \pi/3} = \dfrac{4}{\pi/3} \approx 3.820$.`,
      R`This is the change in $r$, $4$, and it was not divided by the change in $\theta$.`,
      R`This divides by $\pi$ instead of the change in $\theta$, which is $\dfrac{\pi}{3}$.`,
      R`This divides by $\dfrac{\pi}{6}$ instead of $\dfrac{\pi}{3}$.`,
    ], answer: 0 },
  { id: "pce1-m40", type: "mcq", skill: "u3", topic: "3.9", calc: true, difficulty: "difficult",
    question: R`The function $f$ is given by $f(x) = 3\cos(2x) + 1$ for $0 \le x \le \dfrac{\pi}{2}$. What is $f^{-1}(-1)$?`,
    choices: ["$1.150$", "$2.301$", "$1.991$", "$0.575$"],
    why: [
      R`Solve $3\cos(2x) + 1 = -1$, so $\cos(2x) = -\dfrac{2}{3}$. On $0 \le 2x \le \pi$, $2x = \cos^{-1}\left(-\dfrac{2}{3}\right) \approx 2.301$, so $x \approx 1.150$, which is in the domain.`,
      R`This is $2x$. It was not divided by $2$.`,
      R`This is $\pi - 1.150$, the other solution of $\cos(2x) = -\dfrac{2}{3}$ in $[0, \pi]$, but it is not in the domain $\left[0, \dfrac{\pi}{2}\right]$.`,
      R`This divides $\cos^{-1}\left(-\dfrac{2}{3}\right)$ by $4$ instead of $2$.`,
    ], answer: 0 },

  // ===== Section II, free response =====
  // Question 1 (calculator): function concepts
  { id: "pce1-f1a", type: "frq", skill: "u1", topic: "1.8", calc: true, set: "pce1-sf1", part: "(a)",
    prompt: R`(i) Find all zeros of $r$. (ii) State the domain of $r$.`,
    rows: [
      { name: "(i) Zeros", earns: R`$x = 0$ and $x = 4$, from the factored numerator $2x(x - 4)$, with neither canceled by the denominator.` },
      { name: "(ii) Domain", earns: R`All real numbers except $x = -1$ and $x = 3$.` },
    ],
    solution: R`(i) $r(x) = \dfrac{2x(x - 4)}{(x - 3)(x + 1)}$. The numerator is zero at $x = 0$ and $x = 4$, and the denominator is not zero at either value, so the zeros of $r$ are $0$ and $4$. (ii) The denominator is zero at $x = 3$ and $x = -1$, so the domain is all real numbers except $-1$ and $3$.` },
  { id: "pce1-f1b", type: "frq", skill: "u1", topic: "1.8", calc: true, set: "pce1-sf1", part: "(b)",
    prompt: R`(i) Write a quadratic equation with integer coefficients that is equivalent to $r(x) = 1.2$. (ii) Find all values of $x$ for which $r(x) = 1.2$. Give exact values or decimals correct to three places.`,
    rows: [
      { name: "(i) Equation", earns: R`Clears the denominator, $2x^{2} - 8x = 1.2(x^{2} - 2x - 3)$, and writes an equivalent quadratic such as $2x^{2} - 14x + 9 = 0$ (any nonzero multiple).` },
      { name: "(ii) Solutions", earns: R`$x \approx 0.716$ and $x \approx 6.284$ (exactly $\dfrac{7 \pm \sqrt{31}}{2}$). Both values are required.` },
    ],
    solution: R`(i) Multiplying both sides by $x^{2} - 2x - 3$ gives $2x^{2} - 8x = 1.2x^{2} - 2.4x - 3.6$, which is $0.8x^{2} - 5.6x + 3.6 = 0$, or $2x^{2} - 14x + 9 = 0$. (ii) The quadratic formula gives $x = \dfrac{14 \pm \sqrt{196 - 72}}{4} = \dfrac{7 \pm \sqrt{31}}{2}$, so $x \approx 0.716$ or $x \approx 6.284$. Neither value is $-1$ or $3$, so both are in the domain.` },
  { id: "pce1-f1c", type: "frq", skill: "u1", topic: "1.7", calc: true, set: "pce1-sf1", part: "(c)",
    prompt: R`(i) Use limit notation to describe the end behavior of $r$ as $x$ increases without bound and as $x$ decreases without bound. (ii) The graph of $r$ crosses its horizontal asymptote exactly once. Find the coordinates of the crossing point. Justify your answer.`,
    rows: [
      { name: "(i) End behavior", earns: R`$\displaystyle \lim_{x \to \infty} r(x) = 2$ and $\displaystyle \lim_{x \to -\infty} r(x) = 2$.` },
      { name: "(ii) Crossing point", earns: R`Sets $r(x) = 2$ and solves to get $x = \dfrac{3}{2}$, so the crossing point is $\left(\dfrac{3}{2}, 2\right)$.` },
    ],
    solution: R`(i) The numerator and denominator have the same degree, and the ratio of the leading coefficients is $\dfrac{2}{1}$, so $\displaystyle \lim_{x \to \infty} r(x) = 2$ and $\displaystyle \lim_{x \to -\infty} r(x) = 2$. (ii) The horizontal asymptote is $y = 2$. Setting $r(x) = 2$ gives $2x^{2} - 8x = 2x^{2} - 4x - 6$, so $-4x = -6$ and $x = \dfrac{3}{2}$. The crossing point is $\left(\dfrac{3}{2}, 2\right)$. Check: $r\left(\dfrac{3}{2}\right) = \dfrac{4.5 - 12}{2.25 - 3 - 3} = \dfrac{-7.5}{-3.75} = 2$.` },
  // Question 2 (calculator): modeling a non-periodic context
  { id: "pce1-f2a", type: "frq", skill: "u2", topic: "2.5", calc: true, set: "pce1-sf2", part: "(a)",
    prompt: R`(i) Write two equations that can be used to find $a$ and $b$. (ii) Find the values of $a$ and $b$. Give each value to three decimal places.`,
    rows: [
      { name: "(i) Two equations", earns: R`$78.4 = a \cdot b^{2}$ and $47.0 = a \cdot b^{6}$.` },
      { name: "(ii) Values of a and b", earns: R`$a \approx 101.257$ and $b \approx 0.880$ (accept $a \approx 101.24$ when $b$ is rounded to $0.880$ first).` },
    ],
    solution: R`(i) $P(2) = 78.4$ gives $78.4 = ab^{2}$, and $P(6) = 47.0$ gives $47.0 = ab^{6}$. (ii) Dividing the second equation by the first, $b^{4} = \dfrac{47.0}{78.4}$, so $b = \left(\dfrac{47.0}{78.4}\right)^{1/4} \approx 0.880$. Then $a = \dfrac{78.4}{b^{2}} \approx 101.257$.` },
  { id: "pce1-f2b", type: "frq", skill: "u2", topic: "2.5", calc: true, set: "pce1-sf2", part: "(b)",
    prompt: R`(i) Find the average rate of change of $P$ over the interval $2 \le h \le 6$. Include units. (ii) Interpret the value from (i) in the context of the problem.`,
    rows: [
      { name: "(i) Average rate of change", earns: R`$\dfrac{47.0 - 78.4}{6 - 2} = -7.85$ kilopascals per kilometer.` },
      { name: "(ii) Interpretation", earns: R`Between altitudes of $2$ and $6$ kilometers, the pressure decreases by $7.85$ kPa per kilometer of altitude on average.` },
    ],
    solution: R`(i) $\dfrac{P(6) - P(2)}{6 - 2} = \dfrac{47.0 - 78.4}{4} = -7.85$ kPa per km. (ii) As the altitude increases from $2$ km to $6$ km, the air pressure falls by $7.85$ kPa for each kilometer, on average.` },
  { id: "pce1-f2c", type: "frq", skill: "u2", topic: "2.13", calc: true, set: "pce1-sf2", part: "(c)",
    prompt: R`(i) The average rate of change of $P$ over $6 \le h \le 10$ is compared with the average rate of change over $2 \le h \le 6$. Is it less than, equal to, or greater than the rate over $2 \le h \le 6$? Justify your answer using the shape of the graph of $P$. (ii) According to the model, at what altitude is the pressure $50$ kPa?`,
    rows: [
      { name: "(i) Comparison with reason", earns: R`Greater (less negative). $P$ is decreasing and concave up, so its rate of change increases as $h$ increases.` },
      { name: "(ii) Altitude", earns: R`$h \approx 5.516$ kilometers (accept $5.51$ to $5.53$ for rounded constants).` },
    ],
    solution: R`(i) The graph of $P$ is decreasing and concave up, since $b$ is between $0$ and $1$ and $a > 0$. On a concave up graph the rates of change increase as $h$ increases, so the average rate of change over $6 \le h \le 10$ is greater than over $2 \le h \le 6$. Check: $P(10) \approx 28.176$, so the rate over $[6, 10]$ is about $-4.706$ kPa per km, which is greater than $-7.85$. (ii) Solve $101.257(0.880)^{h} = 50$. Then $h = \dfrac{\ln(50/101.257)}{\ln 0.880} \approx 5.516$ kilometers.` },
  // Question 3 (no calculator): modeling a periodic context
  { id: "pce1-f3a", type: "frq", skill: "u3", topic: "3.6", calc: false, set: "pce1-sf3", part: "(a)",
    prompt: R`Find values of $a$, $b$, $c$, and $d$, with $a > 0$ and $b > 0$, for which $h(t) = a\sin\bigl(b(t + c)\bigr) + d$.`,
    rows: [
      { name: "Amplitude and midline", earns: R`$a = 4$ and $d = 3$.` },
      { name: "b and c", earns: R`$b = \dfrac{\pi}{6}$ and $c = 2$ (or another value of $c$ that places a maximum at $t = 1$, such as $c = -10$).` },
    ],
    solution: R`The amplitude is $a = \dfrac{7 - (-1)}{2} = 4$ and the midline is $d = \dfrac{7 + (-1)}{2} = 3$. The period is $12$, so $b = \dfrac{2\pi}{12} = \dfrac{\pi}{6}$. The sine reaches its maximum when its argument is $\dfrac{\pi}{2}$, so $\dfrac{\pi}{6}(1 + c) = \dfrac{\pi}{2}$, which gives $1 + c = 3$ and $c = 2$. Then $h(t) = 4\sin\left(\dfrac{\pi}{6}(t + 2)\right) + 3$. Check: $h(7) = 4\sin\left(\dfrac{3\pi}{2}\right) + 3 = -1$.` },
  { id: "pce1-f3b", type: "frq", skill: "u3", topic: "3.5", calc: false, set: "pce1-sf3", part: "(b)",
    prompt: R`(i) Find all times $t$ with $0 \le t \le 12$ at which the paddle tip is at the same height as the midline of the graph of $h$. (ii) On the interval $0 \le t \le 12$, on what interval is $h$ decreasing at a decreasing rate? Give a reason for your answer.`,
    rows: [
      { name: "(i) Midline times", earns: R`$t = 4$ and $t = 10$.` },
      { name: "(ii) Interval with reason", earns: R`$1 < t < 4$ (endpoints may be included). The graph decreases from its maximum at $t = 1$ and stays above the midline until $t = 4$, so it is concave down and the rate of change is decreasing.` },
    ],
    solution: R`(i) The midline height is $3$. The maximum is at $t = 1$, a quarter period ($3$ seconds) later the graph is back on the midline at $t = 4$, and half a period after that it is on the midline again at $t = 10$. (ii) The function is decreasing from $t = 1$ to $t = 7$. It is concave down while it is above the midline, which is for $t < 4$ (and $t > 10$), so it is decreasing at a decreasing rate on $1 < t < 4$.` },
  { id: "pce1-f3c", type: "frq", skill: "u3", topic: "3.10", calc: false, set: "pce1-sf3", part: "(c)",
    prompt: R`Find all times $t$ with $0 \le t \le 12$ at which the paddle tip is $5$ meters above the surface of the water.`,
    rows: [
      { name: "Equation", earns: R`Sets $4\sin\left(\dfrac{\pi}{6}(t + 2)\right) + 3 = 5$ and obtains $\sin\left(\dfrac{\pi}{6}(t + 2)\right) = \dfrac{1}{2}$.` },
      { name: "Solutions", earns: R`$t = 3$ and $t = 11$.` },
    ],
    solution: R`$4\sin\left(\dfrac{\pi}{6}(t + 2)\right) + 3 = 5$ gives $\sin\left(\dfrac{\pi}{6}(t + 2)\right) = \dfrac{1}{2}$. Then $\dfrac{\pi}{6}(t + 2) = \dfrac{\pi}{6} + 2\pi k$ or $\dfrac{5\pi}{6} + 2\pi k$, so $t + 2 = 1 + 12k$ or $5 + 12k$, and $t = -1 + 12k$ or $3 + 12k$. In $0 \le t \le 12$ the solutions are $t = 3$ and $t = 11$.` },
  // Question 4 (no calculator): symbolic manipulations
  { id: "pce1-f4a", type: "frq", skill: "u2", topic: "2.13", calc: false, set: "pce1-sf4", part: "(a)",
    prompt: R`Find all real solutions of $2^{2x + 1} - 5 \cdot 2^{x} + 2 = 0$.`,
    rows: [
      { name: "Quadratic form", earns: R`Rewrites $2^{2x + 1}$ as $2\left(2^{x}\right)^{2}$ and writes $2u^{2} - 5u + 2 = 0$ with $u = 2^{x}$, or factors it as $(2u - 1)(u - 2) = 0$.` },
      { name: "Solutions", earns: R`$2^{x} = \dfrac{1}{2}$ or $2^{x} = 2$, so $x = -1$ and $x = 1$.` },
    ],
    solution: R`Since $2^{2x + 1} = 2 \cdot \left(2^{x}\right)^{2}$, let $u = 2^{x}$: $2u^{2} - 5u + 2 = 0$, so $(2u - 1)(u - 2) = 0$ and $u = \dfrac{1}{2}$ or $u = 2$. Both are positive. $2^{x} = \dfrac{1}{2}$ gives $x = -1$, and $2^{x} = 2$ gives $x = 1$.` },
  { id: "pce1-f4b", type: "frq", skill: "u3", topic: "3.10", calc: false, set: "pce1-sf4", part: "(b)",
    prompt: R`Find all solutions of $2\sin^{2}x - \sin x - 1 = 0$ on the interval $0 \le x < 2\pi$.`,
    rows: [
      { name: "Factoring", earns: R`Factors as $(2\sin x + 1)(\sin x - 1) = 0$, giving $\sin x = -\dfrac{1}{2}$ or $\sin x = 1$.` },
      { name: "Solutions", earns: R`$x = \dfrac{\pi}{2}$, $x = \dfrac{7\pi}{6}$, and $x = \dfrac{11\pi}{6}$ (all three required).` },
    ],
    solution: R`Factor: $(2\sin x + 1)(\sin x - 1) = 0$. If $\sin x = 1$, then $x = \dfrac{\pi}{2}$. If $\sin x = -\dfrac{1}{2}$, the reference angle is $\dfrac{\pi}{6}$ and the angle is in Quadrant III or IV, so $x = \dfrac{7\pi}{6}$ or $x = \dfrac{11\pi}{6}$.` },
  { id: "pce1-f4c", type: "frq", skill: "u2", topic: "2.8", calc: false, set: "pce1-sf4", part: "(c)",
    prompt: R`The function $f$ is given by $f(x) = \dfrac{3x - 2}{x + 4}$ for $x \neq -4$. Find an expression for $f^{-1}(x)$.`,
    rows: [
      { name: "Setup", earns: R`Interchanges the variables, $x = \dfrac{3y - 2}{y + 4}$, and clears the denominator to get $xy + 4x = 3y - 2$.` },
      { name: "Inverse", earns: R`$f^{-1}(x) = \dfrac{4x + 2}{3 - x}$ (or the equivalent $\dfrac{-4x - 2}{x - 3}$).` },
    ],
    solution: R`Let $y = f(x)$ and interchange the variables: $x = \dfrac{3y - 2}{y + 4}$. Then $xy + 4x = 3y - 2$, so $xy - 3y = -4x - 2$ and $y(x - 3) = -4x - 2$. Therefore $f^{-1}(x) = \dfrac{-4x - 2}{x - 3} = \dfrac{4x + 2}{3 - x}$. Check: $f^{-1}(1) = 3$ and $f(3) = \dfrac{7}{7} = 1$.` },
];

export default {
  forms: [{
    id: "e1",
    name: "Practice Exam 1",
    group: "Practice exams",
    items,
  }],
};
