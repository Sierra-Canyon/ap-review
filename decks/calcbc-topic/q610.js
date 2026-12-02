// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq610-s1": { name: "Long division and completing the square", label: "Free response", intro: String.raw`Evaluate each integral.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator is not allowed.` }] }] },
};

const items = [
  { id: "bq610-001", type: "mcq", skill: "u6", topic: "6.10", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int \frac{x + 9}{x + 4}\,dx =$`,
    choices: [String.raw`$x + 5\ln|x + 4| + C$`, String.raw`$5\ln|x + 4| + C$`, String.raw`$(x + 9)\ln|x + 4| + C$`, String.raw`$x + 5\ln|x| + C$`],
    why: [
      String.raw`Divide first: $\dfrac{x + 9}{x + 4} = 1 + \dfrac{5}{x + 4}$.`,
      String.raw`This leaves out the quotient $1$ from the division.`,
      String.raw`This treats the numerator as a constant. It depends on $x$, so divide first.`,
      String.raw`The logarithm keeps the inside $x + 4$.`,
    ], answer: 0 },
  { id: "bq610-002", type: "mcq", skill: "u6", topic: "6.10", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int \frac{x^{3} + 2}{x}\,dx =$`,
    choices: [String.raw`$\frac{x^{3}}{3} + 2\ln|x| + C$`, String.raw`$\left(\frac{x^{4}}{4} + 2x\right)\ln|x| + C$`, String.raw`$\frac{x^{3}}{3} - \frac{2}{x^{2}} + C$`, String.raw`$x^{3} + 2\ln|x| + C$`],
    why: [
      String.raw`Divide each term by $x$: $x^{2} + \dfrac{2}{x}$. Then integrate term by term.`,
      String.raw`This antidifferentiates the numerator and multiplies by $\ln|x|$. The integral of a quotient is not found that way.`,
      String.raw`The antiderivative of $\dfrac{1}{x}$ is $\ln|x|$; this differentiates it instead.`,
      String.raw`The antiderivative of $x^{2}$ is $\dfrac{x^{3}}{3}$; the division by $3$ is missing.`,
    ], answer: 0 },
  { id: "bq610-003", type: "mcq", skill: "u6", topic: "6.10", calc: false, difficulty: "moderate",
    question: String.raw`$\displaystyle\int \frac{2 x + 7}{x + 3}\,dx =$`,
    choices: [String.raw`$2x + \ln|x + 3| + C$`, String.raw`$2x - \ln|x + 3| + C$`, String.raw`$x^{2} + 7x + C$`, String.raw`$2x + C$`],
    why: [
      String.raw`Long division gives $\dfrac{2 x + 7}{x + 3} = 2 + \dfrac{1}{x + 3}$, since $2(x + 3) = 2 x + 6$ and the remainder is $1$.`,
      String.raw`The remainder is $1$, since $2 x + 7 - 2(x + 3) = 1$. This uses the opposite sign.`,
      String.raw`This antidifferentiates the numerator and drops the denominator. The integrand must be divided out first.`,
      String.raw`This leaves out the remainder term.`,
    ], answer: 0 },
  { id: "bq610-004", type: "mcq", skill: "u6", topic: "6.10", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int \frac{x^{2} + 2}{x}\,dx =$`,
    choices: [String.raw`$\frac{x^{2}}{2} + 2\ln|x| + C$`, String.raw`$\left(\frac{x^{3}}{3} + 2x\right)\ln|x| + C$`, String.raw`$\frac{x^{2}}{2} - \frac{2}{x^{2}} + C$`, String.raw`$x^{2} + 2\ln|x| + C$`],
    why: [
      String.raw`Divide each term by $x$: $x + \dfrac{2}{x}$. Then integrate term by term.`,
      String.raw`This antidifferentiates the numerator and multiplies by $\ln|x|$. The integral of a quotient is not found that way.`,
      String.raw`The antiderivative of $\dfrac{1}{x}$ is $\ln|x|$; this differentiates it instead.`,
      String.raw`The antiderivative of $x$ is $\dfrac{x^{2}}{2}$; the division by $2$ is missing.`,
    ], answer: 0 },
  { id: "bq610-005", type: "mcq", skill: "u6", topic: "6.10", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int \frac{2}{x^{2} + 6x + 10}\,dx =$`,
    choices: [String.raw`$2\arctan\left(x + 3\right) + C$`, String.raw`$2\ln\left(x^{2} + 6x + 10\right) + C$`, String.raw`$2\arctan\left((x + 3)^{2}\right) + C$`, String.raw`$\frac{2}{\sqrt{10}}\arctan\left(\frac{x}{\sqrt{10}}\right) + C$`],
    why: [
      String.raw`Complete the square: $x^{2} + 6x + 10 = (x + 3)^{2} + 1$, and $\displaystyle\int \dfrac{du}{u^{2} + 1} = \arctan u + C$, times $2$.`,
      String.raw`This uses the log rule, but the numerator $2$ is not a multiple of the derivative $2x + 6$ of the denominator.`,
      String.raw`This puts the square inside the arctangent. With $u = x + 3$, the form is $\displaystyle\int \dfrac{du}{u^{2} + 1} = \arctan u + C$.`,
      String.raw`This uses the constant $10$ as $a^{2}$ without completing the square. After completing the square the constant is $1$ and the inside is $x + 3$.`,
    ], answer: 0 },
  { id: "bq610-006", type: "mcq", skill: "u6", topic: "6.10", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int \frac{x^{2} + 5}{x}\,dx =$`,
    choices: [String.raw`$\frac{x^{2}}{2} + 5\ln|x| + C$`, String.raw`$\left(\frac{x^{3}}{3} + 5x\right)\ln|x| + C$`, String.raw`$\frac{x^{2}}{2} - \frac{5}{x^{2}} + C$`, String.raw`$x^{2} + 5\ln|x| + C$`],
    why: [
      String.raw`Divide each term by $x$: $x + \dfrac{5}{x}$. Then integrate term by term.`,
      String.raw`This antidifferentiates the numerator and multiplies by $\ln|x|$. The integral of a quotient is not found that way.`,
      String.raw`The antiderivative of $\dfrac{1}{x}$ is $\ln|x|$; this differentiates it instead.`,
      String.raw`The antiderivative of $x$ is $\dfrac{x^{2}}{2}$; the division by $2$ is missing.`,
    ], answer: 0 },
  { id: "bq610-f1a", type: "frq", skill: "u6", topic: "6.10", calc: false, set: "bq610-s1", part: "(a)", prompt: String.raw`Find $\displaystyle\int \dfrac{x^{2} + 3}{x - 1}\,dx$.`,
    rows: [{ name: "Division", earns: String.raw`$\dfrac{x^{2} + 3}{x - 1} = x + 1 + \dfrac{4}{x - 1}$` }, { name: "Answer", earns: String.raw`$\dfrac{x^{2}}{2} + x + 4\ln|x - 1| + C$` }],
    solution: String.raw`Divide $x^{2} + 3$ by $x - 1$: the quotient is $x + 1$ and the remainder is $4$, so
$$\dfrac{x^{2} + 3}{x - 1} = x + 1 + \dfrac{4}{x - 1}.$$
Then
$$\int \dfrac{x^{2} + 3}{x - 1}\,dx = \dfrac{x^{2}}{2} + x + 4\ln|x - 1| + C.$$` },
  { id: "bq610-f1b", type: "frq", skill: "u6", topic: "6.10", calc: false, set: "bq610-s1", part: "(b)", prompt: String.raw`Evaluate $\displaystyle\int_{2}^{5} \dfrac{1}{x^{2} - 4x + 13}\,dx$.`,
    rows: [{ name: "Completing the square", earns: String.raw`$x^{2} - 4x + 13 = (x - 2)^{2} + 9$` }, { name: "Answer", earns: String.raw`$\dfrac{\pi}{12}$` }],
    solution: String.raw`Complete the square: $x^{2} - 4x + 13 = (x - 2)^{2} + 9$. Then
$$\int_{2}^{5} \dfrac{1}{(x - 2)^{2} + 3^{2}}\,dx = \dfrac{1}{3}\arctan\left(\dfrac{x - 2}{3}\right)\Big|_{2}^{5} = \dfrac{1}{3}\left(\arctan 1 - \arctan 0\right) = \dfrac{1}{3}\cdot\dfrac{\pi}{4} = \dfrac{\pi}{12}.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq610", name: "Topic 6.10 Quiz: Long Division and Completing the Square", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
