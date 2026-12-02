// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq206-s1": { name: "Parallel tangent lines", label: "Free response", intro: String.raw`Let $f$ be the function defined by $f(x) = x^{4} - 4x^{3} + 6$. The line $\ell$ has equation $y = -16x + 5$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq206-001", type: "mcq", skill: "u2", topic: "2.6", calc: false, difficulty: "moderate",
    question: String.raw`At which values of $x$ does the graph of $f(x) = x^{3} + \frac{3 x^{2}}{2} - 6 x$ have a horizontal tangent line?`,
    choices: [String.raw`$x = -2$ and $x = 1$`, String.raw`$x = 0$ only`, String.raw`$x = -1$ and $x = 2$`, String.raw`$x = - \frac{1}{2}$ only`],
    why: [
      String.raw`$f'(x) = 3 x^{2} + 3 x - 6 = 3 \left(x - 1\right) \left(x + 2\right)$, which is $0$ at $x = -2$ and $x = 1$.`,
      String.raw`$f(0) = 0$, so the graph passes through the origin, but $f'(0) = -6 \ne 0$. A horizontal tangent needs $f'(x) = 0$.`,
      String.raw`These are the opposites of the zeros of $f'$. A factor $x - c$ is $0$ at $x = c$, not at $x = -c$.`,
      String.raw`This solves $6 x + 3 = 0$, which differentiates $f'$ again instead of setting $f'(x) = 0$.`,
    ], answer: 0 },
  { id: "bq206-002", type: "mcq", skill: "u2", topic: "2.6", calc: false, difficulty: "moderate",
    question: String.raw`At which values of $x$ does the graph of $f(x) = x^{3} - 9 x^{2} + 24 x$ have a horizontal tangent line?`,
    choices: [String.raw`$x = 2$ and $x = 4$`, String.raw`$x = 0$ only`, String.raw`$x = -4$ and $x = -2$`, String.raw`$x = 3$ only`],
    why: [
      String.raw`$f'(x) = 3 x^{2} - 18 x + 24 = 3 \left(x - 4\right) \left(x - 2\right)$, which is $0$ at $x = 2$ and $x = 4$.`,
      String.raw`$f(0) = 0$, so the graph passes through the origin, but $f'(0) = 24 \ne 0$. A horizontal tangent needs $f'(x) = 0$.`,
      String.raw`These are the opposites of the zeros of $f'$. A factor $x - c$ is $0$ at $x = c$, not at $x = -c$.`,
      String.raw`This solves $6 x - 18 = 0$, which differentiates $f'$ again instead of setting $f'(x) = 0$.`,
    ], answer: 0 },
  { id: "bq206-003", type: "mcq", skill: "u2", topic: "2.6", calc: false, difficulty: "difficult",
    question: String.raw`If $f(x) = \dfrac{x^{3} + 6}{x^{2}}$, what is $f'(1)$?`,
    choices: [String.raw`$-11$`, String.raw`$\frac{3}{2}$`, String.raw`$13$`, String.raw`$7$`],
    why: [
      String.raw`Divide first: $f(x) = x + 6x^{-2}$. Then $f'(x) = 1 - 12x^{-3}$, so $f'(1) = 1 - 12 = -11$.`,
      String.raw`This divides the derivative of the numerator, $3x^{2}$, by the derivative of the denominator, $2x$. Divide the terms by $x^{2}$ first, then differentiate.`,
      String.raw`This drops the negative sign from the power rule: the derivative of $6x^{-2}$ is $-12x^{-3}$.`,
      String.raw`$7$ is $f(1)$, the value of the function, not its derivative.`,
    ], answer: 0 },
  { id: "bq206-004", type: "mcq", skill: "u2", topic: "2.6", calc: false, difficulty: "difficult",
    question: String.raw`If $f(x) = \dfrac{x^{3} + 6}{x^{2}}$, what is $f'(2)$?`,
    choices: [String.raw`$- \frac{1}{2}$`, String.raw`$3$`, String.raw`$\frac{5}{2}$`, String.raw`$\frac{7}{2}$`],
    why: [
      String.raw`Divide first: $f(x) = x + 6x^{-2}$. Then $f'(x) = 1 - 12x^{-3}$, so $f'(2) = 1 - 12\left(\dfrac{1}{8}\right) = - \frac{1}{2}$.`,
      String.raw`This divides the derivative of the numerator, $3x^{2}$, by the derivative of the denominator, $2x$. Divide the terms by $x^{2}$ first, then differentiate.`,
      String.raw`This drops the negative sign from the power rule: the derivative of $6x^{-2}$ is $-12x^{-3}$.`,
      String.raw`$\frac{7}{2}$ is $f(2)$, the value of the function, not its derivative.`,
    ], answer: 0 },
  { id: "bq206-005", type: "mcq", skill: "u2", topic: "2.6", calc: false, difficulty: "difficult",
    question: String.raw`Let $f(x) = \sqrt{x}$. For what value of $c$ is the instantaneous rate of change of $f$ at $x = c$ equal to one third of the instantaneous rate of change of $f$ at $x = 4$?`,
    choices: [String.raw`$36$`, String.raw`$12$`, String.raw`$\frac{4}{9}$`, String.raw`$6$`],
    why: [
      String.raw`$f'(x) = \dfrac{1}{2\sqrt{x}}$, so $f'(4) = \dfrac{1}{4}$. Setting $\dfrac{1}{2\sqrt{c}} = \dfrac{1}{3} \cdot \dfrac{1}{4}$ gives $\sqrt{c} = 6$, so $c = 36$.`,
      String.raw`This takes $c = 3 \cdot 4$, as if the rate were proportional to $\dfrac{1}{x}$. The rate is proportional to $\dfrac{1}{\sqrt{x}}$, so $c$ must be $3^{2} \cdot 4$.`,
      String.raw`This solves $f'(c) = 3f'(4)$, making the rate at $c$ $3$ times as large instead of one third as large.`,
      String.raw`$6$ is $\sqrt{c}$. Square it to find $c$.`,
    ], answer: 0 },
  { id: "bq206-006", type: "mcq", skill: "u2", topic: "2.6", calc: false, difficulty: "easy",
    question: String.raw`At what value of $x$ does the line tangent to the graph of $y = 3 x^{2} - 4 x$ have slope $11$?`,
    choices: [String.raw`$\frac{5}{2}$`, String.raw`$5$`, String.raw`$\frac{11}{6}$`, String.raw`$\frac{7}{6}$`],
    why: [
      String.raw`$y' = 6 x - 4$. Setting $6 x - 4 = 11$ gives $x = \frac{5}{2}$.`,
      String.raw`This uses $3x - 4$ as the derivative. The derivative of $3x^{2}$ is $6x$, not $3x$.`,
      String.raw`This solves $6x = 11$, leaving out the term $-4$ of $y'$.`,
      String.raw`This subtracts $4$ from both sides instead of adding it when solving $6 x - 4 = 11$.`,
    ], answer: 0 },
  { id: "bq206-f1a", type: "frq", skill: "u2", topic: "2.6", calc: false, set: "bq206-s1", part: "(a)",
    prompt: String.raw`Find $f'(x)$.`,
    rows: [{ name: "Derivative", earns: String.raw`$f'(x) = 4x^{3} - 12x^{2}$` }],
    solution: String.raw`Differentiating term by term, $f'(x) = 4x^{3} - 12x^{2}$. The constant $6$ has derivative $0$.` },
  { id: "bq206-f1b", type: "frq", skill: "u2", topic: "2.6", calc: false, set: "bq206-s1", part: "(b)",
    prompt: String.raw`Find all values of $x$ at which the line tangent to the graph of $f$ is parallel to $\ell$.`,
    rows: [
      { name: "Setup", earns: String.raw`$f'(x) = -16$` },
      { name: "Solves the equation", earns: String.raw`Factors or otherwise solves $x^{3} - 3x^{2} + 4 = 0$, for example $(x + 1)(x - 2)^{2} = 0$` },
      { name: "Answer", earns: String.raw`$x = -1$ and $x = 2$` },
    ],
    solution: String.raw`A tangent line is parallel to $\ell$ when its slope equals the slope of $\ell$, which is $-16$. So $4x^{3} - 12x^{2} = -16$, which gives $x^{3} - 3x^{2} + 4 = 0$. This factors as $(x + 1)(x - 2)^{2} = 0$.

The tangent line is parallel to $\ell$ at $x = -1$ and at $x = 2$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq206", name: "Topic 2.6 Quiz: Constant, Sum, Difference, and Constant Multiple Rules", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
