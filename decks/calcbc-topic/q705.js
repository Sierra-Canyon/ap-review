// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq705-s1": { name: "Euler's method", label: "Free response", intro: String.raw`Let $y = f(x)$ be the solution to the differential equation below for $x > 0$ with $f(1) = 1$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$\dfrac{dy}{dx} = \dfrac{y^2}{x}$$` }] }] },
};

const items = [
  { id: "bq705-001", type: "mcq", skill: "u7", topic: "7.5", calc: false, difficulty: "easy",
    question: String.raw`A function $y = g(x)$ satisfies the differential equation $\dfrac{dy}{dx} = 3x - 2y$ and $g(3) = 4$. What is the approximation of $g(5)$ using one step of Euler's method?`,
    choices: [String.raw`$6$`, String.raw`$5$`, String.raw`$1$`, String.raw`$18$`],
    why: [
      String.raw`The slope at $(3, 4)$ is $1$. Then $g(5) \approx 4 + 2\cdot(1) = 6$.`,
      String.raw`This leaves out the step size. The change in $y$ is the slope times $h = 2$.`,
      String.raw`This is the slope at the starting point, not an approximation of $y$.`,
      String.raw`This uses the slope at $x = 5$ instead of at the starting point.`,
    ], answer: 0 },
  { id: "bq705-002", type: "mcq", skill: "u7", topic: "7.5", calc: false, difficulty: "moderate",
    question: String.raw`Let $y = g(x)$ be the solution of the differential equation $\dfrac{dy}{dx} = -xy$ with $g(3) = 3$. What is the approximation of $g(4)$ obtained by using Euler's method with 2 steps of size $h = 0.5$, starting at $x = 3$?`,
    choices: [String.raw`$1.125$`, String.raw`$-1.125$`, String.raw`$0.75$`, String.raw`$2.25$`],
    why: [
      String.raw`Each step uses $y_{\text{new}} = y_{\text{old}} + h\cdot f(x_{\text{old}}, y_{\text{old}})$. $y_{1} = 3 + 0.5\cdot(-9) = -1.5$; $y_{2} = -1.5 + 0.5\cdot(5.25) = 1.125$.`,
      String.raw`This takes 3 steps and overshoots, ending at $x = 4.5$.`,
      String.raw`This never updates $x$ in the slope, so every step uses the slope at $x = 3$.`,
      String.raw`This uses the slope at the right end of each step, $f(x + h, y)$. Euler's method uses the slope at the left end, $f(x, y)$.`,
    ], answer: 0 },
  { id: "bq705-003", type: "mcq", skill: "u7", topic: "7.5", calc: false, difficulty: "difficult",
    question: String.raw`Let $y = g(x)$ be the solution of $\dfrac{dy}{dx} = 2x - y$ with $g(-1) = 4$. Euler's method with 3 steps of equal size is used to approximate $g(2)$. What is the approximation?`,
    choices: [String.raw`$2$`, String.raw`$-50$`, String.raw`$0$`, String.raw`$-14$`],
    why: [
      String.raw`The step size is $h = \dfrac{2 + 1}{3} = 1$. The slopes are $2(-1) - 4 = -6$ at $(-1, 4)$, $0 - (-2) = 2$ at $(0, -2)$, and $2 - 0 = 2$ at $(1, 0)$, so the values are $-2$, $0$, and then $g(2) \approx 0 + 1(2) = 2$.`,
      String.raw`This uses a step size of $3$ for each of 3 steps, which runs past $x = 2$ to $x = 8$. The step size is the interval length divided by 3, which is $1$.`,
      String.raw`This takes 2 steps of size $1$ and stops at $x = 1$, short of $x = 2$.`,
      String.raw`This takes a single step of size $3$ across the whole interval. The problem asks for 3 steps of equal size.`,
    ], answer: 0 },
  { id: "bq705-004", type: "mcq", skill: "u7", topic: "7.5", calc: false, difficulty: "moderate",
    question: String.raw`Euler's method with step size $h = 0.5$ is applied to $\dfrac{dy}{dx} = y(2 - x)$ with initial condition $y(1) = 4$. What slope is used in the second step?`,
    choices: [String.raw`$3$`, String.raw`$6$`, String.raw`$4$`, String.raw`$2$`],
    why: [
      String.raw`After the first step, $y_1 = 4 + 0.5\cdot(4) = 6$ at $x_1 = 1.5$. The second step uses $f(1.5, 6) = 3$.`,
      String.raw`This uses the new $y$ but the old $x$. Both coordinates move after the first step.`,
      String.raw`This is the slope used in the first step, at $(1, 4)$.`,
      String.raw`This uses the new $x$ but the old $y$. Both coordinates move after the first step.`,
    ], answer: 0 },
  { id: "bq705-005", type: "mcq", skill: "u7", topic: "7.5", calc: false, difficulty: "difficult",
    question: String.raw`A function $y = g(x)$ satisfies $\dfrac{dy}{dx} = k\left(x + y\right)$, where $k$ is a constant, and $g(2) = 5$. One step of Euler's method with step size $h = 0.2$ gives the approximation $g(2.2) \approx 3.6$. What is the value of $k$?`,
    choices: [String.raw`$-1$`, String.raw`$-0.04$`, String.raw`$1$`, String.raw`$-0.2$`],
    why: [
      String.raw`One step gives $5 + 0.2\cdot k\cdot(7) = 3.6$. Then $k = \dfrac{3.6 - 5}{1.4} = -1$.`,
      String.raw`This multiplies by $h$ where the equation divides by $h$.`,
      String.raw`This has the wrong sign.`,
      String.raw`This leaves out the step size. The change in $y$ is $h\cdot k\cdot(x + y) = 0.2\cdot k\cdot(7)$.`,
    ], answer: 0 },
  { id: "bq705-006", type: "mcq", skill: "u7", topic: "7.5", calc: false, difficulty: "difficult",
    question: String.raw`Let $y = g(x)$ be the solution of $\dfrac{dy}{dx} = -\dfrac{x}{y}$ with $g(0) = 3$, and suppose $g(x) > 0$ for $0 \le x \le 0.75$. Euler's method with 3 steps of size 0.25 is used to approximate $g(0.75)$. Which statement is true?`,
    choices: [String.raw`The approximation is greater than $g(0.75)$ because the graph of $g$ is concave down on the interval.`, String.raw`The approximation is less than $g(0.75)$ because the graph of $g$ is concave down on the interval.`, String.raw`The approximation is greater than $g(0.75)$ because the graph of $g$ is concave up on the interval.`, String.raw`The approximation is less than $g(0.75)$ because the graph of $g$ is concave up on the interval.`],
    why: [
      String.raw`Differentiating, $\dfrac{d^{2}y}{dx^{2}} = - \dfrac{x^{2}}{y^{3}} - \dfrac{1}{y}$ (using $\dfrac{dy}{dx} = -\dfrac{x}{y}$), which is negative at $(0, 3)$ and keeps that sign on the interval. The graph is concave down, so the tangent lines lie above it and the approximation is greater than the true value.`,
      String.raw`Euler's method follows tangent lines. Where the graph is concave up, the tangent lines lie below it, so the approximation is too small; where it is concave down, the tangents lie above it. The relationship here is reversed.`,
      String.raw`The graph is concave down, not concave up. A concave up graph would also make the approximation less than the true value, not greater.`,
      String.raw`Both the comparison and the concavity are reversed.`,
    ], answer: 0 },
  { id: "bq705-f1a", type: "frq", skill: "u7", topic: "7.5", calc: false, set: "bq705-s1", part: "(a)", prompt: String.raw`Use Euler's method with two steps of equal size, starting at $x = 1$, to approximate $f(1.5)$. Show the computations that lead to your answer.`,
    rows: [{ name: "First step", earns: String.raw`Step size $0.25$; $f(1.25) \approx 1 + 0.25\cdot\dfrac{1^2}{1} = 1.25$` }, { name: "Second step and answer", earns: String.raw`$f(1.5) \approx 1.25 + 0.25\cdot\dfrac{1.25^2}{1.25} = 1.5625$` }],
    solution: String.raw`The step size is $h = \dfrac{1.5 - 1}{2} = 0.25$. At $(1, 1)$ the slope is $\dfrac{1^2}{1} = 1$, so $f(1.25) \approx 1 + 0.25(1) = 1.25$. At $(1.25, 1.25)$ the slope is $\dfrac{1.25^2}{1.25} = 1.25$, so $f(1.5) \approx 1.25 + 0.25(1.25) = 1.5625$.` },
  { id: "bq705-f1b", type: "frq", skill: "u7", topic: "7.5", calc: false, set: "bq705-s1", part: "(b)", prompt: String.raw`Find $\dfrac{d^2y}{dx^2}$ in terms of $x$ and $y$. Is the approximation in part (a) less than or greater than $f(1.5)$? Give a reason for your answer. (You may use the fact that $f(x) \ge 1$ for $1 \le x \le 1.5$.)`,
    rows: [{ name: "Second derivative with conclusion", earns: String.raw`$\dfrac{d^2y}{dx^2} = \dfrac{2y\cdot\frac{y^2}{x}\cdot x - y^2}{x^2} = \dfrac{2y^3 - y^2}{x^2} > 0$ for $y \ge 1$, so the solution is concave up and the approximation is less than $f(1.5)$` }],
    solution: String.raw`By the quotient rule, $\dfrac{d^2y}{dx^2} = \dfrac{x\cdot 2y\dfrac{dy}{dx} - y^2}{x^2} = \dfrac{2y\cdot y^2 - y^2}{x^2} = \dfrac{2y^3 - y^2}{x^2} = \dfrac{y^2(2y - 1)}{x^2}$. For $x > 0$ and $y \ge 1$, this is positive, so the graph of $f$ is concave up on $[1, 1.5]$. Each Euler segment then lies below the graph, so the approximation $1.5625$ is less than $f(1.5)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq705", name: "Topic 7.5 Quiz: Euler's Method", group: "Unit 7: Differential Equations", items: items.sort((a, b) => rank(a) - rank(b)) }] };
