// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1012-s1": { name: "A Lagrange error bound for a logarithm", label: "Free response", intro: String.raw`Let $f(x) = \ln(1 + 2x)$, and let $P_3$ be the Maclaurin polynomial of degree $3$ for $f$.`, sources: [{ title: "", blocks: [] }] },
};

const items = [
  { id: "bq1012-001", type: "mcq", skill: "u10", topic: "10.12", calc: false, difficulty: "moderate",
    question: String.raw`Let $P_{4}$ be the Taylor polynomial of degree $4$ for a function $f$ about $x = -1$. Suppose $\left|f^{(5)}(t)\right| \le 5$ for all $t$ in the interval $[-1, - \dfrac{3}{4}]$. Which is the Lagrange error bound for $\left|f(- \dfrac{3}{4}) - P_{4}(- \dfrac{3}{4})\right|$?`,
    choices: [String.raw`$\frac{1}{24576}$`, String.raw`$\frac{5}{6144}$`, String.raw`$\frac{1}{96}$`, String.raw`$\frac{5}{24576}$`],
    why: [
      String.raw`The Lagrange error bound is $\dfrac{M}{5!}|x - a|^{5} = \dfrac{5}{120}\left(\dfrac{1}{4}\right)^{5} = \dfrac{1}{24576}$.`,
      String.raw`This uses the power $4$ and $4!$, which belong to the error of $P_{3}$. For $P_{4}$ the bound uses $5$ and $5!$.`,
      String.raw`This uses $|x - a|$ to the first power instead of the power $5$.`,
      String.raw`This divides by $4!$ instead of $5!$.`,
    ], answer: 0 },
  { id: "bq1012-002", type: "mcq", skill: "u10", topic: "10.12", calc: false, difficulty: "easy",
    question: String.raw`The Taylor polynomial of degree $4$ for $f$ about $x = 1$ is used to approximate $f(2)$. To find a Lagrange error bound, a bound is needed for the absolute value of which derivative of $f$ on the interval from $1$ to $2$?`,
    choices: [String.raw`$f^{(5)}$`, String.raw`$f'''$`, String.raw`$f^{(6)}$`, String.raw`$f^{(8)}$`],
    why: [
      String.raw`The Lagrange error bound for $P_{4}$ uses the maximum of $\left|f^{(5)}(t)\right|$, the derivative of order $n + 1 = 5$.`,
      String.raw`This is two orders too low. The bound uses the derivative of order $5$.`,
      String.raw`This is one order too high. The bound for $P_{4}$ uses the derivative of order $5$.`,
      String.raw`The order is $n + 1 = 5$, not $2n$.`,
    ], answer: 0 },
  { id: "bq1012-003", type: "mcq", skill: "u10", topic: "10.12", calc: false, difficulty: "moderate",
    question: String.raw`The Maclaurin polynomial $P_{3}$ of degree $3$ for $f(x) = \sin x$ is used to approximate $f(1)$. Using $\left|f^{(4)}(t)\right| \le 1$ for all $t$, which is the Lagrange error bound for $\left|f(1) - P_{3}(1)\right|$?`,
    choices: [String.raw`$\frac{1}{24}$`, String.raw`$\frac{1}{6}$`, String.raw`$1$`, String.raw`$\frac{1}{120}$`],
    why: [
      String.raw`Every derivative of $\sin x$ satisfies $|f^{(4)}(t)| \le 1$, so the bound is $\dfrac{1}{4!}\left(1\right)^{4} = \dfrac{1}{24}$.`,
      String.raw`This uses the power $3$ and $3!$, one order too low.`,
      String.raw`This leaves out the factorial $4!$.`,
      String.raw`This uses the power $5$ and $5!$, one order too high.`,
    ], answer: 0 },
  { id: "bq1012-004", type: "mcq", skill: "u10", topic: "10.12", calc: false, difficulty: "difficult",
    question: String.raw`The Taylor polynomial of degree $3$ for $f$ about $x = 0$ is $P_{3}(x) = -2 + 3x - 2x^{2} + \dfrac{1}{2}x^{3}$. Suppose $\left|f^{(4)}(t)\right| \le 18$ for all $t$ in $[0, \dfrac{1}{4}]$. Let $E$ be the Lagrange error bound for $\left|f(\dfrac{1}{4}) - P_{3}(\dfrac{1}{4})\right|$. Which interval is $\left[P_{3}(\dfrac{1}{4}) - E,\ P_{3}(\dfrac{1}{4}) + E\right]$?`,
    choices: [String.raw`$\left[- \frac{1403}{1024}, - \frac{1397}{1024}\right]$`, String.raw`$\left[- \frac{353}{256}, - \frac{347}{256}\right]$`, String.raw`$\left[- \frac{23}{16}, - \frac{83}{64}\right]$`, String.raw`$\left[- \frac{703}{512}, - \frac{697}{512}\right]$`],
    why: [
      String.raw`$P_{3}(\dfrac{1}{4}) = - \dfrac{175}{128}$ and the error bound is $\dfrac{18}{4!}\left(\dfrac{1}{4}\right)^{4} = \dfrac{3}{1024}$. So $f(\dfrac{1}{4})$ lies in $\left[- \dfrac{175}{128} - \dfrac{3}{1024}, - \dfrac{175}{128} + \dfrac{3}{1024}\right] = \left[- \dfrac{1403}{1024}, - \dfrac{1397}{1024}\right]$.`,
      String.raw`This divides by $3!$ instead of $4!$ in the error bound.`,
      String.raw`This leaves out the factorial $4!$ in the error bound.`,
      String.raw`This doubles the error bound.`,
    ], answer: 0 },
  { id: "bq1012-005", type: "mcq", skill: "u10", topic: "10.12", calc: false, difficulty: "difficult",
    question: String.raw`The Maclaurin polynomial $P_n$ of degree $n$ for $f(x) = e^{x}$ is used to approximate $e = f(1)$. Using the Lagrange error bound with $e^{t} < 3$ on $[0, 1]$, what is the least $n$ that guarantees $\left|e - P_n(1)\right| < 0.1$?`,
    choices: [String.raw`$4$`, String.raw`$2$`, String.raw`$3$`, String.raw`$6$`],
    why: [
      String.raw`The bound is $\dfrac{3}{(n+1)!}$. For $n = 3$ it is $\dfrac{3}{24} = \dfrac{1}{8}$, which is not less than $0.1$. For $n = 4$ it is $\dfrac{3}{120} = \dfrac{1}{40}$, which is less than $0.1$. So $n = 4$.`,
      String.raw`For $n = 2$ the bound is far larger than $0.1$.`,
      String.raw`For $n = 3$ the bound is $\dfrac{1}{8}$, which is not less than $0.1$.`,
      String.raw`$n = 4$ already works, so $6$ is larger than needed.`,
    ], answer: 0 },
  { id: "bq1012-006", type: "mcq", skill: "u10", topic: "10.12", calc: true, difficulty: "difficult",
    question: String.raw`The Maclaurin polynomial $P_n$ of degree $n$ for $f(x) = \cos x$ is used to approximate $f(0.5)$. Using the Lagrange error bound for $P_n$ with $\left|f^{(n+1)}(t)\right| \le 1$, what is the least $n$ for which this bound is less than $0.00001$?`,
    choices: [String.raw`$6$`, String.raw`$7$`, String.raw`$5$`, String.raw`$4$`],
    why: [
      String.raw`The bound is $\dfrac{(0.5)^{n+1}}{(n+1)!}$. For $n = 5$ it is about $0.000022$, which is not less than $0.00001$. For $n = 6$ it is about $0.000002$, which is less than $0.00001$.`,
      String.raw`$n = 6$ already works, so $7$ is larger than needed.`,
      String.raw`For $n = 5$ the bound is about $0.000022$, which is not less than $0.00001$.`,
      String.raw`For $n = 4$ the bound is much larger than $0.00001$.`,
    ], answer: 0 },
  { id: "bq1012-f1a", type: "frq", skill: "u10", topic: "10.12", calc: true, set: "bq1012-s1", part: "(a)",
    prompt: String.raw`Find $P_3(x)$. Use $P_3(0.1)$ to approximate $\ln(1.2)$.`,
    rows: [{ name: "Polynomial", earns: String.raw`$P_3(x) = 2x - 2x^{2} + \dfrac{8x^{3}}{3}$` }, { name: "Approximation", earns: String.raw`$P_3(0.1) = 0.183$` }],
    solution: String.raw`$f'(x) = \dfrac{2}{1+2x}$, $f''(x) = -\dfrac{4}{(1+2x)^{2}}$, $f'''(x) = \dfrac{16}{(1+2x)^{3}}$. So $f(0) = 0$, $f'(0) = 2$, $f''(0) = -4$, $f'''(0) = 16$, and $P_3(x) = 2x - \dfrac{4}{2}x^{2} + \dfrac{16}{6}x^{3} = 2x - 2x^{2} + \dfrac{8x^{3}}{3}$. Then $P_3(0.1) = 0.2 - 0.02 + 0.00267 = 0.183$.` },
  { id: "bq1012-f1b", type: "frq", skill: "u10", topic: "10.12", calc: true, set: "bq1012-s1", part: "(b)",
    prompt: String.raw`Use the Lagrange error bound to find an upper bound for $\left|\ln(1.2) - P_3(0.1)\right|$.`,
    rows: [{ name: "Fourth derivative bound", earns: String.raw`$\left|f^{(4)}(t)\right| = \dfrac{96}{(1+2t)^{4}} \le 96$ for $t$ in $[0, 0.1]$` }, { name: "Error bound", earns: String.raw`$\left|\ln(1.2) - P_3(0.1)\right| \le \dfrac{96}{4!}(0.1)^{4} = 0.0004$` }],
    solution: String.raw`$f^{(4)}(t) = -\dfrac{96}{(1+2t)^{4}}$. For $t$ in $[0, 0.1]$, $(1+2t)^{4} \ge 1$, so $\left|f^{(4)}(t)\right| \le 96$. By the Lagrange error bound, $\left|\ln(1.2) - P_3(0.1)\right| \le \dfrac{96}{4!}(0.1)^{4} = 4(0.0001) = 0.0004$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1012", name: "Topic 10.12 Quiz: Lagrange Error Bound", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
