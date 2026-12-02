// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq902-s1": { name: "Concavity of a parametric curve", label: "Free response", intro: String.raw`A curve $C$ is defined by the parametric equations below.`, sources: [{ title: "", blocks: [{ p: String.raw`$$x(t) = e^{-t} \qquad y(t) = t^3 - 3t$$` }] }] },
};

const items = [
  { id: "bq902-001", type: "mcq", skill: "u9", topic: "9.2", calc: false, difficulty: "difficult",
    question: String.raw`A curve is defined by $x = \ln t$ and $y = t^{3} + 2 t$. What is $\dfrac{d^{2}y}{dx^{2}}$ at $t = 3$?`,
    choices: [String.raw`$249$`, String.raw`$-162$`, String.raw`$83$`, String.raw`$54$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = t \left(3 t^{2} + 2\right)$. Then $\dfrac{d^{2}y}{dx^{2}} = \dfrac{\dfrac{d}{dt}\left(dy/dx\right)}{dx/dt}$, and at $t = 3$ this is $249$.`,
      String.raw`This is $\dfrac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$. The second derivative of $y$ with respect to $x$ is not the quotient of the second derivatives with respect to $t$.`,
      String.raw`This is $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$ and stops there. It still has to be divided by $\dfrac{dx}{dt}$ to differentiate with respect to $x$.`,
      String.raw`This divides $\dfrac{d^{2}y}{dt^{2}}$ by $\dfrac{dx}{dt}$. The numerator must be the derivative of the slope $\dfrac{dy}{dx}$, not of $\dfrac{dy}{dt}$.`,
    ], answer: 0 },
  { id: "bq902-002", type: "mcq", skill: "u9", topic: "9.2", calc: false, difficulty: "difficult",
    question: String.raw`A curve is defined by $x = \ln t$ and $y = t^{3} + t$. Which expression equals $\dfrac{d^{2}y}{dx^{2}}$?`,
    choices: [String.raw`$t \left(9 t^{2} + 1\right)$`, String.raw`$- 6 t^{3}$`, String.raw`$9 t^{2} + 1$`, String.raw`$6 t^{2}$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = t \left(3 t^{2} + 1\right)$, so $\dfrac{d^{2}y}{dx^{2}} = \dfrac{\dfrac{d}{dt}\left(dy/dx\right)}{dx/dt} = t \left(9 t^{2} + 1\right)$.`,
      String.raw`This is $\dfrac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$, the quotient of the second derivatives with respect to $t$.`,
      String.raw`This is $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$ with no division by $\dfrac{dx}{dt}$.`,
      String.raw`This divides $\dfrac{d^{2}y}{dt^{2}}$ by $\dfrac{dx}{dt}$. The numerator should be the derivative of $\dfrac{dy}{dx}$.`,
    ], answer: 0 },
  { id: "bq902-003", type: "mcq", skill: "u9", topic: "9.2", calc: false, difficulty: "difficult",
    question: String.raw`A curve is defined by $x = 1\cos t$ and $y = 3\sin t$. What is $\dfrac{d^{2}y}{dx^{2}}$ at $t = \dfrac{2 \pi}{3}$?`,
    choices: [String.raw`$- \frac{8 \sqrt{3}}{3}$`, String.raw`$4$`, String.raw`$- 3 \sqrt{3}$`, String.raw`$\frac{8 \sqrt{3}}{3}$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = -3\cot t$, whose derivative with respect to $t$ is $3\csc^{2} t$. Dividing by $\dfrac{dx}{dt} = -1\sin t$ gives $-3\csc^{3} t$, which is $- \dfrac{8 \sqrt{3}}{3}$ at $t = \dfrac{2 \pi}{3}$.`,
      String.raw`This is $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$ and it is not divided by $\dfrac{dx}{dt}$.`,
      String.raw`This is $\dfrac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$, the quotient of the second derivatives with respect to $t$.`,
      String.raw`This has the wrong sign. Dividing by $\dfrac{dx}{dt} = -1\sin t$ brings in a minus sign.`,
    ], answer: 0 },
  { id: "bq902-004", type: "mcq", skill: "u9", topic: "9.2", calc: false, difficulty: "difficult",
    question: String.raw`A curve is defined by $x = e^{t}$ and $y = 2 t^{2} + 2 t$. For which values of $t$ is the curve concave up?`,
    choices: [String.raw`$t < \frac{1}{2}$`, String.raw`$t > \frac{1}{2}$`, String.raw`$t > - \frac{1}{2}$`, String.raw`$\text{all real } t$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = 2 \left(2 t + 1\right) e^{- t}$ and $\dfrac{d^{2}y}{dx^{2}} = \left(2 - 4 t\right)e^{-2t}$. This is positive when $t < \dfrac{1}{2}$.`,
      String.raw`This reverses the inequality. The second derivative is positive when the linear factor is positive, and that factor decreases as $t$ increases.`,
      String.raw`This is where $\dfrac{dy}{dx} > 0$, so the curve is rising. Concavity depends on the sign of $\dfrac{d^{2}y}{dx^{2}}$.`,
      String.raw`This uses $\dfrac{d^{2}y}{dt^{2}} = 4 > 0$. The concavity of the curve in the $xy$-plane depends on $\dfrac{d^{2}y}{dx^{2}}$.`,
    ], answer: 0 },
  { id: "bq902-005", type: "mcq", skill: "u9", topic: "9.2", calc: false, difficulty: "easy",
    question: String.raw`A curve is defined by differentiable functions $p(s)$ and $q(s)$, with $\dfrac{dp}{ds} \ne 0$. Which expression equals $\dfrac{d^{2}q}{dp^{2}}$?`,
    choices: [String.raw`$\dfrac{\dfrac{d}{ds}\left(\dfrac{dq}{dp}\right)}{\dfrac{dp}{ds}}$`, String.raw`$\dfrac{\dfrac{d^{2}q}{ds^{2}}}{\dfrac{d^{2}p}{ds^{2}}}$`, String.raw`$\dfrac{d}{ds}\left(\dfrac{dq}{dp}\right)$`, String.raw`$\dfrac{\dfrac{d^{2}q}{ds^{2}}}{\dfrac{dp}{ds}}$`],
    why: [
      String.raw`The second derivative with respect to $p$ is the derivative of $\dfrac{dq}{dp}$ with respect to $p$. By the chain rule, differentiate with respect to $s$ and divide by $\dfrac{dp}{ds}$.`,
      String.raw`This is the quotient of the second derivatives with respect to $s$. It does not equal the second derivative of $q$ with respect to $p$.`,
      String.raw`This is the derivative of the slope with respect to $s$. It must be divided by $\dfrac{dp}{ds}$ to get the derivative with respect to $p$.`,
      String.raw`This divides the second derivative of $q$ by $\dfrac{dp}{ds}$. The numerator must be the derivative of the slope $\dfrac{dq}{dp}$.`,
    ], answer: 0 },
  { id: "bq902-006", type: "mcq", skill: "u9", topic: "9.2", calc: false, difficulty: "difficult",
    question: String.raw`A curve is defined by $x = t^{3} - 2 t$ and $y = t^{2} + 2 t$. Which expression equals $\dfrac{d^{2}y}{dx^{2}}$?`,
    choices: [String.raw`$- \frac{2 \left(3 t^{2} + 6 t + 2\right)}{\left(3 t^{2} - 2\right)^{3}}$`, String.raw`$\frac{1}{3 t}$`, String.raw`$- \frac{2 \left(3 t^{2} + 6 t + 2\right)}{\left(3 t^{2} - 2\right)^{2}}$`, String.raw`$\frac{2}{3 t^{2} - 2}$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = \dfrac{2 \left(t + 1\right)}{3 t^{2} - 2}$, so $\dfrac{d^{2}y}{dx^{2}} = \dfrac{\dfrac{d}{dt}\left(dy/dx\right)}{dx/dt} = - \dfrac{2 \left(3 t^{2} + 6 t + 2\right)}{\left(3 t^{2} - 2\right)^{3}}$.`,
      String.raw`This is $\dfrac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$, the quotient of the second derivatives with respect to $t$.`,
      String.raw`This is $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$ with no division by $\dfrac{dx}{dt}$.`,
      String.raw`This divides $\dfrac{d^{2}y}{dt^{2}}$ by $\dfrac{dx}{dt}$. The numerator should be the derivative of $\dfrac{dy}{dx}$.`,
    ], answer: 0 },
  { id: "bq902-f1a", type: "frq", skill: "u9", topic: "9.2", calc: false, set: "bq902-s1", part: "(a)",
    prompt: String.raw`Find $\dfrac{dy}{dx}$ in terms of $t$.`,
    rows: [
      { name: "Derivative", earns: String.raw`$\dfrac{dy}{dx} = \dfrac{3t^2 - 3}{-e^{-t}} = 3(1 - t^2)e^{t}$` },
    ],
    solution: String.raw`$\dfrac{dx}{dt} = -e^{-t}$ and $\dfrac{dy}{dt} = 3t^2 - 3$. Then $\dfrac{dy}{dx} = \dfrac{3t^2 - 3}{-e^{-t}} = 3(1 - t^2)e^{t}$.` },
  { id: "bq902-f1b", type: "frq", skill: "u9", topic: "9.2", calc: false, set: "bq902-s1", part: "(b)",
    prompt: String.raw`Find $\dfrac{d^2y}{dx^2}$ in terms of $t$.`,
    rows: [
      { name: "Second derivative", earns: String.raw`$\dfrac{d^2y}{dx^2} = \dfrac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt} = \dfrac{3(1 - 2t - t^2)e^{t}}{-e^{-t}} = 3(t^2 + 2t - 1)e^{2t}$` },
    ],
    solution: String.raw`$\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right) = \dfrac{d}{dt}\left[3(1 - t^2)e^{t}\right] = 3(-2t)e^{t} + 3(1 - t^2)e^{t} = 3(1 - 2t - t^2)e^{t}$. Dividing by $\dfrac{dx}{dt} = -e^{-t}$ gives $\dfrac{d^2y}{dx^2} = 3(t^2 + 2t - 1)e^{2t}$.` },
  { id: "bq902-f1c", type: "frq", skill: "u9", topic: "9.2", calc: false, set: "bq902-s1", part: "(c)",
    prompt: String.raw`Find all values of $t$ for which $C$ is concave up. Give a reason for your answer.`,
    rows: [
      { name: "Values of t with reason", earns: String.raw`$\dfrac{d^2y}{dx^2} > 0$ when $t^2 + 2t - 1 > 0$, so $t < -1 - \sqrt{2}$ or $t > -1 + \sqrt{2}$.` },
    ],
    solution: String.raw`$C$ is concave up where $\dfrac{d^2y}{dx^2} > 0$. Since $3e^{2t} > 0$ for all $t$, this happens when $t^2 + 2t - 1 > 0$. The roots of $t^2 + 2t - 1 = 0$ are $t = -1 \pm \sqrt{2}$, and the parabola opens upward, so $C$ is concave up for $t < -1 - \sqrt{2}$ and for $t > -1 + \sqrt{2}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq902", name: "Topic 9.2 Quiz: Second Derivatives of Parametric Equations", group: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
