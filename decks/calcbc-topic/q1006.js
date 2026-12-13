// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1006-s1": { name: "Direct comparison with a bounded numerator", label: "Free response", intro: String.raw`Let $a_n = \dfrac{2 + \sin n}{n^2 + n}$ and $c_n = \dfrac{2 + \sin n}{n + 3}$ for $n \ge 1$.`, sources: [] },
};

const items = [
  { id: "bq1006-001", type: "mcq", skill: "u10", topic: "10.6", calc: false, difficulty: "moderate",
    question: String.raw`To show that $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n+3}$ diverges by the direct comparison test, with which series should it be compared?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{2n+3}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{n}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{(n+3)^{2}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{n^{2}+3}$`],
    why: [
      String.raw`Each term satisfies $\dfrac{1}{n+3} \ge \dfrac{1}{2n+3} > 0$, and $\sum_{n=1}^{\infty} \dfrac{1}{2n+3}$ diverges (by the integral test, since $\int_{1}^{\infty} \dfrac{dx}{2x+3}$ diverges), so the series diverges by direct comparison.`,
      String.raw`This series diverges, but its terms are larger than $a_n$ for large $n$. A larger divergent series gives no information.`,
      String.raw`This series is smaller than $a_n$, but $\sum_{n=1}^{\infty} \dfrac{1}{(n+3)^{2}}$ converges. A smaller convergent series gives no information.`,
      String.raw`This series is smaller than $a_n$, but $\sum_{n=1}^{\infty} \dfrac{1}{n^{2}+3}$ converges. A smaller convergent series gives no information.`,
    ], answer: 0 },
  { id: "bq1006-002", type: "mcq", skill: "u10", topic: "10.6", calc: false, difficulty: "moderate",
    question: String.raw`Let $a_n = \dfrac{5}{2n^{2} + 2}$. To apply the limit comparison test to $\sum a_n$ with $\sum b_n$, where $b_n = \dfrac{1}{n^{2}}$, what is $\displaystyle\lim_{n \to \infty} \dfrac{a_n}{b_n}$?`,
    choices: [String.raw`$\frac{5}{2}$`, String.raw`$1$`, String.raw`$\frac{1}{2}$`, String.raw`$0$`],
    why: [
      String.raw`$\dfrac{a_n}{b_n} = \dfrac{5}{2n^{2} + 2}\cdot n^{2}$, and the leading terms give $\dfrac{5n^{2}}{2n^{2}} = \dfrac{5}{2}$ in the limit.`,
      String.raw`This assumes the two series behave alike without comparing coefficients. The ratio of the leading coefficients is the limit.`,
      String.raw`This ignores the coefficient $5$ in the numerator.`,
      String.raw`This is $\lim a_n$, not the limit of the ratio $\dfrac{a_n}{b_n}$.`,
    ], answer: 0 },
  { id: "bq1006-003", type: "mcq", skill: "u10", topic: "10.6", calc: false, difficulty: "difficult",
    question: String.raw`Let $a_n = \ln\left(1 + \dfrac{5}{n}\right)$ and $b_n = \dfrac{1}{n}$. What is $\displaystyle\lim_{n \to \infty} \dfrac{a_n}{b_n}$, used in the limit comparison test?`,
    choices: [String.raw`$5$`, String.raw`$0$`, String.raw`$25$`, String.raw`$1$`],
    why: [
      String.raw`With $u = \dfrac{5}{n}$, $n\,\ln\left(1 + \dfrac{5}{n}\right) = 5\cdot\dfrac{\ln(1+u)}{u} \to 5\cdot 1 = 5$.`,
      String.raw`This is the limit of $a_n$ itself, not the limit of $\dfrac{a_n}{b_n}$.`,
      String.raw`This squares the constant. The ratio tends to the constant itself.`,
      String.raw`This takes $\dfrac{\ln(1+u)}{u} \to 1$ without the factor $5$. Here $u = \dfrac{5}{n}$, so the ratio with $\dfrac{1}{n}$ tends to $5$.`,
    ], answer: 0 },
  { id: "bq1006-004", type: "mcq", skill: "u10", topic: "10.6", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following series converges?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \dfrac{3n + 3}{4n^{4} + 1}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{5}{\sqrt{3n + 2}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{3n + 3}{2n^{2} + 3}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{4n + 3}$`],
    why: [
      String.raw`For large $n$ the terms behave like $\dfrac{1}{n^{3}}$, so by limit comparison with the $p$-series with $p = 3$ the series converges.`,
      String.raw`For large $n$ the terms behave like $\dfrac{1}{\sqrt{n}}$, so by limit comparison with the $p$-series with $p = \dfrac{1}{2}$ the series diverges.`,
      String.raw`For large $n$ the terms behave like $\dfrac{1}{n}$, so by limit comparison with the $p$-series with $p = 1$ the series diverges.`,
      String.raw`For large $n$ the terms behave like $\dfrac{1}{n}$, so by limit comparison with the $p$-series with $p = 1$ the series diverges.`,
    ], answer: 0 },
  { id: "bq1006-005", type: "mcq", skill: "u10", topic: "10.6", calc: false, difficulty: "moderate",
    question: String.raw`A series $\sum_{n=1}^{\infty} a_n$ has positive terms with $a_n \ge \dfrac{3}{n^{2}}$ for all $n \ge 1$. Which statement must be true?`,
    choices: [String.raw`The direct comparison test gives no conclusion about $\sum a_n$.`, String.raw`$\sum a_n$ converges.`, String.raw`$\sum a_n$ diverges.`, String.raw`Whether $\sum a_n$ converges depends on the constant multiple.`],
    why: [
      String.raw`The terms are at least those of $\sum \dfrac{3}{n^{2}}$, a constant multiple of a $p$-series with $p = 2$, which converges because $p > 1$. A smaller convergent series gives no information.`,
      String.raw`The bound is a lower bound, and a lower bound cannot show convergence.`,
      String.raw`The comparison series converges. A smaller convergent series gives no information, so divergence cannot be concluded.`,
      String.raw`The constant multiple does not change whether a $p$-series converges or diverges.`,
    ], answer: 0 },
  { id: "bq1006-006", type: "mcq", skill: "u10", topic: "10.6", calc: false, difficulty: "difficult",
    question: String.raw`Which statement correctly applies the direct comparison test to $\displaystyle\sum_{n=1}^{\infty} \dfrac{n}{n^{2}+1}$?`,
    choices: [String.raw`$\dfrac{n}{n^{2}+1} \ge \dfrac{1}{n+1}, \text{ and } \sum \dfrac{1}{n+1} \text{ diverges}$`, String.raw`$\dfrac{n}{n^{2}+1} \ge \dfrac{1}{n+1}, \text{ and } \sum \dfrac{1}{n+1} \text{ converges}$`, String.raw`$\dfrac{n}{n^{2}+1} \le \dfrac{1}{n+1}, \text{ and } \sum \dfrac{1}{n+1} \text{ diverges}$`, String.raw`$\dfrac{n}{n^{2}+1} \le \dfrac{1}{n}, \text{ and } \sum \dfrac{1}{n} \text{ diverges, so the series diverges}$`],
    why: [
      String.raw`Since $n(n+1) = n^{2}+n \ge n^{2}+1$ for $n \ge 1$, each term is at least $\dfrac{1}{n+1}$, and $\sum \dfrac{1}{n+1}$ diverges. So $\sum a_n$ diverges.`,
      String.raw`The series $\sum \dfrac{1}{n+c}$ behaves like the harmonic series and diverges.`,
      String.raw`For $n \ge 1$, $n(n+1) \ge n^{2}+1$, so $\dfrac{n}{n^{2}+1} \ge \dfrac{1}{n+1}$. The inequality is reversed.`,
      String.raw`A series smaller than a divergent series can still converge, so this reasoning proves nothing.`,
    ], answer: 0 },
  { id: "bq1006-f1a", type: "frq", skill: "u10", topic: "10.6", calc: false, set: "bq1006-s1", part: "(a)",
    prompt: String.raw`Show that $0 < a_n \le \dfrac{3}{n^2}$ for all $n \ge 1$.`,
    rows: [{ name: "Inequality", earns: String.raw`$1 \le 2 + \sin n \le 3$ and $n^2 + n > n^2$, so $0 < a_n \le \dfrac{3}{n^2 + n} < \dfrac{3}{n^2}$` }],
    solution: String.raw`Since $-1 \le \sin n \le 1$, $1 \le 2 + \sin n \le 3$, so $a_n > 0$ and $a_n \le \dfrac{3}{n^2 + n}$. Because $n^2 + n > n^2$, $\dfrac{3}{n^2+n} < \dfrac{3}{n^2}$. Thus $0 < a_n \le \dfrac{3}{n^2}$.` },
  { id: "bq1006-f1b", type: "frq", skill: "u10", topic: "10.6", calc: false, set: "bq1006-s1", part: "(b)",
    prompt: String.raw`Does $\displaystyle \sum_{n=1}^{\infty} a_n$ converge? Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`Converges by the direct comparison test, since $0 < a_n \le \dfrac{3}{n^2}$ and $\displaystyle \sum \dfrac{3}{n^2}$ converges ($p$-series with $p = 2 > 1$)` }],
    solution: String.raw`The terms are positive and $a_n \le \dfrac{3}{n^2}$. The series $\displaystyle \sum_{n=1}^{\infty} \dfrac{3}{n^2}$ is $3$ times a $p$-series with $p = 2 > 1$, so it converges. By the direct comparison test, $\displaystyle \sum a_n$ converges.` },
  { id: "bq1006-f1c", type: "frq", skill: "u10", topic: "10.6", calc: false, set: "bq1006-s1", part: "(c)",
    prompt: String.raw`Does $\displaystyle \sum_{n=1}^{\infty} c_n$ converge? Use the direct comparison test and give a reason for your answer.`,
    rows: [{ name: "Comparison inequality", earns: String.raw`$c_n \ge \dfrac{1}{n+3} \ge \dfrac{1}{4n} > 0$ for $n \ge 1$` }, { name: "Conclusion", earns: String.raw`$\displaystyle \sum \dfrac{1}{4n}$ diverges (harmonic series), so $\displaystyle \sum c_n$ diverges` }],
    solution: String.raw`Since $2 + \sin n \ge 1$, $c_n \ge \dfrac{1}{n+3}$. For $n \ge 1$, $n + 3 \le 4n$, so $\dfrac{1}{n+3} \ge \dfrac{1}{4n}$. The series $\displaystyle \sum \dfrac{1}{4n}$ is $\dfrac{1}{4}$ times the harmonic series and diverges. By the direct comparison test, $\displaystyle \sum c_n$ diverges.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1006", name: "Topic 10.6 Quiz: Comparison Tests", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
