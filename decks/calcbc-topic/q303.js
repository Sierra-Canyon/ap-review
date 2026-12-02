// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq303-s1": { name: "Derivative of an inverse function", label: "Free response", intro: String.raw`Let $f(x) = x^{3} + 2x + 1$, and let $g$ be the inverse function of $f$.`, sources: [] },
};

const items = [
  { id: "bq303-001", type: "mcq", skill: "u3", topic: "3.3", calc: false, difficulty: "easy",
    question: String.raw`The function $f$ is differentiable and one-to-one, with $f(2) = 5$ and $f'(2) = 3$. If $g$ is the inverse of $f$, what is $g'(5)$?`,
    choices: [String.raw`$\frac{1}{3}$`, String.raw`$3$`, String.raw`$\frac{1}{5}$`, String.raw`$- \frac{1}{3}$`],
    why: [
      String.raw`$g(5) = 2$ because $f(2) = 5$, so $g'(5) = \dfrac{1}{f'(2)} = \frac{1}{3}$.`,
      String.raw`This is $f'(2)$, not its reciprocal.`,
      String.raw`This is $\dfrac{1}{f(2)}$; the derivative of the inverse uses $f'(2)$, not $f(2)$.`,
      String.raw`This is the negative reciprocal, the slope of a perpendicular line. The graphs of $f$ and $g$ are reflections across $y = x$, so the slope of $g$ is the plain reciprocal.`,
    ], answer: 0 },
  { id: "bq303-002", type: "mcq", skill: "u3", topic: "3.3", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = x^{3} + \sqrt{x}$ for $x \ge 0$, and let $g$ be the inverse function of $f$. What is $g'(66)$?`,
    choices: [String.raw`$\frac{4}{193}$`, String.raw`$\frac{193}{4}$`, String.raw`$\frac{2}{97}$`, String.raw`$- \frac{4}{193}$`],
    why: [
      String.raw`$f(4) = 66$, so $g(66) = 4$. Since $f'(x) = 3x^{2} + \dfrac{1}{2\sqrt{x}}$, $f'(4) = \frac{193}{4}$ and $g'(66) = \dfrac{1}{f'(4)} = \frac{4}{193}$.`,
      String.raw`This is $f'(4)$; the inverse's derivative is its reciprocal.`,
      String.raw`This uses $\dfrac{1}{\sqrt{x}}$ as the derivative of $\sqrt{x}$. The derivative is $\dfrac{1}{2\sqrt{x}}$.`,
      String.raw`The reciprocal is not the negative reciprocal. The graphs of $f$ and $g$ are reflections across $y = x$, so the slope of $g$ is the plain reciprocal.`,
    ], answer: 0 },
  { id: "bq303-003", type: "mcq", skill: "u3", topic: "3.3", calc: false, difficulty: "easy",
    question: String.raw`The function $f$ is differentiable and one-to-one, with $f(3) = 7$ and $f'(3) = 4$. If $g$ is the inverse of $f$, what is $g'(7)$?`,
    choices: [String.raw`$\frac{1}{4}$`, String.raw`$4$`, String.raw`$\frac{1}{7}$`, String.raw`$- \frac{1}{4}$`],
    why: [
      String.raw`$g(7) = 3$ because $f(3) = 7$, so $g'(7) = \dfrac{1}{f'(3)} = \frac{1}{4}$.`,
      String.raw`This is $f'(3)$, not its reciprocal.`,
      String.raw`This is $\dfrac{1}{f(3)}$; the derivative of the inverse uses $f'(3)$, not $f(3)$.`,
      String.raw`This is the negative reciprocal, the slope of a perpendicular line. The graphs of $f$ and $g$ are reflections across $y = x$, so the slope of $g$ is the plain reciprocal.`,
    ], answer: 0 },
  { id: "bq303-004", type: "mcq", skill: "u3", topic: "3.3", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = x + e^{x}$, which is increasing for all $x$, and let $g$ be the inverse function of $f$. Which of the following is an equation of the line tangent to the graph of $g$ at $x = 1$?`,
    choices: [String.raw`$y = \frac{1}{2}(x - 1)$`, String.raw`$y = 2(x - 1)$`, String.raw`$y - 1 = \frac{1}{2}x$`, String.raw`$y = -\frac{1}{2}(x - 1)$`],
    why: [
      String.raw`$f(0) = 0 + e^{0} = 1$, so $g(1) = 0$. Since $f'(x) = 1 + e^{x}$, $g'(1) = \dfrac{1}{f'(0)} = \dfrac{1}{2}$. The line through $(1, 0)$ is $y = \frac{1}{2}(x - 1)$.`,
      String.raw`The slope $2$ is $f'(0)$. The slope of the inverse at $x = 1$ is its reciprocal.`,
      String.raw`This line passes through $(0, 1)$, a point on the graph of $f$. The graph of the inverse passes through $(1, 0)$.`,
      String.raw`This slope is the negative reciprocal of $f'(0)$. The slope of the inverse is the plain reciprocal.`,
    ], answer: 0 },
  { id: "bq303-005", type: "mcq", skill: "u3", topic: "3.3", calc: false, difficulty: "easy",
    question: String.raw`The function $f$ is differentiable and one-to-one, with $f(4) = 5$ and $f'(4) = 3$. If $g$ is the inverse of $f$, what is $g'(5)$?`,
    choices: [String.raw`$\frac{1}{3}$`, String.raw`$3$`, String.raw`$\frac{1}{5}$`, String.raw`$- \frac{1}{3}$`],
    why: [
      String.raw`$g(5) = 4$ because $f(4) = 5$, so $g'(5) = \dfrac{1}{f'(4)} = \frac{1}{3}$.`,
      String.raw`This is $f'(4)$, not its reciprocal.`,
      String.raw`This is $\dfrac{1}{f(4)}$; the derivative of the inverse uses $f'(4)$, not $f(4)$.`,
      String.raw`This is the negative reciprocal, the slope of a perpendicular line. The graphs of $f$ and $g$ are reflections across $y = x$, so the slope of $g$ is the plain reciprocal.`,
    ], answer: 0 },
  { id: "bq303-006", type: "mcq", skill: "u3", topic: "3.3", calc: false, difficulty: "easy",
    question: String.raw`The function $f$ is differentiable and one-to-one, with $f(2) = 5$ and $f'(2) = 4$. If $g$ is the inverse of $f$, what is $g'(5)$?`,
    choices: [String.raw`$\frac{1}{4}$`, String.raw`$4$`, String.raw`$\frac{1}{5}$`, String.raw`$- \frac{1}{4}$`],
    why: [
      String.raw`$g(5) = 2$ because $f(2) = 5$, so $g'(5) = \dfrac{1}{f'(2)} = \frac{1}{4}$.`,
      String.raw`This is $f'(2)$, not its reciprocal.`,
      String.raw`This is $\dfrac{1}{f(2)}$; the derivative of the inverse uses $f'(2)$, not $f(2)$.`,
      String.raw`This is the negative reciprocal, the slope of a perpendicular line. The graphs of $f$ and $g$ are reflections across $y = x$, so the slope of $g$ is the plain reciprocal.`,
    ], answer: 0 },
  { id: "bq303-f1a", type: "frq", skill: "u3", topic: "3.3", calc: false, set: "bq303-s1", part: "(a)", prompt: String.raw`Explain why $f$ has an inverse function.`,
    rows: [{ name: "Explanation", earns: String.raw`$f'(x) = 3x^{2} + 2 > 0$ for all $x$, so $f$ is increasing, hence one-to-one` }],
    solution: String.raw`$f'(x) = 3x^{2} + 2 > 0$ for all $x$, so $f$ is increasing on all real numbers. An increasing function is one-to-one, so $f$ has an inverse function.` },
  { id: "bq303-f1b", type: "frq", skill: "u3", topic: "3.3", calc: false, set: "bq303-s1", part: "(b)", prompt: String.raw`Find $g(4)$ and $g'(4)$.`,
    rows: [{ name: "Value of the inverse", earns: String.raw`$g(4) = 1$ because $f(1) = 4$` }, { name: "Derivative of the inverse", earns: String.raw`$g'(4) = \dfrac{1}{f'(1)} = \dfrac{1}{5}$` }],
    solution: String.raw`Since $f(1) = 1 + 2 + 1 = 4$, $g(4) = 1$. Then $g'(4) = \dfrac{1}{f'(g(4))} = \dfrac{1}{f'(1)} = \dfrac{1}{5}$.` },
  { id: "bq303-f1c", type: "frq", skill: "u3", topic: "3.3", calc: false, set: "bq303-s1", part: "(c)", prompt: String.raw`Write an equation for the line tangent to the graph of $g$ at $x = 4$.`,
    rows: [{ name: "Tangent line", earns: String.raw`$y - 1 = \dfrac{1}{5}(x - 4)$` }],
    solution: String.raw`The graph of $g$ passes through $(4, 1)$ with slope $\dfrac{1}{5}$, so the tangent line is $y - 1 = \dfrac{1}{5}(x - 4)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq303", name: "Topic 3.3 Quiz: Derivatives of Inverse Functions", group: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
