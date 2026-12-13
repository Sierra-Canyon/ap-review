// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq115-s1": {
    name: "Limits at infinity",
    label: "Free response",
    intro: String.raw`Let $f(x) = \dfrac{3e^{2x} + 4}{e^{2x} - 5}$ for $x \ne \dfrac{\ln 5}{2}$.`,
    sources: [{ title: "", blocks: [] }],
  },
};

const items = [
  { id: "bq115-001", type: "mcq", skill: "u1", topic: "1.15", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to \infty} \dfrac{5 x^{2} + 1}{4 x^{3} - x}$?`,
    choices: [String.raw`$0$`, String.raw`$\frac{5}{4}$`, String.raw`$\infty$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`The degree of the denominator is greater, so dividing by $x^{3}$ sends every numerator term to $0$ while the denominator approaches a nonzero constant.`,
      String.raw`The ratio of leading coefficients is the limit only when the degrees are equal.`,
      String.raw`The denominator grows faster than the numerator, so the quotient shrinks toward $0$.`,
      String.raw`Both the numerator and the denominator grow without bound, but the quotient still has a limit: the higher power in the denominator sends it to $0$.`,
    ], answer: 0 },
  { id: "bq115-002", type: "mcq", skill: "u1", topic: "1.15", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle \lim_{x \to \infty} \dfrac{1 - 3 x^{3}}{5 x^{2} + 4}$?`,
    choices: [String.raw`$-\infty$`, String.raw`$\infty$`, String.raw`$- \frac{3}{5}$`, String.raw`$0$`],
    why: [
      String.raw`For large $|x|$ the quotient behaves like $\dfrac{-3x^{3}}{5x^{2}} = - \dfrac{3}{5}x$, which goes to $-\infty$ as $x \to \infty$.`,
      String.raw`Check the sign of $- \dfrac{3}{5}x$ as $x \to \infty$.`,
      String.raw`The ratio of leading coefficients is the limit only when the degrees are equal.`,
      String.raw`The numerator has the higher degree, so the quotient grows without bound.`,
    ], answer: 0 },
  { id: "bq115-003", type: "mcq", skill: "u1", topic: "1.15", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle \lim_{x \to -\infty} \dfrac{\sqrt{9x^{2} + 7}}{2 x - 1}$?`,
    choices: [String.raw`$- \frac{3}{2}$`, String.raw`$\frac{3}{2}$`, String.raw`$- \frac{9}{2}$`, String.raw`$0$`],
    why: [
      String.raw`For large $|x|$, $\sqrt{9x^{2} + 7} \approx 3|x|$, and $|x| = -x$ for $x < 0$, so the quotient approaches $- \dfrac{3}{2}$.`,
      String.raw`This uses the wrong sign for $|x|$: $\sqrt{x^{2}} = |x|$, which is $x$ for positive $x$ and $-x$ for negative $x$.`,
      String.raw`The square root of $9x^{2}$ is $3|x|$, not $9|x|$.`,
      String.raw`The numerator and denominator both grow like a multiple of $|x|$, so the limit is not $0$.`,
    ], answer: 0 },
  { id: "bq115-004", type: "mcq", skill: "u1", topic: "1.15", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle \lim_{x \to \infty} \dfrac{2 e^{x} + 5}{e^{x} + 2}$?`,
    choices: [String.raw`$2$`, String.raw`$\frac{5}{2}$`, String.raw`$\frac{1}{2}$`, String.raw`$0$`],
    why: [
      String.raw`As $x \to \infty$, $e^{x}$ dominates; dividing by $e^{x}$ leaves $\dfrac{2}{1}$.`,
      String.raw`$\dfrac{5}{2}$ is the limit in the other direction.`,
      String.raw`This inverts the ratio. The numerator's coefficient goes on top.`,
      String.raw`Neither the numerator nor the denominator dominates the other, so the limit is not $0$.`,
    ], answer: 0 },
  { id: "bq115-005", type: "mcq", skill: "u1", topic: "1.15", calc: false, difficulty: "difficult",
    question: String.raw`What are all horizontal asymptotes of the graph of $y = \dfrac{\sqrt{9x^{2} + 1}}{x + 4}$?`,
    choices: [String.raw`$y = 3$ and $y = -3$`, String.raw`$y = 3$ only`, String.raw`$y = 9$ only`, String.raw`There are none.`],
    why: [
      String.raw`As $x \to \infty$ the quotient approaches $3$, and as $x \to -\infty$ it approaches $-3$, because $\sqrt{x^{2}} = |x|$.`,
      String.raw`This is only the limit as $x \to \infty$. As $x \to -\infty$, $\sqrt{9x^{2}} = -3x$ gives the opposite sign.`,
      String.raw`The root of $9x^{2}$ is $3|x|$, not $9x$.`,
      String.raw`The numerator and denominator both grow like $|x|$, so the quotient approaches finite values.`,
    ], answer: 0 },
  { id: "bq115-006", type: "mcq", skill: "u1", topic: "1.15", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle \lim_{x \to \infty} \dfrac{x^{5}}{2^{x}}$?`,
    choices: [String.raw`$0$`, String.raw`$\infty$`, String.raw`$1$`, String.raw`$\frac{1}{2}$`],
    why: [
      String.raw`An exponential function with base greater than $1$ eventually grows faster than any power of $x$, so $2^{x}$ outgrows $x^{5}$ and the quotient approaches $0$.`,
      String.raw`For moderate $x$ the power is larger, but for large enough $x$ the exponential $2^{x}$ is far larger than $x^{5}$.`,
      String.raw`Both grow without bound, but $\dfrac{\infty}{\infty}$ is indeterminate, not $1$.`,
      String.raw`This divides the coefficient $1$ of $x^{5}$ by the base $2$, as if this were a ratio of leading coefficients. Growth rates decide this limit, and $2^{x}$ dominates.`,
    ], answer: 0 },
  { id: "bq115-f1a", type: "frq", skill: "u1", topic: "1.15", calc: false, set: "bq115-s1", part: "(a)",
    prompt: String.raw`Find $\displaystyle \lim_{x \to \infty} f(x)$. Show the work that leads to your answer.`,
    rows: [{ name: "Work and answer", earns: String.raw`Divides by $e^{2x}$: $f(x) = \dfrac{3 + 4e^{-2x}}{1 - 5e^{-2x}}$, and $e^{-2x} \to 0$, so $\displaystyle \lim_{x \to \infty} f(x) = 3$` }],
    solution: String.raw`Divide the numerator and denominator by $e^{2x}$: $f(x) = \dfrac{3 + 4e^{-2x}}{1 - 5e^{-2x}}$. As $x \to \infty$, $e^{-2x} \to 0$, so $\displaystyle \lim_{x \to \infty} f(x) = \dfrac{3 + 0}{1 - 0} = 3$.` },
  { id: "bq115-f1b", type: "frq", skill: "u1", topic: "1.15", calc: false, set: "bq115-s1", part: "(b)",
    prompt: String.raw`Find $\displaystyle \lim_{x \to -\infty} f(x)$. Show the work that leads to your answer.`,
    rows: [{ name: "Work and answer", earns: String.raw`As $x \to -\infty$, $e^{2x} \to 0$, so $\displaystyle \lim_{x \to -\infty} f(x) = \dfrac{0 + 4}{0 - 5} = -\dfrac{4}{5}$` }],
    solution: String.raw`As $x \to -\infty$, $2x \to -\infty$, so $e^{2x} \to 0$. Then $\displaystyle \lim_{x \to -\infty} f(x) = \dfrac{3(0) + 4}{0 - 5} = -\dfrac{4}{5}$.` },
  { id: "bq115-f1c", type: "frq", skill: "u1", topic: "1.15", calc: false, set: "bq115-s1", part: "(c)",
    prompt: String.raw`Write an equation for each horizontal asymptote of the graph of $f$.`,
    rows: [{ name: "Asymptotes", earns: String.raw`$y = 3$ and $y = -\dfrac{4}{5}$` }],
    solution: String.raw`By parts (a) and (b), the horizontal asymptotes are $y = 3$ and $y = -\dfrac{4}{5}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq115", name: "Topic 1.15 Quiz: Limits at Infinity and Horizontal Asymptotes", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
