// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq903-s1": { name: "The length of a curve", label: "Free response", intro: String.raw`A curve $C$ is defined by the parametric equations below, for $0 \le t \le 3$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$x(t) = t^2 \qquad y(t) = 2\sin t$$` }] }] },
};

const items = [
  { id: "bq903-001", type: "mcq", skill: "u9", topic: "9.3", calc: false, difficulty: "easy",
    question: String.raw`A curve is defined by $x = 3 t^{2} - t$ and $y = 3 t$ for $0 \le t \le 1$. Which integral gives the length of the curve?`,
    choices: [String.raw`$\int_{0}^{1} \sqrt{\left(6 t - 1\right)^{2} + \left(3\right)^{2}}\,dt$`, String.raw`$\int_{0}^{1} \left(\left(6 t - 1\right)^{2} + \left(3\right)^{2}\right)dt$`, String.raw`$\int_{0}^{1} \sqrt{\left(3 t^{2} - t\right)^{2} + \left(3 t\right)^{2}}\,dt$`, String.raw`$\int_{0}^{1} \sqrt{1 + \left(3\right)^{2}}\,dt$`],
    why: [
      String.raw`The length is $\displaystyle\int_{0}^{1} \sqrt{\left(\dfrac{dx}{dt}\right)^{2} + \left(\dfrac{dy}{dt}\right)^{2}}\,dt$ with $\dfrac{dx}{dt} = 6 t - 1$ and $\dfrac{dy}{dt} = 3$.`,
      String.raw`This leaves out the square root. The speed is the square root of the sum of the squares of the derivatives.`,
      String.raw`This uses $x$ and $y$ inside the square root. The integrand needs the derivatives $\dfrac{dx}{dt}$ and $\dfrac{dy}{dt}$.`,
      String.raw`This is the arc length formula for $y = f(x)$ with $\dfrac{dy}{dt}$ in place of $\dfrac{dy}{dx}$. For a parametric curve both derivatives with respect to $t$ appear.`,
    ], answer: 0 },
  { id: "bq903-002", type: "mcq", skill: "u9", topic: "9.3", calc: false, difficulty: "moderate",
    question: String.raw`A curve is defined by $x = 9 t^{2}$ and $y = 3 t^{3} - 9 t$ for $0 \le t \le 5$. What is the length of the curve?`,
    choices: [String.raw`$420$`, String.raw`$15 \sqrt{709}$`, String.raw`$57780$`, String.raw`$555$`],
    why: [
      String.raw`$\dfrac{dx}{dt} = 18t$ and $\dfrac{dy}{dt} = 9t^{2} - 9$. Then $\left(\dfrac{dx}{dt}\right)^{2} + \left(\dfrac{dy}{dt}\right)^{2} = 81\left(t^{2} + 1\right)^{2}$, so the length is $\displaystyle\int_0^{5} 9\left(t^{2} + 1\right)dt = 420$.`,
      String.raw`This is the straight-line distance between the endpoints of the curve. The length of the curve is measured along it, with an integral of the speed.`,
      String.raw`This integrates $\left(\dfrac{dx}{dt}\right)^{2} + \left(\dfrac{dy}{dt}\right)^{2}$ without the square root.`,
      String.raw`This integrates the sum of the derivatives, which is the change in $x$ plus the change in $y$. Length uses the square root of the sum of the squares.`,
    ], answer: 0 },
  { id: "bq903-003", type: "mcq", skill: "u9", topic: "9.3", calc: false, difficulty: "moderate",
    question: String.raw`A curve is defined by $x = \dfrac{2}{3}t^{3/2}$ and $y = 4t$ for $0 \le t \le 48$. What is the length of the curve?`,
    choices: [String.raw`$\frac{896}{3}$`, String.raw`$448$`, String.raw`$\frac{1024}{3}$`, String.raw`$672$`],
    why: [
      String.raw`$\dfrac{dx}{dt} = t^{1/2}$ and $\dfrac{dy}{dt} = 4$, so the length is $\displaystyle\int_0^{48} \sqrt{t + 16}\,dt = \dfrac{2}{3}\left(t + 16\right)^{3/2}\Big|_0^{48} = \dfrac{2}{3}\left(512 - 64\right) = \dfrac{896}{3}$.`,
      String.raw`This is the antiderivative of $\sqrt{t + 16}$ with the factor $\dfrac{2}{3}$ left out.`,
      String.raw`This evaluates the antiderivative at the upper limit only. The value at $t = 0$ must be subtracted.`,
      String.raw`This uses $\dfrac{3}{2}$ for the antiderivative of $\sqrt{u}$. The power rule gives $\dfrac{2}{3}u^{3/2}$.`,
    ], answer: 0 },
  { id: "bq903-004", type: "mcq", skill: "u9", topic: "9.3", calc: false, difficulty: "easy",
    question: String.raw`A curve is defined by $x = 3\cos(2t)$ and $y = 3\sin(2t)$ for $0 \le t \le \pi$. What is the length of the curve?`,
    choices: [String.raw`$6 \pi$`, String.raw`$3 \pi$`, String.raw`$36 \pi$`, String.raw`$2 \pi$`],
    why: [
      String.raw`$\dfrac{dx}{dt} = -6\sin(2t)$ and $\dfrac{dy}{dt} = 6\cos(2t)$, so the speed is $6$ and the length is $6\cdot \pi = 6 \pi$.`,
      String.raw`This leaves out the chain rule factor $2$ in both derivatives. The speed is $6$, not $3$.`,
      String.raw`This integrates $\left(\dfrac{dx}{dt}\right)^{2} + \left(\dfrac{dy}{dt}\right)^{2} = 36$ without the square root.`,
      String.raw`This uses $2$ as the speed and drops the factor $3$ from the derivatives.`,
    ], answer: 0 },
  { id: "bq903-005", type: "mcq", skill: "u9", topic: "9.3", calc: true, difficulty: "moderate",
    question: String.raw`A curve is defined by $x = t\cos t$ and $y = t\sin t$ for $0 \le t \le 2$. To three decimal places, what is the length of the curve?`,
    choices: [String.raw`$2.958$`, String.raw`$2.000$`, String.raw`$4.667$`, String.raw`$3.773$`],
    why: [
      String.raw`The length is $\displaystyle\int_{0}^{2} \sqrt{\left(\dfrac{dx}{dt}\right)^{2} + \left(\dfrac{dy}{dt}\right)^{2}}\,dt$. With $\dfrac{dx}{dt} = - t \sin t + \cos t$ and $\dfrac{dy}{dt} = t \cos t + \sin t$, a calculator gives $2.958$.`,
      String.raw`This is the straight-line distance between the endpoints of the curve, not the distance along it.`,
      String.raw`This integrates $\left(\dfrac{dx}{dt}\right)^{2} + \left(\dfrac{dy}{dt}\right)^{2}$ without the square root.`,
      String.raw`This integrates $\left|\dfrac{dx}{dt}\right| + \left|\dfrac{dy}{dt}\right|$. The speed is the square root of the sum of the squares, which is less than the sum of the absolute values.`,
    ], answer: 0 },
  { id: "bq903-006", type: "mcq", skill: "u9", topic: "9.3", calc: true, difficulty: "moderate",
    question: String.raw`A curve is defined by $x = 6\cos t$ and $y = 2\sin t$ for $0 \le t \le \dfrac{\pi}{2}$. To three decimal places, what is the length of the curve?`,
    choices: [String.raw`$6.682$`, String.raw`$6.283$`, String.raw`$6.325$`, String.raw`$31.416$`],
    why: [
      String.raw`$\dfrac{dx}{dt} = -6\sin t$ and $\dfrac{dy}{dt} = 2\cos t$. A calculator gives $\displaystyle\int_0^{\frac{\pi}{2}} \sqrt{36\sin^{2} t + 4\cos^{2} t}\,dt = 6.682$.`,
      String.raw`This treats the curve as part of a circle with radius $4$, the average of the two semi-axes. The curve is an ellipse, and its length needs the integral.`,
      String.raw`This is the straight-line distance between the endpoints of the curve.`,
      String.raw`This integrates the sum of the squares of the derivatives without the square root.`,
    ], answer: 0 },
  { id: "bq903-f1a", type: "frq", skill: "u9", topic: "9.3", calc: true, set: "bq903-s1", part: "(a)",
    prompt: String.raw`Write an integral expression for the length of $C$.`,
    rows: [
      { name: "Integral", earns: String.raw`$\displaystyle\int_0^3 \sqrt{(2t)^2 + (2\cos t)^2}\,dt$` },
    ],
    solution: String.raw`The length is $\displaystyle\int_0^3 \sqrt{\left(\dfrac{dx}{dt}\right)^2 + \left(\dfrac{dy}{dt}\right)^2}\,dt$. With $\dfrac{dx}{dt} = 2t$ and $\dfrac{dy}{dt} = 2\cos t$, the length is $\displaystyle\int_0^3 \sqrt{(2t)^2 + (2\cos t)^2}\,dt$.` },
  { id: "bq903-f1b", type: "frq", skill: "u9", topic: "9.3", calc: true, set: "bq903-s1", part: "(b)",
    prompt: String.raw`Find the length of $C$.`,
    rows: [
      { name: "Answer", earns: String.raw`$10.355$` },
    ],
    solution: String.raw`Evaluating the integral from part (a) with a calculator gives a length of $10.355$.` },
  { id: "bq903-f1c", type: "frq", skill: "u9", topic: "9.3", calc: true, set: "bq903-s1", part: "(c)",
    prompt: String.raw`The portion of $C$ from $t = 0$ to $t = a$ has length $4$, where $0 < a < 3$. Find $a$.`,
    rows: [
      { name: "Value of a", earns: String.raw`$a = 1.701$, from $\displaystyle\int_0^a \sqrt{(2t)^2 + (2\cos t)^2}\,dt = 4$` },
    ],
    solution: String.raw`The length from $t = 0$ to $t = a$ is $\displaystyle\int_0^a \sqrt{(2t)^2 + (2\cos t)^2}\,dt$. Setting this equal to $4$ and solving with a calculator gives $a = 1.701$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq903", name: "Topic 9.3 Quiz: Arc Length of Parametric Curves", group: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
