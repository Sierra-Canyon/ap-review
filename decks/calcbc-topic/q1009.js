// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1009-s1": { name: "Absolute and conditional convergence", label: "Free response", intro: String.raw`Classify each series as absolutely convergent, conditionally convergent, or divergent. Justify each answer.`, sources: [{ title: "", blocks: [] }] },
};

const items = [
  { id: "bq1009-001", type: "mcq", skill: "u10", topic: "10.9", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following series converges absolutely?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{n^{2}+1}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{\sqrt[3]{n^{2}}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{\sqrt{n+2}}$`, String.raw`$\sum_{n=1}^{\infty} (-1)^{n+1}\left(1 + \dfrac{1}{n}\right)$`],
    why: [
      String.raw`$\sum |a_n|$ is smaller than the convergent $p$-series $\sum \dfrac{1}{n^{2}}$, so it converges. The series converges absolutely.`,
      String.raw`$\sum |a_n|$ is a $p$-series with $p = \dfrac{2}{3} \le 1$, so it diverges. The terms decrease to $0$, so the alternating series test shows $\sum a_n$ converges. The series converges conditionally.`,
      String.raw`$\sum |a_n|$ behaves like the $p$-series with $p = \dfrac{1}{2}$, which diverges. The terms decrease to $0$, so the alternating series test shows $\sum a_n$ converges. The series converges conditionally.`,
      String.raw`The terms do not approach $0$, so the series diverges by the $n$th term test.`,
    ], answer: 0 },
  { id: "bq1009-002", type: "mcq", skill: "u10", topic: "10.9", calc: false, difficulty: "moderate",
    question: String.raw`Which statement describes the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}\,n}{2^{n}}$?`,
    choices: [String.raw`The series converges absolutely.`, String.raw`The series converges conditionally.`, String.raw`The series diverges.`, String.raw`The convergence cannot be determined from the alternating series test alone.`],
    why: [
      String.raw`By the ratio test, $\left|\dfrac{a_{n+1}}{a_n}\right| \to \dfrac{1}{2} < 1$, so $\sum |a_n|$ converges. The series converges absolutely.`,
      String.raw`The series of absolute values converges, so the convergence is absolute, not conditional.`,
      String.raw`The series converges, because $\sum |a_n|$ converges.`,
      String.raw`The tests in this unit settle the question for this series.`,
    ], answer: 0 },
  { id: "bq1009-003", type: "mcq", skill: "u10", topic: "10.9", calc: false, difficulty: "difficult",
    question: String.raw`For which values of $p$ does the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{n^{p - 2}}$ converge conditionally?`,
    choices: [String.raw`$2 < p \le 3$`, String.raw`$2 < p < 3$`, String.raw`$p > 3$`, String.raw`$2 \le p \le 3$`],
    why: [
      String.raw`The series converges (alternating series test) when $p - 2 > 0$, and converges absolutely when $p - 2 > 1$. It converges conditionally when $0 < p - 2 \le 1$, that is, $2 < p \le 3$.`,
      String.raw`This leaves out $p = 3$, where the exponent is $1$. There $\sum |a_n|$ is the harmonic series and the alternating series converges conditionally.`,
      String.raw`This is the condition for absolute convergence.`,
      String.raw`This includes $p = 2$, where the exponent is $0$ and the terms do not approach $0$.`,
    ], answer: 0 },
  { id: "bq1009-004", type: "mcq", skill: "u10", topic: "10.9", calc: false, difficulty: "easy",
    question: String.raw`Which of the following statements about a series $\sum a_n$ is true?`,
    choices: [String.raw`If $\sum |a_n|$ converges, then $\sum a_n$ converges.`, String.raw`If $\sum a_n$ converges, then $\sum |a_n|$ converges.`, String.raw`If $\lim a_n = 0$, then $\sum a_n$ converges.`, String.raw`If $\sum a_n$ diverges, then $\sum |a_n|$ converges.`],
    why: [
      String.raw`Absolute convergence implies convergence.`,
      String.raw`The series $\sum \dfrac{(-1)^{n}}{n}$ converges, but $\sum \dfrac{1}{n}$ diverges.`,
      String.raw`The harmonic series has terms that approach $0$ and diverges.`,
      String.raw`If $\sum |a_n|$ converged, then $\sum a_n$ would converge.`,
    ], answer: 0 },
  { id: "bq1009-005", type: "mcq", skill: "u10", topic: "10.9", calc: false, difficulty: "moderate",
    question: String.raw`Which statement describes the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{\sin(3n)}{n^{2}}$?`,
    choices: [String.raw`The series converges absolutely.`, String.raw`The series converges conditionally.`, String.raw`The series diverges.`, String.raw`The convergence cannot be determined from the alternating series test alone.`],
    why: [
      String.raw`Since $|\sin(3n)| \le 1$, $|a_n| \le \dfrac{1}{n^{2}}$, and this $p$-series with $p = 2 > 1$ converges. By direct comparison $\sum |a_n|$ converges, so the series converges absolutely.`,
      String.raw`The series of absolute values converges by comparison with a convergent $p$-series, so the convergence is absolute.`,
      String.raw`The terms approach $0$, and the series of absolute values converges by comparison, so the series converges.`,
      String.raw`The comparison with a convergent $p$-series settles the question. The series is not alternating, so the alternating series test is not the tool to use.`,
    ], answer: 0 },
  { id: "bq1009-006", type: "mcq", skill: "u10", topic: "10.9", calc: true, difficulty: "easy",
    question: String.raw`Let $a_n = \dfrac{(-1)^{n+1}}{n}$. What is $\displaystyle\sum_{n=1}^{10} |a_n|$? Give the value to three decimal places.`,
    choices: [String.raw`$2.929$`, String.raw`$3.020$`, String.raw`$0.646$`, String.raw`$2.829$`],
    why: [
      String.raw`$\sum_{n=1}^{10} |a_n| = \sum_{n=1}^{10} \dfrac{1}{n} \approx 2.929$. This is a partial sum of the series of absolute values.`,
      String.raw`This adds $11$ terms.`,
      String.raw`This is the partial sum of $\sum a_n$ with the signs. The question asks for the sum of the absolute values.`,
      String.raw`This adds only $9$ terms.`,
    ], answer: 0 },
  { id: "bq1009-f1a", type: "frq", skill: "u10", topic: "10.9", calc: false, set: "bq1009-s1", part: "(a)",
    prompt: String.raw`$\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{3n+2}$`,
    rows: [{ name: "Absolute values", earns: String.raw`$\sum \left|a_n\right| = \sum \dfrac{1}{3n+2}$ diverges, for example by the limit comparison test with $\sum \dfrac{1}{n}$, since $\displaystyle\lim_{n\to\infty}\dfrac{1/(3n+2)}{1/n} = \dfrac{1}{3}$` }, { name: "Conclusion", earns: String.raw`The terms $\dfrac{1}{3n+2}$ are positive, decreasing, and approach $0$, so the series converges by the alternating series test. The series converges conditionally` }],
    solution: String.raw`Let $a_n = \dfrac{1}{3n+2}$. Then $\displaystyle\lim_{n\to\infty}\dfrac{a_n}{1/n} = \dfrac{1}{3}$, which is positive and finite. Since $\sum \dfrac{1}{n}$ diverges, $\sum \left|\dfrac{(-1)^{n}}{3n+2}\right|$ diverges by the limit comparison test. The terms $\dfrac{1}{3n+2}$ are positive, decrease as $n$ increases, and approach $0$. By the alternating series test, $\sum \dfrac{(-1)^{n}}{3n+2}$ converges. The series converges conditionally.` },
  { id: "bq1009-f1b", type: "frq", skill: "u10", topic: "10.9", calc: false, set: "bq1009-s1", part: "(b)",
    prompt: String.raw`$\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}\,4^{n}}{n!}$`,
    rows: [{ name: "Ratio test", earns: String.raw`$\displaystyle\lim_{n\to\infty}\left|\dfrac{a_{n+1}}{a_n}\right| = \lim_{n\to\infty}\dfrac{4}{n+1} = 0$` }, { name: "Conclusion", earns: String.raw`Since $0 < 1$, $\sum \left|a_n\right|$ converges by the ratio test, so the series converges absolutely` }],
    solution: String.raw`Let $a_n = \dfrac{(-1)^{n}4^{n}}{n!}$. Then $\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{4^{n+1}}{(n+1)!}\cdot\dfrac{n!}{4^{n}} = \dfrac{4}{n+1}$, which approaches $0$. Since $0 < 1$, the series of absolute values converges by the ratio test. The series converges absolutely.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1009", name: "Topic 10.9 Quiz: Absolute and Conditional Convergence", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
