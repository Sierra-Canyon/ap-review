// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq606-001-s": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the continuous function $f$ on the interval $0 \le x \le 8$ is shown below. It consists of line segments and a quarter circle.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 9], y: [-3, 3], step: 1, xname: "x", yname: "y", fns: [{ f: (x) => 1 * Math.sqrt(Math.max(0, 4 - (x - (2)) ** 2)), from: 2, to: 4 }], segments: [[0, -2, 2, 2], [4, 0, 6, -2], [6, -2, 8, 0]], dots: [[0, -2, "closed"], [8, 0, "closed"]], alt: "Graph of f for x from 0 to 8, made of a line segment from (0, -2) to (2, 2); then the upper quarter of the circle of radius 2 centered at (2, 0), from (2, 2) to (4, 0); then a line segment from (4, 0) to (6, -2); then a line segment from (6, -2) to (8, 0)." }) }] }] },
  "bq606-s1": { name: "Integrals of f and g", label: "Free response", intro: String.raw`The functions $f$ and $g$ are continuous on the interval $[0, 7]$. The following values are known: $\displaystyle\int_{0}^{3} f(x)\,dx = 4$, $\displaystyle\int_{3}^{7} f(x)\,dx = -6$, $\displaystyle\int_{0}^{3} g(x)\,dx = -1$, and $\displaystyle\int_{0}^{7} g(x)\,dx = 5$.`, sources: [{ title: "", blocks: [{ p: String.raw`Use properties of definite integrals to answer each part.` }] }] },
};

const items = [
  { id: "bq606-001", set: "bq606-001-s", type: "mcq", skill: "u6", topic: "6.6", calc: false, difficulty: "difficult",
    question: String.raw`What is the value of $\displaystyle\int_{1}^{8} \left(2f(x) - 1\right)dx$?`,
    choices: [String.raw`$2\pi - 13$`, String.raw`$2\pi - 7$`, String.raw`$3 + 2\pi$`, String.raw`$\pi - 10$`],
    why: [
      String.raw`$\displaystyle\int_{1}^{8} f(x)\,dx = \pi - 3$ from the signed areas, so the value is $2\left(\pi - 3\right) - 1(7) = 2\pi - 13$.`,
      String.raw`This integrates the constant $-1$ as $-1$ instead of $-1$ times the length of the interval, $7$.`,
      String.raw`This adds the areas of all the regions. Regions below the $x$-axis count as negative.`,
      String.raw`This leaves out the factor $2$ in front of $f$.`,
    ], answer: 0 },
  { id: "bq606-002", type: "mcq", skill: "u6", topic: "6.6", calc: false, difficulty: "easy",
    question: String.raw`If $\displaystyle\int_{1}^{5} f(x)\,dx = 3$ and $\displaystyle\int_{1}^{5} g(x)\,dx = 4$, what is $\displaystyle\int_{1}^{5} \left(2f(x) + 2g(x)\right)dx$?`,
    choices: [String.raw`$14$`, String.raw`$7$`, String.raw`$10$`, String.raw`$48$`],
    why: [
      String.raw`The integral of a sum is the sum of the integrals, and constant factors come out: $2(3) + 2(4) = 14$.`,
      String.raw`This leaves out both constant factors. Each integral is multiplied by its coefficient.`,
      String.raw`This leaves out the factor $2$ in front of $g$.`,
      String.raw`This multiplies the pieces. The integral of a sum is a sum of integrals, not a product.`,
    ], answer: 0 },
  { id: "bq606-003", type: "mcq", skill: "u6", topic: "6.6", calc: false, difficulty: "easy",
    question: String.raw`If $\displaystyle\int_{1}^{9} f(x)\,dx = -3$ and $\displaystyle\int_{1}^{4} f(x)\,dx = 3$, what is $\displaystyle\int_{4}^{9} f(x)\,dx$?`,
    choices: [String.raw`$-6$`, String.raw`$0$`, String.raw`$6$`, String.raw`$- \frac{15}{8}$`],
    why: [
      String.raw`$\displaystyle\int_{1}^{4} f + \displaystyle\int_{4}^{9} f = \displaystyle\int_{1}^{9} f$, so $\displaystyle\int_{4}^{9} f(x)\,dx = -3 - 3 = -6$.`,
      String.raw`This adds the two given integrals. The two pieces add up to the whole, so subtract to find the missing piece.`,
      String.raw`This subtracts in the wrong order: the whole minus the known piece gives the missing piece.`,
      String.raw`This splits $-3$ in proportion to the lengths of the intervals, as if $f$ were constant.`,
    ], answer: 0 },
  { id: "bq606-004", type: "mcq", skill: "u6", topic: "6.6", calc: false, difficulty: "easy",
    question: String.raw`If $\displaystyle\int_{2}^{6} f(x)\,dx = 3$, what is $\displaystyle\int_{6}^{2} 2f(x)\,dx$?`,
    choices: [String.raw`$-6$`, String.raw`$6$`, String.raw`$-3$`, String.raw`$- \frac{3}{2}$`],
    why: [
      String.raw`Switching the limits changes the sign, and the constant factor comes out: $-2(3) = -6$.`,
      String.raw`Reversing the limits of integration changes the sign.`,
      String.raw`The sign change is right, but the constant factor $2$ is left out.`,
      String.raw`This divides by $2$. A constant factor in the integrand multiplies the integral.`,
    ], answer: 0 },
  { id: "bq606-005", type: "mcq", skill: "u6", topic: "6.6", calc: false, difficulty: "difficult",
    question: String.raw`If $\displaystyle\int_{0}^{5} f(x)\,dx = 7$, what is the value of $\displaystyle\int_{5}^{0} \left(2f(x) + 4\right)dx$?`,
    choices: [String.raw`$-34$`, String.raw`$34$`, String.raw`$-18$`, String.raw`$-27$`],
    why: [
      String.raw`$\displaystyle\int_{0}^{5} \left(2f(x) + 4\right)dx = 2(7) + 4(5) = 34$. Reversing the limits changes the sign: $-34$.`,
      String.raw`This is the integral from the lower number to the higher one. Reversing the limits changes the sign.`,
      String.raw`This integrates the constant $4$ as $4$. Over an interval of length $5$ it contributes $4(5) = 20$.`,
      String.raw`This leaves out the factor $2$ in front of $f$.`,
    ], answer: 0 },
  { id: "bq606-006", type: "mcq", skill: "u6", topic: "6.6", calc: false, difficulty: "moderate",
    question: String.raw`If $\displaystyle\int_{0}^{3} f(x)\,dx = 5$, what is the value of $\displaystyle\int_{2}^{5} 2f(x - 2)\,dx$?`,
    choices: [String.raw`$10$`, String.raw`$-2$`, String.raw`$5$`, String.raw`$-10$`],
    why: [
      String.raw`The graph of $f(x - 2)$ is the graph of $f$ shifted $2$ units right, so its integral from $2$ to $5$ equals $\displaystyle\int_{0}^{3} f(x)\,dx = 5$. With the factor $2$, the value is $10$.`,
      String.raw`This treats $f(x - 2)$ as $f(x) - 2$. Replacing $x$ with $x - 2$ shifts the graph right; it does not lower it.`,
      String.raw`The shift is handled correctly, but the factor $2$ is left out.`,
      String.raw`The limits are not reversed here, so there is no sign change.`,
    ], answer: 0 },
  { id: "bq606-f1a", type: "frq", skill: "u6", topic: "6.6", calc: false, set: "bq606-s1", part: "(a)", prompt: String.raw`Find the value of $\displaystyle\int_{0}^{7} \left(2f(x) + 3\right)dx$.`,
    rows: [{ name: "Splitting and the value of the integral of f", earns: String.raw`$\displaystyle\int_{0}^{7} f(x)\,dx = 4 + (-6) = -2$ and $\displaystyle\int_{0}^{7} 3\,dx = 21$` }, { name: "Answer", earns: String.raw`$2(-2) + 21 = 17$` }],
    solution: String.raw`$\displaystyle\int_{0}^{7} f(x)\,dx = \int_{0}^{3} f(x)\,dx + \int_{3}^{7} f(x)\,dx = 4 + (-6) = -2$, so $\displaystyle\int_{0}^{7} \left(2f(x) + 3\right)dx = 2(-2) + 3(7) = 17$.` },
  { id: "bq606-f1b", type: "frq", skill: "u6", topic: "6.6", calc: false, set: "bq606-s1", part: "(b)", prompt: String.raw`Find the value of $\displaystyle\int_{7}^{3} f(x)\,dx$.`,
    rows: [{ name: "Answer", earns: String.raw`$6$` }],
    solution: String.raw`Reversing the limits changes the sign: $\displaystyle\int_{7}^{3} f(x)\,dx = -\int_{3}^{7} f(x)\,dx = 6$.` },
  { id: "bq606-f1c", type: "frq", skill: "u6", topic: "6.6", calc: false, set: "bq606-s1", part: "(c)", prompt: String.raw`Find the value of $\displaystyle\int_{3}^{7} \left(f(x) - g(x)\right)dx$.`,
    rows: [{ name: "Answer", earns: String.raw`$-12$` }],
    solution: String.raw`$\displaystyle\int_{3}^{7} g(x)\,dx = \int_{0}^{7} g(x)\,dx - \int_{0}^{3} g(x)\,dx = 5 - (-1) = 6$, so $\displaystyle\int_{3}^{7} \left(f(x) - g(x)\right)dx = -6 - 6 = -12$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq606", name: "Topic 6.6 Quiz: Applying Properties of Definite Integrals", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
