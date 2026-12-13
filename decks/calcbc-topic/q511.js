// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq511-s1": { name: "A cone with fixed slant height", label: "Free response", intro: String.raw`A right circular cone has slant height $12$ centimeters. Let $h$ be the height of the cone and $r$ the radius of its base, in centimeters, for $0 < h < 12$. The volume of a cone is $V = \dfrac{1}{3}\pi r^2h$.`,
    sources: [{ title: "", blocks: [{ p: String.raw`A graphing calculator is allowed. Give decimal answers to three decimal places.` }] }] },
};

const items = [
  { id: "bq511-001", type: "mcq", skill: "u5", topic: "5.11", calc: false, difficulty: "moderate",
    question: String.raw`An open-top box with a square base is made from $192$ square inches of material, which covers the base and the four sides. What is the greatest possible volume of the box, in cubic inches?`,
    choices: [String.raw`$256$`, String.raw`$512$`, String.raw`$384$`, String.raw`$8$`],
    why: [
      String.raw`With base side $x$ and height $h$, $x^{2} + 4xh = 192$, so $h = \dfrac{192 - x^{2}}{4x}$ and $V(x) = x^{2}h = \dfrac{192x - x^{3}}{4}$. $V'(x) = \dfrac{192 - 3x^{2}}{4} = 0$ at $x = 8$, where $V'$ changes from positive to negative. Then $h = 4$ and $V = 256$.`,
      String.raw`This is a cube with side $8$. The best open box has height $h = 4$, half the base side, and a cube of side $8$ would need more than $192$ square inches.`,
      String.raw`This uses $V(x) = \dfrac{192x}{4}$ at $x = 8$, leaving out the $-\dfrac{x^{3}}{4}$ term.`,
      String.raw`$8$ inches is the base side of the best box, not its volume.`,
    ], answer: 0 },
  { id: "bq511-002", type: "mcq", skill: "u5", topic: "5.11", calc: false, difficulty: "difficult",
    question: String.raw`A rectangle with sides parallel to the axes is inscribed in the ellipse $\dfrac{x^{2}}{25} + \dfrac{y^{2}}{9} = 1$. What is the greatest possible area of the rectangle?`,
    choices: [String.raw`$30$`, String.raw`$15$`, String.raw`$60$`, String.raw`$15 \pi$`],
    why: [
      String.raw`With corner $(x, y)$ in the first quadrant, $A = 4xy$ and $y = \frac{3}{5}\sqrt{25 - x^{2}}$. Maximize $A^{2} = \frac{144}{25}x^{2}\left(25 - x^{2}\right)$: its derivative is $0$ when $x^{2} = \frac{25}{2}$. Then $y^{2} = \frac{9}{2}$ and $A = 4xy = 4\sqrt{\frac{225}{4}} = 30$.`,
      String.raw`$15 = xy$ at the best corner is the area of the quarter of the rectangle in the first quadrant. The full rectangle is $4xy$.`,
      String.raw`This puts the corner at $(5, 3)$, which is not on the ellipse.`,
      String.raw`$15\pi$ is the area of the whole ellipse, not of the rectangle.`,
    ], answer: 0 },
  { id: "bq511-003", type: "mcq", skill: "u5", topic: "5.11", calc: false, difficulty: "moderate",
    question: String.raw`What is the $x$-coordinate of the point on the line $y = 2x + 2$ that is closest to the point $(6, -1)$?`,
    choices: [String.raw`$0$`, String.raw`$6$`, String.raw`$- \frac{3}{2}$`, String.raw`$\frac{12}{5}$`],
    why: [
      String.raw`Minimize the square of the distance, $S(x) = (x - 6)^{2} + (2x + 2 + 1)^{2}$. $S'(x) = 2(x - 6) + 4(2x + 3) = 10x = 0$ at $x = 0$, and $S'' > 0$.`,
      String.raw`This takes the point of the line directly above or below $(6, -1)$. The shortest segment to a line is perpendicular to it, not vertical.`,
      String.raw`This takes the point of the line at the same height, where $2x + 2 = -1$. The shortest segment is perpendicular to the line, not horizontal.`,
      String.raw`This writes the vertical difference $(2x + 2) - (-1)$ as $2x - 3$ instead of $2x + 3$, a sign error. Then $S'(x) = 10x - 24 = 0$ gives $x = \frac{12}{5}$.`,
    ], answer: 0 },
  { id: "bq511-004", type: "mcq", skill: "u5", topic: "5.11", calc: false, difficulty: "difficult",
    question: String.raw`A rectangle with sides parallel to the axes is inscribed in the ellipse $\dfrac{x^{2}}{25} + \dfrac{y^{2}}{4} = 1$. What is the greatest possible area of the rectangle?`,
    choices: [String.raw`$20$`, String.raw`$10$`, String.raw`$40$`, String.raw`$10 \pi$`],
    why: [
      String.raw`With corner $(x, y)$ in the first quadrant, $A = 4xy$ and $y = \frac{2}{5}\sqrt{25 - x^{2}}$. Maximize $A^{2} = \frac{64}{25}x^{2}\left(25 - x^{2}\right)$: its derivative is $0$ when $x^{2} = \frac{25}{2}$. Then $y^{2} = 2$ and $A = 4xy = 4\sqrt{25} = 20$.`,
      String.raw`$10 = xy$ at the best corner is the area of the quarter of the rectangle in the first quadrant. The full rectangle is $4xy$.`,
      String.raw`This puts the corner at $(5, 2)$, which is not on the ellipse.`,
      String.raw`$10\pi$ is the area of the whole ellipse, not of the rectangle.`,
    ], answer: 0 },
  { id: "bq511-005", type: "mcq", skill: "u5", topic: "5.11", calc: false, difficulty: "moderate",
    question: String.raw`What is the $x$-coordinate of the point on the line $y = -3x + 1$ that is closest to the point $(3, 2)$?`,
    choices: [String.raw`$0$`, String.raw`$3$`, String.raw`$- \frac{1}{3}$`, String.raw`$\frac{3}{5}$`],
    why: [
      String.raw`Minimize the square of the distance, $S(x) = (x - 3)^{2} + (-3x + 1 - 2)^{2}$. $S'(x) = 2(x - 3) - 6(-3x - 1) = 20x = 0$ at $x = 0$, and $S'' > 0$.`,
      String.raw`This takes the point of the line directly above or below $(3, 2)$. The shortest segment to a line is perpendicular to it, not vertical.`,
      String.raw`This takes the point of the line at the same height, where $-3x + 1 = 2$. The shortest segment is perpendicular to the line, not horizontal.`,
      String.raw`This writes the vertical difference $(-3x + 1) - 2$ as $-3x + 1$ instead of $-3x - 1$, a sign error. Then $S'(x) = 20x - 12 = 0$ gives $x = \frac{3}{5}$.`,
    ], answer: 0 },
  { id: "bq511-006", type: "mcq", skill: "u5", topic: "5.11", calc: false, difficulty: "moderate",
    question: String.raw`An open-top box with a square base is made from $300$ square inches of material, which covers the base and the four sides. What is the greatest possible volume of the box, in cubic inches?`,
    choices: [String.raw`$500$`, String.raw`$1000$`, String.raw`$750$`, String.raw`$10$`],
    why: [
      String.raw`With base side $x$ and height $h$, $x^{2} + 4xh = 300$, so $h = \dfrac{300 - x^{2}}{4x}$ and $V(x) = x^{2}h = \dfrac{300x - x^{3}}{4}$. $V'(x) = \dfrac{300 - 3x^{2}}{4} = 0$ at $x = 10$, where $V'$ changes from positive to negative. Then $h = 5$ and $V = 500$.`,
      String.raw`This is a cube with side $10$. The best open box has height $h = 5$, half the base side, and a cube of side $10$ would need more than $300$ square inches.`,
      String.raw`This uses $V(x) = \dfrac{300x}{4}$ at $x = 10$, leaving out the $-\dfrac{x^{3}}{4}$ term.`,
      String.raw`$10$ inches is the base side of the best box, not its volume.`,
    ], answer: 0 },
  { id: "bq511-f1a", type: "frq", skill: "u5", topic: "5.11", calc: true, set: "bq511-s1", part: "(a)",
    prompt: String.raw`Write an expression for the volume $V$ in terms of $h$ only.`,
    rows: [{ name: "Expression", earns: String.raw`$r^2 = 144 - h^2$, so $V(h) = \dfrac{\pi}{3}(144 - h^2)h$.` }],
    solution: String.raw`The height, radius, and slant height form a right triangle, so $r^2 + h^2 = 12^2$ and $r^2 = 144 - h^2$. Therefore $V(h) = \dfrac{\pi}{3}(144 - h^2)h = \dfrac{\pi}{3}(144h - h^3)$.` },
  { id: "bq511-f1b", type: "frq", skill: "u5", topic: "5.11", calc: true, set: "bq511-s1", part: "(b)",
    prompt: String.raw`Find the value of $h$ for which $V$ is greatest. Justify your answer.`,
    rows: [{ name: "Critical point", earns: String.raw`$V'(h) = \dfrac{\pi}{3}(144 - 3h^2) = 0$ gives $h = 4\sqrt{3} = 6.928$.` }, { name: "Justification", earns: String.raw`$V''(h) = -2\pi h < 0$ for $h > 0$ (or $V'$ changes from positive to negative at $h = 6.928$), so $V$ is greatest at $h = 6.928$.` }],
    solution: String.raw`$V'(h) = \dfrac{\pi}{3}(144 - 3h^2)$. Setting $V'(h) = 0$ gives $h^2 = 48$, so $h = 4\sqrt{3} = 6.928$, the only critical point for $0 < h < 12$. Since $V''(h) = -2\pi h < 0$ for all $h > 0$, the graph of $V$ is concave down and the critical point gives the greatest value.` },
  { id: "bq511-f1c", type: "frq", skill: "u5", topic: "5.11", calc: true, set: "bq511-s1", part: "(c)",
    prompt: String.raw`Find the greatest possible volume of the cone, in cubic centimeters.`,
    rows: [{ name: "Answer", earns: String.raw`$V(6.928) = 696.499$ cubic centimeters.` }],
    solution: String.raw`The greatest volume is $V(4\sqrt{3}) = \dfrac{\pi}{3}(144 - 48)(4\sqrt{3}) = 128\sqrt{3}\,\pi = 696.499$ cubic centimeters.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq511", name: "Topic 5.11 Quiz: Solving Optimization Problems", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
