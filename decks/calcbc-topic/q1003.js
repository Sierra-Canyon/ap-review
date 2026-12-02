// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1003-s1": { name: "The nth term test", label: "Free response", intro: String.raw`Consider the three series $\displaystyle \sum_{n=1}^{\infty} \dfrac{4n^2 - 1}{n^2 + 6n}$, $\displaystyle \sum_{n=1}^{\infty} \left(1 - \dfrac{3}{n}\right)^{n}$, and $\displaystyle \sum_{n=1}^{\infty} \dfrac{5n}{n^2 + 2}$.`, sources: [] },
};

const items = [
  { id: "bq1003-001", type: "mcq", skill: "u10", topic: "10.3", calc: false, difficulty: "easy",
    question: String.raw`Which of the following series can be shown to diverge by the $n$th term test?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \frac{n^{2} + 3}{3 n^{2} + 5}$`, String.raw`$\sum_{n=1}^{\infty} \frac{n + 5}{n^{2} + 7}$`, String.raw`$\sum_{n=1}^{\infty} 2^{- n} n$`, String.raw`$\sum_{n=1}^{\infty} \frac{1}{n + 3}$`],
    why: [
      String.raw`For $\sum_{n=1}^{\infty} \dfrac{n^{2} + 3}{3 n^{2} + 5}$, $\lim_{n \to \infty} a_n = \dfrac{1}{3} \neq 0$, so the series diverges by the $n$th term test.`,
      String.raw`For this series the terms $\dfrac{n + 5}{n^{2} + 7}$ approach $0$, so the $n$th term test does not show divergence. When the terms approach $0$, the test cannot show that a series converges or diverges.`,
      String.raw`For this series the terms $2^{- n} n$ approach $0$, so the $n$th term test does not show divergence. When the terms approach $0$, the test cannot show that a series converges or diverges.`,
      String.raw`For this series the terms $\dfrac{1}{n + 3}$ approach $0$, so the $n$th term test does not show divergence. When the terms approach $0$, the test cannot show that a series converges or diverges.`,
    ], answer: 0 },
  { id: "bq1003-002", type: "mcq", skill: "u10", topic: "10.3", calc: false, difficulty: "easy",
    question: String.raw`What does the $n$th term test conclude about the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{2 n^{2} + 5}{5 n + 5}$?`,
    choices: [String.raw`The series diverges.`, String.raw`The series converges.`, String.raw`The test is inconclusive.`, String.raw`The series converges to $0$.`],
    why: [
      String.raw`$\lim_{n \to \infty} \dfrac{2 n^{2} + 5}{5 n + 5} = \infty \neq 0$, so the series diverges.`,
      String.raw`The terms do not approach $0$. A series with $\lim a_n \neq 0$ diverges.`,
      String.raw`The test is inconclusive only when $\lim a_n = 0$. Here the limit is not $0$, so the series diverges.`,
      String.raw`A limit of the terms is not the sum of the series. The terms do not approach $0$, so the series diverges.`,
    ], answer: 0 },
  { id: "bq1003-003", type: "mcq", skill: "u10", topic: "10.3", calc: false, difficulty: "easy",
    question: String.raw`A sequence $a_n$ satisfies $\lim_{n \to \infty} a_n = 3$. Which statement about $\sum_{n=1}^{\infty} a_n$ must be true?`,
    choices: [String.raw`The series diverges.`, String.raw`The series converges to $3$.`, String.raw`The series converges, because the terms have a limit.`, String.raw`The $n$th term test is inconclusive.`],
    why: [
      String.raw`The terms approach $3$, not $0$, so the series diverges by the $n$th term test.`,
      String.raw`The limit of the terms is not the sum of the series, and the terms must approach $0$ for convergence.`,
      String.raw`Having a limit is not enough. The terms of a convergent series must have limit $0$.`,
      String.raw`The test is inconclusive only when the limit is $0$. Here the limit is $3$.`,
    ], answer: 0 },
  { id: "bq1003-004", type: "mcq", skill: "u10", topic: "10.3", calc: false, difficulty: "moderate",
    question: String.raw`For which real values of $p$ does the $n$th term test show that the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{n^{p}}{5n^{4} + 1}$ diverges?`,
    choices: [String.raw`$p \ge 4$`, String.raw`$p \ge 1$`, String.raw`$p < 4$`, String.raw`$p \ge 3$`],
    why: [
      String.raw`If $p = 4$, the terms approach $\dfrac{1}{5}$. If $p > 4$, the terms grow without bound. Either way the limit is not $0$. If $p < 4$, the terms approach $0$ and the test shows nothing. So $p \ge 4$.`,
      String.raw`For $1 \le p < 4$ the terms approach $0$, so the test does not show divergence.`,
      String.raw`For these values the terms approach $0$, so the test does not show divergence. The inequality is reversed.`,
      String.raw`For $p = 3$ the terms behave like $\dfrac{1}{n}$ and approach $0$, so the test does not show divergence.`,
    ], answer: 0 },
  { id: "bq1003-005", type: "mcq", skill: "u10", topic: "10.3", calc: false, difficulty: "easy",
    question: String.raw`Which of the following series can be shown to diverge by the $n$th term test?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \left(1 + \frac{1}{n}\right)^{n}$`, String.raw`$\sum_{n=1}^{\infty} \frac{n + 2}{n^{2} + 5}$`, String.raw`$\sum_{n=1}^{\infty} \frac{3 n^{2} + 1}{n^{3} + 2}$`, String.raw`$\sum_{n=1}^{\infty} \frac{2 n + 2}{n^{2} + 3}$`],
    why: [
      String.raw`For $\sum_{n=1}^{\infty} \left(1 + \dfrac{1}{n}\right)^{n}$, $\lim_{n \to \infty} a_n = e \neq 0$, so the series diverges by the $n$th term test.`,
      String.raw`For this series the terms $\dfrac{n + 2}{n^{2} + 5}$ approach $0$, so the $n$th term test does not show divergence. When the terms approach $0$, the test cannot show that a series converges or diverges.`,
      String.raw`For this series the terms $\dfrac{3 n^{2} + 1}{n^{3} + 2}$ approach $0$, so the $n$th term test does not show divergence. When the terms approach $0$, the test cannot show that a series converges or diverges.`,
      String.raw`For this series the terms $\dfrac{2 n + 2}{n^{2} + 3}$ approach $0$, so the $n$th term test does not show divergence. When the terms approach $0$, the test cannot show that a series converges or diverges.`,
    ], answer: 0 },
  { id: "bq1003-006", type: "mcq", skill: "u10", topic: "10.3", calc: false, difficulty: "easy",
    question: String.raw`What does the $n$th term test conclude about the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{4}{n^{2}}$?`,
    choices: [String.raw`The test is inconclusive.`, String.raw`The series converges.`, String.raw`The series diverges.`, String.raw`The series converges to $0$.`],
    why: [
      String.raw`$\lim_{n \to \infty} \dfrac{4}{n^{2}} = 0$, so the $n$th term test is inconclusive. The series may converge or diverge.`,
      String.raw`Terms that approach $0$ do not guarantee convergence. For example, $\sum \dfrac{1}{n}$ diverges.`,
      String.raw`The $n$th term test shows divergence only when the limit of the terms is not $0$. Here the limit is $0$.`,
      String.raw`The limit of the terms is not the sum of the series, and the test does not show convergence.`,
    ], answer: 0 },
  { id: "bq1003-f1a", type: "frq", skill: "u10", topic: "10.3", calc: false, set: "bq1003-s1", part: "(a)",
    prompt: String.raw`Show that the first series diverges.`,
    rows: [{ name: "Answer with reason", earns: String.raw`$\displaystyle \lim_{n\to\infty} \dfrac{4n^2-1}{n^2+6n} = 4 \ne 0$, so the series diverges by the $n$th term test` }],
    solution: String.raw`$\displaystyle \lim_{n\to\infty} \dfrac{4n^2 - 1}{n^2 + 6n} = 4$. Since the terms do not approach $0$, the series diverges by the $n$th term test.` },
  { id: "bq1003-f1b", type: "frq", skill: "u10", topic: "10.3", calc: false, set: "bq1003-s1", part: "(b)",
    prompt: String.raw`Find $\displaystyle \lim_{n\to\infty} \left(1 - \dfrac{3}{n}\right)^{n}$. What does the $n$th term test show about the second series?`,
    rows: [{ name: "Limit", earns: String.raw`$\displaystyle \lim_{n\to\infty} n\ln\left(1 - \dfrac{3}{n}\right) = -3$ by L'Hospital's Rule, so the limit is $e^{-3}$` }, { name: "Conclusion", earns: String.raw`The limit is not $0$, so the series diverges` }],
    solution: String.raw`Let $L = \displaystyle \lim_{n\to\infty} \left(1 - \dfrac{3}{n}\right)^{n}$. Then $\ln L = \displaystyle \lim_{n\to\infty} \dfrac{\ln(1 - 3/n)}{1/n}$, which has the form $\dfrac{0}{0}$. By L'Hospital's Rule, $\ln L = \displaystyle \lim_{n\to\infty} \dfrac{\dfrac{3/n^2}{1 - 3/n}}{-1/n^2} = \lim_{n\to\infty} \dfrac{-3}{1 - 3/n} = -3$, so $L = e^{-3} \ne 0$. By the $n$th term test, the second series diverges.` },
  { id: "bq1003-f1c", type: "frq", skill: "u10", topic: "10.3", calc: false, set: "bq1003-s1", part: "(c)",
    prompt: String.raw`A student says that the third series converges because $\displaystyle \lim_{n\to\infty} \dfrac{5n}{n^2+2} = 0$. Explain why this reasoning is not valid.`,
    rows: [{ name: "Explanation", earns: String.raw`A limit of $0$ for the terms does not guarantee convergence; the $n$th term test is inconclusive in this case` }],
    solution: String.raw`The $n$th term test can only show divergence. If $\displaystyle \lim_{n\to\infty} a_n = 0$, the series may converge or diverge, so this limit alone does not show that the series converges.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1003", name: "Topic 10.3 Quiz: The nth Term Test", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
