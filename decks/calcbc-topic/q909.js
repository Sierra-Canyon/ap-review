// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq909-s1": { name: "Area between a cardioid and a circle", label: "Free response", intro: String.raw`The graphs of the polar curves $r = 2 + 2\sin\theta$ and $r = 3$ are shown. Let $R$ be the region that is inside the graph of $r = 2 + 2\sin\theta$ and outside the graph of $r = 3$.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-4.5, 4.5], y: [-1, 4.5], step: 1, width: 360, height: 260, xname: "x", yname: "y",
      paths: [{ x: (t) => (2 + 2 * Math.sin(t)) * Math.cos(t), y: (t) => (2 + 2 * Math.sin(t)) * Math.sin(t), from: 0, to: 2 * Math.PI },
              { x: (t) => 3 * Math.cos(t), y: (t) => 3 * Math.sin(t), from: 0, to: 2 * Math.PI, dash: true }],
      alt: "The cardioid r = 2 + 2 sin(theta) and the circle r = 3. The cardioid reaches the point (0, 4) at the top and passes through the origin at the bottom. The circle has radius 3 and crosses the cardioid at two points above the x-axis, at heights y = 1.5. The region inside the cardioid and outside the circle is the cap above those two points." }) }] }] },
};

const items = [
  { id: "bq909-001", type: "mcq", skill: "u9", topic: "9.9", calc: false, difficulty: "difficult",
    question: String.raw`The polar curves $r = 12\cos\theta$ and $r = 4\left(1 + \cos\theta\right)$ intersect at $\theta = \pm\dfrac{\pi}{3}$. What is the area of the region that lies inside both curves?`,
    choices: [String.raw`$20 \pi$`, String.raw`$36 \pi$`, String.raw`$24 \pi$`, String.raw`$8 \pi + 18 \sqrt{3}$`],
    why: [
      String.raw`By symmetry the area is twice the upper half: $2\left[\dfrac{1}{2}\displaystyle\int_0^{\pi/3} r_{\text{cardioid}}^{2}\,d\theta + \dfrac{1}{2}\displaystyle\int_{\pi/3}^{\pi/2} r_{\text{circle}}^{2}\,d\theta\right] = 20 \pi$. The cardioid is closer to the pole for $0 < \theta < \dfrac{\pi}{3}$ and the circle for $\dfrac{\pi}{3} < \theta < \dfrac{\pi}{2}$.`,
      String.raw`This is the area of the whole circle. Part of the circle lies outside the cardioid.`,
      String.raw`This is the area of the whole cardioid. Part of the cardioid lies outside the circle.`,
      String.raw`This is $\dfrac{1}{2}\displaystyle\int_{-\pi/3}^{\pi/3} r_{\text{cardioid}}^{2}\,d\theta$, the part of the region bounded by the cardioid only. It leaves out the two pieces bounded by the circle for $\dfrac{\pi}{3} < |\theta| < \dfrac{\pi}{2}$.`,
    ], answer: 0 },
  { id: "bq909-002", type: "mcq", skill: "u9", topic: "9.9", calc: false, difficulty: "difficult",
    question: String.raw`The polar curves $r = 2 - 2\cos\theta$ and $r = 2$ intersect at $\theta = \dfrac{\pi}{2}$ and $\theta = \dfrac{3\pi}{2}$. What is the area of the region that lies inside both curves?`,
    choices: [String.raw`$5\pi - 8$`, String.raw`$\frac{5\pi}{2} - 4$`, String.raw`$5\pi + 8$`, String.raw`$4\pi$`],
    why: [
      String.raw`For $-\dfrac{\pi}{2} \le \theta \le \dfrac{\pi}{2}$ the cardioid is closer to the pole, and for $\dfrac{\pi}{2} \le \theta \le \dfrac{3\pi}{2}$ the circle is. The area is $\dfrac{1}{2}\displaystyle\int_{-\pi/2}^{\pi/2} (2 - 2\cos\theta)^{2}\,d\theta + \dfrac{1}{2}\int_{\pi/2}^{3\pi/2} 2^{2}\,d\theta = (3\pi - 8) + 2\pi = 5\pi - 8$.`,
      String.raw`This takes only one of the two symmetric halves of the region, above or below the $x$-axis.`,
      String.raw`This swaps the curves, using the circle for $-\dfrac{\pi}{2} \le \theta \le \dfrac{\pi}{2}$ and the cardioid for $\dfrac{\pi}{2} \le \theta \le \dfrac{3\pi}{2}$. On each interval the curve closer to the pole bounds the common region.`,
      String.raw`This is the area of the whole circle $r = 2$. Part of the circle lies outside the cardioid.`,
    ], answer: 0 },
  { id: "bq909-003", type: "mcq", skill: "u9", topic: "9.9", calc: false, difficulty: "difficult",
    question: String.raw`In the first quadrant, the polar curves $r = 4\sin(2\theta)$ and $r = 2$ intersect at $\theta = \dfrac{\pi}{12}$ and $\theta = \dfrac{5\pi}{12}$. What is the area of the region in the first quadrant that is inside the first curve and outside the second?`,
    choices: [String.raw`$\frac{2\pi}{3} + \sqrt{3}$`, String.raw`$-\frac{2\pi}{3} - \sqrt{3}$`, String.raw`$\pi$`, String.raw`$2\pi - 3\sqrt{3}$`],
    why: [
      String.raw`For $\dfrac{\pi}{12} < \theta < \dfrac{5\pi}{12}$ the curve $r = 4\sin(2\theta)$ is farther from the pole, so the area is $\dfrac{1}{2}\displaystyle\int_{\pi/12}^{5\pi/12} \left(16\sin^{2}(2\theta) - 4\right)d\theta = \int_{\pi/12}^{5\pi/12} \left(2 - 4\cos 4\theta\right)d\theta = \dfrac{2\pi}{3} + \sqrt{3}$.`,
      String.raw`This subtracts in the wrong order and gives a negative area.`,
      String.raw`This uses the limits $0$ to $\dfrac{\pi}{2}$, the whole petal. Outside the intersection angles the petal is inside the circle, so those parts are not in the region.`,
      String.raw`This squares the difference $r_{1} - r_{2}$. The area uses $r_{1}^{2} - r_{2}^{2}$.`,
    ], answer: 0 },
  { id: "bq909-004", type: "mcq", skill: "u9", topic: "9.9", calc: false, difficulty: "moderate",
    question: String.raw`The polar curves $r = 18\cos\theta$ and $r = 6\left(1 + \cos\theta\right)$ intersect at $\theta = \pm\dfrac{\pi}{3}$. Which integral gives the area of the region inside the first curve and outside the second?`,
    choices: [String.raw`$\frac{1}{2}\int_{-\frac{\pi}{3}}^{\frac{\pi}{3}} \left[\left(18\cos\theta\right)^{2} - \left(6\left(1 + \cos\theta\right)\right)^{2}\right]d\theta$`, String.raw`$\frac{1}{2}\int_{-\frac{\pi}{3}}^{\frac{\pi}{3}} \left[\left(6\left(1 + \cos\theta\right)\right)^{2} - \left(18\cos\theta\right)^{2}\right]d\theta$`, String.raw`$\frac{1}{2}\int_{-\frac{\pi}{3}}^{\frac{\pi}{3}} \left(18\cos\theta - 6\left(1 + \cos\theta\right)\right)^{2}d\theta$`, String.raw`$\int_{-\frac{\pi}{3}}^{\frac{\pi}{3}} \left[\left(18\cos\theta\right)^{2} - \left(6\left(1 + \cos\theta\right)\right)^{2}\right]d\theta$`],
    why: [
      String.raw`On the interval from the first intersection to the second, the first curve is farther from the pole, so the area is $\dfrac{1}{2}\displaystyle\int \left(r_{\text{outer}}^{2} - r_{\text{inner}}^{2}\right)d\theta$ over that interval.`,
      String.raw`This subtracts in the wrong order. The curve that is farther from the pole on the interval comes first.`,
      String.raw`This squares the difference of the radii. The area uses the difference of the squares.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$.`,
    ], answer: 0 },
  { id: "bq909-005", type: "mcq", skill: "u9", topic: "9.9", calc: true, difficulty: "difficult",
    question: String.raw`The polar curves $r = 5\cos\theta$ and $r = 2 + \sin\theta$ intersect at two points with $-\dfrac{\pi}{2} < \theta < \dfrac{\pi}{2}$. To three decimal places, what is the area of the region inside the first curve and outside the second?`,
    choices: [String.raw`$14.393$`, String.raw`$5.780$`, String.raw`$28.786$`, String.raw`$4.283$`],
    why: [
      String.raw`The curves intersect at $\theta = -1.365$ and $\theta = 0.970$, and between these the first curve is farther from the pole. The area is $\dfrac{1}{2}\displaystyle\int_{-1.365}^{0.970} \left(5^{2}\cos^{2}\theta - \left(2 + \sin\theta\right)^{2}\right)d\theta = 14.393$.`,
      String.raw`This squares the difference of the radii. The area uses the difference of the squares.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$.`,
      String.raw`This uses the limits $0$ and $\dfrac{\pi}{2}$ instead of the intersection angles.`,
    ], answer: 0 },
  { id: "bq909-006", type: "mcq", skill: "u9", topic: "9.9", calc: true, difficulty: "difficult",
    question: String.raw`The polar curves $r = 3 + 4\sin\theta$ and $r = 4$ intersect at $\theta = \arcsin\dfrac{1}{4}$ and $\theta = \pi - \arcsin\dfrac{1}{4}$ in $0 \le \theta \le \pi$. To three decimal places, what is the area of the region in the upper half-plane that is inside the first curve and outside the second?`,
    choices: [String.raw`$26.493$`, String.raw`$52.985$`, String.raw`$25.571$`, String.raw`$6.054$`],
    why: [
      String.raw`Between the intersection angles $0.253$ and $2.889$ the first curve is farther from the pole, so the area is $\dfrac{1}{2}\displaystyle\int_{0.253}^{2.889} \left(\left(3 + 4\sin\theta\right)^{2} - 4^{2}\right)d\theta = 26.493$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$.`,
      String.raw`This uses the limits $0$ and $\pi$ instead of the intersection angles. Outside the intersection angles the circle is farther from the pole.`,
      String.raw`This squares the difference of the radii. The area uses the difference of the squares.`,
    ], answer: 0 },
  { id: "bq909-f1a", type: "frq", skill: "u9", topic: "9.9", calc: true, set: "bq909-s1", part: "(a)",
    prompt: String.raw`Find the two values of $\theta$ in $0 \le \theta \le \pi$ at which the graphs intersect.`,
    rows: [
      { name: "Intersection angles", earns: String.raw`$2 + 2\sin\theta = 3$ gives $\theta = \dfrac{\pi}{6}$ and $\theta = \dfrac{5\pi}{6}$` },
    ],
    solution: String.raw`At an intersection, $2 + 2\sin\theta = 3$, so $\sin\theta = \dfrac{1}{2}$. In $0 \le \theta \le \pi$, $\theta = \dfrac{\pi}{6}$ or $\theta = \dfrac{5\pi}{6}$.` },
  { id: "bq909-f1b", type: "frq", skill: "u9", topic: "9.9", calc: true, set: "bq909-s1", part: "(b)",
    prompt: String.raw`Write an integral expression for the area of $R$.`,
    rows: [
      { name: "Limits and constant", earns: String.raw`$\dfrac{1}{2}\displaystyle\int_{\pi/6}^{5\pi/6}$` },
      { name: "Integrand", earns: String.raw`$\left(2 + 2\sin\theta\right)^2 - 3^2$` },
    ],
    solution: String.raw`For $\dfrac{\pi}{6} \le \theta \le \dfrac{5\pi}{6}$, the cardioid is farther from the origin than the circle. The area is $\dfrac{1}{2}\displaystyle\int_{\pi/6}^{5\pi/6} \left[(2 + 2\sin\theta)^2 - 3^2\right]d\theta$.` },
  { id: "bq909-f1c", type: "frq", skill: "u9", topic: "9.9", calc: true, set: "bq909-s1", part: "(c)",
    prompt: String.raw`Find the area of $R$.`,
    rows: [
      { name: "Answer", earns: String.raw`$4.653$` },
    ],
    solution: String.raw`Evaluating the integral from part (b) gives an area of $\dfrac{9\sqrt{3}}{2} - \pi = 4.653$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq909", name: "Topic 9.9 Quiz: Area Between Two Polar Curves", group: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
