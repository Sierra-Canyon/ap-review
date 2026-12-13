// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq208-s1": { name: "A product with a logarithm", label: "Free response", intro: String.raw`Let $p$ be the function defined by $p(x) = x^{3}\ln x$ for $x > 0$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq208-001", type: "mcq", skill: "u2", topic: "2.8", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = x^{3}e^{x}$, what is $f'(-1)$?`,
    choices: [String.raw`$\frac{2}{e}$`, String.raw`$\frac{3}{e}$`, String.raw`$- \frac{1}{e}$`, String.raw`$- \frac{4}{e}$`],
    why: [
      String.raw`$f'(x) = 3x^{2}e^{x} + x^{3}e^{x}$, so $f'(-1) = \frac{2}{e}$.`,
      String.raw`This is $3x^{2}e^{x}$, the product of the derivatives of $x^{3}$ and $e^{x}$. The product rule also has the term $x^{3}e^{x}$.`,
      String.raw`This is $f(-1)$, the value of the function, not its derivative.`,
      String.raw`This subtracts the first term from the second: $x^{3}e^{x} - 3x^{2}e^{x}$ at $x = -1$ is $-\dfrac{1}{e} - \dfrac{3}{e}$. The product rule adds the two terms.`,
    ], answer: 0 },
  { id: "bq208-002", type: "mcq", skill: "u2", topic: "2.8", calc: false, difficulty: "difficult",
    question: String.raw`At which values of $x$ does the graph of $f(x) = (x^{2} - 8)e^{x}$ have a horizontal tangent line?`,
    choices: [String.raw`$x = -4$ and $x = 2$`, String.raw`$x = 0$ only`, String.raw`$x = - 2 \sqrt{2}$ and $x = 2 \sqrt{2}$`, String.raw`$x = -2$ and $x = 4$`],
    why: [
      String.raw`By the product rule, $f'(x) = (2 x)e^{x} + (x^{2} - 8)e^{x} = e^{x}(x^{2} + 2 x - 8)$. Since $e^{x} > 0$, $f'(x) = 0$ when $x^{2} + 2 x - 8 = 0$, at $x = -4$ and $x = 2$.`,
      String.raw`This sets $(2 x)e^{x} = 0$, the product of the derivatives. The product rule adds the term $(x^{2} - 8)e^{x}$.`,
      String.raw`These are the zeros of $f$, where the graph crosses the $x$-axis, not where its slope is $0$.`,
      String.raw`These solve $(2 x)e^{x} - (x^{2} - 8)e^{x} = 0$, which subtracts the two terms. The product rule adds them.`,
    ], answer: 0 },
  { id: "bq208-003", type: "mcq", skill: "u2", topic: "2.8", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = x^{2}e^{x}$, what is $f'(1)$?`,
    choices: [String.raw`$3 e$`, String.raw`$2 e$`, String.raw`$e$`, String.raw`$- e$`],
    why: [
      String.raw`$f'(x) = 2xe^{x} + x^{2}e^{x}$, so $f'(1) = 3 e$.`,
      String.raw`This is $2xe^{x}$, the product of the derivatives of $x^{2}$ and $e^{x}$. The product rule also has the term $x^{2}e^{x}$.`,
      String.raw`This is $f(1)$, the value of the function, not its derivative.`,
      String.raw`This subtracts the first term from the second: $x^{2}e^{x} - 2xe^{x}$ at $x = 1$ is $e - 2e$. The product rule adds the two terms.`,
    ], answer: 0 },
  { id: "bq208-004", type: "mcq", skill: "u2", topic: "2.8", calc: false, difficulty: "difficult",
    question: String.raw`The line $y = - 3 x - 5$ is tangent to the graph of the differentiable function $f$ at $x = 1$. If $h(x) = x^{2}f(x)$, what is $h'(1)$?`,
    choices: [String.raw`$-19$`, String.raw`$-6$`, String.raw`$-13$`, String.raw`$-14$`],
    why: [
      String.raw`The tangent line gives $f(1) = -3(1) - 5 = -8$ and $f'(1) = -3$. By the product rule, $h'(1) = 2(1)f(1) + 1^{2}f'(1) = -16 - 3 = -19$.`,
      String.raw`This is $2x \cdot f'(x)$ at $x = 1$, the product of the derivatives.`,
      String.raw`This uses the $y$-intercept $-5$ of the tangent line in place of $f(1) = -8$.`,
      String.raw`This swaps the value and the slope, using $f(1) = -3$ and $f'(1) = -8$. The slope of the tangent line is $f'(1)$.`,
    ], answer: 0 },
  { id: "bq208-005", type: "mcq", skill: "u2", topic: "2.8", calc: false, difficulty: "difficult",
    question: String.raw`At which values of $x$ does the graph of $f(x) = (x^{2} + 2 x - 2)e^{x}$ have a horizontal tangent line?`,
    choices: [String.raw`$x = -4$ and $x = 0$`, String.raw`$x = -1$ only`, String.raw`$x = - \sqrt{3} - 1$ and $x = -1 + \sqrt{3}$`, String.raw`$x = -2$ and $x = 2$`],
    why: [
      String.raw`By the product rule, $f'(x) = (2 x + 2)e^{x} + (x^{2} + 2 x - 2)e^{x} = e^{x}(x^{2} + 4 x)$. Since $e^{x} > 0$, $f'(x) = 0$ when $x^{2} + 4 x = 0$, at $x = -4$ and $x = 0$.`,
      String.raw`This sets $(2 x + 2)e^{x} = 0$, the product of the derivatives. The product rule adds the term $(x^{2} + 2 x - 2)e^{x}$.`,
      String.raw`These are the zeros of $f$, where the graph crosses the $x$-axis, not where its slope is $0$.`,
      String.raw`These solve $(2 x + 2)e^{x} - (x^{2} + 2 x - 2)e^{x} = 0$, which subtracts the two terms. The product rule adds them.`,
    ], answer: 0 },
  { id: "bq208-006", type: "mcq", skill: "u2", topic: "2.8", calc: false, difficulty: "easy",
    question: String.raw`The differentiable functions $f$ and $g$ satisfy $f(1) = -1$, $f'(1) = 4$, $g(1) = 3$, and $g'(1) = 3$. If $h(x) = f(x)g(x)$, what is $h'(1)$?`,
    choices: [String.raw`$9$`, String.raw`$12$`, String.raw`$15$`, String.raw`$-3$`],
    why: [
      String.raw`By the product rule, $h'(1) = f'(1)g(1) + f(1)g'(1) = (4)(3) - 1(3) = 9$.`,
      String.raw`This is $f'(1)g'(1)$, the product of the derivatives. The product rule is $f'g + fg'$.`,
      String.raw`This subtracts the two terms, as in the numerator of the quotient rule. The product rule adds them.`,
      String.raw`This is $h(1) = f(1)g(1)$, the value of $h$, not $h'$.`,
    ], answer: 0 },
  { id: "bq208-f1a", type: "frq", skill: "u2", topic: "2.8", calc: false, set: "bq208-s1", part: "(a)",
    prompt: String.raw`Find $p'(x)$.`,
    rows: [
      { name: "Product rule", earns: String.raw`$p'(x) = 3x^{2}\ln x + x^{3} \cdot \dfrac{1}{x}$` },
      { name: "Derivative", earns: String.raw`$p'(x) = 3x^{2}\ln x + x^{2}$` },
    ],
    solution: String.raw`By the product rule, $p'(x) = \left(3x^{2}\right)(\ln x) + \left(x^{3}\right)\left(\dfrac{1}{x}\right) = 3x^{2}\ln x + x^{2} = x^{2}(3\ln x + 1)$.` },
  { id: "bq208-f1b", type: "frq", skill: "u2", topic: "2.8", calc: false, set: "bq208-s1", part: "(b)",
    prompt: String.raw`Find the value of $x$ at which the graph of $p$ has a horizontal tangent line.`,
    rows: [
      { name: "Setup", earns: String.raw`$x^{2}(3\ln x + 1) = 0$, and $x^{2} \ne 0$ for $x > 0$` },
      { name: "Answer", earns: String.raw`$x = e^{-1/3}$` },
    ],
    solution: String.raw`A horizontal tangent line requires $p'(x) = 0$, so $x^{2}(3\ln x + 1) = 0$. For $x > 0$, $x^{2} \ne 0$, so $3\ln x + 1 = 0$ and $\ln x = -\dfrac{1}{3}$. Then $x = e^{-1/3}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq208", name: "Topic 2.8 Quiz: The Product Rule", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
