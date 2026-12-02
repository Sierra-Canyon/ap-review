// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1014-s1": { name: "A Maclaurin series", label: "Free response", intro: String.raw`Let $f(x) = x^{2}e^{-x}$. The Maclaurin series for $e^{x}$ is $\displaystyle\sum_{n=0}^{\infty} \dfrac{x^{n}}{n!}$.`, sources: [{ title: "", blocks: [] }] },
};

const items = [
  { id: "bq1014-001", type: "mcq", skill: "u10", topic: "10.14", calc: false, difficulty: "moderate",
    question: String.raw`What is the Maclaurin series for $f(x) = \dfrac{3}{1 - 2x}$?`,
    choices: [String.raw`$\sum_{n=0}^{\infty} 3\cdot 2^{n}\,x^{n}$`, String.raw`$\sum_{n=0}^{\infty} 3\cdot (-1)^{n}\,2^{n}\,x^{n}$`, String.raw`$\sum_{n=0}^{\infty} 3\,x^{n}$`, String.raw`$\sum_{n=0}^{\infty} \dfrac{3\cdot 2^{n}\,x^{n}}{n!}$`],
    why: [
      String.raw`Start from $\dfrac{1}{1 - u} = \sum_{n=0}^{\infty} u^{n}$, replace $u$ by $2x$ and multiply by $3$. The general term becomes $3\cdot 2^{n}\,x^{n}$.`,
      String.raw`This alternates the sign. The series for $\dfrac{1}{1 - u}$ has all positive terms.`,
      String.raw`This leaves out the factor $2$ that multiplies $x$ inside the function. Replacing $u$ by $2x$ puts $2$ to the power $n$ in each term.`,
      String.raw`This puts a factorial in the denominator. The geometric series $\dfrac{1}{1 - u} = \sum u^{n}$ has no denominator.`,
    ], answer: 0 },
  { id: "bq1014-002", type: "mcq", skill: "u10", topic: "10.14", calc: false, difficulty: "moderate",
    question: String.raw`What are the first four nonzero terms of the Maclaurin series for $f(x) = 3 \cos(2x)$?`,
    choices: [String.raw`$3 - 6 x^{2} + 2 x^{4} - \frac{4 x^{6}}{15} + \cdots$`, String.raw`$3 - \frac{3 x^{2}}{2} + \frac{x^{4}}{8} - \frac{x^{6}}{240} + \cdots$`, String.raw`$3 + 6 x^{2} + 2 x^{4} + \frac{4 x^{6}}{15} + \cdots$`, String.raw`$3 - 2 x^{2} + \frac{2 x^{4}}{5} - \frac{4 x^{6}}{105} + \cdots$`],
    why: [
      String.raw`Start from $\cos u = \sum_{n=0}^{\infty} \dfrac{(-1)^{n}u^{2n}}{(2n)!}$, replace $u$ by $2x$ and multiply by $3$. The general term becomes $\dfrac{3\cdot (-1)^{n}\,2^{2n}\,x^{2n}}{(2n)!}$. The first four terms are $3 - 6 x^{2} + 2 x^{4} - \dfrac{4 x^{6}}{15} + \cdots$.`,
      String.raw`This leaves out the factor $2$ that multiplies $x$ inside the function. Replacing $u$ by $2x$ puts $2$ to the power $2n$ in each term.`,
      String.raw`This leaves out the alternating sign. The series for $\cos u$ alternates in sign.`,
      String.raw`This uses $(2n+1)!$, the denominator for sine. The series for $\cos u$ has $(2n)!$.`,
    ], answer: 0 },
  { id: "bq1014-003", type: "mcq", skill: "u10", topic: "10.14", calc: false, difficulty: "difficult",
    question: String.raw`What is the coefficient of $x^{7}$ in the Maclaurin series for $f(x) = x \ln(1 + x^{3})$?`,
    choices: [String.raw`$- \frac{1}{2}$`, String.raw`$-1$`, String.raw`$-2520$`, String.raw`$\frac{1}{2}$`],
    why: [
      String.raw`Start from $\ln(1 + u) = \sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}u^{n}}{n}$, replace $u$ by $x^{3}$ and multiply by $x$. The general term becomes $\dfrac{(-1)^{n+1}\,x^{3n+1}}{n}$. The power $x^{7}$ occurs when $3n+1 = 7$, that is, $n = 2$, so the coefficient is $- \dfrac{1}{2}$.`,
      String.raw`This leaves out the denominator $n$.`,
      String.raw`This is $f^{(7)}(0)$. The coefficient of $x^{7}$ is $\dfrac{f^{(7)}(0)}{7!}$.`,
      String.raw`This starts with a negative first term. The series for $\ln(1 + u)$ starts with $+u$.`,
    ], answer: 0 },
  { id: "bq1014-004", type: "mcq", skill: "u10", topic: "10.14", calc: false, difficulty: "moderate",
    question: String.raw`The Maclaurin series for a function $f$ is $\sum_{n=0}^{\infty} \dfrac{2^{n}\,x^{2n+2}}{n!}$. What is $f^{(8)}(0)$?`,
    choices: [String.raw`$53760$`, String.raw`$8$`, String.raw`$\frac{4}{3}$`, String.raw`$\frac{1}{30240}$`],
    why: [
      String.raw`The coefficient of $x^{8}$ comes from $n = 3$ and equals $\dfrac{4}{3}$. Since this coefficient is $\dfrac{f^{(8)}(0)}{8!}$, $f^{(8)}(0) = 8!\left(\dfrac{4}{3}\right) = 53760$.`,
      String.raw`This multiplies by $3!$, using the index $n = 3$. The power of $x$ is $8$, so the factor is $8!$.`,
      String.raw`This is the coefficient of $x^{8}$. The derivative is $8!$ times the coefficient.`,
      String.raw`This divides by $8!$ instead of multiplying.`,
    ], answer: 0 },
  { id: "bq1014-005", type: "mcq", skill: "u10", topic: "10.14", calc: false, difficulty: "difficult",
    question: String.raw`What is the Taylor series for $f(x) = \cos x$ about $x = \dfrac{\pi}{2}$?`,
    choices: [String.raw`$\sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}\left(x - \frac{\pi}{2}\right)^{2n+1}}{(2n+1)!}$`, String.raw`$\sum_{n=0}^{\infty} \dfrac{(-1)^{n}\left(x - \frac{\pi}{2}\right)^{2n}}{(2n)!}$`, String.raw`$\sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}x^{2n+1}}{(2n+1)!}$`, String.raw`$\sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}\left(x - \frac{\pi}{2}\right)^{2n+1}}{(2n)!}$`],
    why: [
      String.raw`$\cos\left(\dfrac{\pi}{2} + t\right) = -\sin t$, so with $t = x - \dfrac{\pi}{2}$ the series is $-\sum \dfrac{(-1)^{n}t^{2n+1}}{(2n+1)!} = \sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}\left(x - \dfrac{\pi}{2}\right)^{2n+1}}{(2n+1)!}$.`,
      String.raw`This is the series for $\cos\left(x - \dfrac{\pi}{2}\right)$ in the form for cosine about $0$. Here $\cos x$ at $\dfrac{\pi}{2}$ equals $0$, so only odd powers appear.`,
      String.raw`This is the series for $-\sin x$ about $x = 0$, not about $x = \dfrac{\pi}{2}$.`,
      String.raw`This uses $(2n)!$. The odd powers $2n+1$ go with $(2n+1)!$.`,
    ], answer: 0 },
  { id: "bq1014-006", type: "mcq", skill: "u10", topic: "10.14", calc: false, difficulty: "moderate",
    question: String.raw`A function $f$ satisfies $f^{(n)}(0) = (-2)^{n}$ for every integer $n \ge 0$. What is the Maclaurin series for $f$?`,
    choices: [String.raw`$\sum_{n=0}^{\infty} \dfrac{(-1)^{n}2^{n}x^{n}}{n!}$`, String.raw`$\sum_{n=0}^{\infty} (-1)^{n}2^{n}x^{n}$`, String.raw`$\sum_{n=0}^{\infty} \dfrac{2^{n}x^{n}}{n!}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{n}2^{n}x^{n}}{n}$`],
    why: [
      String.raw`The coefficient of $x^{n}$ is $\dfrac{f^{(n)}(0)}{n!}$, which simplifies to give $\sum_{n=0}^{\infty} \dfrac{(-1)^{n}2^{n}x^{n}}{n!}$.`,
      String.raw`This leaves out the factorial. The coefficient is $\dfrac{f^{(n)}(0)}{n!}$.`,
      String.raw`This loses the sign. $(-2)^{n}$ alternates in sign.`,
      String.raw`This divides by $n$ instead of $n!$.`,
    ], answer: 0 },
  { id: "bq1014-f1a", type: "frq", skill: "u10", topic: "10.14", calc: false, set: "bq1014-s1", part: "(a)",
    prompt: String.raw`Write the first four nonzero terms and the general term of the Maclaurin series for $f$.`,
    rows: [{ name: "First four terms", earns: String.raw`$x^{2} - x^{3} + \dfrac{x^{4}}{2} - \dfrac{x^{5}}{6}$` }, { name: "General term", earns: String.raw`$\dfrac{(-1)^{n}x^{n+2}}{n!}$` }],
    solution: String.raw`Replacing $x$ by $-x$ in the series for $e^{x}$ gives $e^{-x} = \sum_{n=0}^{\infty} \dfrac{(-1)^{n}x^{n}}{n!} = 1 - x + \dfrac{x^{2}}{2} - \dfrac{x^{3}}{6} + \cdots$. Multiplying by $x^{2}$ gives $f(x) = x^{2} - x^{3} + \dfrac{x^{4}}{2} - \dfrac{x^{5}}{6} + \cdots + \dfrac{(-1)^{n}x^{n+2}}{n!} + \cdots$.` },
  { id: "bq1014-f1b", type: "frq", skill: "u10", topic: "10.14", calc: false, set: "bq1014-s1", part: "(b)",
    prompt: String.raw`Find $f^{(5)}(0)$.`,
    rows: [{ name: "Value", earns: String.raw`The coefficient of $x^{5}$ is $-\dfrac{1}{6}$, so $f^{(5)}(0) = 5!\left(-\dfrac{1}{6}\right) = -20$` }],
    solution: String.raw`The coefficient of $x^{5}$ in the Maclaurin series is $\dfrac{f^{(5)}(0)}{5!}$. From part (a) this coefficient is $-\dfrac{1}{6}$. So $f^{(5)}(0) = 120\left(-\dfrac{1}{6}\right) = -20$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1014", name: "Topic 10.14 Quiz: Taylor and Maclaurin Series", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
