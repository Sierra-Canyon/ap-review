// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq209-s1": { name: "A rational function", label: "Free response", intro: String.raw`Let $f$ be the function defined by $f(x) = \dfrac{x^{2}}{x - 2}$ for $x \ne 2$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq209-001", type: "mcq", skill: "u2", topic: "2.9", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = \dfrac{x + 2}{x^{2} + 4}$, what is $f'(1)$?`,
    choices: [String.raw`$- \frac{1}{25}$`, String.raw`$\frac{1}{25}$`, String.raw`$\frac{1}{2}$`, String.raw`$- \frac{1}{5}$`],
    why: [
      String.raw`$f'(x) = \dfrac{(1)(x^{2} + 4) - (x + 2)(2x)}{(x^{2} + 4)^{2}}$. At $x = 1$ this is $- \frac{1}{25}$.`,
      String.raw`This reverses the numerator of the quotient rule, which negates the answer.`,
      String.raw`This divides the derivative of the numerator, $1$, by the derivative of the denominator, $2x$. That is not the quotient rule.`,
      String.raw`This divides by $x^{2} + 4$ instead of its square.`,
    ], answer: 0 },
  { id: "bq209-002", type: "mcq", skill: "u2", topic: "2.9", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle \lim_{h \to 0} \frac{\dfrac{1 + h}{(1 + h)^{2} + 3} - \frac{1}{4}}{h}$?`,
    choices: [String.raw`$\frac{1}{8}$`, String.raw`$- \frac{1}{8}$`, String.raw`$\frac{1}{2}$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`Since $f(1) = \frac{1}{4}$ for $f(x) = \dfrac{x}{x^{2} + 3}$, the limit is $f'(1)$. By the quotient rule, $f'(x) = \dfrac{(x^{2} + 3) - x(2x)}{(x^{2} + 3)^{2}} = \dfrac{3 - x^{2}}{(x^{2} + 3)^{2}}$, so $f'(1) = \frac{1}{8}$.`,
      String.raw`This reverses the numerator of the quotient rule, which negates the answer.`,
      String.raw`This divides by $x^{2} + 3$ instead of its square.`,
      String.raw`Substituting $h = 0$ gives $\dfrac{0}{0}$, which is indeterminate. The limit is a derivative.`,
    ], answer: 0 },
  { id: "bq209-003", type: "mcq", skill: "u2", topic: "2.9", calc: false, difficulty: "difficult",
    question: String.raw`What is the slope of the line perpendicular to the graph of $y = \dfrac{x}{x + 2}$ at $x = 0$ (the normal line)?`,
    choices: [String.raw`$-2$`, String.raw`$\frac{1}{2}$`, String.raw`$2$`, String.raw`$- \frac{1}{2}$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = \dfrac{(x + 2) - x}{(x + 2)^{2}} = \dfrac{2}{(x + 2)^{2}}$, which is $\frac{1}{2}$ at $x = 0$. The normal slope is the negative reciprocal, $-2$.`,
      String.raw`$\frac{1}{2}$ is the slope of the tangent line, not the normal line.`,
      String.raw`This takes the reciprocal of the tangent slope but not its negative.`,
      String.raw`This takes the negative of the tangent slope but not its reciprocal.`,
    ], answer: 0 },
  { id: "bq209-004", type: "mcq", skill: "u2", topic: "2.9", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = \dfrac{x + 1}{x^{2} + 1}$, what is $f'(2)$?`,
    choices: [String.raw`$- \frac{7}{25}$`, String.raw`$\frac{7}{25}$`, String.raw`$\frac{1}{4}$`, String.raw`$- \frac{7}{5}$`],
    why: [
      String.raw`$f'(x) = \dfrac{(1)(x^{2} + 1) - (x + 1)(2x)}{(x^{2} + 1)^{2}}$. At $x = 2$ this is $- \frac{7}{25}$.`,
      String.raw`This reverses the numerator of the quotient rule, which negates the answer.`,
      String.raw`This divides the derivative of the numerator, $1$, by the derivative of the denominator, $2x$. That is not the quotient rule.`,
      String.raw`This divides by $x^{2} + 1$ instead of its square.`,
    ], answer: 0 },
  { id: "bq209-005", type: "mcq", skill: "u2", topic: "2.9", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle \lim_{h \to 0} \frac{\dfrac{2 + h}{(2 + h)^{2} + 1} - \frac{2}{5}}{h}$?`,
    choices: [String.raw`$- \frac{3}{25}$`, String.raw`$\frac{3}{25}$`, String.raw`$- \frac{3}{5}$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`Since $f(2) = \frac{2}{5}$ for $f(x) = \dfrac{x}{x^{2} + 1}$, the limit is $f'(2)$. By the quotient rule, $f'(x) = \dfrac{(x^{2} + 1) - x(2x)}{(x^{2} + 1)^{2}} = \dfrac{1 - x^{2}}{(x^{2} + 1)^{2}}$, so $f'(2) = - \frac{3}{25}$.`,
      String.raw`This reverses the numerator of the quotient rule, which negates the answer.`,
      String.raw`This divides by $x^{2} + 1$ instead of its square.`,
      String.raw`Substituting $h = 0$ gives $\dfrac{0}{0}$, which is indeterminate. The limit is a derivative.`,
    ], answer: 0 },
  { id: "bq209-006", type: "mcq", skill: "u2", topic: "2.9", calc: false, difficulty: "difficult",
    question: String.raw`What is the slope of the line perpendicular to the graph of $y = \dfrac{x}{x + 1}$ at $x = 1$ (the normal line)?`,
    choices: [String.raw`$-4$`, String.raw`$\frac{1}{4}$`, String.raw`$4$`, String.raw`$- \frac{1}{4}$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = \dfrac{(x + 1) - x}{(x + 1)^{2}} = \dfrac{1}{(x + 1)^{2}}$, which is $\frac{1}{4}$ at $x = 1$. The normal slope is the negative reciprocal, $-4$.`,
      String.raw`$\frac{1}{4}$ is the slope of the tangent line, not the normal line.`,
      String.raw`This takes the reciprocal of the tangent slope but not its negative.`,
      String.raw`This takes the negative of the tangent slope but not its reciprocal.`,
    ], answer: 0 },
  { id: "bq209-f1a", type: "frq", skill: "u2", topic: "2.9", calc: false, set: "bq209-s1", part: "(a)",
    prompt: String.raw`Find $f'(x)$.`,
    rows: [
      { name: "Quotient rule", earns: String.raw`$f'(x) = \dfrac{2x(x - 2) - x^{2}(1)}{(x - 2)^{2}}$` },
      { name: "Derivative", earns: String.raw`$f'(x) = \dfrac{x^{2} - 4x}{(x - 2)^{2}}$ (or an equivalent form)` },
    ],
    solution: String.raw`By the quotient rule, $f'(x) = \dfrac{(2x)(x - 2) - (x^{2})(1)}{(x - 2)^{2}} = \dfrac{x^{2} - 4x}{(x - 2)^{2}} = \dfrac{x(x - 4)}{(x - 2)^{2}}$.` },
  { id: "bq209-f1b", type: "frq", skill: "u2", topic: "2.9", calc: false, set: "bq209-s1", part: "(b)",
    prompt: String.raw`Find the coordinates of each point on the graph of $f$ at which the tangent line is horizontal.`,
    rows: [
      { name: "x-values", earns: String.raw`Sets the numerator equal to $0$: $x(x - 4) = 0$, so $x = 0$ and $x = 4$` },
      { name: "Points", earns: String.raw`$(0, 0)$ and $(4, 8)$` },
    ],
    solution: String.raw`A horizontal tangent line requires $f'(x) = 0$. A fraction equals $0$ only where its numerator is $0$ and its denominator is not, so $x(x - 4) = 0$ with $x \ne 2$. Then $x = 0$ or $x = 4$.

$f(0) = 0$ and $f(4) = \dfrac{16}{2} = 8$. The points are $(0, 0)$ and $(4, 8)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq209", name: "Topic 2.9 Quiz: The Quotient Rule", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
