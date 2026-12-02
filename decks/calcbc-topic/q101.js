// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq101-g1": { name: "Values of f near 1", label: "Table", intro: String.raw`The function $f$ is defined for all real numbers. The table gives selected values of $f$.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$0.9$", "$0.99$", "$1$", "$1.01$", "$1.1$"], rows: [["$f(x)$", "$1.53$", "$1.9503$", "$2$", "$2.0503$", "$2.53$"]] } }] }] },
  "bq101-s1": { name: "Rate of change of a square root", label: "Free response", intro: String.raw`Let $g(x) = \sqrt{x}$.`, sources: [] },
};

const items = [
  { id: "bq101-001", type: "mcq", skill: "u1", topic: "1.1", calc: false, difficulty: "moderate", set: "bq101-g1",
    question: String.raw`Based on the table, which of the following is the best estimate of the instantaneous rate of change of $f$ at $x = 1$?`,
    choices: [String.raw`$5.00$`, String.raw`$5.30$`, String.raw`$0.10$`, String.raw`$2.00$`],
    why: [
      String.raw`The closest inputs on each side of $1$ are $0.99$ and $1.01$: $\dfrac{f(1.01) - f(0.99)}{0.02} = \dfrac{2.0503 - 1.9503}{0.02} = 5.00$.`,
      String.raw`This is the average rate of change over $[1, 1.1]$. That interval lies on one side of $1$ and is the widest in the table, so it is a weaker estimate than the one from $0.99$ and $1.01$.`,
      String.raw`This is the change $f(1.01) - f(0.99)$, not divided by the change in $x$, $0.02$.`,
      String.raw`This is $f(1)$, the value of the function, not its rate of change.`,
    ], answer: 0 },
  { id: "bq101-002", type: "mcq", skill: "u1", topic: "1.1", calc: false, difficulty: "easy", set: "bq101-g1",
    question: String.raw`Based on the table, what is the average rate of change of $f$ over the interval $[0.9, 1]$?`,
    choices: [String.raw`$4.70$`, String.raw`$5.30$`, String.raw`$0.47$`, String.raw`$-4.70$`],
    why: [
      String.raw`$\dfrac{f(1) - f(0.9)}{1 - 0.9} = \dfrac{2 - 1.53}{0.1} = 4.70$.`,
      String.raw`This is the average rate of change over $[1, 1.1]$, the interval on the other side of $1$.`,
      String.raw`This is the change in $f$, $2 - 1.53$, not divided by the change in $x$, $0.1$.`,
      String.raw`This subtracts the values in one order and the inputs in the other, which flips the sign.`,
    ], answer: 0 },
  { id: "bq101-003", type: "mcq", skill: "u1", topic: "1.1", calc: false, difficulty: "easy", set: "bq101-g1",
    question: String.raw`Let $f(x) = x^{3} - 3 x$. What is the average rate of change of $f$ over the interval $[-1, 3]$?`,
    choices: [String.raw`$4$`, String.raw`$16$`, String.raw`$12$`, String.raw`$\frac{1}{4}$`],
    why: [
      String.raw`$\dfrac{f(3) - f(-1)}{3 + 1} = \dfrac{18 - 2}{4} = 4$.`,
      String.raw`$16$ is $f(3) - f(-1)$, the change in $f$, not divided by the length of the interval, $4$.`,
      String.raw`$12$ averages the slopes $f'(-1)$ and $f'(3)$. The average rate of change uses values of $f$ at the endpoints, not slopes.`,
      String.raw`This is $\dfrac{3 + 1}{f(3) - f(-1)}$, the change in $x$ over the change in $f$, which is upside down.`,
    ], answer: 0 },
  { id: "bq101-004", type: "mcq", skill: "u1", topic: "1.1", calc: false, difficulty: "easy", set: "bq101-g1",
    question: String.raw`Let $f(x) = x^{3} + 5 x$. What is the average rate of change of $f$ over the interval $[-2, 1]$?`,
    choices: [String.raw`$8$`, String.raw`$24$`, String.raw`$\frac{25}{2}$`, String.raw`$\frac{1}{8}$`],
    why: [
      String.raw`$\dfrac{f(1) - f(-2)}{1 + 2} = \dfrac{6 + 18}{3} = 8$.`,
      String.raw`$24$ is $f(1) - f(-2)$, the change in $f$, not divided by the length of the interval, $3$.`,
      String.raw`$\dfrac{25}{2}$ averages the slopes $f'(-2)$ and $f'(1)$. The average rate of change uses values of $f$ at the endpoints, not slopes.`,
      String.raw`This is $\dfrac{1 + 2}{f(1) - f(-2)}$, the change in $x$ over the change in $f$, which is upside down.`,
    ], answer: 0 },
  { id: "bq101-005", type: "mcq", skill: "u1", topic: "1.1", calc: false, difficulty: "moderate", set: "bq101-g1",
    question: String.raw`Let $f(x) = x^{2} + 3x$. Which of the following expressions gives the instantaneous rate of change of $f$ at $x = 3$?`,
    choices: [String.raw`$\lim_{h \to 0} \frac{(3 + h)^{2} + 3(3 + h) - 18}{h}$`, String.raw`$\frac{(3 + h)^{2} + 3(3 + h) - 18}{h}$`, String.raw`$\lim_{h \to 0} \left((3 + h)^{2} + 3(3 + h) - 18\right)$`, String.raw`$\lim_{h \to 0} \frac{(3 + h)^{2} + 3(3 + h)}{h}$`],
    why: [
      String.raw`The instantaneous rate of change is the limit, as $h \to 0$, of the average rate of change $\dfrac{f(3 + h) - f(3)}{h}$ over $[3, 3 + h]$, and $f(3) = 18$.`,
      String.raw`Without the limit, this is the average rate of change over an interval of length $h$, not the rate at an instant.`,
      String.raw`This limit is the change in $f$ as the interval shrinks, which is $0$. It is missing the division by $h$.`,
      String.raw`This divides $f(3 + h)$ by $h$ without subtracting $f(3) = 18$, so it is not a rate of change.`,
    ], answer: 0 },
  { id: "bq101-006", type: "mcq", skill: "u1", topic: "1.1", calc: false, difficulty: "moderate", set: "bq101-g1",
    question: String.raw`Let $f(x) = 2 x^{2} - 3 x$. What is $\displaystyle \lim_{h \to 0} \dfrac{f(1 + h) - f(1)}{h}$?`,
    choices: [String.raw`$1$`, String.raw`$-1$`, String.raw`$0$`, String.raw`$3$`],
    why: [
      String.raw`$f(1 + h) - f(1) = 2 h^{2} + h$. Dividing by $h$ gives $2 h + 1$ for $h \ne 0$, which approaches $1$ as $h \to 0$.`,
      String.raw`$-1$ is $f(1)$, the value of $f$, not the limit of the difference quotient.`,
      String.raw`Substituting $h = 0$ gives $\dfrac{0}{0}$, which is indeterminate, not $0$. Expand and divide by $h$ first.`,
      String.raw`This evaluates the simplified quotient $2 h + 1$ at $h = 1$ instead of letting $h$ approach $0$.`,
    ], answer: 0 },
  { id: "bq101-f1a", type: "frq", skill: "u1", topic: "1.1", calc: false, set: "bq101-s1", part: "(a)", prompt: String.raw`Find the average rate of change of $g$ over the interval $[4, 9]$.`,
    rows: [{ name: "Answer", earns: String.raw`$\dfrac{g(9) - g(4)}{9 - 4} = \dfrac{1}{5}$` }],
    solution: String.raw`$\dfrac{g(9) - g(4)}{9 - 4} = \dfrac{3 - 2}{5} = \dfrac{1}{5}$.` },
  { id: "bq101-f1b", type: "frq", skill: "u1", topic: "1.1", calc: false, set: "bq101-s1", part: "(b)", prompt: String.raw`Write a limit expression, in terms of $h$, that gives the instantaneous rate of change of $g$ at $x = 4$.`,
    rows: [{ name: "Limit expression", earns: String.raw`$\displaystyle \lim_{h \to 0} \dfrac{\sqrt{4 + h} - 2}{h}$` }],
    solution: String.raw`The instantaneous rate of change at $x = 4$ is the limit of the average rate of change over $[4, 4 + h]$ as $h \to 0$: $$\lim_{h \to 0} \dfrac{g(4 + h) - g(4)}{h} = \lim_{h \to 0} \dfrac{\sqrt{4 + h} - 2}{h}.$$` },
  { id: "bq101-f1c", type: "frq", skill: "u1", topic: "1.1", calc: false, set: "bq101-s1", part: "(c)", prompt: String.raw`Find the value of the limit in part (b).`,
    rows: [{ name: "Answer", earns: String.raw`$\dfrac{1}{4}$` }],
    solution: String.raw`Multiply by the conjugate: $$\dfrac{\sqrt{4 + h} - 2}{h} \cdot \dfrac{\sqrt{4 + h} + 2}{\sqrt{4 + h} + 2} = \dfrac{h}{h\left(\sqrt{4 + h} + 2\right)} = \dfrac{1}{\sqrt{4 + h} + 2}.$$ As $h \to 0$, this approaches $\dfrac{1}{2 + 2} = \dfrac{1}{4}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq101", name: "Topic 1.1 Quiz: Change at an Instant", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
