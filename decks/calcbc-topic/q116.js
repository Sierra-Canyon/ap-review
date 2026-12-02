// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq116-g1": { name: "Values of a continuous function", label: "Table", intro: String.raw`The function $f$ is continuous on the closed interval $[0, 6]$. The table gives selected values of $f$.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$0$", "$1$", "$3$", "$4$", "$6$"], rows: [["$f(x)$", "$2$", "$-1$", "$-2$", "$5$", "$5$"]] } }] }] },
  "bq116-s1": {
    name: "Applying the Intermediate Value Theorem",
    label: "Free response",
    intro: String.raw`Let $f(x) = 2^{x} - 3x$. The function $f$ is continuous for all real numbers.`,
    sources: [{ title: "", blocks: [] }],
  },
};

const items = [
  { id: "bq116-001", type: "mcq", skill: "u1", topic: "1.16", calc: false, difficulty: "moderate", set: "bq116-g1",
    question: String.raw`What is the least number of zeros that $f$ must have on the interval $[0, 6]$?`,
    choices: [String.raw`$2$`, String.raw`$1$`, String.raw`$3$`, String.raw`$0$`],
    why: [
      String.raw`$f$ is continuous, and its values change sign on $[0, 1]$, $[3, 4]$. By the Intermediate Value Theorem there is a zero in each of these intervals, so at least $2$.`,
      String.raw`This misses an interval where consecutive values have opposite signs. Count sign changes in both directions.`,
      String.raw`An interval where both values have the same sign does not guarantee a zero.`,
      String.raw`No table value is $0$, but $f$ is continuous, so each change in sign guarantees a zero between the inputs.`,
    ], answer: 0 },
  { id: "bq116-002", type: "mcq", skill: "u1", topic: "1.16", calc: false, difficulty: "moderate", set: "bq116-g1",
    question: String.raw`What is the least number of solutions that the equation $f(x) = 3$ must have on the interval $[0, 6]$?`,
    choices: [String.raw`$1$`, String.raw`$2$`, String.raw`$3$`, String.raw`$0$`],
    why: [
      String.raw`Compare each value with $3$. The value $3$ is strictly between consecutive values of $f$ on $[3, 4]$, so by the Intermediate Value Theorem there is a solution in each, at least $1$.`,
      String.raw`$2$ counts the sign changes of $f$, which locate solutions of $f(x) = 0$. The equation is $f(x) = 3$, so compare the values with $3$.`,
      String.raw`This counts an interval where both values are on the same side of the target, which does not guarantee a solution.`,
      String.raw`This misses an interval where the values cross the target, either rising or falling.`,
    ], answer: 0 },
  { id: "bq116-003", type: "mcq", skill: "u1", topic: "1.16", calc: false, difficulty: "easy", set: "bq116-g1",
    question: String.raw`The function $g$ is continuous on $[0, 5]$ with $g(0) = -1$ and $g(5) = 8$. Which of the following must be true?`,
    choices: [String.raw`$g(c) = 7$ for at least one $c$ in $(0, 5)$.`, String.raw`$g(c) = 10$ for at least one $c$ in $(0, 5)$.`, String.raw`$g$ is increasing on all of $[0, 5]$.`, String.raw`$g(c) = -3$ for at least one $c$ in $(0, 5)$.`],
    why: [
      String.raw`$7$ is between $-1$ and $8$, and $g$ is continuous on $[0, 5]$, so the Intermediate Value Theorem guarantees it.`,
      String.raw`$10$ is not between $-1$ and $8$, so the theorem says nothing about it.`,
      String.raw`Continuity with $g(b) > g(a)$ does not mean $g$ increases everywhere. It may rise and fall.`,
      String.raw`$-3$ is less than both $-1$ and $8$, so the theorem does not guarantee it.`,
    ], answer: 0 },
  { id: "bq116-004", type: "mcq", skill: "u1", topic: "1.16", calc: false, difficulty: "easy", set: "bq116-g1",
    question: String.raw`The function $g$ is continuous on $[-1, 3]$ with $g(-1) = -1$ and $g(3) = 10$. Which of the following must be true?`,
    choices: [String.raw`$g(c) = 1$ for at least one $c$ in $(-1, 3)$.`, String.raw`$g(c) = 12$ for at least one $c$ in $(-1, 3)$.`, String.raw`$g$ is increasing on all of $[-1, 3]$.`, String.raw`$g(c) = -3$ for at least one $c$ in $(-1, 3)$.`],
    why: [
      String.raw`$1$ is between $-1$ and $10$, and $g$ is continuous on $[-1, 3]$, so the Intermediate Value Theorem guarantees it.`,
      String.raw`$12$ is not between $-1$ and $10$, so the theorem says nothing about it.`,
      String.raw`Continuity with $g(b) > g(a)$ does not mean $g$ increases everywhere. It may rise and fall.`,
      String.raw`$-3$ is less than both $-1$ and $10$, so the theorem does not guarantee it.`,
    ], answer: 0 },
  { id: "bq116-005", type: "mcq", skill: "u1", topic: "1.16", calc: false, difficulty: "difficult", set: "bq116-g1",
    question: String.raw`The function $h$ is continuous on $[-2, 2]$ with $h(-2) = -1$ and $h(2) = 6$. Which of the following values must $h(c)$ equal for at least one $c$ in the open interval $(-2, 2)$?`,
    choices: [String.raw`$1$`, String.raw`$6$`, String.raw`$-2$`, String.raw`$7$`],
    why: [
      String.raw`$1$ is strictly between $-1$ and $6$, so by the Intermediate Value Theorem $h(c) = 1$ for some $c$ in $(-2, 2)$.`,
      String.raw`$h$ takes the value $6$ at $x = 2$, which is not in the open interval. The theorem guarantees only values strictly between $-1$ and $6$ inside it.`,
      String.raw`$-2$ is less than both endpoint values, so the theorem does not guarantee it.`,
      String.raw`$7$ is greater than both endpoint values, so the theorem does not guarantee it.`,
    ], answer: 0 },
  { id: "bq116-006", type: "mcq", skill: "u1", topic: "1.16", calc: false, difficulty: "difficult", set: "bq116-g1",
    question: String.raw`For which of the following functions does the Intermediate Value Theorem guarantee a solution of $f(x) = 0$ on the interval $[0, 2]$?`,
    choices: [String.raw`$f(x) = x^{2} - 3$`, String.raw`$f(x) = \frac{1}{x - 1}$`, String.raw`$f(x) = x^{2} + 2$`, String.raw`$f(x) = \frac{x - 1}{|x - 1|}$`],
    why: [
      String.raw`$f$ is a polynomial, so it is continuous on $[0, 2]$, and $f(0) = -3 < 0 < 1 = f(2)$. The theorem guarantees a zero in $(0, 2)$.`,
      String.raw`$f(0) = -1$ and $f(2) = 1$ have opposite signs, but $f$ is not continuous at $x = 1$, so the theorem does not apply. In fact $\dfrac{1}{x - 1}$ is never $0$.`,
      String.raw`$f$ is continuous, but $f(0) = 2$ and $f(2) = 6$ are both positive, so $0$ is not between them.`,
      String.raw`$f(0) = -1$ and $f(2) = 1$, but $f$ is undefined at $x = 1$ and jumps from $-1$ to $1$ there, so the theorem does not apply.`,
    ], answer: 0 },
  { id: "bq116-f1a", type: "frq", skill: "u1", topic: "1.16", calc: false, set: "bq116-s1", part: "(a)",
    prompt: String.raw`Show that $f(x) = 0$ has a solution on the interval $(0, 1)$. State the theorem that you use.`,
    rows: [{ name: "Values", earns: String.raw`$f(0) = 1 > 0$ and $f(1) = -1 < 0$` }, { name: "Conclusion with theorem", earns: String.raw`$f$ is continuous on $[0, 1]$ and $0$ is between $f(1)$ and $f(0)$, so by the Intermediate Value Theorem there is a $c$ in $(0, 1)$ with $f(c) = 0$` }],
    solution: String.raw`$f(0) = 2^{0} - 0 = 1$ and $f(1) = 2 - 3 = -1$. The function $f$ is continuous on $[0, 1]$, and $0$ is between $f(1) = -1$ and $f(0) = 1$. By the Intermediate Value Theorem, there is a $c$ in $(0, 1)$ with $f(c) = 0$.` },
  { id: "bq116-f1b", type: "frq", skill: "u1", topic: "1.16", calc: false, set: "bq116-s1", part: "(b)",
    prompt: String.raw`Show that $f(x) = 2$ has a solution on the interval $(3, 5)$.`,
    rows: [{ name: "Values and conclusion", earns: String.raw`$f(3) = -1$ and $f(5) = 17$; $f$ is continuous on $[3, 5]$ and $2$ is between $-1$ and $17$, so by the Intermediate Value Theorem there is a $c$ in $(3, 5)$ with $f(c) = 2$` }],
    solution: String.raw`$f(3) = 8 - 9 = -1$ and $f(5) = 32 - 15 = 17$. The function $f$ is continuous on $[3, 5]$, and $2$ is between $f(3) = -1$ and $f(5) = 17$. By the Intermediate Value Theorem, there is a $c$ in $(3, 5)$ with $f(c) = 2$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq116", name: "Topic 1.16 Quiz: Intermediate Value Theorem", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
