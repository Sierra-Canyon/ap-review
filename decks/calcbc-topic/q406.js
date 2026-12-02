// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq406-s1": { name: "A square root function", label: "Free response", intro: String.raw`Let $f$ be the function defined by $f(x) = \sqrt{5x + 4}$ for $x > 0$.`, sources: [] },
};

const items = [
  { id: "bq406-001", type: "mcq", skill: "u4", topic: "4.6", calc: false, difficulty: "easy",
    question: String.raw`A differentiable function $f$ has $f(-2) = 6$ and $f'(-2) = -3$. Using the line tangent to the graph of $f$ at $x = -2$, what is the approximate value of $f(-1.9)$?`,
    choices: [String.raw`$5.7$`, String.raw`$-2.4$`, String.raw`$6.3$`, String.raw`$11.7$`],
    why: [
      String.raw`$f(-1.9) \approx f(-2) + f'(-2)(0.1) = 6 - 3(0.1) = 5.7$.`,
      String.raw`The roles of $f(-2) = 6$ and $f'(-2) = -3$ are switched.`,
      String.raw`The sign of the change in $x$ is reversed: it is $0.1$.`,
      String.raw`This multiplies the slope by $x = -1.9$ instead of by the change in $x$, $0.1$.`,
    ], answer: 0 },
  { id: "bq406-002", type: "mcq", skill: "u4", topic: "4.6", calc: false, difficulty: "difficult",
    question: String.raw`A differentiable function $f$ has $f(4) = -1$ and $f'(4) = 2$. Let $g(x) = f\left(x^{2}\right) + x$. Using the line tangent to the graph of $g$ at $x = 2$, what is the approximate value of $g(2.1)$?`,
    choices: [String.raw`$1.9$`, String.raw`$1.3$`, String.raw`$1.8$`, String.raw`$-0.1$`],
    why: [
      String.raw`$g(2) = f(4) + 2 = 1$ and $g'(x) = 2xf'\left(x^{2}\right) + 1$, so $g'(2) = 4(2) + 1 = 9$. Then $g(2.1) \approx 1 + 9(0.1) = 1.9$.`,
      String.raw`The chain rule factor $2x$ is left out, so the slope is taken as $f'(4) + 1$.`,
      String.raw`The derivative of the $+\,x$ term is left out of $g'(2)$.`,
      String.raw`This uses $g(2) = f(4) = -1$ and leaves out the $+\,x$ term, which adds $2$.`,
    ], answer: 0 },
  { id: "bq406-003", type: "mcq", skill: "u4", topic: "4.6", calc: false, difficulty: "easy",
    question: String.raw`A differentiable function $f$ has $f(3) = -1$ and $f'(3) = 4$. Using the line tangent to the graph of $f$ at $x = 3$, what is the approximate value of $f(2.8)$?`,
    choices: [String.raw`$-1.8$`, String.raw`$4.2$`, String.raw`$-0.2$`, String.raw`$10.2$`],
    why: [
      String.raw`$f(2.8) \approx f(3) + f'(3)(-0.2) = -1 + 4(-0.2) = -1.8$.`,
      String.raw`The roles of $f(3) = -1$ and $f'(3) = 4$ are switched.`,
      String.raw`The sign of the change in $x$ is reversed: it is $-0.2$.`,
      String.raw`This multiplies the slope by $x = 2.8$ instead of by the change in $x$, $-0.2$.`,
    ], answer: 0 },
  { id: "bq406-004", type: "mcq", skill: "u4", topic: "4.6", calc: false, difficulty: "difficult",
    question: String.raw`A differentiable function $f$ has $f(4) = 3$ and $f'(4) = 5$. Let $g(x) = f\left(x^{2}\right) + x$. Using the line tangent to the graph of $g$ at $x = 2$, what is the approximate value of $g(2.1)$?`,
    choices: [String.raw`$7.1$`, String.raw`$5.6$`, String.raw`$7.0$`, String.raw`$5.1$`],
    why: [
      String.raw`$g(2) = f(4) + 2 = 5$ and $g'(x) = 2xf'\left(x^{2}\right) + 1$, so $g'(2) = 4(5) + 1 = 21$. Then $g(2.1) \approx 5 + 21(0.1) = 7.1$.`,
      String.raw`The chain rule factor $2x$ is left out, so the slope is taken as $f'(4) + 1$.`,
      String.raw`The derivative of the $+\,x$ term is left out of $g'(2)$.`,
      String.raw`This uses $g(2) = f(4) = 3$ and leaves out the $+\,x$ term, which adds $2$.`,
    ], answer: 0 },
  { id: "bq406-005", type: "mcq", skill: "u4", topic: "4.6", calc: false, difficulty: "easy",
    question: String.raw`A differentiable function $f$ has $f(3) = -1$ and $f'(3) = -3$. Using the line tangent to the graph of $f$ at $x = 3$, what is the approximate value of $f(3.1)$?`,
    choices: [String.raw`$-1.3$`, String.raw`$-3.1$`, String.raw`$-0.7$`, String.raw`$-10.3$`],
    why: [
      String.raw`$f(3.1) \approx f(3) + f'(3)(0.1) = -1 - 3(0.1) = -1.3$.`,
      String.raw`The roles of $f(3) = -1$ and $f'(3) = -3$ are switched.`,
      String.raw`The sign of the change in $x$ is reversed: it is $0.1$.`,
      String.raw`This multiplies the slope by $x = 3.1$ instead of by the change in $x$, $0.1$.`,
    ], answer: 0 },
  { id: "bq406-006", type: "mcq", skill: "u4", topic: "4.6", calc: false, difficulty: "easy",
    question: String.raw`A differentiable function $f$ has $f(-2) = -1$ and $f'(-2) = 4$. Using the line tangent to the graph of $f$ at $x = -2$, what is the approximate value of $f(-2.2)$?`,
    choices: [String.raw`$-1.8$`, String.raw`$4.2$`, String.raw`$-0.2$`, String.raw`$-9.8$`],
    why: [
      String.raw`$f(-2.2) \approx f(-2) + f'(-2)(-0.2) = -1 + 4(-0.2) = -1.8$.`,
      String.raw`The roles of $f(-2) = -1$ and $f'(-2) = 4$ are switched.`,
      String.raw`The sign of the change in $x$ is reversed: it is $-0.2$.`,
      String.raw`This multiplies the slope by $x = -2.2$ instead of by the change in $x$, $-0.2$.`,
    ], answer: 0 },
  { id: "bq406-f1a", type: "frq", skill: "u4", topic: "4.6", calc: false, set: "bq406-s1", part: "(a)", prompt: String.raw`Write an equation for the line tangent to the graph of $f$ at $x = 1$.`,
    rows: [{ name: "Derivative at 1", earns: String.raw`$f'(x) = \dfrac{5}{2\sqrt{5x + 4}}$ and $f'(1) = \dfrac{5}{6}$` }, { name: "Equation", earns: String.raw`$y - 3 = \dfrac{5}{6}(x - 1)$` }],
    solution: String.raw`$f(1) = 3$ and $f'(x) = \dfrac{5}{2\sqrt{5x + 4}}$, so $f'(1) = \dfrac{5}{6}$. An equation of the tangent line is $y - 3 = \dfrac{5}{6}(x - 1)$.` },
  { id: "bq406-f1b", type: "frq", skill: "u4", topic: "4.6", calc: false, set: "bq406-s1", part: "(b)", prompt: String.raw`Use the tangent line from part (a) to approximate $f(1.3)$. Is this approximation greater than or less than the actual value of $f(1.3)$? Give a reason for your answer.`,
    rows: [{ name: "Approximation", earns: String.raw`$f(1.3) \approx 3 + \dfrac{5}{6}(0.3) = \dfrac{13}{4}$` }, { name: "Comparison with reason", earns: String.raw`Greater than the actual value, because $f''(x) = -\dfrac{25}{4(5x + 4)^{3/2}} < 0$, so the graph is concave down and lies below its tangent line` }],
    solution: String.raw`The tangent line gives $f(1.3) \approx 3 + \dfrac{5}{6}(0.3) = 3.25 = \dfrac{13}{4}$. Since $f''(x) = -\dfrac{25}{4(5x + 4)^{3/2}} < 0$ for $x > 0$, the graph of $f$ is concave down, so it lies below its tangent line near $x = 1$. The approximation is greater than the actual value of $f(1.3)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq406", name: "Topic 4.6 Quiz: Local Linearity and Linearization", group: "Unit 4: Contextual Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
