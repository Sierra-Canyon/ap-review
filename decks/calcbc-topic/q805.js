// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq805-s1": { name: "A region bounded by a parabola and a line", label: "Free response", intro: String.raw`Let $R$ be the region bounded by the graphs of $x = y^2 - 4$ and $x + y = 2$, as shown in the figure.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-5, 6], y: [-4, 3], step: 1, paths: [{ x: (t) => t * t - 4, y: (t) => t, from: -3.3, to: 2.3 }], segments: [[5.3, -3.3, -0.3, 2.3]], dots: [[5, -3, "closed"], [0, 2, "closed"]], labels: [[0, -1, "R"]], xname: "x", yname: "y", alt: "Graph of the parabola x = y squared minus 4, which opens to the right with vertex at (-4, 0), and the line x + y = 2. They cross at the points (5, -3) and (0, 2). The region R lies between the parabola on the left and the line on the right." }) }] }] },
};

const items = [
  { id: "bq805-001", type: "mcq", skill: "u8", topic: "8.5", calc: false, difficulty: "easy",
    question: String.raw`What is the area of the region in the first quadrant bounded by the graph of $y = 2\sqrt{x}$, the $y$-axis, and the line $y = 2$?`,
    choices: [String.raw`$\frac{2}{3}$`, String.raw`$\frac{4}{3}$`, String.raw`$1$`, String.raw`$\frac{1}{12}$`],
    why: [
      String.raw`Solving $y = 2\sqrt{x}$ for $x$ gives $x = \dfrac{y^{2}}{4}$. Strips run from the $y$-axis to the curve for $0 \le y \le 2$, so the area is $\displaystyle\int_0^{2} \dfrac{y^{2}}{4}\,dy = \dfrac{2^{3}}{12} = \frac{2}{3}$.`,
      String.raw`This is $\displaystyle\int_0^{1} 2\sqrt{x}\,dx$, the area below the curve and above the $x$-axis. The region is between the curve and the $y$-axis.`,
      String.raw`This solves $y = 2\sqrt{x}$ as $x = \dfrac{y}{2}$, dividing by $2$ without squaring. Squaring both sides gives $y^{2} = 4x$, so $x = \dfrac{y^{2}}{4}$.`,
      String.raw`This uses the $x$-value of the corner, $1$, as the upper limit of an integral in $y$. The $y$-limits are $0$ and $2$.`,
    ], answer: 0 },
  { id: "bq805-002", type: "mcq", skill: "u8", topic: "8.5", calc: false, difficulty: "moderate",
    question: String.raw`Let $R$ be the region bounded by the graph of $y = \ln x$, the $x$-axis, and the vertical line $x = e^{3}$. Which of the following gives the area of $R$?`,
    choices: [String.raw`$\displaystyle\int_{0}^{3} \left(e^{3} - e^{y}\right)dy$`, String.raw`$\displaystyle\int_{0}^{3} \left(e^{y} - e^{3}\right)dy$`, String.raw`$\displaystyle\int_{1}^{e^{3}} \left(e^{3} - e^{y}\right)dy$`, String.raw`$\displaystyle\int_{0}^{3} \left(e^{y} - 0\right)dy$`],
    why: [
      String.raw`In terms of $y$, the curve is $x = e^{y}$. For each $y$ from $0$ to $3$, a horizontal strip runs from the curve, $x = e^{y}$, on the left to the line $x = e^{3}$ on the right, so the integrand is right minus left, $e^{3} - e^{y}$.`,
      String.raw`This is left minus right, so its value is negative.`,
      String.raw`These limits are $x$-values. In an integral with respect to $y$, the limits are the $y$-values $0$ and $3$.`,
      String.raw`This is the region between the $y$-axis and the curve, to the left of $x = e^{y}$, not the region between the curve and the line $x = e^{3}$.`,
    ], answer: 0 },
  { id: "bq805-003", type: "mcq", skill: "u8", topic: "8.5", calc: false, difficulty: "difficult",
    question: String.raw`What is the area of the region bounded by the graph of $y = \sqrt{x}$, the line $y = 6 - x$, and the $x$-axis?`,
    choices: [String.raw`$\frac{22}{3}$`, String.raw`$\frac{16}{3}$`, String.raw`$\frac{32}{3}$`, String.raw`$- \frac{16}{3}$`],
    why: [
      String.raw`In terms of $y$, the curve is $x = y^{2}$ and the line is $x = 6 - y$. They meet where $y^{2} = 6 - y$, at $y = 2$ (the point $(4, 2)$). Each horizontal strip runs from $x = y^{2}$ to $x = 6 - y$, so the area is $\displaystyle\int_0^{2} \left(6 - y - y^{2}\right)dy = \frac{22}{3}$.`,
      String.raw`This is $\displaystyle\int_0^{4} \sqrt{x}\,dx$, the part of the region for $0 \le x \le 4$ only. It leaves out the triangle under the line for $4 \le x \le 6$.`,
      String.raw`This is $\displaystyle\int_0^{4} \left(6 - x - \sqrt{x}\right)dx$, the region between the curve and the line above the curve, which is not the region bounded by the $x$-axis.`,
      String.raw`This integrates $\left(6 - y - y^{2}\right)dy$ from $0$ to $4$, the $x$-coordinate of the intersection point. The limits in $y$ are $0$ and $2$.`,
    ], answer: 0 },
  { id: "bq805-m1", type: "mcq", skill: "u8", topic: "8.5", calc: false, difficulty: "easy", question: String.raw`What is the area of the region enclosed by the graphs of $x = y^2$ and $x = 8 - y^2$?`,
    choices: [String.raw`$\dfrac{64}{3}$`, String.raw`$\dfrac{32}{3}$`, String.raw`$\dfrac{80}{3}$`, String.raw`$-\dfrac{64}{3}$`],
    why: [
      String.raw`The graphs meet where $y^2 = 8 - y^2$, so $y = \pm 2$. For $-2 \le y \le 2$ the graph of $x = 8 - y^2$ is to the right, so the area is $\displaystyle\int_{-2}^{2}\left(8 - 2y^2\right)dy = 2\left(16 - \dfrac{16}{3}\right) = \dfrac{64}{3}$.`,
      String.raw`This integrates only from $y = 0$ to $y = 2$, which is half of the region.`,
      String.raw`This is $\displaystyle\int_{-2}^{2}\left(8 - y^2\right)dy$, the area between $x = 8 - y^2$ and the $y$-axis. The left boundary $x = y^2$ is not subtracted.`,
      String.raw`These limits, $y = \pm 4$, use the $x$-coordinate of the intersection points. The limits of an integral with respect to $y$ are the $y$-coordinates, $\pm 2$.`,
    ], answer: 0 },
  { id: "bq805-m2", type: "mcq", skill: "u8", topic: "8.5", calc: false, difficulty: "difficult", question: String.raw`Let $R$ be the region in the first quadrant bounded by the graph of $y = e^{x}$, the $y$-axis, and the line $y = e^{2}$. What is the area of $R$?`,
    choices: [String.raw`$e^{2} + 1$`, String.raw`$e^{2} - 1$`, String.raw`$e^{2}$`, String.raw`$2$`],
    why: [
      String.raw`The region lies above the curve and to the right of the $y$-axis. In terms of $y$ the curve is $x = \ln y$, so $R$ has area $\displaystyle\int_{1}^{e^{2}} \ln y\,dy = \Big[y\ln y - y\Big]_{1}^{e^{2}} = \left(2e^{2} - e^{2}\right) - (0 - 1) = e^{2} + 1$.`,
      String.raw`This is $\displaystyle\int_0^2 e^{x}\,dx$, the area under the curve. The region $R$ is above the curve.`,
      String.raw`This evaluates the antiderivative $y \ln y - y$ at $e^{2}$ and omits the value $-1$ at the lower limit $y = 1$.`,
      String.raw`This uses $\dfrac{(\ln y)^2}{2}$ as an antiderivative of $\ln y$. Its derivative is $\dfrac{\ln y}{y}$.`,
    ], answer: 0 },
  { id: "bq805-m3", type: "mcq", skill: "u8", topic: "8.5", calc: false, difficulty: "difficult", question: String.raw`What is the area of the region in the first quadrant bounded by the graphs of $y = x^2$ and $y = 10 - 3x$ and the $x$-axis?`,
    choices: [String.raw`$\dfrac{16}{3}$`, String.raw`$\dfrac{8}{3}$`, String.raw`$\dfrac{34}{3}$`, String.raw`$\dfrac{32}{3}$`],
    why: [
      String.raw`The graphs meet at $(2, 4)$. In terms of $y$, the parabola is $x = \sqrt{y}$ and the line is $x = \dfrac{10 - y}{3}$. For $0 \le y \le 4$ the line is on the right, so the area is $\displaystyle\int_0^4 \left(\dfrac{10 - y}{3} - \sqrt{y}\right)dy = \dfrac{32}{3} - \dfrac{16}{3} = \dfrac{16}{3}$.`,
      String.raw`This is $\displaystyle\int_0^2 x^2\,dx$, the area under the parabola alone. The region also extends under the line for $x > 2$.`,
      String.raw`This is $\displaystyle\int_0^2 \left(10 - 3x - x^2\right)dx$, the region between the line and the parabola, bounded on the left by the $y$-axis instead of the $x$-axis.`,
      String.raw`This is $\displaystyle\int_0^4 \dfrac{10 - y}{3}\,dy$, the area between the $y$-axis and the line. The parabola is not subtracted.`,
    ], answer: 0 },
  { id: "bq805-f1a", type: "frq", skill: "u8", topic: "8.5", calc: false, set: "bq805-s1", part: "(a)", prompt: String.raw`Find the $y$-coordinates of the points of intersection of the two graphs.`,
    rows: [{ name: "Intersection", earns: String.raw`$y = -3$ and $y = 2$` }],
    solution: String.raw`Substituting $x = 2 - y$ into $x = y^2 - 4$ gives $y^2 - 4 = 2 - y$, so $y^2 + y - 6 = (y + 3)(y - 2) = 0$. The $y$-coordinates are $y = -3$ and $y = 2$.` },
  { id: "bq805-f1b", type: "frq", skill: "u8", topic: "8.5", calc: false, set: "bq805-s1", part: "(b)", prompt: String.raw`Write an expression involving one integral with respect to $y$ that gives the area of $R$.`,
    rows: [{ name: "Integrand", earns: String.raw`$(2 - y) - (y^2 - 4)$` }, { name: "Limits", earns: String.raw`Lower limit $-3$ and upper limit $2$` }],
    solution: String.raw`For $-3 \le y \le 2$, the line $x = 2 - y$ is to the right of the parabola $x = y^2 - 4$. The area of $R$ is $$\displaystyle\int_{-3}^{2}\left[(2 - y) - (y^2 - 4)\right]dy.$$` },
  { id: "bq805-f1c", type: "frq", skill: "u8", topic: "8.5", calc: false, set: "bq805-s1", part: "(c)", prompt: String.raw`Find the area of $R$.`,
    rows: [{ name: "Answer", earns: String.raw`$\dfrac{125}{6}$` }],
    solution: String.raw`$\displaystyle\int_{-3}^{2}\left(6 - y - y^2\right)dy = \left[6y - \dfrac{y^2}{2} - \dfrac{y^3}{3}\right]_{-3}^{2} = \left(12 - 2 - \dfrac{8}{3}\right) - \left(-18 - \dfrac{9}{2} + 9\right) = \dfrac{22}{3} + \dfrac{27}{2} = \dfrac{125}{6}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq805", name: "Topic 8.5 Quiz: Area with Functions of y", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
