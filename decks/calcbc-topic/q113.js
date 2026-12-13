// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq113-s1": {
    name: "Removing a discontinuity",
    label: "Free response",
    intro: String.raw`Let $f(x) = \dfrac{x^{3} - 64}{x^{2} - 16}$ for $x \ne 4$ and $x \ne -4$. Let $g(x) = \begin{cases} f(x), & x < 4 \\ mx + 1, & x \ge 4, \end{cases}$ where $m$ is a constant.`,
    sources: [{ title: "", blocks: [] }],
  },
};

const items = [
  { id: "bq113-001", type: "mcq", skill: "u1", topic: "1.13", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = \dfrac{x^{2} - 4 x - 5}{x + 1}$ for $x \ne -1$. What value should $f(-1)$ be given so that $f$ is continuous at $x = -1$?`,
    choices: [String.raw`$-6$`, String.raw`$6$`, String.raw`$-5$`, String.raw`$5$`],
    why: [
      String.raw`For $x \ne -1$, $f(x) = x - 5$, so $\displaystyle \lim_{x \to -1} f(x) = -6$. Defining $f(-1) = -6$ removes the discontinuity.`,
      String.raw`This evaluates the remaining factor as $5 - x$ instead of $x - 5$, which flips the sign. At $x = -1$, $x - 5 = -6$.`,
      String.raw`This divides the constant terms, $-5$ over $1$, as if the other terms canceled. Only the common factor $x + 1$ cancels.`,
      String.raw`$5$ is the other zero of the numerator, the $x$-value where $f(x) = 0$, not the limit at $-1$.`,
    ], answer: 0 },
  { id: "bq113-002", type: "mcq", skill: "u1", topic: "1.13", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = \dfrac{x - 11}{\sqrt{x + 5} - 4}$ for $x \ne 11$. What value should $f(11)$ be given so that $f$ is continuous at $x = 11$?`,
    choices: [String.raw`$8$`, String.raw`$\frac{1}{8}$`, String.raw`$4$`, String.raw`$0$`],
    why: [
      String.raw`Multiply by $\dfrac{\sqrt{x + 5} + 4}{\sqrt{x + 5} + 4}$: the denominator becomes $(x + 5) - 16 = x - 11$, which cancels, leaving $\sqrt{x + 5} + 4 \to 4 + 4 = 8$.`,
      String.raw`This is the reciprocal of the limit. After rationalizing, the conjugate is in the numerator.`,
      String.raw`This keeps only $\sqrt{x + 5}$, which approaches $4$. The full factor $\sqrt{x + 5} + 4$ approaches $8$.`,
      String.raw`Substitution gives $\dfrac{0}{0}$, which is not $0$. The value must match the limit.`,
    ], answer: 0 },
  { id: "bq113-003", type: "mcq", skill: "u1", topic: "1.13", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = \begin{cases} \dfrac{x^{2} + x - 12}{x - 3}, & x < 3 \\ kx^{2}, & x \ge 3 \end{cases}$, where $k$ is a constant. For what value of $k$ is $f$ continuous at $x = 3$?`,
    choices: [String.raw`$\frac{7}{9}$`, String.raw`$\frac{7}{3}$`, String.raw`$0$`, String.raw`$\frac{4}{9}$`],
    why: [
      String.raw`For $x < 3$, $f(x) = x + 4$ after canceling, so the left-hand limit is $7$. Continuity needs $k(3)^{2} = 7$, so $k = \dfrac{7}{9}$.`,
      String.raw`This uses $k(3)$ instead of $k(3)^{2}$.`,
      String.raw`This treats the $\dfrac{0}{0}$ form of the left piece as $0$.`,
      String.raw`This uses only the constant $4$ from the factor $x + 4$ as the left-hand limit, leaving out $x = 3$, so $9k = 4$.`,
    ], answer: 0 },
  { id: "bq113-004", type: "mcq", skill: "u1", topic: "1.13", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = \dfrac{x^{2} - 3 x + 2}{x - 1}$ for $x \ne 1$. What value should $f(1)$ be given so that $f$ is continuous at $x = 1$?`,
    choices: [String.raw`$-1$`, String.raw`$1$`, String.raw`$-2$`, String.raw`$2$`],
    why: [
      String.raw`For $x \ne 1$, $f(x) = x - 2$, so $\displaystyle \lim_{x \to 1} f(x) = -1$. Defining $f(1) = -1$ removes the discontinuity.`,
      String.raw`This evaluates the remaining factor as $2 - x$ instead of $x - 2$, which flips the sign. At $x = 1$, $x - 2 = -1$.`,
      String.raw`This divides the constant terms, $2$ over $-1$, as if the other terms canceled. Only the common factor $x - 1$ cancels.`,
      String.raw`$2$ is the other zero of the numerator, the $x$-value where $f(x) = 0$, not the limit at $1$.`,
    ], answer: 0 },
  { id: "bq113-005", type: "mcq", skill: "u1", topic: "1.13", calc: false, difficulty: "moderate",
    question: String.raw`Let $g(x) = \dfrac{\sin(3x)}{x}$ for $x \ne 0$. What value of $g(0)$ makes $g$ continuous at $x = 0$?`,
    choices: [String.raw`$3$`, String.raw`$1$`, String.raw`$0$`, String.raw`$\frac{1}{3}$`],
    why: [
      String.raw`$\dfrac{\sin(3x)}{x} = 3 \cdot \dfrac{\sin(3x)}{3x} \to 3$, so $g(0) = 3$ makes $g$ continuous.`,
      String.raw`$\dfrac{\sin u}{u} \to 1$ needs $u = 3x$ in the denominator, which brings a factor of $3$.`,
      String.raw`$\sin 0 = 0$, but the denominator also approaches $0$, so the limit is not $0$.`,
      String.raw`This is the reciprocal of the limit.`,
    ], answer: 0 },
  { id: "bq113-006", type: "mcq", skill: "u1", topic: "1.13", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = \dfrac{x - 19}{\sqrt{x - 3} - 4}$ for $x \ne 19$. What value should $f(19)$ be given so that $f$ is continuous at $x = 19$?`,
    choices: [String.raw`$8$`, String.raw`$\frac{1}{8}$`, String.raw`$4$`, String.raw`$0$`],
    why: [
      String.raw`Multiply by $\dfrac{\sqrt{x - 3} + 4}{\sqrt{x - 3} + 4}$: the denominator becomes $(x - 3) - 16 = x - 19$, which cancels, leaving $\sqrt{x - 3} + 4 \to 4 + 4 = 8$.`,
      String.raw`This is the reciprocal of the limit. After rationalizing, the conjugate is in the numerator.`,
      String.raw`This keeps only $\sqrt{x - 3}$, which approaches $4$. The full factor $\sqrt{x - 3} + 4$ approaches $8$.`,
      String.raw`Substitution gives $\dfrac{0}{0}$, which is not $0$. The value must match the limit.`,
    ], answer: 0 },
  { id: "bq113-f1a", type: "frq", skill: "u1", topic: "1.13", calc: false, set: "bq113-s1", part: "(a)",
    prompt: String.raw`Find $\displaystyle \lim_{x \to 4} f(x)$. What value should be assigned to $f(4)$ so that $f$ is continuous at $x = 4$?`,
    rows: [{ name: "Factoring", earns: String.raw`$f(x) = \dfrac{(x - 4)\left(x^{2} + 4x + 16\right)}{(x - 4)(x + 4)}$` }, { name: "Limit and value", earns: String.raw`$\displaystyle \lim_{x \to 4} f(x) = \dfrac{48}{8} = 6$, so $f(4) = 6$` }],
    solution: String.raw`For $x \ne 4$ and $x \ne -4$, $f(x) = \dfrac{(x - 4)\left(x^{2} + 4x + 16\right)}{(x - 4)(x + 4)} = \dfrac{x^{2} + 4x + 16}{x + 4}$. Then $\displaystyle \lim_{x \to 4} f(x) = \dfrac{16 + 16 + 16}{8} = 6$. Assigning $f(4) = 6$ makes $f$ continuous at $x = 4$.` },
  { id: "bq113-f1b", type: "frq", skill: "u1", topic: "1.13", calc: false, set: "bq113-s1", part: "(b)",
    prompt: String.raw`Find the value of $m$ for which $g$ is continuous at $x = 4$.`,
    rows: [{ name: "Value of m", earns: String.raw`$4m + 1 = 6$, so $m = \dfrac{5}{4}$` }],
    solution: String.raw`For $g$ to be continuous at $x = 4$, $\displaystyle \lim_{x \to 4^-} g(x) = \lim_{x \to 4^+} g(x) = g(4)$. The left limit is $6$, and $g(4) = 4m + 1$. Setting $4m + 1 = 6$ gives $m = \dfrac{5}{4}$.` },
  { id: "bq113-f1c", type: "frq", skill: "u1", topic: "1.13", calc: false, set: "bq113-s1", part: "(c)",
    prompt: String.raw`Can the discontinuity of $f$ at $x = -4$ be removed by assigning a value to $f(-4)$? Justify your answer.`,
    rows: [{ name: "Justification", earns: String.raw`No. Near $x = -4$, $f(x) = \dfrac{x^{2} + 4x + 16}{x + 4}$ has a numerator near $16$ and $\displaystyle \lim_{x \to -4^-} f(x) = -\infty$ and $\displaystyle \lim_{x \to -4^+} f(x) = \infty$, so no finite value of $f(-4)$ makes $f$ continuous` }],
    solution: String.raw`No. For $x$ near $-4$, the numerator $x^{2} + 4x + 16$ is near $16$ and $x + 4$ is near $0$, so $\displaystyle \lim_{x \to -4^-} f(x) = -\infty$ and $\displaystyle \lim_{x \to -4^+} f(x) = \infty$. The limit is not a finite number, so no value of $f(-4)$ makes $f$ continuous at $x = -4$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq113", name: "Topic 1.13 Quiz: Removing Discontinuities", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
