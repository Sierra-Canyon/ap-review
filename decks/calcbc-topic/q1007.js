// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1007-s1": { name: "Error bound for an alternating series", label: "Free response", intro: String.raw`Let $S = \displaystyle \sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{n^3 + 2}$, and let $S_N$ be the sum of the first $N$ terms of the series.`, sources: [] },
};

const items = [
  { id: "bq1007-001", type: "mcq", skill: "u10", topic: "10.7", calc: false, difficulty: "moderate",
    question: String.raw`For which of the following series do the hypotheses of the alternating series test hold, so that the test shows the series converges?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{n^{2}+5}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}\,n}{n+4}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}\,(2+(-1)^{n})}{n}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{n}\,n}{n+3}$`],
    why: [
      String.raw`The terms alternate in sign, the absolute values decrease from $n = 1$ on, and they approach $0$. So the alternating series test shows convergence.`,
      String.raw`The alternating series test does not apply to this series: the terms do not approach $0$, so the series diverges by the $n$th term test.`,
      String.raw`The alternating series test does not apply to this series: $b_n = \dfrac{2+(-1)^{n}}{n}$ is not decreasing, since $b_2 = \dfrac{3}{2} > b_1 = 1$.`,
      String.raw`The alternating series test does not apply to this series: the terms do not approach $0$, so the series diverges by the $n$th term test.`,
    ], answer: 0 },
  { id: "bq1007-002", type: "mcq", skill: "u10", topic: "10.7", calc: false, difficulty: "moderate",
    question: String.raw`For which values of $p$ does the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{n^{3 p - 2}}$ converge?`,
    choices: [String.raw`$p > \frac{2}{3}$`, String.raw`$p > 1$`, String.raw`$p \ge \frac{2}{3}$`, String.raw`$p > \frac{1}{3}$`],
    why: [
      String.raw`The terms alternate, and $\dfrac{1}{n^{3 p - 2}}$ decreases to $0$ exactly when the exponent $3 p - 2$ is positive, so the alternating series test gives convergence for $p > \dfrac{2}{3}$. For $p \le \dfrac{2}{3}$ the terms do not approach $0$.`,
      String.raw`This is the condition for absolute convergence, $3 p - 2 > 1$. The alternating series test needs only $3 p - 2 > 0$.`,
      String.raw`At $p = \dfrac{2}{3}$ the exponent is $0$, the terms are $\pm 1$, and the series diverges.`,
      String.raw`This solves $3 p - 2 > -1$ instead of $3 p - 2 > 0$.`,
    ], answer: 0 },
  { id: "bq1007-003", type: "mcq", skill: "u10", topic: "10.7", calc: false, difficulty: "difficult",
    question: String.raw`For which real values of $p$ does the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}n^{p}}{n^{2}+2}$ converge?`,
    choices: [String.raw`$p < 2$`, String.raw`$p \le 1$`, String.raw`$p > 2$`, String.raw`$p < 1$`],
    why: [
      String.raw`The terms behave like $\dfrac{(-1)^{n+1}}{n^{2 - p}}$. The alternating series test applies when $b_n \to 0$, which happens when $2 - p > 0$, that is $p < 2$. At $p = 2$ the terms tend to $\pm 1$, so the series diverges.`,
      String.raw`This is the condition for absolute convergence with the endpoint included. The alternating series test allows $p$ up to, but not including, $2$.`,
      String.raw`For these values the terms grow, so the series diverges.`,
      String.raw`This is the condition for absolute convergence, $2 - p > 1$. The alternating series test needs only $2 - p > 0$.`,
    ], answer: 0 },
  { id: "bq1007-004", type: "mcq", skill: "u10", topic: "10.7", calc: false, difficulty: "moderate",
    question: String.raw`Which statement explains why the alternating series test does not show that $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1}\dfrac{5n}{n+3}$ converges?`,
    choices: [String.raw`The terms $b_n = \frac{5n}{n+3}$ do not approach $0$; they approach $5$.`, String.raw`The sequence $b_n$ is not positive.`, String.raw`The series is not alternating.`, String.raw`The series converges absolutely, so the test is not needed.`],
    why: [
      String.raw`$\lim_{n \to \infty} \dfrac{5n}{n+3} = 5 \neq 0$. The alternating series test needs $b_n \to 0$. The series in fact diverges by the $n$th term test.`,
      String.raw`Every $b_n$ is positive here, so this is not the issue.`,
      String.raw`The factor $(-1)^{n+1}$ makes the terms alternate in sign, so the series is alternating.`,
      String.raw`The series does not converge at all, since $\lim a_n \neq 0$.`,
    ], answer: 0 },
  { id: "bq1007-005", type: "mcq", skill: "u10", topic: "10.7", calc: false, difficulty: "easy",
    question: String.raw`Which of the following is an alternating series?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \dfrac{\cos(n\pi)}{n+2}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{\sin(n\pi)}{n+2}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{2n}}{n+2}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{\cos n}{n+2}$`],
    why: [
      String.raw`Since $\cos(n\pi) = (-1)^{n}$, the terms alternate in sign.`,
      String.raw`Since $\sin(n\pi) = 0$ for every integer $n$, every term is $0$. The terms do not alternate in sign.`,
      String.raw`Since $(-1)^{2n} = 1$, every term is positive.`,
      String.raw`The sign of $\cos n$ does not follow a regular pattern of alternating signs, since $n$ is in radians. The terms do not alternate in sign term by term.`,
    ], answer: 0 },
  { id: "bq1007-006", type: "mcq", skill: "u10", topic: "10.7", calc: false, difficulty: "easy",
    question: String.raw`Let $b_n > 0$ for all $n$. Which condition is sufficient to guarantee that $\displaystyle\sum_{n=2}^{\infty} (-1)^{n}b_n$ converges by the alternating series test?`,
    choices: [String.raw`$b_n$ is decreasing and $\lim_{n \to \infty} b_n = 0$.`, String.raw`$\lim_{n \to \infty} b_n = 0$, with no condition on whether $b_n$ decreases.`, String.raw`$b_n$ is decreasing, with no condition on its limit.`, String.raw`$b_n < 1$ for all $n$.`],
    why: [
      String.raw`The alternating series test requires two conditions: $b_n$ decreases (at least eventually) and $b_n \to 0$.`,
      String.raw`Terms that approach $0$ are not enough. The magnitudes must also decrease.`,
      String.raw`A decreasing positive sequence can approach a positive limit, such as $b_n = 1 + \dfrac{1}{n}$, and then the series diverges.`,
      String.raw`A bound below $1$ says nothing about the limit or about whether the sequence decreases.`,
    ], answer: 0 },
  { id: "bq1007-f1a", type: "frq", skill: "u10", topic: "10.7", calc: true, set: "bq1007-s1", part: "(a)",
    prompt: String.raw`Show that the series converges.`,
    rows: [{ name: "Answer with justification", earns: String.raw`$b_n = \dfrac{1}{n^3+2}$ is positive and decreasing, and $\displaystyle \lim_{n\to\infty} b_n = 0$, so the series converges by the alternating series test` }],
    solution: String.raw`The series is alternating with $b_n = \dfrac{1}{n^3+2} > 0$. Since $n^3 + 2$ increases with $n$, $b_n$ is decreasing, and $\displaystyle \lim_{n\to\infty} b_n = 0$. By the alternating series test, the series converges.` },
  { id: "bq1007-f1b", type: "frq", skill: "u10", topic: "10.7", calc: true, set: "bq1007-s1", part: "(b)",
    prompt: String.raw`Find $S_4$. Use the alternating series error bound to find an upper bound for $|S - S_4|$.`,
    rows: [{ name: "$S_4$", earns: String.raw`$S_4 = \dfrac{1}{3} - \dfrac{1}{10} + \dfrac{1}{29} - \dfrac{1}{66} \approx 0.253$` }, { name: "Error bound", earns: String.raw`$|S - S_4| < b_5 = \dfrac{1}{127} \approx 0.008$` }],
    solution: String.raw`$S_4 = \dfrac{1}{3} - \dfrac{1}{10} + \dfrac{1}{29} - \dfrac{1}{66} = \dfrac{403}{1595} \approx 0.253$. The conditions of the alternating series test hold, so $|S - S_4|$ is less than the first unused term, $b_5 = \dfrac{1}{5^3+2} = \dfrac{1}{127} \approx 0.008$.` },
  { id: "bq1007-f1c", type: "frq", skill: "u10", topic: "10.7", calc: true, set: "bq1007-s1", part: "(c)",
    prompt: String.raw`Find the least $N$ for which the alternating series error bound guarantees $|S - S_N| < 0.001$.`,
    rows: [{ name: "Answer", earns: String.raw`$N = 9$` }],
    solution: String.raw`The bound is $|S - S_N| < b_{N+1} = \dfrac{1}{(N+1)^3+2}$. The requirement is $(N+1)^3 + 2 > 1000$. Since $9^3 + 2 = 731 < 1000$ and $10^3 + 2 = 1002 > 1000$, the least value is $N + 1 = 10$, so $N = 9$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1007", name: "Topic 10.7 Quiz: The Alternating Series Test", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
