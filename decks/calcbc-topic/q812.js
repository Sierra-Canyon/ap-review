// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq812-s1": { name: "Washers about a horizontal line", label: "Free response", intro: String.raw`Let $R$ be the region in the first quadrant bounded by the graphs of $y = e^{x}$ and $y = 3 - x$ and the $y$-axis. Region $R$ is revolved about the line $y = -1$ to form a solid.`, sources: [] },
};

const items = [
  { id: "bq812-001", type: "mcq", skill: "u8", topic: "8.12", calc: false, difficulty: "difficult",
    question: String.raw`The region bounded by the graph of $y = \sqrt{x}$, the $x$-axis, and the line $x = 4$ is revolved about the line $x = -1$. What is the volume of the solid generated?`,
    choices: [String.raw`$\frac{544 \pi}{15}$`, String.raw`$\frac{224 \pi}{15}$`, String.raw`$\frac{256 \pi}{15}$`, String.raw`$\frac{128 \pi}{5}$`],
    why: [
      String.raw`Use horizontal washers. In terms of $y$, the curve is $x = y^{2}$, and for $0 \le y \le 2$ the region runs from $x = y^{2}$ to $x = 4$. Measured from $x = -1$, the outer radius is $4 + 1 = 5$ and the inner radius is $y^{2} + 1$. The volume is $\pi\displaystyle\int_0^2 \left(25 - \left(y^{2} + 1\right)^{2}\right)dy = \frac{544 \pi}{15}$.`,
      String.raw`This uses radii $4 - 1$ and $y^{2} - 1$, the distances to the line $x = 1$. The axis $x = -1$ is to the left of the region, so $1$ is added to each $x$-value.`,
      String.raw`This squares the difference of the radii, $(R - r)^{2} = \left(4 - y^{2}\right)^{2}$, instead of subtracting their squares.`,
      String.raw`This is the volume for revolving the region about the $y$-axis, with radii $4$ and $y^{2}$.`,
    ], answer: 0 },
  { id: "bq812-002", type: "mcq", skill: "u8", topic: "8.12", calc: false, difficulty: "moderate",
    question: String.raw`The region enclosed by the graphs of $y = 2\sqrt{x}$ and $y = x$ is revolved about the line $y = 6$. What is the volume of the solid generated?`,
    choices: [String.raw`$\frac{64 \pi}{3}$`, String.raw`$\frac{128 \pi}{3}$`, String.raw`$\frac{32 \pi}{3}$`, String.raw`$\frac{32 \pi}{15}$`],
    why: [
      String.raw`The graphs meet at $x = 0$ and $x = 4$, with $2\sqrt{x}$ on top. The line $y = 6$ is above the region, so the lower curve $y = x$ is farther from it. The outer radius is $6 - x$ and the inner radius is $6 - 2\sqrt{x}$, and the volume is $\pi\displaystyle\int_0^4 \left((6 - x)^{2} - \left(6 - 2\sqrt{x}\right)^{2}\right)dx = \frac{64 \pi}{3}$.`,
      String.raw`This uses radii $6 + 2\sqrt{x}$ and $6 + x$, the distances to the line $y = -6$. The line $y = 6$ is above the region, so each radius is $6$ minus the curve.`,
      String.raw`This is the volume for revolving the region about the $x$-axis, with radii $2\sqrt{x}$ and $x$.`,
      String.raw`This squares the difference of the radii, $(R - r)^{2}$, instead of subtracting their squares.`,
    ], answer: 0 },
  { id: "bq812-003", type: "mcq", skill: "u8", topic: "8.12", calc: false, difficulty: "difficult",
    question: String.raw`The region bounded by the graph of $y = \sqrt{x}$, the $x$-axis, and the line $x = 4$ is revolved about the line $x = -2$. What is the volume of the solid generated?`,
    choices: [String.raw`$\frac{704 \pi}{15}$`, String.raw`$\frac{64 \pi}{15}$`, String.raw`$\frac{256 \pi}{15}$`, String.raw`$\frac{128 \pi}{5}$`],
    why: [
      String.raw`Use horizontal washers. In terms of $y$, the curve is $x = y^{2}$, and for $0 \le y \le 2$ the region runs from $x = y^{2}$ to $x = 4$. Measured from $x = -2$, the outer radius is $4 + 2 = 6$ and the inner radius is $y^{2} + 2$. The volume is $\pi\displaystyle\int_0^2 \left(36 - \left(y^{2} + 2\right)^{2}\right)dy = \frac{704 \pi}{15}$.`,
      String.raw`This uses radii $4 - 2$ and $y^{2} - 2$, the distances to the line $x = 2$. The axis $x = -2$ is to the left of the region, so $2$ is added to each $x$-value.`,
      String.raw`This squares the difference of the radii, $(R - r)^{2} = \left(4 - y^{2}\right)^{2}$, instead of subtracting their squares.`,
      String.raw`This is the volume for revolving the region about the $y$-axis, with radii $4$ and $y^{2}$.`,
    ], answer: 0 },
  { id: "bq812-m1", type: "mcq", skill: "u8", topic: "8.12", calc: false, difficulty: "moderate", question: String.raw`The region enclosed by the graphs of $y = x$ and $y = x^2$ is revolved about the line $y = -1$. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{7\pi}{15}$`, String.raw`$\dfrac{2\pi}{15}$`, String.raw`$-\dfrac{\pi}{5}$`, String.raw`$\dfrac{32\pi}{15}$`],
    why: [
      String.raw`The distance from the line $y = -1$ to the graph of $y = x$ is $x + 1$ and to $y = x^2$ is $x^2 + 1$. So $V = \pi\displaystyle\int_0^1\left[(x + 1)^2 - \left(x^2 + 1\right)^2\right]dx = \pi\int_0^1\left(2x - x^2 - x^4\right)dx = \pi\left(1 - \dfrac{1}{3} - \dfrac{1}{5}\right) = \dfrac{7\pi}{15}$.`,
      String.raw`This is $\pi\displaystyle\int_0^1\left(x^2 - x^4\right)dx$, the volume when the region is revolved about the $x$-axis. The radii are measured from $y = -1$.`,
      String.raw`This measures each radius as $x - 1$ and $x^2 - 1$, subtracting $1$ instead of adding $1$.`,
      String.raw`This uses $x + 1$ as the outer radius but keeps $x^2$ as the inner radius. The inner radius is $x^2 + 1$.`,
    ], answer: 0 },
  { id: "bq812-m2", type: "mcq", skill: "u8", topic: "8.12", calc: false, difficulty: "difficult", question: String.raw`The region in the first quadrant enclosed by the graphs of $y = x$ and $y = x^2$ is revolved about the line $x = 3$. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{5\pi}{6}$`, String.raw`$\dfrac{\pi}{6}$`, String.raw`$-\dfrac{5\pi}{6}$`, String.raw`$\dfrac{7\pi}{6}$`],
    why: [
      String.raw`In terms of $y$, the region lies between $x = y$ and $x = \sqrt{y}$ for $0 \le y \le 1$. The distance from $x = 3$ is $3 - y$ for the farther boundary and $3 - \sqrt{y}$ for the nearer one. So $V = \pi\displaystyle\int_0^1\left[(3 - y)^2 - \left(3 - \sqrt{y}\right)^2\right]dy = \pi\int_0^1\left(6\sqrt{y} - 7y + y^2\right)dy = \pi\left(4 - \dfrac{7}{2} + \dfrac{1}{3}\right) = \dfrac{5\pi}{6}$.`,
      String.raw`This is $\pi\displaystyle\int_0^1\left(y - y^2\right)dy$, which uses the distances $\sqrt{y}$ and $y$ from the $y$-axis. The axis of revolution is $x = 3$.`,
      String.raw`This takes $3 - \sqrt{y}$ as the outer radius and $3 - y$ as the inner radius, so the result is negative.`,
      String.raw`This measures the radii from the line $x = -3$, using $3 + \sqrt{y}$ and $3 + y$. The axis of revolution is $x = 3$.`,
    ], answer: 0 },
  { id: "bq812-m3", type: "mcq", skill: "u8", topic: "8.12", calc: false, difficulty: "difficult", question: String.raw`The region enclosed by the graphs of $y = x^2$ and $y = 8 - x^2$ is revolved about the line $y = 10$. What is the volume of the solid generated?`,
    choices: [String.raw`$256\pi$`, String.raw`$\dfrac{512\pi}{3}$`, String.raw`$-256\pi$`, String.raw`$\dfrac{368\pi}{3}$`],
    why: [
      String.raw`The graphs meet where $x^2 = 8 - x^2$, so $x = \pm 2$. The distance from $y = 10$ is $10 - x^2$ to the lower graph, which is the outer radius, and $10 - \left(8 - x^2\right) = 2 + x^2$ to the upper graph, which is the inner radius. So $V = \pi\displaystyle\int_{-2}^{2}\left[\left(10 - x^2\right)^2 - \left(2 + x^2\right)^2\right]dx = \pi\int_{-2}^{2}\left(96 - 24x^2\right)dx = \pi\Big[96x - 8x^3\Big]_{-2}^{2} = 256\pi$.`,
      String.raw`This is $\pi\displaystyle\int_{-2}^{2}\left[\left(8 - x^2\right)^2 - x^4\right]dx$, the volume when the region is revolved about the $x$-axis. The radii are measured from $y = 10$.`,
      String.raw`This takes $2 + x^2$ as the outer radius and $10 - x^2$ as the inner radius, so the result is negative.`,
      String.raw`This uses $8 - x^2$, the height of the upper graph, as the inner radius. The inner radius is the distance from $y = 10$, which is $2 + x^2$.`,
    ], answer: 0 },
  { id: "bq812-f1a", type: "frq", skill: "u8", topic: "8.12", calc: true, set: "bq812-s1", part: "(a)", prompt: String.raw`Find the $x$-coordinate of the point where the graphs of $y = e^{x}$ and $y = 3 - x$ intersect.`,
    rows: [{ name: "Intersection", earns: String.raw`$x = 0.792$` }],
    solution: String.raw`Solving $e^{x} = 3 - x$ with a calculator gives $x = 0.792$. Let $A = 0.792$ denote this value.` },
  { id: "bq812-f1b", type: "frq", skill: "u8", topic: "8.12", calc: true, set: "bq812-s1", part: "(b)", prompt: String.raw`Find the volume of the solid.`,
    rows: [{ name: "Limits and constant", earns: String.raw`$\pi\displaystyle\int_0^{0.792}$` }, { name: "Integrand", earns: String.raw`$(3 - x + 1)^2 - \left(e^{x} + 1\right)^2$` }, { name: "Answer", earns: String.raw`$16.285$` }],
    solution: String.raw`For $0 \le x \le A$, the line $y = 3 - x$ is above the graph of $y = e^{x}$. The distance from the line $y = -1$ is $4 - x$ to the line, which is the outer radius, and $e^{x} + 1$ to the exponential graph, which is the inner radius. So $$V = \pi\int_0^{A}\left[(4 - x)^2 - \left(e^{x} + 1\right)^2\right]dx = 16.285.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq812", name: "Topic 8.12 Quiz: Washer Method About Other Lines", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
