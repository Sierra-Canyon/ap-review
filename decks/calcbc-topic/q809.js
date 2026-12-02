// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq809-s1": { name: "Solids of revolution about the axes", label: "Free response", intro: String.raw`Let $R$ be the region in the first quadrant bounded by the graph of $y = 8 - x^3$ and the two coordinate axes.`, sources: [] },
};

const items = [
  { id: "bq809-001", type: "mcq", skill: "u8", topic: "8.9", calc: false, difficulty: "easy",
    question: String.raw`The region bounded by the graph of $y = 2 x + 1$, the $x$-axis, the $y$-axis, and the line $x = 2$ is revolved about the $x$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$\frac{62 \pi}{3}$`, String.raw`$6 \pi$`, String.raw`$\frac{38 \pi}{3}$`, String.raw`$\frac{62}{3}$`],
    why: [
      String.raw`Each disc at $x$ has radius $2 x + 1$. The volume is $\pi\displaystyle\int_0^{2} \left(2 x + 1\right)^{2} dx = \pi\Big[\dfrac{\left(2 x + 1\right)^{3}}{6}\Big]_0^{2} = \frac{62 \pi}{3}$.`,
      String.raw`This is $\pi\displaystyle\int r\,dx$. The radius of each disc must be squared.`,
      String.raw`This squares each term of the radius separately, using $4 x^{2} + 1$. The square of $2 x + 1$ also has the middle term $4 x$.`,
      String.raw`This leaves out the factor $\pi$ in the area of a disc, $\pi r^{2}$.`,
    ], answer: 0 },
  { id: "bq809-002", type: "mcq", skill: "u8", topic: "8.9", calc: false, difficulty: "easy",
    question: String.raw`The region bounded by the graph of $y = x + 3$, the $x$-axis, the $y$-axis, and the line $x = 2$ is revolved about the $x$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$\frac{98 \pi}{3}$`, String.raw`$8 \pi$`, String.raw`$\frac{62 \pi}{3}$`, String.raw`$\frac{98}{3}$`],
    why: [
      String.raw`Each disc at $x$ has radius $x + 3$. The volume is $\pi\displaystyle\int_0^{2} \left(x + 3\right)^{2} dx = \pi\Big[\dfrac{\left(x + 3\right)^{3}}{3}\Big]_0^{2} = \frac{98 \pi}{3}$.`,
      String.raw`This is $\pi\displaystyle\int r\,dx$. The radius of each disc must be squared.`,
      String.raw`This squares each term of the radius separately, using $x^{2} + 9$. The square of $x + 3$ also has the middle term $6 x$.`,
      String.raw`This leaves out the factor $\pi$ in the area of a disc, $\pi r^{2}$.`,
    ], answer: 0 },
  { id: "bq809-003", type: "mcq", skill: "u8", topic: "8.9", calc: false, difficulty: "moderate",
    question: String.raw`The region bounded by the graph of $y = \ln x$, the $y$-axis, the $x$-axis, and the line $y = 2$ is revolved about the $y$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{\pi}{2}\left(e^{4} - 1\right)$`, String.raw`$\pi\left(e^{2} - 1\right)$`, String.raw`$\pi\left(e^{4} - 1\right)$`, String.raw`$\pi\left(2e^{2} - 2\right)$`],
    why: [
      String.raw`In terms of $y$, the curve is $x = e^{y}$, so each disc at height $y$ has radius $e^{y}$. The volume is $\pi\displaystyle\int_0^{2} e^{2y}\,dy = \dfrac{\pi}{2}\left(e^{4} - 1\right)$.`,
      String.raw`This is $\pi\displaystyle\int e^{y}\,dy$. The radius $e^{y}$ was not squared.`,
      String.raw`This uses $e^{2y}$ as the antiderivative of $e^{2y}$. The chain rule gives a factor of $\dfrac{1}{2}$.`,
      String.raw`This is $\pi\displaystyle\int_1^{e^{2}} (\ln x)^{2} dx$, discs about the $x$-axis for the region under the curve. The region is revolved about the $y$-axis.`,
    ], answer: 0 },
  { id: "bq809-004", type: "mcq", skill: "u8", topic: "8.9", calc: true, difficulty: "easy",
    question: String.raw`The region bounded by the graph of $y = 2 + \cos\left(\dfrac{x^2}{3}\right)$, the $x$-axis, the $y$-axis, and the line $x = 3$ is revolved about the $x$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$58.784$`, String.raw`$22.676$`, String.raw`$18.712$`, String.raw`$117.569$`],
    why: [
      String.raw`Each disc at $x$ has radius $2 + \cos\left(\dfrac{x^2}{3}\right)$. The volume is $\pi\displaystyle\int_0^{3} \left(2 + \cos\left(\dfrac{x^2}{3}\right)\right)^{2} dx = 58.784$.`,
      String.raw`This is $\pi\displaystyle\int r\,dx$. The radius of each disc must be squared.`,
      String.raw`This leaves out the factor $\pi$ in the area of a disc, $\pi r^{2}$.`,
      String.raw`This uses $2\pi r^{2}$ for the area of a disc instead of $\pi r^{2}$.`,
    ], answer: 0 },
  { id: "bq809-005", type: "mcq", skill: "u8", topic: "8.9", calc: false, difficulty: "easy",
    question: String.raw`The region bounded by the graph of $y = x + 3$, the $x$-axis, the $y$-axis, and the line $x = 3$ is revolved about the $x$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$63 \pi$`, String.raw`$\frac{27 \pi}{2}$`, String.raw`$36 \pi$`, String.raw`$63$`],
    why: [
      String.raw`Each disc at $x$ has radius $x + 3$. The volume is $\pi\displaystyle\int_0^{3} \left(x + 3\right)^{2} dx = \pi\Big[\dfrac{\left(x + 3\right)^{3}}{3}\Big]_0^{3} = 63 \pi$.`,
      String.raw`This is $\pi\displaystyle\int r\,dx$. The radius of each disc must be squared.`,
      String.raw`This squares each term of the radius separately, using $x^{2} + 9$. The square of $x + 3$ also has the middle term $6 x$.`,
      String.raw`This leaves out the factor $\pi$ in the area of a disc, $\pi r^{2}$.`,
    ], answer: 0 },
  { id: "bq809-006", type: "mcq", skill: "u8", topic: "8.9", calc: false, difficulty: "easy",
    question: String.raw`The region bounded by the graph of $y = x + 1$, the $x$-axis, the $y$-axis, and the line $x = 3$ is revolved about the $x$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$21 \pi$`, String.raw`$\frac{15 \pi}{2}$`, String.raw`$12 \pi$`, String.raw`$21$`],
    why: [
      String.raw`Each disc at $x$ has radius $x + 1$. The volume is $\pi\displaystyle\int_0^{3} \left(x + 1\right)^{2} dx = \pi\Big[\dfrac{\left(x + 1\right)^{3}}{3}\Big]_0^{3} = 21 \pi$.`,
      String.raw`This is $\pi\displaystyle\int r\,dx$. The radius of each disc must be squared.`,
      String.raw`This squares each term of the radius separately, using $x^{2} + 1$. The square of $x + 1$ also has the middle term $2 x$.`,
      String.raw`This leaves out the factor $\pi$ in the area of a disc, $\pi r^{2}$.`,
    ], answer: 0 },
  { id: "bq809-f1a", type: "frq", skill: "u8", topic: "8.9", calc: false, set: "bq809-s1", part: "(a)", prompt: String.raw`Region $R$ is revolved about the $x$-axis. Find the volume of the solid generated.`,
    rows: [{ name: "Integral", earns: String.raw`$\pi\displaystyle\int_0^2 \left(8 - x^3\right)^2 dx$` }, { name: "Answer", earns: String.raw`$\dfrac{576\pi}{7}$` }],
    solution: String.raw`The graph meets the $x$-axis at $x = 2$. Each disc has radius $8 - x^3$, so $$V = \pi\int_0^2\left(8 - x^3\right)^2 dx = \pi\int_0^2\left(64 - 16x^3 + x^6\right)dx = \pi\left[64x - 4x^4 + \dfrac{x^7}{7}\right]_0^2 = \pi\left(128 - 64 + \dfrac{128}{7}\right) = \dfrac{576\pi}{7}.$$` },
  { id: "bq809-f1b", type: "frq", skill: "u8", topic: "8.9", calc: false, set: "bq809-s1", part: "(b)", prompt: String.raw`Region $R$ is revolved about the $y$-axis. Find the volume of the solid generated.`,
    rows: [{ name: "Integral", earns: String.raw`$\pi\displaystyle\int_0^8 (8 - y)^{2/3} dy$` }, { name: "Answer", earns: String.raw`$\dfrac{96\pi}{5}$` }],
    solution: String.raw`Solving $y = 8 - x^3$ for $x$ gives $x = (8 - y)^{1/3}$, and $R$ extends from $y = 0$ to $y = 8$. Each disc has radius $(8 - y)^{1/3}$, so $$V = \pi\int_0^8 (8 - y)^{2/3} dy = \pi\left[-\dfrac{3}{5}(8 - y)^{5/3}\right]_0^8 = \pi\cdot\dfrac{3}{5}\cdot 32 = \dfrac{96\pi}{5}.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq809", name: "Topic 8.9 Quiz: Disc Method About an Axis", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
