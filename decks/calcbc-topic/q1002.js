// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1002-s1": { name: "Medication in the body", label: "Free response", intro: String.raw`A patient takes an $80$ milligram dose of a medicine at the start of each day. Just before the next dose, $30\%$ of the medicine from the previous total is still in the body. Let $A_n$ be the amount, in milligrams, in the body immediately after the $n$th dose.`, sources: [] },
};

const items = [
  { id: "bq1002-001", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "moderate",
    question: String.raw`What is the sum of the series $\displaystyle\sum_{n=3}^{\infty} 6\left(- \dfrac{1}{3}\right)^{n}$?`,
    choices: [String.raw`$- \frac{1}{6}$`, String.raw`$\frac{9}{2}$`, String.raw`$\frac{1}{6}$`, String.raw`$\frac{1}{2}$`],
    why: [
      String.raw`This is a geometric series with first term $6\left(- \dfrac{1}{3}\right)^{3} = - \dfrac{2}{9}$ and common ratio $- \dfrac{1}{3}$. Since $|r| < 1$, the sum is $\dfrac{- \dfrac{2}{9}}{1 - \left(- \dfrac{1}{3}\right)} = - \dfrac{1}{6}$.`,
      String.raw`This uses $6$ as the first term, which is the value at $n = 0$. The series starts at $n = 3$, so the first term is $- \dfrac{2}{9}$.`,
      String.raw`This uses $r - 1$ in the denominator. The sum is the first term divided by $1 - r$.`,
      String.raw`This takes the first term to be $6\left(- \dfrac{1}{3}\right)^{2}$, the term before the series starts.`,
    ], answer: 0 },
  { id: "bq1002-002", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "easy",
    question: String.raw`What is the sum of the series $\displaystyle\sum_{n=2}^{\infty} 6\left(\dfrac{3}{4}\right)^{n-1}$?`,
    choices: [String.raw`$18$`, String.raw`$24$`, String.raw`$\frac{18}{7}$`, String.raw`$\frac{27}{2}$`],
    why: [
      String.raw`The first term is $6\left(\dfrac{3}{4}\right)^{1} = \dfrac{9}{2}$ and the common ratio is $\dfrac{3}{4}$, so the sum is $\dfrac{\dfrac{9}{2}}{1 - \left(\dfrac{3}{4}\right)} = 18$.`,
      String.raw`This uses $6$ as the first term, which is the first term only when the series starts at $n = 1$.`,
      String.raw`This divides by $1 + r$. The formula uses $1 - r$.`,
      String.raw`This takes the first term to be $6\left(\dfrac{3}{4}\right)^{2}$. The exponent of the first term is $n - 1 = 1$.`,
    ], answer: 0 },
  { id: "bq1002-003", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "moderate",
    question: String.raw`For which values of $x$ does the series $\displaystyle\sum_{n=0}^{\infty} \left(\dfrac{x + 3}{4}\right)^{n}$ converge?`,
    choices: [String.raw`$-7 < x < 1$`, String.raw`$-7 \le x \le 1$`, String.raw`$-4 < x < -2$`, String.raw`$-4 < x < 4$`],
    why: [
      String.raw`A geometric series converges when $|r| < 1$. Here $\left|\dfrac{x + 3}{4}\right| < 1$, so $|x + 3| < 4$ and $-7 < x < 1$. The series diverges at both endpoints because $|r| = 1$ there.`,
      String.raw`This includes the endpoints. At each endpoint $|r| = 1$, so the series diverges there.`,
      String.raw`This ignores the denominator $4$. The condition is $|x + 3| < 4$.`,
      String.raw`This ignores the center. The ratio involves $x + 3$, so the interval is centered at $-3$, not $0$.`,
    ], answer: 0 },
  { id: "bq1002-004", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "easy",
    question: String.raw`For which values of $x$ does the series $\displaystyle\sum_{n=0}^{\infty} \left(6 x\right)^{n}$ converge?`,
    choices: [String.raw`$- \frac{1}{6} < x < \frac{1}{6}$`, String.raw`$-1 < x < 1$`, String.raw`$-6 < x < 6$`, String.raw`$x < \frac{1}{6}$`],
    why: [
      String.raw`The series is geometric with ratio $6 x$, so it converges when $|6 x| < 1$, that is, $- \dfrac{1}{6} < x < \dfrac{1}{6}$.`,
      String.raw`This ignores the coefficient $6$ of $x$ in the ratio.`,
      String.raw`This solves $|x| < 6$. The condition is $6|x| < 1$, so $|x| < \dfrac{1}{6}$.`,
      String.raw`This keeps only the upper bound. The condition $|r| < 1$ also requires $x > - \dfrac{1}{6}$.`,
    ], answer: 0 },
  { id: "bq1002-005", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "moderate",
    question: String.raw`For which values of $x$ does the series $\displaystyle\sum_{n=0}^{\infty} \left(5x^{2}\right)^{n}$ converge?`,
    choices: [String.raw`$- \frac{\sqrt{5}}{5} < x < \frac{\sqrt{5}}{5}$`, String.raw`$- \sqrt{5} < x < \sqrt{5}$`, String.raw`$- \frac{\sqrt{5}}{5} \le x \le \frac{\sqrt{5}}{5}$`, String.raw`$- \frac{1}{5} < x < \frac{1}{5}$`],
    why: [
      String.raw`The ratio is $5x^{2}$, and the series converges when $5x^{2} < 1$, so $|x| < \dfrac{1}{\sqrt{5}}$. That is $- \dfrac{\sqrt{5}}{5} < x < \dfrac{\sqrt{5}}{5}$.`,
      String.raw`This solves $x^{2} < 5$, which inverts the condition. The condition is $5x^{2} < 1$.`,
      String.raw`This includes the endpoints. At each endpoint $|r| = 1$, so the series diverges there.`,
      String.raw`This solves $5|x| < 1$. The ratio has $x^{2}$, so the condition is $5x^{2} < 1$, and a square root is needed.`,
    ], answer: 0 },
  { id: "bq1002-006", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "moderate",
    question: String.raw`Which fraction is equal to the repeating decimal $0.\overline{95}$?`,
    choices: [String.raw`$\frac{95}{99}$`, String.raw`$\frac{95}{101}$`, String.raw`$\frac{19}{20}$`, String.raw`$\frac{19}{18}$`],
    why: [
      String.raw`Write $0.\overline{95} = \dfrac{95}{100} + \dfrac{95}{10000} + \cdots$, a geometric series with first term $\dfrac{95}{100}$ and ratio $\dfrac{1}{100}$. Its sum is $\dfrac{95/100}{1 - 1/100} = \dfrac{95}{99}$.`,
      String.raw`This divides by $1 + r$ instead of $1 - r$.`,
      String.raw`This is only the first term of the geometric series. The remaining terms add more.`,
      String.raw`This uses the ratio $\dfrac{1}{10}$. Each repetition shifts the digits by $2$ places, so the ratio is $\dfrac{1}{100}$.`,
    ], answer: 0 },
  { id: "bq1002-f1a", type: "frq", skill: "u10", topic: "10.2", calc: false, set: "bq1002-s1", part: "(a)",
    prompt: String.raw`Find $A_3$.`,
    rows: [{ name: "Answer", earns: String.raw`$A_3 = 80 + 80(0.3) + 80(0.3)^2 = 111.2$ milligrams` }],
    solution: String.raw`$A_1 = 80$, $A_2 = 80 + 0.3(80) = 104$, and $A_3 = 80 + 0.3(104) = 111.2$ milligrams.` },
  { id: "bq1002-f1b", type: "frq", skill: "u10", topic: "10.2", calc: false, set: "bq1002-s1", part: "(b)",
    prompt: String.raw`Write $A_n$ as a sum of $n$ terms. Find $\displaystyle \lim_{n\to\infty} A_n$.`,
    rows: [{ name: "Geometric sum", earns: String.raw`$A_n = 80\left(1 + 0.3 + 0.3^2 + \cdots + 0.3^{n-1}\right)$` }, { name: "Limit", earns: String.raw`$\displaystyle \lim_{n\to\infty} A_n = \dfrac{80}{1 - 0.3} = \dfrac{800}{7}$` }],
    solution: String.raw`Each earlier dose is multiplied by $0.3$ once per day, so $A_n = 80\sum_{k=0}^{n-1} (0.3)^k$. This is a geometric series with first term $80$ and ratio $r = 0.3$, $|r| < 1$, so $\displaystyle \lim_{n\to\infty} A_n = \dfrac{80}{1 - 0.3} = \dfrac{800}{7}$ milligrams.` },
  { id: "bq1002-f1c", type: "frq", skill: "u10", topic: "10.2", calc: false, set: "bq1002-s1", part: "(c)",
    prompt: String.raw`The patient is unsafe if the amount in the body ever exceeds $115$ milligrams. Is the patient ever unsafe? Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`No; $A_n$ is increasing and has limit $\dfrac{800}{7} \approx 114.286 < 115$, so $A_n < 115$ for all $n$` }],
    solution: String.raw`Each $A_n$ adds a positive term to $A_{n-1}$, so the sequence increases toward its limit $\dfrac{800}{7} \approx 114.286$. Every $A_n$ is less than this limit, which is less than $115$, so the patient is never unsafe.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1002", name: "Topic 10.2 Quiz: Geometric Series", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
