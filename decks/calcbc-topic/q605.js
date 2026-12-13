// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq605-002-s": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the continuous function $f$ on the interval $0 \le x \le 8$ is shown below. It consists of line segments and a quarter circle. Let $g$ be the function defined by $g(x) = \displaystyle\int_{2}^{x} f(t)\,dt$.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 9], y: [-3, 3], step: 1, xname: "x", yname: "y", fns: [{ f: (x) => 1 * Math.sqrt(Math.max(0, 4 - (x - (2)) ** 2)), from: 2, to: 4 }], segments: [[0, -2, 2, 2], [4, 0, 6, -2], [6, -2, 8, 0]], dots: [[0, -2, "closed"], [8, 0, "closed"]], alt: "Graph of f for x from 0 to 8, made of a line segment from (0, -2) to (2, 2); then the upper quarter of the circle of radius 2 centered at (2, 0), from (2, 2) to (4, 0); then a line segment from (4, 0) to (6, -2); then a line segment from (6, -2) to (8, 0)." }) }] }] },
  "bq605-001-s": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the continuous function $f$ on the interval $0 \le x \le 8$ is shown below. It consists of 3 line segments. Let $g$ be the function defined by $g(x) = \displaystyle\int_{3}^{x} f(t)\,dt$.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 8], y: [-5, 4], step: 1, xname: "x", yname: "y", segments: [[0, 2, 3, -4], [3, -4, 5, 0], [5, 0, 8, 3]], dots: [[0, 2, "closed"], [8, 3, "closed"]], alt: "Graph of f for x from 0 to 8, made of a line segment from (0, 2) to (3, -4); then a line segment from (3, -4) to (5, 0); then a line segment from (5, 0) to (8, 3)." }) }] }] },
  "bq605-003-s": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the continuous function $f$ on the interval $-4 \le x \le 4$ is shown below. It consists of 3 line segments. Let $g$ be the function defined by $g(x) = \displaystyle\int_{0}^{x} f(t)\,dt$.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-4, 4], y: [-3, 3], step: 1, xname: "x", yname: "y", segments: [[-4, -2, -2, 2], [-2, 2, 2, -2], [2, -2, 4, 2]], dots: [[-4, -2, "closed"], [4, 2, "closed"]], alt: "Graph of f for x from -4 to 4, made of a line segment from (-4, -2) to (-2, 2); then a line segment from (-2, 2) to (2, -2); then a line segment from (2, -2) to (4, 2)." }) }] }] },
  "bq605-s1": { name: "The graph of f", label: "Free response", intro: String.raw`The graph of the continuous function $f$, shown below, consists of three line segments on the interval $0 \le x \le 8$. Let $g(x) = \displaystyle\int_{0}^{x} f(t)\,dt$.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 8], y: [-5, 3], xname: "x", yname: "f(x)", segments: [[0, -2, 2, 2], [2, 2, 5, -4], [5, -4, 8, -1]], dots: [[0, -2, "closed"], [2, 2, "closed"], [5, -4, "closed"], [8, -1, "closed"]], alt: "Graph of f on [0, 8]. A line rises from (0, -2) through (1, 0) to (2, 2), then falls through (3, 0) to (5, -4), then rises to (8, -1)." }) }] }] },
};

const items = [
  { id: "bq605-001", set: "bq605-001-s", type: "mcq", skill: "u6", topic: "6.5", calc: false, difficulty: "moderate",
    question: String.raw`On which of the following intervals is $g$ increasing?`,
    choices: [String.raw`$0 < x < 1$ and $5 < x < 8$`, String.raw`$3 < x < 8$`, String.raw`$1 < x < 5$`, String.raw`$0 < x < 1$`],
    why: [
      String.raw`$g'(x) = f(x)$, so $g$ is increasing where the graph of $f$ is above the $x$-axis.`,
      String.raw`This is where $f$ is increasing, which is where the graph of $g$ is concave up. $g$ increases where $f$ is positive.`,
      String.raw`This is where $f(x) < 0$, so $g' < 0$ and $g$ is decreasing there.`,
      String.raw`This is only one of the intervals where $f(x) > 0$. The graph of $f$ is above the axis on another interval as well.`,
    ], answer: 0 },
  { id: "bq605-002", set: "bq605-002-s", type: "mcq", skill: "u6", topic: "6.5", calc: false, difficulty: "moderate",
    question: String.raw`At what value of $x$ does $g$ have a relative minimum?`,
    choices: [String.raw`$1$`, String.raw`$4$`, String.raw`$6$`, String.raw`$2$`],
    why: [
      String.raw`$g'(x) = f(x)$ changes from negative to positive at $x = 1$, so $g$ has a relative minimum there.`,
      String.raw`At $x = 4$, $g' = f$ changes from positive to negative, so $g$ has a relative maximum there.`,
      String.raw`$x = 6$ is where $f$ itself has a relative minimum. $g' = f$ does not change sign there.`,
      String.raw`$g(2) = 0$ because the integral starts at $x = 2$, but that does not make it an extremum of $g$.`,
    ], answer: 0 },
  { id: "bq605-003", set: "bq605-003-s", type: "mcq", skill: "u6", topic: "6.5", calc: false, difficulty: "difficult",
    question: String.raw`At which values of $x$ does the graph of $g$ have a point of inflection?`,
    choices: [String.raw`$x = -2$ and $x = 2$`, String.raw`$x = -3$, $x = 0$, and $x = 3$`, String.raw`$x = -2$ only`, String.raw`$x = -3$, $x = -2$, $x = 0$, $x = 2$, and $x = 3$`],
    why: [
      String.raw`$g''(x) = f'(x)$, so the graph of $g$ has a point of inflection where $f$ changes from increasing to decreasing or from decreasing to increasing, including at a corner of the graph of $f$.`,
      String.raw`These are where $f$ changes sign, which are the relative extrema of $g$, not its points of inflection.`,
      String.raw`This misses a point where $f$ changes direction.`,
      String.raw`This adds the relative extrema of $g$, where $f$ changes sign. Concavity changes only where $f$ changes direction.`,
    ], answer: 0 },
  { id: "bq605-004", set: "bq605-001-s", type: "mcq", skill: "u6", topic: "6.5", calc: false, difficulty: "moderate",
    question: String.raw`On which of the following intervals is the graph of $g$ concave up?`,
    choices: [String.raw`$3 < x < 8$`, String.raw`$0 < x < 3$`, String.raw`$0 < x < 1$ and $5 < x < 8$`, String.raw`$1 < x < 5$`],
    why: [
      String.raw`The graph of $g$ is concave up where $g' = f$ is increasing.`,
      String.raw`Here $f$ is decreasing, so the graph of $g$ is concave down.`,
      String.raw`This is where $f$ is positive, which tells where $g$ is increasing, not its concavity.`,
      String.raw`This is where $f$ is negative, which tells whether $g$ increases or decreases, not its concavity.`,
    ], answer: 0 },
  { id: "bq605-005", type: "mcq", skill: "u6", topic: "6.5", calc: false, difficulty: "moderate",
    question: String.raw`Let $g(x) = \displaystyle\int_{0}^{x} (t + 1)(t - 4)\,dt$. At what value of $x$ does $g$ have a relative maximum?`,
    choices: [String.raw`$-1$`, String.raw`$4$`, String.raw`$\frac{3}{2}$`, String.raw`$0$`],
    why: [
      String.raw`$g'(x) = (x + 1)(x - 4)$, which is positive for $x < -1$, negative for $-1 < x < 4$, and positive for $x > 4$. It changes from positive to negative at $x = -1$.`,
      String.raw`At $x = 4$, $g'$ changes from negative to positive, so $g$ has a relative minimum there.`,
      String.raw`This is where $g''(x) = 2x - 3$ is $0$, a point of inflection of $g$, not an extremum.`,
      String.raw`$g(0) = 0$ because the integral starts at $0$, but $g'(0) \ne 0$, so $g$ has no extremum there.`,
    ], answer: 0 },
  { id: "bq605-006", type: "mcq", skill: "u6", topic: "6.5", calc: false, difficulty: "moderate",
    question: String.raw`Let $g(x) = \displaystyle\int_{1}^{x} (t + 4)(t + 2)\,dt$. On which interval is $g$ decreasing and its graph concave down?`,
    choices: [String.raw`$-4 < x < -3$`, String.raw`$-3 < x < -2$`, String.raw`$-4 < x < -2$`, String.raw`$-\infty < x < -4$`],
    why: [
      String.raw`$g'(x) = (x + 4)(x + 2) < 0$ for $-4 < x < -2$, so $g$ decreases there. $g''(x) = 2x + 6 < 0$ for $x < -3$. Both hold for $-4 < x < -3$.`,
      String.raw`Here $g$ is decreasing, but $g'' > 0$, so the graph is concave up.`,
      String.raw`This is the whole interval where $g$ decreases. The graph is concave down on only part of it.`,
      String.raw`Here the graph is concave down, but $g' > 0$, so $g$ is increasing.`,
    ], answer: 0 },
  { id: "bq605-f1a", type: "frq", skill: "u6", topic: "6.5", calc: false, set: "bq605-s1", part: "(a)", prompt: String.raw`Find $g(3)$.`,
    rows: [{ name: "Answer", earns: String.raw`$g(3) = 1$` }],
    solution: String.raw`$g(3) = \displaystyle\int_{0}^{3} f(t)\,dt = -\frac{1}{2}(1)(2) + \frac{1}{2}(2)(2) = -1 + 2 = 1$.` },
  { id: "bq605-f1b", type: "frq", skill: "u6", topic: "6.5", calc: false, set: "bq605-s1", part: "(b)", prompt: String.raw`On the interval $0 \le x \le 8$, at what value of $x$ does $g$ have its absolute maximum? Justify your answer.`,
    rows: [{ name: "Critical point from sign of g'", earns: String.raw`$g'(x) = f(x)$ changes from positive to negative at $x = 3$, so $g$ has a relative maximum at $x = 3$` }, { name: "Answer with comparison", earns: String.raw`$g(0) = 0$, $g(3) = 1$, $g(8) = -\dfrac{21}{2}$, so the absolute maximum is at $x = 3$` }],
    solution: String.raw`Since $g'(x) = f(x)$, $g$ decreases on $(0, 1)$, increases on $(1, 3)$, and decreases on $(3, 8)$, because $f$ is negative, then positive, then negative. The candidates are the endpoints and $x = 3$, where $g'$ changes from positive to negative. $g(0) = 0$, $g(3) = 1$, and $g(8) = 1 - 4 - 7.5 = -\dfrac{21}{2}$. The absolute maximum of $g$ occurs at $x = 3$.` },
  { id: "bq605-f1c", type: "frq", skill: "u6", topic: "6.5", calc: false, set: "bq605-s1", part: "(c)", prompt: String.raw`Find the $x$-coordinates of all points of inflection of the graph of $g$ on $0 < x < 8$. Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`$x = 2$ and $x = 5$, because $g''(x) = f'(x)$ changes sign at each: from positive to negative at $x = 2$ and from negative to positive at $x = 5$` }],
    solution: String.raw`Since $g''(x) = f'(x)$, the concavity of $g$ changes where $f$ changes between increasing and decreasing. $f$ is increasing on $(0, 2)$, decreasing on $(2, 5)$, and increasing on $(5, 8)$. So $f'$ changes sign at $x = 2$ and at $x = 5$, and the graph of $g$ has points of inflection at $x = 2$ and $x = 5$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq605", name: "Topic 6.5 Quiz: Behavior of Accumulation Functions", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
