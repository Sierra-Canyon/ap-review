// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq509-006-s": { name: "The graph of f'", label: "Graph", intro: String.raw`The function $f$ is differentiable on the closed interval $[-4, 3]$. The graph of its derivative $f'$, which consists of line segments, is shown below.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-4, 3], y: [-4, 4], xname: "x", yname: "y", segments: [[-4, -3, -3, -1], [-3, -1, -1, 1], [-1, 1, 0, 0], [0, 0, 2, 2], [2, 2, 3, 1]], dots: [[-4, -3, "closed"], [3, 1, "closed"]], alt: "Graph of the derivative f prime for x from -4 to 3, made of line segments joining the points (-4, -3), (-3, -1), (-1, 1), (0, 0), (2, 2), (3, 1). It crosses the x-axis at x = -2. It touches the x-axis without crossing at x = 0." }) }] }] },
  "bq509-s1": { name: "A function defined by its derivative", label: "Free response", intro: String.raw`The function $f$ is twice differentiable for all real numbers $x$, and its derivative is $f'(x) = x^2(x - 4)$.`,
    sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq509-001", type: "mcq", skill: "u5", topic: "5.9", calc: false, difficulty: "easy",
    question: String.raw`The graph of $f'$ is below the $x$-axis and rising on $(a, b)$. Which statement about $f$ must be true?`,
    choices: [String.raw`$f$ is decreasing and concave up on $(a, b)$.`, String.raw`$f$ is increasing and concave up on $(a, b)$.`, String.raw`$f$ is decreasing and concave down on $(a, b)$.`, String.raw`$f$ is increasing and concave down on $(a, b)$.`],
    why: [
      String.raw`$f' < 0$, so $f$ decreases; $f'$ is rising, so $f'' > 0$ and $f$ is concave up.`,
      String.raw`$f' < 0$, so $f$ is decreasing.`,
      String.raw`$f'$ is rising, so $f'' > 0$: concave up.`,
      String.raw`Both are reversed: $f' < 0$ and $f'$ is rising.`,
    ], answer: 0 },
  { id: "bq509-002", type: "mcq", skill: "u5", topic: "5.9", calc: false, difficulty: "moderate",
    question: String.raw`The derivative of $f$ is $f'(x) = x^{2} - 6 x + 2$. At $x = 0$, which is true about the graph of $f$?`,
    choices: [String.raw`It is increasing and concave down.`, String.raw`It is decreasing and concave down.`, String.raw`It is increasing and concave up.`, String.raw`It is decreasing and concave up.`],
    why: [
      String.raw`$f'(0) = 2$, so $f$ is increasing. $f''(x) = 2 x - 6$ gives $f''(0) = -6$, so the graph is concave down.`,
      String.raw`The direction comes from the sign of $f'(0) = 2$.`,
      String.raw`The concavity comes from $f''(0) = -6$, the derivative of the given $f'$, not from $f'$ itself.`,
      String.raw`Both signs are read backward.`,
    ], answer: 0 },
  { id: "bq509-003", type: "mcq", skill: "u5", topic: "5.9", calc: false, difficulty: "easy",
    question: String.raw`Let $g(x) = 2f(x) + x^{2}$. If $f'(4) = -2$ and $f''(4) = -1$, what is $g''(4)$?`,
    choices: [String.raw`$0$`, String.raw`$-2$`, String.raw`$4$`, String.raw`$1$`],
    why: [
      String.raw`$g''(x) = 2f''(x) + 2$, so $g''(4) = 2(-1) + 2 = 0$.`,
      String.raw`The second derivative of $x^{2}$ is $2$, not $0$.`,
      String.raw`This is $g'(4) = 2f'(4) + 2(4)$, the first derivative, not $g''(4)$.`,
      String.raw`The constant factor $2$ stays in front of $f''$.`,
    ], answer: 0 },
  { id: "bq509-004", type: "mcq", skill: "u5", topic: "5.9", calc: false, difficulty: "easy",
    question: String.raw`For a twice-differentiable function $f$, $f(3) = 2$, $f'(3) = 0$, and $f''(3) = -2$. Which statement is true?`,
    choices: [String.raw`$f$ has a relative maximum at $x = 3$.`, String.raw`$f$ has a relative minimum at $x = 3$.`, String.raw`$f$ has a point of inflection at $x = 3$.`, String.raw`$f$ is concave up at $x = 3$.`],
    why: [
      String.raw`$f'(3) = 0$ and $f''(3) < 0$ give a relative maximum by the Second Derivative Test.`,
      String.raw`The test is reversed: a negative second derivative gives a maximum.`,
      String.raw`A point of inflection needs $f''$ to change sign, and here $f''(3) \ne 0$.`,
      String.raw`The sign of $f''$ gives the concavity directly, and it is the other way.`,
    ], answer: 0 },
  { id: "bq509-005", type: "mcq", skill: "u5", topic: "5.9", calc: false, difficulty: "difficult",
    question: String.raw`The derivative of $f$ is $f'(x) = (x + 3)(x + 2)(x - 1)$. How many points of inflection does the graph of $f$ have?`,
    choices: [String.raw`$2$`, String.raw`$3$`, String.raw`$1$`, String.raw`$0$`],
    why: [
      String.raw`$f'$ is a cubic with three different real zeros, so it has a relative maximum and a relative minimum. $f''$ changes sign at each, which gives two points of inflection.`,
      String.raw`The three zeros of $f'$ are relative extrema of $f$, not points of inflection.`,
      String.raw`$f''$ is a quadratic. Its two zeros lie between the zeros of $f'$, and $f''$ changes sign at both.`,
      String.raw`$f''$ is a quadratic with two real zeros, so it changes sign twice.`,
    ], answer: 0 },
  { id: "bq509-006", set: "bq509-006-s", type: "mcq", skill: "u5", topic: "5.9", calc: false, difficulty: "difficult",
    question: String.raw`Which of the following statements must be true? I. $f$ has a relative maximum at $x = -2$. II. The graph of $f$ is concave up on $(0, 2)$. III. $f(-2) > f(-4)$.`,
    choices: [String.raw`II only`, String.raw`I and II only`, String.raw`I, II, and III`, String.raw`II and III only`],
    why: [
      String.raw`I is false: $f'$ changes from negative to positive at $x = -2$, so that is a relative minimum. II is true: the graph of $f'$ rises on $(0, 2)$, so $f''> 0$ there. III is false: $f' < 0$ on $(-4, -2)$, so $f$ is decreasing there and $f(-2) < f(-4)$.`,
      String.raw`This judges statement I wrongly. I is false: $f'$ changes from negative to positive at $x = -2$, so that is a relative minimum. II is true: the graph of $f'$ rises on $(0, 2)$, so $f''> 0$ there. III is false: $f' < 0$ on $(-4, -2)$, so $f$ is decreasing there and $f(-2) < f(-4)$.`,
      String.raw`This judges statement I and statement III wrongly. I is false: $f'$ changes from negative to positive at $x = -2$, so that is a relative minimum. II is true: the graph of $f'$ rises on $(0, 2)$, so $f''> 0$ there. III is false: $f' < 0$ on $(-4, -2)$, so $f$ is decreasing there and $f(-2) < f(-4)$.`,
      String.raw`This judges statement III wrongly. I is false: $f'$ changes from negative to positive at $x = -2$, so that is a relative minimum. II is true: the graph of $f'$ rises on $(0, 2)$, so $f''> 0$ there. III is false: $f' < 0$ on $(-4, -2)$, so $f$ is decreasing there and $f(-2) < f(-4)$.`,
    ], answer: 0 },
  { id: "bq509-f1a", type: "frq", skill: "u5", topic: "5.9", calc: false, set: "bq509-s1", part: "(a)",
    prompt: String.raw`Does $f$ have a relative extremum at $x = 0$? Justify your answer.`,
    rows: [{ name: "Answer with justification", earns: String.raw`No. Although $f'(0) = 0$, $f'(x) = x^2(x-4) < 0$ for $x < 4$ with $x \ne 0$, so $f'$ does not change sign at $x = 0$.` }],
    solution: String.raw`$f'(0) = 0$, but $x^2 > 0$ and $x - 4 < 0$ for all $x < 4$ with $x \ne 0$, so $f'(x) < 0$ on both sides of $x = 0$. Because $f'$ does not change sign at $x = 0$, $f$ has no relative extremum there.` },
  { id: "bq509-f1b", type: "frq", skill: "u5", topic: "5.9", calc: false, set: "bq509-s1", part: "(b)",
    prompt: String.raw`Find the $x$-coordinates of all points of inflection of the graph of $f$. Justify your answer.`,
    rows: [{ name: "Second derivative", earns: String.raw`$f''(x) = 3x^2 - 8x = x(3x - 8)$.` }, { name: "Answer with justification", earns: String.raw`$x = 0$ and $x = \dfrac{8}{3}$, because $f''$ changes sign at each: positive to negative at $x = 0$ and negative to positive at $x = \dfrac{8}{3}$.` }],
    solution: String.raw`$f'(x) = x^3 - 4x^2$, so $f''(x) = 3x^2 - 8x = x(3x - 8)$, which is $0$ at $x = 0$ and $x = \dfrac{8}{3}$. Then $f''(x) > 0$ for $x < 0$, $f''(x) < 0$ for $0 < x < \dfrac{8}{3}$, and $f''(x) > 0$ for $x > \dfrac{8}{3}$. The sign of $f''$ changes at both values, so the graph of $f$ has points of inflection at $x = 0$ and $x = \dfrac{8}{3}$.` },
  { id: "bq509-f1c", type: "frq", skill: "u5", topic: "5.9", calc: false, set: "bq509-s1", part: "(c)",
    prompt: String.raw`Which is greater, $f(1)$ or $f(3)$? Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`$f(1) > f(3)$, because $f'(x) < 0$ on $(1, 3)$, so $f$ is decreasing on $[1, 3]$.` }],
    solution: String.raw`$f'(x) = x^2(x-4) < 0$ for $1 < x < 3$, so $f$ is decreasing on $[1, 3]$. Therefore $f(1) > f(3)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq509", name: "Topic 5.9 Quiz: Connecting f, f', and f''", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
