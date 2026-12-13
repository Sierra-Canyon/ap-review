// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq504-004-s": { name: "The graph of f'", label: "Graph", intro: String.raw`The function $f$ is differentiable on the closed interval $[-1, 5]$. The graph of its derivative $f'$, which consists of line segments, is shown below.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-1, 5], y: [-4, 4], xname: "x", yname: "y", segments: [[-1, 1, 0, 0], [0, 0, 1, 1], [1, 1, 3, -1], [3, -1, 5, 1]], dots: [[-1, 1, "closed"], [5, 1, "closed"]], alt: "Graph of the derivative f prime for x from -1 to 5, made of line segments joining the points (-1, 1), (0, 0), (1, 1), (3, -1), (5, 1). It crosses the x-axis at x = 2 and x = 4. It touches the x-axis without crossing at x = 0." }) }] }] },
  "bq504-s1": { name: "Relative extrema from the First Derivative Test", label: "Free response", intro: String.raw`Let $f(x) = x^3 e^{-x}$.`, sources: [{ title: "", blocks: [{ p: String.raw`Let $f(x) = x^3 e^{-x}$.` }] }] },
};

const items = [
  { id: "bq504-001", type: "mcq", skill: "u5", topic: "5.4", calc: false, difficulty: "easy",
    question: String.raw`At what value of $x$ does $f(x) = x^{3} - \frac{3 x^{2}}{2} - 36 x$ have a relative maximum?`,
    choices: [String.raw`$-3$`, String.raw`$4$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{135}{2}$`],
    why: [
      String.raw`$f'(x) = 3(x + 3)(x - 4)$ changes from positive to negative at $x = -3$.`,
      String.raw`At $x = 4$, $f'$ changes from negative to positive, a relative minimum.`,
      String.raw`This is where $f'' = 0$, the point of inflection between the two extrema.`,
      String.raw`This is the relative maximum value $f(-3)$, not where it occurs.`,
    ], answer: 0 },
  { id: "bq504-002", type: "mcq", skill: "u5", topic: "5.4", calc: false, difficulty: "moderate",
    question: String.raw`The derivative of $f$ is $f'(x) = (x + 4)(x - 1)(x - 3)^{2}$. At which value of $x$ does $f$ have a relative minimum?`,
    choices: [String.raw`$x = 1$`, String.raw`$x = -4$`, String.raw`$x = 3$`, String.raw`$x = -1$`],
    why: [
      String.raw`The squared factor does not change sign, so $f'$ has the sign of $(x + 4)(x - 1)$: negative between $-4$ and $1$ and positive outside. $f'$ changes from negative to positive only at $x = 1$.`,
      String.raw`At $x = -4$, $f'$ changes from positive to negative, a relative maximum.`,
      String.raw`$f'(3) = 0$, but the squared factor does not change sign, so $f'$ has the same sign on both sides of $x = 3$.`,
      String.raw`This is a sign error: the zero of $x - 1$ is $x = 1$, not $x = -1$.`,
    ], answer: 0 },
  { id: "bq504-003", type: "mcq", skill: "u5", topic: "5.4", calc: false, difficulty: "moderate",
    question: String.raw`The derivative of $f$ is $f'(x) = (x + 2)(x + 1)(x - 5)^{2}$. At which value of $x$ does $f$ have a relative minimum?`,
    choices: [String.raw`$x = -1$`, String.raw`$x = -2$`, String.raw`$x = 5$`, String.raw`$x = 1$`],
    why: [
      String.raw`The squared factor does not change sign, so $f'$ has the sign of $(x + 2)(x + 1)$: negative between $-2$ and $-1$ and positive outside. $f'$ changes from negative to positive only at $x = -1$.`,
      String.raw`At $x = -2$, $f'$ changes from positive to negative, a relative maximum.`,
      String.raw`$f'(5) = 0$, but the squared factor does not change sign, so $f'$ has the same sign on both sides of $x = 5$.`,
      String.raw`This is a sign error: the zero of $x + 1$ is $x = -1$, not $x = 1$.`,
    ], answer: 0 },
  { id: "bq504-004", set: "bq504-004-s", type: "mcq", skill: "u5", topic: "5.4", calc: false, difficulty: "moderate",
    question: String.raw`At which values of $x$ in the open interval $(-1, 5)$ does $f$ have a relative minimum?`,
    choices: [String.raw`$x = 4$ only`, String.raw`$x = 2$ only`, String.raw`$x = 0$ and $x = 4$`, String.raw`$x = 0$ and $x = 3$`],
    why: [
      String.raw`By the First Derivative Test, $f$ has a relative minimum where $f'$ changes from negative to positive: at $x = 4$. The graph touches the axis at $x = 0$ without crossing, so $f'$ does not change sign there.`,
      String.raw`There $f'$ changes from positive to negative, so $f$ has a relative maximum there.`,
      String.raw`At $x = 0$ the graph of $f'$ touches the axis, so $f'(0) = 0$, but $f'$ does not change sign. $f$ has no extremum there.`,
      String.raw`This is where $f'$ itself has a relative minimum, where the graph of $f'$ turns: a point of inflection of $f$, not an extremum.`,
    ], answer: 0 },
  { id: "bq504-005", type: "mcq", skill: "u5", topic: "5.4", calc: false, difficulty: "easy",
    question: String.raw`At what value of $x$ does $f(x) = x^{3} - \frac{3 x^{2}}{2} - 6 x$ have a relative maximum?`,
    choices: [String.raw`$-1$`, String.raw`$2$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{7}{2}$`],
    why: [
      String.raw`$f'(x) = 3(x + 1)(x - 2)$ changes from positive to negative at $x = -1$.`,
      String.raw`At $x = 2$, $f'$ changes from negative to positive, a relative minimum.`,
      String.raw`This is where $f'' = 0$, the point of inflection between the two extrema.`,
      String.raw`This is the relative maximum value $f(-1)$, not where it occurs.`,
    ], answer: 0 },
  { id: "bq504-006", type: "mcq", skill: "u5", topic: "5.4", calc: false, difficulty: "moderate",
    question: String.raw`The derivative of $f$ is $f'(x) = (x + 4)(x + 2)^{2}(x - 3)$. At which value of $x$ does $f$ have a relative minimum?`,
    choices: [String.raw`$x = 3$`, String.raw`$x = -4$`, String.raw`$x = -2$`, String.raw`$x = -3$`],
    why: [
      String.raw`The squared factor does not change sign, so $f'$ has the sign of $(x + 4)(x - 3)$: negative between $-4$ and $3$ and positive outside. $f'$ changes from negative to positive only at $x = 3$.`,
      String.raw`At $x = -4$, $f'$ changes from positive to negative, a relative maximum.`,
      String.raw`$f'(-2) = 0$, but the squared factor does not change sign, so $f'$ has the same sign on both sides of $x = -2$.`,
      String.raw`This is a sign error: the zero of $x - 3$ is $x = 3$, not $x = -3$.`,
    ], answer: 0 },
  { id: "bq504-f1a", type: "frq", skill: "u5", topic: "5.4", calc: false, set: "bq504-s1", part: "(a)",
    prompt: String.raw`Find $f'(x)$. Then find all values of $x$ at which $f'(x) = 0$.`,
    rows: [
      { name: "Derivative", earns: String.raw`$f'(x) = 3x^2 e^{-x} - x^3 e^{-x} = x^2(3 - x)e^{-x}$.` },
      { name: "Zeros", earns: String.raw`$f'(x) = 0$ at $x = 0$ and $x = 3$.` },
    ],
    solution: String.raw`By the product rule, $f'(x) = 3x^2 e^{-x} + x^3(-e^{-x}) = x^2(3 - x)e^{-x}$. Since $e^{-x} > 0$, $f'(x) = 0$ when $x = 0$ or $x = 3$.` },
  { id: "bq504-f1b", type: "frq", skill: "u5", topic: "5.4", calc: false, set: "bq504-s1", part: "(b)",
    prompt: String.raw`Use the First Derivative Test to classify each value of $x$ found in part (a) as the location of a relative maximum, a relative minimum, or neither. Justify your answers.`,
    rows: [
      { name: "Sign analysis", earns: String.raw`$x^2 e^{-x} \ge 0$, so $f'$ has the sign of $3 - x$: $f'(x) > 0$ for $x < 0$ and for $0 < x < 3$, and $f'(x) < 0$ for $x > 3$.` },
      { name: "Classification", earns: String.raw`Relative maximum at $x = 3$, where $f'$ changes from positive to negative. Neither at $x = 0$, where $f'$ does not change sign.` },
    ],
    solution: String.raw`The factor $x^2 e^{-x}$ is positive for $x \ne 0$, so $f'(x)$ has the sign of $3 - x$ there. Then $f'(x) > 0$ on $(-\infty, 0)$ and on $(0, 3)$, and $f'(x) < 0$ on $(3, \infty)$. At $x = 3$, $f'$ changes from positive to negative, so $f$ has a relative maximum at $x = 3$. At $x = 0$, $f'$ is positive on both sides and does not change sign, so $f$ has neither a relative maximum nor a relative minimum at $x = 0$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq504", name: "Topic 5.4 Quiz: The First Derivative Test", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
