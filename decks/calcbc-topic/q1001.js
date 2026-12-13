// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1001-s1": { name: "Partial sums of a telescoping series", label: "Free response", intro: String.raw`The series $\displaystyle \sum_{n=1}^{\infty} a_n$ has terms $a_n = \dfrac{1}{(3n-2)(3n+1)}$.`, sources: [] },
};

const items = [
  { id: "bq1001-001", type: "mcq", skill: "u10", topic: "10.1", calc: false, difficulty: "moderate",
    question: String.raw`What is the sum of the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{2}{n(n+5)}$?`,
    choices: [String.raw`$\frac{137}{150}$`, String.raw`$\frac{2}{5}$`, String.raw`$\frac{137}{30}$`, String.raw`$\frac{49}{50}$`],
    why: [
      String.raw`Partial fractions give $\dfrac{2}{n(n+5)} = \dfrac{2}{5}\left(\dfrac{1}{n} - \dfrac{1}{n+5}\right)$. In $S_N$ all but the first $5$ terms of $\dfrac{1}{n}$ and the last $5$ terms of $\dfrac{1}{n+5}$ cancel, and the last $5$ terms tend to $0$. The sum is $\dfrac{2}{5}\left(1 + \dfrac{1}{2} + \dfrac{1}{3} + \dfrac{1}{4} + \dfrac{1}{5}\right) = \dfrac{137}{150}$.`,
      String.raw`This keeps only the first term, $\dfrac{2}{5}\cdot 1$. The first $5$ terms of $\dfrac{1}{n}$ all survive the cancellation.`,
      String.raw`This leaves out the factor $\dfrac{1}{5}$ from the partial fraction decomposition.`,
      String.raw`This keeps $6$ terms of $\dfrac{1}{n}$. Only the first $5$ terms are left uncanceled.`,
    ], answer: 0 },
  { id: "bq1001-002", type: "mcq", skill: "u10", topic: "10.1", calc: false, difficulty: "easy",
    question: String.raw`The $n$th partial sum of a series $\sum_{n=1}^{\infty} a_n$ is $S_n = \dfrac{6 n + 4}{4 n + 5}$. What is $\sum_{n=1}^{\infty} a_n$?`,
    choices: [String.raw`$\frac{3}{2}$`, String.raw`$\frac{4}{5}$`, String.raw`$1$`, String.raw`$\frac{6}{5}$`],
    why: [
      String.raw`The sum of a series is $\lim_{n \to \infty} S_n = \dfrac{6}{4} = \dfrac{3}{2}$.`,
      String.raw`This is $S_0$, the value at $n = 0$, not the limit as $n \to \infty$.`,
      String.raw`The limit uses the coefficients of $n$ in the numerator and denominator, not $4$ and $4$.`,
      String.raw`The limit divides the leading coefficients, $6$ and $4$, not $6$ and $5$.`,
    ], answer: 0 },
  { id: "bq1001-003", type: "mcq", skill: "u10", topic: "10.1", calc: false, difficulty: "moderate",
    question: String.raw`The $n$th partial sum of a series $\sum_{n=1}^{\infty} a_n$ is $S_n = \dfrac{6n}{n + 2}$. What is $a_{6}$?`,
    choices: [String.raw`$\frac{3}{14}$`, String.raw`$- \frac{3}{14}$`, String.raw`$\frac{1}{6}$`, String.raw`$\frac{3}{4}$`],
    why: [
      String.raw`$a_{6} = S_{6} - S_{5} = \dfrac{9}{2} - \dfrac{30}{7} = \dfrac{3}{14}$.`,
      String.raw`This subtracts in the wrong order and has the wrong sign.`,
      String.raw`This is $a_{7}$, one term too late.`,
      String.raw`This divides $S_{6}$ by $6$, an average of the terms, not the sixth term.`,
    ], answer: 0 },
  { id: "bq1001-004", type: "mcq", skill: "u10", topic: "10.1", calc: false, difficulty: "easy",
    question: String.raw`What is the sum of the first $4$ terms of the series $\displaystyle\sum_{n=0}^{\infty} \dfrac{n+1}{n+2}$?`,
    choices: [String.raw`$\frac{163}{60}$`, String.raw`$\frac{61}{20}$`, String.raw`$\frac{23}{12}$`, String.raw`$\frac{4}{5}$`],
    why: [
      String.raw`The first $4$ terms are the terms for $n = 0$ through $n = 3$, so the sum is $\dfrac{1}{2} + \dfrac{2}{3} + \dfrac{3}{4} + \dfrac{4}{5} = \dfrac{163}{60}$.`,
      String.raw`This adds the terms for $n = 1$ through $n = 4$, ignoring that the series starts at $n = 0$.`,
      String.raw`This adds only $3$ terms, stopping at $n = 2$.`,
      String.raw`This is only the last of the $4$ terms, the term for $n = 3$, not their sum.`,
    ], answer: 0 },
  { id: "bq1001-005", type: "mcq", skill: "u10", topic: "10.1", calc: true, difficulty: "easy",
    question: String.raw`Let $S_N$ be the sum of the first $N$ terms of $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{2}+\ln n}$. What is $S_{7}$? Give the value to three decimal places.`,
    choices: [String.raw`$1.453$`, String.raw`$0.020$`, String.raw`$1.468$`, String.raw`$1.434$`],
    why: [
      String.raw`Add the terms for $n = 1$ through $n = 7$ on a calculator: $S_{7} \approx 1.453$.`,
      String.raw`This is the single term $a_{7}$, not the sum of the first $7$ terms.`,
      String.raw`This is $S_{8}$, one term too many.`,
      String.raw`This is $S_{6}$, one term short.`,
    ], answer: 0 },
  { id: "bq1001-006", type: "mcq", skill: "u10", topic: "10.1", calc: false, difficulty: "easy",
    question: String.raw`The $n$th partial sum of a series is $S_n = 4 - \dfrac{3}{n+1}$. Which statement describes the series $\sum_{n=1}^{\infty} a_n$?`,
    choices: [String.raw`The series converges to $4$.`, String.raw`The series converges to $1$.`, String.raw`The series diverges.`, String.raw`The series converges to $\frac{5}{2}$.`],
    why: [
      String.raw`The series converges to $\lim_{n \to \infty} S_n = 4$, because the last term of $S_n$ tends to $0$.`,
      String.raw`This is $S_0$, the value at $n = 0$, not the limit as $n \to \infty$.`,
      String.raw`The partial sums depend on $n$, but they approach $4$. A series diverges only when its partial sums have no finite limit.`,
      String.raw`This is $S_1$, the first partial sum. The sum is the limit of $S_n$ as $n \to \infty$.`,
    ], answer: 0 },
  { id: "bq1001-f1a", type: "frq", skill: "u10", topic: "10.1", calc: false, set: "bq1001-s1", part: "(a)",
    prompt: String.raw`Find $S_3$, the sum of the first three terms of the series.`,
    rows: [{ name: "Answer", earns: String.raw`$\dfrac{1}{4} + \dfrac{1}{28} + \dfrac{1}{70} = \dfrac{3}{10}$` }],
    solution: String.raw`$S_3 = \dfrac{1}{1\cdot 4} + \dfrac{1}{4\cdot 7} + \dfrac{1}{7\cdot 10} = \dfrac{35 + 5 + 2}{140} = \dfrac{42}{140} = \dfrac{3}{10}$.` },
  { id: "bq1001-f1b", type: "frq", skill: "u10", topic: "10.1", calc: false, set: "bq1001-s1", part: "(b)",
    prompt: String.raw`Write $a_n$ as a difference of two fractions, and use it to show that $S_n = \dfrac{n}{3n+1}$.`,
    rows: [{ name: "Partial fractions", earns: String.raw`$a_n = \dfrac{1}{3}\left(\dfrac{1}{3n-2} - \dfrac{1}{3n+1}\right)$` }, { name: "Telescoping", earns: String.raw`$S_n = \dfrac{1}{3}\left(1 - \dfrac{1}{3n+1}\right) = \dfrac{n}{3n+1}$` }],
    solution: String.raw`Partial fractions give $\dfrac{1}{(3n-2)(3n+1)} = \dfrac{1}{3}\left(\dfrac{1}{3n-2} - \dfrac{1}{3n+1}\right)$. In $S_n$ each term $-\dfrac{1}{3k+1}$ cancels the next term $\dfrac{1}{3(k+1)-2}$, so $S_n = \dfrac{1}{3}\left(1 - \dfrac{1}{3n+1}\right) = \dfrac{1}{3}\cdot\dfrac{3n}{3n+1} = \dfrac{n}{3n+1}$.` },
  { id: "bq1001-f1c", type: "frq", skill: "u10", topic: "10.1", calc: false, set: "bq1001-s1", part: "(c)",
    prompt: String.raw`Determine whether the series converges. If it does, find its sum.`,
    rows: [{ name: "Answer with justification", earns: String.raw`$\displaystyle \lim_{n\to\infty} S_n = \lim_{n\to\infty} \dfrac{n}{3n+1} = \dfrac{1}{3}$, so the series converges to $\dfrac{1}{3}$` }],
    solution: String.raw`A series converges when its sequence of partial sums has a limit. $\displaystyle \lim_{n\to\infty} \dfrac{n}{3n+1} = \dfrac{1}{3}$, so the series converges and its sum is $\dfrac{1}{3}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1001", name: "Topic 10.1 Quiz: Convergent and Divergent Series", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
