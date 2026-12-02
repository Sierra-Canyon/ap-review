// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq907-s1": { name: "Tangent lines to a polar curve", label: "Free response", intro: String.raw`A curve is given in polar coordinates by the equation below, for $0 \le \theta \le 2\pi$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$r = 1 + \sin\theta$$` }] }] },
};

const items = [
  { id: "bq907-001", type: "mcq", skill: "u9", topic: "9.7", calc: false, difficulty: "moderate",
    question: String.raw`A point has rectangular coordinates $\left(- 5 \sqrt{3}, -5\right)$. Which polar coordinates $(r, \theta)$ with $r > 0$ and $0 \le \theta < 2\pi$ represent the point?`,
    choices: [String.raw`$\left(10, \frac{7 \pi}{6}\right)$`, String.raw`$\left(10, \frac{\pi}{6}\right)$`, String.raw`$\left(100, \frac{7 \pi}{6}\right)$`, String.raw`$\left(10, \frac{13 \pi}{6}\right)$`],
    why: [
      String.raw`$r = \sqrt{x^{2} + y^{2}} = 10$. The point is in quadrant III, with reference angle $\dfrac{\pi}{6}$, so $\theta = \dfrac{7 \pi}{6}$.`,
      String.raw`This is $\arctan\dfrac{y}{x}$. The arctangent only returns angles between $-\dfrac{\pi}{2}$ and $\dfrac{\pi}{2}$, which are in quadrants I and IV, and this point is in a different quadrant.`,
      String.raw`This uses $r = x^{2} + y^{2}$, leaving out the square root.`,
      String.raw`This is the angle for the point on the opposite side of the pole. It gives $(-x, -y)$.`,
    ], answer: 0 },
  { id: "bq907-002", type: "mcq", skill: "u9", topic: "9.7", calc: false, difficulty: "moderate",
    question: String.raw`Which rectangular equation is equivalent to the polar equation $r = 8\sec\theta$?`,
    choices: [String.raw`$x = 8$`, String.raw`$y = 8$`, String.raw`$x^{2} + y^{2} = 64$`, String.raw`$x = \dfrac{1}{8}$`],
    why: [
      String.raw`$r = \dfrac{8}{\cos\theta}$, so $r\cos\theta = 8$, which is $x = 8$.`,
      String.raw`This uses $r\sin\theta = y$. The secant is $\dfrac{1}{\cos\theta}$, so $r\cos\theta = x$.`,
      String.raw`This is $r = 8$, which drops the secant.`,
      String.raw`This puts the $8$ in the denominator. $r\cos\theta = 8$ gives $x = 8$.`,
    ], answer: 0 },
  { id: "bq907-003", type: "mcq", skill: "u9", topic: "9.7", calc: false, difficulty: "difficult",
    question: String.raw`Which polar equation is equivalent to $y = 4x^{2}$ for $x \ne 0$?`,
    choices: [String.raw`$r = \dfrac{\sin\theta}{4\cos^{2}\theta}$`, String.raw`$r = \dfrac{4\sin\theta}{\cos^{2}\theta}$`, String.raw`$r = \dfrac{\sin\theta}{4\cos\theta}$`, String.raw`$r = 4\sin\theta\cos^{2}\theta$`],
    why: [
      String.raw`$r\sin\theta = 4r^{2}\cos^{2}\theta$. Dividing by $r$ gives $\sin\theta = 4r\cos^{2}\theta$, so $r = \dfrac{\sin\theta}{4\cos^{2}\theta}$.`,
      String.raw`This moves the factor $4$ to the numerator. It stays in the denominator.`,
      String.raw`This has $\cos\theta$ instead of $\cos^{2}\theta$. The $x^{2}$ becomes $r^{2}\cos^{2}\theta$.`,
      String.raw`This multiplies by $\cos^{2}\theta$ instead of dividing by it.`,
    ], answer: 0 },
  { id: "bq907-004", type: "mcq", skill: "u9", topic: "9.7", calc: false, difficulty: "easy",
    question: String.raw`A point has polar coordinates $\left(8, \dfrac{5 \pi}{6}\right)$. Which polar coordinates represent the same point?`,
    choices: [String.raw`$\left(-8, \frac{11 \pi}{6}\right)$`, String.raw`$\left(-8, \frac{5 \pi}{6}\right)$`, String.raw`$\left(-8, \frac{\pi}{3}\right)$`, String.raw`$\left(8, - \frac{5 \pi}{6}\right)$`],
    why: [
      String.raw`A negative $r$ with the angle increased by $\pi$ gives the same point, since $\left(-8\right)\cos\left(\dfrac{5 \pi}{6} + \pi\right) = 8\cos \dfrac{5 \pi}{6}$ and $\left(-8\right)\sin\left(\dfrac{5 \pi}{6} + \pi\right) = 8\sin \dfrac{5 \pi}{6}$.`,
      String.raw`This keeps the angle and changes only the sign of $r$, which reflects the point through the pole.`,
      String.raw`This subtracts $\dfrac{\pi}{2}$, a quarter turn, which does not return to the same ray or its opposite.`,
      String.raw`This reflects the point across the polar axis.`,
    ], answer: 0 },
  { id: "bq907-005", type: "mcq", skill: "u9", topic: "9.7", calc: false, difficulty: "moderate",
    question: String.raw`A polar curve is given by $r = 3 \cos \theta$. Which expression equals $\dfrac{dy}{d\theta}$?`,
    choices: [String.raw`$- 3 \sin^{2} \theta + 3 \cos^{2} \theta$`, String.raw`$- 3 \sin^{2} \theta$`, String.raw`$- 6 \sin \theta \cos \theta$`, String.raw`$3 \cos^{2} \theta$`],
    why: [
      String.raw`Since $y = r\sin\theta$, the product rule gives $\dfrac{dy}{d\theta} = \dfrac{dr}{d\theta}\sin\theta + r\cos\theta = - 3 \sin^{2} \theta + 3 \cos^{2} \theta$.`,
      String.raw`This leaves out the term $r\cos\theta$ from the product rule.`,
      String.raw`This is $\dfrac{dx}{d\theta}$, the derivative of $r\cos\theta$, not of $r\sin\theta$.`,
      String.raw`This differentiates only $\sin\theta$ and treats $r$ as constant.`,
    ], answer: 0 },
  { id: "bq907-006", type: "mcq", skill: "u9", topic: "9.7", calc: false, difficulty: "difficult",
    question: String.raw`For the polar curve $r = 6\left(1 - \cos\theta\right)$ with $0 < \theta < \pi$, at what value of $\theta$ does the curve have a vertical tangent line?`,
    choices: [String.raw`$\theta = \frac{\pi}{3}$`, String.raw`$\theta = \frac{2 \pi}{3}$`, String.raw`$\theta = \frac{\pi}{2}$`, String.raw`$\theta = \frac{\pi}{6}$`],
    why: [
      String.raw`$x = r\cos\theta$, and $\dfrac{dx}{d\theta} = 6\sin\theta\left(2\cos\theta - 1\right)$ is zero on the interval when $\cos\theta = \dfrac{1}{2}$, so $\theta = \dfrac{\pi}{3}$.`,
      String.raw`This is where the tangent line is horizontal. A vertical tangent line needs $\dfrac{dx}{d\theta} = 0$.`,
      String.raw`This is where $\cos\theta = 0$. The factor that makes the derivative zero is not $\cos\theta$.`,
      String.raw`This solves $\sin\theta = \dfrac{1}{2}$. The equation to solve involves $\cos\theta$.`,
    ], answer: 0 },
  { id: "bq907-f1a", type: "frq", skill: "u9", topic: "9.7", calc: false, set: "bq907-s1", part: "(a)",
    prompt: String.raw`Find $\dfrac{dy}{dx}$ at the point on the curve where $\theta = \pi$.`,
    rows: [
      { name: "Derivatives with respect to theta", earns: String.raw`Uses $x = r\cos\theta$ and $y = r\sin\theta$ to get $\dfrac{dx}{d\theta} = \cos^2\theta - (1 + \sin\theta)\sin\theta$ and $\dfrac{dy}{d\theta} = \cos\theta + 2\sin\theta\cos\theta$` },
      { name: "Slope", earns: String.raw`$\dfrac{dy}{dx}\Big|_{\theta = \pi} = \dfrac{-1}{1} = -1$` },
    ],
    solution: String.raw`$x = (1 + \sin\theta)\cos\theta$ and $y = (1 + \sin\theta)\sin\theta$. Then $\dfrac{dx}{d\theta} = \cos^2\theta - (1 + \sin\theta)\sin\theta$ and $\dfrac{dy}{d\theta} = \cos\theta\sin\theta + (1 + \sin\theta)\cos\theta = \cos\theta(1 + 2\sin\theta)$. At $\theta = \pi$, $\dfrac{dx}{d\theta} = 1 - 0 = 1$ and $\dfrac{dy}{d\theta} = (-1)(1) = -1$, so $\dfrac{dy}{dx} = -1$.` },
  { id: "bq907-f1b", type: "frq", skill: "u9", topic: "9.7", calc: false, set: "bq907-s1", part: "(b)",
    prompt: String.raw`Show that the curve has a vertical tangent line at the point where $\theta = \dfrac{\pi}{6}$.`,
    rows: [
      { name: "Vertical tangent", earns: String.raw`At $\theta = \dfrac{\pi}{6}$, $\dfrac{dx}{d\theta} = 0$ and $\dfrac{dy}{d\theta} = \sqrt{3} \ne 0$.` },
    ],
    solution: String.raw`$\dfrac{dx}{d\theta} = \cos^2\theta - \sin\theta - \sin^2\theta = (1 - 2\sin\theta)(1 + \sin\theta)$. At $\theta = \dfrac{\pi}{6}$, $\sin\theta = \dfrac{1}{2}$, so $\dfrac{dx}{d\theta} = 0$. Also $\dfrac{dy}{d\theta} = \cos\dfrac{\pi}{6}\left(1 + 2 \cdot \dfrac{1}{2}\right) = \sqrt{3} \ne 0$. The tangent line is vertical at $\theta = \dfrac{\pi}{6}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq907", name: "Topic 9.7 Quiz: Polar Coordinates and Derivatives", group: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
