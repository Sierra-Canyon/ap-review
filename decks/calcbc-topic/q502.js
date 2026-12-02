// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq502-s1": { name: "Absolute extrema on a closed interval", label: "Free response", intro: String.raw`Let $f(x) = x\sqrt{6 - x}$ for $x \le 6$.`, sources: [{ title: "", blocks: [{ p: String.raw`Let $f(x) = x\sqrt{6 - x}$ for $x \le 6$.` }] }] },
};

const items = [
  { id: "bq502-001", type: "mcq", skill: "u5", topic: "5.2", calc: false, difficulty: "moderate",
    question: String.raw`What is the absolute minimum value of $f(x) = x^{3} - 12 x$ on $\left[-1, 4\right]$?`,
    choices: [String.raw`$-16$`, String.raw`$2$`, String.raw`$11$`, String.raw`$16$`],
    why: [
      String.raw`$f'(x) = 3x^{2} - 12$ is $0$ at $x = \pm 2$. The candidates in the interval are $f(-1) = 11$, $f(2) = -16$, $f(4) = 16$. The smallest is $-16$.`,
      String.raw`$2$ is the $x$-value where the minimum occurs, not the minimum value.`,
      String.raw`$11$ is $f(-1)$, the value at the left endpoint. The value at the critical point $x = 2$ is smaller.`,
      String.raw`$16$ is the absolute maximum value, the largest of the candidates.`,
    ], answer: 0 },
  { id: "bq502-002", type: "mcq", skill: "u5", topic: "5.2", calc: false, difficulty: "moderate",
    question: String.raw`What is the absolute minimum value of $f(x) = x^{3} - 3 x$ on $\left[-1, 4\right]$?`,
    choices: [String.raw`$-2$`, String.raw`$1$`, String.raw`$2$`, String.raw`$52$`],
    why: [
      String.raw`$f'(x) = 3x^{2} - 3$ is $0$ at $x = \pm 1$. The candidates in the interval are $f(-1) = 2$, $f(1) = -2$, $f(4) = 52$. The smallest is $-2$.`,
      String.raw`$1$ is the $x$-value where the minimum occurs, not the minimum value.`,
      String.raw`$2$ is $f(-1)$, the value at the left endpoint. The value at the critical point $x = 1$ is smaller.`,
      String.raw`$52$ is the absolute maximum value, the largest of the candidates.`,
    ], answer: 0 },
  { id: "bq502-003", type: "mcq", skill: "u5", topic: "5.2", calc: false, difficulty: "moderate",
    question: String.raw`How many critical points does $f$ have in the open interval $(-3, 4)$?`,
    choices: [String.raw`$5$`, String.raw`$3$`, String.raw`$1$`, String.raw`$7$`],
    why: [
      String.raw`Each piece is a line, so $f'$ is never $0$ on a piece. At every corner the slopes from the left and right differ, so $f'$ does not exist there, and $f$ is defined there. The corners are at $x = -1$, $x = 0$, $x = 1$, $x = 2$, $x = 3$, so $f$ has $5$ critical points.`,
      String.raw`This counts only the corners where $f$ changes direction, the relative extrema. At $x = 0$ the graph keeps going the same way, but $f'(0)$ still does not exist, so it is a critical point.`,
      String.raw`This counts the zeros of $f$, where the graph meets the $x$-axis. Critical points come from $f'$.`,
      String.raw`This also counts the two endpoints. They are candidates for absolute extrema on the closed interval, but they are not in the open interval.`,
    ], answer: 0 },
  { id: "bq502-004", type: "mcq", skill: "u5", topic: "5.2", calc: false, difficulty: "moderate",
    question: String.raw`How many critical points does $f$ have in the open interval $(-2, 4)$?`,
    choices: [String.raw`$4$`, String.raw`$3$`, String.raw`$1$`, String.raw`$6$`],
    why: [
      String.raw`Each piece is a line, so $f'$ is never $0$ on a piece. At every corner the slopes from the left and right differ, so $f'$ does not exist there, and $f$ is defined there. The corners are at $x = 0$, $x = 1$, $x = 2$, $x = 3$, so $f$ has $4$ critical points.`,
      String.raw`This counts only the corners where $f$ changes direction, the relative extrema. At $x = 2$ the graph keeps going the same way, but $f'(2)$ still does not exist, so it is a critical point.`,
      String.raw`This counts the zeros of $f$, where the graph meets the $x$-axis. Critical points come from $f'$.`,
      String.raw`This also counts the two endpoints. They are candidates for absolute extrema on the closed interval, but they are not in the open interval.`,
    ], answer: 0 },
  { id: "bq502-005", type: "mcq", skill: "u5", topic: "5.2", calc: false, difficulty: "moderate",
    question: String.raw`At what value of $x$ does $f$ attain its absolute maximum on $[-3, 3]$?`,
    choices: [String.raw`$x = 3$`, String.raw`$x = -1$`, String.raw`$x = 2$`, String.raw`$x = -3$`],
    why: [
      String.raw`On a closed interval the absolute maximum is at a critical point or an endpoint. The highest point of the graph is the endpoint $(3, 2)$.`,
      String.raw`$f$ has a relative maximum at $x = -1$, with $f(-1) = -1$, but the endpoint value $f(3) = 2$ is larger.`,
      String.raw`$2$ is the absolute maximum value, $f(3)$, not the $x$-value where it occurs.`,
      String.raw`$f(-3) = -3$, which is not the largest value on the interval.`,
    ], answer: 0 },
  { id: "bq502-006", type: "mcq", skill: "u5", topic: "5.2", calc: false, difficulty: "moderate",
    question: String.raw`What is the absolute minimum value of $f(x) = x^{3} - 3 x$ on $\left[-1, 3\right]$?`,
    choices: [String.raw`$-2$`, String.raw`$1$`, String.raw`$2$`, String.raw`$18$`],
    why: [
      String.raw`$f'(x) = 3x^{2} - 3$ is $0$ at $x = \pm 1$. The candidates in the interval are $f(-1) = 2$, $f(1) = -2$, $f(3) = 18$. The smallest is $-2$.`,
      String.raw`$1$ is the $x$-value where the minimum occurs, not the minimum value.`,
      String.raw`$2$ is $f(-1)$, the value at the left endpoint. The value at the critical point $x = 1$ is smaller.`,
      String.raw`$18$ is the absolute maximum value, the largest of the candidates.`,
    ], answer: 0 },
  { id: "bq502-f1a", type: "frq", skill: "u5", topic: "5.2", calc: false, set: "bq502-s1", part: "(a)",
    prompt: String.raw`Find $f'(x)$. Then find every critical point of $f$ in the open interval $(-3, 6)$.`,
    rows: [
      { name: "Derivative", earns: String.raw`$f'(x) = \sqrt{6 - x} - \dfrac{x}{2\sqrt{6 - x}}$, or an equivalent form such as $\dfrac{3(4 - x)}{2\sqrt{6 - x}}$.` },
      { name: "Critical point", earns: String.raw`$f'(x) = 0$ only at $x = 4$. $f'(x)$ is defined for every $x$ in $(-3, 6)$, so $x = 4$ is the only critical point.` },
    ],
    solution: String.raw`$f'(x) = \sqrt{6 - x} + x \cdot \dfrac{-1}{2\sqrt{6 - x}} = \dfrac{2(6 - x) - x}{2\sqrt{6 - x}} = \dfrac{3(4 - x)}{2\sqrt{6 - x}}$. On $(-3, 6)$ the denominator is positive, so $f'(x)$ exists everywhere there, and $f'(x) = 0$ only when $x = 4$. The only critical point is $x = 4$.` },
  { id: "bq502-f1b", type: "frq", skill: "u5", topic: "5.2", calc: false, set: "bq502-s1", part: "(b)",
    prompt: String.raw`Find the absolute maximum value and the absolute minimum value of $f$ on the closed interval $[-3, 6]$. Justify your answers.`,
    rows: [
      { name: "Values at the candidates", earns: String.raw`$f(-3) = -9$, $f(4) = 4\sqrt{2}$, $f(6) = 0$.` },
      { name: "Conclusion", earns: String.raw`Absolute maximum value $4\sqrt{2}$ and absolute minimum value $-9$, from comparing the values at the critical point and the endpoints, since $f$ is continuous on $[-3, 6]$.` },
    ],
    solution: String.raw`$f$ is continuous on $[-3, 6]$, so it attains an absolute maximum and minimum there, at a critical point or an endpoint. The candidates are $x = -3$, $x = 4$, and $x = 6$. $f(-3) = -3\sqrt{9} = -9$, $f(4) = 4\sqrt{2}$, and $f(6) = 0$. The greatest is $4\sqrt{2}$, so the absolute maximum value is $4\sqrt{2}$. The least is $-9$, so the absolute minimum value is $-9$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq502", name: "Topic 5.2 Quiz: Extrema and Critical Points", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
