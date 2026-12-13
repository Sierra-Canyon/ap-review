// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1010-s1": { name: "Error bound for an alternating series", label: "Free response", intro: String.raw`The series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{n^{4}}$ converges to a sum $S$. Let $S_N$ be the sum of the first $N$ terms of the series.`, sources: [{ title: "", blocks: [] }] },
};

const items = [
  { id: "bq1010-001", type: "mcq", skill: "u10", topic: "10.10", calc: false, difficulty: "moderate",
    question: String.raw`Let $S_{6}$ be the sum of the first $6$ terms of the convergent series $\displaystyle\sum_{n=0}^{\infty} (-1)^{n}\,\dfrac{1}{n^{2}+1}$, and let $S$ be the sum of the series. Which value is the error bound for $\left|S - S_{6}\right|$ given by the alternating series error bound?`,
    choices: [String.raw`$\frac{1}{37}$`, String.raw`$\frac{1}{26}$`, String.raw`$\frac{87}{1850}$`, String.raw`$\frac{1}{50}$`],
    why: [
      String.raw`The error is at most the absolute value of the first omitted term. The first $6$ terms use $n = 0$ through $n = 5$, so the first omitted term is the one for $n = 6$, with absolute value $\dfrac{1}{37}$.`,
      String.raw`This is the absolute value of the last term used, the term for $n = 5$. The bound uses the first term omitted.`,
      String.raw`This adds two omitted terms. The bound is the first omitted term alone.`,
      String.raw`This skips a term. The first omitted term is the one for $n = 6$.`,
    ], answer: 0 },
  { id: "bq1010-002", type: "mcq", skill: "u10", topic: "10.10", calc: false, difficulty: "moderate",
    question: String.raw`The series $\displaystyle\sum_{n=0}^{\infty} (-1)^{n}\,\dfrac{1}{2^{n}}$ converges. Using the alternating series error bound, what is the least number of terms $N$ that must be added so that $\left|S - S_N\right| < 0.005$?`,
    choices: [String.raw`$8$`, String.raw`$9$`, String.raw`$10$`, String.raw`$200$`],
    why: [
      String.raw`The error after $N$ terms is at most the absolute value of the first omitted term, the term for $n = N$. For $N = 7$ that value is $\dfrac{1}{128}$, which is not less than $0.005$. For $N = 8$ it is $\dfrac{1}{256}$, which is less than $0.005$. So $N = 8$.`,
      String.raw`Adding $8$ terms is already enough, so $9$ is more terms than needed.`,
      String.raw`This is more terms than needed.`,
      String.raw`This takes the number of terms to be $\dfrac{1}{\varepsilon}$, which is the answer for $\dfrac{1}{n}$. The bound here depends on the formula for the terms.`,
    ], answer: 0 },
  { id: "bq1010-003", type: "mcq", skill: "u10", topic: "10.10", calc: false, difficulty: "difficult",
    question: String.raw`Let $S_{4}$ be the sum of the first $4$ terms of the convergent series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1}\,\dfrac{1}{2^{n}}$, and let $S$ be its sum. Which statement is true?`,
    choices: [String.raw`$S_{4}$ is less than $S$, and the error is less than $\frac{1}{32}$.`, String.raw`$S_{4}$ is greater than $S$, and the error is less than $\frac{1}{32}$.`, String.raw`$S_{4}$ is less than $S$, and the error is between $\frac{1}{32}$ and $\frac{1}{16}$.`, String.raw`$S_{4}$ is greater than $S$, and the error is between $\frac{1}{32}$ and $\frac{1}{16}$.`],
    why: [
      String.raw`The first omitted term, for $n = 5$, is positive, so the remaining terms add a total that is positive. That makes $S_{4}$ less than $S$. The error is less than the size of that first omitted term, $\dfrac{1}{32}$.`,
      String.raw`The first omitted term is positive, so the remaining terms add a positive total and $S_{4}$ is less than $S$.`,
      String.raw`The error is less than the first omitted term, $\dfrac{1}{32}$, so it is not between $\dfrac{1}{32}$ and $\dfrac{1}{16}$. The last term used, $\dfrac{1}{16}$, plays no part in the bound.`,
      String.raw`This has the direction reversed, and the error is less than $\dfrac{1}{32}$, not between $\dfrac{1}{32}$ and $\dfrac{1}{16}$.`,
    ], answer: 0 },
  { id: "bq1010-004", type: "mcq", skill: "u10", topic: "10.10", calc: false, difficulty: "difficult",
    question: String.raw`The series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1}\,\dfrac{n}{n^{3}+1}$ converges to a sum $S$. The sum of its first $3$ terms is $S_{3} = \dfrac{97}{252}$. Let $E$ be the alternating series error bound for $\left|S - S_{3}\right|$. Which interval is $\left[S_{3} - E,\ S_{3} + E\right]$?`,
    choices: [String.raw`$\left[\frac{5297}{16380}, \frac{7313}{16380}\right]$`, String.raw`$\left[\frac{29}{84}, \frac{107}{252}\right]$`, String.raw`$\left[\frac{5}{18}, \frac{31}{63}\right]$`, String.raw`$\left[\frac{4289}{16380}, \frac{8321}{16380}\right]$`],
    why: [
      String.raw`$\left|S - S_{3}\right| \le \dfrac{4}{65}$, the first omitted term, so $S$ lies in $\left[\dfrac{97}{252} - \dfrac{4}{65}, \dfrac{97}{252} + \dfrac{4}{65}\right] = \left[\dfrac{5297}{16380}, \dfrac{7313}{16380}\right]$.`,
      String.raw`This uses the term after the first omitted term, $\dfrac{5}{126}$.`,
      String.raw`This uses the last term used, $\dfrac{3}{28}$, as the error bound. The bound is the first omitted term.`,
      String.raw`This doubles the error bound.`,
    ], answer: 0 },
  { id: "bq1010-005", type: "mcq", skill: "u10", topic: "10.10", calc: true, difficulty: "moderate",
    question: String.raw`The series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1}\,\dfrac{1}{n\ln(n+1)}$ converges. What is $S_{6}$, the sum of its first $6$ terms? Give the value to three decimal places.`,
    choices: [String.raw`$1.099$`, String.raw`$1.184$`, String.raw`$2.491$`, String.raw`$1.167$`],
    why: [
      String.raw`Add the first $6$ terms, with alternating signs, on a calculator: $S_{6} \approx 1.099$.`,
      String.raw`This is $S_{5}$, one term short.`,
      String.raw`This adds the absolute values of the terms and ignores the alternating signs.`,
      String.raw`This is $S_{7}$, one term too many.`,
    ], answer: 0 },
  { id: "bq1010-006", type: "mcq", skill: "u10", topic: "10.10", calc: true, difficulty: "difficult",
    question: String.raw`The series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1}\,\dfrac{1}{n\sqrt{n+2}}$ converges. By the alternating series error bound, what is the least number of terms $N$ whose sum $S_N$ guarantees $\left|S - S_N\right| < 0.05$?`,
    choices: [String.raw`$6$`, String.raw`$8$`, String.raw`$5$`, String.raw`$7$`],
    why: [
      String.raw`The error is at most the first omitted term, for $n = N + 1$. On a calculator, for $N = 5$ that term is about $0.05893$, which is not less than $0.05$. For $N = 6$ it is about $0.04762$, which is less than $0.05$.`,
      String.raw`$6$ terms already guarantee an error less than $0.05$.`,
      String.raw`With $5$ terms the first omitted term is about $0.05893$, which is not less than $0.05$.`,
      String.raw`$6$ terms already guarantee an error less than $0.05$.`,
    ], answer: 0 },
  { id: "bq1010-f1a", type: "frq", skill: "u10", topic: "10.10", calc: true, set: "bq1010-s1", part: "(a)",
    prompt: String.raw`Find $S_{4}$. Use the alternating series error bound to find an upper bound for $\left|S - S_{4}\right|$.`,
    rows: [{ name: "$S_4$", earns: String.raw`$S_4 = 1 - \dfrac{1}{16} + \dfrac{1}{81} - \dfrac{1}{256} \approx 0.946$` }, { name: "Error bound", earns: String.raw`$\left|S - S_4\right| \le a_5 = \dfrac{1}{625} = 0.0016$` }],
    solution: String.raw`$S_4 = 1 - \dfrac{1}{16} + \dfrac{1}{81} - \dfrac{1}{256} \approx 0.946$. The terms $\dfrac{1}{n^{4}}$ are positive, decrease, and approach $0$, so the alternating series error bound applies. $\left|S - S_4\right| \le a_5 = \dfrac{1}{5^{4}} = \dfrac{1}{625} = 0.0016$.` },
  { id: "bq1010-f1b", type: "frq", skill: "u10", topic: "10.10", calc: true, set: "bq1010-s1", part: "(b)",
    prompt: String.raw`Find the least value of $N$ for which the alternating series error bound guarantees that $\left|S - S_N\right| < 0.0002$.`,
    rows: [{ name: "Inequality", earns: String.raw`$\left|S - S_N\right| \le a_{N+1} = \dfrac{1}{(N+1)^{4}} < 0.0002$, so $(N+1)^{4} > 5000$` }, { name: "Answer", earns: String.raw`$N = 8$, because $8^{4} = 4096 < 5000$ and $9^{4} = 6561 > 5000$` }],
    solution: String.raw`By the alternating series error bound, $\left|S - S_N\right| \le \dfrac{1}{(N+1)^{4}}$. Requiring $\dfrac{1}{(N+1)^{4}} < 0.0002$ gives $(N+1)^{4} > 5000$. Since $8^{4} = 4096$ and $9^{4} = 6561$, the least value is $N + 1 = 9$, so $N = 8$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1010", name: "Topic 10.10 Quiz: Alternating Series Error Bound", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
