// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq810-s1": { name: "Revolving about a line that bounds the region", label: "Free response", intro: String.raw`Let $R$ be the region bounded by the graph of $f(x) = 4 + \sqrt{x}\sin x$, the line $y = 4$, and the line $x = \pi$. Region $R$ is revolved about the line $y = 4$ to form a solid.`, sources: [] },
};

const items = [
  { id: "bq810-001", type: "mcq", skill: "u8", topic: "8.10", calc: false, difficulty: "difficult",
    question: String.raw`The region bounded by the graph of $y = \ln x$, the $x$-axis, and the line $x = e^{2}$ is revolved about the line $x = e^{2}$. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{\pi}{2}\left(e^{4} + 4e^{2} - 1\right)$`, String.raw`$\dfrac{\pi}{2}\left(e^{4} - 1\right)$`, String.raw`$\dfrac{\pi}{2}\left(3e^{4} + 1\right)$`, String.raw`$\pi\left(e^{4} + 2e^{2} - 1\right)$`],
    why: [
      String.raw`In terms of $y$, the curve is $x = e^{y}$, and the region runs from $y = 0$ to $y = 2$. Each disc at height $y$ has radius $e^{2} - e^{y}$, so the volume is $\pi\displaystyle\int_0^{2} \left(e^{4} - 2e^{2}e^{y} + e^{2y}\right)dy = \dfrac{\pi}{2}\left(e^{4} + 4e^{2} - 1\right)$.`,
      String.raw`This uses radius $e^{y}$, the distance from the curve to the $y$-axis. That region is the one to the left of the curve, revolved about the $y$-axis.`,
      String.raw`This is $\pi\displaystyle\int \left(\left(e^{2}\right)^{2} - \left(e^{y}\right)^{2}\right)dy$, washers about the $y$-axis. The axis is the line $x = e^{2}$, so the radius is $e^{2} - e^{y}$.`,
      String.raw`This uses $e^{2y}$ as the antiderivative of $e^{2y}$. The chain rule gives a factor of $\dfrac{1}{2}$, so the antiderivative is $\dfrac{1}{2}e^{2y}$.`,
    ], answer: 0 },
  { id: "bq810-002", type: "mcq", skill: "u8", topic: "8.10", calc: false, difficulty: "moderate",
    question: String.raw`The region bounded by the graph of $y = - x^{2} + 4 x$, the line $y = 4$, and the $y$-axis is revolved about the line $y = 4$. What is the volume of the solid generated?`,
    choices: [String.raw`$\frac{32 \pi}{5}$`, String.raw`$\frac{8 \pi}{3}$`, String.raw`$\frac{224 \pi}{15}$`, String.raw`$\frac{32}{5}$`],
    why: [
      String.raw`The curve reaches $y = 4$ at $x = 2$. Each disc at $x$ has radius $4 - \left(- x^{2} + 4 x\right) = (x - 2)^{2}$, so the volume is $\pi\displaystyle\int_0^{2} (x - 2)^{4}\,dx = \frac{32 \pi}{5}$.`,
      String.raw`This is $\pi\displaystyle\int r\,dx$. The radius of each disc must be squared.`,
      String.raw`This is $\pi\displaystyle\int_0^{2} \left(4^{2} - \left(- x^{2} + 4 x\right)^{2}\right)dx$, washers about the $x$-axis. The axis is the line $y = 4$.`,
      String.raw`This leaves out the factor $\pi$ in the area of a disc.`,
    ], answer: 0 },
  { id: "bq810-m1", type: "mcq", skill: "u8", topic: "8.10", calc: false, difficulty: "moderate", question: String.raw`The region bounded by the graph of $y = x^2$, the $x$-axis, and the line $x = 3$ is revolved about the line $x = 3$. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{27\pi}{2}$`, String.raw`$\dfrac{81\pi}{2}$`, String.raw`$\dfrac{243\pi}{5}$`, String.raw`$9\pi$`],
    why: [
      String.raw`The region touches the axis of revolution along $x = 3$, so the cross sections are discs perpendicular to the $y$-axis. At height $y$ the radius is $3 - \sqrt{y}$ for $0 \le y \le 9$, so $V = \pi\displaystyle\int_0^9\left(3 - \sqrt{y}\right)^2 dy = \pi\int_0^9\left(9 - 6\sqrt{y} + y\right)dy = \pi\left(81 - 108 + \dfrac{81}{2}\right) = \dfrac{27\pi}{2}$.`,
      String.raw`This is $\pi\displaystyle\int_0^9 y\,dy$, which uses $\sqrt{y}$, the distance from the $y$-axis, as the radius. The axis of revolution is $x = 3$.`,
      String.raw`This is $\pi\displaystyle\int_0^3 x^4\,dx$, the volume when the region is revolved about the $x$-axis.`,
      String.raw`This is $\pi\displaystyle\int_0^9\left(3 - \sqrt{y}\right)dy$. The radius is not squared.`,
    ], answer: 0 },
  { id: "bq810-m2", type: "mcq", skill: "u8", topic: "8.10", calc: false, difficulty: "difficult", question: String.raw`The region bounded by the graph of $y = e^{x}$, the line $y = 1$, and the line $x = 1$ is revolved about the line $y = 1$. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{\pi\left(e^{2} - 4e + 5\right)}{2}$`, String.raw`$\dfrac{\pi\left(e^{2} - 1\right)}{2}$`, String.raw`$\dfrac{\pi\left(e^{2} - 3\right)}{2}$`, String.raw`$\pi(e - 2)$`],
    why: [
      String.raw`The radius of the disc at $x$ is $e^{x} - 1$ for $0 \le x \le 1$, so $V = \pi\displaystyle\int_0^1\left(e^{x} - 1\right)^2 dx = \pi\int_0^1\left(e^{2x} - 2e^{x} + 1\right)dx = \pi\left[\dfrac{e^{2x}}{2} - 2e^{x} + x\right]_0^1 = \dfrac{\pi\left(e^{2} - 4e + 5\right)}{2}$.`,
      String.raw`This is $\pi\displaystyle\int_0^1 e^{2x}\,dx$, which uses $e^{x}$ as the radius, the volume about the $x$-axis.`,
      String.raw`This expands $\left(e^{x} - 1\right)^2$ as $e^{2x} - 1$ and omits the middle term $-2e^{x}$.`,
      String.raw`This is $\pi\displaystyle\int_0^1\left(e^{x} - 1\right)dx$. The radius is not squared.`,
    ], answer: 0 },
  { id: "bq810-m3", type: "mcq", skill: "u8", topic: "8.10", calc: false, difficulty: "easy", question: String.raw`The region bounded by the graph of $y = 2x$, the $y$-axis, and the line $y = 6$ is revolved about the line $y = 6$. What is the volume of the solid generated?`,
    choices: [String.raw`$36\pi$`, String.raw`$18\pi$`, String.raw`$9\pi$`, String.raw`$108\pi$`],
    why: [
      String.raw`The line $y = 2x$ meets $y = 6$ at $x = 3$. The radius of the disc at $x$ is $6 - 2x$, so $V = \pi\displaystyle\int_0^3 (6 - 2x)^2 dx = \pi\left[-\dfrac{(6 - 2x)^3}{6}\right]_0^3 = 36\pi$.`,
      String.raw`This is $\pi\displaystyle\int_0^6\left(\dfrac{y}{2}\right)^2 dy$, the volume when the region is revolved about the $y$-axis.`,
      String.raw`This is $\pi\displaystyle\int_0^3 (6 - 2x)\,dx$. The radius is not squared.`,
      String.raw`This uses the constant $6$ as the radius, which is the volume of a cylinder of radius $6$ and height $3$.`,
    ], answer: 0 },
  { id: "bq810-m4", type: "mcq", skill: "u8", topic: "8.10", calc: false, difficulty: "moderate", question: String.raw`The region bounded by the graph of $x = 1 + y^2$, the line $x = 1$, and the line $y = 2$ is revolved about the line $x = 1$. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{32\pi}{5}$`, String.raw`$\dfrac{206\pi}{15}$`, String.raw`$\dfrac{8\pi}{3}$`, String.raw`$\dfrac{32}{5}$`],
    why: [
      String.raw`The radius of the disc at height $y$ is $(1 + y^2) - 1 = y^2$ for $0 \le y \le 2$, so $V = \pi\displaystyle\int_0^2 y^4\,dy = \dfrac{32\pi}{5}$.`,
      String.raw`This is $\pi\displaystyle\int_0^2\left(1 + y^2\right)^2 dy$, which uses the distance from the $y$-axis as the radius. The axis of revolution is $x = 1$.`,
      String.raw`This is $\pi\displaystyle\int_0^2 y^2\,dy$, which uses $y$ as the radius. The radius is $y^2$.`,
      String.raw`This omits the factor of $\pi$.`,
    ], answer: 0 },
  { id: "bq810-f1a", type: "frq", skill: "u8", topic: "8.10", calc: true, set: "bq810-s1", part: "(a)", prompt: String.raw`Find the radius of the circular cross section of the solid perpendicular to the $x$-axis at $x = 2$.`,
    rows: [{ name: "Radius", earns: String.raw`$f(2) - 4 = \sqrt{2}\sin 2 = 1.286$` }],
    solution: String.raw`The radius at $x = 2$ is the distance from the graph of $f$ to the line $y = 4$, so $f(2) - 4 = \sqrt{2}\sin 2 = 1.286$.` },
  { id: "bq810-f1b", type: "frq", skill: "u8", topic: "8.10", calc: true, set: "bq810-s1", part: "(b)", prompt: String.raw`Write an expression involving an integral for the volume of the solid.`,
    rows: [{ name: "Integrand", earns: String.raw`$\pi\left(\sqrt{x}\sin x\right)^2$` }, { name: "Limits", earns: String.raw`Lower limit $0$ and upper limit $\pi$` }],
    solution: String.raw`The graph of $f$ meets the line $y = 4$ at $x = 0$, and $\sin x \ge 0$ on $[0, \pi]$, so $R$ extends from $x = 0$ to $x = \pi$ above the line. The radius at $x$ is $f(x) - 4 = \sqrt{x}\sin x$, so $$V = \pi\int_0^{\pi}\left(\sqrt{x}\sin x\right)^2 dx.$$` },
  { id: "bq810-f1c", type: "frq", skill: "u8", topic: "8.10", calc: true, set: "bq810-s1", part: "(c)", prompt: String.raw`Find the volume of the solid.`,
    rows: [{ name: "Answer", earns: String.raw`$7.752$` }],
    solution: String.raw`$V = \pi\displaystyle\int_0^{\pi} x\sin^2 x\,dx = 7.752$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq810", name: "Topic 8.10 Quiz: Disc Method About Other Lines", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
