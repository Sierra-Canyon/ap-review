// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq804-s1": { name: "A region between a curve and a line", label: "Free response", intro: String.raw`Let $f(x) = \dfrac{9}{x}$ and $g(x) = 10 - x$. Let $R$ be the region enclosed by the graphs of $f$ and $g$.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 10], y: [0, 10], step: 1, width: 340, height: 300, xname: "x", yname: "y",
      fns: [{ f: (x) => 9 / x, from: 0.9, to: 10, label: "f" }, { f: (x) => 10 - x, from: 0, to: 10, label: "g" }], dots: [[1, 9, "closed"], [9, 1, "closed"]],
      alt: "Graphs of f(x) = 9/x and g(x) = 10 - x for x from 0 to 10. They cross at the points (1, 9) and (9, 1). Between these points the line g lies above the curve f, and the region R lies between them." }) }] }, { title: "", blocks: [{ p: String.raw`A calculator may not be used on any part.` }] }] },
};

const items = [
  { id: "bq804-001", type: "mcq", skill: "u8", topic: "8.4", calc: false, difficulty: "easy",
    question: String.raw`What is the area of the region enclosed by the graphs of $y = x^{2} - 3$ and $y = x - 1$?`,
    choices: [String.raw`$\frac{9}{2}$`, String.raw`$- \frac{9}{2}$`, String.raw`$- \frac{27}{2}$`, String.raw`$- \frac{3}{2}$`],
    why: [
      String.raw`The graphs meet where $x^{2} - 3 = x - 1$, so $\left(x + 1\right)\left(x - 2\right) = 0$ and $x = -1$ or $x = 2$. The line is above the parabola between them, so the area is $\displaystyle\int_{-1}^{2} \left(- x^{2} + x + 2\right)dx = \frac{9}{2}$.`,
      String.raw`This subtracts in the wrong order, the parabola minus the line, so the value is negative.`,
      String.raw`This drops the parentheses when subtracting: $\left(x - 1\right) - \left(x^{2} - 3\right)$ subtracts the whole quadratic, so the constant $-3$ changes sign.`,
      String.raw`This is $\displaystyle\int_{-1}^{2} \left(x - 1\right)dx$, the integral of the line alone. The parabola must be subtracted.`,
    ], answer: 0 },
  { id: "bq804-002", type: "mcq", skill: "u8", topic: "8.4", calc: false, difficulty: "easy",
    question: String.raw`Which of the following gives the area of the region enclosed by the graphs of $y = x^{2} + 2$ and $y = 5 - 2 x$?`,
    choices: [String.raw`$\displaystyle\int_{-3}^{1} \left(- x^{2} - 2 x + 3\right)dx$`, String.raw`$\displaystyle\int_{-3}^{1} \left(x^{2} + 2 x - 3\right)dx$`, String.raw`$\displaystyle\int_{0}^{1} \left(- x^{2} - 2 x + 3\right)dx$`, String.raw`$\displaystyle\int_{-3}^{1} \left(- x^{2} - 2 x + 7\right)dx$`],
    why: [
      String.raw`The graphs meet where $x^{2} + 2 x - 3 = 0$, so $x = -3$ and $x = 1$. Between them the line is on top, so the integrand is $\left(5 - 2 x\right) - \left(x^{2} + 2\right) = - x^{2} - 2 x + 3$.`,
      String.raw`This is the parabola minus the line, so its value is negative.`,
      String.raw`The region starts at $x = -3$, where the graphs meet, not at $x = 0$.`,
      String.raw`This drops the parentheses when subtracting the parabola, so the constant $2$ has the wrong sign.`,
    ], answer: 0 },
  { id: "bq804-003", type: "mcq", skill: "u8", topic: "8.4", calc: false, difficulty: "moderate",
    question: String.raw`What is the area of the region bounded by the graphs of $y = e^{x}$ and $y = e^{-x}$ and the vertical line $x = \ln 2$?`,
    choices: [String.raw`$\frac{1}{2}$`, String.raw`$\frac{3}{2}$`, String.raw`$- \frac{1}{2}$`, String.raw`$1$`],
    why: [
      String.raw`The graphs meet at $x = 0$, and $e^{x} > e^{-x}$ for $x > 0$. The area is $\displaystyle\int_0^{\ln 2} \left(e^{x} - e^{-x}\right)dx = \Big[e^{x} + e^{-x}\Big]_0^{\ln 2} = \left(2 + \dfrac{1}{2}\right) - 2 = \frac{1}{2}$.`,
      String.raw`This uses $e^{x} - e^{-x}$ as the antiderivative. The antiderivative of $e^{-x}$ is $-e^{-x}$, so subtracting it gives $+e^{-x}$.`,
      String.raw`This integrates $e^{-x} - e^{x}$, the lower curve minus the upper one, so the value is negative.`,
      String.raw`This is $\displaystyle\int_0^{\ln 2} e^{x}\,dx$, the area under $y = e^{x}$ alone. The area under $y = e^{-x}$ must be subtracted.`,
    ], answer: 0 },
  { id: "bq804-004", type: "mcq", skill: "u8", topic: "8.4", calc: true, difficulty: "moderate",
    question: String.raw`What is the area of the region in the first quadrant enclosed by the graphs of $y = 3\sin x$ and $y = \dfrac{x^2}{2}$?`,
    choices: [String.raw`$2.991$`, String.raw`$4.769$`, String.raw`$2.201$`, String.raw`$-2.991$`],
    why: [
      String.raw`The graphs meet at $x = 0$ and at $x = 2.201$, and $3\sin x$ is on top between them. The area is $\displaystyle\int_0^{2.201} \left(3 \sin x - \frac{x^{2}}{2}\right)dx = 2.991$.`,
      String.raw`This is the area under $y = 3\sin x$ alone. The area under $y = \dfrac{x^2}{2}$ must be subtracted.`,
      String.raw`This is the $x$-coordinate of the second intersection point, which is a limit of integration, not the area.`,
      String.raw`This subtracts the upper curve from the lower one, so the value is negative.`,
    ], answer: 0 },
  { id: "bq804-005", type: "mcq", skill: "u8", topic: "8.4", calc: false, difficulty: "easy",
    question: String.raw`Which of the following gives the area of the region enclosed by the graphs of $y = x^{2} - 2$ and $y = 3 x + 2$?`,
    choices: [String.raw`$\displaystyle\int_{-1}^{4} \left(- x^{2} + 3 x + 4\right)dx$`, String.raw`$\displaystyle\int_{-1}^{4} \left(x^{2} - 3 x - 4\right)dx$`, String.raw`$\displaystyle\int_{0}^{4} \left(- x^{2} + 3 x + 4\right)dx$`, String.raw`$\displaystyle\int_{-1}^{4} \left(- x^{2} + 3 x\right)dx$`],
    why: [
      String.raw`The graphs meet where $x^{2} - 3 x - 4 = 0$, so $x = -1$ and $x = 4$. Between them the line is on top, so the integrand is $\left(3 x + 2\right) - \left(x^{2} - 2\right) = - x^{2} + 3 x + 4$.`,
      String.raw`This is the parabola minus the line, so its value is negative.`,
      String.raw`The region starts at $x = -1$, where the graphs meet, not at $x = 0$.`,
      String.raw`This drops the parentheses when subtracting the parabola, so the constant $-2$ has the wrong sign.`,
    ], answer: 0 },
  { id: "bq804-m1", type: "mcq", skill: "u8", topic: "8.4", calc: false, difficulty: "moderate", question: String.raw`What is the area of the region bounded by the graphs of $y = \sin x$ and $y = \cos x$ and the vertical lines $x = 0$ and $x = \dfrac{\pi}{2}$?`,
    choices: [String.raw`$2\sqrt{2} - 2$`, String.raw`$0$`, String.raw`$\sqrt{2} - 1$`, String.raw`$2\sqrt{2}$`],
    why: [String.raw`The graphs cross at $x = \dfrac{\pi}{4}$. On $\left[0, \dfrac{\pi}{4}\right]$, $\cos x \ge \sin x$, and on $\left[\dfrac{\pi}{4}, \dfrac{\pi}{2}\right]$, $\sin x \ge \cos x$. The area is $\displaystyle\int_0^{\pi/4}(\cos x - \sin x)\,dx + \int_{\pi/4}^{\pi/2}(\sin x - \cos x)\,dx = (\sqrt{2} - 1) + (\sqrt{2} - 1) = 2\sqrt{2} - 2$.`, String.raw`This is $\displaystyle\int_0^{\pi/2}(\cos x - \sin x)\,dx$. The two pieces of the region have equal area but opposite signs, so they cancel. Area needs the top function minus the bottom function on each piece.`, String.raw`This is the area of only the piece on $\left[0, \dfrac{\pi}{4}\right]$. The piece on $\left[\dfrac{\pi}{4}, \dfrac{\pi}{2}\right]$ is also part of the region.`, String.raw`This counts each piece as $\sqrt{2}$ instead of $\sqrt{2} - 1$. It drops the value $1$ of the antiderivative $\sin x + \cos x$ at $x = 0$ on the first piece, and the value $-1$ of the antiderivative $-\cos x - \sin x$ at $x = \dfrac{\pi}{2}$ on the second.`], answer: 0 },
  { id: "bq804-f1a", type: "frq", skill: "u8", topic: "8.4", calc: false, set: "bq804-s1", part: "(a)", prompt: String.raw`Find the $x$-coordinates of the two points where the graphs of $f$ and $g$ intersect.`,
    rows: [{ name: "Intersection points", earns: String.raw`$\dfrac{9}{x} = 10 - x$ gives $x = 1$ and $x = 9$` }],
    solution: String.raw`Set $\dfrac{9}{x} = 10 - x$. Then $9 = 10x - x^2$, so $x^2 - 10x + 9 = (x - 1)(x - 9) = 0$ and $x = 1$ or $x = 9$.` },
  { id: "bq804-f1b", type: "frq", skill: "u8", topic: "8.4", calc: false, set: "bq804-s1", part: "(b)", prompt: String.raw`Find the area of $R$.`,
    rows: [{ name: "Integral with integrand and limits", earns: String.raw`$\displaystyle\int_1^9 \left((10 - x) - \dfrac{9}{x}\right)dx$` }, { name: "Answer", earns: String.raw`$40 - 9\ln 9 = 40 - 18\ln 3$` }],
    solution: String.raw`On $[1, 9]$ the graph of $g$ is above the graph of $f$, so the area is $\displaystyle\int_1^9 \left(10 - x - \dfrac{9}{x}\right)dx = \Big[10x - \dfrac{x^2}{2} - 9\ln x\Big]_1^9 = \left(90 - \dfrac{81}{2} - 9\ln 9\right) - \left(10 - \dfrac{1}{2}\right) = 40 - 9\ln 9$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq804", name: "Topic 8.4 Quiz: Area with Functions of x", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
