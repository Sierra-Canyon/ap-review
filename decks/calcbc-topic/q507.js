// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq507-006-s": { name: "Values of f' and f''", label: "Table", intro: String.raw`The function $f$ has a continuous second derivative. Selected values of $f'$ and $f''$ are given in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$-3$`, String.raw`$-1$`, String.raw`$0$`, String.raw`$2$`, String.raw`$3$`], rows: [[String.raw`$f'(x)$`, String.raw`$0$`, String.raw`$1$`, String.raw`$0$`, String.raw`$0$`, String.raw`$2$`], [String.raw`$f''(x)$`, String.raw`$0$`, String.raw`$-3$`, String.raw`$7$`, String.raw`$-5$`, String.raw`$0$`]] } }] }] },
  "bq507-s1": { name: "A quartic function", label: "Free response", intro: String.raw`Let $f$ be the function defined by $f(x) = x^4 - 4x^3 + 10$ for all real numbers $x$.`,
    sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq507-001", type: "mcq", skill: "u5", topic: "5.7", calc: false, difficulty: "easy",
    question: String.raw`For $f(x) = x^{3} + \frac{3 x^{2}}{2} - 6 x$, $f'(1) = 0$. What does the Second Derivative Test say about $f$ at $x = 1$?`,
    choices: [String.raw`$f$ has a relative minimum there, because $f''(1) = 9$.`, String.raw`$f$ has a relative maximum there, because $f''(1) = 9$.`, String.raw`$f$ has a point of inflection there, because $f'(1) = 0$.`, String.raw`The test gives no conclusion, because $f'(1) = 0$.`],
    why: [
      String.raw`$f''(x) = 3 \left(2 x + 1\right)$, so $f''(1) = 9$. A positive second derivative at a critical point gives a relative minimum.`,
      String.raw`The test is reversed. A negative second derivative means concave down, a maximum; a positive one means a minimum.`,
      String.raw`A point of inflection needs $f''$ to change sign. $f'(c) = 0$ marks a horizontal tangent.`,
      String.raw`The test needs $f'(c) = 0$ and fails only when $f''(c) = 0$.`,
    ], answer: 0 },
  { id: "bq507-002", type: "mcq", skill: "u5", topic: "5.7", calc: false, difficulty: "difficult",
    question: String.raw`For $f(x) = -x^{6}$, $f'(0) = 0$ and $f''(0) = 0$. Which statement is true?`,
    choices: [String.raw`The Second Derivative Test gives no conclusion, but $f$ has a relative maximum at $x = 0$.`, String.raw`The Second Derivative Test gives no conclusion, and $f$ has a point of inflection at $x = 0$.`, String.raw`$f$ has no relative extremum at $x = 0$, because the Second Derivative Test gives $f''(0) = 0$.`, String.raw`The Second Derivative Test gives no conclusion, but $f$ has a relative minimum at $x = 0$.`],
    why: [
      String.raw`When $f''(c) = 0$ the test fails. The First Derivative Test shows $f'$ changes from positive to negative at $0$, so it is a relative maximum.`,
      String.raw`$f''(x) = -30x^{4}$ does not change sign at $0$, so there is no point of inflection.`,
      String.raw`$f''(0) = 0$ only means the test gives no conclusion. The First Derivative Test still applies.`,
      String.raw`$f'$ changes from positive to negative at $0$, which is a relative maximum.`,
    ], answer: 0 },
  { id: "bq507-003", type: "mcq", skill: "u5", topic: "5.7", calc: false, difficulty: "easy",
    question: String.raw`For $f(x) = x^{3} - \frac{9 x^{2}}{2} + 6 x$, $f'(2) = 0$. What does the Second Derivative Test say about $f$ at $x = 2$?`,
    choices: [String.raw`$f$ has a relative minimum there, because $f''(2) = 3$.`, String.raw`$f$ has a relative maximum there, because $f''(2) = 3$.`, String.raw`$f$ has a point of inflection there, because $f'(2) = 0$.`, String.raw`The test gives no conclusion, because $f'(2) = 0$.`],
    why: [
      String.raw`$f''(x) = 3 \left(2 x - 3\right)$, so $f''(2) = 3$. A positive second derivative at a critical point gives a relative minimum.`,
      String.raw`The test is reversed. A negative second derivative means concave down, a maximum; a positive one means a minimum.`,
      String.raw`A point of inflection needs $f''$ to change sign. $f'(c) = 0$ marks a horizontal tangent.`,
      String.raw`The test needs $f'(c) = 0$ and fails only when $f''(c) = 0$.`,
    ], answer: 0 },
  { id: "bq507-004", type: "mcq", skill: "u5", topic: "5.7", calc: false, difficulty: "difficult",
    question: String.raw`For $f(x) = x^{6}$, $f'(0) = 0$ and $f''(0) = 0$. Which statement is true?`,
    choices: [String.raw`The Second Derivative Test gives no conclusion, but $f$ has a relative minimum at $x = 0$.`, String.raw`The Second Derivative Test gives no conclusion, and $f$ has a point of inflection at $x = 0$.`, String.raw`$f$ has no relative extremum at $x = 0$, because the Second Derivative Test gives $f''(0) = 0$.`, String.raw`The Second Derivative Test gives no conclusion, but $f$ has a relative maximum at $x = 0$.`],
    why: [
      String.raw`When $f''(c) = 0$ the test fails. The First Derivative Test shows $f'$ changes from negative to positive at $0$, so it is a relative minimum.`,
      String.raw`$f''(x) = 30x^{4}$ does not change sign at $0$, so there is no point of inflection.`,
      String.raw`$f''(0) = 0$ only means the test gives no conclusion. The First Derivative Test still applies.`,
      String.raw`$f'$ changes from negative to positive at $0$, which is a relative minimum.`,
    ], answer: 0 },
  { id: "bq507-005", type: "mcq", skill: "u5", topic: "5.7", calc: false, difficulty: "easy",
    question: String.raw`For $f(x) = x^{3} - 12 x$, $f'(-2) = 0$. What does the Second Derivative Test say about $f$ at $x = -2$?`,
    choices: [String.raw`$f$ has a relative maximum there, because $f''(-2) = -12$.`, String.raw`$f$ has a relative minimum there, because $f''(-2) = -12$.`, String.raw`$f$ has a point of inflection there, because $f'(-2) = 0$.`, String.raw`The test gives no conclusion, because $f'(-2) = 0$.`],
    why: [
      String.raw`$f''(x) = 6 x$, so $f''(-2) = -12$. A negative second derivative at a critical point gives a relative maximum.`,
      String.raw`The test is reversed. A negative second derivative means concave down, a maximum; a positive one means a minimum.`,
      String.raw`A point of inflection needs $f''$ to change sign. $f'(c) = 0$ marks a horizontal tangent.`,
      String.raw`The test needs $f'(c) = 0$ and fails only when $f''(c) = 0$.`,
    ], answer: 0 },
  { id: "bq507-006", set: "bq507-006-s", type: "mcq", skill: "u5", topic: "5.7", calc: false, difficulty: "moderate",
    question: String.raw`At which value of $x$ in the table must $f$ have a relative maximum?`,
    choices: [String.raw`$x = 2$`, String.raw`$x = 0$`, String.raw`$x = -3$`, String.raw`$x = 3$`],
    why: [
      String.raw`At $x = 2$, $f'(2) = 0$ and $f''(2) = -5$ is negative. By the Second Derivative Test, $f$ has a relative maximum there.`,
      String.raw`$f'(0) = 0$ and $f''(0) > 0$, so the graph is concave up there: a relative minimum.`,
      String.raw`$f'(-3) = 0$ and $f''(-3) = 0$. The Second Derivative Test gives no conclusion, so an extremum there is not guaranteed.`,
      String.raw`$f''(3) = 0$, but $f'(3) = 2 \ne 0$, so $x = 3$ is not a critical point.`,
    ], answer: 0 },
  { id: "bq507-f1a", type: "frq", skill: "u5", topic: "5.7", calc: false, set: "bq507-s1", part: "(a)",
    prompt: String.raw`Find the $x$-coordinates of the critical points of $f$.`,
    rows: [{ name: "Answer", earns: String.raw`$f'(x) = 4x^2(x-3)$, and the critical points are at $x = 0$ and $x = 3$.` }],
    solution: String.raw`$f'(x) = 4x^3 - 12x^2 = 4x^2(x-3)$. Then $f'(x) = 0$ when $x = 0$ or $x = 3$, and $f'$ exists for all $x$, so the critical points are at $x = 0$ and $x = 3$.` },
  { id: "bq507-f1b", type: "frq", skill: "u5", topic: "5.7", calc: false, set: "bq507-s1", part: "(b)",
    prompt: String.raw`Use the Second Derivative Test to determine whether $f$ has a relative minimum, a relative maximum, or neither at $x = 3$. Justify your answer.`,
    rows: [{ name: "Second derivative", earns: String.raw`$f''(x) = 12x^2 - 24x$ and $f''(3) = 36$.` }, { name: "Conclusion with justification", earns: String.raw`Since $f'(3) = 0$ and $f''(3) > 0$, $f$ has a relative minimum at $x = 3$.` }],
    solution: String.raw`$f''(x) = 12x^2 - 24x$, so $f''(3) = 108 - 72 = 36$. Because $f'(3) = 0$ and $f''(3) = 36 > 0$, the Second Derivative Test shows that $f$ has a relative minimum at $x = 3$.` },
  { id: "bq507-f1c", type: "frq", skill: "u5", topic: "5.7", calc: false, set: "bq507-s1", part: "(c)",
    prompt: String.raw`Explain why the Second Derivative Test does not determine whether $f$ has a relative extremum at $x = 0$.`,
    rows: [{ name: "Explanation", earns: String.raw`$f''(0) = 0$, so the test gives no information at $x = 0$.` }],
    solution: String.raw`$f''(0) = 12(0) - 24(0) = 0$. The Second Derivative Test requires $f''(0) > 0$ or $f''(0) < 0$, so it is inconclusive at $x = 0$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq507", name: "Topic 5.7 Quiz: The Second Derivative Test", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
