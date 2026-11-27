import { graph } from "../../plot.js";

// Practice Exam 2 for AP Calculus AB: 45 multiple choice (30 without a calculator, 15 with one), then 6 free-response
// questions of 9 points (2 with a calculator, 4 without).

// A slope field with one segment at each lattice point (the window extends half a unit past the outer points).
const minus = (n) => String(n).replace("-", "−");
function fieldGraph({ x: [x0, x1], y: [y0, y1], u = 50, f, alt }) {
  const labels = [];
  for (let i = x0; i <= x1; i++) labels.push([i - (i < 0 ? 8 : 4) / u, y0 - 0.5 - 17 / u, minus(i)]);
  for (let j = y0; j <= y1; j++) labels.push([x0 - 0.5 - (j < 0 ? 22 : 14) / u, j - 4 / u, minus(j)]);
  return graph({ x: [x0 - 0.5, x1 + 0.5], y: [y0 - 0.5, y1 + 0.5], width: (x1 - x0 + 1) * u + 60, height: (y1 - y0 + 1) * u + 60,
    labelEvery: 1000, labels, xname: "x", yname: "y", field: { f, step: 1 }, alt });
}

// calce2-s1: g is a polygonal graph with a hole at x = -1 (g(-1) = 1, limit 5) and a jump at x = 2 (left 5, right -2).
const gGraph = graph({
  x: [-4, 4], y: [-3, 6], xname: "x", yname: "y",
  segments: [[-4, 1, -1, 5], [-1, 5, 2, 5], [2, -2, 4, 0]],
  dots: [[-1, 5, "open"], [-1, 1, "closed"], [2, 5, "closed"], [2, -2, "open"], [4, 0, "closed"], [-4, 1, "closed"]],
  alt: "Graph of g on [-4, 4]. A line rises from the closed dot at (-4, 1) to an open circle at (-1, 5), and a separate closed dot sits at (-1, 1). A horizontal segment at height 5 runs from x = -1 to a closed dot at (2, 5). Then the graph jumps down to an open circle at (2, -2) and rises along a line to a closed dot at (4, 0).",
});

// calce2-s2: f'(x) = (x - 2)(x + 1)^2 / 4 on [-2, 3]; zero at x = -1 (touch) and x = 2.
const fpGraph = graph({
  x: [-2, 3], y: [-2, 5], xname: "x", yname: "f'(x)",
  fns: [{ f: (x) => ((x - 2) * (x + 1) ** 2) / 4, from: -2, to: 3, label: "f'", labelAt: 2.6 }],
  dots: [[-1, 0, "closed"], [2, 0, "closed"]],
  alt: "Graph of f' on [-2, 3]. The curve starts at (-2, -1), rises to touch the x-axis at x = -1 without crossing, falls to a low point of -1 at x = 1, then rises, crosses the x-axis at x = 2, and reaches 4 at x = 3. It is below the x-axis for x < 2 except at x = -1.",
});

// calce2-s3: slope field of dy/dx = x(2 - y).
const fieldS = fieldGraph({
  x: [-3, 3], y: [0, 4], f: (x, y) => x * (2 - y),
  alt: "A slope field on the window from x = -3 to 3 and y = 0 to 4. Along the horizontal line y = 2 and along the y-axis (x = 0) every segment is horizontal. For x > 0 the segments slope down where y > 2 and slope up where y < 2. For x < 0 the segments slope up where y > 2 and down where y < 2. Slopes are steepest near the right and left edges, away from y = 2.",
});

// calce2-s7 (free response): f(x) = 8/(x + 1) and g(x) = x^2 meet at x = 1.716.
const rGraph = graph({
  x: [0, 2.5], y: [0, 8.5], step: { x: 0.5, y: 1 }, labelEvery: 2, xname: "x", yname: "y",
  fns: [{ f: (x) => 8 / (x + 1), from: 0, to: 2.5, label: "f", labelAt: 0.4 }, { f: (x) => x * x, from: 0, to: 2.5, label: "g", labelAt: 2.3 }],
  dots: [[1.716, 2.945, "closed"]],
  labels: [[0.75, 2.4, "R"]],
  alt: "The graphs of f(x) = 8 divided by (x + 1) and g(x) = x squared for x from 0 to 2.5. The graph of f starts at (0, 8) and decreases; the graph of g starts at the origin and increases. They intersect at a point marked with a dot near x = 1.7. The region R lies between them, to the right of the y-axis and to the left of the intersection point, with the graph of f above the graph of g.",
});

// calce2-s12 (free response): v(t) through (0, 3), (2, -3), (5, -3), (6, 3), (8, 3).
const vGraph = graph({
  x: [0, 8], y: [-4, 4], xname: "t", yname: "v(t)",
  segments: [[0, 3, 2, -3], [2, -3, 5, -3], [5, -3, 6, 3], [6, 3, 8, 3]],
  dots: [[0, 3, "closed"], [2, -3, "closed"], [5, -3, "closed"], [6, 3, "closed"], [8, 3, "closed"]],
  alt: "Graph of the velocity v(t) for 0 to 8 seconds, made of four line segments through (0, 3), (2, -3), (5, -3), (6, 3), and (8, 3). The velocity falls from 3, crossing the t-axis at t = 1, to -3 at t = 2, stays at -3 until t = 5, then rises, crossing the t-axis at t = 5.5, to 3 at t = 6, and stays at 3 until t = 8.",
});

export const sets = {
  "calce2-s1": { name: "The graph of g", label: "Graph", intro: String.raw`The graph of the function $g$ is shown below. The domain of $g$ is $-4 \le x \le 4$.`,
    sources: [{ title: "", blocks: [{ svg: gGraph }] }] },
  "calce2-s2": { name: "The graph of f'", label: "Graph", intro: String.raw`The graph of $f'$, the derivative of a function $f$, is shown below for $-2 \le x \le 3$. The function $f$ is differentiable on this interval.`,
    sources: [{ title: "", blocks: [{ svg: fpGraph }] }] },
  "calce2-s3": { name: "A slope field", label: "Slope field", intro: String.raw`A slope field for the differential equation $\dfrac{dy}{dx} = x(2 - y)$ is shown below.`,
    sources: [{ title: "", blocks: [{ svg: fieldS }] }] },
  "calce2-s5": { name: "Values of a continuous function", label: "Table", intro: String.raw`The function $f$ is continuous on the interval $[0, 9]$. Selected values of $f$ are given in the table below.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$0$", "$2$", "$5$", "$9$"], rows: [["$f(x)$", "$4$", "$7$", "$4$", "$5$"]] } }] }] },
  "calce2-s6": { name: "Values of a continuous function", label: "Table", intro: String.raw`The function $f$ is continuous on the interval $[0, 8]$. Selected values of $f$ are given in the table below.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$0$", "$1$", "$4$", "$8$"], rows: [["$f(x)$", "$-1$", "$3$", "$-2$", "$-6$"]] } }] }] },
  "calce2-s9": { name: "Values of f, f', g, and g'", label: "Table", intro: String.raw`The functions $f$ and $g$ are differentiable. Selected values of $f$, $f'$, $g$, and $g'$ are given in the table below. Let $h(x) = \dfrac{f(x)}{x\,g(x)}$.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$1$", "$2$"], rows: [["$f(x)$", "$5$", "$3$"], ["$f'(x)$", "$2$", "$-4$"], ["$g(x)$", "$2$", "$1$"], ["$g'(x)$", "$3$", "$5$"]] } }] }] },
  "calce2-s10": { name: "Packages at a sorting facility", label: "Free response", intro: String.raw`For $0 \le t \le 8$, packages arrive at a sorting facility at the rate $A(t) = 60 + 25\sin\!\left(\dfrac{t^2}{6}\right)$ packages per hour, where $t$ is the number of hours after the facility opens. Packages are processed at the rate $P(t) = 50 + 3t$ packages per hour. At time $t = 0$, there are 40 packages waiting to be processed. Let $W(t)$ be the number of packages waiting at time $t$.`,
    sources: [{ title: "", blocks: [{ p: String.raw`A calculator is allowed on this question. Give decimal answers to three places after the decimal point.` }] }] },
  "calce2-s11": { name: "A region between 8/(x + 1) and x squared", label: "Free response", intro: String.raw`Let $f(x) = \dfrac{8}{x + 1}$ and $g(x) = x^2$. Let $R$ be the region in the first quadrant bounded by the graphs of $f$ and $g$ and the $y$-axis, as shown below.`,
    sources: [{ title: "", blocks: [{ svg: rGraph }] }] },
  "calce2-s12": { name: "A particle's velocity", label: "Free response", intro: String.raw`A particle moves along the $x$-axis. The graph of the particle's velocity $v(t)$, in meters per second, for $0 \le t \le 8$ seconds is shown below. The graph consists of four line segments. The particle is at position $x = 10$ at time $t = 0$.`,
    sources: [{ title: "", blocks: [{ svg: vGraph }] }] },
  "calce2-s13": { name: "Network traffic", label: "Free response", intro: String.raw`The rate at which data moves through a network is modeled by a differentiable function $R$, where $R(t)$ is measured in terabytes per hour and $t$ is the number of hours after midnight. Selected values of $R(t)$ are given in the table below.`,
    sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (hours)`, "$0$", "$3$", "$5$", "$8$", "$12$"], rows: [[String.raw`$R(t)$ (terabytes per hour)`, "$6$", "$14$", "$17$", "$15$", "$7$"]] } }] }] },
  "calce2-s14": { name: "A conical cup", label: "Free response", intro: String.raw`Water is poured at a constant rate of $5$ cubic centimeters per second into a cup shaped like a cone with its vertex pointing down. The cup has height $10$ centimeters and the radius of the water's surface is always half the depth of the water. Let $h$ be the depth of the water, in centimeters, at time $t$ seconds. The volume of a cone with radius $r$ and height $h$ is $V = \dfrac{1}{3}\pi r^2 h$.`,
    sources: [{ title: "", blocks: [{ p: String.raw`Let $A$ be the area, in square centimeters, of the water's circular surface.` }] }] },
  "calce2-s15": { name: "A differential equation", label: "Free response", intro: String.raw`Consider the differential equation $\dfrac{dy}{dx} = xe^{-y}$. Let $y = f(x)$ be the particular solution to the differential equation with initial condition $f(2) = 0$.`,
    sources: [{ title: "", blocks: [{ p: String.raw`The function $f$ is twice differentiable.` }] }] },
};

const items = [
  // ---------- Section I, Part A: no calculator ----------
  { id: "calce2-m01", type: "mcq", skill: "u2", topic: "2.2", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle \lim_{x \to 3} \dfrac{e^{2x} - e^{6}}{x - 3}$ is`,
    choices: [String.raw`$2e^6$`, String.raw`$e^{6}$`, String.raw`$6e^{6}$`, "The limit does not exist."],
    why: [
      String.raw`The limit is the derivative of $e^{2x}$ at $x = 3$. Since $\dfrac{d}{dx}e^{2x} = 2e^{2x}$, the value is $2e^{6}$.`,
      String.raw`This is the derivative of $e^{x}$ at $x = 6$, with the chain rule factor $2$ left out.`,
      String.raw`This multiplies $2e^{6}$ by the value $x = 3$, which is not part of the derivative.`,
      String.raw`The form $\dfrac{0}{0}$ is indeterminate, but it does not mean the limit fails to exist. This limit is a derivative and equals $2e^{6}$.`,
    ], answer: 0 },
  { id: "calce2-m02", type: "mcq", skill: "u1", topic: "1.3", calc: false, difficulty: "easy", set: "calce2-s1",
    question: String.raw`What is the value of $\displaystyle \lim_{x \to -1} g(x) + \lim_{x \to 2^{+}} g(x)$?`,
    choices: ["$3$", "$-1$", "$10$", "The sum does not exist."],
    why: [
      String.raw`As $x \to -1$ from both sides the graph approaches $5$, so the limit is $5$, whatever the value of $g(-1)$. As $x \to 2^{+}$ the graph approaches $-2$. The sum is $5 + (-2) = 3$.`,
      String.raw`This uses $g(-1) = 1$, the value of the function, instead of the limit $5$: $1 + (-2) = -1$.`,
      String.raw`This uses the left-hand limit $5$ at $x = 2$ in place of the right-hand limit $-2$: $5 + 5 = 10$.`,
      String.raw`The graph jumps at $x = 2$, so the two-sided limit there does not exist. The question asks about the one-sided limit $x \to 2^{+}$, which does exist.`,
    ], answer: 0 },
  { id: "calce2-m03", type: "mcq", skill: "u6", topic: "6.7", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle \int_1^2 \left( \dfrac{3}{x^2} + 4x \right) dx =$`,
    choices: [String.raw`$\dfrac{15}{2}$`, String.raw`$\dfrac{9}{2}$`, String.raw`$6 + 3\ln 2$`, String.raw`$\dfrac{3}{2}$`],
    why: [
      String.raw`An antiderivative is $-\dfrac{3}{x} + 2x^2$. Then $\left(-\dfrac{3}{2} + 8\right) - (-3 + 2) = \dfrac{13}{2} + 1 = \dfrac{15}{2}$.`,
      String.raw`This uses $\dfrac{3}{x}$ instead of $-\dfrac{3}{x}$ as the antiderivative of $\dfrac{3}{x^2}$, a sign error.`,
      String.raw`This integrates $\dfrac{3}{x^2}$ as $3\ln x$, which is the antiderivative of $\dfrac{3}{x}$.`,
      String.raw`This is $\displaystyle\int_1^2 \dfrac{3}{x^2}\,dx$ only. The term $4x$ was left out.`,
    ], answer: 0 },
  { id: "calce2-m04", type: "mcq", skill: "u3", topic: "3.1", calc: false, difficulty: "moderate",
    question: String.raw`$\dfrac{d}{dx}\Big[\ln\big(\tan(x^2)\big)\Big] =$`,
    choices: [String.raw`$\dfrac{2x\sec^2(x^2)}{\tan(x^2)}$`, String.raw`$\dfrac{\sec^2(x^2) + 2x}{\tan(x^2)}$`, String.raw`$\dfrac{2x\sec^2(x^2)}{\tan^2(x^2)}$`, String.raw`$2x\sec^2(x^2)\ln\big(\tan(x^2)\big)$`],
    why: [
      String.raw`Apply the chain rule twice: $\dfrac{1}{\tan(x^2)} \cdot \sec^2(x^2) \cdot 2x$.`,
      String.raw`This adds the derivative of the inner function $x^2$ to $\sec^2(x^2)$ instead of multiplying the chain rule factors.`,
      String.raw`This differentiates the outer logarithm as $\dfrac{1}{u^2}$ instead of $\dfrac{1}{u}$.`,
      String.raw`This multiplies the derivatives of the inner functions by $\ln\big(\tan(x^2)\big)$ instead of dividing by $\tan(x^2)$.`,
    ], answer: 0 },
  { id: "calce2-m05", type: "mcq", skill: "u1", topic: "1.6", calc: false, difficulty: "moderate",
    question: String.raw`$\displaystyle \lim_{x \to 1} \dfrac{x - 1}{\sqrt{x + 8} - 3}$ is`,
    choices: ["$6$", "$-6$", String.raw`$\dfrac{1}{6}$`, "nonexistent"],
    why: [
      String.raw`Multiply by $\dfrac{\sqrt{x+8}+3}{\sqrt{x+8}+3}$: $\dfrac{(x-1)(\sqrt{x+8}+3)}{x-1} = \sqrt{x+8}+3$, which approaches $3 + 3 = 6$.`,
      String.raw`This has the wrong sign. The factor $\sqrt{x+8}-3$ was replaced by $3 - \sqrt{x+8}$ when rationalizing.`,
      String.raw`This is the reciprocal. The factor $\sqrt{x+8}+3$ ends up in the numerator, not the denominator.`,
      String.raw`The form $\dfrac{0}{0}$ is indeterminate, and here the algebra gives a finite limit.`,
    ], answer: 0 },
  { id: "calce2-m06", type: "mcq", skill: "u7", topic: "7.4", calc: false, difficulty: "moderate", set: "calce2-s3",
    question: String.raw`A solution curve to the differential equation passes through the point $(2, 3)$. Which of the following describes the solution curve at that point?`,
    choices: ["Decreasing and concave up", "Decreasing and concave down", "Increasing and concave up", "Increasing and concave down"],
    why: [
      String.raw`At $(2, 3)$, $\dfrac{dy}{dx} = 2(2 - 3) = -2 < 0$, so the curve is decreasing. Differentiating, $\dfrac{d^2y}{dx^2} = (2 - y) + x\left(-\dfrac{dy}{dx}\right) = (2 - y)(1 - x^2)$, which is $(-1)(-3) = 3 > 0$ at $(2, 3)$, so the curve is concave up.`,
      String.raw`The segments along the line $y = 3$ get steeper as $x$ increases, which suggests concave down. But along the solution curve $y$ decreases toward $2$, so the slopes flatten, and $\dfrac{d^2y}{dx^2} = 3 > 0$.`,
      String.raw`The slope $\dfrac{dy}{dx} = -2$ is negative at this point, so the curve is not increasing.`,
      String.raw`The slope is negative, so the curve is not increasing, and $\dfrac{d^2y}{dx^2} = 3 > 0$, so it is not concave down.`,
    ], answer: 0 },
  { id: "calce2-m07", type: "mcq", skill: "u5", topic: "5.1", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = \sqrt{x}$. For what value of $c$ in the interval $(1, 9)$ does the Mean Value Theorem guarantee $f'(c)$ equals the average rate of change of $f$ on $[1, 9]$?`,
    choices: ["$4$", "$5$", "$2$", String.raw`$\dfrac{1}{4}$`],
    why: [
      String.raw`The average rate of change is $\dfrac{3 - 1}{9 - 1} = \dfrac{1}{4}$. Setting $f'(c) = \dfrac{1}{2\sqrt{c}} = \dfrac{1}{4}$ gives $\sqrt{c} = 2$, so $c = 4$.`,
      String.raw`This is the midpoint of $[1, 9]$. The theorem does not say $c$ is the midpoint.`,
      String.raw`This is $\sqrt{c}$, not $c$. The equation $\sqrt{c} = 2$ gives $c = 4$.`,
      String.raw`This is the value of $f'(c)$, the average rate of change, not the value of $c$.`,
    ], answer: 0 },
  { id: "calce2-m08", type: "mcq", skill: "u2", topic: "2.10", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = x\cot x$, then $f'\!\left(\dfrac{\pi}{4}\right) =$`,
    choices: [String.raw`$1 - \dfrac{\pi}{2}$`, String.raw`$1 - \dfrac{\pi}{4}$`, String.raw`$-\dfrac{\pi}{2}$`, String.raw`$1 + \dfrac{\pi}{2}$`],
    why: [
      String.raw`By the product rule, $f'(x) = \cot x - x\csc^2 x$. At $x = \dfrac{\pi}{4}$, $\cot\dfrac{\pi}{4} = 1$ and $\csc^2\dfrac{\pi}{4} = 2$, so $f'\!\left(\dfrac{\pi}{4}\right) = 1 - \dfrac{\pi}{2}$.`,
      String.raw`This uses $\csc^2\dfrac{\pi}{4} = 1$. In fact $\csc\dfrac{\pi}{4} = \sqrt{2}$, so $\csc^2\dfrac{\pi}{4} = 2$.`,
      String.raw`This keeps only $-x\csc^2 x$ and drops the term $\cot x$ from the product rule.`,
      String.raw`This uses $\dfrac{d}{dx}\cot x = +\csc^2 x$. The derivative of $\cot x$ is $-\csc^2 x$.`,
    ], answer: 0 },
  { id: "calce2-m09", type: "mcq", skill: "u4", topic: "4.5", calc: false, difficulty: "moderate",
    question: String.raw`Car A travels east at $40$ miles per hour and car B travels north at $30$ miles per hour, both moving away from the same intersection. At the instant when car A is $3$ miles from the intersection and car B is $4$ miles from it, how fast, in miles per hour, is the distance between the cars increasing?`,
    choices: ["$48$", "$70$", "$240$", "$35$"],
    why: [
      String.raw`With $D^2 = x^2 + y^2$, $D = 5$ and $2D\dfrac{dD}{dt} = 2x\dfrac{dx}{dt} + 2y\dfrac{dy}{dt}$. So $\dfrac{dD}{dt} = \dfrac{3(40) + 4(30)}{5} = \dfrac{240}{5} = 48$.`,
      String.raw`This is $\dfrac{dx}{dt} + \dfrac{dy}{dt} = 40 + 30$. The distance between the cars does not change at the sum of the speeds.`,
      String.raw`This does not divide by the distance $D = 5$: $3(40) + 4(30) = 240$.`,
      String.raw`This is half of $70$, the average of the two speeds, which has no connection to the distance between the cars.`,
    ], answer: 0 },
  { id: "calce2-m10", type: "mcq", skill: "u6", topic: "6.2", calc: false, difficulty: "moderate", set: "calce2-s5",
    question: String.raw`A right Riemann sum with three subintervals, $[0, 2]$, $[2, 5]$, and $[5, 9]$, is used to approximate $\displaystyle\int_0^9 f(x)\,dx$. The approximation is`,
    choices: ["$46$", "$45$", "$45.5$", "$48$"],
    why: [
      String.raw`The right sum is $2f(2) + 3f(5) + 4f(9) = 2(7) + 3(4) + 4(5) = 14 + 12 + 20 = 46$.`,
      String.raw`This is the left Riemann sum $2f(0) + 3f(2) + 4f(5) = 8 + 21 + 16$.`,
      String.raw`This is the trapezoidal sum, the average of the left and right sums.`,
      String.raw`This uses a width of $3$ for every subinterval: $3(7 + 4 + 5)$.`,
    ], answer: 0 },
  { id: "calce2-m11", type: "mcq", skill: "u3", topic: "3.2", calc: false, difficulty: "moderate",
    question: String.raw`The curve $x^2y + y^2 = 6$ passes through the point $(1, 2)$. What is $\dfrac{dy}{dx}$ at this point?`,
    choices: [String.raw`$-\dfrac{4}{5}$`, "$-1$", "$-4$", String.raw`$-\dfrac{5}{4}$`],
    why: [
      String.raw`Differentiating: $2xy + x^2\dfrac{dy}{dx} + 2y\dfrac{dy}{dx} = 0$. At $(1, 2)$: $4 + \dfrac{dy}{dx} + 4\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{4}{5}$.`,
      String.raw`This treats $y$ as a constant in $x^2y$, leaving out the term $x^2\dfrac{dy}{dx}$: $2xy + 2y\dfrac{dy}{dx} = 0$.`,
      String.raw`This leaves out the term $2y\dfrac{dy}{dx}$ from $y^2$: $2xy + x^2\dfrac{dy}{dx} = 0$.`,
      String.raw`This is the reciprocal of $-\dfrac{4}{5}$.`,
    ], answer: 0 },
  { id: "calce2-m12", type: "mcq", skill: "u5", topic: "5.5", calc: false, difficulty: "moderate",
    question: String.raw`What is the absolute minimum value of $f(x) = x^2 - 8\ln x$ on the interval $[1, 3]$?`,
    choices: [String.raw`$4 - 8\ln 2$`, "$2$", "$1$", String.raw`$9 - 8\ln 3$`],
    why: [
      String.raw`$f'(x) = 2x - \dfrac{8}{x} = 0$ at $x = 2$ in the interval. Then $f(1) = 1$, $f(2) = 4 - 8\ln 2 \approx -1.545$, and $f(3) = 9 - 8\ln 3 \approx 0.211$. The least is $4 - 8\ln 2$.`,
      String.raw`This is the $x$-value of the critical point, not the value of $f$ there.`,
      String.raw`This is the value at the endpoint $x = 1$, which is the absolute maximum.`,
      String.raw`This is the value at the endpoint $x = 3$, which is greater than the value at the critical point.`,
    ], answer: 0 },
  { id: "calce2-m13", type: "mcq", skill: "u1", topic: "1.16", calc: false, difficulty: "moderate", set: "calce2-s6",
    question: String.raw`Consider the following statements.
$$\text{I. } f \text{ has at least two zeros in } (0, 4). \qquad \text{II. } f \text{ has a zero in } (4, 8). \qquad \text{III. } f(c) = 4 \text{ for some } c \text{ in } (0, 1).$$
Which of the statements must be true by the Intermediate Value Theorem?`,
    choices: ["I only", "I and II only", "I and III only", "I, II, and III"],
    why: [
      String.raw`I is true: $f(0) < 0 < f(1)$ and $f(1) > 0 > f(4)$, and $f$ is continuous, so there is a zero in $(0, 1)$ and another in $(1, 4)$. II is false: $f(4)$ and $f(8)$ are both negative, so the theorem guarantees no zero in $(4, 8)$. III is false: on $[0, 1]$ the theorem guarantees only the values between $-1$ and $3$.`,
      String.raw`This accepts II, but $f(4) = -2$ and $f(8) = -6$ have the same sign, so the theorem does not guarantee a zero in $(4, 8)$.`,
      String.raw`This accepts III, but $4$ is greater than $f(1) = 3$, so it is not between $f(0) = -1$ and $f(1) = 3$.`,
      String.raw`This accepts all three, but II and III name zeros and values that the table does not place between two known values.`,
    ], answer: 0 },
  { id: "calce2-m14", type: "mcq", skill: "u6", topic: "6.9", calc: false, difficulty: "moderate",
    question: String.raw`$\displaystyle \int_0^{\pi/2} \sin x\cos^3 x\,dx =$`,
    choices: [String.raw`$\dfrac{1}{4}$`, String.raw`$-\dfrac{1}{4}$`, "$1$", String.raw`$\dfrac{1}{3}$`],
    why: [
      String.raw`Let $u = \cos x$, so $du = -\sin x\,dx$. The limits become $1$ and $0$: $-\displaystyle\int_1^0 u^3\,du = \displaystyle\int_0^1 u^3\,du = \dfrac{1}{4}$.`,
      String.raw`This keeps the negative sign from $du = -\sin x\,dx$ but does not reverse the limits.`,
      String.raw`This integrates $u^3$ as $u^4$, leaving out the factor $\dfrac{1}{4}$.`,
      String.raw`This integrates $u^3$ as $\dfrac{u^3}{3}$, a power rule error.`,
    ], answer: 0 },
  { id: "calce2-m15", type: "mcq", skill: "u3", topic: "3.3", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = e^{2x} + x$, and let $g$ be the inverse function of $f$. What is $g'(1)$?`,
    choices: [String.raw`$\dfrac{1}{3}$`, "$3$", String.raw`$\dfrac{1}{2e^2 + 1}$`, "$1$"],
    why: [
      String.raw`Since $f(0) = 1$, $g(1) = 0$. Then $g'(1) = \dfrac{1}{f'(g(1))} = \dfrac{1}{f'(0)}$, and $f'(x) = 2e^{2x} + 1$ gives $f'(0) = 3$. So $g'(1) = \dfrac{1}{3}$.`,
      String.raw`This is $f'(0)$, the reciprocal of the value needed.`,
      String.raw`This is $\dfrac{1}{f'(1)}$. The derivative of $f$ must be evaluated at $g(1) = 0$, not at $1$.`,
      String.raw`This is $f(0)$, the value of the function, not the derivative of the inverse.`,
    ], answer: 0 },
  { id: "calce2-m16", type: "mcq", skill: "u2", topic: "2.4", calc: false, difficulty: "moderate",
    question: String.raw`Let $g(x) = |x^2 - 9| + (x - 1)^{1/3}$. At how many values of $x$ is $g$ continuous but not differentiable?`,
    choices: ["$3$", "$2$", "$1$", "$0$"],
    why: [
      String.raw`$g$ is continuous for all $x$. The absolute value has corners where $x^2 - 9 = 0$, at $x = -3$ and $x = 3$. The cube root term has a vertical tangent at $x = 1$. That is three values.`,
      String.raw`This counts the two corners at $x = \pm 3$ and misses the vertical tangent at $x = 1$.`,
      String.raw`This counts only the vertical tangent at $x = 1$ and misses the two corners.`,
      String.raw`A function that is continuous everywhere can still fail to be differentiable at corners and vertical tangents.`,
    ], answer: 0 },
  { id: "calce2-m17", type: "mcq", skill: "u5", topic: "5.9", calc: false, difficulty: "moderate", set: "calce2-s2",
    question: String.raw`Consider the following statements.
$$\text{I. } f \text{ has a relative minimum at } x = 2. \qquad \text{II. } f \text{ has a relative extremum at } x = -1. \qquad \text{III. } f \text{ is concave up on } (-1, 1).$$
Which of the statements must be true?`,
    choices: ["I only", "I and II only", "I and III only", "I, II, and III"],
    why: [
      String.raw`I is true: $f'$ changes from negative to positive at $x = 2$. II is false: $f' \le 0$ on both sides of $x = -1$, so the sign of $f'$ does not change. III is false: $f'$ is decreasing on $(-1, 1)$, so $f'' < 0$ and $f$ is concave down.`,
      String.raw`This accepts II because $f'(-1) = 0$, but $f'$ does not change sign at $x = -1$.`,
      String.raw`This accepts III because $f'$ is negative on $(-1, 1)$. The sign of $f'$ gives the direction of $f$, and concavity depends on whether $f'$ is increasing.`,
      String.raw`This accepts both false statements II and III.`,
    ], answer: 0 },
  { id: "calce2-m18", type: "mcq", skill: "u7", topic: "7.7", calc: false, difficulty: "difficult",
    question: String.raw`Let $y = f(x)$ be the solution to $\dfrac{dy}{dx} = y^2\cos x$ with $f(0) = -\dfrac{1}{2}$. What is $f\!\left(\dfrac{\pi}{2}\right)$?`,
    choices: [String.raw`$-\dfrac{1}{3}$`, "$-1$", "$1$", String.raw`$\dfrac{1}{3}$`],
    why: [
      String.raw`Separate: $\dfrac{1}{y^2}\,dy = \cos x\,dx$. Integrating gives $-\dfrac{1}{y} = \sin x + C$. With $f(0) = -\dfrac{1}{2}$, $2 = C$, so $y = -\dfrac{1}{\sin x + 2}$ and $f\!\left(\dfrac{\pi}{2}\right) = -\dfrac{1}{3}$.`,
      String.raw`This leaves out the constant of integration, so $-\dfrac{1}{y} = \sin x$ and $y = -\dfrac{1}{\sin x}$.`,
      String.raw`This uses $C = -2$, a sign error when applying the initial condition, so $y = -\dfrac{1}{\sin x - 2}$.`,
      String.raw`This integrates $\dfrac{1}{y^2}$ as $\dfrac{1}{y}$, a sign error, so $y = \dfrac{1}{\sin x + 2}$.`,
    ], answer: 0 },
  { id: "calce2-m19", type: "mcq", skill: "u4", topic: "4.6", calc: false, difficulty: "moderate",
    question: String.raw`Let $g(x) = \ln(2x + 1)$. Using the line tangent to the graph of $g$ at $x = 1$, what is the approximation of $g(1.1)$?`,
    choices: [String.raw`$\ln 3 + \dfrac{1}{15}$`, String.raw`$\ln 3 + \dfrac{1}{3}(0.1)$`, String.raw`$\ln 3 + \dfrac{2}{3}(1.1)$`, String.raw`$\ln 3 + \dfrac{2}{3} + 0.1$`],
    why: [
      String.raw`$g(1) = \ln 3$ and $g'(x) = \dfrac{2}{2x + 1}$, so $g'(1) = \dfrac{2}{3}$. Then $g(1.1) \approx \ln 3 + \dfrac{2}{3}(0.1) = \ln 3 + \dfrac{1}{15}$.`,
      String.raw`This uses $g'(1) = \dfrac{1}{3}$, leaving out the chain rule factor $2$.`,
      String.raw`This multiplies the slope by $x = 1.1$ instead of the change in $x$, $1.1 - 1 = 0.1$.`,
      String.raw`This adds the slope and the change in $x$ instead of multiplying them.`,
    ], answer: 0 },
  { id: "calce2-m20", type: "mcq", skill: "u3", topic: "3.4", calc: false, difficulty: "moderate",
    question: String.raw`If $h(x) = \arcsin\!\left(e^{-x}\right)$, then $h'(\ln 2) =$`,
    choices: [String.raw`$-\dfrac{\sqrt{3}}{3}$`, String.raw`$\dfrac{\sqrt{3}}{3}$`, String.raw`$\dfrac{2\sqrt{3}}{3}$`, String.raw`$-\dfrac{1}{2}$`],
    why: [
      String.raw`$h'(x) = \dfrac{1}{\sqrt{1 - e^{-2x}}}\cdot\left(-e^{-x}\right)$. At $x = \ln 2$, $e^{-x} = \dfrac{1}{2}$, so $h'(\ln 2) = \dfrac{-1/2}{\sqrt{3/4}} = -\dfrac{1}{\sqrt{3}} = -\dfrac{\sqrt{3}}{3}$.`,
      String.raw`This leaves out the minus sign in the chain rule factor $\dfrac{d}{dx}e^{-x} = -e^{-x}$.`,
      String.raw`This leaves out the chain rule factor $-e^{-x}$ altogether: $\dfrac{1}{\sqrt{3/4}}$.`,
      String.raw`This is the chain rule factor $-e^{-x}$ alone, leaving out the derivative of the arcsine.`,
    ], answer: 0 },
  { id: "calce2-m21", type: "mcq", skill: "u1", topic: "1.15", calc: false, difficulty: "difficult",
    question: String.raw`$\displaystyle \lim_{x \to \infty} \left(\sqrt{x^2 + 6x} - x\right)$ is`,
    choices: ["$3$", "$0$", "$6$", String.raw`$\infty$`],
    why: [
      String.raw`Multiply by the conjugate: $\dfrac{(x^2 + 6x) - x^2}{\sqrt{x^2 + 6x} + x} = \dfrac{6x}{\sqrt{x^2 + 6x} + x}$. Dividing by $x$ gives $\dfrac{6}{\sqrt{1 + 6/x} + 1} \to \dfrac{6}{2} = 3$.`,
      String.raw`This treats $\sqrt{x^2 + 6x}$ as $x$ for large $x$, so the difference looks like $x - x$. The term $6x$ under the root still matters.`,
      String.raw`This divides $6$ by only $1$ in the last step, forgetting that the denominator $\sqrt{1 + 6/x} + 1$ approaches $2$.`,
      String.raw`The form $\infty - \infty$ is indeterminate. Here the two terms nearly cancel, and the difference is finite.`,
    ], answer: 0 },
  { id: "calce2-m22", type: "mcq", skill: "u6", topic: "6.5", calc: false, difficulty: "moderate",
    question: String.raw`Let $g(x) = \displaystyle\int_0^x \left(t^2 - t - 6\right)dt$. On which interval is $g$ decreasing and concave up?`,
    choices: [String.raw`$\dfrac{1}{2} < x < 3$`, String.raw`$-2 < x < \dfrac{1}{2}$`, "$-2 < x < 3$", "$x > 3$"],
    why: [
      String.raw`$g'(x) = x^2 - x - 6 = (x - 3)(x + 2)$, which is negative on $-2 < x < 3$, so $g$ is decreasing there. $g''(x) = 2x - 1$, which is positive for $x > \dfrac{1}{2}$. Both hold on $\dfrac{1}{2} < x < 3$.`,
      String.raw`On this interval $g$ is decreasing, but $g''(x) < 0$, so $g$ is concave down.`,
      String.raw`On this interval $g$ is decreasing, but it is concave down on $-2 < x < \dfrac{1}{2}$, so it is not concave up throughout.`,
      String.raw`On this interval $g' > 0$ and $g'' > 0$, so $g$ is increasing and concave up.`,
    ], answer: 0 },
  { id: "calce2-m23", type: "mcq", skill: "u2", topic: "2.9", calc: false, difficulty: "moderate", set: "calce2-s9",
    question: String.raw`What is $h'(2)$?`,
    choices: [String.raw`$-\dfrac{41}{4}$`, String.raw`$-\dfrac{23}{4}$`, String.raw`$\dfrac{41}{4}$`, String.raw`$-\dfrac{4}{11}$`],
    why: [
      String.raw`Let $D(x) = x\,g(x)$, so $D(2) = 2$ and $D'(2) = g(2) + 2g'(2) = 1 + 10 = 11$. Then $h'(2) = \dfrac{f'(2)D(2) - f(2)D'(2)}{D(2)^2} = \dfrac{-8 - 33}{4} = -\dfrac{41}{4}$.`,
      String.raw`This uses $D'(2) = g'(2) = 5$, leaving out the product rule for $x\,g(x)$.`,
      String.raw`This reverses the numerator of the quotient rule: $f(2)D'(2) - f'(2)D(2)$.`,
      String.raw`This divides $f'(2)$ by $D'(2)$ instead of using the quotient rule.`,
    ], answer: 0 },
  { id: "calce2-m24", type: "mcq", skill: "u4", topic: "4.7", calc: false, difficulty: "difficult",
    question: String.raw`$\displaystyle \lim_{x \to 1} \dfrac{x^4 - 4x + 3}{(x - 1)^2}$ is`,
    choices: ["$6$", "$12$", "$0$", "nonexistent"],
    why: [
      String.raw`The form is $\dfrac{0}{0}$. L'Hospital's Rule gives $\displaystyle\lim_{x \to 1}\dfrac{4x^3 - 4}{2(x - 1)}$, which is again $\dfrac{0}{0}$. A second application gives $\dfrac{12x^2}{2} \to 6$.`,
      String.raw`This takes the second derivative of the denominator $(x - 1)^2$ to be $1$ instead of $2$.`,
      String.raw`This stops after one application and substitutes $x = 1$ in the numerator only: $4(1)^3 - 4 = 0$.`,
      String.raw`The form $\dfrac{0}{0}$ is indeterminate, and here the repeated rule gives a finite limit.`,
    ], answer: 0 },
  { id: "calce2-m25", type: "mcq", skill: "u5", topic: "5.7", calc: false, difficulty: "difficult",
    question: String.raw`The derivative of a function $f$ is $f'(x) = e^{x}(x^2 - 4)$. Which of the following is true?`,
    choices: ["$f$ has a relative maximum at $x = -2$ and a relative minimum at $x = 2$.", "$f$ has a relative minimum at $x = -2$ and a relative maximum at $x = 2$.", "$f$ has a relative maximum at both $x = -2$ and $x = 2$.", "$f$ has a relative minimum at both $x = -2$ and $x = 2$."],
    why: [
      String.raw`$f'(x) = 0$ at $x = \pm 2$. $f''(x) = e^{x}(x^2 + 2x - 4)$, so $f''(-2) = -4e^{-2} < 0$ (relative maximum) and $f''(2) = 4e^{2} > 0$ (relative minimum). Equivalently, $f'$ changes from positive to negative at $-2$ and from negative to positive at $2$.`,
      String.raw`This reverses the two tests, treating a negative second derivative as a minimum and a positive one as a maximum.`,
      String.raw`This finds the critical points but gives both the same type, though $f''$ has opposite signs there.`,
      String.raw`This finds the critical points but gives both the same type, though $f'$ changes sign in opposite directions there.`,
    ], answer: 0 },
  { id: "calce2-m26", type: "mcq", skill: "u6", topic: "6.10", calc: false, difficulty: "difficult",
    question: String.raw`$\displaystyle \int_2^3 \dfrac{x^2}{x - 1}\,dx =$`,
    choices: [String.raw`$\dfrac{7}{2} + \ln 2$`, String.raw`$\dfrac{5}{2} + \ln 2$`, String.raw`$\dfrac{7}{2} + \ln\dfrac{3}{2}$`, String.raw`$\ln 2$`],
    why: [
      String.raw`Long division gives $\dfrac{x^2}{x - 1} = x + 1 + \dfrac{1}{x - 1}$. An antiderivative is $\dfrac{x^2}{2} + x + \ln|x - 1|$, and $\left(\dfrac{9}{2} + 3 + \ln 2\right) - (2 + 2 + 0) = \dfrac{7}{2} + \ln 2$.`,
      String.raw`This divides to get $x + \dfrac{1}{x - 1}$, losing the constant term $1$ from the quotient.`,
      String.raw`This integrates $\dfrac{1}{x - 1}$ as $\ln|x|$ instead of $\ln|x - 1|$.`,
      String.raw`This keeps only the remainder term $\dfrac{1}{x - 1}$ and drops the polynomial part of the quotient.`,
    ], answer: 0 },
  { id: "calce2-m27", type: "mcq", skill: "u3", topic: "3.6", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = x e^{-2x}$, then $f''(x) =$`,
    choices: [String.raw`$4(x - 1)e^{-2x}$`, String.raw`$(4x - 2)e^{-2x}$`, String.raw`$-(2x + 1)e^{-2x}$`, String.raw`$4xe^{-2x}$`],
    why: [
      String.raw`$f'(x) = e^{-2x} - 2xe^{-2x} = (1 - 2x)e^{-2x}$. Then $f''(x) = -2e^{-2x} - 2(1 - 2x)e^{-2x} = (4x - 4)e^{-2x}$.`,
      String.raw`This differentiates only the exponential in $f'(x) = (1 - 2x)e^{-2x}$, giving $-2(1 - 2x)e^{-2x}$. The derivative of $1 - 2x$ is missing.`,
      String.raw`This differentiates $e^{-2x}$ as $e^{-2x}$, leaving out the chain rule factor $-2$, in the second step.`,
      String.raw`This makes a sign error in $-2(1 - 2x)$, getting $+2$ instead of $-2$ for the product rule term.`,
    ], answer: 0 },
  { id: "calce2-m28", type: "mcq", skill: "u8", topic: "8.12", calc: false, difficulty: "difficult",
    question: String.raw`Let $R$ be the region in the first quadrant bounded by the graphs of $y = x^2$ and $y = 2x$. Which integral gives the volume of the solid generated when $R$ is revolved about the line $y = 4$?`,
    choices: [
      String.raw`$\displaystyle\pi\int_0^2 \Big[(4 - x^2)^2 - (4 - 2x)^2\Big]dx$`,
      String.raw`$\displaystyle\pi\int_0^2 \Big[(4 - 2x)^2 - (4 - x^2)^2\Big]dx$`,
      String.raw`$\displaystyle\pi\int_0^2 \big(4 - x^2 - 4 + 2x\big)^2\,dx$`,
      String.raw`$\displaystyle\pi\int_0^2 \Big[(2x)^2 - (x^2)^2\Big]dx$`,
    ],
    why: [
      String.raw`The graphs meet at $x = 0$ and $x = 2$, with $y = 2x$ above. Revolving about $y = 4$, the curve $y = x^2$ is farther from the axis, so the outer radius is $4 - x^2$ and the inner radius is $4 - 2x$. Washers give $\pi\big[(4-x^2)^2 - (4-2x)^2\big]$.`,
      String.raw`This swaps the radii, using the line $y = 2x$ as the outer boundary. The integrand would be negative.`,
      String.raw`This squares the difference of the radii instead of taking the difference of the squares.`,
      String.raw`This measures the radii from the $x$-axis, which is the axis for a different solid.`,
    ], answer: 0 },
  { id: "calce2-m29", type: "mcq", skill: "u7", topic: "7.7", calc: false, difficulty: "difficult",
    question: String.raw`Which of the following is the solution to $\dfrac{dy}{dx} = 2y + 3$ with $y(0) = 1$?`,
    choices: [String.raw`$y = \dfrac{5}{2}e^{2x} - \dfrac{3}{2}$`, String.raw`$y = \dfrac{5}{2}e^{x} - \dfrac{3}{2}$`, String.raw`$y = 4e^{2x} - 3$`, String.raw`$y = \dfrac{5}{2}e^{2x} + \dfrac{3}{2}$`],
    why: [
      String.raw`Separating gives $\dfrac{dy}{2y + 3} = dx$, so $\dfrac{1}{2}\ln|2y + 3| = x + C$ and $2y + 3 = Ke^{2x}$. With $y(0) = 1$, $K = 5$, so $y = \dfrac{5}{2}e^{2x} - \dfrac{3}{2}$.`,
      String.raw`This integrates $\dfrac{1}{2y + 3}$ as $\ln|2y + 3|$, leaving out the factor $\dfrac{1}{2}$, so the exponent is $x$ instead of $2x$.`,
      String.raw`This solves $y + 3 = Ce^{2x}$ as if the equation were $\dfrac{dy}{dx} = 2(y + 3)$, so $C = 4$.`,
      String.raw`This has the correct exponential term but the wrong sign on the constant: $2y + 3 = 5e^{2x}$ gives $-\dfrac{3}{2}$, not $+\dfrac{3}{2}$.`,
    ], answer: 0 },
  { id: "calce2-m30", type: "mcq", skill: "u1", topic: "1.11", calc: false, difficulty: "easy",
    question: String.raw`The function $f$ is defined by $f(x) = \dfrac{x^2 + x - 12}{x - 3}$ for $x \ne 3$ and $f(3) = k$. For what value of $k$ is $f$ continuous at $x = 3$?`,
    choices: ["$7$", "$-12$", "$-4$", String.raw`$\dfrac{1}{7}$`],
    why: [
      String.raw`For $x \ne 3$, $f(x) = \dfrac{(x - 3)(x + 4)}{x - 3} = x + 4$, so $\displaystyle\lim_{x \to 3} f(x) = 7$. Continuity needs $f(3) = 7$.`,
      String.raw`This is the constant term of the numerator, not the limit of the quotient.`,
      String.raw`This is the zero of the factor $x + 4$, not its value at $x = 3$.`,
      String.raw`This is the reciprocal of the limit.`,
    ], answer: 0 },
  { id: "calce2-m31", type: "mcq", skill: "u2", topic: "2.8", calc: true, difficulty: "easy",
    question: String.raw`If $f(x) = \sqrt{x}\,\ln(x^2 + 3)$, then $f'(2) =$`,
    choices: ["$1.496$", "$0.688$", "$0.808$", "$2.752$"],
    why: [
      String.raw`By the product rule, $f'(x) = \dfrac{\ln(x^2 + 3)}{2\sqrt{x}} + \dfrac{2x\sqrt{x}}{x^2 + 3}$. At $x = 2$: $0.688 + 0.808 = 1.496$.`,
      String.raw`This is only the first product rule term, $\dfrac{\ln 7}{2\sqrt{2}}$.`,
      String.raw`This is only the second product rule term, $\dfrac{4\sqrt{2}}{7}$.`,
      String.raw`This is $f(2) = \sqrt{2}\ln 7$, the value of the function, not the derivative.`,
    ], answer: 0 },
  { id: "calce2-m32", type: "mcq", skill: "u5", topic: "5.11", calc: true, difficulty: "difficult",
    question: String.raw`A rectangle has its base on the $x$-axis and its two upper vertices on the graph of $y = 4\cos x$, for $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$. What is the maximum possible area of the rectangle?`,
    choices: ["$4.489$", "$2.244$", "$0.860$", "$4.443$"],
    why: [
      String.raw`With upper vertices at $(\pm x, 4\cos x)$, $A(x) = 8x\cos x$ for $0 < x < \dfrac{\pi}{2}$. $A'(x) = 8(\cos x - x\sin x) = 0$ at $x = 0.860$, where $A$ changes from increasing to decreasing. Then $A(0.860) = 4.489$.`,
      String.raw`This is half of the maximum area, from using a width of $x$ instead of $2x$.`,
      String.raw`This is the value of $x$ that maximizes the area, not the area itself.`,
      String.raw`This is $A\!\left(\dfrac{\pi}{4}\right)$, a guess for the maximizing value of $x$ rather than the solution of $A'(x) = 0$.`,
    ], answer: 0 },
  { id: "calce2-m33", type: "mcq", skill: "u6", topic: "6.4", calc: true, difficulty: "moderate",
    question: String.raw`If $g(x) = 3 + \displaystyle\int_2^x \sin\!\big(\sqrt{t}\big)\,dt$, then $g(5) =$`,
    choices: ["$5.800$", "$2.800$", "$0.200$", "$3.787$"],
    why: [
      String.raw`$\displaystyle\int_2^5 \sin\!\big(\sqrt{t}\big)\,dt = 2.800$, so $g(5) = 3 + 2.800 = 5.800$.`,
      String.raw`This is the value of the integral only, without adding $3$.`,
      String.raw`This subtracts the integral from $3$ instead of adding it: $3 - 2.800$.`,
      String.raw`This is $3 + \sin\sqrt{5}$, using the value of the integrand at $t = 5$ instead of the integral.`,
    ], answer: 0 },
  { id: "calce2-m34", type: "mcq", skill: "u4", topic: "4.5", calc: true, difficulty: "moderate",
    question: String.raw`A camera on the ground is $2$ kilometers from the launch pad of a rocket that rises straight up. Let $\theta$ be the angle of elevation from the camera to the rocket. When the rocket is $3$ kilometers high, it is rising at $0.8$ kilometer per second. At that instant, how fast is $\theta$ changing, in radians per second?`,
    choices: ["$0.123$", "$0.246$", "$0.400$", "$0.080$"],
    why: [
      String.raw`With $\tan\theta = \dfrac{y}{2}$, $\sec^2\theta\,\dfrac{d\theta}{dt} = \dfrac{1}{2}\dfrac{dy}{dt}$. At $y = 3$, $\sec^2\theta = 1 + \dfrac{9}{4} = 3.25$, so $\dfrac{d\theta}{dt} = \dfrac{0.4}{3.25} = 0.123$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$ from $\dfrac{d}{dt}\left(\dfrac{y}{2}\right)$: $\dfrac{0.8}{3.25}$.`,
      String.raw`This is $\dfrac{1}{2}\dfrac{dy}{dt}$ without dividing by $\sec^2\theta$.`,
      String.raw`This uses $\tan\theta = y$, ignoring the distance of $2$ kilometers: $\dfrac{0.8}{1 + 3^2}$.`,
    ], answer: 0 },
  { id: "calce2-m35", type: "mcq", skill: "u8", topic: "8.1", calc: true, difficulty: "moderate",
    question: String.raw`What is the average value of $v(t) = \sqrt{t}\,e^{-t/3}$ on the interval $0 \le t \le 6$?`,
    choices: ["$0.567$", "$3.401$", "$0.166$", "$0.637$"],
    why: [
      String.raw`The average value is $\dfrac{1}{6 - 0}\displaystyle\int_0^6 \sqrt{t}\,e^{-t/3}\,dt = \dfrac{3.401}{6} = 0.567$.`,
      String.raw`This is the integral alone, without dividing by the length of the interval.`,
      String.raw`This is the average of the endpoint values, $\dfrac{v(0) + v(6)}{2}$.`,
      String.raw`This is $v(3)$, the value at the midpoint of the interval.`,
    ], answer: 0 },
  { id: "calce2-m36", type: "mcq", skill: "u5", topic: "5.6", calc: true, difficulty: "moderate",
    question: String.raw`For $0 < x < 12$, the graph of $f(x) = x^3 e^{-x/2}$ is concave down on the interval(s)`,
    choices: ["$(2.536, 9.464)$", "$(0, 2.536)$ and $(9.464, 12)$", "$(0, 2.536)$", "$(0, 9.464)$"],
    why: [
      String.raw`$f''(x) = \dfrac{x}{4}e^{-x/2}(x^2 - 12x + 24)$. On $(0, 12)$ it is $0$ at $x = 6 \pm 2\sqrt{3}$, which are $2.536$ and $9.464$. It is negative between them.`,
      String.raw`This is where $f'' > 0$, so the graph is concave up there. The signs are reversed.`,
      String.raw`This is one of the intervals where $f''$ is positive, so the graph is concave up.`,
      String.raw`This combines the concave up interval $(0, 2.536)$ with the concave down interval.`,
    ], answer: 0 },
  { id: "calce2-m37", type: "mcq", skill: "u7", topic: "7.8", calc: true, difficulty: "easy",
    question: String.raw`The amount $A$ of a radioactive sample, in grams, decreases at a rate proportional to the amount present. There are $60$ grams at time $t = 0$ and $45$ grams at time $t = 4$ years. How many grams are there at time $t = 10$ years?`,
    choices: ["$29.228$", "$22.500$", "$3.378$", "$38.971$"],
    why: [
      String.raw`$A(t) = 60e^{kt}$ with $e^{4k} = \dfrac{45}{60} = 0.75$. Then $A(10) = 60(0.75)^{10/4} = 29.228$ grams.`,
      String.raw`This assumes a constant decrease of $\dfrac{15}{4}$ grams per year: $60 - 3.75(10)$. The decrease is proportional to the amount present, so it slows.`,
      String.raw`This treats $0.75$ as the yearly factor: $60(0.75)^{10}$. The factor $0.75$ applies to $4$ years.`,
      String.raw`This uses $t = 6$, the time elapsed after the second measurement, in place of $t = 10$: $60(0.75)^{6/4}$.`,
    ], answer: 0 },
  { id: "calce2-m38", type: "mcq", skill: "u6", topic: "6.4", calc: true, difficulty: "easy",
    question: String.raw`Let $h(x) = \displaystyle\int_0^{x^2} \sqrt{1 + t^3}\,dt$. What is $h'(1.2)$?`,
    choices: ["$4.792$", "$1.996$", "$3.964$", "$1.854$"],
    why: [
      String.raw`By the Fundamental Theorem of Calculus and the chain rule, $h'(x) = \sqrt{1 + (x^2)^3}\cdot 2x$. At $x = 1.2$: $\sqrt{1 + 1.2^6}\cdot 2.4 = 4.792$.`,
      String.raw`This leaves out the chain rule factor $2x$.`,
      String.raw`This replaces $t$ by $x$ instead of $x^2$ in the integrand: $\sqrt{1 + 1.2^3}\cdot 2.4$.`,
      String.raw`This is $h(1.2)$, the value of the accumulation function, not its derivative.`,
    ], answer: 0 },
  { id: "calce2-m39", type: "mcq", skill: "u8", topic: "8.4", calc: true, difficulty: "moderate",
    question: String.raw`What is the area of the region enclosed by the graphs of $y = 4 - x^2$ and $y = e^{x}$?`,
    choices: ["$6.428$", "$10.667$", "$1.957$", "$6.417$"],
    why: [
      String.raw`The graphs meet where $4 - x^2 = e^{x}$, at $x = -1.965$ and $x = 1.058$. On this interval $4 - x^2$ is above $e^{x}$, so the area is $\displaystyle\int_{-1.965}^{1.058}\left(4 - x^2 - e^{x}\right)dx = 6.428$.`,
      String.raw`This is the area between $y = 4 - x^2$ and the $x$-axis, which ignores $e^{x}$.`,
      String.raw`This uses $0$ as the lower limit instead of the left intersection point.`,
      String.raw`This uses the rounded limits $-2$ and $1$ in place of the intersection points $-1.965$ and $1.058$.`,
    ], answer: 0 },
  { id: "calce2-m40", type: "mcq", skill: "u5", topic: "5.5", calc: true, difficulty: "moderate",
    question: String.raw`The function $h$ is defined for $0 \le x \le 3$ with $h(0) = 2$ and $h'(x) = \cos(x^2)$. At what value of $x$ does $h$ attain its absolute maximum on $[0, 3]$?`,
    choices: ["$1.253$", "$2.802$", "$2.171$", "$3.000$"],
    why: [
      String.raw`$h'(x) = 0$ when $x^2 = \dfrac{\pi}{2}, \dfrac{3\pi}{2}, \dfrac{5\pi}{2}$, at $x = 1.253, 2.171, 2.802$. The candidates are $h(0) = 2$, $h(1.253) = 2.977$, $h(2.171) = 2.402$, $h(2.802) = 2.803$, and $h(3) = 2.703$. The greatest value is at $x = 1.253$.`,
      String.raw`This is a relative maximum, but $h(2.802) = 2.803$ is less than $h(1.253) = 2.977$.`,
      String.raw`This is a relative minimum, where $h'$ changes from negative to positive.`,
      String.raw`This is an endpoint, but $h(3) = 2.703$ is less than $h(1.253) = 2.977$.`,
    ], answer: 0 },
  { id: "calce2-m41", type: "mcq", skill: "u4", topic: "4.3", calc: true, difficulty: "easy",
    question: String.raw`A rider on a Ferris wheel is $h(t) = 20 - 18\cos\!\left(\dfrac{\pi t}{15}\right)$ feet above the ground, where $t$ is the number of seconds after the ride starts. How fast, in feet per second, is the rider's height changing at $t = 4$ seconds?`,
    choices: ["$2.802$", "$7.956$", "$13.377$", "$2.523$"],
    why: [
      String.raw`$h'(t) = 18 \cdot \dfrac{\pi}{15}\sin\!\left(\dfrac{\pi t}{15}\right) = 1.2\pi\sin\!\left(\dfrac{\pi t}{15}\right)$. At $t = 4$: $h'(4) = 2.802$ feet per second.`,
      String.raw`This is $h(4)$, the height in feet, not the rate of change of the height.`,
      String.raw`This leaves out the chain rule factor $\dfrac{\pi}{15}$: $18\sin\!\left(\dfrac{4\pi}{15}\right)$.`,
      String.raw`This differentiates the cosine as $\cos$ instead of $\sin$: $1.2\pi\cos\!\left(\dfrac{4\pi}{15}\right)$.`,
    ], answer: 0 },
  { id: "calce2-m42", type: "mcq", skill: "u8", topic: "8.8", calc: true, difficulty: "moderate",
    question: String.raw`The base of a solid is the region between the $x$-axis and the graph of $y = \dfrac{1}{1 + x^2}$ for $-2 \le x \le 2$. Cross sections of the solid perpendicular to the $x$-axis are semicircles whose diameters lie in the base. What is the volume of the solid?`,
    choices: ["$0.592$", "$1.507$", "$2.367$", "$1.184$"],
    why: [
      String.raw`A semicircle with diameter $y$ has area $\dfrac{1}{2}\pi\left(\dfrac{y}{2}\right)^2 = \dfrac{\pi}{8}y^2$. The volume is $\dfrac{\pi}{8}\displaystyle\int_{-2}^{2}\dfrac{1}{(1 + x^2)^2}\,dx = \dfrac{\pi}{8}(1.507) = 0.592$.`,
      String.raw`This is $\displaystyle\int_{-2}^{2} y^2\,dx$, the volume with square cross sections whose sides lie in the base.`,
      String.raw`This takes the radius of each semicircle to be $y$ instead of $\dfrac{y}{2}$: area $\dfrac{\pi}{2}y^2$.`,
      String.raw`This uses the area of a full circle of radius $\dfrac{y}{2}$, not a semicircle: $\dfrac{\pi}{4}y^2$.`,
    ], answer: 0 },
  { id: "calce2-m43", type: "mcq", skill: "u6", topic: "6.7", calc: true, difficulty: "easy",
    question: String.raw`A function $f$ has $f(0) = 1$ and $f'(x) = 4\sin(x^2)$. What is $f(2)$?`,
    choices: ["$4.219$", "$3.219$", "$-3.027$", "$-2.027$"],
    why: [
      String.raw`$f(2) = f(0) + \displaystyle\int_0^2 f'(x)\,dx = 1 + \int_0^2 4\sin(x^2)\,dx = 1 + 3.219 = 4.219$.`,
      String.raw`This is the value of the integral only, leaving out the initial value $f(0) = 1$.`,
      String.raw`This is $f'(2) = 4\sin 4$, the derivative at $x = 2$ and not the function value.`,
      String.raw`This is $f(0) + f'(2)$, which adds the derivative at $2$ to the initial value.`,
    ], answer: 0 },
  { id: "calce2-m44", type: "mcq", skill: "u8", topic: "8.2", calc: true, difficulty: "moderate",
    question: String.raw`A particle moves along a line with acceleration $a(t) = 6te^{-t}$ for $t \ge 0$. The velocity at time $t = 0$ is $-1$. What is the velocity at $t = 2.5$?`,
    choices: ["$3.276$", "$4.276$", "$1.231$", "$5.276$"],
    why: [
      String.raw`$v(2.5) = v(0) + \displaystyle\int_0^{2.5} 6te^{-t}\,dt = -1 + 4.276 = 3.276$.`,
      String.raw`This is the integral of the acceleration only, without adding the initial velocity $-1$.`,
      String.raw`This is $a(2.5)$, the acceleration at the time, not the velocity.`,
      String.raw`This adds the initial velocity as $+1$ instead of $-1$.`,
    ], answer: 0 },
  { id: "calce2-m45", type: "mcq", skill: "u8", topic: "8.9", calc: true, difficulty: "difficult",
    question: String.raw`The region bounded by the graph of $y = xe^{-x}$, the $x$-axis, and the line $x = 2$ is revolved about the $x$-axis. What is the volume of the solid?`,
    choices: ["$0.598$", "$1.866$", "$0.190$", "$1.108$"],
    why: [
      String.raw`By the disc method, $V = \pi\displaystyle\int_0^2 \left(xe^{-x}\right)^2dx = \pi(0.190) = 0.598$.`,
      String.raw`This does not square the radius: $\pi\displaystyle\int_0^2 xe^{-x}\,dx$.`,
      String.raw`This is $\displaystyle\int_0^2 x^2e^{-2x}\,dx$ without the factor $\pi$.`,
      String.raw`This squares the integral of the radius instead of integrating the square: $\pi\left(\displaystyle\int_0^2 xe^{-x}\,dx\right)^2$.`,
    ], answer: 0 },

  // ---------- Section II, Part A: calculator ----------
  // Free response 1: packages at a sorting facility. A'(3) = 1.768; total arrivals 521.788; W(8) = 65.788;
  // W' = 10 + 25 sin(t^2/6) - 3t is greatest at t = 2.948 (25.969); other candidates 10, 9.460, -31.009, 14.440, -37.660.
  { id: "calce2-f1a", type: "frq", skill: "u4", topic: "4.1", calc: true, set: "calce2-s10", part: "(a)",
    prompt: String.raw`Find $A'(3)$. Using correct units, interpret the meaning of $A'(3)$ in the context of the problem.`,
    rows: [
      { name: "Value", earns: String.raw`$A'(3) = 1.768$ (or $1.769$)` },
      { name: "Interpretation with units", earns: String.raw`At $t = 3$ hours, the rate at which packages arrive is increasing at $1.768$ packages per hour per hour.` },
    ],
    solution: String.raw`$A'(t) = 25\cos\!\left(\dfrac{t^2}{6}\right)\cdot\dfrac{t}{3}$, so $A'(3) = 1.768$.

Three hours after the facility opens, the rate at which packages arrive is increasing at $1.768$ packages per hour per hour.` },
  { id: "calce2-f1b", type: "frq", skill: "u8", topic: "8.3", calc: true, set: "calce2-s10", part: "(b)",
    prompt: String.raw`Find the total number of packages that arrive at the facility from time $t = 0$ to time $t = 8$.`,
    rows: [
      { name: "Integral", earns: String.raw`$\displaystyle\int_0^8 A(t)\,dt$` },
      { name: "Answer", earns: String.raw`$521.788$ packages (or $521.787$)` },
    ],
    solution: String.raw`$$\int_0^8 A(t)\,dt = \int_0^8 \left(60 + 25\sin\!\left(\dfrac{t^2}{6}\right)\right)dt = 521.788$$

About $521.788$ packages arrive.` },
  { id: "calce2-f1c", type: "frq", skill: "u8", topic: "8.3", calc: true, set: "calce2-s10", part: "(c)",
    prompt: String.raw`Find $W(8)$, the number of packages waiting at time $t = 8$.`,
    rows: [
      { name: "Expression", earns: String.raw`$W(8) = 40 + \displaystyle\int_0^8 \big(A(t) - P(t)\big)\,dt$` },
      { name: "Answer", earns: String.raw`$W(8) = 65.788$ (or $65.787$)` },
    ],
    solution: String.raw`The number waiting changes at the rate $W'(t) = A(t) - P(t)$, and $W(0) = 40$.

$$W(8) = 40 + \int_0^8 \big(A(t) - P(t)\big)\,dt = 40 + 25.788 = 65.788$$` },
  { id: "calce2-f1d", type: "frq", skill: "u5", topic: "5.5", calc: true, set: "calce2-s10", part: "(d)",
    prompt: String.raw`For $0 \le t \le 8$, at what time $t$ is the number of packages waiting, $W(t)$, increasing most rapidly? Justify your answer.`,
    rows: [
      { name: "Critical points", earns: String.raw`Considers $W'(t) = A(t) - P(t)$ and sets $W''(t) = A'(t) - 3 = 0$, finding $t = 0.360$, $2.948$, $5.355$, and $6.842$.` },
      { name: "Candidate values", earns: String.raw`Finds $W'$ at the critical points and the endpoints: $W'(0) = 10$, $W'(0.360) = 9.460$, $W'(2.948) = 25.969$, $W'(5.355) = -31.009$, $W'(6.842) = 14.440$, $W'(8) = -37.660$.` },
      { name: "Answer with justification", earns: String.raw`The number waiting is increasing most rapidly at $t = 2.948$ hours, because $W'(2.948)$ is greater than the value of $W'$ at every other candidate.` },
    ],
    solution: String.raw`The rate at which $W$ changes is $W'(t) = A(t) - P(t) = 10 + 25\sin\!\left(\dfrac{t^2}{6}\right) - 3t$. Its greatest value on $[0, 8]$ occurs at an endpoint or where $W''(t) = A'(t) - 3 = 0$, that is, at $t = 0.360$, $t = 2.948$, $t = 5.355$, and $t = 6.842$.

$W'(0) = 10$, $W'(0.360) = 9.460$, $W'(2.948) = 25.969$, $W'(5.355) = -31.009$, $W'(6.842) = 14.440$, and $W'(8) = -37.660$.

The greatest value of $W'$ is $25.969$, so the number of packages waiting is increasing most rapidly at $t = 2.948$ hours.` },

  // Free response 2: R between 8/(x + 1) and x^2 (x = 1.716). Area 6.309; square sections 31.324; about y = -1: 157.324.
  { id: "calce2-f2a", type: "frq", skill: "u8", topic: "8.4", calc: true, set: "calce2-s11", part: "(a)",
    prompt: String.raw`Find the area of $R$.`,
    rows: [
      { name: "Limit", earns: String.raw`Finds the intersection of the graphs, $x = 1.716$, from $\dfrac{8}{x + 1} = x^2$.` },
      { name: "Integral", earns: String.raw`$\displaystyle\int_0^{1.716}\left(\dfrac{8}{x + 1} - x^2\right)dx$` },
      { name: "Answer", earns: String.raw`$6.309$` },
    ],
    solution: String.raw`The graphs meet where $\dfrac{8}{x + 1} = x^2$, at $x = k = 1.716$ ($k = 1.71619\ldots$, stored in the calculator). On $0 < x < k$, $f(x) > g(x)$.

$$\int_0^{k}\left(\dfrac{8}{x + 1} - x^2\right)dx = 6.309$$` },
  { id: "calce2-f2b", type: "frq", skill: "u8", topic: "8.7", calc: true, set: "calce2-s11", part: "(b)",
    prompt: String.raw`Region $R$ is the base of a solid. For this solid, each cross section perpendicular to the $x$-axis is a square. Find the volume of the solid.`,
    rows: [
      { name: "Cross-section area", earns: String.raw`The side of each square is $\dfrac{8}{x + 1} - x^2$, so the area is $\left(\dfrac{8}{x + 1} - x^2\right)^2$.` },
      { name: "Integral", earns: String.raw`$\displaystyle\int_0^{1.716}\left(\dfrac{8}{x + 1} - x^2\right)^2dx$` },
      { name: "Answer", earns: String.raw`$31.324$` },
    ],
    solution: String.raw`The side of the square at $x$ is the vertical distance across $R$, $\dfrac{8}{x + 1} - x^2$.

$$V = \int_0^{k}\left(\dfrac{8}{x + 1} - x^2\right)^2dx = 31.324$$` },
  { id: "calce2-f2c", type: "frq", skill: "u8", topic: "8.12", calc: true, set: "calce2-s11", part: "(c)",
    prompt: String.raw`Find the volume of the solid generated when $R$ is revolved about the horizontal line $y = -1$.`,
    rows: [
      { name: "Radii", earns: String.raw`Outer radius $\dfrac{8}{x + 1} + 1$ and inner radius $x^2 + 1$.` },
      { name: "Integral", earns: String.raw`$\pi\displaystyle\int_0^{1.716}\left[\left(\dfrac{8}{x + 1} + 1\right)^2 - \left(x^2 + 1\right)^2\right]dx$` },
      { name: "Answer", earns: String.raw`$157.324$ (or $157.325$)` },
    ],
    solution: String.raw`Each cross section is a washer. The outer radius is the distance from $y = -1$ to $f$, which is $\dfrac{8}{x + 1} + 1$. The inner radius is the distance from $y = -1$ to $g$, which is $x^2 + 1$.

$$V = \pi\int_0^{k}\left[\left(\dfrac{8}{x + 1} + 1\right)^2 - \left(x^2 + 1\right)^2\right]dx = 157.324$$` },

  // ---------- Section II, Part B: no calculator ----------
  // Free response 3: velocity graph. x(6) = 1; distance 39/2; v(5.25) = -3/2, a = 6; x(11/2) = 1/4 is the least.
  { id: "calce2-f3a", type: "frq", skill: "u8", topic: "8.2", calc: false, set: "calce2-s12", part: "(a)",
    prompt: String.raw`Find the position of the particle at time $t = 6$.`,
    rows: [
      { name: "Net change", earns: String.raw`$x(6) = 10 + \displaystyle\int_0^6 v(t)\,dt$ with the integral found from the areas under the graph: $\displaystyle\int_0^6 v(t)\,dt = 0 - 9 + 0 = -9$.` },
      { name: "Position", earns: String.raw`$x(6) = 1$ meter` },
    ],
    solution: String.raw`$$x(6) = x(0) + \int_0^6 v(t)\,dt$$

From $0$ to $2$ the graph forms two triangles, one above the axis with area $\dfrac{1}{2}(1)(3) = \dfrac{3}{2}$ and one below with signed area $-\dfrac{3}{2}$, for a net of $0$. From $2$ to $5$ the region is a rectangle below the axis with signed area $-3 \cdot 3 = -9$. From $5$ to $6$ there are two triangles of area $\dfrac{3}{4}$, one below and one above the axis, for a net of $0$.

$$x(6) = 10 + 0 - 9 + 0 = 1 \text{ meter}$$` },
  { id: "calce2-f3b", type: "frq", skill: "u8", topic: "8.2", calc: false, set: "calce2-s12", part: "(b)",
    prompt: String.raw`Find the total distance the particle travels from $t = 0$ to $t = 8$.`,
    rows: [
      { name: "Integral", earns: String.raw`$\displaystyle\int_0^8 |v(t)|\,dt$, or the sum of the unsigned areas between the graph and the $t$-axis.` },
      { name: "Answer", earns: String.raw`$\dfrac{39}{2}$ meters` },
    ],
    solution: String.raw`The velocity is $0$ at $t = 1$ and at $t = \dfrac{11}{2}$ (on the segment from $(5, -3)$ to $(6, 3)$, $v = -3 + 6(t - 5)$). The unsigned areas are
$$\dfrac{3}{2} + \dfrac{3}{2} + 9 + \dfrac{3}{4} + \dfrac{3}{4} + 6 = \dfrac{39}{2}$$

The total distance is $\dfrac{39}{2}$ meters.` },
  { id: "calce2-f3c", type: "frq", skill: "u4", topic: "4.2", calc: false, set: "calce2-s12", part: "(c)",
    prompt: String.raw`Is the speed of the particle increasing or decreasing at time $t = 5.25$? Give a reason for your answer.`,
    rows: [
      { name: "Velocity and acceleration", earns: String.raw`$v(5.25) = -\dfrac{3}{2}$ and $v'(5.25) = 6$ (the slope of the segment).` },
      { name: "Conclusion with reason", earns: String.raw`The speed is decreasing, because the velocity is negative and the acceleration is positive (they have opposite signs).` },
    ],
    solution: String.raw`On $5 < t < 6$ the graph is the line from $(5, -3)$ to $(6, 3)$ with slope $6$, so $v(t) = -3 + 6(t - 5)$ and the acceleration is $v'(5.25) = 6$. Also $v(5.25) = -3 + 1.5 = -\dfrac{3}{2}$.

The velocity is negative and the acceleration is positive, so the speed is decreasing at $t = 5.25$.` },
  { id: "calce2-f3d", type: "frq", skill: "u5", topic: "5.5", calc: false, set: "calce2-s12", part: "(d)",
    prompt: String.raw`At what time $t$, for $0 \le t \le 8$, is the particle farthest to the left? Justify your answer.`,
    rows: [
      { name: "Candidates", earns: String.raw`Finds that $x'(t) = v(t) = 0$ at $t = 1$ and $t = \dfrac{11}{2}$, and considers the endpoints $t = 0$ and $t = 8$.` },
      { name: "Positions", earns: String.raw`$x(0) = 10$, $x(1) = \dfrac{23}{2}$, $x\!\left(\dfrac{11}{2}\right) = \dfrac{1}{4}$, $x(8) = 7$.` },
      { name: "Answer with justification", earns: String.raw`The particle is farthest to the left at $t = \dfrac{11}{2}$, because $\dfrac{1}{4}$ is less than the position at every other candidate.` },
    ],
    solution: String.raw`The position can have a minimum only where $v(t) = 0$ or at an endpoint. The velocity is $0$ at $t = 1$ and $t = \dfrac{11}{2}$.

$x(1) = 10 + \dfrac{3}{2} = \dfrac{23}{2}$. From $t = 1$ to $t = 5$ the particle moves left by $\dfrac{3}{2} + 9 = \dfrac{21}{2}$, so $x(5) = 1$. From $t = 5$ to $t = \dfrac{11}{2}$ it moves left by $\dfrac{3}{4}$, so $x\!\left(\dfrac{11}{2}\right) = \dfrac{1}{4}$. From $\dfrac{11}{2}$ to $8$ it moves right by $\dfrac{3}{4} + 6$, so $x(8) = 7$. Also $x(0) = 10$.

The least position is $\dfrac{1}{4}$, so the particle is farthest to the left at $t = \dfrac{11}{2}$.` },

  // Free response 4: table of R(t). R'(4) about 1.5; left sum 157; trapezoidal sum 153; MVT average rate on [8, 12] is -2.
  { id: "calce2-f4a", type: "frq", skill: "u2", topic: "2.3", calc: false, set: "calce2-s13", part: "(a)",
    prompt: String.raw`Use the data in the table to approximate $R'(4)$. Show the computation that leads to your answer, and indicate units of measure. Interpret the meaning of $R'(4)$ in the context of the problem.`,
    rows: [
      { name: "Estimate", earns: String.raw`$R'(4) \approx \dfrac{R(5) - R(3)}{5 - 3} = \dfrac{17 - 14}{2} = \dfrac{3}{2}$ terabytes per hour per hour.` },
      { name: "Interpretation", earns: String.raw`At $t = 4$ hours after midnight, the rate at which data moves through the network is increasing at approximately $1.5$ terabytes per hour per hour.` },
    ],
    solution: String.raw`$$R'(4) \approx \dfrac{R(5) - R(3)}{5 - 3} = \dfrac{17 - 14}{2} = 1.5 \text{ terabytes per hour per hour}$$

At $4$ hours after midnight, the rate of data movement is increasing at about $1.5$ terabytes per hour each hour.` },
  { id: "calce2-f4b", type: "frq", skill: "u6", topic: "6.2", calc: false, set: "calce2-s13", part: "(b)",
    prompt: String.raw`Use a left Riemann sum with the four subintervals indicated by the data in the table to approximate $\displaystyle\int_0^{12} R(t)\,dt$. Show the computation that leads to your answer. Using correct units, explain the meaning of $\displaystyle\int_0^{12} R(t)\,dt$ in the context of the problem.`,
    rows: [
      { name: "Left sum", earns: String.raw`$3(6) + 2(14) + 3(17) + 4(15)$` },
      { name: "Value", earns: String.raw`$157$` },
      { name: "Meaning with units", earns: String.raw`$\displaystyle\int_0^{12} R(t)\,dt$ is the total amount of data, in terabytes, that moves through the network from midnight to noon.` },
    ],
    solution: String.raw`$$\int_0^{12} R(t)\,dt \approx 3(6) + 2(14) + 3(17) + 4(15) = 18 + 28 + 51 + 60 = 157$$

The integral is the total amount of data that moves through the network during the $12$ hours after midnight, in terabytes.` },
  { id: "calce2-f4c", type: "frq", skill: "u6", topic: "6.2", calc: false, set: "calce2-s13", part: "(c)",
    prompt: String.raw`Use a trapezoidal sum with the four subintervals indicated by the data in the table to approximate $\displaystyle\int_0^{12} R(t)\,dt$.`,
    rows: [
      { name: "Trapezoidal sum", earns: String.raw`$\dfrac{3(6 + 14)}{2} + \dfrac{2(14 + 17)}{2} + \dfrac{3(17 + 15)}{2} + \dfrac{4(15 + 7)}{2}$` },
      { name: "Value", earns: String.raw`$153$` },
    ],
    solution: String.raw`$$\int_0^{12} R(t)\,dt \approx 30 + 31 + 48 + 44 = 153$$` },
  { id: "calce2-f4d", type: "frq", skill: "u5", topic: "5.1", calc: false, set: "calce2-s13", part: "(d)",
    prompt: String.raw`Is there a time $t$, $8 < t < 12$, at which $R'(t) = -2$? Justify your answer.`,
    rows: [
      { name: "Conditions", earns: String.raw`$R$ is differentiable on $(8, 12)$ and therefore continuous on $[8, 12]$.` },
      { name: "Conclusion", earns: String.raw`$\dfrac{R(12) - R(8)}{12 - 8} = \dfrac{7 - 15}{4} = -2$, so by the Mean Value Theorem there is a time $t$ with $8 < t < 12$ and $R'(t) = -2$.` },
    ],
    solution: String.raw`$R$ is differentiable, so it is continuous on $[8, 12]$ and differentiable on $(8, 12)$. The average rate of change is
$$\dfrac{R(12) - R(8)}{12 - 8} = \dfrac{7 - 15}{4} = -2.$$

By the Mean Value Theorem, yes: there is a time $t$ with $8 < t < 12$ such that $R'(t) = -2$.` },

  // Free response 5: conical cup, V = pi h^3 / 12. dh/dt at h = 4 is 5/(4 pi); dA/dt = 5/2; dA/dt = 10/h = 2 at h = 5.
  { id: "calce2-f5a", type: "frq", skill: "u4", topic: "4.5", calc: false, set: "calce2-s14", part: "(a)",
    prompt: String.raw`At the instant when the depth of the water is $4$ centimeters, how fast is the depth of the water increasing? Indicate units of measure.`,
    rows: [
      { name: "Volume in terms of h", earns: String.raw`$V = \dfrac{1}{3}\pi\left(\dfrac{h}{2}\right)^2 h = \dfrac{\pi}{12}h^3$` },
      { name: "Differentiates", earns: String.raw`$\dfrac{dV}{dt} = \dfrac{\pi}{4}h^2\dfrac{dh}{dt}$` },
      { name: "Answer with units", earns: String.raw`$\dfrac{dh}{dt} = \dfrac{5}{4\pi}$ centimeters per second` },
    ],
    solution: String.raw`Since $r = \dfrac{h}{2}$, $V = \dfrac{1}{3}\pi\left(\dfrac{h}{2}\right)^2 h = \dfrac{\pi}{12}h^3$.

$$\dfrac{dV}{dt} = \dfrac{\pi}{4}h^2\dfrac{dh}{dt}$$

With $\dfrac{dV}{dt} = 5$ and $h = 4$: $5 = \dfrac{\pi}{4}(16)\dfrac{dh}{dt} = 4\pi\dfrac{dh}{dt}$, so $\dfrac{dh}{dt} = \dfrac{5}{4\pi}$ centimeters per second.` },
  { id: "calce2-f5b", type: "frq", skill: "u4", topic: "4.5", calc: false, set: "calce2-s14", part: "(b)",
    prompt: String.raw`At the instant when the depth of the water is $4$ centimeters, how fast is the area $A$ of the water's surface increasing? Indicate units of measure.`,
    rows: [
      { name: "Area in terms of h", earns: String.raw`$A = \pi r^2 = \pi\left(\dfrac{h}{2}\right)^2 = \dfrac{\pi}{4}h^2$` },
      { name: "Differentiates", earns: String.raw`$\dfrac{dA}{dt} = \dfrac{\pi}{2}h\dfrac{dh}{dt}$` },
      { name: "Answer with units", earns: String.raw`$\dfrac{dA}{dt} = \dfrac{\pi}{2}(4)\cdot\dfrac{5}{4\pi} = \dfrac{5}{2}$ square centimeters per second` },
    ],
    solution: String.raw`$A = \dfrac{\pi}{4}h^2$, so $\dfrac{dA}{dt} = \dfrac{\pi}{2}h\dfrac{dh}{dt}$. At $h = 4$ with $\dfrac{dh}{dt} = \dfrac{5}{4\pi}$ from part (a):
$$\dfrac{dA}{dt} = \dfrac{\pi}{2}(4)\cdot\dfrac{5}{4\pi} = \dfrac{5}{2}$$

The area is increasing at $\dfrac{5}{2}$ square centimeters per second.` },
  { id: "calce2-f5c", type: "frq", skill: "u4", topic: "4.5", calc: false, set: "calce2-s14", part: "(c)",
    prompt: String.raw`At what depth $h$ is the area of the water's surface increasing at the rate of $2$ square centimeters per second?`,
    rows: [
      { name: "Rate in terms of h", earns: String.raw`$\dfrac{dh}{dt} = \dfrac{20}{\pi h^2}$ from $\dfrac{dV}{dt} = \dfrac{\pi}{4}h^2\dfrac{dh}{dt} = 5$, so $\dfrac{dA}{dt} = \dfrac{\pi}{2}h\cdot\dfrac{20}{\pi h^2} = \dfrac{10}{h}$.` },
      { name: "Equation", earns: String.raw`$\dfrac{10}{h} = 2$` },
      { name: "Answer", earns: String.raw`$h = 5$ centimeters` },
    ],
    solution: String.raw`From $\dfrac{dV}{dt} = \dfrac{\pi}{4}h^2\dfrac{dh}{dt} = 5$, $\dfrac{dh}{dt} = \dfrac{20}{\pi h^2}$. Then
$$\dfrac{dA}{dt} = \dfrac{\pi}{2}h\cdot\dfrac{20}{\pi h^2} = \dfrac{10}{h}.$$

Setting $\dfrac{10}{h} = 2$ gives $h = 5$ centimeters, which is inside the cup since $5 < 10$.` },

  // Free response 6: dy/dx = x e^{-y}, f(2) = 0. y'' = e^{-y} - x^2 e^{-2y} = -3; tangent y = 2(x - 2), f(2.1) about 0.2; y = ln(x^2/2 - 1).
  { id: "calce2-f6a", type: "frq", skill: "u3", topic: "3.6", calc: false, set: "calce2-s15", part: "(a)",
    prompt: String.raw`Find $\dfrac{d^2y}{dx^2}$ in terms of $x$ and $y$. Find the value of $\dfrac{d^2y}{dx^2}$ at the point $(2, 0)$.`,
    rows: [
      { name: "Second derivative", earns: String.raw`$\dfrac{d^2y}{dx^2} = e^{-y} - xe^{-y}\dfrac{dy}{dx}$, or an equivalent expression such as $e^{-y} - x^2e^{-2y}$.` },
      { name: "Value", earns: String.raw`$-3$` },
    ],
    solution: String.raw`$$\dfrac{d^2y}{dx^2} = e^{-y} + x\left(-e^{-y}\dfrac{dy}{dx}\right) = e^{-y} - x\cdot e^{-y}\cdot xe^{-y} = e^{-y} - x^2e^{-2y}$$

At $(2, 0)$: $e^{0} - 4e^{0} = 1 - 4 = -3$.` },
  { id: "calce2-f6b", type: "frq", skill: "u4", topic: "4.6", calc: false, set: "calce2-s15", part: "(b)",
    prompt: String.raw`Write an equation for the line tangent to the graph of $f$ at $x = 2$. Use the tangent line to approximate $f(2.1)$. Is the approximation greater than or less than $f(2.1)$? Give a reason for your answer.`,
    rows: [
      { name: "Tangent line", earns: String.raw`$\dfrac{dy}{dx} = 2e^{0} = 2$ at $(2, 0)$, so $y = 0 + 2(x - 2)$, or $y = 2x - 4$.` },
      { name: "Approximation", earns: String.raw`$f(2.1) \approx 0.2$` },
      { name: "Over or under with reason", earns: String.raw`The approximation is greater than $f(2.1)$, because $\dfrac{d^2y}{dx^2} = -3 < 0$ at $x = 2$, so the graph is concave down near $x = 2$ and lies below its tangent line.` },
    ],
    solution: String.raw`At $(2, 0)$, $\dfrac{dy}{dx} = xe^{-y} = 2$. The tangent line is $y = 2(x - 2)$, and $f(2.1) \approx 2(0.1) = 0.2$.

From part (a), $\dfrac{d^2y}{dx^2} = -3 < 0$ at $x = 2$, so the graph of $f$ is concave down near $x = 2$ and lies below its tangent line. The approximation $0.2$ is greater than $f(2.1)$.` },
  { id: "calce2-f6c", type: "frq", skill: "u7", topic: "7.7", calc: false, set: "calce2-s15", part: "(c)",
    prompt: String.raw`Find the particular solution $y = f(x)$ to the differential equation $\dfrac{dy}{dx} = xe^{-y}$ with initial condition $f(2) = 0$.`,
    rows: [
      { name: "Separation", earns: String.raw`$e^{y}\,dy = x\,dx$` },
      { name: "Antiderivatives", earns: String.raw`$e^{y} = \dfrac{x^2}{2} + C$` },
      { name: "Constant", earns: String.raw`Uses $y = 0$ when $x = 2$ to find $C = -1$.` },
      { name: "Solution", earns: String.raw`$y = \ln\!\left(\dfrac{x^2}{2} - 1\right)$` },
    ],
    solution: String.raw`$$e^{y}\,dy = x\,dx$$
$$e^{y} = \dfrac{x^2}{2} + C$$

With $y = 0$ when $x = 2$: $1 = 2 + C$, so $C = -1$. Then $e^{y} = \dfrac{x^2}{2} - 1$ and
$$y = \ln\!\left(\dfrac{x^2}{2} - 1\right)$$

(on the interval $x > \sqrt{2}$, which contains $x = 2$).` },
];

export default { forms: [{ id: "e2", name: "Practice Exam 2", group: "Practice exams", items }] };
