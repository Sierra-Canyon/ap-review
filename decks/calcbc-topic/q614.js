// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq614-s1": { name: "Choosing a technique", label: "Free response", intro: String.raw`Each integral below needs a different technique of antidifferentiation. For each, name the technique and find the antiderivative.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator is not allowed.` }] }] },
};

const items = [
  { id: "bq614-001", type: "mcq", skill: "u6", topic: "6.14", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int \sqrt{x}\,(x - 3)\,dx =$`,
    choices: [String.raw`$\frac{2 x^{\frac{5}{2}}}{5} - 2 x^{\frac{3}{2}} + C$`, String.raw`$\frac{2 x^{\frac{3}{2}}}{3}\left(\frac{x^{2}}{2} - 3x\right) + C$`, String.raw`$\frac{5 x^{\frac{5}{2}}}{2} - \frac{9 x^{\frac{3}{2}}}{2} + C$`, String.raw`$\frac{3 \sqrt{x}}{2} - \frac{3}{2 \sqrt{x}} + C$`],
    why: [
      String.raw`Distribute and rewrite: $x^{3/2} - 3x^{1/2}$. Then $\dfrac{2}{5}x^{5/2} - 2x^{3/2} + C$.`,
      String.raw`This multiplies the antiderivatives of the two factors. Distribute first.`,
      String.raw`This multiplies by the new exponents instead of dividing by them.`,
      String.raw`This differentiates $x^{3/2} - 3x^{1/2}$ instead of antidifferentiating it.`,
    ], answer: 0 },
  { id: "bq614-002", type: "mcq", skill: "u6", topic: "6.14", calc: false, difficulty: "moderate",
    question: String.raw`What is the value of $\displaystyle\int_{0}^{1} (x + 1)\left(x^{2} + 2x\right)^{3}dx$?`,
    choices: [String.raw`$\frac{81}{8}$`, String.raw`$\frac{1}{8}$`, String.raw`$\frac{81}{4}$`, String.raw`$\frac{81}{2}$`],
    why: [
      String.raw`With $u = x^{2} + 2x$, $du = (2x + 2)\,dx$, so $(x + 1)\,dx = \dfrac{1}{2}du$, and $u$ runs from $0$ to $3$: $\dfrac{1}{2}\displaystyle\int_{0}^{3} u^{3}\,du = \dfrac{3^{4}}{8} = \frac{81}{8}$.`,
      String.raw`This keeps the $x$-limits $0$ and $1$ for $u$. In terms of $u$, they are $0$ and $1^{2} + 2(1) = 3$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$: $du = (2x + 2)\,dx$ is twice $(x + 1)\,dx$.`,
      String.raw`This multiplies by $2$ instead of dividing by $2$ when it replaces $(x + 1)\,dx$.`,
    ], answer: 0 },
  { id: "bq614-003", type: "mcq", skill: "u6", topic: "6.14", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int \frac{4}{9 + x^{2}}\,dx =$`,
    choices: [String.raw`$\frac{4}{3}\arctan\left(\frac{x}{3}\right) + C$`, String.raw`$4\arctan\left(\frac{x}{3}\right) + C$`, String.raw`$\frac{4}{9}\arctan\left(\frac{x}{3}\right) + C$`, String.raw`$4\ln\left(9 + x^{2}\right) + C$`],
    why: [
      String.raw`$\displaystyle\int \dfrac{dx}{a^{2} + x^{2}} = \dfrac{1}{a}\arctan\dfrac{x}{a} + C$ with $a = 3$, times $4$.`,
      String.raw`This leaves out the factor $\dfrac{1}{a} = \dfrac{1}{3}$.`,
      String.raw`This divides by $a^{2} = 9$ instead of $a = 3$.`,
      String.raw`This uses the log rule, but the numerator is not the derivative $2x$ of the denominator.`,
    ], answer: 0 },
  { id: "bq614-004", type: "mcq", skill: "u6", topic: "6.14", calc: false, difficulty: "moderate",
    question: String.raw`$\displaystyle\int \frac{\cos x}{5 + \sin x}\,dx =$`,
    choices: [String.raw`$\ln\left(5 + \sin x\right) + C$`, String.raw`$-\ln\left(5 + \sin x\right) + C$`, String.raw`$\sin x\ln\left(5 + \sin x\right) + C$`, String.raw`$\cos x\ln\left(5 + \sin x\right) + C$`],
    why: [
      String.raw`Let $u = 5 + \sin x$, so $du = \cos x\,dx$ and the integral is $\displaystyle\int \dfrac{du}{u} = \ln|u| + C$. Since $5 + \sin x > 0$, no absolute value is needed.`,
      String.raw`The derivative of $\sin x$ is $+\cos x$, so there is no negative sign.`,
      String.raw`This antidifferentiates the numerator and multiplies by a logarithm. The numerator is $du$, so it disappears into the substitution.`,
      String.raw`This keeps the numerator as a factor in front of the logarithm. The numerator is $du$, so it disappears into the substitution.`,
    ], answer: 0 },
  { id: "bq614-005", type: "mcq", skill: "u6", topic: "6.14", calc: false, difficulty: "difficult",
    question: String.raw`$\displaystyle\int \frac{x^{2} + 4 x}{x + 3}\,dx =$`,
    choices: [String.raw`$\frac{x^{2}}{2} + x - 3\ln|x + 3| + C$`, String.raw`$\frac{x^{2}}{2} + x + 3\ln|x + 3| + C$`, String.raw`$\frac{x^{2}}{2} + x + C$`, String.raw`$\left(\frac{x^{3}}{3} + 2 x^{2}\right)\ln|x + 3| + C$`],
    why: [
      String.raw`Long division gives $\dfrac{x^{2} + 4 x}{x + 3} = x + 1 - \dfrac{3}{x + 3}$. Integrate each term.`,
      String.raw`The remainder is $-3$: $(x + 1)(x + 3) = x^{2} + 4 x + 3$, which is $3$ more than the numerator. This uses the opposite sign.`,
      String.raw`This leaves out the remainder term.`,
      String.raw`This antidifferentiates the numerator and multiplies by $\ln|x + 3|$. Divide first.`,
    ], answer: 0 },
  { id: "bq614-006", type: "mcq", skill: "u6", topic: "6.14", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int e^{x}\left(e^{-x} + 1\right)dx =$`,
    choices: [String.raw`$x + e^{x} + C$`, String.raw`$\frac{x^{2}}{2} + e^{x} + C$`, String.raw`$-x + e^{x} + C$`, String.raw`$e^{x}\left(x - e^{-x}\right) + C$`],
    why: [
      String.raw`Distribute first: $e^{x}\left(e^{-x} + 1\right) = 1 + e^{x}$, since $e^{x}e^{-x} = 1$.`,
      String.raw`This integrates the constant $1$ as if it were $x$. The antiderivative of a constant $c$ is $cx$.`,
      String.raw`This treats $e^{x}e^{-x}$ as $-1$. The exponents add to $0$, and $e^{0} = 1$.`,
      String.raw`This multiplies $e^{x}$ by an antiderivative of the other factor. Distribute first; the antiderivative of a product is not found that way.`,
    ], answer: 0 },
  { id: "bq614-f1a", type: "frq", skill: "u6", topic: "6.14", calc: false, set: "bq614-s1", part: "(a)", prompt: String.raw`$\displaystyle\int x e^{3x}\,dx$`,
    rows: [{ name: "Technique and answer", earns: String.raw`Integration by parts with $u = x$, $dv = e^{3x}\,dx$; $\left(\dfrac{x}{3} - \dfrac{1}{9}\right)e^{3x} + C$` }],
    solution: String.raw`Use integration by parts with $u = x$ and $dv = e^{3x}\,dx$, so $du = dx$ and $v = \dfrac{1}{3}e^{3x}$.
$$\int xe^{3x}\,dx = \dfrac{x}{3}e^{3x} - \dfrac{1}{3}\int e^{3x}\,dx = \dfrac{x}{3}e^{3x} - \dfrac{1}{9}e^{3x} + C.$$` },
  { id: "bq614-f1b", type: "frq", skill: "u6", topic: "6.14", calc: false, set: "bq614-s1", part: "(b)", prompt: String.raw`$\displaystyle\int \dfrac{5}{x^{2} - x - 6}\,dx$`,
    rows: [{ name: "Technique and answer", earns: String.raw`Partial fractions, $\dfrac{1}{x - 3} - \dfrac{1}{x + 2}$; $\ln|x - 3| - \ln|x + 2| + C$` }],
    solution: String.raw`Factor $x^{2} - x - 6 = (x - 3)(x + 2)$ and use partial fractions: $\dfrac{5}{(x - 3)(x + 2)} = \dfrac{A}{x - 3} + \dfrac{B}{x + 2}$ gives $5 = A(x + 2) + B(x - 3)$, so $A = 1$ and $B = -1$.
$$\int \left(\dfrac{1}{x - 3} - \dfrac{1}{x + 2}\right)dx = \ln|x - 3| - \ln|x + 2| + C.$$` },
  { id: "bq614-f1c", type: "frq", skill: "u6", topic: "6.14", calc: false, set: "bq614-s1", part: "(c)", prompt: String.raw`$\displaystyle\int \dfrac{x}{\sqrt{9 - x^{2}}}\,dx$`,
    rows: [{ name: "Technique and answer", earns: String.raw`Substitution with $u = 9 - x^{2}$; $-\sqrt{9 - x^{2}} + C$` }],
    solution: String.raw`Use substitution with $u = 9 - x^{2}$, so $du = -2x\,dx$ and $x\,dx = -\dfrac{1}{2}\,du$.
$$\int \dfrac{x}{\sqrt{9 - x^{2}}}\,dx = -\dfrac{1}{2}\int u^{-1/2}\,du = -u^{1/2} + C = -\sqrt{9 - x^{2}} + C.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq614", name: "Topic 6.14 Quiz: Selecting Techniques for Antidifferentiation", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
