// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq112-g1": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the function $f$ on the interval $[-3, 5]$ is shown below. The function is not defined at $x = 3$.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-3, 5], y: [-2, 4], xname: "x", yname: "y", segments: [[-3, -1, 1, 3], [1, -1, 5, 3]], dots: [[-3, -1, "closed"], [1, 3, "open"], [1, -1, "closed"], [3, 1, "open"], [5, 3, "closed"]], alt: "Graph of f on [-3, 5]. A line rises from the filled point (-3, -1) to an open circle at (1, 3). A filled point at (1, -1) starts a line that rises to the filled point (5, 3). This line has an open circle at (3, 1), and there is no point of the graph above or below it, so f(3) is undefined." }) }] }] },
  "bq112-s1": {
    name: "Continuity on an interval",
    label: "Free response",
    intro: String.raw`Let $f(x) = \dfrac{\sqrt{x - 1}}{x^{2} - 16}$ and let $h(x) = \sqrt{x - 1}$.`,
    sources: [{ title: "", blocks: [] }],
  },
};

const items = [
  { id: "bq112-001", type: "mcq", skill: "u1", topic: "1.12", calc: false, difficulty: "difficult", set: "bq112-g1",
    question: String.raw`On which of the following intervals is $f$ continuous?`,
    choices: [String.raw`$[1, 3)$`, String.raw`$[-3, 1]$`, String.raw`$[1, 3]$`, String.raw`$[0, 2]$`],
    why: [
      String.raw`On $(1, 3)$ the graph is one unbroken line. At the left endpoint $1$, continuity on the interval needs only $\displaystyle \lim_{x \to 1^+} f(x) = f(1)$, and both equal $-1$.`,
      String.raw`At the right endpoint $1$, continuity on $[-3, 1]$ needs $\displaystyle \lim_{x \to 1^-} f(x) = f(1)$, but the left-hand limit is $3$ and $f(1) = -1$.`,
      String.raw`$f(3)$ is undefined, so $f$ is not continuous at $x = 3$.`,
      String.raw`This interval contains $x = 1$, where the one-sided limits are $3$ and $-1$, so $f$ is not continuous there.`,
    ], answer: 0 },
  { id: "bq112-002", type: "mcq", skill: "u1", topic: "1.12", calc: false, difficulty: "moderate", set: "bq112-g1",
    question: String.raw`Which of the following statements about $f$ is true?`,
    choices: [String.raw`$\displaystyle \lim_{x \to 3} f(x)$ exists, but $f$ is not continuous at $x = 3$.`, String.raw`$\displaystyle \lim_{x \to 1} f(x)$ exists, but $f$ is not continuous at $x = 1$.`, String.raw`$f$ is continuous at $x = 1$, because $f(1)$ is defined.`, String.raw`$f$ is continuous on $[3, 5]$, because the graph there is a line.`],
    why: [
      String.raw`Both sides of the line approach the open circle at $(3, 1)$, so the limit is $1$. Since $f(3)$ is undefined, $f$ is not continuous there.`,
      String.raw`At $x = 1$ the one-sided limits are $3$ and $-1$, so the limit does not exist.`,
      String.raw`$f(1) = -1$ is defined, but the left-hand limit at $1$ is $3$, so the limit does not exist.`,
      String.raw`$f(3)$ is undefined, so $f$ is not continuous at the endpoint $3$, and not on $[3, 5]$.`,
    ], answer: 0 },
  { id: "bq112-003", type: "mcq", skill: "u1", topic: "1.12", calc: false, difficulty: "moderate", set: "bq112-g1",
    question: String.raw`On which of the following is the function $f(x) = \dfrac{\ln x}{x - 3}$ continuous?`,
    choices: [String.raw`$(0, 3) \cup (3, \infty)$`, String.raw`$(0, \infty)$`, String.raw`$(-\infty, 3) \cup (3, \infty)$`, String.raw`$[0, 3) \cup (3, \infty)$`],
    why: [
      String.raw`$\ln x$ needs $x > 0$, and the denominator is $0$ at $x = 3$. On the rest of the domain, quotients of continuous functions are continuous.`,
      String.raw`This includes $x = 3$, where the denominator is $0$.`,
      String.raw`This ignores the logarithm, which is defined only for $x > 0$.`,
      String.raw`$\ln 0$ is undefined, so $x = 0$ is not in the domain.`,
    ], answer: 0 },
  { id: "bq112-004", type: "mcq", skill: "u1", topic: "1.12", calc: false, difficulty: "moderate", set: "bq112-g1",
    question: String.raw`On which of the following is the function $f(x) = \dfrac{\ln(x - 2)}{x - 4}$ continuous?`,
    choices: [String.raw`$(2, 4) \cup (4, \infty)$`, String.raw`$(2, \infty)$`, String.raw`$(-\infty, 4) \cup (4, \infty)$`, String.raw`$[2, 4) \cup (4, \infty)$`],
    why: [
      String.raw`$\ln(x - 2)$ needs $x > 2$, and the denominator is $0$ at $x = 4$. On the rest of the domain, quotients of continuous functions are continuous.`,
      String.raw`This includes $x = 4$, where the denominator is $0$.`,
      String.raw`This ignores the logarithm, which is defined only for $x > 2$.`,
      String.raw`$\ln 0$ is undefined, so $x = 2$ is not in the domain.`,
    ], answer: 0 },
  { id: "bq112-005", type: "mcq", skill: "u1", topic: "1.12", calc: false, difficulty: "easy", set: "bq112-g1",
    question: String.raw`Which function is continuous at every real number?`,
    choices: [String.raw`$\frac{x}{x^{2} + 1}$`, String.raw`$\frac{x}{x^{2} - 9}$`, String.raw`$\sqrt{x^{2} - 1}$`, String.raw`$\ln\left(x^{2}\right)$`],
    why: [
      String.raw`The denominator $x^{2} + 1$ is never $0$, so this quotient of polynomials is continuous everywhere.`,
      String.raw`The denominator is $0$ at $x = \pm 3$.`,
      String.raw`The square root is undefined where $x^{2} < 1$.`,
      String.raw`$\ln\left(x^{2}\right)$ is undefined at $x = 0$.`,
    ], answer: 0 },
  { id: "bq112-006", type: "mcq", skill: "u1", topic: "1.12", calc: false, difficulty: "easy", set: "bq112-g1",
    question: String.raw`Which function is continuous at every real number?`,
    choices: [String.raw`$\frac{x}{x^{2} + 9}$`, String.raw`$\frac{x}{x^{2} - 4}$`, String.raw`$\sqrt{x^{2} - 9}$`, String.raw`$\ln\left(x^{2}\right)$`],
    why: [
      String.raw`The denominator $x^{2} + 9$ is never $0$, so this quotient of polynomials is continuous everywhere.`,
      String.raw`The denominator is $0$ at $x = \pm 2$.`,
      String.raw`The square root is undefined where $x^{2} < 9$.`,
      String.raw`$\ln\left(x^{2}\right)$ is undefined at $x = 0$.`,
    ], answer: 0 },
  { id: "bq112-f1a", type: "frq", skill: "u1", topic: "1.12", calc: false, set: "bq112-s1", part: "(a)",
    prompt: String.raw`Find all intervals on which $f$ is continuous. Give a reason for your answer.`,
    rows: [{ name: "Intervals", earns: String.raw`$f$ is continuous on $[1, 4)$ and on $(4, \infty)$` }, { name: "Reason", earns: String.raw`$f$ is a quotient of continuous functions, and the denominator is not $0$ at any point of these intervals` }],
    solution: String.raw`The numerator $\sqrt{x - 1}$ is continuous for $x \ge 1$, and the denominator $x^{2} - 16$ is a polynomial, so it is continuous everywhere. The quotient is continuous wherever the denominator is not $0$, and $x^{2} - 16 = 0$ for $x = 4$ in the domain of the numerator. So $f$ is continuous on $[1, 4)$ and on $(4, \infty)$.` },
  { id: "bq112-f1b", type: "frq", skill: "u1", topic: "1.12", calc: false, set: "bq112-s1", part: "(b)",
    prompt: String.raw`Explain why $f$ is not continuous on the closed interval $[1, 6]$.`,
    rows: [{ name: "Explanation", earns: String.raw`$f(4)$ is not defined, and $4$ is in $[1, 6]$, so $f$ is not continuous at $x = 4$` }],
    solution: String.raw`A function is continuous on a closed interval only if it is continuous at every point of the interval. The number $4$ is in $[1, 6]$, but $f(4)$ is not defined because the denominator is $0$. So $f$ is not continuous on $[1, 6]$.` },
  { id: "bq112-f1c", type: "frq", skill: "u1", topic: "1.12", calc: false, set: "bq112-s1", part: "(c)",
    prompt: String.raw`Show that $h$ is continuous on the closed interval $[1, 6]$ by checking its left end.`,
    rows: [{ name: "Endpoint check", earns: String.raw`$\displaystyle \lim_{x \to 1^+} \sqrt{x - 1} = 0 = h(1)$, and $h$ is continuous at every point of $(1, 6)$ and $\displaystyle \lim_{x \to 6^-} h(x) = h(6)$` }],
    solution: String.raw`The function $h$ is continuous at every point of $(1, 6)$ because it is a square root of a polynomial that is positive there. At the left end, $\displaystyle \lim_{x \to 1^+} \sqrt{x - 1} = 0 = h(1)$. At the right end, $\displaystyle \lim_{x \to 6^-} \sqrt{x - 1} = \sqrt{5} = h(6)$. So $h$ is continuous on $[1, 6]$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq112", name: "Topic 1.12 Quiz: Continuity over an Interval", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
