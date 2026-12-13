// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq604-006-s": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the continuous function $f$ on the interval $-4 \le x \le 4$ is shown below. It consists of 3 line segments. Let $g$ be the function defined by $g(x) = \displaystyle\int_{0}^{x} f(t)\,dt$.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-4, 4], y: [-3, 3], step: 1, xname: "x", yname: "y", segments: [[-4, -2, -2, 2], [-2, 2, 2, -2], [2, -2, 4, 2]], dots: [[-4, -2, "closed"], [4, 2, "closed"]], alt: "Graph of f for x from -4 to 4, made of a line segment from (-4, -2) to (-2, 2); then a line segment from (-2, 2) to (2, -2); then a line segment from (2, -2) to (4, 2)." }) }] }] },
  "bq604-005-s": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the continuous function $f$ on the interval $-4 \le x \le 4$ is shown below. It consists of 3 line segments. Let $g$ be the function defined by $g(x) = \displaystyle\int_{2}^{x} f(t)\,dt$.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-4, 4], y: [-3, 3], step: 1, xname: "x", yname: "y", segments: [[-4, -2, -2, 2], [-2, 2, 2, -2], [2, -2, 4, 2]], dots: [[-4, -2, "closed"], [4, 2, "closed"]], alt: "Graph of f for x from -4 to 4, made of a line segment from (-4, -2) to (-2, 2); then a line segment from (-2, 2) to (2, -2); then a line segment from (2, -2) to (4, 2)." }) }] }] },
  "bq604-s1": { name: "An accumulation function", label: "Free response", intro: String.raw`Let $G(x) = \displaystyle\int_{4}^{x^{2}} \sqrt{t^{2} + 9}\,dt$ for $x > 0$.`, sources: [{ title: "", blocks: [{ p: String.raw`The integrand $\sqrt{t^{2} + 9}$ is continuous for all $t$.` }] }] },
};

const items = [
  { id: "bq604-001", type: "mcq", skill: "u6", topic: "6.4", calc: false, difficulty: "moderate",
    question: String.raw`If $F(x) = \displaystyle\int_{1}^{2 x} \cos\left(t^{2}\right)\,dt$, then $F'(x) =$`,
    choices: [String.raw`$2 \cos\left(4 x^{2}\right)$`, String.raw`$\cos\left(4 x^{2}\right)$`, String.raw`$- 8 x \sin\left(4 x^{2}\right)$`, String.raw`$2 \cos\left(4 x^{2}\right) - \cos 1$`],
    why: [
      String.raw`By the Fundamental Theorem of Calculus and the chain rule, $F'(x) = f\left(2 x\right) \cdot \dfrac{d}{dx}\left(2 x\right)$ with $f(t) = \cos\left(t^{2}\right)$.`,
      String.raw`This evaluates the integrand at $2 x$ but leaves out the chain rule factor $2$.`,
      String.raw`This differentiates the integrand. By the Fundamental Theorem, the integrand is evaluated at the upper limit, not differentiated.`,
      String.raw`This also subtracts the integrand's value at the lower limit, $f(1) = \cos 1$. The constant lower limit contributes nothing to $F'(x)$.`,
    ], answer: 0 },
  { id: "bq604-002", type: "mcq", skill: "u6", topic: "6.4", calc: false, difficulty: "moderate",
    question: String.raw`If $H(x) = \displaystyle\int_{x^{2}}^{3} \sqrt{1 + t^{3}}\,dt$, then $H'(x) =$`,
    choices: [String.raw`$- 2 x \sqrt{x^{6} + 1}$`, String.raw`$2 x \sqrt{x^{6} + 1}$`, String.raw`$- \sqrt{x^{6} + 1}$`, String.raw`$2 \sqrt{7} - \sqrt{x^{6} + 1}$`],
    why: [
      String.raw`Reversing the limits, $H(x) = -\displaystyle\int_{3}^{x^{2}} f(t)\,dt$, so by the Fundamental Theorem and the chain rule $H'(x) = -f\left(x^{2}\right) \cdot 2x$.`,
      String.raw`The variable is the lower limit, so reversing the limits to put $x^{2}$ on top brings in a negative sign.`,
      String.raw`The sign is right, but the chain rule factor $2x$ from the limit $x^{2}$ is missing.`,
      String.raw`This evaluates the integrand at the two limits and subtracts, as if it were an antiderivative.`,
    ], answer: 0 },
  { id: "bq604-003", type: "mcq", skill: "u6", topic: "6.4", calc: false, difficulty: "difficult",
    question: String.raw`If $G(x) = \displaystyle\int_{x}^{x^{2}} \cos\left(t^{2}\right)\,dt$, then $G'(x) =$`,
    choices: [String.raw`$2 x \cos\left(x^{4}\right) - \cos\left(x^{2}\right)$`, String.raw`$\cos\left(x^{4}\right) - \cos\left(x^{2}\right)$`, String.raw`$2 x \cos\left(x^{4}\right) + \cos\left(x^{2}\right)$`, String.raw`$2 x \cos\left(x^{4}\right)$`],
    why: [
      String.raw`Split at a constant: $G(x) = \displaystyle\int_{0}^{x^{2}} f(t)\,dt - \displaystyle\int_{0}^{x} f(t)\,dt$ with $f(t) = \cos\left(t^{2}\right)$. The first part has derivative $2x f\left(x^{2}\right)$ and the second has derivative $f(x)$.`,
      String.raw`This leaves out the chain rule factor $2x$ from the upper limit $x^{2}$.`,
      String.raw`The lower limit is subtracted. Its term enters with a negative sign, $-f(x)$.`,
      String.raw`This drops the variable lower limit. Since the lower limit is $x$, not a constant, it adds the term $-f(x)$.`,
    ], answer: 0 },
  { id: "bq604-004", type: "mcq", skill: "u6", topic: "6.4", calc: false, difficulty: "easy",
    question: String.raw`Let $G(x) = \displaystyle\int_{1}^{x} \left(2 t^{3} + 3 t - 1\right)dt$. What is the value of $G'(3)$?`,
    choices: [String.raw`$62$`, String.raw`$50$`, String.raw`$57$`, String.raw`$58$`],
    why: [
      String.raw`By the Fundamental Theorem of Calculus, $G'(x) = 2 x^{3} + 3 x - 1$, so $G'(3) = 62$.`,
      String.raw`This is $G(3)$, the value of the integral. $G'(3)$ is the integrand at $3$.`,
      String.raw`This differentiates the integrand. By the Fundamental Theorem, $G'(x)$ is the integrand itself.`,
      String.raw`This subtracts the integrand's value at $1$. The constant lower limit adds nothing to $G'(x)$.`,
    ], answer: 0 },
  { id: "bq604-005", set: "bq604-005-s", type: "mcq", skill: "u6", topic: "6.4", calc: false, difficulty: "moderate",
    question: String.raw`What is the value of $g''(-3)$?`,
    choices: [String.raw`$2$`, String.raw`$0$`, String.raw`$-1$`, String.raw`$\frac{1}{2}$`],
    why: [
      String.raw`$g'(x) = f(x)$, so $g''(x) = f'(x)$. At $x = -3$ the graph of $f$ is the segment from $(-4, -2)$ to $(-2, 2)$, with slope $\dfrac{2 + 2}{-2 + 4} = 2$.`,
      String.raw`This is $f(-3) = g'(-3)$, the first derivative of $g$.`,
      String.raw`This is $g(-3) = \displaystyle\int_{2}^{-3} f(t)\,dt = -1$, the value of $g$, not of $g''$.`,
      String.raw`This divides the run by the rise. The slope of a segment is the rise over the run.`,
    ], answer: 0 },
  { id: "bq604-006", set: "bq604-006-s", type: "mcq", skill: "u6", topic: "6.4", calc: false, difficulty: "difficult",
    question: String.raw`Which of the following is an equation of the line tangent to the graph of $g$ at $x = -1$?`,
    choices: [String.raw`$y = -\frac{1}{2} + (x + 1)$`, String.raw`$y = -\frac{1}{2} - (x + 1)$`, String.raw`$y = 1 - \frac{1}{2}(x + 1)$`, String.raw`$y = \frac{1}{2} + (x + 1)$`],
    why: [
      String.raw`$g(-1) = \displaystyle\int_{0}^{-1} f(t)\,dt = -\frac{1}{2}$ from the signed areas, and $g'(-1) = f(-1) = 1$. The tangent line is $y = g(-1) + g'(-1)(x - -1)$.`,
      String.raw`This uses $f'(-1) = -1$ as the slope. The slope of the tangent line to $g$ is $g'(-1) = f(-1)$.`,
      String.raw`This swaps the two values: the point on the graph of $g$ is $\left(-1, g(-1)\right)$ and the slope is $f(-1)$.`,
      String.raw`The slope is right, but the value of $g$ counts every region as positive area. Regions below the axis count as negative, and so does an integral whose upper limit is less than its lower limit.`,
    ], answer: 0 },
  { id: "bq604-f1a", type: "frq", skill: "u6", topic: "6.4", calc: false, set: "bq604-s1", part: "(a)", prompt: String.raw`Find $G(2)$.`,
    rows: [{ name: "Answer", earns: String.raw`$G(2) = 0$` }],
    solution: String.raw`$G(2) = \displaystyle\int_{4}^{4} \sqrt{t^{2} + 9}\,dt = 0$, because the limits of integration are equal.` },
  { id: "bq604-f1b", type: "frq", skill: "u6", topic: "6.4", calc: false, set: "bq604-s1", part: "(b)", prompt: String.raw`Find $G'(x)$.`,
    rows: [{ name: "Chain rule factor", earns: String.raw`Factor of $2x$ from the derivative of the upper limit $x^{2}$` }, { name: "Answer", earns: String.raw`$G'(x) = 2x\sqrt{x^{4} + 9}$` }],
    solution: String.raw`By the Fundamental Theorem of Calculus and the chain rule, $G'(x) = \sqrt{\left(x^{2}\right)^{2} + 9} \cdot \dfrac{d}{dx}\left(x^{2}\right) = 2x\sqrt{x^{4} + 9}$.` },
  { id: "bq604-f1c", type: "frq", skill: "u6", topic: "6.4", calc: false, set: "bq604-s1", part: "(c)", prompt: String.raw`Write an equation for the line tangent to the graph of $G$ at $x = 2$.`,
    rows: [{ name: "Tangent line", earns: String.raw`$y = 20(x - 2)$, using $G(2) = 0$ and $G'(2) = 20$` }],
    solution: String.raw`$G'(2) = 2(2)\sqrt{16 + 9} = 4(5) = 20$ and $G(2) = 0$. An equation of the tangent line is $y = 20(x - 2)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq604", name: "Topic 6.4 Quiz: The Fundamental Theorem and Accumulation Functions", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
