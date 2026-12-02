// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq114-s1": {
    name: "Infinite limits and vertical asymptotes",
    label: "Free response",
    intro: String.raw`Let $f(x) = \dfrac{x - 1}{(x + 2)^{2}(x - 3)}$.`,
    sources: [{ title: "", blocks: [] }],
  },
};

const items = [
  { id: "bq114-001", type: "mcq", skill: "u1", topic: "1.14", calc: false, difficulty: "moderate",
    question: String.raw`What are all vertical asymptotes of the graph of $y = \dfrac{x^{2} + x - 2}{x^{2} - 5 x + 4}$?`,
    choices: [String.raw`$x = 4$ only`, String.raw`$x = 1$ and $x = 4$`, String.raw`$x = 1$ only`, String.raw`$x = -2$ only`],
    why: [
      String.raw`The factor $x - 1$ cancels, leaving $\dfrac{x + 2}{x - 4}$, which grows without bound only as $x \to 4$.`,
      String.raw`At $x = 1$ the common factor cancels, so the graph has a hole there, not an asymptote.`,
      String.raw`$x = 1$ is the hole. The asymptote is where only the denominator is $0$.`,
      String.raw`$x = -2$ makes the numerator $0$, which gives an $x$-intercept, not an asymptote.`,
    ], answer: 0 },
  { id: "bq114-002", type: "mcq", skill: "u1", topic: "1.14", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle \lim_{x \to -2^+} \dfrac{x^{2} + x}{x^{2} + 3 x + 2}$?`,
    choices: [String.raw`$-\infty$`, String.raw`$\infty$`, String.raw`$1$`, String.raw`$-1$`],
    why: [
      String.raw`The expression equals $\dfrac{x}{x + 2}$ for $x \ne -1$. As $x \to -2^+$, the numerator approaches $-2$ and $x + 2$ is positive and approaches $0$, so the quotient decreases without bound.`,
      String.raw`The sign is reversed. The numerator approaches $-2$, and $x + 2$ is positive for $x$ greater than $-2$.`,
      String.raw`$1$ is the ratio of the leading coefficients, which gives the limit as $x \to \pm\infty$, not near $x = -2$.`,
      String.raw`This is the limit at $x = -1$, where the common factor cancels. At $x = -2$ the denominator approaches $0$ and the numerator does not.`,
    ], answer: 0 },
  { id: "bq114-003", type: "mcq", skill: "u1", topic: "1.14", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to 2^-} \dfrac{x + 1}{x - 2}$?`,
    choices: [String.raw`$-\infty$`, String.raw`$\infty$`, String.raw`$3$`, String.raw`$1$`],
    why: [
      String.raw`The numerator approaches $3 > 0$, and the denominator approaches $0$ through negative values, so the quotient decreases without bound.`,
      String.raw`Check the sign of $x - 2$ on this side: it is negative.`,
      String.raw`$3$ is the limit of the numerator only.`,
      String.raw`$1$ is the ratio of the leading coefficients, the limit as $x \to \pm\infty$, not near the zero of the denominator.`,
    ], answer: 0 },
  { id: "bq114-004", type: "mcq", skill: "u1", topic: "1.14", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle \lim_{x \to 2^+} \dfrac{x^{2} + x}{x^{2} - x - 2}$?`,
    choices: [String.raw`$\infty$`, String.raw`$-\infty$`, String.raw`$1$`, String.raw`$\frac{1}{3}$`],
    why: [
      String.raw`The expression equals $\dfrac{x}{x - 2}$ for $x \ne -1$. As $x \to 2^+$, the numerator approaches $2$ and $x - 2$ is positive and approaches $0$, so the quotient grows without bound.`,
      String.raw`The sign is reversed. The numerator approaches $2$, and $x - 2$ is positive for $x$ greater than $2$.`,
      String.raw`$1$ is the ratio of the leading coefficients, which gives the limit as $x \to \pm\infty$, not near $x = 2$.`,
      String.raw`This is the limit at $x = -1$, where the common factor cancels. At $x = 2$ the denominator approaches $0$ and the numerator does not.`,
    ], answer: 0 },
  { id: "bq114-005", type: "mcq", skill: "u1", topic: "1.14", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to 2^-} \dfrac{x + 2}{x - 2}$?`,
    choices: [String.raw`$-\infty$`, String.raw`$\infty$`, String.raw`$4$`, String.raw`$1$`],
    why: [
      String.raw`The numerator approaches $4 > 0$, and the denominator approaches $0$ through negative values, so the quotient decreases without bound.`,
      String.raw`Check the sign of $x - 2$ on this side: it is negative.`,
      String.raw`$4$ is the limit of the numerator only.`,
      String.raw`$1$ is the ratio of the leading coefficients, the limit as $x \to \pm\infty$, not near the zero of the denominator.`,
    ], answer: 0 },
  { id: "bq114-006", type: "mcq", skill: "u1", topic: "1.14", calc: false, difficulty: "moderate",
    question: String.raw`What are all vertical asymptotes of the graph of $y = \dfrac{x^{2} + 3 x - 18}{x^{2} - x - 6}$?`,
    choices: [String.raw`$x = -2$ only`, String.raw`$x = 3$ and $x = -2$`, String.raw`$x = 3$ only`, String.raw`$x = -6$ only`],
    why: [
      String.raw`The factor $x - 3$ cancels, leaving $\dfrac{x + 6}{x + 2}$, which grows without bound only as $x \to -2$.`,
      String.raw`At $x = 3$ the common factor cancels, so the graph has a hole there, not an asymptote.`,
      String.raw`$x = 3$ is the hole. The asymptote is where only the denominator is $0$.`,
      String.raw`$x = -6$ makes the numerator $0$, which gives an $x$-intercept, not an asymptote.`,
    ], answer: 0 },
  { id: "bq114-f1a", type: "frq", skill: "u1", topic: "1.14", calc: false, set: "bq114-s1", part: "(a)",
    prompt: String.raw`Find $\displaystyle \lim_{x \to -2} f(x)$. Explain how you determined the sign of the limit.`,
    rows: [{ name: "Limit with sign analysis", earns: String.raw`$\displaystyle \lim_{x \to -2} f(x) = \infty$, because near $x = -2$ the numerator $x - 1$ and the factor $x - 3$ are both negative and $(x + 2)^{2}$ is a small positive number` }],
    solution: String.raw`As $x \to -2$ from either side, $(x + 2)^{2} \to 0$ through positive values. Also $\dfrac{x - 1}{x - 3}$ is near $\dfrac{-3}{-5} = \dfrac{3}{5}$, which is positive. A positive number divided by a small positive number is large and positive, so $\displaystyle \lim_{x \to -2} f(x) = \infty$.` },
  { id: "bq114-f1b", type: "frq", skill: "u1", topic: "1.14", calc: false, set: "bq114-s1", part: "(b)",
    prompt: String.raw`Find $\displaystyle \lim_{x \to 3^-} f(x)$ and $\displaystyle \lim_{x \to 3^+} f(x)$.`,
    rows: [{ name: "Left limit", earns: String.raw`$\displaystyle \lim_{x \to 3^-} f(x) = -\infty$` }, { name: "Right limit", earns: String.raw`$\displaystyle \lim_{x \to 3^+} f(x) = \infty$` }],
    solution: String.raw`Near $x = 3$, $\dfrac{x - 1}{(x + 2)^{2}}$ is near $\dfrac{2}{25} > 0$. For $x < 3$, $x - 3$ is a small negative number, so $\displaystyle \lim_{x \to 3^-} f(x) = -\infty$. For $x > 3$, $x - 3$ is a small positive number, so $\displaystyle \lim_{x \to 3^+} f(x) = \infty$.` },
  { id: "bq114-f1c", type: "frq", skill: "u1", topic: "1.14", calc: false, set: "bq114-s1", part: "(c)",
    prompt: String.raw`Write an equation for each vertical asymptote of the graph of $f$.`,
    rows: [{ name: "Asymptotes", earns: String.raw`$x = -2$ and $x = 3$` }],
    solution: String.raw`A vertical line $x = a$ is a vertical asymptote when a one-sided limit at $a$ is infinite. By parts (a) and (b), the vertical asymptotes are $x = -2$ and $x = 3$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq114", name: "Topic 1.14 Quiz: Infinite Limits and Vertical Asymptotes", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
