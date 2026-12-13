// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq613-s1": { name: "Two improper integrals", label: "Free response", intro: String.raw`Consider the improper integrals in parts (a) and (b).`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator is not allowed.` }] }] },
};

const items = [
  { id: "bq613-001", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following describes $\displaystyle\int_{3}^{\infty} \dfrac{1}{x^{2}}\,dx$?`,
    choices: [String.raw`Converges to $\frac{1}{3}$`, String.raw`Diverges`, String.raw`Converges to $- \frac{1}{3}$`, String.raw`Converges to $\frac{1}{9}$`],
    why: [
      String.raw`Since $p = 2 > 1$, $\displaystyle\int_{3}^{\infty} x^{-2}\,dx = \lim_{b \to \infty} \left[\dfrac{x^{-1}}{-1}\right]_{3}^{b} = \dfrac{1}{3}$.`,
      String.raw`This treats an infinite interval as always giving an infinite area. The integral converges when $p > 1$.`,
      String.raw`This reverses the sign. The upper limit contributes $0$ and the lower limit contributes $-\dfrac{3^{-1}}{-1}$, which is positive when $p > 1$.`,
      String.raw`This uses $3^{-2}$ over $p - 1$, evaluating $x^{-p}$ rather than $x^{1-p}$ at the limit.`,
    ], answer: 0 },
  { id: "bq613-002", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "easy",
    question: String.raw`Which of the following is true about $\displaystyle\int_{0}^{\infty} e^{x/2}\,dx$?`,
    choices: [String.raw`The integral diverges`, String.raw`The integral converges to $0$`, String.raw`The integral converges to $1$`, String.raw`The integral converges to $-2$`],
    why: [
      String.raw`$\displaystyle\int_0^b e^{x/2}\,dx = 2\left(e^{b/2} - 1\right) \to \infty$ as $b \to \infty$, so the integral diverges.`,
      String.raw`This reasons that $e^{x/2} \to 0$. For a positive exponent, $e^{x/2} \to \infty$.`,
      String.raw`The area under a growing exponential is unbounded.`,
      String.raw`The integrand is positive, so no value of the integral can be negative. The exponential grows without bound.`,
    ], answer: 0 },
  { id: "bq613-003", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following describes $\displaystyle\int_{2}^{11} \dfrac{1}{(x - 2)^{3/2}}\,dx$?`,
    choices: [String.raw`Diverges`, String.raw`Converges to $0$`, String.raw`Converges to $\frac{2}{3}$`, String.raw`Converges to $- \frac{2}{3}$`],
    why: [
      String.raw`The integrand is unbounded as $x \to 2^+$. Since $p = \dfrac{3}{2} \ge 1$, $\displaystyle\int_{2}^{11} \dfrac{dx}{(x - 2)^{3/2}}$ diverges.`,
      String.raw`The integrand is positive, so the area is not $0$.`,
      String.raw`This drops the unbounded term at $x = 2$ and also takes the term at $x = 11$, $-\dfrac{2}{\sqrt{9}} = -\dfrac{2}{3}$, with the wrong sign.`,
      String.raw`This applies the formula $\dfrac{b^{1-p}}{1-p}$ with $p = \dfrac{3}{2} \ge 1$ and drops the term at the singular endpoint, which is unbounded.`,
    ], answer: 0 },
  { id: "bq613-004", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "difficult",
    question: String.raw`What is the value of $\displaystyle\int_{4}^{\infty} \dfrac{dx}{x^{2} + 16}$?`,
    choices: [String.raw`$\frac{\pi}{16}$`, String.raw`$\frac{\pi}{4}$`, String.raw`$\frac{\pi}{8}$`, String.raw`$\frac{\pi}{32}$`],
    why: [
      String.raw`An antiderivative is $\dfrac{1}{4}\arctan\dfrac{x}{4}$. The limit at infinity is $\dfrac{\pi}{8}$ and the value at $4$ is $\dfrac{\pi}{16}$, so the integral is $\dfrac{\pi}{16}$.`,
      String.raw`This leaves out the factor $\dfrac{1}{4}$.`,
      String.raw`This leaves out the lower limit. At $x = 4$, $\dfrac{1}{4}\arctan 1 = \dfrac{\pi}{16}$ must be subtracted.`,
      String.raw`This uses the factor $\dfrac{1}{8}$ in front of the arctangent instead of $\dfrac{1}{4}$, which halves the value.`,
    ], answer: 0 },
  { id: "bq613-005", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "difficult",
    question: String.raw`What is the value of $\displaystyle\int_1^{\infty} \dfrac{\ln x}{x^{5}}\,dx$?`,
    choices: [String.raw`$\frac{1}{16}$`, String.raw`$\frac{1}{4}$`, String.raw`The integral diverges`, String.raw`$0$`],
    why: [
      String.raw`By parts with $u = \ln x$ and $dv = x^{-5}dx$, an antiderivative is $-\dfrac{\ln x}{4x^{4}} - \dfrac{1}{16x^{4}}$. It tends to $0$ as $x \to \infty$ and equals $-\dfrac{1}{16}$ at $x = 1$, so the integral is $\dfrac{1}{16}$.`,
      String.raw`The second term of the antiderivative is $-\dfrac{1}{16x^{4}}$. This divides by $4$ only once.`,
      String.raw`The integrand decays faster than $\dfrac{1}{x}$ because $p = 5 > 1$, so the integral converges.`,
      String.raw`This keeps only the term containing $\ln x$, which is $0$ at both limits, and drops the other term.`,
    ], answer: 0 },
  { id: "bq613-006", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following improper integrals converges?`,
    choices: [String.raw`$\int_1^{\infty} \dfrac{dx}{x^{2}}$`, String.raw`$\int_0^1 \dfrac{dx}{x^{\frac{3}{2}}}$`, String.raw`$\int_1^{\infty} \dfrac{dx}{x^{\frac{3}{4}}}$`, String.raw`$\int_1^{\infty} \dfrac{dx}{x}$`],
    why: [
      String.raw`On $[1, \infty)$, $\displaystyle\int_1^{\infty} x^{-p}\,dx$ converges when $p > 1$. Here $p = 2$, and the value is $1$.`,
      String.raw`The $p$-test with $p > 1$ applies to an interval that extends to infinity. On $[0, 1]$ the integrand is unbounded at $0$, and $p = \dfrac{3}{2} \ge 1$ makes this integral diverge.`,
      String.raw`Here $p = \dfrac{3}{4} \le 1$, so the integral diverges.`,
      String.raw`The integrand tends to $0$, but $\displaystyle\int_1^b \dfrac{dx}{x} = \ln b \to \infty$. This diverges.`,
    ], answer: 0 },
  { id: "bq613-f1a", type: "frq", skill: "u6", topic: "6.13", calc: false, set: "bq613-s1", part: "(a)", prompt: String.raw`Evaluate $\displaystyle\int_{0}^{\infty} 6x e^{-3x^{2}}\,dx$, or show that the integral diverges.`,
    rows: [{ name: "Limit and antiderivative", earns: String.raw`Writes $\displaystyle\lim_{b\to\infty}\int_{0}^{b} 6xe^{-3x^{2}}\,dx$ and finds the antiderivative $-e^{-3x^{2}}$` }, { name: "Answer", earns: String.raw`$1$` }],
    solution: String.raw`$$\int_{0}^{\infty} 6xe^{-3x^{2}}\,dx = \lim_{b\to\infty}\int_{0}^{b} 6xe^{-3x^{2}}\,dx = \lim_{b\to\infty}\left[-e^{-3x^{2}}\right]_{0}^{b} = \lim_{b\to\infty}\left(1 - e^{-3b^{2}}\right) = 1.$$
The integral converges to $1$.` },
  { id: "bq613-f1b", type: "frq", skill: "u6", topic: "6.13", calc: false, set: "bq613-s1", part: "(b)", prompt: String.raw`Determine whether $\displaystyle\int_{1}^{\infty} \dfrac{1}{2x + 1}\,dx$ converges. Justify your answer.`,
    rows: [{ name: "Limit and antiderivative", earns: String.raw`Writes $\displaystyle\lim_{b\to\infty}\int_{1}^{b} \dfrac{1}{2x + 1}\,dx = \lim_{b\to\infty}\left[\dfrac{1}{2}\ln(2x + 1)\right]_{1}^{b}$` }, { name: "Conclusion", earns: String.raw`The limit $\displaystyle\lim_{b\to\infty}\dfrac{1}{2}\left(\ln(2b + 1) - \ln 3\right)$ is infinite, so the integral diverges` }],
    solution: String.raw`$$\int_{1}^{\infty} \dfrac{1}{2x + 1}\,dx = \lim_{b\to\infty}\dfrac{1}{2}\ln(2x + 1)\Big|_{1}^{b} = \lim_{b\to\infty}\dfrac{1}{2}\left(\ln(2b + 1) - \ln 3\right).$$
Since $\ln(2b + 1) \to \infty$ as $b \to \infty$, the limit does not exist, so the integral diverges.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq613", name: "Topic 6.13 Quiz: Improper Integrals", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
