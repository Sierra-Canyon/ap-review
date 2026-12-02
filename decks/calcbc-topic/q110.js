// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq110-g1": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the function $f$ on the interval $[-4, 5]$ is shown below. The dashed line $x = -2$ is a vertical asymptote.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-4, 5], y: [-3, 4], xname: "x", yname: "y", fns: [{ f: (x) => -1 / (x + 2), from: -4, to: -2.04 }], segments: [[-2, -2, 3, 3], [3, -1, 5, 1]], vlines: [{ x: -2 }], dots: [[-4, 0.5, "closed"], [-2, -2, "open"], [1, 1, "open"], [1, -1, "closed"], [3, 3, "open"], [3, -1, "closed"], [5, 1, "closed"]], alt: "Graph of f on [-4, 5]. A dashed vertical line is at x = -2. To its left, a curve starts at the filled point (-4, 0.5), passes through (-3, 1), and rises without bound as x approaches -2 from the left. To the right of x = -2, a line starts at an open circle at (-2, -2) and rises through (0, 0) to an open circle at (3, 3); it has an open circle at (1, 1), and a separate filled point is at (1, -1). A filled point at (3, -1) starts a line that rises to the filled point (5, 1)." }) }] }] },
  "bq110-g2": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the function $f$ on the interval $[-4, 5]$ is shown below. The dashed line $x = -2$ is a vertical asymptote.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-4, 5], y: [-3, 4], xname: "x", yname: "y", fns: [{ f: (x) => -1 / (x + 2), from: -4, to: -2.04 }], segments: [[-2, -2, 3, 3], [3, -1, 5, 1]], vlines: [{ x: -2 }], dots: [[-4, 0.5, "closed"], [-2, -2, "open"], [1, 1, "open"], [1, -1, "closed"], [3, 3, "open"], [3, -1, "closed"], [5, 1, "closed"]], alt: "Graph of f on [-4, 5]. A dashed vertical line is at x = -2. To its left, a curve starts at the filled point (-4, 0.5), passes through (-3, 1), and rises without bound as x approaches -2 from the left. To the right of x = -2, a line starts at an open circle at (-2, -2) and rises through (0, 0) to an open circle at (3, 3); it has an open circle at (1, 1), and a separate filled point is at (1, -1). A filled point at (3, -1) starts a line that rises to the filled point (5, 1)." }) }] }] },
  "bq110-s1": {
    name: "Types of discontinuity",
    label: "Free response",
    intro: String.raw`Let $f(x) = \dfrac{x^{2} - 4x}{x^{2} - x - 12}$ for $x \ne 4$ and $x \ne -3$. Let $k$ be the function defined by $k(x) = \begin{cases} x + 2, & x < 1 \\ x^{2} + 3, & x \ge 1. \end{cases}$`,
    sources: [{ title: "", blocks: [] }],
  },
};

const items = [
  { id: "bq110-001", type: "mcq", skill: "u1", topic: "1.10", calc: false, difficulty: "easy", set: "bq110-g1",
    question: String.raw`At which value or values of $x$ does $f$ have a removable discontinuity?`,
    choices: [String.raw`$x = 1$ only`, String.raw`$x = -2$ only`, String.raw`$x = -2$ and $x = 1$`, String.raw`$x = 1$ and $x = 3$`],
    why: [
      String.raw`At $x = 1$ both one-sided limits are $1$, but $f(1) = -1$. The limit exists and differs from the value, so the discontinuity is removable. At $x = -2$ the left side is unbounded, and at $x = 3$ the one-sided limits $3$ and $-1$ differ.`,
      String.raw`At $x = -2$ the right-hand limit is $-2$, but from the left the graph rises without bound. An infinite discontinuity cannot be removed by assigning one value.`,
      String.raw`At $x = -2$ the graph rises without bound from the left, an infinite discontinuity, even though the right-hand limit is finite.`,
      String.raw`At $x = 3$ the one-sided limits differ, which is a jump, not a removable discontinuity.`,
    ], answer: 0 },
  { id: "bq110-002", type: "mcq", skill: "u1", topic: "1.10", calc: false, difficulty: "moderate", set: "bq110-g1",
    question: String.raw`Which of the following lists the types of discontinuity of $f$ at $x = -2$, $x = 1$, and $x = 3$, in that order?`,
    choices: [String.raw`infinite, removable, jump`, String.raw`jump, removable, jump`, String.raw`infinite, jump, removable`, String.raw`removable, removable, jump`],
    why: [
      String.raw`At $x = -2$, $\displaystyle \lim_{x \to -2^-} f(x) = \infty$: infinite. At $x = 1$ the limit is $1$ but $f(1) = -1$: removable. At $x = 3$ the one-sided limits are $3$ and $-1$: jump.`,
      String.raw`At $x = -2$ one side is unbounded. A jump needs both one-sided limits to be finite.`,
      String.raw`The types at $x = 1$ and $x = 3$ are switched. At $x = 1$ the limit exists, and at $x = 3$ the one-sided limits differ.`,
      String.raw`At $x = -2$ the graph rises without bound from the left, so no value of $f(-2)$ can make $f$ continuous there.`,
    ], answer: 0 },
  { id: "bq110-003", type: "mcq", skill: "u1", topic: "1.10", calc: false, difficulty: "moderate", set: "bq110-g1",
    question: String.raw`Let $f(x) = \dfrac{x^{2} - 1}{x^{2} - 6 x + 5}$. Which of the following describes the discontinuities of $f$?`,
    choices: [String.raw`A removable discontinuity at $x = 1$ and a vertical asymptote at $x = 5$`, String.raw`Vertical asymptotes at $x = 1$ and at $x = 5$, with no removable discontinuity`, String.raw`A removable discontinuity at $x = 5$ and a vertical asymptote at $x = 1$`, String.raw`A jump discontinuity at $x = 1$ and a vertical asymptote at $x = 5$`],
    why: [
      String.raw`$f(x) = \dfrac{(x - 1)(x + 1)}{(x - 1)(x - 5)}$. The factor $x - 1$ cancels, so the limit at $1$ exists (a hole). At $x = 5$ only the denominator is $0$, so $f$ grows without bound.`,
      String.raw`At $x = 1$ the numerator is also $0$; after canceling, the limit exists, so it is a hole, not an asymptote.`,
      String.raw`The removable one is where the common factor cancels.`,
      String.raw`A jump needs different one-sided limits. At $x = 1$ both one-sided limits equal $- \dfrac{1}{2}$.`,
    ], answer: 0 },
  { id: "bq110-004", type: "mcq", skill: "u1", topic: "1.10", calc: false, difficulty: "easy", set: "bq110-g2",
    question: String.raw`At which value or values of $x$ does $f$ have a removable discontinuity?`,
    choices: [String.raw`$x = 1$ only`, String.raw`$x = -2$ only`, String.raw`$x = -2$ and $x = 1$`, String.raw`$x = 1$ and $x = 3$`],
    why: [
      String.raw`At $x = 1$ both one-sided limits are $1$, but $f(1) = -1$. The limit exists and differs from the value, so the discontinuity is removable. At $x = -2$ the left side is unbounded, and at $x = 3$ the one-sided limits $3$ and $-1$ differ.`,
      String.raw`At $x = -2$ the right-hand limit is $-2$, but from the left the graph rises without bound. An infinite discontinuity cannot be removed by assigning one value.`,
      String.raw`At $x = -2$ the graph rises without bound from the left, an infinite discontinuity, even though the right-hand limit is finite.`,
      String.raw`At $x = 3$ the one-sided limits differ, which is a jump, not a removable discontinuity.`,
    ], answer: 0 },
  { id: "bq110-005", type: "mcq", skill: "u1", topic: "1.10", calc: false, difficulty: "moderate", set: "bq110-g2",
    question: String.raw`Which of the following lists the types of discontinuity of $f$ at $x = -2$, $x = 1$, and $x = 3$, in that order?`,
    choices: [String.raw`infinite, removable, jump`, String.raw`jump, removable, jump`, String.raw`infinite, jump, removable`, String.raw`removable, removable, jump`],
    why: [
      String.raw`At $x = -2$, $\displaystyle \lim_{x \to -2^-} f(x) = \infty$: infinite. At $x = 1$ the limit is $1$ but $f(1) = -1$: removable. At $x = 3$ the one-sided limits are $3$ and $-1$: jump.`,
      String.raw`At $x = -2$ one side is unbounded. A jump needs both one-sided limits to be finite.`,
      String.raw`The types at $x = 1$ and $x = 3$ are switched. At $x = 1$ the limit exists, and at $x = 3$ the one-sided limits differ.`,
      String.raw`At $x = -2$ the graph rises without bound from the left, so no value of $f(-2)$ can make $f$ continuous there.`,
    ], answer: 0 },
  { id: "bq110-006", type: "mcq", skill: "u1", topic: "1.10", calc: false, difficulty: "moderate", set: "bq110-g2",
    question: String.raw`Let $f(x) = \dfrac{x^{2} - 4}{x^{2} - x - 2}$. Which of the following describes the discontinuities of $f$?`,
    choices: [String.raw`A removable discontinuity at $x = 2$ and a vertical asymptote at $x = -1$`, String.raw`Vertical asymptotes at $x = 2$ and at $x = -1$, with no removable discontinuity`, String.raw`A removable discontinuity at $x = -1$ and a vertical asymptote at $x = 2$`, String.raw`A jump discontinuity at $x = 2$ and a vertical asymptote at $x = -1$`],
    why: [
      String.raw`$f(x) = \dfrac{(x - 2)(x + 2)}{(x - 2)(x + 1)}$. The factor $x - 2$ cancels, so the limit at $2$ exists (a hole). At $x = -1$ only the denominator is $0$, so $f$ grows without bound.`,
      String.raw`At $x = 2$ the numerator is also $0$; after canceling, the limit exists, so it is a hole, not an asymptote.`,
      String.raw`The removable one is where the common factor cancels.`,
      String.raw`A jump needs different one-sided limits. At $x = 2$ both one-sided limits equal $\dfrac{4}{3}$.`,
    ], answer: 0 },
  { id: "bq110-f1a", type: "frq", skill: "u1", topic: "1.10", calc: false, set: "bq110-s1", part: "(a)",
    prompt: String.raw`Show that $f$ has a removable discontinuity at $x = 4$. Find the limit that makes the discontinuity removable.`,
    rows: [{ name: "Limit", earns: String.raw`$\displaystyle \lim_{x \to 4} f(x) = \lim_{x \to 4} \dfrac{x(x - 4)}{(x - 4)(x + 3)} = \dfrac{4}{7}$` }, { name: "Classification", earns: String.raw`The limit exists and is finite but $f(4)$ is not defined, so the discontinuity at $x = 4$ is removable` }],
    solution: String.raw`For $x \ne 4$ and $x \ne -3$, $f(x) = \dfrac{x(x - 4)}{(x - 4)(x + 3)} = \dfrac{x}{x + 3}$. So $\displaystyle \lim_{x \to 4} f(x) = \dfrac{4}{7}$. The limit exists and is finite, but $f(4)$ is not defined, so the discontinuity at $x = 4$ is removable.` },
  { id: "bq110-f1b", type: "frq", skill: "u1", topic: "1.10", calc: false, set: "bq110-s1", part: "(b)",
    prompt: String.raw`Find $\displaystyle \lim_{x \to -3^-} f(x)$ and $\displaystyle \lim_{x \to -3^+} f(x)$. What type of discontinuity does $f$ have at $x = -3$?`,
    rows: [{ name: "One-sided limits and type", earns: String.raw`$\displaystyle \lim_{x \to -3^-} f(x) = \infty$ and $\displaystyle \lim_{x \to -3^+} f(x) = -\infty$; the discontinuity at $x = -3$ is an infinite discontinuity` }],
    solution: String.raw`Near $x = -3$, $f(x) = \dfrac{x}{x + 3}$. As $x \to -3^-$, the numerator is near $-3$ and $x + 3$ is a small negative number, so the quotient is large and positive: $\displaystyle \lim_{x \to -3^-} f(x) = \infty$. As $x \to -3^+$, $x + 3$ is a small positive number, so $\displaystyle \lim_{x \to -3^+} f(x) = -\infty$. The discontinuity is infinite.` },
  { id: "bq110-f1c", type: "frq", skill: "u1", topic: "1.10", calc: false, set: "bq110-s1", part: "(c)",
    prompt: String.raw`Show that $k$ has a jump discontinuity at $x = 1$.`,
    rows: [{ name: "Unequal one-sided limits", earns: String.raw`$\displaystyle \lim_{x \to 1^-} k(x) = 3$ and $\displaystyle \lim_{x \to 1^+} k(x) = 4$, which are finite and not equal, so the discontinuity is a jump` }],
    solution: String.raw`$\displaystyle \lim_{x \to 1^-} k(x) = \lim_{x \to 1^-} (x + 2) = 3$ and $\displaystyle \lim_{x \to 1^+} k(x) = \lim_{x \to 1^+} (x^{2} + 3) = 4$. Both one-sided limits are finite but they are not equal, so $k$ has a jump discontinuity at $x = 1$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq110", name: "Topic 1.10 Quiz: Types of Discontinuities", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
