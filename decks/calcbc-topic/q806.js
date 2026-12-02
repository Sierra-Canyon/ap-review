// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq806-s1": { name: "Two graphs that cross three times", label: "Free response", intro: String.raw`Let $f(x) = x^3 + x^2$ and $g(x) = 6x$. The graphs of $f$ and $g$ enclose two regions.`, sources: [] },
};

const items = [
  { id: "bq806-m1", type: "mcq", skill: "u8", topic: "8.6", calc: false, difficulty: "easy", question: String.raw`What is the total area of the region enclosed by the graph of $y = x^3 - 4x$ and the $x$-axis?`,
    choices: [String.raw`$8$`, String.raw`$0$`, String.raw`$4$`, String.raw`$-4$`],
    why: [
      String.raw`The graph crosses the $x$-axis at $x = -2, 0, 2$. It is above the axis on $(-2, 0)$ and below it on $(0, 2)$, so the area is $\displaystyle\int_{-2}^{0}\left(x^3 - 4x\right)dx + \int_{0}^{2}\left(4x - x^3\right)dx = 4 + 4 = 8$.`,
      String.raw`This is $\displaystyle\int_{-2}^{2}\left(x^3 - 4x\right)dx$. The two regions are on opposite sides of the axis, so their signed contributions cancel.`,
      String.raw`This is the area of only one of the two regions.`,
      String.raw`This is $\displaystyle\int_0^2\left(x^3 - 4x\right)dx$, the signed value for one region, which lies below the axis.`,
    ], answer: 0 },
  { id: "bq806-m2", type: "mcq", skill: "u8", topic: "8.6", calc: false, difficulty: "moderate", question: String.raw`What is the area of the region enclosed by the graphs of $y = x^3$ and $y = 4x^2 - 3x$?`,
    choices: [String.raw`$\dfrac{37}{12}$`, String.raw`$-\dfrac{9}{4}$`, String.raw`$\dfrac{5}{12}$`, String.raw`$-\dfrac{37}{12}$`],
    why: [
      String.raw`The graphs meet where $x^3 - 4x^2 + 3x = x(x - 1)(x - 3) = 0$, at $x = 0, 1, 3$. The cubic is above the parabola on $(0, 1)$ and below it on $(1, 3)$, so the area is $\displaystyle\int_0^1\left(x^3 - 4x^2 + 3x\right)dx + \int_1^3\left(-x^3 + 4x^2 - 3x\right)dx = \dfrac{5}{12} + \dfrac{8}{3} = \dfrac{37}{12}$.`,
      String.raw`This is $\displaystyle\int_0^3\left(x^3 - 4x^2 + 3x\right)dx$. The cubic is above the parabola on one interval and below it on the other, so the signed values partly cancel.`,
      String.raw`This is the area of only the first region, $\displaystyle\int_0^1\left(x^3 - 4x^2 + 3x\right)dx$.`,
      String.raw`This subtracts in the wrong order on both intervals, which gives a negative value.`,
    ], answer: 0 },
  { id: "bq806-m3", type: "mcq", skill: "u8", topic: "8.6", calc: false, difficulty: "difficult", question: String.raw`Which of the following gives the area of the region enclosed by the graphs of $y = \sin x$ and $y = \sin 3x$ for $0 \le x \le \pi$?`,
    choices: [String.raw`$\displaystyle\int_0^{\pi/4}\left(\sin 3x - \sin x\right)dx + \int_{\pi/4}^{3\pi/4}\left(\sin x - \sin 3x\right)dx + \int_{3\pi/4}^{\pi}\left(\sin 3x - \sin x\right)dx$`, String.raw`$\displaystyle\int_0^{\pi}\left(\sin x - \sin 3x\right)dx$`, String.raw`$\displaystyle\int_0^{\pi/4}\left(\sin 3x - \sin x\right)dx + \int_{\pi/4}^{\pi}\left(\sin x - \sin 3x\right)dx$`, String.raw`$\displaystyle\int_0^{\pi/4}\left(\sin x - \sin 3x\right)dx + \int_{\pi/4}^{3\pi/4}\left(\sin 3x - \sin x\right)dx + \int_{3\pi/4}^{\pi}\left(\sin x - \sin 3x\right)dx$`],
    why: [
      String.raw`The graphs meet where $\sin 3x = \sin x$, which on $[0, \pi]$ gives $x = 0, \dfrac{\pi}{4}, \dfrac{3\pi}{4}, \pi$. At $x = \dfrac{\pi}{8}$, $\sin 3x > \sin x$; at $x = \dfrac{\pi}{2}$, $\sin x = 1 > \sin 3x = -1$; at $x = \dfrac{7\pi}{8}$, $\sin 3x > \sin x$. The area is the sum of the integrals of the upper graph minus the lower graph on the three intervals.`,
      String.raw`This uses a single integral, so the regions where $\sin 3x$ is greater are counted as negative area.`,
      String.raw`This switches graphs at $x = \dfrac{\pi}{4}$ but not at $x = \dfrac{3\pi}{4}$, so the last region is subtracted in the wrong order.`,
      String.raw`This has the correct limits but subtracts in the wrong order on all three intervals.`,
    ], answer: 0 },
  { id: "bq806-m4", type: "mcq", skill: "u8", topic: "8.6", calc: false, difficulty: "easy", question: String.raw`What is the area of the region enclosed by the graphs of $y = x^3$ and $y = \sqrt[3]{x}$?`,
    choices: [String.raw`$1$`, String.raw`$0$`, String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{3}{2}$`],
    why: [
      String.raw`The graphs meet at $x = -1, 0, 1$. On $(0, 1)$ the cube root is above the cubic, and the region on $(-1, 0)$ is its mirror image, so the area is $2\displaystyle\int_0^1\left(x^{1/3} - x^3\right)dx = 2\left(\dfrac{3}{4} - \dfrac{1}{4}\right) = 1$.`,
      String.raw`This is $\displaystyle\int_{-1}^{1}\left(x^{1/3} - x^3\right)dx$. The two regions are on opposite sides of the origin and their signed values cancel.`,
      String.raw`This is the area of only one of the two regions.`,
      String.raw`This is $2\displaystyle\int_0^1 x^{1/3}\,dx$, which does not subtract $x^3$.`,
    ], answer: 0 },
  { id: "bq806-m5", type: "mcq", skill: "u8", topic: "8.6", calc: false, difficulty: "easy", question: String.raw`The functions $f$ and $g$ are continuous on $[-2, 5]$, and their graphs intersect at exactly $x = -2$, $x = 1$, and $x = 5$. Also, $f(x) \ge g(x)$ on $[-2, 1]$ and $g(x) \ge f(x)$ on $[1, 5]$. Given that $\displaystyle\int_{-2}^{1} f(x)\,dx = 9$, $\displaystyle\int_{-2}^{1} g(x)\,dx = 3$, $\displaystyle\int_{1}^{5} f(x)\,dx = 4$, and $\displaystyle\int_{1}^{5} g(x)\,dx = 10$, what is the total area of the regions enclosed by the graphs of $f$ and $g$?`,
    choices: [String.raw`$12$`, String.raw`$0$`, String.raw`$6$`, String.raw`$-12$`],
    why: [
      String.raw`The area is $\displaystyle\int_{-2}^{1}\left(f - g\right)dx + \int_{1}^{5}\left(g - f\right)dx = (9 - 3) + (10 - 4) = 12$.`,
      String.raw`This is $\displaystyle\int_{-2}^{5}\left(f - g\right)dx = (9 - 3) + (4 - 10)$. On $[1, 5]$ the graph of $g$ is above the graph of $f$, so that part is counted as negative.`,
      String.raw`This is the area of only one of the two regions.`,
      String.raw`This subtracts in the wrong order on both intervals, $(3 - 9) + (4 - 10)$.`,
    ], answer: 0 },
  { id: "bq806-m6", type: "mcq", skill: "u8", topic: "8.6", calc: false, difficulty: "difficult", question: String.raw`What is the area of the region enclosed by the graphs of $y = x^4$ and $y = 2x^2$?`,
    choices: [String.raw`$\dfrac{16\sqrt{2}}{15}$`, String.raw`$\dfrac{8\sqrt{2}}{15}$`, String.raw`$-\dfrac{16\sqrt{2}}{15}$`, String.raw`$-\dfrac{32}{15}$`],
    why: [
      String.raw`The graphs meet where $x^4 = 2x^2$, so $x = 0, \pm\sqrt{2}$. On $\left(-\sqrt{2}, \sqrt{2}\right)$ the graph of $y = 2x^2$ is above $y = x^4$, so the area is $2\displaystyle\int_0^{\sqrt{2}}\left(2x^2 - x^4\right)dx = 2\left[\dfrac{2x^3}{3} - \dfrac{x^5}{5}\right]_0^{\sqrt{2}} = 2\left(\dfrac{4\sqrt{2}}{3} - \dfrac{4\sqrt{2}}{5}\right) = \dfrac{16\sqrt{2}}{15}$.`,
      String.raw`This is the area of only one of the two regions, $\displaystyle\int_0^{\sqrt{2}}\left(2x^2 - x^4\right)dx$.`,
      String.raw`This subtracts in the wrong order, $\displaystyle\int_{-\sqrt{2}}^{\sqrt{2}}\left(x^4 - 2x^2\right)dx$.`,
      String.raw`These limits, $x = \pm 2$, come from solving $x^2 = 2$ incorrectly. The graphs meet at $x = \pm\sqrt{2}$.`,
    ], answer: 0 },
  { id: "bq806-f1a", type: "frq", skill: "u8", topic: "8.6", calc: false, set: "bq806-s1", part: "(a)", prompt: String.raw`Find the $x$-coordinates of all points of intersection of the graphs of $f$ and $g$.`,
    rows: [{ name: "Intersection", earns: String.raw`$x = -3$, $x = 0$, and $x = 2$` }],
    solution: String.raw`Setting $f(x) = g(x)$ gives $x^3 + x^2 - 6x = x(x + 3)(x - 2) = 0$. The graphs intersect at $x = -3$, $x = 0$, and $x = 2$.` },
  { id: "bq806-f1b", type: "frq", skill: "u8", topic: "8.6", calc: false, set: "bq806-s1", part: "(b)", prompt: String.raw`Find the total area of the two regions enclosed by the graphs of $f$ and $g$.`,
    rows: [{ name: "First region", earns: String.raw`$\displaystyle\int_{-3}^{0}\left(f(x) - g(x)\right)dx$` }, { name: "Second region", earns: String.raw`$\displaystyle\int_{0}^{2}\left(g(x) - f(x)\right)dx$` }, { name: "Answer", earns: String.raw`$\dfrac{253}{12}$` }],
    solution: String.raw`Here $f(x) - g(x) = x(x + 3)(x - 2)$. This is positive on $(-3, 0)$, so $f$ is above $g$ there, and negative on $(0, 2)$, so $g$ is above $f$ there. The total area is $$\displaystyle\int_{-3}^{0}\left(x^3 + x^2 - 6x\right)dx + \int_{0}^{2}\left(6x - x^3 - x^2\right)dx = \dfrac{63}{4} + \dfrac{16}{3} = \dfrac{253}{12}.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq806", name: "Topic 8.6 Quiz: Curves with Several Intersections", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
