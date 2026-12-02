// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq203-g1": { name: "Snow on a roof", label: "Table", intro: String.raw`Snow falls on a flat roof during a storm. The depth of the snow on the roof, in inches, is given by a differentiable function $D$ of time $t$, in hours. Selected values of $D(t)$ are given in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (hours)`, String.raw`$0$`, String.raw`$2$`, String.raw`$5$`, String.raw`$7$`, String.raw`$10$`], rows: [[String.raw`$D(t)$ (inches)`, String.raw`$0$`, String.raw`$2$`, String.raw`$6$`, String.raw`$11$`, String.raw`$14$`]] } }] }] },
  "bq203-g2": { name: "Values of f", label: "Table", intro: String.raw`The function $f$ is differentiable for all real numbers. Selected values of $f$ are given in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$0$`, String.raw`$1$`, String.raw`$3$`, String.raw`$4$`, String.raw`$7$`], rows: [[String.raw`$f(x)$`, String.raw`$7$`, String.raw`$-3$`, String.raw`$1$`, String.raw`$4$`, String.raw`$-2$`]] } }] }] },
  "bq203-g3": { name: "Values of f for a product", label: "Table", intro: String.raw`The function $f$ is differentiable for all real numbers. Selected values of $f$ are given in the table below. Let $h(x) = x f(x)$.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$0$`, String.raw`$2$`, String.raw`$4$`, String.raw`$6$`, String.raw`$8$`], rows: [[String.raw`$f(x)$`, String.raw`$9$`, String.raw`$7$`, String.raw`$4$`, String.raw`$-5$`, String.raw`$-1$`]] } }] }] },
  "bq203-g4": { name: "Snow on a roof", label: "Table", intro: String.raw`Snow falls on a flat roof during a storm. The depth of the snow on the roof, in inches, is given by a differentiable function $D$ of time $t$, in hours. Selected values of $D(t)$ are given in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (hours)`, String.raw`$0$`, String.raw`$2$`, String.raw`$5$`, String.raw`$7$`, String.raw`$10$`], rows: [[String.raw`$D(t)$ (inches)`, String.raw`$0$`, String.raw`$2$`, String.raw`$7$`, String.raw`$15$`, String.raw`$21$`]] } }] }] },
  "bq203-g5": { name: "Values of f", label: "Table", intro: String.raw`The function $f$ is differentiable for all real numbers. Selected values of $f$ are given in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$0$`, String.raw`$1$`, String.raw`$3$`, String.raw`$4$`, String.raw`$7$`], rows: [[String.raw`$f(x)$`, String.raw`$-4$`, String.raw`$2$`, String.raw`$10$`, String.raw`$12$`, String.raw`$6$`]] } }] }] },
  "bq203-g6": { name: "Values of f for a product", label: "Table", intro: String.raw`The function $f$ is differentiable for all real numbers. Selected values of $f$ are given in the table below. Let $h(x) = x f(x)$.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$0$`, String.raw`$2$`, String.raw`$4$`, String.raw`$6$`, String.raw`$8$`], rows: [[String.raw`$f(x)$`, String.raw`$-2$`, String.raw`$5$`, String.raw`$2$`, String.raw`$1$`, String.raw`$-1$`]] } }] }] },
  "bq203-s1": { name: "A phone battery", label: "Free response", intro: String.raw`The charge remaining in a phone battery is $C(t)$ percent, where $C$ is a differentiable function of the time $t$ in hours since the phone was unplugged. Selected values of $C(t)$ are given in the table below.`,
    sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (hours)`, "$0$", "$2$", "$5$", "$9$", "$14$"], rows: [[String.raw`$C(t)$ (percent)`, "$100$", "$86$", "$70$", "$58$", "$47$"]] } }, { p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq203-001", type: "mcq", skill: "u2", topic: "2.3", calc: false, difficulty: "easy", set: "bq203-g1",
    question: String.raw`Based on the data in the table, which of the following is the best estimate of $D'(6)$, in inches per hour?`,
    choices: [String.raw`$2.5$`, String.raw`$5$`, String.raw`$0.4$`, String.raw`$1.4$`],
    why: [
      String.raw`$t = 6$ lies between the data points $t = 5$ and $t = 7$, so $D'(6) \approx \dfrac{D(7) - D(5)}{7 - 5} = \dfrac{11 - 6}{2} = 2.5$ inches per hour.`,
      String.raw`$5$ is $D(7) - D(5)$, the change in depth, without dividing by the $2$ hours.`,
      String.raw`This is $\dfrac{7 - 5}{D(7) - D(5)}$, the change in time over the change in depth, which is the reciprocal of the rate.`,
      String.raw`This is $\dfrac{D(10) - D(0)}{10}$, the average rate over the whole storm, which is a poor estimate at one time.`,
    ], answer: 0 },
  { id: "bq203-002", type: "mcq", skill: "u2", topic: "2.3", calc: false, difficulty: "moderate", set: "bq203-g2",
    question: String.raw`Each derivative below is estimated by the difference quotient of the two table values on either side of it. Which estimate is the greatest?`,
    choices: [String.raw`$f'(3.5)$`, String.raw`$f'(0.5)$`, String.raw`$f'(2)$`, String.raw`$f'(5.5)$`],
    why: [
      String.raw`The estimates are $f'(0.5) \approx -10$, $f'(2) \approx 2$, $f'(3.5) \approx 3$, $f'(5.5) \approx -2$. The greatest is $f'(3.5)$: $\dfrac{f(4) - f(3)}{4 - 3} = \dfrac{4 - 1}{1} = 3$.`,
      String.raw`$\dfrac{f(1) - f(0)}{1 - 0} = \dfrac{-3 - 7}{1} = -10$, which is less than $f'(3.5) \approx 3$.`,
      String.raw`$f$ changes the most, by $4$, over $[1, 3]$, but that change is spread over $2$ units: $\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{1 + 3}{2} = 2$. The estimate divides by the change in $x$.`,
      String.raw`$\dfrac{f(7) - f(4)}{7 - 4} = \dfrac{-2 - 4}{3} = -2$, which is less than $f'(3.5) \approx 3$.`,
    ], answer: 0 },
  { id: "bq203-003", type: "mcq", skill: "u2", topic: "2.3", calc: false, difficulty: "difficult", set: "bq203-g3",
    question: String.raw`Using the values of $f$ at $x = 2$ and $x = 6$ to estimate $f'(4)$, what is the estimate of $h'(4)$?`,
    choices: [String.raw`$-8$`, String.raw`$-12$`, String.raw`$1$`, String.raw`$-3$`],
    why: [
      String.raw`$f'(4) \approx \dfrac{f(6) - f(2)}{6 - 2} = \dfrac{-5 - 7}{4} = -3$. By the product rule, $h'(4) = f(4) + 4f'(4) \approx 4 + 4\left(-3\right) = -8$.`,
      String.raw`This is $4f'(4)$ alone. The product rule also gives the term $(1) \cdot f(4) = 4$.`,
      String.raw`This is $f(4) + f'(4)$, which leaves the factor $x = 4$ off the second term of the product rule.`,
      String.raw`$-3$ is the estimate of $f'(4)$, not of $h'(4)$.`,
    ], answer: 0 },
  { id: "bq203-004", type: "mcq", skill: "u2", topic: "2.3", calc: false, difficulty: "easy", set: "bq203-g4",
    question: String.raw`Based on the data in the table, which of the following is the best estimate of $D'(6)$, in inches per hour?`,
    choices: [String.raw`$4$`, String.raw`$8$`, String.raw`$0.25$`, String.raw`$2.1$`],
    why: [
      String.raw`$t = 6$ lies between the data points $t = 5$ and $t = 7$, so $D'(6) \approx \dfrac{D(7) - D(5)}{7 - 5} = \dfrac{15 - 7}{2} = 4$ inches per hour.`,
      String.raw`$8$ is $D(7) - D(5)$, the change in depth, without dividing by the $2$ hours.`,
      String.raw`This is $\dfrac{7 - 5}{D(7) - D(5)}$, the change in time over the change in depth, which is the reciprocal of the rate.`,
      String.raw`This is $\dfrac{D(10) - D(0)}{10}$, the average rate over the whole storm, which is a poor estimate at one time.`,
    ], answer: 0 },
  { id: "bq203-005", type: "mcq", skill: "u2", topic: "2.3", calc: false, difficulty: "moderate", set: "bq203-g5",
    question: String.raw`Each derivative below is estimated by the difference quotient of the two table values on either side of it. Which estimate is the greatest?`,
    choices: [String.raw`$f'(0.5)$`, String.raw`$f'(2)$`, String.raw`$f'(3.5)$`, String.raw`$f'(5.5)$`],
    why: [
      String.raw`The estimates are $f'(0.5) \approx 6$, $f'(2) \approx 4$, $f'(3.5) \approx 2$, $f'(5.5) \approx -2$. The greatest is $f'(0.5)$: $\dfrac{f(1) - f(0)}{1 - 0} = \dfrac{2 + 4}{1} = 6$.`,
      String.raw`$f$ changes the most, by $8$, over $[1, 3]$, but that change is spread over $2$ units: $\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{10 - 2}{2} = 4$. The estimate divides by the change in $x$.`,
      String.raw`$\dfrac{f(4) - f(3)}{4 - 3} = \dfrac{12 - 10}{1} = 2$, which is less than $f'(0.5) \approx 6$.`,
      String.raw`$\dfrac{f(7) - f(4)}{7 - 4} = \dfrac{6 - 12}{3} = -2$, which is less than $f'(0.5) \approx 6$.`,
    ], answer: 0 },
  { id: "bq203-006", type: "mcq", skill: "u2", topic: "2.3", calc: false, difficulty: "difficult", set: "bq203-g6",
    question: String.raw`Using the values of $f$ at $x = 2$ and $x = 6$ to estimate $f'(4)$, what is the estimate of $h'(4)$?`,
    choices: [String.raw`$-2$`, String.raw`$-4$`, String.raw`$1$`, String.raw`$-1$`],
    why: [
      String.raw`$f'(4) \approx \dfrac{f(6) - f(2)}{6 - 2} = \dfrac{1 - 5}{4} = -1$. By the product rule, $h'(4) = f(4) + 4f'(4) \approx 2 + 4\left(-1\right) = -2$.`,
      String.raw`This is $4f'(4)$ alone. The product rule also gives the term $(1) \cdot f(4) = 2$.`,
      String.raw`This is $f(4) + f'(4)$, which leaves the factor $x = 4$ off the second term of the product rule.`,
      String.raw`$-1$ is the estimate of $f'(4)$, not of $h'(4)$.`,
    ], answer: 0 },
  { id: "bq203-f1a", type: "frq", skill: "u2", topic: "2.3", calc: false, set: "bq203-s1", part: "(a)",
    prompt: String.raw`Use the data in the table to estimate $C'(7)$. Show the computation that leads to your estimate, and include units.`,
    rows: [
      { name: "Difference quotient", earns: String.raw`$\dfrac{C(9) - C(5)}{9 - 5} = \dfrac{58 - 70}{9 - 5}$` },
      { name: "Estimate with units", earns: String.raw`$-3$ percent per hour` },
    ],
    solution: String.raw`The values of $t$ nearest $7$ on each side are $5$ and $9$. So $C'(7) \approx \dfrac{C(9) - C(5)}{9 - 5} = \dfrac{58 - 70}{4} = -3$ percent per hour.` },
  { id: "bq203-f1b", type: "frq", skill: "u2", topic: "2.3", calc: false, set: "bq203-s1", part: "(b)",
    prompt: String.raw`Use the data in the table to estimate $C'(11.5)$. Is the charge decreasing more quickly at $t = 7$ or at $t = 11.5$? Give a reason for your answer.`,
    rows: [
      { name: "Estimate of C'(11.5)", earns: String.raw`$\dfrac{C(14) - C(9)}{14 - 9} = \dfrac{47 - 58}{5} = -2.2$ percent per hour` },
      { name: "Conclusion with reason", earns: String.raw`The charge decreases more quickly at $t = 7$, because $-3 < -2.2$ (the rate at $t = 7$ is more negative)` },
    ],
    solution: String.raw`$C'(11.5) \approx \dfrac{C(14) - C(9)}{14 - 9} = \dfrac{47 - 58}{5} = -2.2$ percent per hour.

The estimate at $t = 7$ is $-3$ percent per hour, and $-3 < -2.2$. The charge is decreasing more quickly at $t = 7$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq203", name: "Topic 2.3 Quiz: Estimating Derivatives at a Point", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
