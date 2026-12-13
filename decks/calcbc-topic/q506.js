// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq506-004-s": { name: "The graph of f'", label: "Graph", intro: String.raw`The function $f$ is differentiable on the closed interval $[-1, 5]$. The graph of its derivative $f'$, which consists of line segments, is shown below.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-1, 5], y: [-4, 4], xname: "x", yname: "y", segments: [[-1, -2, 1, 2], [1, 2, 3, -2], [3, -2, 4, 0], [4, 0, 5, -2]], dots: [[-1, -2, "closed"], [5, -2, "closed"]], alt: "Graph of the derivative f prime for x from -1 to 5, made of line segments joining the points (-1, -2), (1, 2), (3, -2), (4, 0), (5, -2). It crosses the x-axis at x = 0 and x = 2. It touches the x-axis without crossing at x = 4." }) }] }] },
  "bq506-s1": { name: "Concavity of a bell shaped curve", label: "Free response", intro: String.raw`Let $f(x) = e^{-x^2}$.`, sources: [{ title: "", blocks: [{ p: String.raw`Let $f(x) = e^{-x^2}$.` }] }] },
};

const items = [
  { id: "bq506-001", type: "mcq", skill: "u5", topic: "5.6", calc: false, difficulty: "easy",
    question: String.raw`On what interval is the graph of $f(x) = x^{3} - 6 x^{2} + 5$ concave up?`,
    choices: [String.raw`$\left(2, \infty\right)$`, String.raw`$\left(-\infty, 2\right)$`, String.raw`$\left(0, 4\right)$`, String.raw`$\left(4, \infty\right)$`],
    why: [
      String.raw`$f''(x) = 6x - 12$, which is positive when $x > 2$.`,
      String.raw`There $f'' < 0$, so the graph is concave down.`,
      String.raw`That is where $f'(x) = 3x(x - 4) < 0$, where $f$ is decreasing. Concavity comes from $f''$.`,
      String.raw`That is part of where $f' > 0$, where $f$ is increasing. Concavity comes from $f''$.`,
    ], answer: 0 },
  { id: "bq506-002", type: "mcq", skill: "u5", topic: "5.6", calc: false, difficulty: "easy",
    question: String.raw`For $f(x) = x^{4} - 6 x^{3} - 24 x^{2}$, at which $x$-values does the graph have points of inflection?`,
    choices: [String.raw`$x = -1$ and $x = 4$`, String.raw`$x = \frac{3}{2}$ only`, String.raw`$x = 0$ only`, String.raw`$x = 0$, $x = -1$, and $x = 4$`],
    why: [
      String.raw`$f''(x) = 12x^{2} - 36x - 48 = 12(x + 1)(x - 4)$, which changes sign at both zeros.`,
      String.raw`This is where $f'''(x) = 0$, where $f''$ is smallest, not where $f''$ changes sign.`,
      String.raw`$x = 0$ is a zero of $f'$, a horizontal tangent, not a zero of $f''$.`,
      String.raw`$f''(0) \ne 0$, so $x = 0$ is not a point of inflection.`,
    ], answer: 0 },
  { id: "bq506-003", type: "mcq", skill: "u5", topic: "5.6", calc: false, difficulty: "moderate",
    question: String.raw`The second derivative of $f$ is $f''(x) = (x + 1)^{2}(x - 4)$. At which $x$-value does the graph of $f$ have a point of inflection?`,
    choices: [String.raw`$x = 4$ only`, String.raw`$x = -1$ only`, String.raw`$x = -1$ and $x = 4$`, String.raw`$x = -4$ only`],
    why: [
      String.raw`$f''$ changes sign only at $x = 4$. The factor $(x + 1)^{2}$ is never negative, so it does not change the sign of $f''$.`,
      String.raw`$f''(-1) = 0$, but $f''$ has the same sign on both sides of $x = -1$.`,
      String.raw`$f''(x) = 0$ at $x = -1$ is not enough; the sign of $f''$ must change.`,
      String.raw`This is a sign error: the zero of $x - 4$ is $x = 4$.`,
    ], answer: 0 },
  { id: "bq506-004", set: "bq506-004-s", type: "mcq", skill: "u5", topic: "5.6", calc: false, difficulty: "moderate",
    question: String.raw`On which of the following open intervals is the graph of $f$ concave down?`,
    choices: [String.raw`$(1, 3)$ and $(4, 5)$`, String.raw`$(-1, 0)$ and $(2, 5)$`, String.raw`$(-1, 1)$ and $(3, 4)$`, String.raw`$(0, 2)$`],
    why: [
      String.raw`The graph of $f$ is concave down where $f'$ is decreasing, where the graph of $f'$ falls: on $(1, 3)$ and $(4, 5)$.`,
      String.raw`These are where $f'(x) < 0$, where $f$ is decreasing. Concavity depends on whether $f'$ is rising or falling, not on its sign.`,
      String.raw`These are where the graph of $f'$ rises, where $f$ is concave up.`,
      String.raw`These are where $f'(x) > 0$, where $f$ is increasing. That is the direction of $f$, not its concavity.`,
    ], answer: 0 },
  { id: "bq506-005", type: "mcq", skill: "u5", topic: "5.6", calc: false, difficulty: "easy",
    question: String.raw`On what interval is the graph of $f(x) = x^{3} + 3 x^{2} + 5$ concave up?`,
    choices: [String.raw`$\left(-1, \infty\right)$`, String.raw`$\left(-\infty, -1\right)$`, String.raw`$\left(-2, 0\right)$`, String.raw`$\left(0, \infty\right)$`],
    why: [
      String.raw`$f''(x) = 6x + 6$, which is positive when $x > -1$.`,
      String.raw`There $f'' < 0$, so the graph is concave down.`,
      String.raw`That is where $f'(x) = 3x(x + 2) < 0$, where $f$ is decreasing. Concavity comes from $f''$.`,
      String.raw`That is part of where $f' > 0$, where $f$ is increasing. Concavity comes from $f''$.`,
    ], answer: 0 },
  { id: "bq506-006", type: "mcq", skill: "u5", topic: "5.6", calc: false, difficulty: "easy",
    question: String.raw`For $f(x) = x^{4} - 2 x^{3} - 12 x^{2}$, at which $x$-values does the graph have points of inflection?`,
    choices: [String.raw`$x = -1$ and $x = 2$`, String.raw`$x = \frac{1}{2}$ only`, String.raw`$x = 0$ only`, String.raw`$x = 0$, $x = -1$, and $x = 2$`],
    why: [
      String.raw`$f''(x) = 12x^{2} - 12x - 24 = 12(x + 1)(x - 2)$, which changes sign at both zeros.`,
      String.raw`This is where $f'''(x) = 0$, where $f''$ is smallest, not where $f''$ changes sign.`,
      String.raw`$x = 0$ is a zero of $f'$, a horizontal tangent, not a zero of $f''$.`,
      String.raw`$f''(0) \ne 0$, so $x = 0$ is not a point of inflection.`,
    ], answer: 0 },
  { id: "bq506-f1a", type: "frq", skill: "u5", topic: "5.6", calc: false, set: "bq506-s1", part: "(a)",
    prompt: String.raw`Find $f''(x)$.`,
    rows: [
      { name: "Second derivative", earns: String.raw`$f'(x) = -2xe^{-x^2}$ and $f''(x) = (4x^2 - 2)e^{-x^2}$.` },
    ],
    solution: String.raw`$f'(x) = -2xe^{-x^2}$. By the product rule, $f''(x) = -2e^{-x^2} + (-2x)(-2x)e^{-x^2} = (4x^2 - 2)e^{-x^2}$.` },
  { id: "bq506-f1b", type: "frq", skill: "u5", topic: "5.6", calc: false, set: "bq506-s1", part: "(b)",
    prompt: String.raw`Find the $x$-coordinates of all points of inflection of the graph of $f$, and find the intervals on which the graph is concave up. Justify your answers.`,
    rows: [
      { name: "Sign of f''", earns: String.raw`$f''(x) = 0$ at $x = \pm\dfrac{1}{\sqrt{2}}$. Since $e^{-x^2} > 0$, $f''$ has the sign of $4x^2 - 2$: positive for $|x| > \dfrac{1}{\sqrt{2}}$ and negative for $|x| < \dfrac{1}{\sqrt{2}}$.` },
      { name: "Conclusions", earns: String.raw`Points of inflection at $x = -\dfrac{1}{\sqrt{2}}$ and $x = \dfrac{1}{\sqrt{2}}$, where $f''$ changes sign. Concave up on $\left(-\infty, -\dfrac{1}{\sqrt{2}}\right)$ and $\left(\dfrac{1}{\sqrt{2}}, \infty\right)$.` },
    ],
    solution: String.raw`$f''(x) = 0$ when $4x^2 - 2 = 0$, so $x = \pm\dfrac{1}{\sqrt{2}}$. Because $e^{-x^2} > 0$, $f''$ has the sign of $4x^2 - 2$. It is positive for $x < -\dfrac{1}{\sqrt{2}}$ and for $x > \dfrac{1}{\sqrt{2}}$, and negative between them. $f''$ changes sign at both zeros, so the graph has points of inflection at $x = -\dfrac{1}{\sqrt{2}}$ and $x = \dfrac{1}{\sqrt{2}}$. The graph is concave up on $\left(-\infty, -\dfrac{1}{\sqrt{2}}\right)$ and $\left(\dfrac{1}{\sqrt{2}}, \infty\right)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq506", name: "Topic 5.6 Quiz: Concavity", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
