// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq611-s1": { name: "Integration by parts", label: "Free response", intro: String.raw`Use integration by parts for each part.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator is not allowed.` }] }] },
};

const items = [
  { id: "bq611-001", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle\int 3xe^{-x}\,dx$?`,
    choices: [String.raw`$-3xe^{-x} - 3e^{-x} + C$`, String.raw`$-3xe^{-x} + 3e^{-x} + C$`, String.raw`$-3xe^{-x} + C$`, String.raw`$3xe^{-x} + 3e^{-x} + C$`],
    why: [
      String.raw`Let $u = 3x$ and $dv = e^{-x}\,dx$, so $du = 3\,dx$ and $v = -e^{-x}$. Then $uv - \int v\,du = -3xe^{-x} + \int 3e^{-x}\,dx = -3xe^{-x} - 3e^{-x} + C$.`,
      String.raw`This adds $\int v\,du$ instead of subtracting it. By parts is $uv - \int v\,du$.`,
      String.raw`This stops after $uv$ and never subtracts the integral $\int v\,du$.`,
      String.raw`This takes $v = e^{-x}$ instead of $v = -e^{-x}$, dropping the negative sign that integrating $e^{-x}$ produces.`,
    ], answer: 0 },
  { id: "bq611-002", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle\int x\sin\left(3x\right)dx$?`,
    choices: [String.raw`$- \frac{x \cos\left(3 x\right)}{3} + \frac{\sin\left(3 x\right)}{9} + C$`, String.raw`$- \frac{x \cos\left(3 x\right)}{3} + C$`, String.raw`$- \frac{x \cos\left(3 x\right)}{3} - \frac{\sin\left(3 x\right)}{9} + C$`, String.raw`$- x \cos\left(3 x\right) + \frac{\sin\left(3 x\right)}{3} + C$`],
    why: [
      String.raw`Let $u = x$ and $dv = \sin\left(3x\right)dx$, so $du = dx$ and $v = - \dfrac{\cos\left(3 x\right)}{3}$. Then $uv - \int v\,du$ gives $- \dfrac{x \cos\left(3 x\right)}{3} + \dfrac{\sin\left(3 x\right)}{9} + C$.`,
      String.raw`This stops after $uv$ and never subtracts the integral $\int v\,du$.`,
      String.raw`This adds $\int v\,du$ instead of subtracting it.`,
      String.raw`This takes $v$ without the factor $\dfrac{1}{3}$ that integrating $\sin\left(3x\right)$ produces, so every term is off by that factor.`,
    ], answer: 0 },
  { id: "bq611-003", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle\int x\ln x\,dx$?`,
    choices: [String.raw`$\frac{1}{2}x^{2}\ln x - \frac{1}{4}x^{2} + C$`, String.raw`$x^{2}\ln x - \frac{1}{2}x^{2} + C$`, String.raw`$\frac{1}{2}x^{2}\ln x - \frac{1}{2}x^{2} + C$`, String.raw`$\frac{1}{2}x^{2}\ln x + C$`],
    why: [
      String.raw`Let $u = \ln x$ and $dv = x\,dx$, so $du = \dfrac{1}{x}dx$ and $v = \dfrac{x^{2}}{2}$. Then $uv - \int v\,du = \dfrac{x^{2}\ln x}{2} - \dfrac{1}{2}\int x\,dx = \dfrac{1}{2}x^{2}\ln x - \dfrac{1}{4}x^{2} + C$.`,
      String.raw`This takes $v = x^{2}$ and leaves out the factor $\dfrac{1}{2}$ from integrating $x$.`,
      String.raw`The remaining integral is $\dfrac{1}{2}\int x\,dx = \dfrac{x^{2}}{4}$. This divides by $2$ only once.`,
      String.raw`This stops after $uv$ and never subtracts the integral $\int v\,du$.`,
    ], answer: 0 },
  { id: "bq611-004", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle\int_1^{e} x\ln x\,dx$?`,
    choices: [String.raw`$\frac{1}{4} + \frac{e^{2}}{4}$`, String.raw`$\frac{e^{2}}{4}$`, String.raw`$\frac{1}{2}$`, String.raw`$- \frac{1}{4} + \frac{3 e^{2}}{4}$`],
    why: [
      String.raw`With $u = \ln x$ and $dv = x\,dx$, an antiderivative is $\dfrac{x^{2}\ln x}{2} - \dfrac{x^{2}}{4}$. Evaluating from $1$ to $e$ gives $\dfrac{1}{4} + \dfrac{e^{2}}{4}$.`,
      String.raw`This evaluates the antiderivative at the upper limit only and never subtracts its value at $x = 1$.`,
      String.raw`The antiderivative's second term should be $-\dfrac{x^{2}}{4}$. This uses $-\dfrac{x^{2}}{2}$, dividing by $2$ only once.`,
      String.raw`This adds $\int v\,du$ instead of subtracting it, then evaluates at the limits.`,
    ], answer: 0 },
  { id: "bq611-005", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "moderate",
    question: String.raw`Using integration by parts with $u = x^{2}$ and $dv = e^{3x}\,dx$, which expression is equal to $\displaystyle\int x^{2}e^{3x}\,dx$?`,
    choices: [String.raw`$\frac{1}{3}x^{2}e^{3x} - \frac{2}{3}\int xe^{3x}\,dx$`, String.raw`$x^{2}e^{3x} - 2\int xe^{3x}\,dx$`, String.raw`$\frac{1}{3}x^{2}e^{3x} + \frac{2}{3}\int xe^{3x}\,dx$`, String.raw`$\frac{1}{3}x^{2}e^{3x} - \frac{1}{3}\int xe^{3x}\,dx$`],
    why: [
      String.raw`With $u = x^{2}$ and $dv = e^{3x}\,dx$, $du = 2x\,dx$ and $v = \dfrac{1}{3}e^{3x}$. Then $uv - \int v\,du = \dfrac{1}{3}x^{2}e^{3x} - \dfrac{2}{3}\int xe^{3x}\,dx$.`,
      String.raw`This uses $v = e^{3x}$, leaving out the factor $\dfrac{1}{3}$ that integrating $e^{3x}$ produces.`,
      String.raw`This adds $\int v\,du$ instead of subtracting it.`,
      String.raw`Here $du = 2x\,dx$ was used as $du = x\,dx$, so the factor $2$ is missing.`,
    ], answer: 0 },
  { id: "bq611-006", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle\int 2\arctan(4x)\,dx$?`,
    choices: [String.raw`$2x\arctan(4x) - \frac{1}{4}\ln\left(1 + 16x^{2}\right) + C$`, String.raw`$2x\arctan(4x) - 4\ln\left(1 + 16x^{2}\right) + C$`, String.raw`$2x\arctan(4x) + \frac{1}{4}\ln\left(1 + 16x^{2}\right) + C$`, String.raw`$2x\arctan(4x) - \ln\left(1 + 16x^{2}\right) + C$`],
    why: [
      String.raw`Let $u = \arctan(4x)$ and $dv = dx$, so $du = \dfrac{4}{1 + 16x^{2}}dx$ and $v = x$. Then $uv - \int v\,du = x\arctan(4x) - \int \dfrac{4x}{1 + 16x^{2}}dx$, and the last integral is $\dfrac{1}{8}\ln\left(1 + 16x^{2}\right)$. Multiplying by $2$ gives $2x\arctan(4x) - \dfrac{1}{4}\ln\left(1 + 16x^{2}\right) + C$.`,
      String.raw`The second term should divide by $8$. This multiplies by $\dfrac{4}{2}$ instead.`,
      String.raw`This adds $\int v\,du$ instead of subtracting it.`,
      String.raw`The remaining integral is $\int \dfrac{4x}{1 + 16x^{2}}dx = \dfrac{1}{8}\ln\left(1 + 16x^{2}\right)$. This uses $\dfrac{1}{2}$ and loses the factor $\dfrac{1}{4}$.`,
    ], answer: 0 },
  { id: "bq611-f1a", type: "frq", skill: "u6", topic: "6.11", calc: false, set: "bq611-s1", part: "(a)", prompt: String.raw`Find $\displaystyle\int x^{3}\ln x\,dx$.`,
    rows: [{ name: "Parts setup", earns: String.raw`Chooses $u = \ln x$, $dv = x^{3}\,dx$, so $du = \dfrac{1}{x}\,dx$ and $v = \dfrac{x^{4}}{4}$, and writes $\dfrac{x^{4}}{4}\ln x - \displaystyle\int \dfrac{x^{3}}{4}\,dx$` }, { name: "Answer", earns: String.raw`$\dfrac{x^{4}}{4}\ln x - \dfrac{x^{4}}{16} + C$` }],
    solution: String.raw`Let $u = \ln x$ and $dv = x^{3}\,dx$. Then $du = \dfrac{1}{x}\,dx$ and $v = \dfrac{x^{4}}{4}$.
$$\int x^{3}\ln x\,dx = \dfrac{x^{4}}{4}\ln x - \int \dfrac{x^{4}}{4}\cdot\dfrac{1}{x}\,dx = \dfrac{x^{4}}{4}\ln x - \dfrac{x^{4}}{16} + C.$$` },
  { id: "bq611-f1b", type: "frq", skill: "u6", topic: "6.11", calc: false, set: "bq611-s1", part: "(b)", prompt: String.raw`Evaluate $\displaystyle\int_{0}^{\pi/2} x^{2}\cos x\,dx$.`,
    rows: [{ name: "Parts setup", earns: String.raw`$x^{2}\sin x\Big|_{0}^{\pi/2} - \displaystyle\int_{0}^{\pi/2} 2x\sin x\,dx$` }, { name: "Answer", earns: String.raw`$\dfrac{\pi^{2}}{4} - 2$` }],
    solution: String.raw`Let $u = x^{2}$ and $dv = \cos x\,dx$. Then
$$\int_{0}^{\pi/2} x^{2}\cos x\,dx = x^{2}\sin x\Big|_{0}^{\pi/2} - \int_{0}^{\pi/2} 2x\sin x\,dx = \dfrac{\pi^{2}}{4} - 2\int_{0}^{\pi/2} x\sin x\,dx.$$
Apply parts again with $u = x$ and $dv = \sin x\,dx$:
$$\int_{0}^{\pi/2} x\sin x\,dx = -x\cos x\Big|_{0}^{\pi/2} + \int_{0}^{\pi/2}\cos x\,dx = 0 + \sin x\Big|_{0}^{\pi/2} = 1.$$
Therefore the value is $\dfrac{\pi^{2}}{4} - 2$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq611", name: "Topic 6.11 Quiz: Integration by Parts", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
