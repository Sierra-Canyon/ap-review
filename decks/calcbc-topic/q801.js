// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq801-s1": { name: "Temperature of a cooling rod", label: "Free response", intro: String.raw`A metal rod is removed from a furnace and left to cool. The temperature of the rod, in degrees Celsius, $t$ minutes after it is removed is modeled by $T(t) = 20 + 80e^{-0.2t}$ for $0 \le t \le 10$.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator may be used on all parts.` }] }] },
};

const items = [
  { id: "bq801-001", type: "mcq", skill: "u8", topic: "8.1", calc: false, difficulty: "moderate",
    question: String.raw`What is the average value of $f(x) = 4\sin\left(\dfrac{x}{2}\right)$ on the interval $0 \le x \le \pi$?`,
    choices: [String.raw`$\frac{8}{\pi}$`, String.raw`$\frac{4}{\pi}$`, String.raw`$\frac{2}{\pi}$`, String.raw`$- \frac{8}{\pi}$`],
    why: [
      String.raw`An antiderivative of $4\sin\left(\dfrac{x}{2}\right)$ is $-8\cos\left(\dfrac{x}{2}\right)$, so $\displaystyle\int_0^{\pi} f(x)\,dx = -8\cos\dfrac{\pi}{2} + 8\cos 0 = 8$. The average value is $\dfrac{8}{\pi}$.`,
      String.raw`This uses $-4\cos\left(\dfrac{x}{2}\right)$ as the antiderivative. The chain rule gives a factor of $2$, since the derivative of $\cos\left(\dfrac{x}{2}\right)$ is $-\dfrac{1}{2}\sin\left(\dfrac{x}{2}\right)$.`,
      String.raw`This multiplies by $\dfrac{1}{2}$ instead of dividing by it, using $-\dfrac{4}{2}\cos\left(\dfrac{x}{2}\right)$ as the antiderivative.`,
      String.raw`This uses $8\cos\left(\dfrac{x}{2}\right)$ as the antiderivative. The antiderivative of $\sin$ is $-\cos$, so the sign is wrong.`,
    ], answer: 0 },
  { id: "bq801-002", type: "mcq", skill: "u8", topic: "8.1", calc: false, difficulty: "easy",
    question: String.raw`What is the average value of $f(x) = 3 x^{2} + 4 x + 1$ on the interval $0 \le x \le 2$?`,
    choices: [String.raw`$9$`, String.raw`$18$`, String.raw`$11$`, String.raw`$10$`],
    why: [
      String.raw`The average value is $\dfrac{1}{2}\displaystyle\int_{0}^{2} \left(3 x^{2} + 4 x + 1\right)dx = \dfrac{1}{2}\Big[x^{3} + 2 x^{2} + x\Big]_{0}^{2} = \dfrac{18}{2} = 9$.`,
      String.raw`This is the value of the integral, $18$, without dividing by the length of the interval, $2$.`,
      String.raw`This is the average of the endpoint values, $\dfrac{f(0) + f(2)}{2}$. The average value of a function comes from its integral, not from two of its values.`,
      String.raw`This is the average rate of change, $\dfrac{f(2) - f(0)}{2 - 0}$, the slope of a secant line, not the average value of $f$.`,
    ], answer: 0 },
  { id: "bq801-003", type: "mcq", skill: "u8", topic: "8.1", calc: false, difficulty: "easy",
    question: String.raw`What is the average value of $f(x) = \dfrac{4}{x^2}$ on the interval $1 \le x \le 4$?`,
    choices: [String.raw`$1$`, String.raw`$3$`, String.raw`$\frac{17}{8}$`, String.raw`$- \frac{5}{4}$`],
    why: [
      String.raw`The average value is $\dfrac{1}{4 - 1}\displaystyle\int_1^{4} \dfrac{4}{x^2}\,dx = \dfrac{1}{3}\Big[-\dfrac{4}{x}\Big]_1^{4} = \dfrac{1}{3}\left(3\right) = 1$.`,
      String.raw`This is the value of the integral, $3$, without dividing by the length of the interval, $3$.`,
      String.raw`This is the average of the endpoint values, $\dfrac{f(1) + f(4)}{2}$. The average value of a function comes from its integral, not from two of its values.`,
      String.raw`This is the average rate of change, $\dfrac{f(4) - f(1)}{4 - 1}$, the slope of a secant line, not the average value of $f$.`,
    ], answer: 0 },
  { id: "bq801-004", type: "mcq", skill: "u8", topic: "8.1", calc: false, difficulty: "moderate",
    question: String.raw`What is the average value of $f(x) = 2\left|x - 2\right|$ on the interval $0 \le x \le 4$?`,
    choices: [String.raw`$2$`, String.raw`$0$`, String.raw`$8$`, String.raw`$4$`],
    why: [
      String.raw`The graph of $f$ is two triangles above the $x$-axis that meet at $x = 2$. Their areas are $\dfrac{1}{2}(2)(4) = 4$ and $\dfrac{1}{2}(2)(4) = 4$, so $\displaystyle\int_0^{4} f(x)\,dx = 8$ and the average value is $\dfrac{8}{4} = 2$.`,
      String.raw`This integrates $2(x - 2)$ without the absolute value. Its part on $0 < x < 2$ is negative and cancels some of the area, but $f(x) \ge 0$ everywhere.`,
      String.raw`This is $\displaystyle\int_0^{4} f(x)\,dx = 8$ without dividing by the length of the interval, $4$.`,
      String.raw`This is the average of the endpoint values, $\dfrac{f(0) + f(4)}{2} = \dfrac{4 + 4}{2}$. The average value comes from the integral.`,
    ], answer: 0 },
  { id: "bq801-005", type: "mcq", skill: "u8", topic: "8.1", calc: false, difficulty: "moderate",
    question: String.raw`What is the average value of $f(x) = 3\sin\left(\dfrac{x}{2}\right)$ on the interval $0 \le x \le \pi$?`,
    choices: [String.raw`$\frac{6}{\pi}$`, String.raw`$\frac{3}{\pi}$`, String.raw`$\frac{3}{2 \pi}$`, String.raw`$- \frac{6}{\pi}$`],
    why: [
      String.raw`An antiderivative of $3\sin\left(\dfrac{x}{2}\right)$ is $-6\cos\left(\dfrac{x}{2}\right)$, so $\displaystyle\int_0^{\pi} f(x)\,dx = -6\cos\dfrac{\pi}{2} + 6\cos 0 = 6$. The average value is $\dfrac{6}{\pi}$.`,
      String.raw`This uses $-3\cos\left(\dfrac{x}{2}\right)$ as the antiderivative. The chain rule gives a factor of $2$, since the derivative of $\cos\left(\dfrac{x}{2}\right)$ is $-\dfrac{1}{2}\sin\left(\dfrac{x}{2}\right)$.`,
      String.raw`This multiplies by $\dfrac{1}{2}$ instead of dividing by it, using $-\dfrac{3}{2}\cos\left(\dfrac{x}{2}\right)$ as the antiderivative.`,
      String.raw`This uses $6\cos\left(\dfrac{x}{2}\right)$ as the antiderivative. The antiderivative of $\sin$ is $-\cos$, so the sign is wrong.`,
    ], answer: 0 },
  { id: "bq801-006", type: "mcq", skill: "u8", topic: "8.1", calc: false, difficulty: "easy",
    question: String.raw`What is the average value of $f(x) = 3 x^{2} - 2 x + 5$ on the interval $-1 \le x \le 2$?`,
    choices: [String.raw`$7$`, String.raw`$21$`, String.raw`$\frac{23}{2}$`, String.raw`$13$`],
    why: [
      String.raw`The average value is $\dfrac{1}{3}\displaystyle\int_{-1}^{2} \left(3 x^{2} - 2 x + 5\right)dx = \dfrac{1}{3}\Big[x^{3} - x^{2} + 5 x\Big]_{-1}^{2} = \dfrac{21}{3} = 7$.`,
      String.raw`This is the value of the integral, $21$, without dividing by the length of the interval, $3$.`,
      String.raw`This is the average of the endpoint values, $\dfrac{f(-1) + f(2)}{2}$. The average value of a function comes from its integral, not from two of its values.`,
      String.raw`This is $f(2)$, the value of $f$ at the right endpoint, not its average value over the interval.`,
    ], answer: 0 },
  { id: "bq801-f1a", type: "frq", skill: "u8", topic: "8.1", calc: true, set: "bq801-s1", part: "(a)", prompt: String.raw`Find the average temperature of the rod over the time interval $0 \le t \le 10$. Include units in your answer.`,
    rows: [{ name: "Average value setup", earns: String.raw`$\dfrac{1}{10 - 0}\displaystyle\int_0^{10} T(t)\,dt$` }, { name: "Answer with units", earns: String.raw`$54.587$ degrees Celsius` }],
    solution: String.raw`The average value of $T$ on $[0, 10]$ is $\dfrac{1}{10 - 0}\displaystyle\int_0^{10}\left(20 + 80e^{-0.2t}\right)dt = 54.587$ degrees Celsius.` },
  { id: "bq801-f1b", type: "frq", skill: "u8", topic: "8.1", calc: true, set: "bq801-s1", part: "(b)", prompt: String.raw`Find the time $c$, with $0 < c < 10$, at which the temperature of the rod equals its average temperature over $0 \le t \le 10$.`,
    rows: [{ name: "Answer", earns: String.raw`$T(c) = 54.587$ gives $c = 4.193$ minutes` }],
    solution: String.raw`Solve $20 + 80e^{-0.2c} = 54.587$. Then $e^{-0.2c} = 0.43233$ and $c = 4.193$ minutes.` },
  { id: "bq801-f1c", type: "frq", skill: "u8", topic: "8.1", calc: true, set: "bq801-s1", part: "(c)", prompt: String.raw`Find the average value of $T'(t)$ over the time interval $0 \le t \le 10$. Include units in your answer.`,
    rows: [{ name: "Answer with units", earns: String.raw`$\dfrac{T(10) - T(0)}{10 - 0} = -6.917$ degrees Celsius per minute` }],
    solution: String.raw`By the Fundamental Theorem of Calculus, $\dfrac{1}{10 - 0}\displaystyle\int_0^{10} T'(t)\,dt = \dfrac{T(10) - T(0)}{10} = \dfrac{(20 + 80e^{-2}) - 100}{10} = -6.917$ degrees Celsius per minute.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq801", name: "Topic 8.1 Quiz: Average Value of a Function", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
