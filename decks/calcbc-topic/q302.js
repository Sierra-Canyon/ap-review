// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq302-s1": { name: "A curve defined implicitly", label: "Free response", intro: String.raw`Consider the curve given by $x^{2}y + y^{3} = 10$. The point $(1, 2)$ lies on the curve.`, sources: [] },
};

const items = [
  { id: "bq302-001", type: "mcq", skill: "u3", topic: "3.2", calc: false, difficulty: "easy",
    question: String.raw`The point $(2, 1)$ lies on the curve $x^{2} + xy = 6$. What is the slope of the line tangent to the curve at this point?`,
    choices: [String.raw`$- \frac{5}{2}$`, String.raw`$-2$`, String.raw`$\frac{5}{2}$`, String.raw`$- \frac{2}{5}$`],
    why: [
      String.raw`$2x + y + x\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{2x + y}{x}$. At $(2, 1)$ this is $- \frac{5}{2}$.`,
      String.raw`This differentiates $xy$ as $x\dfrac{dy}{dx}$ and leaves out the $y$ term of the product rule.`,
      String.raw`The sign is lost when $2x + y$ is moved to the other side.`,
      String.raw`This is the reciprocal, $-\dfrac{x}{2x + y}$; the $\dfrac{dy}{dx}$ term has coefficient $x$, so $x$ goes in the denominator.`,
    ], answer: 0 },
  { id: "bq302-002", type: "mcq", skill: "u3", topic: "3.2", calc: false, difficulty: "moderate",
    question: String.raw`If $e^{y} + 2xy = x + 1$ and $y = 0$ when $x = 0$, what is $\dfrac{dy}{dx}$ at $(0, 0)$?`,
    choices: [String.raw`$1$`, String.raw`$0$`, String.raw`$\frac{1}{3}$`, String.raw`$-1$`],
    why: [
      String.raw`Differentiating: $e^{y}\dfrac{dy}{dx} + 2\left(y + x\dfrac{dy}{dx}\right) = 1$. At $(0, 0)$: $\dfrac{dy}{dx} + 0 = 1$.`,
      String.raw`This differentiates the right side, $x + 1$, as $0$. Its derivative is $1$.`,
      String.raw`This differentiates $2xy$ as $2\dfrac{dy}{dx}$. The product rule gives $2\left(y + x\dfrac{dy}{dx}\right)$, which is $0$ at $(0, 0)$.`,
      String.raw`This differentiates $2xy$ as the constant $2$.`,
    ], answer: 0 },
  { id: "bq302-003", type: "mcq", skill: "u3", topic: "3.2", calc: false, difficulty: "moderate",
    question: String.raw`The point $(-1, 3)$ lies on the curve $x^{2} + xy + y^{2} = 7$. What is $\dfrac{dy}{dx}$ at this point?`,
    choices: [String.raw`$- \frac{1}{5}$`, String.raw`$\frac{1}{3}$`, String.raw`$\frac{1}{5}$`, String.raw`$- \frac{1}{6}$`],
    why: [
      String.raw`Differentiating: $2x + \left(y + x\dfrac{dy}{dx}\right) + 2y\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{2x + y}{x + 2y}$. At $(-1, 3)$ this is $- \frac{1}{5}$.`,
      String.raw`This drops the $xy$ term, which needs the product rule.`,
      String.raw`The sign is lost when solving for $\dfrac{dy}{dx}$.`,
      String.raw`This differentiates $xy$ as $y$ only. The product rule also gives $x\dfrac{dy}{dx}$, which belongs with the other $\dfrac{dy}{dx}$ term.`,
    ], answer: 0 },
  { id: "bq302-004", type: "mcq", skill: "u3", topic: "3.2", calc: false, difficulty: "easy",
    question: String.raw`The point $(1, 2)$ lies on the curve $x^{2} + xy = 3$. What is the slope of the line tangent to the curve at this point?`,
    choices: [String.raw`$-4$`, String.raw`$-2$`, String.raw`$4$`, String.raw`$- \frac{1}{4}$`],
    why: [
      String.raw`$2x + y + x\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{2x + y}{x}$. At $(1, 2)$ this is $-4$.`,
      String.raw`This differentiates $xy$ as $x\dfrac{dy}{dx}$ and leaves out the $y$ term of the product rule.`,
      String.raw`The sign is lost when $2x + y$ is moved to the other side.`,
      String.raw`This is the reciprocal, $-\dfrac{x}{2x + y}$; the $\dfrac{dy}{dx}$ term has coefficient $x$, so $x$ goes in the denominator.`,
    ], answer: 0 },
  { id: "bq302-005", type: "mcq", skill: "u3", topic: "3.2", calc: false, difficulty: "moderate",
    question: String.raw`The point $(2, 1)$ lies on the curve $x^{2} + xy + y^{2} = 7$. What is $\dfrac{dy}{dx}$ at this point?`,
    choices: [String.raw`$- \frac{5}{4}$`, String.raw`$-2$`, String.raw`$\frac{5}{4}$`, String.raw`$- \frac{5}{2}$`],
    why: [
      String.raw`Differentiating: $2x + \left(y + x\dfrac{dy}{dx}\right) + 2y\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{2x + y}{x + 2y}$. At $(2, 1)$ this is $- \frac{5}{4}$.`,
      String.raw`This drops the $xy$ term, which needs the product rule.`,
      String.raw`The sign is lost when solving for $\dfrac{dy}{dx}$.`,
      String.raw`This differentiates $xy$ as $y$ only. The product rule also gives $x\dfrac{dy}{dx}$, which belongs with the other $\dfrac{dy}{dx}$ term.`,
    ], answer: 0 },
  { id: "bq302-006", type: "mcq", skill: "u3", topic: "3.2", calc: false, difficulty: "moderate",
    question: String.raw`The point $(-1, -2)$ lies on the curve $x^{2} + xy + y^{2} = 7$. What is $\dfrac{dy}{dx}$ at this point?`,
    choices: [String.raw`$- \frac{4}{5}$`, String.raw`$- \frac{1}{2}$`, String.raw`$\frac{4}{5}$`, String.raw`$-1$`],
    why: [
      String.raw`Differentiating: $2x + \left(y + x\dfrac{dy}{dx}\right) + 2y\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{2x + y}{x + 2y}$. At $(-1, -2)$ this is $- \frac{4}{5}$.`,
      String.raw`This drops the $xy$ term, which needs the product rule.`,
      String.raw`The sign is lost when solving for $\dfrac{dy}{dx}$.`,
      String.raw`This differentiates $xy$ as $y$ only. The product rule also gives $x\dfrac{dy}{dx}$, which belongs with the other $\dfrac{dy}{dx}$ term.`,
    ], answer: 0 },
  { id: "bq302-f1a", type: "frq", skill: "u3", topic: "3.2", calc: false, set: "bq302-s1", part: "(a)", prompt: String.raw`Find $\dfrac{dy}{dx}$ in terms of $x$ and $y$.`,
    rows: [{ name: "Implicit differentiation", earns: String.raw`$2xy + x^{2}\dfrac{dy}{dx} + 3y^{2}\dfrac{dy}{dx} = 0$` }, { name: "Answer", earns: String.raw`$\dfrac{dy}{dx} = \dfrac{-2xy}{x^{2} + 3y^{2}}$` }],
    solution: String.raw`Differentiating both sides with the product rule on $x^{2}y$: $2xy + x^{2}\dfrac{dy}{dx} + 3y^{2}\dfrac{dy}{dx} = 0$. Then $\left(x^{2} + 3y^{2}\right)\dfrac{dy}{dx} = -2xy$, so $\dfrac{dy}{dx} = \dfrac{-2xy}{x^{2} + 3y^{2}}$.` },
  { id: "bq302-f1b", type: "frq", skill: "u3", topic: "3.2", calc: false, set: "bq302-s1", part: "(b)", prompt: String.raw`Write an equation for the line tangent to the curve at the point $(1, 2)$.`,
    rows: [{ name: "Tangent line", earns: String.raw`Slope $-\dfrac{4}{13}$ and the line $y - 2 = -\dfrac{4}{13}(x - 1)$` }],
    solution: String.raw`At $(1, 2)$, $\dfrac{dy}{dx} = \dfrac{-2(1)(2)}{1 + 3(4)} = -\dfrac{4}{13}$. The tangent line is $y - 2 = -\dfrac{4}{13}(x - 1)$.` },
  { id: "bq302-f1c", type: "frq", skill: "u3", topic: "3.2", calc: false, set: "bq302-s1", part: "(c)", prompt: String.raw`Find the $y$-coordinate of each point on the curve at which the tangent line is horizontal. Justify your answer.`,
    rows: [{ name: "Answer with justification", earns: String.raw`Sets $-2xy = 0$, shows $y = 0$ is not on the curve, and finds $x = 0$, $y = \sqrt[3]{10}$` }],
    solution: String.raw`The tangent is horizontal where $\dfrac{dy}{dx} = 0$, so $-2xy = 0$ (the denominator $x^{2} + 3y^{2}$ is positive at any point of the curve). If $y = 0$, the equation of the curve gives $0 = 10$, which is false. If $x = 0$, then $y^{3} = 10$. The only such point is $\left(0, \sqrt[3]{10}\right)$, so $y = \sqrt[3]{10}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq302", name: "Topic 3.2 Quiz: Implicit Differentiation", group: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
