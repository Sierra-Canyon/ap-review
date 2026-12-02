// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq808-s1": { name: "A solid with semicircular cross sections", label: "Free response", intro: String.raw`Let $R$ be the region enclosed by the graphs of $y = x^2$ and $y = 2x$, as shown in the figure. Region $R$ is the base of a solid. For each $y$ with $0 \le y \le 4$, the cross section of the solid perpendicular to the $y$-axis is a semicircle with its diameter in $R$.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-1, 3], y: [-1, 5], step: 1, fns: [{ f: (x) => x * x, from: 0, to: 2.2 }, { f: (x) => 2 * x, from: 0, to: 2.4 }], dots: [[0, 0, "closed"], [2, 4, "closed"]], labels: [[1.3, 2.3, "R"]], xname: "x", yname: "y", alt: "Graph of the parabola y = x squared and the line y = 2x. They cross at the points (0, 0) and (2, 4). The region R lies between them, with the line above the parabola." }) }] }] },
};

const items = [
  { id: "bq808-001", type: "mcq", skill: "u8", topic: "8.8", calc: false, difficulty: "moderate",
    question: String.raw`The base of a solid is the region bounded by the graph of $y = 2\sqrt{x}$, the $x$-axis, and the line $x = 4$. Cross sections of the solid perpendicular to the $x$-axis are semicircles with diameters in the base. What is the volume of the solid?`,
    choices: [String.raw`$4 \pi$`, String.raw`$8 \pi$`, String.raw`$16 \pi$`, String.raw`$32 \pi$`],
    why: [
      String.raw`A semicircle with diameter $s = 2\sqrt{x}$ has radius $\sqrt{x}$ and area $\dfrac{1}{2}\pi\left(\sqrt{x}\right)^{2} = \dfrac{\pi x}{2}$. The volume is $\displaystyle\int_0^{4} \dfrac{\pi x}{2}\,dx = 4 \pi$.`,
      String.raw`This uses $\dfrac{\pi}{4}s^{2}$, the area of a whole circle with diameter $s$, instead of half of it.`,
      String.raw`This uses $\dfrac{\pi}{2}s^{2}$, which treats $s = 2\sqrt{x}$ as the radius of the semicircle instead of its diameter.`,
      String.raw`This uses $\pi s^{2}$, the disc method for revolving the base about the $x$-axis.`,
    ], answer: 0 },
  { id: "bq808-002", type: "mcq", skill: "u8", topic: "8.8", calc: false, difficulty: "moderate",
    question: String.raw`The base of a solid is the region enclosed by the graphs of $y = \sqrt{x}$ and $y = x$. Cross sections of the solid perpendicular to the $x$-axis are isosceles right triangles with the hypotenuse in the base. What is the volume of the solid?`,
    choices: [String.raw`$\frac{1}{120}$`, String.raw`$\frac{\sqrt{3}}{120}$`, String.raw`$\frac{1}{60}$`, String.raw`$\frac{1}{30}$`],
    why: [
      String.raw`An isosceles right triangle with hypotenuse $s$ has legs $\dfrac{s}{\sqrt{2}}$ and area $\dfrac{1}{4}s^{2}$. Here $s = \sqrt{x} - x$ and $\displaystyle\int_0^1 \left(\sqrt{x} - x\right)^{2} dx = \int_0^1 \left(x - 2x^{3/2} + x^{2}\right)dx = \dfrac{1}{2} - \dfrac{4}{5} + \dfrac{1}{3} = \dfrac{1}{30}$, so the volume is $\frac{1}{120}$.`,
      String.raw`This uses $\dfrac{\sqrt{3}}{4}s^{2}$, the area of an equilateral triangle.`,
      String.raw`This uses $\dfrac{1}{2}s^{2}$, the area of an isosceles right triangle with a leg, not the hypotenuse, in the base.`,
      String.raw`This uses $s^{2}$, the area of a square cross section.`,
    ], answer: 0 },
  { id: "bq808-003", type: "mcq", skill: "u8", topic: "8.8", calc: false, difficulty: "moderate",
    question: String.raw`The base of a solid is the region enclosed by the graphs of $y = \sqrt{x}$ and $y = x$. Cross sections of the solid perpendicular to the $x$-axis are equilateral triangles. What is the volume of the solid?`,
    choices: [String.raw`$\frac{\sqrt{3}}{120}$`, String.raw`$\frac{1}{60}$`, String.raw`$\frac{1}{120}$`, String.raw`$\frac{1}{30}$`],
    why: [
      String.raw`An equilateral triangle with side $s$ has area $\dfrac{\sqrt{3}}{4}s^{2}$. Here $s = \sqrt{x} - x$ and $\displaystyle\int_0^1 \left(\sqrt{x} - x\right)^{2} dx = \int_0^1 \left(x - 2x^{3/2} + x^{2}\right)dx = \dfrac{1}{2} - \dfrac{4}{5} + \dfrac{1}{3} = \dfrac{1}{30}$, so the volume is $\frac{\sqrt{3}}{120}$.`,
      String.raw`This uses $\dfrac{1}{2}s^{2}$, the area of an isosceles right triangle with a leg, not the hypotenuse, in the base.`,
      String.raw`This uses $\dfrac{1}{4}s^{2}$, the area of an isosceles right triangle with the hypotenuse in the base.`,
      String.raw`This uses $s^{2}$, the area of a square cross section.`,
    ], answer: 0 },
  { id: "bq808-m1", type: "mcq", skill: "u8", topic: "8.8", calc: false, difficulty: "moderate", question: String.raw`The base of a solid is the region enclosed by the graph of $y = x^2$ and the line $y = 4$. Cross sections of the solid perpendicular to the $x$-axis are semicircles with diameters in the base. What is the volume of the solid?`,
    choices: [String.raw`$\dfrac{64\pi}{15}$`, String.raw`$\dfrac{128\pi}{15}$`, String.raw`$\dfrac{256\pi}{15}$`, String.raw`$\dfrac{512\pi}{15}$`],
    why: [
      String.raw`The diameter at $x$ is $4 - x^2$ for $-2 \le x \le 2$, so the radius is $\dfrac{4 - x^2}{2}$ and the area is $\dfrac{\pi}{2}\cdot\dfrac{\left(4 - x^2\right)^2}{4} = \dfrac{\pi}{8}\left(4 - x^2\right)^2$. The volume is $\dfrac{\pi}{8}\displaystyle\int_{-2}^{2}\left(4 - x^2\right)^2 dx = \dfrac{\pi}{8}\cdot\dfrac{512}{15} = \dfrac{64\pi}{15}$.`,
      String.raw`This uses the area of a full circle, $\dfrac{\pi}{4}\left(4 - x^2\right)^2$. A semicircle has half that area.`,
      String.raw`This uses $4 - x^2$ as the radius of a semicircle, $\dfrac{\pi}{2}\left(4 - x^2\right)^2$. That length is the diameter.`,
      String.raw`This uses $4 - x^2$ as the radius of a full circle, $\pi\left(4 - x^2\right)^2$.`,
    ], answer: 0 },
  { id: "bq808-m2", type: "mcq", skill: "u8", topic: "8.8", calc: false, difficulty: "moderate", question: String.raw`The base of a solid is the region bounded by the graph of $y = \sin x$ and the $x$-axis for $0 \le x \le \pi$. Cross sections of the solid perpendicular to the $x$-axis are isosceles right triangles with one leg in the base. What is the volume of the solid?`,
    choices: [String.raw`$\dfrac{\pi}{4}$`, String.raw`$\dfrac{\pi}{2}$`, String.raw`$\dfrac{\pi}{8}$`, String.raw`$1$`],
    why: [
      String.raw`Each leg has length $\sin x$, so the area of the triangle is $\dfrac{1}{2}\sin^2 x$. The volume is $\dfrac{1}{2}\displaystyle\int_0^{\pi}\sin^2 x\,dx = \dfrac{1}{2}\int_0^{\pi}\dfrac{1 - \cos 2x}{2}\,dx = \dfrac{1}{2}\cdot\dfrac{\pi}{2} = \dfrac{\pi}{4}$.`,
      String.raw`This uses $\sin^2 x$ as the area, which is the area of a square. The area of the triangle is half of that.`,
      String.raw`This is the volume if the hypotenuse is in the base, where the area is $\dfrac{1}{4}\sin^2 x$.`,
      String.raw`This is $\dfrac{1}{2}\displaystyle\int_0^{\pi}\sin x\,dx$. The leg is not squared.`,
    ], answer: 0 },
  { id: "bq808-m3", type: "mcq", skill: "u8", topic: "8.8", calc: false, difficulty: "difficult", question: String.raw`The base of a solid is the region in the first quadrant bounded by the graph of $y = e^{x}$, the $y$-axis, and the line $y = e$. Cross sections of the solid perpendicular to the $y$-axis are equilateral triangles with one side in the base. What is the volume of the solid?`,
    choices: [String.raw`$\dfrac{\sqrt{3}}{4}(e - 2)$`, String.raw`$e - 2$`, String.raw`$\dfrac{\sqrt{3}}{12}$`, String.raw`$\dfrac{\sqrt{3}}{2}(e - 2)$`],
    why: [
      String.raw`At height $y$, the side runs from the $y$-axis to the curve $x = \ln y$, for $1 \le y \le e$. The area of an equilateral triangle with side $s$ is $\dfrac{\sqrt{3}}{4}s^2$, so $V = \dfrac{\sqrt{3}}{4}\displaystyle\int_1^e (\ln y)^2\,dy = \dfrac{\sqrt{3}}{4}\Big[y(\ln y)^2 - 2y\ln y + 2y\Big]_1^e = \dfrac{\sqrt{3}}{4}(e - 2)$.`,
      String.raw`This is $\displaystyle\int_1^e (\ln y)^2\,dy$, which uses $s^2$ as the area of the triangle. The area of an equilateral triangle is $\dfrac{\sqrt{3}}{4}s^2$.`,
      String.raw`This uses $\dfrac{(\ln y)^3}{3}$ as an antiderivative of $(\ln y)^2$. Its derivative is $\dfrac{(\ln y)^2}{y}$.`,
      String.raw`This uses $\dfrac{\sqrt{3}}{2}s^2$ as the area of the triangle. The correct factor is $\dfrac{\sqrt{3}}{4}$.`,
    ], answer: 0 },
  { id: "bq808-f1a", type: "frq", skill: "u8", topic: "8.8", calc: false, set: "bq808-s1", part: "(a)", prompt: String.raw`Write an expression in terms of $y$ for the length of the diameter of the semicircle at height $y$.`,
    rows: [{ name: "Diameter", earns: String.raw`$\sqrt{y} - \dfrac{y}{2}$` }],
    solution: String.raw`At height $y$, the region $R$ runs from the line $y = 2x$, where $x = \dfrac{y}{2}$, to the parabola $y = x^2$, where $x = \sqrt{y}$. The diameter is $\sqrt{y} - \dfrac{y}{2}$.` },
  { id: "bq808-f1b", type: "frq", skill: "u8", topic: "8.8", calc: false, set: "bq808-s1", part: "(b)", prompt: String.raw`Find the volume of the solid.`,
    rows: [{ name: "Area of cross section", earns: String.raw`$\dfrac{\pi}{2}\left(\dfrac{\sqrt{y} - y/2}{2}\right)^2$` }, { name: "Integral", earns: String.raw`$\displaystyle\int_0^4 \dfrac{\pi}{8}\left(\sqrt{y} - \dfrac{y}{2}\right)^2 dy$` }, { name: "Answer", earns: String.raw`$\dfrac{\pi}{15}$` }],
    solution: String.raw`The radius is half the diameter, so the area of the semicircle is $\dfrac{\pi}{2}\left(\dfrac{\sqrt{y} - y/2}{2}\right)^2 = \dfrac{\pi}{8}\left(\sqrt{y} - \dfrac{y}{2}\right)^2$. Then $$V = \dfrac{\pi}{8}\int_0^4\left(y - y^{3/2} + \dfrac{y^2}{4}\right)dy = \dfrac{\pi}{8}\left[\dfrac{y^2}{2} - \dfrac{2y^{5/2}}{5} + \dfrac{y^3}{12}\right]_0^4 = \dfrac{\pi}{8}\left(8 - \dfrac{64}{5} + \dfrac{16}{3}\right) = \dfrac{\pi}{15}.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq808", name: "Topic 8.8 Quiz: Cross Sections, Triangles and Semicircles", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
