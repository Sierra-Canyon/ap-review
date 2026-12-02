// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq205-s1": { name: "A power function", label: "Free response", intro: String.raw`Let $f$ be the function defined by $f(x) = 2x^{3/2} - 12x^{1/2}$ for $x > 0$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq205-001", type: "mcq", skill: "u2", topic: "2.5", calc: false, difficulty: "easy",
    question: String.raw`What is an equation of the line tangent to the graph of $y = 2 x^{4}$ at $x = -1$?`,
    choices: [String.raw`$y = - 8 x - 6$`, String.raw`$y = - 8 x$`, String.raw`$y = 2 x - 6$`, String.raw`$y = - 8 x + 10$`],
    why: [
      String.raw`$y' = 8 x^{3}$, so the slope at $x = -1$ is $-8$, and the point is $(-1, 2)$. Then $y - 2 = -8\left(x + 1\right)$, so $y = - 8 x - 6$.`,
      String.raw`This line has the right slope but passes through the origin. The tangent line must pass through the point of tangency.`,
      String.raw`This swaps the slope and the $y$-coordinate of the point.`,
      String.raw`This uses $x - 1$ in place of $x + 1$ in point-slope form, a sign error on the $x$-coordinate.`,
    ], answer: 0 },
  { id: "bq205-002", type: "mcq", skill: "u2", topic: "2.5", calc: false, difficulty: "easy",
    question: String.raw`If $y = 6\sqrt[3]{x^{2}}$, then $\dfrac{dy}{dx} =$`,
    choices: [String.raw`$4x^{-1/3}$`, String.raw`$6x^{-1/3}$`, String.raw`$9x^{-1/3}$`, String.raw`$\frac{18}{5}x^{5/3}$`],
    why: [
      String.raw`Write $y = 6x^{2/3}$. By the power rule, $\dfrac{dy}{dx} = 6 \cdot \frac{2}{3}x^{2/3 - 1} = 4x^{-1/3}$.`,
      String.raw`This lowers the exponent but does not multiply by the exponent $\frac{2}{3}$.`,
      String.raw`This divides the coefficient $6$ by the exponent $\frac{2}{3}$ instead of multiplying.`,
      String.raw`This is an antiderivative: it raises the exponent by $1$ and divides by the new exponent.`,
    ], answer: 0 },
  { id: "bq205-003", type: "mcq", skill: "u2", topic: "2.5", calc: false, difficulty: "easy",
    question: String.raw`What is an equation of the line tangent to the graph of $y = 2 x^{3}$ at $x = -1$?`,
    choices: [String.raw`$y = 6 x + 4$`, String.raw`$y = 6 x$`, String.raw`$y = - 2 x + 4$`, String.raw`$y = 6 x - 8$`],
    why: [
      String.raw`$y' = 6 x^{2}$, so the slope at $x = -1$ is $6$, and the point is $(-1, -2)$. Then $y + 2 = 6\left(x + 1\right)$, so $y = 6 x + 4$.`,
      String.raw`This line has the right slope but passes through the origin. The tangent line must pass through the point of tangency.`,
      String.raw`This swaps the slope and the $y$-coordinate of the point.`,
      String.raw`This uses $x - 1$ in place of $x + 1$ in point-slope form, a sign error on the $x$-coordinate.`,
    ], answer: 0 },
  { id: "bq205-004", type: "mcq", skill: "u2", topic: "2.5", calc: false, difficulty: "easy",
    question: String.raw`If $y = \dfrac{4}{x^{3}}$, then $\dfrac{dy}{dx} =$`,
    choices: [String.raw`$-12x^{-4}$`, String.raw`$-12x^{-2}$`, String.raw`$-\frac{4}{3}x^{-4}$`, String.raw`$-2x^{-2}$`],
    why: [
      String.raw`Write $y = 4x^{-3}$. By the power rule, $\dfrac{dy}{dx} = 4(-3)x^{-3 - 1} = -12x^{-4}$.`,
      String.raw`This lowers the exponent $-3$ to $-2$, toward $0$. Subtracting $1$ gives $-4$.`,
      String.raw`This divides the coefficient $4$ by the exponent instead of multiplying by it.`,
      String.raw`This is an antiderivative: it raises the exponent by $1$ and divides by the new exponent.`,
    ], answer: 0 },
  { id: "bq205-005", type: "mcq", skill: "u2", topic: "2.5", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = \dfrac{3}{x^{2}} + 4\sqrt{x}$, what is $f'(4)$?`,
    choices: [String.raw`$\frac{29}{32}$`, String.raw`$25$`, String.raw`$\frac{125}{32}$`, String.raw`$- \frac{1}{2}$`],
    why: [
      String.raw`Write $f(x) = 3x^{-2} + 4x^{1/2}$. Then $f'(x) = -6x^{-3} + 2x^{-1/2}$, and $f'(4) = \frac{29}{32}$.`,
      String.raw`This differentiates $\dfrac{3}{x^{2}}$ as if it were $3x^{2}$. Rewrite it as $3x^{-2}$ first.`,
      String.raw`This brings down the $\dfrac{1}{2}$ but leaves the exponent of $x^{1/2}$ at $\dfrac{1}{2}$. The derivative of $x^{1/2}$ is $\dfrac{1}{2}x^{-1/2}$.`,
      String.raw`This lowers the exponent $-2$ to $-1$, toward $0$. The power rule subtracts $1$: $-2 - 1 = -3$.`,
    ], answer: 0 },
  { id: "bq205-006", type: "mcq", skill: "u2", topic: "2.5", calc: false, difficulty: "easy",
    question: String.raw`If $y = \dfrac{2}{x^{2}}$, then $\dfrac{dy}{dx} =$`,
    choices: [String.raw`$-4x^{-3}$`, String.raw`$-4x^{-1}$`, String.raw`$-x^{-3}$`, String.raw`$-2x^{-1}$`],
    why: [
      String.raw`Write $y = 2x^{-2}$. By the power rule, $\dfrac{dy}{dx} = 2(-2)x^{-2 - 1} = -4x^{-3}$.`,
      String.raw`This lowers the exponent $-2$ to $-1$, toward $0$. Subtracting $1$ gives $-3$.`,
      String.raw`This divides the coefficient $2$ by the exponent instead of multiplying by it.`,
      String.raw`This is an antiderivative: it raises the exponent by $1$ and divides by the new exponent.`,
    ], answer: 0 },
  { id: "bq205-f1a", type: "frq", skill: "u2", topic: "2.5", calc: false, set: "bq205-s1", part: "(a)",
    prompt: String.raw`Find $f'(x)$.`,
    rows: [
      { name: "First term", earns: String.raw`$3x^{1/2}$` },
      { name: "Second term", earns: String.raw`$-6x^{-1/2}$` },
    ],
    solution: String.raw`By the power rule, $\dfrac{d}{dx}\left(2x^{3/2}\right) = 2 \cdot \dfrac{3}{2}x^{1/2} = 3x^{1/2}$ and $\dfrac{d}{dx}\left(12x^{1/2}\right) = 12 \cdot \dfrac{1}{2}x^{-1/2} = 6x^{-1/2}$. So $f'(x) = 3x^{1/2} - 6x^{-1/2}$.` },
  { id: "bq205-f1b", type: "frq", skill: "u2", topic: "2.5", calc: false, set: "bq205-s1", part: "(b)",
    prompt: String.raw`Write an equation of the line tangent to the graph of $f$ at $x = 4$.`,
    rows: [
      { name: "Slope", earns: String.raw`$f'(4) = 3$` },
      { name: "Equation", earns: String.raw`$y + 8 = 3(x - 4)$, using $f(4) = -8$` },
    ],
    solution: String.raw`$f'(4) = 3\sqrt{4} - \dfrac{6}{\sqrt{4}} = 6 - 3 = 3$ and $f(4) = 2(4)^{3/2} - 12(4)^{1/2} = 16 - 24 = -8$. An equation of the tangent line is $y + 8 = 3(x - 4)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq205", name: "Topic 2.5 Quiz: The Power Rule", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
