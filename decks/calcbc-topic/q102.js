// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq102-s1": { name: "A function with a jump and a hole", label: "Free response", intro: String.raw`The graph of the function $f$ is shown. The function is defined for $-4 \le x \le 4$.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-4, 4], y: [-2, 5], step: 1, segments: [[-4, -1, -1, 2], [-1, 1, 4, 3.5]], dots: [[-4, -1, "closed"], [-1, 2, "open"], [-1, 3, "closed"], [-1, 1, "open"], [1, 2, "open"], [1, -1, "closed"], [4, 3.5, "closed"]], xname: "x", yname: "y",
      alt: "Graph of f on [-4, 4]. For x less than -1 the graph is the line y = x + 3, rising from (-4, -1) to an open circle at (-1, 2). There is a filled point at (-1, 3). For x greater than -1 the graph is the line y = (x + 3)/2, starting at an open circle at (-1, 1) and ending at (4, 3.5), with an open circle at (1, 2) and a filled point at (1, -1)." }) }] }] },
};

const items = [
  { id: "bq102-001", type: "mcq", skill: "u1", topic: "1.2", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = \begin{cases} 2 x^{2} - 3, & x < 2 \\ 1 - 2 x, & x \ge 2 \end{cases}$. What is $\displaystyle \lim_{x \to 2^+} f(x)$?`,
    choices: [String.raw`$-3$`, String.raw`$5$`, String.raw`The limit does not exist.`, String.raw`$1$`],
    why: [
      String.raw`For $x$ greater than $2$, $f(x) = 1 - 2 x$, which approaches $-3$ as $x \to 2^+$.`,
      String.raw`$5$ is the limit from the left, which uses the other piece of $f$.`,
      String.raw`A one-sided limit can exist even when the two-sided limit does not. Here the values approach $-3$ from the right.`,
      String.raw`This averages the two one-sided limits. A one-sided limit uses only the piece of $f$ on that side.`,
    ], answer: 0 },
  { id: "bq102-002", type: "mcq", skill: "u1", topic: "1.2", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to \pi} \dfrac{3 + \cos x}{1 + \sin x}$?`,
    choices: [String.raw`$2$`, String.raw`$4$`, String.raw`$3$`, String.raw`$1$`],
    why: [
      String.raw`The expression is continuous at $x = \pi$ because the denominator is $1 + \sin \pi = 1 \ne 0$. Substituting gives $\dfrac{3 - 1}{1 + 0} = 2$.`,
      String.raw`This uses $\cos \pi = 1$. On the unit circle, $\cos \pi = -1$.`,
      String.raw`This uses $\cos \pi = 0$. On the unit circle, $\cos \pi = -1$ and $\sin \pi = 0$.`,
      String.raw`This uses $\sin \pi = 1$, making the denominator $2$. In fact $\sin \pi = 0$.`,
    ], answer: 0 },
  { id: "bq102-003", type: "mcq", skill: "u1", topic: "1.2", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = \begin{cases} x^{2} + 4, & x < -1 \\ 1 - 2 x, & x \ge -1 \end{cases}$. What is $\displaystyle \lim_{x \to -1^-} f(x)$?`,
    choices: [String.raw`$5$`, String.raw`$3$`, String.raw`The limit does not exist.`, String.raw`$4$`],
    why: [
      String.raw`For $x$ less than $-1$, $f(x) = x^{2} + 4$, which approaches $5$ as $x \to -1^-$.`,
      String.raw`$3$ is the limit from the right, which uses the other piece of $f$.`,
      String.raw`A one-sided limit can exist even when the two-sided limit does not. Here the values approach $5$ from the left.`,
      String.raw`This averages the two one-sided limits. A one-sided limit uses only the piece of $f$ on that side.`,
    ], answer: 0 },
  { id: "bq102-004", type: "mcq", skill: "u1", topic: "1.2", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = \begin{cases} kx + 5, & x < 3 \\ x^{2} + 6, & x > 3 \end{cases}$, where $k$ is a constant. For what value of $k$ does $\displaystyle \lim_{x \to 3} f(x)$ exist?`,
    choices: [String.raw`$\frac{10}{3}$`, String.raw`$10$`, String.raw`$\frac{20}{3}$`, String.raw`No value of $k$ makes the limit exist.`],
    why: [
      String.raw`The limit exists when the one-sided limits agree: $3k + 5 = 15$, so $k = \dfrac{10}{3}$.`,
      String.raw`$10$ is $3k$, not $k$. Divide by $3$.`,
      String.raw`This moves $5$ to the other side of $3k + 5 = 15$ without changing its sign.`,
      String.raw`Choosing $k$ so the left-hand limit $3k + 5$ equals the right-hand limit $15$ makes the limit exist, even though $f(3)$ is undefined.`,
    ], answer: 0 },
  { id: "bq102-005", type: "mcq", skill: "u1", topic: "1.2", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to \pi} \dfrac{2 + \cos x}{1 + \sin x}$?`,
    choices: [String.raw`$1$`, String.raw`$3$`, String.raw`$2$`, String.raw`$\frac{1}{2}$`],
    why: [
      String.raw`The expression is continuous at $x = \pi$ because the denominator is $1 + \sin \pi = 1 \ne 0$. Substituting gives $\dfrac{2 - 1}{1 + 0} = 1$.`,
      String.raw`This uses $\cos \pi = 1$. On the unit circle, $\cos \pi = -1$.`,
      String.raw`This uses $\cos \pi = 0$. On the unit circle, $\cos \pi = -1$ and $\sin \pi = 0$.`,
      String.raw`This uses $\sin \pi = 1$, making the denominator $2$. In fact $\sin \pi = 0$.`,
    ], answer: 0 },
  { id: "bq102-006", type: "mcq", skill: "u1", topic: "1.2", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = \begin{cases} 2 x^{2} - 3, & x < 3 \\ 2 x + 5, & x \ge 3 \end{cases}$. What is $\displaystyle \lim_{x \to 3^+} f(x)$?`,
    choices: [String.raw`$11$`, String.raw`$15$`, String.raw`The limit does not exist.`, String.raw`$13$`],
    why: [
      String.raw`For $x$ greater than $3$, $f(x) = 2 x + 5$, which approaches $11$ as $x \to 3^+$.`,
      String.raw`$15$ is the limit from the left, which uses the other piece of $f$.`,
      String.raw`A one-sided limit can exist even when the two-sided limit does not. Here the values approach $11$ from the right.`,
      String.raw`This averages the two one-sided limits. A one-sided limit uses only the piece of $f$ on that side.`,
    ], answer: 0 },
  { id: "bq102-f1a", type: "frq", skill: "u1", topic: "1.2", calc: false, set: "bq102-s1", part: "(a)", prompt: String.raw`Find $\displaystyle \lim_{x \to -1^-} f(x)$ and $\displaystyle \lim_{x \to -1^+} f(x)$.`,
    rows: [{ name: "Both one-sided limits", earns: String.raw`$\displaystyle \lim_{x \to -1^-} f(x) = 2$ and $\displaystyle \lim_{x \to -1^+} f(x) = 1$` }],
    solution: String.raw`As $x$ approaches $-1$ from the left, the graph approaches the height $2$, so $\displaystyle \lim_{x \to -1^-} f(x) = 2$. As $x$ approaches $-1$ from the right, the graph approaches the height $1$, so $\displaystyle \lim_{x \to -1^+} f(x) = 1$. The value $f(-1) = 3$ does not affect either limit.` },
  { id: "bq102-f1b", type: "frq", skill: "u1", topic: "1.2", calc: false, set: "bq102-s1", part: "(b)", prompt: String.raw`Does $\displaystyle \lim_{x \to -1} f(x)$ exist? Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`No, because the left-hand limit $2$ and the right-hand limit $1$ are not equal` }],
    solution: String.raw`The limit does not exist, because $\displaystyle \lim_{x \to -1^-} f(x) = 2$ and $\displaystyle \lim_{x \to -1^+} f(x) = 1$ are not equal.` },
  { id: "bq102-f1c", type: "frq", skill: "u1", topic: "1.2", calc: false, set: "bq102-s1", part: "(c)", prompt: String.raw`Find $\displaystyle \lim_{x \to 1} f(x)$ and $f(1)$.`,
    rows: [{ name: "Limit and function value", earns: String.raw`$\displaystyle \lim_{x \to 1} f(x) = 2$ and $f(1) = -1$` }],
    solution: String.raw`Near $x = 1$ from both sides the graph approaches the height $2$, so $\displaystyle \lim_{x \to 1} f(x) = 2$. The filled point at $(1, -1)$ gives $f(1) = -1$, which differs from the limit.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq102", name: "Topic 1.2 Quiz: Limits and Limit Notation", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
