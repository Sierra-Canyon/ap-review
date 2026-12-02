// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq512-s1": { name: "A curve defined implicitly", label: "Free response", intro: String.raw`Consider the curve given by the equation $4x^2 + 2xy + y^2 = 12$.`,
    sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq512-001", type: "mcq", skill: "u5", topic: "5.12", calc: false, difficulty: "moderate",
    question: String.raw`For the curve $3x^{2} + 2xy + y^{2} = 54$, $\dfrac{dy}{dx} = -\dfrac{3x + y}{x + y}$. At which points is the tangent line horizontal?`,
    choices: [String.raw`$(3, -9)$ and $(-3, 9)$`, String.raw`$(3, 9)$ and $(-3, -9)$`, String.raw`$(-9, 3)$ and $(9, -3)$`, String.raw`$(3 \sqrt{3}, -3 \sqrt{3})$ and $(-3 \sqrt{3}, 3 \sqrt{3})$`],
    why: [
      String.raw`Horizontal means $3x + y = 0$ with $x + y \ne 0$, so $y = -3x$. Then $3x^{2} - 6x^{2} + 9x^{2} = 6x^{2} = 54$, so $x = \pm 3$, and $x + y = -2x \ne 0$ there.`,
      String.raw`This uses $y = 3x$, a sign error. These points are not on the curve: $3(3)^{2} + 2(3)(9) + 9^{2} = 270$.`,
      String.raw`The coordinates are swapped. On these points $3x + y \ne 0$.`,
      String.raw`These make the denominator $x + y$ equal to $0$, where the tangent line is vertical.`,
    ], answer: 0 },
  { id: "bq512-002", type: "mcq", skill: "u5", topic: "5.12", calc: false, difficulty: "moderate",
    question: String.raw`For the curve $3x^{2} + 2xy + y^{2} = 2$, $\dfrac{dy}{dx} = -\dfrac{3x + y}{x + y}$. At which points is the tangent line vertical?`,
    choices: [String.raw`$(1, -1)$ and $(-1, 1)$`, String.raw`$(1, 1)$ and $(-1, -1)$`, String.raw`$(1, -3)$ and $(-1, 3)$`, String.raw`$(0, \sqrt{2})$ and $(0, -\sqrt{2})$`],
    why: [
      String.raw`Vertical means $x + y = 0$ with $3x + y \ne 0$, so $y = -x$. Then $3x^{2} - 2x^{2} + x^{2} = 2x^{2} = 2$, so $x = \pm 1$, and $3x + y = 2x \ne 0$ there.`,
      String.raw`This uses $y = x$, a sign error. These points are not on the curve: there $3x^{2} + 2xy + y^{2} = 6x^{2} = 6$, not $2$.`,
      String.raw`These make the numerator $3x + y$ equal to $0$, which is where a tangent line is horizontal, and they are not on this curve.`,
      String.raw`These are where the curve crosses the $y$-axis. There $\dfrac{dy}{dx} = -\dfrac{y}{y} = -1$.`,
    ], answer: 0 },
  { id: "bq512-003", type: "mcq", skill: "u5", topic: "5.12", calc: false, difficulty: "difficult",
    question: String.raw`For the circle $x^{2} + y^{2} = 100$, what is the value of $\dfrac{d^{2}y}{dx^{2}}$ at the point $(8, 6)$?`,
    choices: [String.raw`$- \frac{25}{54}$`, String.raw`$- \frac{4}{3}$`, String.raw`$\frac{25}{54}$`, String.raw`$- \frac{1}{6}$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = -\dfrac{x}{y}$. By the quotient rule, $\dfrac{d^{2}y}{dx^{2}} = -\dfrac{y - x\frac{dy}{dx}}{y^{2}} = -\dfrac{y + \frac{x^{2}}{y}}{y^{2}} = -\dfrac{x^{2} + y^{2}}{y^{3}} = -\dfrac{100}{216}$.`,
      String.raw`$- \frac{4}{3}$ is $\dfrac{dy}{dx}$ at $(8, 6)$, the first derivative.`,
      String.raw`The sign is dropped. The point is on the upper half of the circle, which is concave down.`,
      String.raw`This treats $y$ as a constant, differentiating $-\dfrac{x}{y}$ as $-\dfrac{1}{y}$. Since $y$ depends on $x$, the quotient rule brings in $\dfrac{dy}{dx}$.`,
    ], answer: 0 },
  { id: "bq512-004", type: "mcq", skill: "u5", topic: "5.12", calc: false, difficulty: "moderate",
    question: String.raw`For the curve $3x^{2} + 2xy + y^{2} = 24$, $\dfrac{dy}{dx} = -\dfrac{3x + y}{x + y}$. At which points is the tangent line horizontal?`,
    choices: [String.raw`$(2, -6)$ and $(-2, 6)$`, String.raw`$(2, 6)$ and $(-2, -6)$`, String.raw`$(-6, 2)$ and $(6, -2)$`, String.raw`$(2 \sqrt{3}, -2 \sqrt{3})$ and $(-2 \sqrt{3}, 2 \sqrt{3})$`],
    why: [
      String.raw`Horizontal means $3x + y = 0$ with $x + y \ne 0$, so $y = -3x$. Then $3x^{2} - 6x^{2} + 9x^{2} = 6x^{2} = 24$, so $x = \pm 2$, and $x + y = -2x \ne 0$ there.`,
      String.raw`This uses $y = 3x$, a sign error. These points are not on the curve: $3(2)^{2} + 2(2)(6) + 6^{2} = 120$.`,
      String.raw`The coordinates are swapped. On these points $3x + y \ne 0$.`,
      String.raw`These make the denominator $x + y$ equal to $0$, where the tangent line is vertical.`,
    ], answer: 0 },
  { id: "bq512-005", type: "mcq", skill: "u5", topic: "5.12", calc: false, difficulty: "moderate",
    question: String.raw`For the curve $3x^{2} + 2xy + y^{2} = 8$, $\dfrac{dy}{dx} = -\dfrac{3x + y}{x + y}$. At which points is the tangent line vertical?`,
    choices: [String.raw`$(2, -2)$ and $(-2, 2)$`, String.raw`$(2, 2)$ and $(-2, -2)$`, String.raw`$(2, -6)$ and $(-2, 6)$`, String.raw`$(0, 2 \sqrt{2})$ and $(0, -2 \sqrt{2})$`],
    why: [
      String.raw`Vertical means $x + y = 0$ with $3x + y \ne 0$, so $y = -x$. Then $3x^{2} - 2x^{2} + x^{2} = 2x^{2} = 8$, so $x = \pm 2$, and $3x + y = 2x \ne 0$ there.`,
      String.raw`This uses $y = x$, a sign error. These points are not on the curve: there $3x^{2} + 2xy + y^{2} = 6x^{2} = 24$, not $8$.`,
      String.raw`These make the numerator $3x + y$ equal to $0$, which is where a tangent line is horizontal, and they are not on this curve.`,
      String.raw`These are where the curve crosses the $y$-axis. There $\dfrac{dy}{dx} = -\dfrac{y}{y} = -1$.`,
    ], answer: 0 },
  { id: "bq512-006", type: "mcq", skill: "u5", topic: "5.12", calc: false, difficulty: "difficult",
    question: String.raw`For the circle $x^{2} + y^{2} = 100$, what is the value of $\dfrac{d^{2}y}{dx^{2}}$ at the point $(6, 8)$?`,
    choices: [String.raw`$- \frac{25}{128}$`, String.raw`$- \frac{3}{4}$`, String.raw`$\frac{25}{128}$`, String.raw`$- \frac{1}{8}$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = -\dfrac{x}{y}$. By the quotient rule, $\dfrac{d^{2}y}{dx^{2}} = -\dfrac{y - x\frac{dy}{dx}}{y^{2}} = -\dfrac{y + \frac{x^{2}}{y}}{y^{2}} = -\dfrac{x^{2} + y^{2}}{y^{3}} = -\dfrac{100}{512}$.`,
      String.raw`$- \frac{3}{4}$ is $\dfrac{dy}{dx}$ at $(6, 8)$, the first derivative.`,
      String.raw`The sign is dropped. The point is on the upper half of the circle, which is concave down.`,
      String.raw`This treats $y$ as a constant, differentiating $-\dfrac{x}{y}$ as $-\dfrac{1}{y}$. Since $y$ depends on $x$, the quotient rule brings in $\dfrac{dy}{dx}$.`,
    ], answer: 0 },
  { id: "bq512-f1a", type: "frq", skill: "u5", topic: "5.12", calc: false, set: "bq512-s1", part: "(a)",
    prompt: String.raw`Show that $\dfrac{dy}{dx} = -\dfrac{4x + y}{x + y}$.`,
    rows: [{ name: "Implicit differentiation", earns: String.raw`$8x + 2y + 2x\dfrac{dy}{dx} + 2y\dfrac{dy}{dx} = 0$, and solves to $\dfrac{dy}{dx} = -\dfrac{4x+y}{x+y}$.` }],
    solution: String.raw`Differentiate both sides with respect to $x$, using the product rule on $2xy$: $8x + 2y + 2x\dfrac{dy}{dx} + 2y\dfrac{dy}{dx} = 0$. Then $(2x + 2y)\dfrac{dy}{dx} = -(8x + 2y)$, so $\dfrac{dy}{dx} = -\dfrac{4x+y}{x+y}$.` },
  { id: "bq512-f1b", type: "frq", skill: "u5", topic: "5.12", calc: false, set: "bq512-s1", part: "(b)",
    prompt: String.raw`Find the coordinates of all points on the curve at which the tangent line is horizontal.`,
    rows: [{ name: "Condition", earns: String.raw`Sets $4x + y = 0$, so $y = -4x$, and substitutes into the equation of the curve to get $12x^2 = 12$.` }, { name: "Points", earns: String.raw`$(1, -4)$ and $(-1, 4)$.` }],
    solution: String.raw`The tangent line is horizontal where $\dfrac{dy}{dx} = 0$, so $4x + y = 0$ and $y = -4x$. Substituting into $4x^2 + 2xy + y^2 = 12$ gives $4x^2 - 8x^2 + 16x^2 = 12x^2 = 12$, so $x = \pm 1$. The points are $(1, -4)$ and $(-1, 4)$. At both points $x + y = -3$ or $3$, which is not $0$, so the slope is defined and equals $0$.` },
  { id: "bq512-f1c", type: "frq", skill: "u5", topic: "5.12", calc: false, set: "bq512-s1", part: "(c)",
    prompt: String.raw`Find the coordinates of all points on the curve at which the tangent line is vertical.`,
    rows: [{ name: "Points", earns: String.raw`Sets $x + y = 0$ and finds $(-2, 2)$ and $(2, -2)$.` }],
    solution: String.raw`The tangent line is vertical where the denominator $x + y = 0$ and the numerator $4x + y \ne 0$. Then $y = -x$, and substituting gives $4x^2 - 2x^2 + x^2 = 3x^2 = 12$, so $x = \pm 2$. The points are $(2, -2)$ and $(-2, 2)$, where $4x + y = 6$ and $-6$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq512", name: "Topic 5.12 Quiz: Behaviors of Implicit Relations", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
