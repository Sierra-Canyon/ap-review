// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1005-s1": { name: "Series built from $p$-series", label: "Free response", intro: String.raw`Consider the series $\displaystyle \sum_{n=1}^{\infty} \dfrac{6}{n^{3/2}}$ and $\displaystyle \sum_{n=1}^{\infty} \left(\dfrac{2}{n} - \dfrac{5}{n^2}\right)$.`, sources: [] },
};

const items = [
  { id: "bq1005-001", type: "mcq", skill: "u10", topic: "10.5", calc: false, difficulty: "moderate",
    question: String.raw`For which values of $p$ does the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{p - 3}}$ converge?`,
    choices: [String.raw`$p > 4$`, String.raw`$p \ge 4$`, String.raw`$p > -2$`, String.raw`$p > 2$`],
    why: [
      String.raw`This is a $p$-series with exponent $p - 3$, which converges when $p - 3 > 1$. That gives $p > 4$, so $p > 4$.`,
      String.raw`This includes $p = 4$, where the exponent is $1$ and the series is the harmonic series, which diverges.`,
      String.raw`This adds $3$ to the exponent instead of subtracting it.`,
      String.raw`This solves $p - 3 > -1$ instead of $p - 3 > 1$.`,
    ], answer: 0 },
  { id: "bq1005-002", type: "mcq", skill: "u10", topic: "10.5", calc: false, difficulty: "easy",
    question: String.raw`Which of the following series diverges?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{n^{\frac{4}{5}}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{5}{n^{4}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{\sqrt{n^{3}}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{2}{n^{\frac{7}{4}}}$`],
    why: [
      String.raw`This is a $p$-series with $p = \dfrac{4}{5}$. Since $p \le 1$, it diverges.`,
      String.raw`This is a constant multiple of the $p$-series with $p = 4$. Since $p > 1$, it converges.`,
      String.raw`This is a $p$-series with $p = \dfrac{3}{2}$. Since $p > 1$, it converges.`,
      String.raw`This is a constant multiple of the $p$-series with $p = \dfrac{7}{4}$. Since $p > 1$, it converges.`,
    ], answer: 0 },
  { id: "bq1005-003", type: "mcq", skill: "u10", topic: "10.5", calc: false, difficulty: "easy",
    question: String.raw`Which statement about the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{3}}$ is true?`,
    choices: [String.raw`The series converges, because it is a $p$-series with $p = 3 > 1$.`, String.raw`The series diverges, because it is a $p$-series with $p = 3$.`, String.raw`The test is inconclusive, because $\lim_{n \to \infty} a_n = 0$.`, String.raw`The series converges to $0$, because $\lim_{n \to \infty} a_n = 0$.`],
    why: [
      String.raw`A $p$-series converges when $p > 1$. Here $p = 3$. Changing the starting index does not change convergence.`,
      String.raw`A $p$-series diverges only when $p \le 1$.`,
      String.raw`The $p$-series test is conclusive for every $p$. The $n$th term test is the one that is inconclusive here.`,
      String.raw`The limit of the terms is not the sum of the series.`,
    ], answer: 0 },
  { id: "bq1005-004", type: "mcq", skill: "u10", topic: "10.5", calc: false, difficulty: "moderate",
    question: String.raw`For which values of $k$ does the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{n^{3}}{n^{k}}$ converge?`,
    choices: [String.raw`$k > 4$`, String.raw`$k > 2$`, String.raw`$k \ge 4$`, String.raw`$k > 3$`],
    why: [
      String.raw`The term simplifies to $\dfrac{1}{n^{k - 3}}$, a $p$-series with $p = k - 3$. It converges when $k - 3 > 1$, that is, $k > 4$.`,
      String.raw`This subtracts $1$ instead of adding it. The exponent $k - 3$ must exceed $1$.`,
      String.raw`This includes $k = 4$, where the exponent is $1$ and the series is harmonic, which diverges.`,
      String.raw`This requires only $k > 3$, which makes the exponent $k - 3$ positive. A $p$-series needs $p > 1$.`,
    ], answer: 0 },
  { id: "bq1005-005", type: "mcq", skill: "u10", topic: "10.5", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following series converges?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \left(\dfrac{1}{\sqrt{n^{5}}} + \dfrac{1}{n^{2}}\right)$`, String.raw`$\sum_{n=1}^{\infty} \left(\dfrac{1}{n} + \dfrac{1}{n^{2}}\right)$`, String.raw`$\sum_{n=1}^{\infty} \left(\dfrac{1}{\sqrt{n}} + \dfrac{1}{n^{2}}\right)$`, String.raw`$\sum_{n=1}^{\infty} \left(\dfrac{1}{\sqrt[3]{n^{2}}} + \dfrac{1}{\sqrt{n^{3}}}\right)$`],
    why: [
      String.raw`Both $p$-series, with $p = \dfrac{5}{2}$ and $p = 2$, converge, so their sum converges.`,
      String.raw`This is the sum of two $p$-series, and the one with $p = 1$ diverges. A series made from a convergent series and a divergent one diverges.`,
      String.raw`This is the sum of two $p$-series, and the one with $p = \dfrac{1}{2}$ diverges. A series made from a convergent series and a divergent one diverges.`,
      String.raw`This is the sum of two $p$-series, and the one with $p = \dfrac{2}{3}$ diverges. A series made from a convergent series and a divergent one diverges.`,
    ], answer: 0 },
  { id: "bq1005-006", type: "mcq", skill: "u10", topic: "10.5", calc: true, difficulty: "difficult",
    question: String.raw`Let $H_N = 1 + \dfrac{1}{2} + \dfrac{1}{3} + \cdots + \dfrac{1}{N}$ be the $N$th partial sum of the harmonic series. What is the least positive integer $N$ for which $H_N > 3$?`,
    choices: [String.raw`$11$`, String.raw`$16$`, String.raw`$12$`, String.raw`$21$`],
    why: [
      String.raw`On a calculator, $H_{10} \approx 2.929$ and $H_{11} \approx 3.020$. The first partial sum greater than $3$ is $H_{11}$.`,
      String.raw`This uses the bound $H_{2^{k}} \ge 1 + \dfrac{k}{2}$, which guarantees $H_N > 3$ for $N = 16$ but does not give the least such $N$.`,
      String.raw`$H_{11}$ already exceeds $3$, so $12$ terms are more than needed.`,
      String.raw`This solves $\ln N = 3$, which ignores the constant $\gamma \approx 0.577$ in $H_N \approx \ln N + \gamma$.`,
    ], answer: 0 },
  { id: "bq1005-f1a", type: "frq", skill: "u10", topic: "10.5", calc: false, set: "bq1005-s1", part: "(a)",
    prompt: String.raw`Determine whether $\displaystyle \sum_{n=1}^{\infty} \dfrac{6}{n^{3/2}}$ converges. Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`Converges; it is $6$ times a $p$-series with $p = \dfrac{3}{2} > 1$` }],
    solution: String.raw`$\displaystyle \sum_{n=1}^{\infty} \dfrac{1}{n^{3/2}}$ is a $p$-series with $p = \dfrac{3}{2} > 1$, so it converges. A constant multiple of a convergent series converges, so the series converges.` },
  { id: "bq1005-f1b", type: "frq", skill: "u10", topic: "10.5", calc: false, set: "bq1005-s1", part: "(b)",
    prompt: String.raw`Determine whether $\displaystyle \sum_{n=1}^{\infty} \left(\dfrac{2}{n} - \dfrac{5}{n^2}\right)$ converges. Give a reason for your answer.`,
    rows: [{ name: "Argument", earns: String.raw`If it converged, then adding the convergent series $\displaystyle \sum \dfrac{5}{n^2}$ would give a convergent series $\displaystyle \sum \dfrac{2}{n}$` }, { name: "Conclusion", earns: String.raw`But $\displaystyle \sum \dfrac{2}{n}$ is $2$ times the harmonic series and diverges, so the series diverges` }],
    solution: String.raw`Suppose $\displaystyle \sum \left(\dfrac{2}{n} - \dfrac{5}{n^2}\right)$ converged. Since $\displaystyle \sum \dfrac{5}{n^2}$ is $5$ times a $p$-series with $p = 2 > 1$ and converges, the sum $\displaystyle \sum \dfrac{2}{n}$ of the two would converge. But $\displaystyle \sum \dfrac{2}{n}$ is $2$ times the harmonic series, which diverges. This is a contradiction, so the series diverges.` },
  { id: "bq1005-f1c", type: "frq", skill: "u10", topic: "10.5", calc: false, set: "bq1005-s1", part: "(c)",
    prompt: String.raw`For $k > 0$, find all values of $k$ for which $\displaystyle \sum_{n=1}^{\infty} \dfrac{1}{n^{k^2}}$ converges.`,
    rows: [{ name: "Answer", earns: String.raw`$k > 1$` }],
    solution: String.raw`This is a $p$-series with $p = k^2$, which converges when $k^2 > 1$. Since $k > 0$, this means $k > 1$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1005", name: "Topic 10.5 Quiz: Harmonic Series and p-Series", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
