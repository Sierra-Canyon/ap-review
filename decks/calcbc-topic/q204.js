// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq204-s1": { name: "A piecewise function", label: "Free response", intro: String.raw`Let $f$ be the function defined by $f(x) = \begin{cases} x^{3} - 2x, & x \le 1 \\ ax + b, & x > 1 \end{cases}$, where $a$ and $b$ are constants. The function $f$ is differentiable at $x = 1$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq204-001", type: "mcq", skill: "u2", topic: "2.4", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = |x + 2| - 1$. Which of the following is true?`,
    choices: [String.raw`$f$ is continuous but not differentiable at $x = -2$.`, String.raw`$f$ is differentiable but not continuous at $x = -2$.`, String.raw`$f$ is continuous and differentiable at $x = -2$.`, String.raw`$f$ is neither continuous nor differentiable at $x = -2$.`],
    why: [
      String.raw`The graph has a corner at $x = -2$: the slope is $-1$ from the left and $1$ from the right, so $f'(-2)$ does not exist. The graph has no break, so $f$ is continuous.`,
      String.raw`A function that is differentiable at a point must be continuous there, so this cannot happen.`,
      String.raw`The one-sided slopes $-1$ and $1$ differ, so $f'(-2)$ does not exist.`,
      String.raw`$\displaystyle \lim_{x \to -2} f(x) = -1 = f(-2)$, so $f$ is continuous at $x = -2$.`,
    ], answer: 0 },
  { id: "bq204-002", type: "mcq", skill: "u2", topic: "2.4", calc: false, difficulty: "easy",
    question: String.raw`If $f$ is differentiable at $x = 2$, which of the following must be true?`,
    choices: [String.raw`$\displaystyle \lim_{x \to 2} f(x) = f(2)$`, String.raw`$\displaystyle \lim_{x \to 2} f(x) = f'(2)$`, String.raw`$\displaystyle \lim_{x \to 2} f(x) = 0$`, String.raw`$\displaystyle \lim_{x \to 2} f'(x) = 0$`],
    why: [
      String.raw`A function that is differentiable at a point is continuous there, so the limit of $f$ at $x = 2$ equals $f(2)$.`,
      String.raw`The limit of $f$ equals the value $f(2)$, not the slope $f'(2)$. For $f(x) = x^{2} + 1$, the limit at $2$ is $5$ but $f'(2) = 4$.`,
      String.raw`Nothing forces $f(2) = 0$. For $f(x) = x^{2} + 1$, the limit at $2$ is $5$.`,
      String.raw`A differentiable function need not have a horizontal tangent at $x = 2$. For $f(x) = x^{2} + 1$, $f'(x) \to 4$.`,
    ], answer: 0 },
  { id: "bq204-003", type: "mcq", skill: "u2", topic: "2.4", calc: false, difficulty: "easy",
    question: String.raw`The function $f$ is continuous at $x = 4$. Which of the following must be true?`,
    choices: [String.raw`$f(4)$ equals $\displaystyle \lim_{x \to 4} f(x)$.`, String.raw`$f'(4)$ exists and is finite.`, String.raw`$f'(4)$ is equal to $0$.`, String.raw`$f(4)$ is not equal to $0$.`],
    why: [
      String.raw`This is the definition of continuity at a point.`,
      String.raw`Continuity does not imply differentiability. $f(x) = |x - 4|$ is continuous at $x = 4$ but has a corner there.`,
      String.raw`Continuity says nothing about the slope. $f(x) = 2x$ is continuous at $x = 4$ with slope $2$.`,
      String.raw`A continuous function can have the value $0$. $f(x) = x - 4$ is continuous at $x = 4$ and $f(4) = 0$.`,
    ], answer: 0 },
  { id: "bq204-004", type: "mcq", skill: "u2", topic: "2.4", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = \begin{cases} 5 - x^{2}, & x \le 1 \\ 6 - 2 x, & x > 1 \end{cases}$. Which of the following is true?`,
    choices: [String.raw`$f$ is continuous and differentiable at $x = 1$.`, String.raw`$f$ is continuous but not differentiable at $x = 1$.`, String.raw`$f$ is differentiable but not continuous at $x = 1$.`, String.raw`$f$ is neither continuous nor differentiable at $x = 1$.`],
    why: [
      String.raw`Both pieces equal $4$ at $x = 1$, so $f$ is continuous. The slope of $5 - x^{2}$ is $-2x = -2$ at $x = 1$, and the slope of $6 - 2 x$ is $-2$. The one-sided slopes match, so $f'(1) = -2$.`,
      String.raw`A corner needs different one-sided slopes. Here both are $-2$ at $x = 1$.`,
      String.raw`A function that is differentiable at a point must be continuous there, so this cannot happen.`,
      String.raw`Both pieces equal $4$ at $x = 1$, which is $f(1)$, so $f$ is continuous there.`,
    ], answer: 0 },
  { id: "bq204-005", type: "mcq", skill: "u2", topic: "2.4", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = \begin{cases} x + 2, & x < -1 \\ - 2 x - 1, & x \ge -1 \end{cases}$. The function $f$ is continuous at $x = -1$. What is $\displaystyle \lim_{h \to 0^{-}} \frac{f(-1 + h) - f(-1)}{h}$?`,
    choices: [String.raw`$1$`, String.raw`$-2$`, String.raw`The limit does not exist.`, String.raw`$- \frac{1}{2}$`],
    why: [
      String.raw`For $h < 0$, $f(-1 + h)$ uses the piece $x + 2$, whose slope is $1$.`,
      String.raw`This is the slope of the piece on the other side of $x = -1$. For $h < 0$, the point $-1 + h$ is to the left of $-1$.`,
      String.raw`The two-sided limit, $f'(-1)$, does not exist because the slopes differ, but each one-sided limit exists.`,
      String.raw`This averages the two slopes. A one-sided limit uses only the piece on one side.`,
    ], answer: 0 },
  { id: "bq204-006", type: "mcq", skill: "u2", topic: "2.4", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = \begin{cases} x^{2}, & x \le 2 \\ mx + n, & x > 2 \end{cases}$. For which values of the constants $m$ and $n$ is $f$ differentiable at $x = 2$?`,
    choices: [String.raw`$m = 4$ and $n = -4$`, String.raw`$m = 4$ and $n = 4$`, String.raw`$m = 4$ and $n = 12$`, String.raw`$m = 2$ and $n = 0$`],
    why: [
      String.raw`The slopes must match: the derivative of $x^{2}$ is $2x$, which is $4$ at $x = 2$, so $m = 4$. The pieces must meet: $4 = 4(2) + n$, so $n = -4$.`,
      String.raw`This sets $n = f(2) = 4$, leaving out the term $m(2)$. Continuity needs $m(2) + n = 4$.`,
      String.raw`This solves $4 = 4(2) + n$ with a sign error, adding $8$ instead of subtracting it.`,
      String.raw`The slope of $x^{2}$ at $x = 2$ is $2(2) = 4$, not $2$.`,
    ], answer: 0 },
  { id: "bq204-f1a", type: "frq", skill: "u2", topic: "2.4", calc: false, set: "bq204-s1", part: "(a)",
    prompt: String.raw`Explain why $a + b = -1$.`,
    rows: [{ name: "Continuity condition", earns: String.raw`A function that is differentiable at $x = 1$ is continuous at $x = 1$, so $\displaystyle\lim_{x \to 1^{+}} (ax + b) = \displaystyle\lim_{x \to 1^{-}} (x^{3} - 2x) = f(1) = -1$, which gives $a + b = -1$` }],
    solution: String.raw`Because $f$ is differentiable at $x = 1$, it is continuous at $x = 1$. Then the limit from the right equals the limit from the left, and both equal $f(1)$. Here $f(1) = 1^{3} - 2(1) = -1$ and $\displaystyle\lim_{x \to 1^{+}} (ax + b) = a + b$. So $a + b = -1$.` },
  { id: "bq204-f1b", type: "frq", skill: "u2", topic: "2.4", calc: false, set: "bq204-s1", part: "(b)",
    prompt: String.raw`Find the values of $a$ and $b$.`,
    rows: [
      { name: "Derivative condition", earns: String.raw`Sets the slopes equal at $x = 1$: $a = 3(1)^{2} - 2$` },
      { name: "Value of a", earns: String.raw`$a = 1$` },
      { name: "Value of b", earns: String.raw`$b = -2$` },
    ],
    solution: String.raw`Because $f$ is differentiable at $x = 1$, the derivatives from the left and from the right are equal. For $x < 1$, $f'(x) = 3x^{2} - 2$, which approaches $3 - 2 = 1$ as $x \to 1^{-}$. For $x > 1$, $f'(x) = a$. So $a = 1$.

From part (a), $a + b = -1$, so $b = -1 - 1 = -2$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq204", name: "Topic 2.4 Quiz: Differentiability and Continuity", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
