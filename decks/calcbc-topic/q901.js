// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq901-s1": { name: "A curve defined by parametric equations", label: "Free response", intro: String.raw`A curve $C$ is defined by the parametric equations below, for $-3 \le t \le 4$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$x(t) = t^3 - 3t \qquad y(t) = t^2 - 4t$$` }] }] },
};

const items = [
  { id: "bq901-001", type: "mcq", skill: "u9", topic: "9.1", calc: false, difficulty: "easy",
    question: String.raw`A curve is defined for $t > 0$ by the parametric equations $x = \dfrac{4}{t}$ and $y = t^{3} - t$. What is $\dfrac{dy}{dx}$ at $t = 2$?`,
    choices: [String.raw`$-11$`, String.raw`$-\frac{1}{11}$`, String.raw`$11$`, String.raw`$3$`],
    why: [
      String.raw`$\dfrac{dx}{dt} = -\dfrac{4}{t^{2}}$ and $\dfrac{dy}{dt} = 3t^{2} - 1$. At $t = 2$ these are $-1$ and $11$, so $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt} = \dfrac{11}{-1} = -11$.`,
      String.raw`This is $\dfrac{dx/dt}{dy/dt} = \dfrac{-1}{11}$, the reciprocal. The slope is $\dfrac{dy/dt}{dx/dt}$.`,
      String.raw`This is $\dfrac{dy}{dt} = 11$ at $t = 2$. The slope also needs the division by $\dfrac{dx}{dt} = -1$.`,
      String.raw`This divides the coordinates, $\dfrac{y(2)}{x(2)} = \dfrac{6}{2}$, which is the slope of a line from the origin, instead of the derivatives.`,
    ], answer: 0 },
  { id: "bq901-002", type: "mcq", skill: "u9", topic: "9.1", calc: false, difficulty: "moderate",
    question: String.raw`A curve is defined by $x = 6 \sin t$ and $y = 2 \cos t$. Which expression equals $\dfrac{dy}{dx}$?`,
    choices: [String.raw`$- \frac{\tan t}{3}$`, String.raw`$\frac{\tan t}{3}$`, String.raw`$- 3 \cot t$`, String.raw`$- \frac{\cot t}{3}$`],
    why: [
      String.raw`$\dfrac{dx}{dt} = 6 \cos t$ and $\dfrac{dy}{dt} = - 2 \sin t$, so $\dfrac{dy}{dx} = - \dfrac{\tan t}{3}$.`,
      String.raw`The derivative of $\cos t$ is $-\sin t$ and the derivative of $\sin t$ is $\cos t$. This choice loses the minus sign from the cosine derivative.`,
      String.raw`This is $\dfrac{dx/dt}{dy/dt}$, the reciprocal. The slope is $\dfrac{dy/dt}{dx/dt}$.`,
      String.raw`This has sine and cosine in the wrong places, as if $\dfrac{dy}{dt}$ and $\dfrac{dx}{dt}$ were each given by the other function.`,
    ], answer: 0 },
  { id: "bq901-003", type: "mcq", skill: "u9", topic: "9.1", calc: false, difficulty: "moderate",
    question: String.raw`A curve is defined by $x = 3 t^{2} - 4$ and $y = 3 t^{3} + 4 t$. Which equation is the line tangent to the curve at $t = 2$?`,
    choices: [String.raw`$y - 32 = \frac{10}{3}\left(x - 8\right)$`, String.raw`$y - 32 = \frac{3}{10}\left(x - 8\right)$`, String.raw`$y - 32 = \frac{10}{3}\left(x - 2\right)$`, String.raw`$y - 32 = 40\left(x - 8\right)$`],
    why: [
      String.raw`At $t = 2$ the point is $(8, 32)$ and the slope is $\dfrac{dy/dt}{dx/dt} = \dfrac{40}{12} = \dfrac{10}{3}$.`,
      String.raw`This uses the reciprocal slope $\dfrac{dx/dt}{dy/dt}$ instead of $\dfrac{dy/dt}{dx/dt}$.`,
      String.raw`This puts the parameter value $t = 2$ in place of the $x$-coordinate $8$ of the point.`,
      String.raw`This uses $\dfrac{dy}{dt} = 40$ as the slope. The slope is $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$.`,
    ], answer: 0 },
  { id: "bq901-004", type: "mcq", skill: "u9", topic: "9.1", calc: false, difficulty: "moderate",
    question: String.raw`A curve is defined by $x = t^{2} - 4 t$ and $y = t^{3} - 48 t$. At which values of $t$ does the curve have a horizontal tangent?`,
    choices: [String.raw`$t = -4 \text{ and } t = 4$`, String.raw`$t = 2$`, String.raw`$t = 0 \text{ and } t = 4$`, String.raw`$t = 4$`],
    why: [
      String.raw`$\dfrac{dy}{dt} = 3t^{2} - 48 = 3(t - 4)(t + 4)$ is zero at $t = \pm 4$, and $\dfrac{dx}{dt} = 2(t - 2)$ is not zero there.`,
      String.raw`This is the time when $\dfrac{dx}{dt} = 0$, which gives a vertical tangent. A horizontal tangent needs $\dfrac{dy}{dt} = 0$.`,
      String.raw`These are the times when $x = 0$. A horizontal tangent needs $\dfrac{dy}{dt} = 0$.`,
      String.raw`This keeps only the positive root of $\dfrac{dy}{dt} = 0$. The negative root $t = -4$ also gives a horizontal tangent.`,
    ], answer: 0 },
  { id: "bq901-005", type: "mcq", skill: "u9", topic: "9.1", calc: false, difficulty: "easy",
    question: String.raw`A curve is defined by $x = t - 2$ and $y = t^{2} + 1$. Which equation relates $y$ and $x$?`,
    choices: [String.raw`$y = x^{2} + 4 x + 5$`, String.raw`$y = x^{2} - 4 x + 5$`, String.raw`$y = x^{2} + 1$`, String.raw`$y = x^{2} - 3$`],
    why: [
      String.raw`From $x = t - 2$, $t = x + 2$. Then $y = (x + 2)^{2} + 1 = x^{2} + 4 x + 5$.`,
      String.raw`This uses $t = x - 2$ instead of $t = x + 2$, so the middle term has the wrong sign.`,
      String.raw`This forgets the shift. Since $x = t - 2$, the parameter is $t = x + 2$, not $t = x$.`,
      String.raw`This expands $(x + 2)^{2}$ as $x^{2} - 4$ and loses the middle term.`,
    ], answer: 0 },
  { id: "bq901-006", type: "mcq", skill: "u9", topic: "9.1", calc: false, difficulty: "moderate",
    question: String.raw`A curve is defined for $t > 0$ by $x = \ln t$ and $y = t^{4} + 2 t$. What is $\dfrac{dy}{dx}$ at $t = 2$?`,
    choices: [String.raw`$68$`, String.raw`$17$`, String.raw`$34$`, String.raw`$\frac{1}{68}$`],
    why: [
      String.raw`$\dfrac{dx}{dt} = \dfrac{1}{t}$ and $\dfrac{dy}{dt} = 4 t^{3} + 2$. So $\dfrac{dy}{dx} = t\left(4 t^{3} + 2\right)$, which is $68$ at $t = 2$.`,
      String.raw`This divides $\dfrac{dy}{dt}$ by $t$. Dividing by $\dfrac{dx}{dt} = \dfrac{1}{t}$ means multiplying by $t$.`,
      String.raw`This is $\dfrac{dy}{dt} = 34$ alone. The slope also needs the division by $\dfrac{dx}{dt}$.`,
      String.raw`This is $\dfrac{dx/dt}{dy/dt} = \dfrac{1/2}{34} = \dfrac{1}{68}$, the reciprocal of the slope.`,
    ], answer: 0 },
  { id: "bq901-f1a", type: "frq", skill: "u9", topic: "9.1", calc: false, set: "bq901-s1", part: "(a)",
    prompt: String.raw`Find $\dfrac{dy}{dx}$ in terms of $t$. Then write an equation for the line tangent to $C$ at the point where $t = 3$.`,
    rows: [
      { name: "Derivative", earns: String.raw`$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt} = \dfrac{2t - 4}{3t^2 - 3}$` },
      { name: "Tangent line", earns: String.raw`The point is $(18, -3)$ and the slope is $\dfrac{1}{12}$, so $y + 3 = \dfrac{1}{12}(x - 18)$.` },
    ],
    solution: String.raw`$\dfrac{dx}{dt} = 3t^2 - 3$ and $\dfrac{dy}{dt} = 2t - 4$, so $\dfrac{dy}{dx} = \dfrac{2t - 4}{3t^2 - 3}$. At $t = 3$, $x = 27 - 9 = 18$, $y = 9 - 12 = -3$, and $\dfrac{dy}{dx} = \dfrac{2}{24} = \dfrac{1}{12}$. A tangent line is $y + 3 = \dfrac{1}{12}(x - 18)$.` },
  { id: "bq901-f1b", type: "frq", skill: "u9", topic: "9.1", calc: false, set: "bq901-s1", part: "(b)",
    prompt: String.raw`Find all values of $t$ in $-3 \le t \le 4$ at which $C$ has a vertical tangent line. Justify your answer.`,
    rows: [
      { name: "Values of t with justification", earns: String.raw`$t = -1$ and $t = 1$, because $\dfrac{dx}{dt} = 3t^2 - 3 = 0$ there and $\dfrac{dy}{dt} \ne 0$ ($\dfrac{dy}{dt} = -6$ at $t = -1$ and $-2$ at $t = 1$).` },
    ],
    solution: String.raw`A vertical tangent occurs where $\dfrac{dx}{dt} = 0$ and $\dfrac{dy}{dt} \ne 0$. $3t^2 - 3 = 0$ gives $t = -1$ or $t = 1$. At $t = -1$, $\dfrac{dy}{dt} = -6 \ne 0$. At $t = 1$, $\dfrac{dy}{dt} = -2 \ne 0$. So $C$ has a vertical tangent line at $t = -1$ and at $t = 1$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq901", name: "Topic 9.1 Quiz: Parametric Equations and Derivatives", group: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
