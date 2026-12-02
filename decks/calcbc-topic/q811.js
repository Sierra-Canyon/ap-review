// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq811-s1": { name: "Washers about the coordinate axes", label: "Free response", intro: String.raw`Let $R$ be the region in the first quadrant enclosed by the graphs of $y = x^3$ and $y = 4x$.`, sources: [] },
};

const items = [
  { id: "bq811-001", type: "mcq", skill: "u8", topic: "8.11", calc: false, difficulty: "easy",
    question: String.raw`The region enclosed by the graphs of $y = 5 - x$ and $y = \dfrac{4}{x}$ is revolved about the $x$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$9 \pi$`, String.raw`$- 9 \pi$`, String.raw`$9$`, String.raw`$21 \pi$`],
    why: [
      String.raw`The graphs meet where $5 - x = \dfrac{4}{x}$, at $x = 1$ and $x = 4$, and the line is above the curve between them. The outer radius is $5 - x$ and the inner radius is $\dfrac{4}{x}$, so the volume is $\pi\displaystyle\int_{1}^{4} \left((5 - x)^{2} - \dfrac{16}{x^{2}}\right)dx = 9 \pi$.`,
      String.raw`This subtracts the outer radius squared from the inner radius squared, so the value is negative. The line is farther from the $x$-axis, so it gives the outer radius.`,
      String.raw`This leaves out the factor $\pi$ in the area of a washer.`,
      String.raw`This is $\pi\displaystyle\int_{1}^{4} (5 - x)^{2} dx$, which leaves out the hole made by the curve $y = \dfrac{4}{x}$.`,
    ], answer: 0 },
  { id: "bq811-m1", type: "mcq", skill: "u8", topic: "8.11", calc: false, difficulty: "easy", question: String.raw`The region enclosed by the graphs of $y = x$ and $y = x^2$ is revolved about the $x$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{2\pi}{15}$`, String.raw`$\dfrac{\pi}{30}$`, String.raw`$\dfrac{\pi}{6}$`, String.raw`$\dfrac{2}{15}$`],
    why: [
      String.raw`For $0 \le x \le 1$ the outer radius is $x$ and the inner radius is $x^2$, so $V = \pi\displaystyle\int_0^1\left(x^2 - x^4\right)dx = \pi\left(\dfrac{1}{3} - \dfrac{1}{5}\right) = \dfrac{2\pi}{15}$.`,
      String.raw`This is $\pi\displaystyle\int_0^1\left(x - x^2\right)^2 dx$, which squares the difference of the radii instead of subtracting the squares.`,
      String.raw`This is $\pi\displaystyle\int_0^1\left(x - x^2\right)dx$. The radii are not squared.`,
      String.raw`This omits the factor of $\pi$.`,
    ], answer: 0 },
  { id: "bq811-m2", type: "mcq", skill: "u8", topic: "8.11", calc: false, difficulty: "moderate", question: String.raw`The region in the first quadrant bounded by the graphs of $y = x$ and $y = x^3$ is revolved about the $y$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{4\pi}{15}$`, String.raw`$\dfrac{4\pi}{21}$`, String.raw`$-\dfrac{4\pi}{15}$`, String.raw`$\dfrac{8\pi}{105}$`],
    why: [
      String.raw`In terms of $y$, the outer radius is $x = \sqrt[3]{y}$ and the inner radius is $x = y$, for $0 \le y \le 1$. So $V = \pi\displaystyle\int_0^1\left(y^{2/3} - y^2\right)dy = \pi\left(\dfrac{3}{5} - \dfrac{1}{3}\right) = \dfrac{4\pi}{15}$.`,
      String.raw`This is $\pi\displaystyle\int_0^1\left(x^2 - x^6\right)dx$, the volume when the region is revolved about the $x$-axis.`,
      String.raw`This takes the radius $y$ as the outer radius and $\sqrt[3]{y}$ as the inner radius, so the result is negative.`,
      String.raw`This is $\pi\displaystyle\int_0^1\left(\sqrt[3]{y} - y\right)^2 dy$, which squares the difference of the radii instead of subtracting the squares.`,
    ], answer: 0 },
  { id: "bq811-m3", type: "mcq", skill: "u8", topic: "8.11", calc: false, difficulty: "moderate", question: String.raw`The region enclosed by the graphs of $y = x^2$ and $y = 6 - x^2$ is revolved about the $x$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$48\sqrt{3}\,\pi$`, String.raw`$\dfrac{192\sqrt{3}\,\pi}{5}$`, String.raw`$24\sqrt{3}\,\pi$`, String.raw`$48\sqrt{3}$`],
    why: [
      String.raw`The graphs meet where $x^2 = 6 - x^2$, so $x = \pm\sqrt{3}$. The outer radius is $6 - x^2$ and the inner radius is $x^2$, so $V = \pi\displaystyle\int_{-\sqrt{3}}^{\sqrt{3}}\left[\left(6 - x^2\right)^2 - x^4\right]dx = \pi\int_{-\sqrt{3}}^{\sqrt{3}}\left(36 - 12x^2\right)dx = \pi\Big[36x - 4x^3\Big]_{-\sqrt{3}}^{\sqrt{3}} = 48\sqrt{3}\,\pi$.`,
      String.raw`This is $\pi\displaystyle\int_{-\sqrt{3}}^{\sqrt{3}}\left(6 - 2x^2\right)^2 dx$, which squares the difference of the radii instead of subtracting the squares.`,
      String.raw`This integrates only from $x = 0$ to $x = \sqrt{3}$, which is half of the solid.`,
      String.raw`This omits the factor of $\pi$.`,
    ], answer: 0 },
  { id: "bq811-m4", type: "mcq", skill: "u8", topic: "8.11", calc: false, difficulty: "difficult", question: String.raw`The region in the first quadrant bounded by the graph of $y = \ln x$, the $x$-axis, and the line $x = e$ is revolved about the $y$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{\pi\left(e^{2} + 1\right)}{2}$`, String.raw`$\dfrac{\pi\left(e^{2} - 1\right)}{2}$`, String.raw`$\dfrac{\pi\left(4e - e^{2} - 1\right)}{2}$`, String.raw`$\pi e^{2}$`],
    why: [
      String.raw`In terms of $y$, the outer radius is $e$ and the inner radius is $e^{y}$, for $0 \le y \le 1$. So $V = \pi\displaystyle\int_0^1\left(e^{2} - e^{2y}\right)dy = \pi\left[e^{2}y - \dfrac{e^{2y}}{2}\right]_0^1 = \pi\left(e^{2} - \dfrac{e^{2}}{2} + \dfrac{1}{2}\right) = \dfrac{\pi\left(e^{2} + 1\right)}{2}$.`,
      String.raw`This is $\pi\displaystyle\int_0^1 e^{2y}\,dy$, the volume of the inner solid only. It is not subtracted from the outer solid.`,
      String.raw`This is $\pi\displaystyle\int_0^1\left(e - e^{y}\right)^2 dy$, which squares the difference of the radii instead of subtracting the squares.`,
      String.raw`This is the volume of a cylinder of radius $e$ and height $1$. The hole is not removed.`,
    ], answer: 0 },
  { id: "bq811-m5", type: "mcq", skill: "u8", topic: "8.11", calc: false, difficulty: "moderate", question: String.raw`The region bounded by the graphs of $y = \cos x$, $y = \sin x$, and the $y$-axis is revolved about the $x$-axis. What is the volume of the solid generated?`,
    choices: [String.raw`$\dfrac{\pi}{2}$`, String.raw`$\dfrac{\pi(\pi - 2)}{4}$`, String.raw`$\pi\left(\sqrt{2} - 1\right)$`, String.raw`$\pi$`],
    why: [
      String.raw`The graphs meet at $x = \dfrac{\pi}{4}$, and $\cos x \ge \sin x$ on $\left[0, \dfrac{\pi}{4}\right]$. So $V = \pi\displaystyle\int_0^{\pi/4}\left(\cos^2 x - \sin^2 x\right)dx = \pi\int_0^{\pi/4}\cos 2x\,dx = \pi\left[\dfrac{\sin 2x}{2}\right]_0^{\pi/4} = \dfrac{\pi}{2}$.`,
      String.raw`This is $\pi\displaystyle\int_0^{\pi/4}\left(\cos x - \sin x\right)^2 dx$, which squares the difference of the radii instead of subtracting the squares.`,
      String.raw`This is $\pi\displaystyle\int_0^{\pi/4}\left(\cos x - \sin x\right)dx$. The radii are not squared.`,
      String.raw`This uses $\sin 2x$ as an antiderivative of $\cos 2x$. The derivative of $\sin 2x$ is $2\cos 2x$.`,
    ], answer: 0 },
  { id: "bq811-f1a", type: "frq", skill: "u8", topic: "8.11", calc: false, set: "bq811-s1", part: "(a)", prompt: String.raw`Region $R$ is revolved about the $x$-axis. Write an expression involving an integral for the volume of the solid generated.`,
    rows: [{ name: "Limits and constant", earns: String.raw`$\pi\displaystyle\int_0^2$` }, { name: "Integrand", earns: String.raw`$(4x)^2 - \left(x^3\right)^2$` }],
    solution: String.raw`The graphs meet in the first quadrant where $x^3 = 4x$, so $x = 2$. For $0 \le x \le 2$ the outer radius is $4x$ and the inner radius is $x^3$, so $$V = \pi\int_0^2\left[(4x)^2 - \left(x^3\right)^2\right]dx.$$` },
  { id: "bq811-f1b", type: "frq", skill: "u8", topic: "8.11", calc: false, set: "bq811-s1", part: "(b)", prompt: String.raw`Region $R$ is revolved about the $y$-axis. Find the volume of the solid generated.`,
    rows: [{ name: "Integral", earns: String.raw`$\pi\displaystyle\int_0^8\left[\left(y^{1/3}\right)^2 - \left(\dfrac{y}{4}\right)^2\right]dy$` }, { name: "Answer", earns: String.raw`$\dfrac{128\pi}{15}$` }],
    solution: String.raw`The graphs meet at $(2, 8)$. In terms of $y$, the outer radius is $x = y^{1/3}$ and the inner radius is $x = \dfrac{y}{4}$, for $0 \le y \le 8$. So $$V = \pi\int_0^8\left(y^{2/3} - \dfrac{y^2}{16}\right)dy = \pi\left[\dfrac{3y^{5/3}}{5} - \dfrac{y^3}{48}\right]_0^8 = \pi\left(\dfrac{96}{5} - \dfrac{32}{3}\right) = \dfrac{128\pi}{15}.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq811", name: "Topic 8.11 Quiz: Washer Method About an Axis", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
