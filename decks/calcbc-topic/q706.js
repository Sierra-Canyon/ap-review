// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq706-s1": { name: "Separation of variables", label: "Free response", intro: String.raw`Consider the differential equation below.`, sources: [{ title: "", blocks: [{ p: String.raw`$$\dfrac{dy}{dx} = 6x^2\left(1 + y^2\right)$$` }] }] },
};

const items = [
  { id: "bq706-001", type: "mcq", skill: "u7", topic: "7.6", calc: false, difficulty: "difficult",
    question: String.raw`Which is the general solution of $\dfrac{dy}{dx} = 3e^{-y}\cos x$?`,
    choices: [String.raw`$y = \ln\left(3\sin x + C\right)$`, String.raw`$y = \ln\left(3\sin x\right) + C$`, String.raw`$y = \ln\left(C - 3\sin x\right)$`, String.raw`$y = -\ln\left(C - 3\sin x\right)$`],
    why: [
      String.raw`Separate: $e^{y}\,dy = 3\cos x\,dx$. Then $e^{y} = 3\sin x + C$, so $y = \ln\left(3\sin x + C\right)$.`,
      String.raw`The constant belongs inside the logarithm: it is added to $e^{y}$ before the logarithm is taken.`,
      String.raw`This takes the antiderivative of $\cos x$ as $-\sin x$. The antiderivative of $3\cos x$ is $3\sin x$.`,
      String.raw`This separates as $e^{-y}\,dy = 3\cos x\,dx$. Dividing by $e^{-y}$ moves it to the left as $e^{y}$.`,
    ], answer: 0 },
  { id: "bq706-002", type: "mcq", skill: "u7", topic: "7.6", calc: false, difficulty: "moderate",
    question: String.raw`Which is a general solution of $\dfrac{dy}{dx} = \dfrac{3x}{y}$?`,
    choices: [String.raw`$y^{2} = 3x^{2} + C$`, String.raw`$y = \frac{3}{2}x^{2} + C$`, String.raw`$\ln|y| = \frac{3}{2}x^{2} + C$`, String.raw`$y^{2} = \frac{3}{2}x^{2} + C$`],
    why: [
      String.raw`Separate: $y\,dy = 3x\,dx$, so $\dfrac{y^{2}}{2} = \frac{3}{2}x^{2} + C_1$. Multiplying by $2$ gives $y^{2} = 3x^{2} + C$.`,
      String.raw`This integrates $3x$ and ignores the $y$ in the denominator. Multiply both sides by $y$ first: $y\,dy = 3x\,dx$.`,
      String.raw`This separates as $\dfrac{dy}{y}$. Since $y$ is in the denominator on the right, it moves to the left as $y\,dy$.`,
      String.raw`The left side $\dfrac{y^{2}}{2}$ was multiplied by $2$, but the right side was not.`,
    ], answer: 0 },
  { id: "bq706-003", type: "mcq", skill: "u7", topic: "7.6", calc: false, difficulty: "easy",
    question: String.raw`Which is the general solution of $\dfrac{dy}{dx} = 6xy$?`,
    choices: [String.raw`$y = Ce^{3x^{2}}$`, String.raw`$y = e^{3x^{2}} + C$`, String.raw`$y = Ce^{6x}$`, String.raw`$y = 3x^{2}y + C$`],
    why: [
      String.raw`Separate: $\dfrac{dy}{y} = 6x\,dx$. Then $\ln|y| = 3x^{2} + C_1$, so $|y| = e^{C_1}e^{3x^{2}}$ and $y = Ce^{3x^{2}}$.`,
      String.raw`The constant was added after exponentiating. $e^{C_1}$ multiplies the exponential; it does not add to it.`,
      String.raw`This takes $6x$ itself as its antiderivative. The antiderivative of $6x$ is $3x^{2}$.`,
      String.raw`This integrates the right side with $y$ still in it. The variables must be separated first.`,
    ], answer: 0 },
  { id: "bq706-004", type: "mcq", skill: "u7", topic: "7.6", calc: false, difficulty: "easy",
    question: String.raw`Which is the general solution of $\dfrac{dy}{dt} = 4y$?`,
    choices: [String.raw`$y = Ce^{4t}$`, String.raw`$y = e^{4t} + C$`, String.raw`$y = Ce^{2t^{2}}$`, String.raw`$y = Ce^{\frac{1}{4}t}$`],
    why: [
      String.raw`Separate and integrate: $\ln|y| = 4t + C_1$, so $y = \pm e^{C_1}e^{4t} = Ce^{4t}$.`,
      String.raw`The constant was added after exponentiating. It multiplies the exponential.`,
      String.raw`This integrates $4$ as if it were $4t$, so it solves $\dfrac{dy}{dt} = 4ty$.`,
      String.raw`The coefficient of $t$ in the exponent must be $4$, the constant in the equation.`,
    ], answer: 0 },
  { id: "bq706-m1", type: "mcq", skill: "u7", topic: "7.6", calc: false, difficulty: "moderate", question: String.raw`Which is a general solution of $\dfrac{dy}{dx} = y^2e^{x}$ for $y \ne 0$?`,
    choices: [String.raw`$y = -\dfrac{1}{e^{x} + C}$`, String.raw`$y = \dfrac{1}{e^{x} + C}$`, String.raw`$y = -\dfrac{1}{e^{x}} + C$`, String.raw`$y = e^{x} + C$`],
    why: [String.raw`Separating gives $\dfrac{dy}{y^2} = e^{x}\,dx$. Integrating gives $-\dfrac{1}{y} = e^{x} + C$, so $y = -\dfrac{1}{e^{x} + C}$.`, String.raw`This drops the negative sign from $\displaystyle\int y^{-2}\,dy = -\dfrac{1}{y}$.`, String.raw`The constant $C$ must be added before solving for $y$, not after.`, String.raw`This ignores the factor $y^2$ and integrates only $e^{x}$.`], answer: 0 },
  { id: "bq706-m2", type: "mcq", skill: "u7", topic: "7.6", calc: false, difficulty: "moderate", question: String.raw`Which is a general solution of $\dfrac{dy}{dx} = \dfrac{y + 1}{x}$ for $x > 0$ and $y > -1$?`,
    choices: [String.raw`$y = Cx - 1$`, String.raw`$y = Cx + 1$`, String.raw`$y = \ln x + C$`, String.raw`$y = x + C - 1$`],
    why: [String.raw`Separating gives $\dfrac{dy}{y + 1} = \dfrac{dx}{x}$. Then $\ln(y + 1) = \ln x + K$, so $y + 1 = Cx$ and $y = Cx - 1$.`, String.raw`This loses the sign: $y + 1 = Cx$ gives $y = Cx - 1$, not $Cx + 1$.`, String.raw`This ignores the factor $y + 1$ on the right side and only integrates $\dfrac{1}{x}$.`, String.raw`This applies the exponential to the constant only, writing $y + 1 = x + C$ instead of $y + 1 = Cx$.`], answer: 0 },
  { id: "bq706-f1a", type: "frq", skill: "u7", topic: "7.6", calc: false, set: "bq706-s1", part: "(a)", prompt: String.raw`Separate the variables and write an equation with an integral on each side.`,
    rows: [{ name: "Separation", earns: String.raw`$\displaystyle\int \dfrac{dy}{1 + y^2} = \int 6x^2\,dx$` }],
    solution: String.raw`Divide both sides by $1 + y^2$ and multiply both sides by $dx$: $\displaystyle\int \dfrac{1}{1 + y^2}\,dy = \int 6x^2\,dx$.` },
  { id: "bq706-f1b", type: "frq", skill: "u7", topic: "7.6", calc: false, set: "bq706-s1", part: "(b)", prompt: String.raw`Find the general solution $y = f(x)$ of the differential equation.`,
    rows: [{ name: "Antiderivatives with constant", earns: String.raw`$\arctan y = 2x^3 + C$` }, { name: "General solution", earns: String.raw`$y = \tan\left(2x^3 + C\right)$` }],
    solution: String.raw`Integrating both sides gives $\arctan y = 2x^3 + C$. Taking the tangent of both sides gives $y = \tan\left(2x^3 + C\right)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq706", name: "Topic 7.6 Quiz: General Solutions by Separation of Variables", group: "Unit 7: Differential Equations", items: items.sort((a, b) => rank(a) - rank(b)) }] };
