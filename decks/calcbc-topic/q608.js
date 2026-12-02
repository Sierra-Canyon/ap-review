// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq608-s1": { name: "An antiderivative with a given value", label: "Free response", intro: String.raw`The function $f$ is defined for $x > 0$ and has derivative $f'(x) = 12x^{2} - \dfrac{3}{\sqrt{x}}$.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator is not allowed.` }] }] },
};

const items = [
  { id: "bq608-001", type: "mcq", skill: "u6", topic: "6.8", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int 2e^{2x}\,dx =$`,
    choices: [String.raw`$e^{2x} + C$`, String.raw`$2e^{2x} + C$`, String.raw`$\frac{1}{2}e^{2x} + C$`, String.raw`$4e^{2x} + C$`],
    why: [
      String.raw`The derivative of $e^{2x}$ is $2e^{2x}$, which is the integrand.`,
      String.raw`This keeps the factor $2$. The derivative of $2e^{2x}$ is $4e^{2x}$.`,
      String.raw`This divides by $2$ but drops the factor $2$ in front. The two cancel.`,
      String.raw`This multiplies by $2$ again, as when differentiating.`,
    ], answer: 0 },
  { id: "bq608-002", type: "mcq", skill: "u6", topic: "6.8", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int \left(4x^{3} - 3\cos x + 1\right)dx =$`,
    choices: [String.raw`$x^{4} + x - 3 \sin x + C$`, String.raw`$x^{4} + x + 3 \sin x + C$`, String.raw`$x^{4} - 3 \sin x + C$`, String.raw`$12 x^{2} + 3 \sin x + C$`],
    why: [
      String.raw`Integrate term by term: $x^{3}$ becomes $\dfrac{x^{4}}{4}$, $\cos x$ becomes $\sin x$, and a constant $c$ becomes $cx$.`,
      String.raw`The antiderivative of $-\cos x$ is $-\sin x$; this has the wrong sign.`,
      String.raw`The constant $1$ integrates to $x$, not $0$.`,
      String.raw`This differentiates the polynomial term and only antidifferentiates the cosine term.`,
    ], answer: 0 },
  { id: "bq608-003", type: "mcq", skill: "u6", topic: "6.8", calc: false, difficulty: "moderate",
    question: String.raw`$\displaystyle\int \left(\frac{6}{x^{4}} + \sqrt{x}\right)dx =$`,
    choices: [String.raw`$\frac{2 x^{\frac{3}{2}}}{3} - \frac{2}{x^{3}} + C$`, String.raw`$\frac{2 x^{\frac{3}{2}}}{3} + \frac{2}{x^{3}} + C$`, String.raw`$- \frac{6}{5 x^{5}} - \frac{2}{\sqrt{x}} + C$`, String.raw`$\frac{3 x^{\frac{3}{2}}}{2} - \frac{2}{x^{3}} + C$`],
    why: [
      String.raw`Rewrite as $6x^{-4} + x^{\frac{1}{2}}$, then raise each exponent by one and divide by the new exponent: $\frac{2 x^{\frac{3}{2}}}{3} - \frac{2}{x^{3}} + C$.`,
      String.raw`This divides by $3$ instead of $-3$. The new exponent of $6x^{-4}$ is $-3$, which is negative.`,
      String.raw`This lowers each exponent by one, as when differentiating. Antidifferentiating raises it by one.`,
      String.raw`This multiplies the root term by its new exponent $\dfrac{3}{2}$ instead of dividing by it.`,
    ], answer: 0 },
  { id: "bq608-004", type: "mcq", skill: "u6", topic: "6.8", calc: false, difficulty: "moderate",
    question: String.raw`If $f'(x) = 12 x^{2} + 5$ and $f(2) = -1$, what is the value of $f(0)$?`,
    choices: [String.raw`$-43$`, String.raw`$0$`, String.raw`$-1$`, String.raw`$5$`],
    why: [
      String.raw`$f(x) = 4 x^{3} + 5 x + C$, and $f(2) = -1$ gives $C = -43$. Then $f(0) = -43$.`,
      String.raw`This leaves out the constant $C$ from the antiderivative.`,
      String.raw`This uses $C = -1$. The constant comes from solving $f(2) = -1$, so $C = -43$.`,
      String.raw`This is $f'(0)$, not $f(0)$.`,
    ], answer: 0 },
  { id: "bq608-005", type: "mcq", skill: "u6", topic: "6.8", calc: false, difficulty: "moderate",
    question: String.raw`If $\displaystyle\int f(x)\,dx = x^{2}\sin x + C$, then $f(x) =$`,
    choices: [String.raw`$2x\sin x + x^{2}\cos x$`, String.raw`$2x\cos x$`, String.raw`$x^{2}\cos x$`, String.raw`$\frac{x^{3}}{3}\left(-\cos x\right)$`],
    why: [
      String.raw`If $\displaystyle\int f(x)\,dx = x^{2}\sin x + C$, then $f$ is the derivative of $x^{2}\sin x$: $f(x) = 2x\sin x + x^{2}\cos x$.`,
      String.raw`This multiplies the derivatives of the two factors. The product rule gives $2x\sin x + x^{2}\cos x$.`,
      String.raw`This differentiates only the factor $\sin x$. The product rule also has the term $2x\sin x$.`,
      String.raw`This antidifferentiates the given function. $f$ is its derivative, since the integral of $f$ is the given function.`,
    ], answer: 0 },
  { id: "bq608-006", type: "mcq", skill: "u6", topic: "6.8", calc: false, difficulty: "moderate",
    question: String.raw`The functions $F$ and $G$ are both antiderivatives of the same continuous function $f$, with $F(0) = 5$ and $G(0) = 2$. What is the value of $F(7) - G(7)$?`,
    choices: [String.raw`$3$`, String.raw`$0$`, String.raw`$7$`, String.raw`$-3$`],
    why: [
      String.raw`Two antiderivatives of the same function differ by a constant, so $F(x) - G(x)$ is the same for every $x$: $F(7) - G(7) = F(0) - G(0) = 3$.`,
      String.raw`Antiderivatives of the same function need not be equal; they can differ by a constant.`,
      String.raw`This adds the two values. The difference $F - G$ is constant, so subtract.`,
      String.raw`This subtracts in the wrong order: $F(0) - G(0)$, not $G(0) - F(0)$.`,
    ], answer: 0 },
  { id: "bq608-f1a", type: "frq", skill: "u6", topic: "6.8", calc: false, set: "bq608-s1", part: "(a)", prompt: String.raw`Find $\displaystyle\int f'(x)\,dx$.`,
    rows: [{ name: "Antiderivatives", earns: String.raw`Antiderivative of each term: $4x^{3}$ and $6\sqrt{x}$` }, { name: "Constant", earns: String.raw`$4x^{3} - 6\sqrt{x} + C$, including $+C$` }],
    solution: String.raw`Write $f'(x) = 12x^{2} - 3x^{-1/2}$. Then
$$\int \left(12x^{2} - 3x^{-1/2}\right)dx = 12\cdot\dfrac{x^{3}}{3} - 3\cdot\dfrac{x^{1/2}}{1/2} + C = 4x^{3} - 6\sqrt{x} + C.$$` },
  { id: "bq608-f1b", type: "frq", skill: "u6", topic: "6.8", calc: false, set: "bq608-s1", part: "(b)", prompt: String.raw`Given that $f(1) = 5$, find $f(4)$.`,
    rows: [{ name: "Constant", earns: String.raw`Uses $f(1) = 5$ to find $C = 7$` }, { name: "Answer", earns: String.raw`$f(4) = 251$` }],
    solution: String.raw`From part (a), $f(x) = 4x^{3} - 6\sqrt{x} + C$. Since $f(1) = 4 - 6 + C = 5$, $C = 7$. Then
$$f(4) = 4\cdot 64 - 6\cdot 2 + 7 = 256 - 12 + 7 = 251.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq608", name: "Topic 6.8 Quiz: Antiderivatives and Indefinite Integrals", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
