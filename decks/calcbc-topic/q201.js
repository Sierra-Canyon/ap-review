// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq201-s1": { name: "A model rocket", label: "Free response", intro: String.raw`A model rocket is launched from the ground. Its altitude, in meters above the ground, is $A(t) = t^{3} - 4t^{2} + 12t$, where $t$ is the time in seconds and $0 \le t \le 4$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq201-001", type: "mcq", skill: "u2", topic: "2.1", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = x^{2} + 5$. For $a \ne 4$, which of the following expressions gives the average rate of change of $f$ over the interval between $x = a$ and $x = 4$?`,
    choices: [String.raw`$\frac{a^{2} - 16}{a - 4}$`, String.raw`$\frac{a^{2} - 16}{4 - a}$`, String.raw`$\frac{a^{2} - 11}{a - 4}$`, String.raw`$\frac{2a - 8}{a - 4}$`],
    why: [
      String.raw`The average rate of change is $\dfrac{f(a) - f(4)}{a - 4} = \dfrac{(a^{2} + 5) - (16 + 5)}{a - 4} = \dfrac{a^{2} - 16}{a - 4}$. The constant $5$ cancels.`,
      String.raw`This reverses the order of subtraction in the denominator only. The numerator and denominator must both be (value at $a$) minus (value at $4$), or both the reverse.`,
      String.raw`This subtracts $4^{2} = 16$ in place of $f(4) = 21$, so the constant $5$ does not cancel.`,
      String.raw`This uses the derivative values $f'(a) = 2a$ and $f'(4) = 8$ in place of the function values $f(a)$ and $f(4)$.`,
    ], answer: 0 },
  { id: "bq201-002", type: "mcq", skill: "u2", topic: "2.1", calc: false, difficulty: "difficult",
    question: String.raw`Let $f(x) = x^{3} + kx$, where $k$ is a constant. The average rate of change of $f$ over the interval $[1, 3]$ is $19$. What is the value of $k$?`,
    choices: [String.raw`$6$`, String.raw`$- \frac{7}{2}$`, String.raw`$-8$`, String.raw`$4$`],
    why: [
      String.raw`$f(3) = 27 + 3k$ and $f(1) = 1 + k$, so $\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{26 + 2k}{2} = 13 + k$. Setting $13 + k = 19$ gives $k = 6$.`,
      String.raw`This solves $26 + 2k = 19$, which sets the change $f(3) - f(1)$ equal to $19$ without dividing by $3 - 1 = 2$.`,
      String.raw`This solves $f'(3) = 27 + k = 19$, the instantaneous rate at $x = 3$, not the average rate over $[1, 3]$.`,
      String.raw`This averages the rates at the endpoints: $\dfrac{f'(1) + f'(3)}{2} = \dfrac{(3 + k) + (27 + k)}{2} = 15 + k$. The average rate of change uses values of $f$, not of $f'$.`,
    ], answer: 0 },
  { id: "bq201-003", type: "mcq", skill: "u2", topic: "2.1", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = x^{2} + 5$. For $a \ne 2$, which of the following expressions gives the average rate of change of $f$ over the interval between $x = a$ and $x = 2$?`,
    choices: [String.raw`$\frac{a^{2} - 4}{a - 2}$`, String.raw`$\frac{a^{2} - 4}{2 - a}$`, String.raw`$\frac{a^{2} - -1}{a - 2}$`, String.raw`$\frac{2a - 4}{a - 2}$`],
    why: [
      String.raw`The average rate of change is $\dfrac{f(a) - f(2)}{a - 2} = \dfrac{(a^{2} + 5) - (4 + 5)}{a - 2} = \dfrac{a^{2} - 4}{a - 2}$. The constant $5$ cancels.`,
      String.raw`This reverses the order of subtraction in the denominator only. The numerator and denominator must both be (value at $a$) minus (value at $2$), or both the reverse.`,
      String.raw`This subtracts $2^{2} = 4$ in place of $f(2) = 9$, so the constant $5$ does not cancel.`,
      String.raw`This uses the derivative values $f'(a) = 2a$ and $f'(2) = 4$ in place of the function values $f(a)$ and $f(2)$.`,
    ], answer: 0 },
  { id: "bq201-004", type: "mcq", skill: "u2", topic: "2.1", calc: false, difficulty: "difficult",
    question: String.raw`Let $f(x) = x^{3} + kx$, where $k$ is a constant. The average rate of change of $f$ over the interval $[1, 3]$ is $22$. What is the value of $k$?`,
    choices: [String.raw`$9$`, String.raw`$-2$`, String.raw`$-5$`, String.raw`$7$`],
    why: [
      String.raw`$f(3) = 27 + 3k$ and $f(1) = 1 + k$, so $\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{26 + 2k}{2} = 13 + k$. Setting $13 + k = 22$ gives $k = 9$.`,
      String.raw`This solves $26 + 2k = 22$, which sets the change $f(3) - f(1)$ equal to $22$ without dividing by $3 - 1 = 2$.`,
      String.raw`This solves $f'(3) = 27 + k = 22$, the instantaneous rate at $x = 3$, not the average rate over $[1, 3]$.`,
      String.raw`This averages the rates at the endpoints: $\dfrac{f'(1) + f'(3)}{2} = \dfrac{(3 + k) + (27 + k)}{2} = 15 + k$. The average rate of change uses values of $f$, not of $f'$.`,
    ], answer: 0 },
  { id: "bq201-005", type: "mcq", skill: "u2", topic: "2.1", calc: false, difficulty: "easy",
    question: String.raw`The temperature of a liquid, in degrees Celsius, is $T(t) = - \frac{t^{3}}{3} + 4 t^{2} + 50$, where $t$ is measured in minutes. What is the average rate of change of $T$ over the interval $1 \le t \le 3$, in degrees Celsius per minute?`,
    choices: [String.raw`$\frac{35}{3}$`, String.raw`$\frac{70}{3}$`, String.raw`$15$`, String.raw`$\frac{196}{3}$`],
    why: [
      String.raw`$\dfrac{T(3) - T(1)}{3 - 1} = \dfrac{77 - \frac{161}{3}}{2} = \frac{35}{3}$ degrees per minute.`,
      String.raw`$\frac{70}{3}$ is $T(3) - T(1)$, the change in temperature, not divided by the $2$ minutes.`,
      String.raw`$15$ is $T'(3)$, the instantaneous rate at $t = 3$, not the average rate over the interval.`,
      String.raw`$\frac{196}{3}$ averages the two temperatures $T(1)$ and $T(3)$. A rate of change divides a change in $T$ by a change in $t$.`,
    ], answer: 0 },
  { id: "bq201-006", type: "mcq", skill: "u2", topic: "2.1", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = x^{2} + 1$. For $a \ne 4$, which of the following expressions gives the average rate of change of $f$ over the interval between $x = a$ and $x = 4$?`,
    choices: [String.raw`$\frac{a^{2} - 16}{a - 4}$`, String.raw`$\frac{a^{2} - 16}{4 - a}$`, String.raw`$\frac{a^{2} - 15}{a - 4}$`, String.raw`$\frac{2a - 8}{a - 4}$`],
    why: [
      String.raw`The average rate of change is $\dfrac{f(a) - f(4)}{a - 4} = \dfrac{(a^{2} + 1) - (16 + 1)}{a - 4} = \dfrac{a^{2} - 16}{a - 4}$. The constant $1$ cancels.`,
      String.raw`This reverses the order of subtraction in the denominator only. The numerator and denominator must both be (value at $a$) minus (value at $4$), or both the reverse.`,
      String.raw`This subtracts $4^{2} = 16$ in place of $f(4) = 17$, so the constant $1$ does not cancel.`,
      String.raw`This uses the derivative values $f'(a) = 2a$ and $f'(4) = 8$ in place of the function values $f(a)$ and $f(4)$.`,
    ], answer: 0 },
  { id: "bq201-f1a", type: "frq", skill: "u2", topic: "2.1", calc: false, set: "bq201-s1", part: "(a)",
    prompt: String.raw`Find the average rate of change of $A$ over the interval $1 \le t \le 3$. Include units.`,
    rows: [{ name: "Average rate of change", earns: String.raw`$\dfrac{A(3) - A(1)}{3 - 1} = 9$ meters per second, with units` }],
    solution: String.raw`$A(3) = 27 - 36 + 36 = 27$ and $A(1) = 1 - 4 + 12 = 9$. The average rate of change is $\dfrac{A(3) - A(1)}{3 - 1} = \dfrac{27 - 9}{2} = 9$ meters per second.` },
  { id: "bq201-f1b", type: "frq", skill: "u2", topic: "2.1", calc: false, set: "bq201-s1", part: "(b)",
    prompt: String.raw`Write a limit expression for the instantaneous rate of change of $A$ at $t = 2$, and evaluate the limit. Include units.`,
    rows: [
      { name: "Limit expression", earns: String.raw`$\displaystyle\lim_{h \to 0} \dfrac{A(2 + h) - A(2)}{h}$ (or an equivalent limit as $x \to 2$)` },
      { name: "Answer with units", earns: String.raw`$8$ meters per second` },
    ],
    solution: String.raw`The instantaneous rate of change at $t = 2$ is $\displaystyle\lim_{h \to 0} \dfrac{A(2 + h) - A(2)}{h}$.

$A(2) = 8 - 16 + 24 = 16$, and $A(2 + h) = (2 + h)^{3} - 4(2 + h)^{2} + 12(2 + h) = 16 + 8h + 2h^{2} + h^{3}$. So
$$\displaystyle\lim_{h \to 0} \dfrac{8h + 2h^{2} + h^{3}}{h} = \displaystyle\lim_{h \to 0} (8 + 2h + h^{2}) = 8.$$
The instantaneous rate of change at $t = 2$ is $8$ meters per second.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq201", name: "Topic 2.1 Quiz: Average and Instantaneous Rates of Change", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
