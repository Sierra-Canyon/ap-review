// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq908-s1": { name: "Area of a polar region", label: "Free response", intro: String.raw`Let $R$ be the region in the first quadrant bounded by the $x$-axis, the $y$-axis, and the polar curve below, for $0 \le \theta \le \dfrac{\pi}{2}$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$r = 2 + \sin(2\theta)$$` }] }] },
};

const items = [
  { id: "bq908-001", type: "mcq", skill: "u9", topic: "9.8", calc: false, difficulty: "easy",
    question: String.raw`Which integral gives the area of the region bounded by the polar curve $r = 4 \sin \theta + 2$ and the rays $\theta = 0$ and $\theta = 1$?`,
    choices: [String.raw`$\frac{1}{2}\int_{0}^{1} \left(4 \sin \theta + 2\right)^{2}\,d\theta$`, String.raw`$\int_{0}^{1} \left(4 \sin \theta + 2\right)^{2}\,d\theta$`, String.raw`$\frac{1}{2}\int_{0}^{1} \left(4 \sin \theta + 2\right)d\theta$`, String.raw`$\frac{1}{2}\left(\int_{0}^{1} \left(4 \sin \theta + 2\right)d\theta\right)^{2}$`],
    why: [
      String.raw`The area of a polar region is $\dfrac{1}{2}\displaystyle\int_{\alpha}^{\beta} r^{2}\,d\theta$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$. The area of a thin sector is $\dfrac{1}{2}r^{2}\,d\theta$.`,
      String.raw`This does not square $r$. The area element is $\dfrac{1}{2}r^{2}\,d\theta$.`,
      String.raw`This squares the integral. The square goes inside the integral, on $r$.`,
    ], answer: 0 },
  { id: "bq908-002", type: "mcq", skill: "u9", topic: "9.8", calc: false, difficulty: "easy",
    question: String.raw`What is the area of the region bounded by the polar curve $r = 7$ and the rays $\theta = 0$ and $\theta = \dfrac{\pi}{3}$?`,
    choices: [String.raw`$\frac{49 \pi}{6}$`, String.raw`$\frac{49 \pi}{3}$`, String.raw`$\frac{7 \pi}{6}$`, String.raw`$\frac{7 \pi}{3}$`],
    why: [
      String.raw`$\dfrac{1}{2}\displaystyle\int_{0}^{\frac{\pi}{3}} 49\,d\theta = \dfrac{49}{2}\left(\dfrac{\pi}{3}\right) = \dfrac{49 \pi}{6}$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$.`,
      String.raw`This does not square the radius.`,
      String.raw`This is the arc length of the circle, $r\theta$, not the area of the sector.`,
    ], answer: 0 },
  { id: "bq908-003", type: "mcq", skill: "u9", topic: "9.8", calc: false, difficulty: "moderate",
    question: String.raw`What is the area of the region enclosed by the polar curve $r = 4\cos\theta$?`,
    choices: [String.raw`$4 \pi$`, String.raw`$16 \pi$`, String.raw`$8 \pi$`, String.raw`$4$`],
    why: [
      String.raw`The curve is traced once for $- \dfrac{\pi}{2} \le \theta \le \dfrac{\pi}{2}$, so the area is $\dfrac{1}{2}\displaystyle\int_{- \frac{\pi}{2}}^{\frac{\pi}{2}} 16\cos^{2}\theta\,d\theta = 4 \pi$.`,
      String.raw`This is the area of a circle of radius $4$. The greatest value of $r$ is $4$, which is the diameter, so the radius is $2$.`,
      String.raw`This integrates over $0$ to $2\pi$, which traces the circle twice.`,
      String.raw`This does not square $r$.`,
    ], answer: 0 },
  { id: "bq908-004", type: "mcq", skill: "u9", topic: "9.8", calc: false, difficulty: "difficult",
    question: String.raw`What is the area of the region bounded by the polar curve $r = 4 \cos \theta + 3$ and the rays $\theta = 0$ and $\theta = \dfrac{\pi}{2}$?`,
    choices: [String.raw`$12 + \frac{17 \pi}{4}$`, String.raw`$\frac{17 \pi}{4}$`, String.raw`$24 + \frac{17 \pi}{2}$`, String.raw`$\frac{9 \pi}{4}$`],
    why: [
      String.raw`$\dfrac{1}{2}\displaystyle\int_0^{\pi/2} \left(4 \cos \theta + 3\right)^{2}d\theta = \dfrac{1}{2}\displaystyle\int_0^{\pi/2} \left(9 + 24\cos\theta + 16\cos^{2}\theta\right)d\theta = 12 + \dfrac{17 \pi}{4}$.`,
      String.raw`This squares the terms of $r$ separately and leaves out the middle term $2ab\sin\theta$ or $2ab\cos\theta$ of the square.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$.`,
      String.raw`This treats $r$ as constant at its value at the end of the interval and finds the area of a circular sector.`,
    ], answer: 0 },
  { id: "bq908-005", type: "mcq", skill: "u9", topic: "9.8", calc: false, difficulty: "moderate",
    question: String.raw`What is the area of one petal of the rose $r = 3\sin(5\theta)$?`,
    choices: [String.raw`$\frac{9 \pi}{20}$`, String.raw`$\frac{9 \pi}{4}$`, String.raw`$\frac{9 \pi}{10}$`, String.raw`$\frac{9 \pi}{40}$`],
    why: [
      String.raw`One petal is traced for $0 \le \theta \le \dfrac{\pi}{5}$, so its area is $\dfrac{1}{2}\displaystyle\int_{0}^{\frac{\pi}{5}} 9\sin^{2}(5\theta)\,d\theta = \dfrac{9 \pi}{20}$.`,
      String.raw`This is the area of $5$ petals, not one.`,
      String.raw`This integrates over twice the interval, which includes a second petal.`,
      String.raw`This integrates over half of the interval of one petal.`,
    ], answer: 0 },
  { id: "bq908-006", type: "mcq", skill: "u9", topic: "9.8", calc: false, difficulty: "difficult",
    question: String.raw`What is the total area enclosed by the rose $r = 3\cos(3\theta)$?`,
    choices: [String.raw`$\frac{9 \pi}{4}$`, String.raw`$\frac{9 \pi}{2}$`, String.raw`$\frac{3 \pi}{4}$`, String.raw`$9 \pi$`],
    why: [
      String.raw`The rose has $3$ petals, each of area $\dfrac{3 \pi}{4}$, so the total is $3\cdot \dfrac{3 \pi}{4} = \dfrac{9 \pi}{4}$.`,
      String.raw`This integrates over $0$ to $2\pi$, which traces every petal twice.`,
      String.raw`This is the area of one petal, not the whole rose.`,
      String.raw`This is the area of a circle of radius $3$. The petals are inside that circle but do not fill it.`,
    ], answer: 0 },
  { id: "bq908-f1a", type: "frq", skill: "u9", topic: "9.8", calc: false, set: "bq908-s1", part: "(a)",
    prompt: String.raw`Write an integral expression for the area of $R$.`,
    rows: [
      { name: "Integral", earns: String.raw`$\dfrac{1}{2}\displaystyle\int_0^{\pi/2} \left(2 + \sin(2\theta)\right)^2\,d\theta$` },
    ],
    solution: String.raw`The area of a polar region is $\dfrac{1}{2}\displaystyle\int_{\alpha}^{\beta} r^2\,d\theta$. Here $\alpha = 0$ and $\beta = \dfrac{\pi}{2}$, so the area of $R$ is $\dfrac{1}{2}\displaystyle\int_0^{\pi/2} \left(2 + \sin(2\theta)\right)^2\,d\theta$.` },
  { id: "bq908-f1b", type: "frq", skill: "u9", topic: "9.8", calc: false, set: "bq908-s1", part: "(b)",
    prompt: String.raw`Find the area of $R$.`,
    rows: [
      { name: "Antiderivative", earns: String.raw`Expands the square and uses $\sin^2(2\theta) = \dfrac{1 - \cos(4\theta)}{2}$ to find an antiderivative of $4 + 4\sin(2\theta) + \sin^2(2\theta)$` },
      { name: "Area", earns: String.raw`$2 + \dfrac{9\pi}{8}$` },
    ],
    solution: String.raw`$\left(2 + \sin(2\theta)\right)^2 = 4 + 4\sin(2\theta) + \dfrac{1 - \cos(4\theta)}{2}$. An antiderivative is $4\theta - 2\cos(2\theta) + \dfrac{\theta}{2} - \dfrac{\sin(4\theta)}{8}$. Evaluating from $0$ to $\dfrac{\pi}{2}$ gives $\left(2\pi + 2 + \dfrac{\pi}{4}\right) - (-2) = \dfrac{9\pi}{4} + 4$. The area is $\dfrac{1}{2}\left(\dfrac{9\pi}{4} + 4\right) = 2 + \dfrac{9\pi}{8}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq908", name: "Topic 9.8 Quiz: Area of a Polar Region", group: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
