// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq607-005-s": { name: "The graph of f'", label: "Graph", intro: String.raw`The graph of $f'$, the derivative of a differentiable function $f$, on the interval $0 \le x \le 7$ is shown below. It consists of line segments and a quarter circle.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 7], y: [-4, 4], step: 1, xname: "x", yname: "y", fns: [{ f: (x) => 1 * Math.sqrt(Math.max(0, 4 - (x - (0)) ** 2)), from: 0, to: 2 }], segments: [[2, 0, 5, -3], [5, -3, 7, 3]], dots: [[0, 2, "closed"], [7, 3, "closed"]], alt: "Graph of f prime for x from 0 to 7, made of the upper quarter of the circle of radius 2 centered at (0, 0), from (0, 2) to (2, 0); then a line segment from (2, 0) to (5, -3); then a line segment from (5, -3) to (7, 3)." }) }] }] },
  "bq607-006-s": { name: "The graph of f'", label: "Graph", intro: String.raw`The graph of $f'$, the derivative of a differentiable function $f$, on the interval $0 \le x \le 6$ is shown below. It consists of 3 line segments.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 6], y: [-3, 5], step: 1, xname: "x", yname: "y", segments: [[0, 4, 2, 0], [2, 0, 4, -2], [4, -2, 6, 2]], dots: [[0, 4, "closed"], [6, 2, "closed"]], alt: "Graph of f prime for x from 0 to 6, made of a line segment from (0, 4) to (2, 0); then a line segment from (2, 0) to (4, -2); then a line segment from (4, -2) to (6, 2)." }) }] }] },
  "bq607-s1": { name: "A function and its derivative", label: "Free response", intro: String.raw`The function $f$ is differentiable for $x \ge 0$, with $f'(x) = \dfrac{1}{2x + 1}$ and $f(0) = 5$.`, sources: [{ title: "", blocks: [{ p: String.raw`The derivative $f'$ is continuous for $x \ge 0$.` }] }] },
};

const items = [
  { id: "bq607-001", type: "mcq", skill: "u6", topic: "6.7", calc: false, difficulty: "easy",
    question: String.raw`What is the value of $\displaystyle\int_{-1}^{2} \left(x^{2} - 2 x + 1\right)dx$?`,
    choices: [String.raw`$3$`, String.raw`$-3$`, String.raw`$\frac{2}{3}$`, String.raw`$6$`],
    why: [
      String.raw`An antiderivative is $F(x) = \frac{x^{3}}{3} - x^{2} + x$, and $F(2) - F(-1) = 3$.`,
      String.raw`This subtracts values of the integrand, not of an antiderivative.`,
      String.raw`This is $F(2)$ alone. The value $F(-1)$ must be subtracted.`,
      String.raw`This differentiates the integrand and evaluates the derivative at the limits, instead of using an antiderivative.`,
    ], answer: 0 },
  { id: "bq607-002", type: "mcq", skill: "u6", topic: "6.7", calc: false, difficulty: "easy",
    question: String.raw`What is the value of $\displaystyle\int_{0}^{\frac{2 \pi}{3}} \sin x\,dx$?`,
    choices: [String.raw`$\frac{3}{2}$`, String.raw`$- \frac{3}{2}$`, String.raw`$\frac{\sqrt{3}}{2}$`, String.raw`$\frac{1}{2}$`],
    why: [
      String.raw`An antiderivative is $- \cos x$, so the value is $- \cos x\Big|_{0}^{\frac{2 \pi}{3}} = \frac{3}{2}$.`,
      String.raw`This uses $\cos x$ as the antiderivative. The derivative of $\cos x$ is $-\sin x$, so the antiderivative of $\sin x$ is $-\cos x$.`,
      String.raw`This subtracts values of the integrand at the limits, not values of an antiderivative.`,
      String.raw`This evaluates the antiderivative at the upper limit only. Its value at $0$ must be subtracted.`,
    ], answer: 0 },
  { id: "bq607-003", type: "mcq", skill: "u6", topic: "6.7", calc: false, difficulty: "easy",
    question: String.raw`What is the value of $\displaystyle\int_{0}^{1} e^{2x}\,dx$?`,
    choices: [String.raw`$\frac{e^{2} - 1}{2}$`, String.raw`$e^{2} - 1$`, String.raw`$2\left(e^{2} - 1\right)$`, String.raw`$\frac{e^{2}}{2}$`],
    why: [
      String.raw`An antiderivative is $\dfrac{1}{2}e^{2x}$, so the value is $\dfrac{1}{2}\left(e^{2} - e^{0}\right) = \dfrac{e^{2} - 1}{2}$.`,
      String.raw`This uses $e^{2x}$ as the antiderivative. By the chain rule its derivative is $2e^{2x}$, so the factor $\dfrac{1}{2}$ is needed.`,
      String.raw`This multiplies by $2$, as when differentiating. Antidifferentiating divides by $2$.`,
      String.raw`This leaves out the value at the lower limit, $\dfrac{1}{2}e^{0} = \dfrac{1}{2}$.`,
    ], answer: 0 },
  { id: "bq607-004", type: "mcq", skill: "u6", topic: "6.7", calc: false, difficulty: "moderate",
    question: String.raw`A particle moves along a line with velocity $v(t) = 3 t^{2} - 2$. At time $t = 0$ its position is $3$. What is its position at time $t = 3$?`,
    choices: [String.raw`$24$`, String.raw`$21$`, String.raw`$25$`, String.raw`$28$`],
    why: [
      String.raw`Position at $t = 3$ is $3 + \displaystyle\int_{0}^{3} \left(3 t^{2} - 2\right)dt = 3 + 21 = 24$.`,
      String.raw`This is the displacement, $\displaystyle\int_{0}^{3} v(t)\,dt$. The starting position $3$ must be added.`,
      String.raw`This is the velocity at $t = 3$, not the position.`,
      String.raw`This adds the velocity at the end to the starting position. The change in position is the integral of the velocity.`,
    ], answer: 0 },
  { id: "bq607-005", set: "bq607-005-s", type: "mcq", skill: "u6", topic: "6.7", calc: false, difficulty: "moderate",
    question: String.raw`If $f(0) = 2$, what is the value of $f(7)$?`,
    choices: [String.raw`$\pi - \frac{5}{2}$`, String.raw`$\pi - \frac{9}{2}$`, String.raw`$\frac{19}{2} + \pi$`, String.raw`$5$`],
    why: [
      String.raw`By the Fundamental Theorem, $f(7) = f(0) + \displaystyle\int_{0}^{7} f'(x)\,dx = 2 + \left(\pi - \frac{9}{2}\right) = \pi - \frac{5}{2}$, using signed areas under the graph of $f'$.`,
      String.raw`This is $\displaystyle\int_{0}^{7} f'(x)\,dx = f(7) - f(0)$, the change in $f$. The starting value $f(0) = 2$ must be added.`,
      String.raw`This adds the areas of all the regions. Where the graph of $f'$ is below the axis, $f$ decreases, so those areas are subtracted.`,
      String.raw`This adds $f'(7)$, a single value read from the graph, instead of the area under the graph of $f'$.`,
    ], answer: 0 },
  { id: "bq607-006", set: "bq607-006-s", type: "mcq", skill: "u6", topic: "6.7", calc: false, difficulty: "difficult",
    question: String.raw`If $f(6) = -2$, what is the value of $f(1)$?`,
    choices: [String.raw`$-1$`, String.raw`$-3$`, String.raw`$-7$`, String.raw`$1$`],
    why: [
      String.raw`$f(6) - f(1) = \displaystyle\int_{1}^{6} f'(x)\,dx = -1$ from the signed areas, so $f(1) = -2 - \left(-1\right) = -1$.`,
      String.raw`This adds the integral. Moving left from $x = 6$ to $x = 1$ undoes the change, so $f(1) = f(6) - \displaystyle\int_{1}^{6} f'(x)\,dx$.`,
      String.raw`This subtracts the areas of all the regions as if they were positive. Area below the axis is a negative change in $f$.`,
      String.raw`This leaves out the known value $f(6) = -2$.`,
    ], answer: 0 },
  { id: "bq607-f1a", type: "frq", skill: "u6", topic: "6.7", calc: false, set: "bq607-s1", part: "(a)", prompt: String.raw`Find the value of $\displaystyle\int_{0}^{4} f'(x)\,dx$.`,
    rows: [{ name: "Antiderivative", earns: String.raw`$\dfrac{1}{2}\ln(2x + 1)$` }, { name: "Answer", earns: String.raw`$\dfrac{1}{2}\ln 9 = \ln 3$` }],
    solution: String.raw`$\displaystyle\int_{0}^{4} \dfrac{1}{2x + 1}\,dx = \dfrac{1}{2}\ln|2x + 1|\Big|_{0}^{4} = \dfrac{1}{2}\ln 9 - \dfrac{1}{2}\ln 1 = \ln 3$.` },
  { id: "bq607-f1b", type: "frq", skill: "u6", topic: "6.7", calc: false, set: "bq607-s1", part: "(b)", prompt: String.raw`Find the value of $f(4)$.`,
    rows: [{ name: "Answer", earns: String.raw`$f(4) = f(0) + \displaystyle\int_{0}^{4} f'(x)\,dx = 5 + \ln 3$` }],
    solution: String.raw`By the Fundamental Theorem of Calculus, $f(4) = f(0) + \displaystyle\int_{0}^{4} f'(x)\,dx = 5 + \ln 3$.` },
  { id: "bq607-f1c", type: "frq", skill: "u6", topic: "6.7", calc: false, set: "bq607-s1", part: "(c)", prompt: String.raw`Find the average rate of change of $f$ on the interval $[0, 4]$.`,
    rows: [{ name: "Answer", earns: String.raw`$\dfrac{f(4) - f(0)}{4 - 0} = \dfrac{\ln 3}{4}$` }],
    solution: String.raw`$\dfrac{f(4) - f(0)}{4 - 0} = \dfrac{\ln 3}{4}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq607", name: "Topic 6.7 Quiz: The Fundamental Theorem and Definite Integrals", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
