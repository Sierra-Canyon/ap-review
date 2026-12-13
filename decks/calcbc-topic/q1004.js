// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1004-s1": { name: "The integral test", label: "Free response", intro: String.raw`Let $f(x) = \dfrac{x}{(x^2+4)^{3/2}}$ for $x \ge 1$, and consider the series $\displaystyle \sum_{n=1}^{\infty} f(n)$.`, sources: [] },
};

const items = [
  { id: "bq1004-001", type: "mcq", skill: "u10", topic: "10.4", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following series converges by the integral test?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{(2n+1)^{2}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{(n+2)^{\frac{2}{3}}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{n}{n^{2}+1}$`, String.raw`$\sum_{n=2}^{\infty} \dfrac{1}{n\ln n}$`],
    why: [
      String.raw`The terms are positive, continuous and decreasing from $n = 1$ on, and $\displaystyle\int_{1}^{\infty} \dfrac{1}{(2x+1)^{2}}\,dx = \dfrac{1}{6}$ is finite, so the series converges by the integral test.`,
      String.raw`The integral $\displaystyle\int_{1}^{\infty} \dfrac{1}{(x+2)^{\frac{2}{3}}}\,dx$ diverges, so by the integral test this series diverges.`,
      String.raw`The integral $\displaystyle\int_{1}^{\infty} \dfrac{x}{x^{2}+1}\,dx$ diverges, so by the integral test this series diverges.`,
      String.raw`The integral $\displaystyle\int_{2}^{\infty} \dfrac{1}{x\ln x}\,dx$ diverges, so by the integral test this series diverges.`,
    ], answer: 0 },
  { id: "bq1004-002", type: "mcq", skill: "u10", topic: "10.4", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following series diverges by the integral test?`,
    choices: [String.raw`$\sum_{n=3}^{\infty} \dfrac{\ln n}{n}$`, String.raw`$\sum_{n=1}^{\infty} e^{-2n}$`, String.raw`$\sum_{n=2}^{\infty} \dfrac{1}{n(\ln n)^{3}}$`, String.raw`$\sum_{n=1}^{\infty} ne^{-n^{2}}$`],
    why: [
      String.raw`The terms are positive, continuous and decreasing from $n = 3$ on, and $\displaystyle\int_{3}^{\infty} \dfrac{\ln x}{x}\,dx$ diverges, so the series diverges by the integral test.`,
      String.raw`The integral $\displaystyle\int_{1}^{\infty} e^{-2x}\,dx = \dfrac{1}{2 e^{2}}$ is finite, so by the integral test this series converges.`,
      String.raw`The integral $\displaystyle\int_{2}^{\infty} \dfrac{1}{x(\ln x)^{3}}\,dx = \dfrac{1}{2 \left(\ln 2\right)^{2}}$ is finite, so by the integral test this series converges.`,
      String.raw`The integral $\displaystyle\int_{1}^{\infty} xe^{-x^{2}}\,dx = \dfrac{1}{2 e}$ is finite, so by the integral test this series converges.`,
    ], answer: 0 },
  { id: "bq1004-003", type: "mcq", skill: "u10", topic: "10.4", calc: false, difficulty: "easy",
    question: String.raw`The integral test is applied to the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{2}}$. Which improper integral is used?`,
    choices: [String.raw`$\int_{1}^{\infty} \dfrac{1}{x^{2}}\,dx$`, String.raw`$\int_{0}^{\infty} \dfrac{1}{x^{2}}\,dx$`, String.raw`$\int_{3}^{\infty} \dfrac{1}{x^{2}}\,dx$`, String.raw`$\int_{2}^{\infty} \dfrac{1}{x^{2}}\,dx$`],
    why: [
      String.raw`The integral test compares the series with $\int_{1}^{\infty} f(x)\,dx$, where $f(n)$ is the general term and $1$ is the first index. Here $f(x) = \dfrac{1}{x^{2}}$.`,
      String.raw`The series starts at $n = 1$, so the integral starts at $x = 1$, not $x = 0$.`,
      String.raw`The series starts at $n = 1$, so the integral starts at $x = 1$, not $x = 3$.`,
      String.raw`The series starts at $n = 1$, so the integral starts at $x = 1$, not $x = 2$.`,
    ], answer: 0 },
  { id: "bq1004-004", type: "mcq", skill: "u10", topic: "10.4", calc: false, difficulty: "easy",
    question: String.raw`What is the value of $\displaystyle\int_{0}^{\infty} e^{-4x}\,dx$?`,
    choices: [String.raw`$\frac{1}{4}$`, String.raw`$4$`, String.raw`$\frac{1}{4 e^{4}}$`, String.raw`$1$`],
    why: [
      String.raw`$\displaystyle\int_{0}^{\infty} e^{-4x}\,dx = \lim_{b \to \infty} \left[-\dfrac{1}{4}e^{-4x}\right]_{0}^{b} = \dfrac{1}{4}$.`,
      String.raw`This multiplies by $4$ instead of dividing.`,
      String.raw`This uses the lower limit $1$ instead of $0$.`,
      String.raw`This leaves out the factor $\dfrac{1}{4}$ in the antiderivative.`,
    ], answer: 0 },
  { id: "bq1004-005", type: "mcq", skill: "u10", topic: "10.4", calc: false, difficulty: "difficult",
    question: String.raw`What is the value of $\displaystyle\int_{1}^{\infty} \dfrac{x}{(x^{2}+3)^{2}}\,dx$?`,
    choices: [String.raw`$\frac{1}{8}$`, String.raw`$\frac{1}{64}$`, String.raw`$\frac{1}{4}$`, String.raw`$- \frac{1}{8}$`],
    why: [
      String.raw`Let $u = x^{2}+3$. Then $\displaystyle\int_{1}^{\infty} \dfrac{x}{(x^{2}+3)^{2}}\,dx = \dfrac{1}{2}\int_{4}^{\infty} u^{-2}\,du = \dfrac{1}{2}\cdot\dfrac{4^{-1}}{1} = \dfrac{1}{8}$.`,
      String.raw`This uses $-\dfrac{u^{-2}}{2}$ as the antiderivative of $u^{-2}$. The antiderivative is $-u^{-1}$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$ from $du = 2x\,dx$.`,
      String.raw`This has the wrong sign. The upper limit contributes $0$, so the value is the negative of the antiderivative at the lower limit, which is positive here.`,
    ], answer: 0 },
  { id: "bq1004-006", type: "mcq", skill: "u10", topic: "10.4", calc: false, difficulty: "difficult",
    question: String.raw`What is the value of $\displaystyle\int_{2}^{\infty} \dfrac{1}{x(\ln x)^{3}}\,dx$?`,
    choices: [String.raw`$\frac{1}{2 \left(\ln 2\right)^{2}}$`, String.raw`$\frac{1}{\left(\ln 2\right)^{2}}$`, String.raw`$\frac{1}{3 \left(\ln 2\right)^{3}}$`, String.raw`$- \frac{1}{2 \left(\ln 2\right)^{2}}$`],
    why: [
      String.raw`Let $u = \ln x$. Then the integral is $\displaystyle\int_{\ln 2}^{\infty} u^{-3}\,du = \dfrac{(\ln 2)^{-2}}{2} = \dfrac{1}{2 \left(\ln 2\right)^{2}}$.`,
      String.raw`This leaves out the division by $2$ in the antiderivative.`,
      String.raw`This keeps the exponent $-3$ and divides by $3$. Integrating $u^{-3}$ raises the exponent to $-2$.`,
      String.raw`This has the wrong sign. The upper limit contributes $0$, so the value is the negative of the antiderivative at the lower limit.`,
    ], answer: 0 },
  { id: "bq1004-f1a", type: "frq", skill: "u10", topic: "10.4", calc: false, set: "bq1004-s1", part: "(a)",
    prompt: String.raw`Show that the conditions of the integral test are satisfied for the terms with $n \ge 2$.`,
    rows: [{ name: "Conditions", earns: String.raw`$f$ is positive and continuous for $x \ge 2$, and $f'(x) = \dfrac{2(2 - x^2)}{(x^2+4)^{5/2}} < 0$ for $x \ge 2$, so $f$ is decreasing` }],
    solution: String.raw`For $x \ge 2$, $f(x) > 0$ and $f$ is continuous. Also $f'(x) = \dfrac{(x^2+4) - 3x^2}{(x^2+4)^{5/2}} = \dfrac{2(2 - x^2)}{(x^2+4)^{5/2}}$, which is negative for $x \ge 2$, so $f$ is decreasing on $[2, \infty)$.` },
  { id: "bq1004-f1b", type: "frq", skill: "u10", topic: "10.4", calc: false, set: "bq1004-s1", part: "(b)",
    prompt: String.raw`Use the integral test to determine whether $\displaystyle \sum_{n=2}^{\infty} f(n)$ converges. Show the work that leads to your answer.`,
    rows: [{ name: "Improper integral", earns: String.raw`$\displaystyle \int_2^{\infty} \dfrac{x}{(x^2+4)^{3/2}}\,dx = \lim_{b\to\infty} \left[-(x^2+4)^{-1/2}\right]_2^{b}$` }, { name: "Value and conclusion", earns: String.raw`$= \dfrac{1}{\sqrt{8}}$, which is finite, so the series converges` }],
    solution: String.raw`$\displaystyle \int_2^{\infty} \dfrac{x}{(x^2+4)^{3/2}}\,dx = \lim_{b\to\infty} \left[-(x^2+4)^{-1/2}\right]_2^{b} = \lim_{b\to\infty} \left(\dfrac{1}{\sqrt{8}} - \dfrac{1}{\sqrt{b^2+4}}\right) = \dfrac{1}{\sqrt{8}}$. The integral converges, so by the integral test $\displaystyle \sum_{n=2}^{\infty} f(n)$ converges.` },
  { id: "bq1004-f1c", type: "frq", skill: "u10", topic: "10.4", calc: false, set: "bq1004-s1", part: "(c)",
    prompt: String.raw`Does $\displaystyle \sum_{n=1}^{\infty} f(n)$ converge? Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`Yes; adding the single finite term $f(1)$ to a convergent series gives a convergent series` }],
    solution: String.raw`The series $\displaystyle \sum_{n=1}^{\infty} f(n)$ equals $f(1)$ plus the convergent series $\displaystyle \sum_{n=2}^{\infty} f(n)$, so it converges.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1004", name: "Topic 10.4 Quiz: The Integral Test", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
