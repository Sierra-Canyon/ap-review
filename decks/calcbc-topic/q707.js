// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq707-s1": { name: "A particular solution", label: "Free response", intro: String.raw`Let $y = f(x)$ be the particular solution to the differential equation below with $f(0) = \ln 2$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$\dfrac{dy}{dx} = 3x^2e^{-y}$$` }] }] },
};

const items = [
  { id: "bq707-001", type: "mcq", skill: "u7", topic: "7.7", calc: false, difficulty: "easy",
    question: String.raw`If $\dfrac{dy}{dx} = 3y$ and $y(0) = 5$, what is $y(2)$?`,
    choices: [String.raw`$5 e^{6}$`, String.raw`$4 + e^{6}$`, String.raw`$15 e^{6}$`, String.raw`$35$`],
    why: [
      String.raw`The solution is $y = 5e^{3x}$, so $y(2) = 5 e^{6}$.`,
      String.raw`This uses $y = e^{3x} + C$ with $C = 4$. The constant multiplies the exponential: $y = 5e^{3x}$.`,
      String.raw`This is $\dfrac{dy}{dx}$ at $x = 2$, which is $3y$, not $y$.`,
      String.raw`This follows the tangent line at $x = 0$, whose slope is $15$. The slope changes as $y$ changes, so the line does not give $y(2)$.`,
    ], answer: 0 },
  { id: "bq707-002", type: "mcq", skill: "u7", topic: "7.7", calc: false, difficulty: "difficult",
    question: String.raw`A quantity satisfies $\dfrac{dy}{dt} = \frac{1}{2}y$, and $y(3) = 6$. What is $y(0)$?`,
    choices: [String.raw`$6e^{-\frac{3}{2}}$`, String.raw`$6 e^{\frac{3}{2}}$`, String.raw`$7 - e^{\frac{3}{2}}$`, String.raw`$-3$`],
    why: [
      String.raw`The solution is $y = y_0e^{\frac{1}{2}t}$. Then $6 = y_0e^{\frac{3}{2}}$, so $y_0 = 6e^{-\frac{3}{2}}$.`,
      String.raw`This treats $y = 6$ as the value at $t = 0$ and runs the growth forward $3$ units. The value at $t = 0$ is smaller, not larger.`,
      String.raw`This uses $y = e^{\frac{1}{2}t} + C$ with $C = 6 - e^{\frac{3}{2}}$. The constant multiplies the exponential.`,
      String.raw`This follows the tangent line at $t = 3$, with slope $3$, back to $t = 0$. The slope changes as $y$ changes.`,
    ], answer: 0 },
  { id: "bq707-003", type: "mcq", skill: "u7", topic: "7.7", calc: false, difficulty: "moderate",
    question: String.raw`Let $y = f(x)$ be the solution to $\dfrac{dy}{dx} = \dfrac{\sec^{2} x}{y}$ with $f(0) = 2$. What is $f\left(- \frac{\pi}{4}\right)$?`,
    choices: [String.raw`$\sqrt{2}$`, String.raw`$- \sqrt{2}$`, String.raw`$0$`, String.raw`$\sqrt{3}$`],
    why: [
      String.raw`$y\,dy = \sec^{2} x\,dx$ gives $\dfrac{y^{2}}{2} = \tan x + C$, so $y^{2} = 2\tan x + C_1$, and $f(0) = 2$ gives $C_1 = 4$. Since $f(0) > 0$, $f(x) = \sqrt{2\tan x + 4}$ and $f\left(- \frac{\pi}{4}\right) = \sqrt{-2 + 4} = \sqrt{2}$.`,
      String.raw`This is the negative root. The solution passes through a point with $y > 0$, so it takes the positive root.`,
      String.raw`This uses $C_1 = 2$, the value of $y$, in place of $y^{2} = 4$.`,
      String.raw`This drops the factor $2$ when multiplying $\dfrac{y^{2}}{2} = \tan x + C$ by $2$.`,
    ], answer: 0 },
  { id: "bq707-004", type: "mcq", skill: "u7", topic: "7.7", calc: false, difficulty: "easy",
    question: String.raw`If $\dfrac{dy}{dx} = 2 x^{2} + 4$ and $y(0) = -3$, what is $y(1)$?`,
    choices: [String.raw`$\frac{5}{3}$`, String.raw`$\frac{14}{3}$`, String.raw`$6$`, String.raw`$- \frac{4}{3}$`],
    why: [
      String.raw`$y = \frac{2 x^{3}}{3} + 4 x + C$, and $y(0) = -3$ gives $C = -3$, so $y(1) = \frac{5}{3}$.`,
      String.raw`The constant from the initial condition is left out.`,
      String.raw`This is the slope $\dfrac{dy}{dx}$ at $x = 1$, not the value of $y$.`,
      String.raw`The initial value $-3$ is added twice.`,
    ], answer: 0 },
  { id: "bq707-005", type: "mcq", skill: "u7", topic: "7.7", calc: false, difficulty: "moderate",
    question: String.raw`The temperature of an object satisfies $\dfrac{dT}{dt} = -\frac{1}{4}(T - 25)$, with $T(0) = 200$. Which expression gives $T(t)$?`,
    choices: [String.raw`$T = 25 + 175e^{-\frac{1}{4}t}$`, String.raw`$T = 200e^{-\frac{1}{4}t}$`, String.raw`$T = 25 + 200e^{-\frac{1}{4}t}$`, String.raw`$T = 25 - 175e^{-\frac{1}{4}t}$`],
    why: [
      String.raw`Separate: $\ln|T - 25| = -\frac{1}{4}t + C$, so $T - 25 = Ce^{-\frac{1}{4}t}$. $T(0) = 200$ gives $C = 175$.`,
      String.raw`This solves $\dfrac{dT}{dt} = -\frac{1}{4}T$. The temperature decays toward $25$, not toward $0$.`,
      String.raw`This uses the starting temperature as the constant. Then $T(0) = 225$, not $200$.`,
      String.raw`Then $T(0) = -150$. The object starts above $25$ degrees, so the exponential term is added.`,
    ], answer: 0 },
  { id: "bq707-006", type: "mcq", skill: "u7", topic: "7.7", calc: false, difficulty: "moderate",
    question: String.raw`Let $y = f(x)$ be the solution to $\dfrac{dy}{dx} = \dfrac{x^{2}}{y^{2}}$ with $f(0) = 2$. What is $f(1)$?`,
    choices: [String.raw`$\sqrt[3]{9}$`, String.raw`$\sqrt[3]{3}$`, String.raw`$-\sqrt[3]{9}$`, String.raw`$\frac{7}{3}$`],
    why: [
      String.raw`$y^{2}\,dy = x^{2}\,dx$ gives $\dfrac{y^{3}}{3} = \dfrac{x^{3}}{3} + C$, so $y^{3} = x^{3} + C_1$. $f(0) = 2$ gives $C_1 = 8$, so $f(1) = \sqrt[3]{9}$.`,
      String.raw`This uses $C_1 = 2$, the value of $y$, in place of $y^{3} = 8$.`,
      String.raw`A cube root has one real value, and it has the same sign as the number under it. Since $f(0) > 0$, the solution takes the positive value.`,
      String.raw`This integrates $x^{2}$ but drops the $y^{2}$ that belongs with $dy$.`,
    ], answer: 0 },
  { id: "bq707-f1a", type: "frq", skill: "u7", topic: "7.7", calc: false, set: "bq707-s1", part: "(a)", prompt: String.raw`Use separation of variables to find $y = f(x)$.`,
    rows: [{ name: "Separation", earns: String.raw`$\displaystyle\int e^{y}\,dy = \int 3x^2\,dx$` }, { name: "Antiderivatives with constant", earns: String.raw`$e^{y} = x^3 + C$` }, { name: "Constant and solution", earns: String.raw`Uses $f(0) = \ln 2$ to find $C = 2$; $y = \ln\left(x^3 + 2\right)$` }],
    solution: String.raw`Separating gives $e^{y}\,dy = 3x^2\,dx$. Integrating gives $e^{y} = x^3 + C$. Since $f(0) = \ln 2$, $e^{\ln 2} = 0 + C$, so $C = 2$. Then $e^{y} = x^3 + 2$ and $y = \ln\left(x^3 + 2\right)$.` },
  { id: "bq707-f1b", type: "frq", skill: "u7", topic: "7.7", calc: false, set: "bq707-s1", part: "(b)", prompt: String.raw`State the domain of $f$.`,
    rows: [{ name: "Domain", earns: String.raw`$x^3 + 2 > 0$, so the domain is $x > -\sqrt[3]{2}$` }],
    solution: String.raw`The solution $y = \ln\left(x^3 + 2\right)$ is defined when $x^3 + 2 > 0$, that is, $x > -\sqrt[3]{2}$. This interval contains $x = 0$, so the domain of $f$ is $\left(-\sqrt[3]{2}, \infty\right)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq707", name: "Topic 7.7 Quiz: Particular Solutions with Initial Conditions", group: "Unit 7: Differential Equations", items: items.sort((a, b) => rank(a) - rank(b)) }] };
