// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq807-s1": { name: "A solid with rectangular cross sections", label: "Free response", intro: String.raw`Let $R$ be the region enclosed by the graphs of $y = x^2$ and $y = x + 2$, as shown in the figure. Region $R$ is the base of a solid. For each $x$, the cross section of the solid perpendicular to the $x$-axis is a rectangle with one side in $R$ and with height $x + 3$.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-2, 3], y: [-1, 5], step: 1, fns: [{ f: (x) => x * x, from: -1.5, to: 2.2 }, { f: (x) => x + 2, from: -1.5, to: 2.9 }], dots: [[-1, 1, "closed"], [2, 4, "closed"]], labels: [[0.5, 1.7, "R"]], xname: "x", yname: "y", alt: "Graph of the parabola y = x squared and the line y = x + 2. They cross at the points (-1, 1) and (2, 4). The region R lies between them, with the line above the parabola." }) }] }] },
};

const items = [
  { id: "bq807-001", type: "mcq", skill: "u8", topic: "8.7", calc: false, difficulty: "easy",
    question: String.raw`The base of a solid is the region bounded by the graph of $y = \dfrac{3}{x}$, the $x$-axis, and the lines $x = 1$ and $x = 3$. Cross sections of the solid perpendicular to the $x$-axis are squares. What is the volume of the solid?`,
    choices: [String.raw`$6$`, String.raw`$3$`, String.raw`$2$`, String.raw`$-6$`],
    why: [
      String.raw`A cross section at $x$ is a square with side $\dfrac{3}{x}$ and area $\dfrac{9}{x^{2}}$. The volume is $\displaystyle\int_1^{3} \dfrac{9}{x^{2}}\,dx = \Big[-\dfrac{9}{x}\Big]_1^{3} = 6$.`,
      String.raw`This uses $\dfrac{1}{2}s^{2}$, the area of an isosceles right triangle with a leg in the base, instead of the area of a square, $s^{2}$.`,
      String.raw`This squares only the denominator, using $\dfrac{3}{x^{2}}$. The side $\dfrac{3}{x}$ squared is $\dfrac{9}{x^{2}}$.`,
      String.raw`This uses $\dfrac{9}{x}$ as the antiderivative of $\dfrac{9}{x^{2}}$. The antiderivative of $x^{-2}$ is $-x^{-1}$, so the sign is wrong.`,
    ], answer: 0 },
  { id: "bq807-002", type: "mcq", skill: "u8", topic: "8.7", calc: false, difficulty: "easy",
    question: String.raw`The base of a solid is the region bounded by the graph of $y = \dfrac{3}{x}$, the $x$-axis, and the lines $x = 1$ and $x = 2$. Cross sections of the solid perpendicular to the $x$-axis are squares. What is the volume of the solid?`,
    choices: [String.raw`$\frac{9}{2}$`, String.raw`$\frac{9}{4}$`, String.raw`$\frac{3}{2}$`, String.raw`$- \frac{9}{2}$`],
    why: [
      String.raw`A cross section at $x$ is a square with side $\dfrac{3}{x}$ and area $\dfrac{9}{x^{2}}$. The volume is $\displaystyle\int_1^{2} \dfrac{9}{x^{2}}\,dx = \Big[-\dfrac{9}{x}\Big]_1^{2} = \frac{9}{2}$.`,
      String.raw`This uses $\dfrac{1}{2}s^{2}$, the area of an isosceles right triangle with a leg in the base, instead of the area of a square, $s^{2}$.`,
      String.raw`This squares only the denominator, using $\dfrac{3}{x^{2}}$. The side $\dfrac{3}{x}$ squared is $\dfrac{9}{x^{2}}$.`,
      String.raw`This uses $\dfrac{9}{x}$ as the antiderivative of $\dfrac{9}{x^{2}}$. The antiderivative of $x^{-2}$ is $-x^{-1}$, so the sign is wrong.`,
    ], answer: 0 },
  { id: "bq807-m1", type: "mcq", skill: "u8", topic: "8.7", calc: false, difficulty: "easy", question: String.raw`The base of a solid is the region bounded by the graph of $y = x^2$, the $x$-axis, and the line $x = 2$. Cross sections of the solid perpendicular to the $x$-axis are squares. What is the volume of the solid?`,
    choices: [String.raw`$\dfrac{32}{5}$`, String.raw`$\dfrac{8}{3}$`, String.raw`$\dfrac{64}{9}$`, String.raw`$\dfrac{16}{5}$`],
    why: [
      String.raw`The side of the square at $x$ is $x^2$, so its area is $x^4$ and the volume is $\displaystyle\int_0^2 x^4\,dx = \dfrac{32}{5}$.`,
      String.raw`This is $\displaystyle\int_0^2 x^2\,dx$, the area of the base. The area of each square is $\left(x^2\right)^2$, not $x^2$.`,
      String.raw`This is $\left(\displaystyle\int_0^2 x^2\,dx\right)^2$. The side is squared inside the integral, not after integrating.`,
      String.raw`This treats $x^2$ as the diagonal of each square, so the area is $\dfrac{1}{2}x^4$. The length in the base is a side.`,
    ], answer: 0 },
  { id: "bq807-m2", type: "mcq", skill: "u8", topic: "8.7", calc: false, difficulty: "moderate", question: String.raw`The base of a solid is the region enclosed by the graphs of $y = x$ and $y = x^2$. Cross sections of the solid perpendicular to the $x$-axis are squares with one side in the base. What is the volume of the solid?`,
    choices: [String.raw`$\dfrac{1}{30}$`, String.raw`$\dfrac{1}{6}$`, String.raw`$\dfrac{1}{36}$`, String.raw`$\dfrac{2}{15}$`],
    why: [
      String.raw`The side of the square at $x$ is $x - x^2$ for $0 \le x \le 1$, so the volume is $\displaystyle\int_0^1 \left(x - x^2\right)^2 dx = \int_0^1 \left(x^2 - 2x^3 + x^4\right)dx = \dfrac{1}{3} - \dfrac{1}{2} + \dfrac{1}{5} = \dfrac{1}{30}$.`,
      String.raw`This is $\displaystyle\int_0^1 \left(x - x^2\right)dx$, the area of the base. The side is not squared.`,
      String.raw`This is the square of the area of the base, $\left(\dfrac{1}{6}\right)^2$.`,
      String.raw`This is $\displaystyle\int_0^1 \left(x^2 - x^4\right)dx$, which squares each function before subtracting. The side is $x - x^2$, and it is squared after subtracting.`,
    ], answer: 0 },
  { id: "bq807-m3", type: "mcq", skill: "u8", topic: "8.7", calc: false, difficulty: "moderate", question: String.raw`The base of a solid is the region bounded by the graph of $y = 4 - x^2$ and the $x$-axis. Each cross section of the solid perpendicular to the $x$-axis is a rectangle with one side in the base and with height three times the length of that side. What is the volume of the solid?`,
    choices: [String.raw`$\dfrac{512}{5}$`, String.raw`$\dfrac{512}{15}$`, String.raw`$\dfrac{256}{5}$`, String.raw`$32$`],
    why: [
      String.raw`The side in the base has length $4 - x^2$ for $-2 \le x \le 2$, and the height is $3\left(4 - x^2\right)$. The volume is $3\displaystyle\int_{-2}^{2}\left(4 - x^2\right)^2 dx = 3\left(\dfrac{512}{15}\right) = \dfrac{512}{5}$.`,
      String.raw`This omits the factor of $3$ from the height.`,
      String.raw`This integrates only from $x = 0$ to $x = 2$, which is half of the solid.`,
      String.raw`This is $3\displaystyle\int_{-2}^{2}\left(4 - x^2\right)dx$, three times the area of the base. The area of each rectangle has the side length squared, $3\left(4 - x^2\right)^2$.`,
    ], answer: 0 },
  { id: "bq807-m4", type: "mcq", skill: "u8", topic: "8.7", calc: false, difficulty: "difficult", question: String.raw`The base of a solid is the region in the first quadrant bounded by the graph of $y = x^2$, the $y$-axis, and the line $y = 4$. Cross sections of the solid perpendicular to the $y$-axis are squares with one side in the base. What is the volume of the solid?`,
    choices: [String.raw`$8$`, String.raw`$\dfrac{256}{15}$`, String.raw`$\dfrac{16}{3}$`, String.raw`$\dfrac{32}{5}$`],
    why: [
      String.raw`At height $y$, the side of the square runs from the $y$-axis to the curve $x = \sqrt{y}$, so its area is $y$. The volume is $\displaystyle\int_0^4 y\,dy = 8$.`,
      String.raw`This is $\displaystyle\int_0^2 \left(4 - x^2\right)^2 dx$, which uses squares perpendicular to the $x$-axis whose sides run from the curve to the line $y = 4$.`,
      String.raw`This is $\displaystyle\int_0^4 \sqrt{y}\,dy$. The side $\sqrt{y}$ is not squared.`,
      String.raw`This is $\displaystyle\int_0^2 \left(x^2\right)^2 dx$, which uses the height of the curve as the side of each square and integrates with respect to $x$.`,
    ], answer: 0 },
  { id: "bq807-f1a", type: "frq", skill: "u8", topic: "8.7", calc: false, set: "bq807-s1", part: "(a)", prompt: String.raw`Find the area of the cross section of the solid at $x = 1$.`,
    rows: [{ name: "Area", earns: String.raw`$(1 + 2 - 1^2)(1 + 3) = 8$` }],
    solution: String.raw`At $x = 1$, the side of the rectangle in $R$ has length $(1 + 2) - 1^2 = 2$ and the height is $1 + 3 = 4$. The area is $2 \cdot 4 = 8$.` },
  { id: "bq807-f1b", type: "frq", skill: "u8", topic: "8.7", calc: false, set: "bq807-s1", part: "(b)", prompt: String.raw`Find the volume of the solid.`,
    rows: [{ name: "Limits", earns: String.raw`Lower limit $-1$ and upper limit $2$` }, { name: "Integrand", earns: String.raw`$(x + 2 - x^2)(x + 3)$` }, { name: "Answer", earns: String.raw`$\dfrac{63}{4}$` }],
    solution: String.raw`The graphs meet where $x^2 = x + 2$, so $(x - 2)(x + 1) = 0$ and $x = -1$ or $x = 2$. The area of the cross section at $x$ is $\left(x + 2 - x^2\right)(x + 3) = -x^3 - 2x^2 + 5x + 6$, so $$V = \int_{-1}^{2}\left(-x^3 - 2x^2 + 5x + 6\right)dx = \left[-\dfrac{x^4}{4} - \dfrac{2x^3}{3} + \dfrac{5x^2}{2} + 6x\right]_{-1}^{2} = \dfrac{38}{3} + \dfrac{37}{12} = \dfrac{63}{4}.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq807", name: "Topic 8.7 Quiz: Cross Sections, Squares and Rectangles", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
