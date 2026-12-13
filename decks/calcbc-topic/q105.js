// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq105-g1": { name: "The graphs of f and g", label: "Graph", intro: String.raw`The graphs of the functions $f$ and $g$ are shown below.`,
    sources: [{ title: "Graph of f", blocks: [{ svg: graph({ x: [-3, 4], y: [-4, 4], xname: "x", yname: "y", segments: [[-3, -3, 2, 2], [2, -2, 4, 0]], dots: [[-3, -3, "closed"], [2, 2, "open"], [2, -2, "open"], [2, 0, "closed"], [4, 0, "closed"]], alt: "Graph of f on [-3, 4]. A line rises from the filled point (-3, -3) through (-1, -1) to an open circle at (2, 2). A separate filled point is at (2, 0). An open circle at (2, -2) starts a line that rises to the filled point (4, 0)." }) }] },
      { title: "Graph of g", blocks: [{ svg: graph({ x: [-3, 4], y: [-4, 4], xname: "x", yname: "y", segments: [[-3, 3, 1, -1], [1, -1, 3, 3], [3, 3, 4, 3]], dots: [[-3, 3, "closed"], [-1, 1, "open"], [-1, -2, "closed"], [4, 3, "closed"]], alt: "Graph of g on [-3, 4]. A line falls from the filled point (-3, 3) to (1, -1), with an open circle on it at (-1, 1) and a separate filled point at (-1, -2). From (1, -1) a line rises through (2, 1) to (3, 3), and a horizontal segment runs from (3, 3) to the filled point (4, 3)." }) }] }] },
  "bq105-g2": { name: "The graphs of f and g", label: "Graph", intro: String.raw`The graphs of the functions $f$ and $g$ are shown below.`,
    sources: [{ title: "Graph of f", blocks: [{ svg: graph({ x: [-3, 4], y: [-4, 4], xname: "x", yname: "y", segments: [[-3, -3, 2, 2], [2, -2, 4, 0]], dots: [[-3, -3, "closed"], [2, 2, "open"], [2, -2, "open"], [2, 0, "closed"], [4, 0, "closed"]], alt: "Graph of f on [-3, 4]. A line rises from the filled point (-3, -3) through (-1, -1) to an open circle at (2, 2). A separate filled point is at (2, 0). An open circle at (2, -2) starts a line that rises to the filled point (4, 0)." }) }] },
      { title: "Graph of g", blocks: [{ svg: graph({ x: [-3, 4], y: [-4, 4], xname: "x", yname: "y", segments: [[-3, 3, 1, -1], [1, -1, 3, 3], [3, 3, 4, 3]], dots: [[-3, 3, "closed"], [-1, 1, "open"], [-1, -2, "closed"], [4, 3, "closed"]], alt: "Graph of g on [-3, 4]. A line falls from the filled point (-3, 3) to (1, -1), with an open circle on it at (-1, 1) and a separate filled point at (-1, -2). From (1, -1) a line rises through (2, 1) to (3, 3), and a horizontal segment runs from (3, 3) to the filled point (4, 3)." }) }] }] },
  "bq105-s1": { name: "Limits of combined functions", label: "Free response", intro: String.raw`The functions $f$, $g$, and $h$ satisfy $\displaystyle \lim_{x \to 4} f(x) = -2$, $\displaystyle \lim_{x \to 4} g(x) = 5$, and $\displaystyle \lim_{x \to 4} h(x) = 0$.`, sources: [] },
};

const items = [
  { id: "bq105-001", type: "mcq", skill: "u1", topic: "1.5", calc: false, difficulty: "easy", set: "bq105-g1",
    question: String.raw`What is $\displaystyle \lim_{x \to -1} \left[2f(x) - g(x)\right]$?`,
    choices: [String.raw`$-3$`, String.raw`$0$`, String.raw`$-4$`, String.raw`$-1$`],
    why: [
      String.raw`$\displaystyle \lim_{x \to -1} f(x) = -1$, and the graph of $g$ approaches the open circle at $(-1, 1)$, so $\displaystyle \lim_{x \to -1} g(x) = 1$. The limit is $2(-1) - 1 = -3$.`,
      String.raw`This uses $g(-1) = -2$, the filled point, in place of $\displaystyle \lim_{x \to -1} g(x) = 1$.`,
      String.raw`This applies the factor $2$ to both terms: $2(-1 - 1)$. Only $f(x)$ is multiplied by $2$.`,
      String.raw`This adds the limit of $g$ instead of subtracting it.`,
    ], answer: 0 },
  { id: "bq105-002", type: "mcq", skill: "u1", topic: "1.5", calc: false, difficulty: "difficult", set: "bq105-g1",
    question: String.raw`What is $\displaystyle \lim_{x \to 2} \left[\left(f(x)\right)^{2} - g(x)\right]$?`,
    choices: [String.raw`$3$`, String.raw`The limit does not exist.`, String.raw`$-1$`, String.raw`$-5$`],
    why: [
      String.raw`From the left $f(x) \to 2$ and from the right $f(x) \to -2$, so $\left(f(x)\right)^{2} \to 4$ from both sides. $g$ is continuous at $2$ with $g(2) = 1$. The limit is $4 - 1 = 3$.`,
      String.raw`$\displaystyle \lim_{x \to 2} f(x)$ does not exist, but squaring makes both one-sided limits of $\left(f(x)\right)^{2}$ equal to $4$, so this limit exists.`,
      String.raw`This uses the values $f(2) = 0$ and $g(2) = 1$: $0^{2} - 1 = -1$. The limit depends on values of $f$ near $x = 2$, not at $x = 2$.`,
      String.raw`This squares $-2$ as $-4$ for the right-hand limit, giving $-4 - 1$. In fact $(-2)^{2} = 4$.`,
    ], answer: 0 },
  { id: "bq105-003", type: "mcq", skill: "u1", topic: "1.5", calc: false, difficulty: "moderate",
    question: String.raw`If $\displaystyle \lim_{x \to -1} f(x) = -3$ and $\displaystyle \lim_{x \to -1} g(x) = 2$, what is $\displaystyle \lim_{x \to -1} \dfrac{f(x)\,g(x) + 2}{f(x) - g(x)}$?`,
    choices: [String.raw`$\frac{4}{5}$`, String.raw`$4$`, String.raw`$-4$`, String.raw`$- \frac{1}{5}$`],
    why: [
      String.raw`By the limit laws, the limit is $\dfrac{(-3)(2) + 2}{-3 - 2} = \dfrac{-4}{-5} = \dfrac{4}{5}$, since the limit of the denominator is not $0$.`,
      String.raw`This uses $-3 + 2$ in the denominator instead of $-3 - 2$.`,
      String.raw`This is only the limit of the numerator. The denominator's limit must be divided into it.`,
      String.raw`This adds the limits in the numerator, $-3 + 2$, where the expression multiplies them.`,
    ], answer: 0 },
  { id: "bq105-004", type: "mcq", skill: "u1", topic: "1.5", calc: false, difficulty: "easy",
    question: String.raw`Given that $\displaystyle \lim_{x \to 3} f(x) = 3$ and $\displaystyle \lim_{x \to 3} g(x) = 7$, what is $\displaystyle \lim_{x \to 3} \left[x^{2} f(x) - g(x)\right]$?`,
    choices: [String.raw`$20$`, String.raw`$-4$`, String.raw`$2$`, String.raw`$34$`],
    why: [
      String.raw`The limit of $x^{2}$ is $9$, so the limit is $9(3) - 7 = 20$.`,
      String.raw`This leaves out the factor $x^{2}$, whose limit is not $1$.`,
      String.raw`This uses $3$ for the limit of $x^{2}$ instead of $9$.`,
      String.raw`This adds $7$ instead of subtracting it.`,
    ], answer: 0 },
  { id: "bq105-005", type: "mcq", skill: "u1", topic: "1.5", calc: false, difficulty: "easy", set: "bq105-g2",
    question: String.raw`What is $\displaystyle \lim_{x \to 3} \dfrac{g(x)}{f(x)}$?`,
    choices: [String.raw`$-3$`, String.raw`$- \frac{1}{3}$`, String.raw`The limit does not exist.`, String.raw`$3$`],
    why: [
      String.raw`Near $x = 3$ the graph of $f$ is the line through $(2, -2)$ and $(4, 0)$, so $\displaystyle \lim_{x \to 3} f(x) = -1$. The graph of $g$ reaches $(3, 3)$ from both sides, so $\displaystyle \lim_{x \to 3} g(x) = 3$. The limit of the denominator is not $0$, so the limit is $\dfrac{3}{-1} = -3$.`,
      String.raw`This divides the limit of $f$ by the limit of $g$, $\dfrac{-1}{3}$, which is upside down.`,
      String.raw`The graph of $g$ has a corner at $x = 3$, but both sides approach the height $3$, so its limit exists. The limit of $f$ is $-1$, not $0$, so the quotient has a limit.`,
      String.raw`This uses $1$ for the limit of $f$. The graph of $f$ is below the $x$-axis at $x = 3$, so the limit is $-1$.`,
    ], answer: 0 },
  { id: "bq105-006", type: "mcq", skill: "u1", topic: "1.5", calc: false, difficulty: "difficult", set: "bq105-g2",
    question: String.raw`What is $\displaystyle \lim_{x \to 2} g\bigl(f(x)\bigr)$?`,
    choices: [String.raw`The limit does not exist.`, String.raw`$1$`, String.raw`$2$`, String.raw`$0$`],
    why: [
      String.raw`As $x \to 2^-$, $f(x)$ approaches $2$, and $g$ is continuous at $2$, so $g\bigl(f(x)\bigr) \to g(2) = 1$. As $x \to 2^+$, $f(x)$ approaches $-2$, so $g\bigl(f(x)\bigr) \to g(-2) = 2$. The one-sided limits differ, so the limit does not exist.`,
      String.raw`$1$ is only the limit from the left. From the right, $f(x)$ approaches $-2$, and $g\bigl(f(x)\bigr)$ approaches $g(-2) = 2$.`,
      String.raw`$2$ is only the limit from the right. From the left, $f(x)$ approaches $2$, and $g\bigl(f(x)\bigr)$ approaches $g(2) = 1$.`,
      String.raw`This uses $f(2) = 0$, the filled point, and $g(0) = 0$. The limit depends on the values of $f$ near $2$, not at $2$.`,
    ], answer: 0 },
  { id: "bq105-f1a", type: "frq", skill: "u1", topic: "1.5", calc: false, set: "bq105-s1", part: "(a)", prompt: String.raw`Find $\displaystyle \lim_{x \to 4} \left[3 f(x) + x\, g(x)\right]$.`,
    rows: [{ name: "Answer", earns: String.raw`$14$` }],
    solution: String.raw`By the sum, constant multiple, and product properties of limits, $$\lim_{x \to 4} \left[3 f(x) + x\, g(x)\right] = 3(-2) + (4)(5) = 14.$$` },
  { id: "bq105-f1b", type: "frq", skill: "u1", topic: "1.5", calc: false, set: "bq105-s1", part: "(b)", prompt: String.raw`Find $\displaystyle \lim_{x \to 4} \left[\left(f(x)\right)^{2} \sqrt{g(x) - 1}\right]$.`,
    rows: [{ name: "Answer", earns: String.raw`$8$` }],
    solution: String.raw`By the power, root, and product properties of limits, $$\lim_{x \to 4} \left[\left(f(x)\right)^{2} \sqrt{g(x) - 1}\right] = (-2)^{2}\sqrt{5 - 1} = 4 \cdot 2 = 8.$$` },
  { id: "bq105-f1c", type: "frq", skill: "u1", topic: "1.5", calc: false, set: "bq105-s1", part: "(c)", prompt: String.raw`Can the quotient property of limits be used to find $\displaystyle \lim_{x \to 4} \dfrac{f(x)}{h(x)}$? Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`No, because the limit of the denominator, $\displaystyle \lim_{x \to 4} h(x)$, is $0$` }],
    solution: String.raw`No. The quotient property requires that the limit of the denominator be nonzero, and $\displaystyle \lim_{x \to 4} h(x) = 0$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq105", name: "Topic 1.5 Quiz: Algebraic Properties of Limits", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
