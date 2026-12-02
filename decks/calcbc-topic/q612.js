// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq612-s1": { name: "A rational function with two linear factors", label: "Free response", intro: String.raw`Let $f(x) = \dfrac{5x + 1}{(x - 1)(x + 2)}$.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator is not allowed.` }] }] },
};

const items = [
  { id: "bq612-001", type: "mcq", skill: "u6", topic: "6.12", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following is the partial fraction decomposition of $\dfrac{4x + 6}{(x - 5)(x - 2)}$?`,
    choices: [String.raw`$\frac{26}{3(x - 5)} - \frac{14}{3(x - 2)}$`, String.raw`$\frac{26}{3(x + 5)} - \frac{14}{3(x + 2)}$`, String.raw`$-\frac{14}{3(x - 5)} + \frac{26}{3(x - 2)}$`, String.raw`$-\frac{26}{3(x - 5)} + \frac{14}{3(x - 2)}$`],
    why: [
      String.raw`Set $\dfrac{4x + 6}{(x - 5)(x - 2)} = \dfrac{A}{x - 5} + \dfrac{B}{x - 2}$. Covering up a factor, $A = \dfrac{26}{3}$ and $B = \dfrac{14}{-3}$.`,
      String.raw`The factors are $(x - 5)$ and $(x - 2)$. This writes $(x + 5)$ and $(x + 2)$, which changes the signs of the roots.`,
      String.raw`The numerators are on the wrong denominators. The constant over $x - 5$ comes from evaluating the rest of the fraction at $x = 5$.`,
      String.raw`Both numerators have the wrong sign, which comes from dividing by the difference of the roots in the wrong order.`,
    ], answer: 0 },
  { id: "bq612-002", type: "mcq", skill: "u6", topic: "6.12", calc: false, difficulty: "easy",
    question: String.raw`The rational function $\dfrac{4x - 2}{(x + 2)(x - 2)}$ can be written as $\dfrac{A}{x + 2} + \dfrac{B}{x - 2}$. What is the value of $B$?`,
    choices: [String.raw`$\frac{3}{2}$`, String.raw`$6$`, String.raw`$- \frac{5}{2}$`, String.raw`$- \frac{3}{2}$`],
    why: [
      String.raw`Multiply by the factor whose constant is wanted and let $x = 2$. Then $B = \dfrac{6}{4} = \dfrac{3}{2}$.`,
      String.raw`This is the numerator value at $x = 2$ and skips the division by the other factor, $4$.`,
      String.raw`This evaluates the numerator at $x = -2$, the other root, instead of at $x = 2$.`,
      String.raw`This reverses the sign. At $x = 2$ the denominator difference is $2 + 2 = 4$, not $-4$.`,
    ], answer: 0 },
  { id: "bq612-003", type: "mcq", skill: "u6", topic: "6.12", calc: false, difficulty: "difficult",
    question: String.raw`What is the value of $\displaystyle\int_{2}^{7} \dfrac{3x + 5}{(x + 2)(x - 1)}\,dx$?`,
    choices: [String.raw`$\frac{1}{3}\ln\left(\frac{9}{4}\right) + \frac{8}{3}\ln 6$`, String.raw`$\frac{1}{3}\ln\left(\frac{9}{4}\right) - \frac{8}{3}\ln 6$`, String.raw`$-\frac{1}{3}\ln\left(\frac{9}{4}\right) - \frac{8}{3}\ln 6$`, String.raw`$\frac{8}{3}\ln\left(\frac{9}{4}\right) + \frac{1}{3}\ln 6$`],
    why: [
      String.raw`Write the integrand as $\dfrac{1}{3(x + 2)} + \dfrac{8}{3(x - 1)}$. An antiderivative is $\dfrac{1}{3}\ln|x + 2| + \dfrac{8}{3}\ln|x - 1|$. Evaluating from $2$ to $7$ gives $\dfrac{1}{3}\ln\left(\dfrac{9}{4}\right) + \dfrac{8}{3}\ln 6$.`,
      String.raw`This subtracts the second logarithm instead of adding it.`,
      String.raw`Both coefficients have the wrong sign.`,
      String.raw`This puts the coefficients on the wrong logarithms.`,
    ], answer: 0 },
  { id: "bq612-004", type: "mcq", skill: "u6", topic: "6.12", calc: true, difficulty: "moderate",
    question: String.raw`What is the value of $\displaystyle\int_{6}^{8} \dfrac{x + 2}{(x - 4)(x - 2)}\,dx$?`,
    choices: [String.raw`$1.269$`, String.raw`$0.575$`, String.raw`$-0.170$`, String.raw`$2.890$`],
    why: [
      String.raw`Write the integrand as $\dfrac{3}{x - 4} - \dfrac{2}{x - 2}$. An antiderivative is $3\ln|x - 4| - 2\ln|x - 2|$. Evaluating from $6$ to $8$ gives $1.269$.`,
      String.raw`This evaluates the antiderivative at the upper limit $8$ only and never subtracts its value at $6$.`,
      String.raw`This puts the coefficients on the wrong logarithms.`,
      String.raw`This subtracts the second logarithm instead of adding it.`,
    ], answer: 0 },
  { id: "bq612-005", type: "mcq", skill: "u6", topic: "6.12", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle\int \dfrac{x + 4}{x^{2} - 9}\,dx$?`,
    choices: [String.raw`$\frac{7}{6}\ln|x - 3| - \frac{1}{6}\ln|x + 3| + C$`, String.raw`$-\frac{1}{6}\ln|x - 3| + \frac{7}{6}\ln|x + 3| + C$`, String.raw`$-\frac{7}{6}\ln|x - 3| + \frac{1}{6}\ln|x + 3| + C$`, String.raw`$\frac{1}{2}\ln\left|x^{2} - 9\right| + C$`],
    why: [
      String.raw`Factor $x^{2} - 9 = (x - 3)(x + 3)$ and write the integrand as $\dfrac{A}{x - 3} + \dfrac{B}{x + 3}$ with $A = \dfrac{7}{6}$ and $B = \dfrac{1}{-6}$. Integrating gives $\dfrac{7}{6}\ln|x - 3| - \dfrac{1}{6}\ln|x + 3| + C$.`,
      String.raw`This puts the coefficients on the wrong logarithms.`,
      String.raw`Both coefficients have the wrong sign.`,
      String.raw`This treats the whole numerator as the derivative of the denominator, which only works when the constant term is zero (and ignores the constant part of the numerator).`,
    ], answer: 0 },
  { id: "bq612-006", type: "mcq", skill: "u6", topic: "6.12", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle\int \dfrac{2}{(x + 3)(4x - 5)}\,dx$?`,
    choices: [String.raw`$-\frac{2}{17}\ln|x + 3| + \frac{2}{17}\ln|4x - 5| + C$`, String.raw`$-\frac{2}{17}\ln|x + 3| + \frac{8}{17}\ln|4x - 5| + C$`, String.raw`$\frac{8}{17}\ln|x + 3| - \frac{2}{17}\ln|4x - 5| + C$`, String.raw`$-\frac{2}{17}\ln|x + 3| - \frac{2}{17}\ln|4x - 5| + C$`],
    why: [
      String.raw`Write $\dfrac{2}{(x + 3)(4x - 5)} = -\dfrac{2}{17(x + 3)} + \dfrac{8}{17(4x - 5)}$. The first term integrates to $-\dfrac{2}{17}\ln|x + 3|$. The second integrates to $\dfrac{2}{17}\ln|4x - 5|$, because the derivative of $4x - 5$ is $4$.`,
      String.raw`The second term integrates $\dfrac{8}{17(4x - 5)}$, which needs the factor $\dfrac{1}{4}$ from the chain rule. This leaves it out.`,
      String.raw`The coefficients are on the wrong logarithms.`,
      String.raw`The second coefficient has the wrong sign.`,
    ], answer: 0 },
  { id: "bq612-f1a", type: "frq", skill: "u6", topic: "6.12", calc: false, set: "bq612-s1", part: "(a)", prompt: String.raw`Find the constants $A$ and $B$ such that $f(x) = \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$.`,
    rows: [{ name: "Setup", earns: String.raw`$5x + 1 = A(x + 2) + B(x - 1)$` }, { name: "Constants", earns: String.raw`$A = 2$ and $B = 3$` }],
    solution: String.raw`Multiply both sides by $(x - 1)(x + 2)$: $5x + 1 = A(x + 2) + B(x - 1)$. Setting $x = 1$ gives $6 = 3A$, so $A = 2$. Setting $x = -2$ gives $-9 = -3B$, so $B = 3$.` },
  { id: "bq612-f1b", type: "frq", skill: "u6", topic: "6.12", calc: false, set: "bq612-s1", part: "(b)", prompt: String.raw`Find the exact value of $\displaystyle\int_{2}^{4} f(x)\,dx$.`,
    rows: [{ name: "Antiderivative", earns: String.raw`$2\ln|x - 1| + 3\ln|x + 2|$` }, { name: "Answer", earns: String.raw`$5\ln 3 - 3\ln 2$, or an equivalent exact value` }],
    solution: String.raw`$$\int_{2}^{4} \left(\dfrac{2}{x - 1} + \dfrac{3}{x + 2}\right)dx = \Big[2\ln|x - 1| + 3\ln|x + 2|\Big]_{2}^{4} = (2\ln 3 + 3\ln 6) - (0 + 3\ln 4).$$
Since $3\ln 6 - 3\ln 4 = 3\ln\dfrac{3}{2} = 3\ln 3 - 3\ln 2$, the value is $5\ln 3 - 3\ln 2$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq612", name: "Topic 6.12 Quiz: Linear Partial Fractions", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
