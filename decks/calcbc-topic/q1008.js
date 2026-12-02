// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1008-s1": { name: "The ratio test with a product in the denominator", label: "Free response", intro: String.raw`Let $a_n = \dfrac{n!}{3 \cdot 5 \cdot 7 \cdots (2n+1)}$ for $n \ge 1$, so $a_1 = \dfrac{1}{3}$ and $a_2 = \dfrac{2}{15}$.`, sources: [] },
};

const items = [
  { id: "bq1008-001", type: "mcq", skill: "u10", topic: "10.8", calc: false, difficulty: "moderate",
    question: String.raw`For the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(n!)^{2}}{(2n)!}$, let $\rho = \displaystyle\lim_{n \to \infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. What is $\rho$?`,
    choices: [String.raw`$\frac{1}{4}$`, String.raw`$4$`, String.raw`$1$`, String.raw`$2$`],
    why: [
      String.raw`Simplifying $\dfrac{a_{n+1}}{a_n}$ and taking the limit gives $\rho = \dfrac{1}{4}$.`,
      String.raw`This is the reciprocal. The ratio test uses $\dfrac{a_{n+1}}{a_n}$.`,
      String.raw`This treats the factorial factors as canceling completely. They leave $\dfrac{(n+1)^{2}}{(2n+2)(2n+1)} \to \dfrac{1}{4}$.`,
      String.raw`This counts only one factor of $2$ and inverts the ratio.`,
    ], answer: 0 },
  { id: "bq1008-002", type: "mcq", skill: "u10", topic: "10.8", calc: false, difficulty: "easy",
    question: String.raw`What does the ratio test show about the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{4^{n}\,n!}{n^{n}}$?`,
    choices: [String.raw`The series diverges.`, String.raw`The series converges.`, String.raw`The ratio test is inconclusive.`, String.raw`The series converges, because the terms approach $0$.`],
    why: [
      String.raw`$\rho = \dfrac{4}{e} > 1$, so the series diverges by the ratio test.`,
      String.raw`The series converges only when $\rho < 1$. Here $\rho = \dfrac{4}{e}$.`,
      String.raw`The test is inconclusive only when $\rho = 1$. Here $\rho = \dfrac{4}{e}$.`,
      String.raw`Terms that approach $0$ do not guarantee convergence, and here the ratio test shows the terms do not decrease fast enough.`,
    ], answer: 0 },
  { id: "bq1008-003", type: "mcq", skill: "u10", topic: "10.8", calc: false, difficulty: "moderate",
    question: String.raw`For which of the following series does the ratio test show that the series converges?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \dfrac{7^{n}}{n!}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{n^{2}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{n!}{2^{n}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{n^{2}\,5^{n}}{4^{n}}$`],
    why: [
      String.raw`For this series $\rho = 0$, so the ratio test shows the series converges.`,
      String.raw`For this series $\rho = 1$, so the ratio test is inconclusive.`,
      String.raw`For this series $\rho = \infty$, so the ratio test shows the series diverges, the opposite of what is asked.`,
      String.raw`For this series $\rho = \dfrac{5}{4}$, so the ratio test shows the series diverges, the opposite of what is asked.`,
    ], answer: 0 },
  { id: "bq1008-004", type: "mcq", skill: "u10", topic: "10.8", calc: false, difficulty: "moderate",
    question: String.raw`For $a_n = \dfrac{(n+1)^{2}}{5^{n}}$, which expression equals $\dfrac{a_{n+1}}{a_n}$ after simplifying?`,
    choices: [String.raw`$\dfrac{(n+2)^{2}}{5(n+1)^{2}}$`, String.raw`$\dfrac{(n+2)^{2}}{(n+1)^{2}}$`, String.raw`$\dfrac{(n+2)^{2}}{5^{n+1}(n+1)^{2}}$`, String.raw`$\dfrac{(n+1)^{2}}{5n^{2}}$`],
    why: [
      String.raw`$\dfrac{a_{n+1}}{a_n} = \dfrac{(n+2)^{2}}{5^{n+1}}\cdot\dfrac{5^{n}}{(n+1)^{2}} = \dfrac{(n+2)^{2}}{5(n+1)^{2}}$.`,
      String.raw`This leaves out the factor $\dfrac{1}{5}$ from $5^{n+1}$ in the denominator.`,
      String.raw`This leaves $5^{n}$ uncanceled. The powers of $5$ reduce to one factor of $5$.`,
      String.raw`This uses $n$ in place of $n+1$ where the next term is needed, as if the ratio were $\dfrac{a_n}{a_{n-1}}$.`,
    ], answer: 0 },
  { id: "bq1008-005", type: "mcq", skill: "u10", topic: "10.8", calc: false, difficulty: "moderate",
    question: String.raw`For $k > 0$, for which values of $k$ does the ratio test show that $\displaystyle\sum_{n=1}^{\infty} \dfrac{n\,k^{n}}{4^{n}}$ converges?`,
    choices: [String.raw`$0 < k < 4$`, String.raw`$0 < k \le 4$`, String.raw`$k > 4$`, String.raw`$0 < k < 16$`],
    why: [
      String.raw`$\rho = \displaystyle\lim_{n \to \infty} \dfrac{(n+1)^{1}k^{n+1}}{4^{n+1}}\cdot\dfrac{4^{n}}{n^{1}k^{n}} = \dfrac{k}{4}$. The series converges when $\dfrac{k}{4} < 1$, that is, $0 < k < 4$.`,
      String.raw`At $k = 4$, $\rho = 1$ and the ratio test is inconclusive. It does not show convergence.`,
      String.raw`For $k > 4$, $\rho > 1$, so the series diverges.`,
      String.raw`This squares the base, solving $\dfrac{k}{16} < 1$ or similar. The condition is $\dfrac{k}{4} < 1$.`,
    ], answer: 0 },
  { id: "bq1008-006", type: "mcq", skill: "u10", topic: "10.8", calc: false, difficulty: "moderate",
    question: String.raw`For the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{5^{n}}{n!}$, let $\rho = \displaystyle\lim_{n \to \infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. What is $\rho$?`,
    choices: [String.raw`$0$`, String.raw`$1$`, String.raw`$5$`, String.raw`$\infty$`],
    why: [
      String.raw`Simplifying $\dfrac{a_{n+1}}{a_n}$ and taking the limit gives $\rho = 0$.`,
      String.raw`This treats $\dfrac{n!}{(n+1)!}$ as $1$. It equals $\dfrac{1}{n+1}$, which tends to $0$.`,
      String.raw`This leaves out the factor $\dfrac{1}{n+1}$ from $\dfrac{n!}{(n+1)!}$.`,
      String.raw`This inverts the ratio. The factor $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1}$ tends to $0$, not $\infty$.`,
    ], answer: 0 },
  { id: "bq1008-f1a", type: "frq", skill: "u10", topic: "10.8", calc: false, set: "bq1008-s1", part: "(a)",
    prompt: String.raw`Show that $\dfrac{a_{n+1}}{a_n} = \dfrac{n+1}{2n+3}$.`,
    rows: [{ name: "Ratio", earns: String.raw`$\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)!}{n!}\cdot\dfrac{3\cdot5\cdots(2n+1)}{3\cdot5\cdots(2n+1)(2n+3)} = \dfrac{n+1}{2n+3}$` }],
    solution: String.raw`$a_{n+1} = \dfrac{(n+1)!}{3\cdot5\cdots(2n+1)(2n+3)}$, so $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)!}{n!}\cdot\dfrac{3\cdot5\cdots(2n+1)}{3\cdot5\cdots(2n+1)(2n+3)} = \dfrac{n+1}{2n+3}$.` },
  { id: "bq1008-f1b", type: "frq", skill: "u10", topic: "10.8", calc: false, set: "bq1008-s1", part: "(b)",
    prompt: String.raw`Use the ratio test to determine whether $\displaystyle \sum_{n=1}^{\infty} a_n$ converges.`,
    rows: [{ name: "Answer with justification", earns: String.raw`$\displaystyle \lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{1}{2} < 1$, so the series converges` }],
    solution: String.raw`$\displaystyle \lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right| = \lim_{n\to\infty} \dfrac{n+1}{2n+3} = \dfrac{1}{2}$. Since $\dfrac{1}{2} < 1$, the series converges by the ratio test.` },
  { id: "bq1008-f1c", type: "frq", skill: "u10", topic: "10.8", calc: false, set: "bq1008-s1", part: "(c)",
    prompt: String.raw`For the series $\displaystyle \sum_{n=1}^{\infty} a_n x^n$, find all values of $x$ for which the ratio test shows convergence. What does the ratio test show when $|x| > 2$?`,
    rows: [{ name: "Limit of the ratio", earns: String.raw`$\displaystyle \lim_{n\to\infty} \left|\dfrac{a_{n+1}x^{n+1}}{a_n x^n}\right| = \dfrac{|x|}{2}$` }, { name: "Convergence and divergence", earns: String.raw`Converges for $|x| < 2$ (that is, $-2 < x < 2$); diverges for $|x| > 2$ because the limit exceeds $1$` }],
    solution: String.raw`$\displaystyle \lim_{n\to\infty} \left|\dfrac{a_{n+1}x^{n+1}}{a_n x^n}\right| = \lim_{n\to\infty} \dfrac{n+1}{2n+3}|x| = \dfrac{|x|}{2}$. The ratio test shows convergence when $\dfrac{|x|}{2} < 1$, that is, $-2 < x < 2$. When $|x| > 2$, the limit is greater than $1$, so the series diverges.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1008", name: "Topic 10.8 Quiz: The Ratio Test", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
