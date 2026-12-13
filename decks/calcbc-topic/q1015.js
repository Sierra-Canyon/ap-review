// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1015-s1": { name: "Integrating a power series", label: "Free response", intro: String.raw`The Maclaurin series for $\dfrac{1}{1 - u}$ is $\displaystyle\sum_{n=0}^{\infty} u^{n}$ for $|u| < 1$. Let $f(x) = \displaystyle\int_{0}^{x} \dfrac{1}{1 + t^{3}}\,dt$.`, sources: [{ title: "", blocks: [] }] },
};

const items = [
  { id: "bq1015-001", type: "mcq", skill: "u10", topic: "10.15", calc: false, difficulty: "moderate",
    question: String.raw`What is the Maclaurin series for $f(x) = \dfrac{4}{6 - x}$?`,
    choices: [String.raw`$\sum_{n=0}^{\infty} \dfrac{2}{3}\left(\dfrac{1}{6}\right)^{n}x^{n}$`, String.raw`$\sum_{n=0}^{\infty} \dfrac{2}{3}\left(- \dfrac{1}{6}\right)^{n}x^{n}$`, String.raw`$\sum_{n=0}^{\infty} \dfrac{2}{3}\left(6\right)^{n}x^{n}$`, String.raw`$\sum_{n=0}^{\infty} 4\left(\dfrac{1}{6}\right)^{n}x^{n}$`],
    why: [
      String.raw`Factor $6$ from the denominator: $f(x) = \dfrac{\dfrac{2}{3}}{1 - \left(\dfrac{1}{6}\right)x}$. This is a geometric series with first term $\dfrac{2}{3}$ and ratio $\dfrac{1}{6}x$, so $f(x) = \sum_{n=0}^{\infty} \dfrac{2}{3}\left(\dfrac{1}{6}\right)^{n}x^{n}$.`,
      String.raw`This has the wrong sign on the ratio. For $d - e x^{m}$ the ratio is $+\dfrac{e}{d}x^{m}$.`,
      String.raw`This uses the reciprocal of the ratio.`,
      String.raw`This uses $4$ as the first term. After factoring $6$ out of the denominator, the first term is $\dfrac{4}{6}$.`,
    ], answer: 0 },
  { id: "bq1015-002", type: "mcq", skill: "u10", topic: "10.15", calc: false, difficulty: "moderate",
    question: String.raw`The Maclaurin series for $\dfrac{1}{1 + 2x}$ is $\displaystyle\sum_{n=0}^{\infty} (-1)^{n}2^{n}x^{n}$. Which is the Maclaurin series for $\ln(1 + 2x)$?`,
    choices: [String.raw`$\sum_{n=0}^{\infty} \dfrac{(-1)^{n}2^{n+1}x^{n+1}}{n+1}$`, String.raw`$\sum_{n=0}^{\infty} \dfrac{(-1)^{n}2^{n+1}x^{n}}{n+1}$`, String.raw`$\sum_{n=0}^{\infty} (-1)^{n}2^{n+1}x^{n+1}$`, String.raw`$\sum_{n=1}^{\infty} (-1)^{n}n\,2^{n}x^{n-1}$`],
    why: [
      String.raw`Since $\ln(1 + 2x) = \displaystyle\int_{0}^{x} \dfrac{2}{1 + 2t}\,dt$, integrate $2\cdot(-1)^{n}2^{n}t^{n}$ term by term: $\dfrac{(-1)^{n}2^{n+1}x^{n+1}}{n+1}$.`,
      String.raw`This divides by $n + 1$ but does not raise the power of $x$. Integrating $x^{n}$ gives $\dfrac{x^{n+1}}{n+1}$.`,
      String.raw`This leaves out the division by $n + 1$ that comes from integrating $x^{n}$.`,
      String.raw`This differentiates the series instead of integrating it.`,
    ], answer: 0 },
  { id: "bq1015-003", type: "mcq", skill: "u10", topic: "10.15", calc: false, difficulty: "difficult",
    question: String.raw`What is the sum of the series $\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{n\cdot 4^{n}}$?`,
    choices: [String.raw`$\ln\left(\frac{5}{4}\right)$`, String.raw`$\ln\left(\frac{4}{5}\right)$`, String.raw`$\ln 4$`, String.raw`$\frac{1}{4}$`],
    why: [
      String.raw`Since $\ln(1 + x) = \displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}x^{n}}{n}$, this is the series at $x = \dfrac{1}{4}$, so the sum is $\ln\left(1 + \dfrac{1}{4}\right) = \ln\left(\dfrac{5}{4}\right)$.`,
      String.raw`This is the negative of the correct value. The series gives $\ln(1 + x)$.`,
      String.raw`This takes $\ln$ of the base $4$. The series is $\ln(1 + x)$ at $x = \dfrac{1}{4}$.`,
      String.raw`This is only the first term of the series.`,
    ], answer: 0 },
  { id: "bq1015-004", type: "mcq", skill: "u10", topic: "10.15", calc: false, difficulty: "moderate",
    question: String.raw`For $|x| < \dfrac{1}{4}$, the series $\displaystyle\sum_{n=0}^{\infty} 3\cdot 4^{n}x^{n+2}$ equals which function?`,
    choices: [String.raw`$\dfrac{3x^{2}}{1 - 4x}$`, String.raw`$\dfrac{3x^{2}}{1 - x}$`, String.raw`$\dfrac{3x^{2}}{4 - x}$`, String.raw`$\dfrac{3x^{2}}{1 + 4x}$`],
    why: [
      String.raw`Factor out $x^{2}$ to get $3x^{2}\displaystyle\sum_{n=0}^{\infty} (4x)^{n}$, a geometric series with ratio $4x$ and first term $1$. Its sum is $\dfrac{1}{1 - (4x)}$, so the function is $\dfrac{3x^{2}}{1 - 4x}$.`,
      String.raw`This uses ratio $x$ and ignores the factor $4$ in each term.`,
      String.raw`This puts the constant in the wrong place. The denominator is $1 - rx$, not $r - x$.`,
      String.raw`This has the wrong sign in the denominator. The ratio is $r x$, so the denominator is $1 - rx$.`,
    ], answer: 0 },
  { id: "bq1015-005", type: "mcq", skill: "u10", topic: "10.15", calc: false, difficulty: "difficult",
    question: String.raw`For $|4x| < 1$, the series $\displaystyle\sum_{n=1}^{\infty} n\left(4x\right)^{n}$ equals which function?`,
    choices: [String.raw`$\dfrac{4x}{(1 - 4x)^{2}}$`, String.raw`$\dfrac{1}{(1 - 4x)^{2}}$`, String.raw`$\dfrac{4x}{1 - 4x}$`, String.raw`$\dfrac{4}{(1 - 4x)^{2}}$`],
    why: [
      String.raw`Let $u = 4x$. Since $\dfrac{1}{1 - u} = \sum u^{n}$, differentiating gives $\dfrac{1}{(1 - u)^{2}} = \sum_{n=1}^{\infty} n u^{n-1}$. Multiplying by $u$ gives $\sum n u^{n} = \dfrac{u}{(1 - u)^{2}} = \dfrac{4x}{(1 - 4x)^{2}}$.`,
      String.raw`This is the series $\sum n u^{n-1}$, with the power one lower. Multiplying by $u$ gives $\sum n u^{n}$.`,
      String.raw`This is the series $\sum_{n=1}^{\infty} u^{n}$. The factor $n$ in each term comes from differentiating, which gives a squared denominator.`,
      String.raw`This is the derivative of $\dfrac{1}{1 - kx}$, which is the series $\sum n k^{n} x^{n-1}$ with $x^{n-1}$, not $x^{n}$.`,
    ], answer: 0 },
  { id: "bq1015-006", type: "mcq", skill: "u10", topic: "10.15", calc: false, difficulty: "difficult",
    question: String.raw`The first two nonzero terms of the Maclaurin series for $f(x) = \sin\left(x^{2}\right)$ are used to approximate $\displaystyle\int_{0}^{\frac{1}{3}} f(x)\,dx$. What is the approximation?`,
    choices: [String.raw`$\frac{1133}{91854}$`, String.raw`$\frac{485}{13122}$`, String.raw`$\frac{485}{4374}$`, String.raw`$\frac{1}{81}$`],
    why: [
      String.raw`The series begins $f(x) = x^{2} - \dfrac{x^{6}}{6} + \cdots$. Integrating the two terms from $0$ to $\dfrac{1}{3}$ gives $\dfrac{1}{81} - \dfrac{1}{91854} = \dfrac{1133}{91854}$.`,
      String.raw`This raises each power by one but does not divide by the new power.`,
      String.raw`This evaluates the series at the upper limit without integrating. The integral of each term raises its power by one and divides by the new power.`,
      String.raw`This leaves out the last of the given terms.`,
    ], answer: 0 },
  { id: "bq1015-f1a", type: "frq", skill: "u10", topic: "10.15", calc: false, set: "bq1015-s1", part: "(a)",
    prompt: String.raw`Find the first four nonzero terms of the Maclaurin series for $f(x)$.`,
    rows: [{ name: "Series for the integrand", earns: String.raw`$\dfrac{1}{1+t^{3}} = 1 - t^{3} + t^{6} - t^{9} + \cdots$` }, { name: "Series for $f$", earns: String.raw`$f(x) = x - \dfrac{x^{4}}{4} + \dfrac{x^{7}}{7} - \dfrac{x^{10}}{10} + \cdots$` }],
    solution: String.raw`Replace $u$ by $-t^{3}$: $\dfrac{1}{1+t^{3}} = 1 - t^{3} + t^{6} - t^{9} + \cdots$. Integrating term by term from $0$ to $x$ gives $f(x) = x - \dfrac{x^{4}}{4} + \dfrac{x^{7}}{7} - \dfrac{x^{10}}{10} + \cdots$.` },
  { id: "bq1015-f1b", type: "frq", skill: "u10", topic: "10.15", calc: false, set: "bq1015-s1", part: "(b)",
    prompt: String.raw`Use the first two nonzero terms of the series to approximate $f\!\left(\dfrac{1}{2}\right)$. Use the alternating series error bound to show that the error is less than $0.002$.`,
    rows: [{ name: "Approximation", earns: String.raw`$f\!\left(\dfrac{1}{2}\right) \approx \dfrac{1}{2} - \dfrac{1}{4\cdot 16} = \dfrac{31}{64}$` }, { name: "Error bound", earns: String.raw`The series alternates with terms that decrease in absolute value and approach $0$, so the error is at most the next term, $\dfrac{(1/2)^{7}}{7} = \dfrac{1}{896} < 0.002$` }],
    solution: String.raw`$f\!\left(\dfrac{1}{2}\right) \approx \dfrac{1}{2} - \dfrac{(1/2)^{4}}{4} = \dfrac{1}{2} - \dfrac{1}{64} = \dfrac{31}{64}$. At $x = \dfrac{1}{2}$ the series alternates, and the absolute values of the terms decrease and approach $0$. By the alternating series error bound, the error is at most the absolute value of the first omitted term, $\dfrac{(1/2)^{7}}{7} = \dfrac{1}{896} \approx 0.0011$, which is less than $0.002$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1015", name: "Topic 10.15 Quiz: Representing Functions as Power Series", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
