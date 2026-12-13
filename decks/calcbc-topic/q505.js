// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq505-002-s": { name: "The graph of f'", label: "Graph", intro: String.raw`The function $f$ is differentiable on the closed interval $[-3, 3]$. The graph of its derivative $f'$, which consists of line segments, is shown below.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-3, 3], y: [-4, 4], xname: "x", yname: "y", segments: [[-3, 3, 0, 0], [0, 0, 1, 2], [1, 2, 3, -2]], dots: [[-3, 3, "closed"], [3, -2, "closed"]], alt: "Graph of the derivative f prime for x from -3 to 3, made of line segments joining the points (-3, 3), (0, 0), (1, 2), (3, -2). It crosses the x-axis at x = 2. It touches the x-axis without crossing at x = 0." }) }] }] },
  "bq505-006-s": { name: "The graph of f'", label: "Graph", intro: String.raw`The function $f$ is differentiable on the closed interval $[-4, 2]$. The graph of its derivative $f'$, which consists of line segments, is shown below.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-4, 2], y: [-4, 4], xname: "x", yname: "y", segments: [[-4, -1, -3, 0], [-3, 0, -2, -2], [-2, -2, 0, 2], [0, 2, 1, 0], [1, 0, 2, 1]], dots: [[-4, -1, "closed"], [2, 1, "closed"]], alt: "Graph of the derivative f prime for x from -4 to 2, made of line segments joining the points (-4, -1), (-3, 0), (-2, -2), (0, 2), (1, 0), (2, 1). It crosses the x-axis at x = -1. It touches the x-axis without crossing at x = -3 and x = 1." }) }] }] },
  "bq505-s1": { name: "Candidates Test with a logarithm", label: "Free response", intro: String.raw`Let $f(x) = x - 2\ln x$ for $x > 0$.`, sources: [{ title: "", blocks: [{ p: String.raw`Let $f(x) = x - 2\ln x$ for $x > 0$.` }] }] },
};

const items = [
  { id: "bq505-001", type: "mcq", skill: "u5", topic: "5.5", calc: false, difficulty: "moderate",
    question: String.raw`At what value of $x$ does $f(x) = x^{3} - 3 x$ attain its absolute maximum on $\left[-1, 3\right]$?`,
    choices: [String.raw`$3$`, String.raw`$-1$`, String.raw`$1$`, String.raw`$0$`],
    why: [
      String.raw`$f'(x) = 3x^{2} - 3 = 0$ at $x = \pm 1$. Candidates: $f(-1) = 2$, $f(1) = -2$, $f(3) = 18$. The largest value is at $x = 3$.`,
      String.raw`$f(-1) = 2$ is smaller than $f(3) = 18$. A relative maximum is not always the absolute maximum on a closed interval.`,
      String.raw`$x = 1$ is a relative minimum, where $f'$ changes from negative to positive. There $f(1) = -2$ is the least value, not the greatest.`,
      String.raw`$x = 0$ is not a candidate: it is not a critical point in the interval or an endpoint.`,
    ], answer: 0 },
  { id: "bq505-002", set: "bq505-002-s", type: "mcq", skill: "u5", topic: "5.5", calc: false, difficulty: "moderate",
    question: String.raw`At what value of $x$ does $f$ attain its absolute maximum on the closed interval $[-3, 3]$?`,
    choices: [String.raw`$x = 2$`, String.raw`$x = 0$`, String.raw`$x = 1$`, String.raw`$x = 3$`],
    why: [
      String.raw`$f'$ changes sign only once, from positive to negative at $x = 2$, so $f$ increases up to $x = 2$ and then decreases to the end of the interval. Touching the axis at $x = 0$ does not change the direction of $f$. So $f(2)$ is the absolute maximum.`,
      String.raw`$f'(0) = 0$, but $f'$ does not change sign there, so $f$ keeps increasing through $x = 0$.`,
      String.raw`At $x = 1$ the graph of $f'$ has a peak, so $f$ is rising most steeply nearby. The absolute maximum of $f$ is where $f'$ changes sign.`,
      String.raw`The endpoint $x = 3$ is a candidate, but $f$ is decreasing from $x = 2$ to $x = 3$, so $f(3)$ is less than $f(2)$.`,
    ], answer: 0 },
  { id: "bq505-003", type: "mcq", skill: "u5", topic: "5.5", calc: false, difficulty: "difficult",
    question: String.raw`At what point does $f(x) = x^{3} - 3 x^{2} - 9 x + 2$ attain its absolute minimum on $\left[-2, 4\right]$?`,
    choices: [String.raw`$(3, -25)$`, String.raw`$(-2, 0)$`, String.raw`$(3, 0)$`, String.raw`$(-1, 7)$`],
    why: [
      String.raw`$f'(x) = 3(x + 1)(x - 3) = 0$ at $x = -1$ and $x = 3$. Candidates: $f(-2) = 0$, $f(-1) = 7$, $f(3) = -25$, $f(4) = -18$. The least value is $-25$, at $x = 3$.`,
      String.raw`The left endpoint gives $f(-2) = 0$, which is larger than $f(3) = -25$.`,
      String.raw`This uses $f'(3) = 0$ as the $y$-coordinate. The point is $(3, f(3))$.`,
      String.raw`$x = -1$ is a relative maximum, where $f'$ changes from positive to negative.`,
    ], answer: 0 },
  { id: "bq505-004", type: "mcq", skill: "u5", topic: "5.5", calc: false, difficulty: "difficult",
    question: String.raw`At what point does $f(x) = x^{3} - 12 x - 3$ attain its absolute minimum on $\left[-3, 3\right]$?`,
    choices: [String.raw`$(2, -19)$`, String.raw`$(-3, 6)$`, String.raw`$(2, 0)$`, String.raw`$(-2, 13)$`],
    why: [
      String.raw`$f'(x) = 3(x + 2)(x - 2) = 0$ at $x = -2$ and $x = 2$. Candidates: $f(-3) = 6$, $f(-2) = 13$, $f(2) = -19$, $f(3) = -12$. The least value is $-19$, at $x = 2$.`,
      String.raw`The left endpoint gives $f(-3) = 6$, which is larger than $f(2) = -19$.`,
      String.raw`This uses $f'(2) = 0$ as the $y$-coordinate. The point is $(2, f(2))$.`,
      String.raw`$x = -2$ is a relative maximum, where $f'$ changes from positive to negative.`,
    ], answer: 0 },
  { id: "bq505-005", type: "mcq", skill: "u5", topic: "5.5", calc: false, difficulty: "difficult",
    question: String.raw`At what point does $f(x) = x^{3} - 3 x^{2} - 9 x - 3$ attain its absolute minimum on $\left[-2, 4\right]$?`,
    choices: [String.raw`$(3, -30)$`, String.raw`$(-2, -5)$`, String.raw`$(3, 0)$`, String.raw`$(-1, 2)$`],
    why: [
      String.raw`$f'(x) = 3(x + 1)(x - 3) = 0$ at $x = -1$ and $x = 3$. Candidates: $f(-2) = -5$, $f(-1) = 2$, $f(3) = -30$, $f(4) = -23$. The least value is $-30$, at $x = 3$.`,
      String.raw`The left endpoint gives $f(-2) = -5$, which is larger than $f(3) = -30$.`,
      String.raw`This uses $f'(3) = 0$ as the $y$-coordinate. The point is $(3, f(3))$.`,
      String.raw`$x = -1$ is a relative maximum, where $f'$ changes from positive to negative.`,
    ], answer: 0 },
  { id: "bq505-006", set: "bq505-006-s", type: "mcq", skill: "u5", topic: "5.5", calc: false, difficulty: "moderate",
    question: String.raw`At what value of $x$ does $f$ attain its absolute minimum on the closed interval $[-4, 2]$?`,
    choices: [String.raw`$x = -1$`, String.raw`$x = -3$`, String.raw`$x = -2$`, String.raw`$x = 2$`],
    why: [
      String.raw`$f'$ changes sign only once, from negative to positive at $x = -1$, so $f$ decreases down to $x = -1$ and then increases to the end of the interval. Touching the axis at $x = -3$ does not change the direction of $f$. So $f(-1)$ is the absolute minimum.`,
      String.raw`$f'(-3) = 0$, but $f'$ does not change sign there, so $f$ keeps decreasing through $x = -3$.`,
      String.raw`At $x = -2$ the graph of $f'$ has a low point, so $f$ is falling most steeply nearby. The absolute minimum of $f$ is where $f'$ changes sign.`,
      String.raw`The endpoint $x = 2$ is a candidate, but $f$ is increasing from $x = -1$ to $x = 2$, so $f(2)$ is greater than $f(-1)$.`,
    ], answer: 0 },
  { id: "bq505-f1a", type: "frq", skill: "u5", topic: "5.5", calc: true, set: "bq505-s1", part: "(a)",
    prompt: String.raw`Find the value of $x$ in the interval $[1, 5]$ at which $f'(x) = 0$.`,
    rows: [
      { name: "Answer", earns: String.raw`$f'(x) = 1 - \dfrac{2}{x} = 0$ gives $x = 2$.` },
    ],
    solution: String.raw`$f'(x) = 1 - \dfrac{2}{x}$. Setting $f'(x) = 0$ gives $x = 2$, which is in $[1, 5]$.` },
  { id: "bq505-f1b", type: "frq", skill: "u5", topic: "5.5", calc: true, set: "bq505-s1", part: "(b)",
    prompt: String.raw`Use the Candidates Test to find the absolute maximum value and the absolute minimum value of $f$ on $[1, 5]$. Give values to three decimal places.`,
    rows: [
      { name: "Values at the candidates", earns: String.raw`$f(1) = 1$, $f(2) = 0.614$, $f(5) = 1.781$.` },
      { name: "Conclusion", earns: String.raw`Absolute maximum value $1.781$ (at $x = 5$) and absolute minimum value $0.614$ (at $x = 2$).` },
    ],
    solution: String.raw`$f$ is continuous on $[1, 5]$, so the absolute extrema occur at $x = 1$, $x = 2$, or $x = 5$. $f(1) = 1$, $f(2) = 2 - 2\ln 2 \approx 0.614$, and $f(5) = 5 - 2\ln 5 \approx 1.781$. The absolute maximum value is $1.781$ and the absolute minimum value is $0.614$.` },
  { id: "bq505-f1c", type: "frq", skill: "u5", topic: "5.5", calc: true, set: "bq505-s1", part: "(c)",
    prompt: String.raw`Show that $f(2)$ is the absolute minimum value of $f$ on the entire domain $x > 0$.`,
    rows: [
      { name: "Justification", earns: String.raw`$f''(x) = \dfrac{2}{x^2} > 0$ for all $x > 0$, so the graph is concave up and $x = 2$ is the only critical point on $(0, \infty)$ (or: $f' < 0$ for $0 < x < 2$ and $f' > 0$ for $x > 2$), so $f(2)$ is the absolute minimum.` },
    ],
    solution: String.raw`On $(0, \infty)$, $f'(x) = \dfrac{x - 2}{x}$ is negative for $0 < x < 2$ and positive for $x > 2$. So $f$ decreases to $x = 2$ and then increases, and $f(2)$ is less than $f(x)$ for every other $x > 0$. Therefore $f(2)$ is the absolute minimum value.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq505", name: "Topic 5.5 Quiz: The Candidates Test", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
