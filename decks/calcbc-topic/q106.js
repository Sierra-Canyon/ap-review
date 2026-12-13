// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq106-s1": { name: "Limits that need algebra", label: "Free response", intro: String.raw`Find each limit. Show the algebra or the limit properties that lead to your answer.`, sources: [] },
};

const items = [
  { id: "bq106-001", type: "mcq", skill: "u1", topic: "1.6", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle \lim_{x \to 1} \dfrac{\sqrt{x + 3} - 2}{x - 1}$?`,
    choices: [String.raw`$\frac{1}{4}$`, String.raw`$0$`, String.raw`$\frac{1}{2}$`, String.raw`$4$`],
    why: [
      String.raw`Multiply by the conjugate $\sqrt{x + 3} + 2$: the numerator becomes $x + 3 - 4 = x - 1$, which cancels, leaving $\dfrac{1}{\sqrt{x + 3} + 2} \to \dfrac{1}{4}$.`,
      String.raw`Substitution gives $\dfrac{0}{0}$, which is indeterminate, not $0$.`,
      String.raw`This leaves out the second term of the conjugate: $\sqrt{x + 3} + 2$ approaches $4$, not $2$.`,
      String.raw`This is the reciprocal of the limit. The conjugate ends up in the denominator.`,
    ], answer: 0 },
  { id: "bq106-002", type: "mcq", skill: "u1", topic: "1.6", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle \lim_{x \to 6} \dfrac{\dfrac{1}{x} - \dfrac{1}{6}}{x - 6}$?`,
    choices: [String.raw`$- \frac{1}{36}$`, String.raw`$\frac{1}{36}$`, String.raw`$0$`, String.raw`$- \frac{1}{6}$`],
    why: [
      String.raw`$\dfrac{1}{x} - \dfrac{1}{6} = \dfrac{6 - x}{6x} = -\dfrac{x - 6}{6x}$. Dividing by $x - 6$ leaves $-\dfrac{1}{6x} \to -\dfrac{1}{36}$.`,
      String.raw`The sign is lost: $6 - x = -(x - 6)$.`,
      String.raw`$\dfrac{0}{0}$ is indeterminate. Combine the fractions first.`,
      String.raw`This drops the factor $x$ from the denominator $6x$ after canceling, leaving $-\dfrac{1}{6}$. The expression is $-\dfrac{1}{6x}$, which approaches $-\dfrac{1}{36}$.`,
    ], answer: 0 },
  { id: "bq106-003", type: "mcq", skill: "u1", topic: "1.6", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to 0} \dfrac{\sin(2x)}{3x}$?`,
    choices: [String.raw`$\frac{2}{3}$`, String.raw`$\frac{3}{2}$`, String.raw`$1$`, String.raw`$0$`],
    why: [
      String.raw`$\dfrac{\sin(2x)}{3x} = \dfrac{2}{3} \cdot \dfrac{\sin(2x)}{2x}$, and $\dfrac{\sin(2x)}{2x} \to 1$, so the limit is $\dfrac{2}{3}$.`,
      String.raw`This is the reciprocal. The factor multiplying the sine's argument goes in the numerator.`,
      String.raw`$\dfrac{\sin u}{u} \to 1$ only when the denominator matches the argument. Here the argument is $2x$ and the denominator is $3x$.`,
      String.raw`$\dfrac{0}{0}$ is indeterminate, not $0$.`,
    ], answer: 0 },
  { id: "bq106-004", type: "mcq", skill: "u1", topic: "1.6", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle \lim_{x \to 1^-} \dfrac{4x^{2} - 4}{\sqrt{4x^{2} - 8x + 4}}$?`,
    choices: [String.raw`$-4$`, String.raw`$4$`, String.raw`The limit does not exist.`, String.raw`$0$`],
    why: [
      String.raw`$\sqrt{4x^{2} - 8x + 4} = \sqrt{(2x - 2)^{2}} = |2x - 2|$. For $x < 1$, $2x - 2$ is negative, so the expression is $-(2x + 2)$, which approaches $-4$.`,
      String.raw`This simplifies $\sqrt{(2x - 2)^{2}}$ to $2x - 2$. The square root of a square is an absolute value, and $2x - 2$ is negative here.`,
      String.raw`The two-sided limit does not exist, but this one-sided limit does: on one side of the point the absolute value has a single formula.`,
      String.raw`Substitution gives $\dfrac{0}{0}$, which is indeterminate, not $0$.`,
    ], answer: 0 },
  { id: "bq106-005", type: "mcq", skill: "u1", topic: "1.6", calc: false, difficulty: "difficult",
    question: String.raw`What is $\displaystyle \lim_{x \to -2} \dfrac{x^{3} + 2 x^{2} + x + 2}{x + 2}$?`,
    choices: [String.raw`$5$`, String.raw`$3$`, String.raw`$4$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`Group the terms: $x^{3} + 2 x^{2} + x + 2 = x^{2}(x + 2) + 1(x + 2) = (x + 2)(x^{2} + 1)$. After canceling, the limit is $4 + 1 = 5$.`,
      String.raw`This factors the numerator as $(x + 2)(x^{2} - 1)$, a sign error in the second group.`,
      String.raw`This drops the $1$ from the factor $x^{2} + 1$ after grouping.`,
      String.raw`$\dfrac{0}{0}$ is indeterminate. Factoring by grouping removes the zero factor.`,
    ], answer: 0 },
  { id: "bq106-006", type: "mcq", skill: "u1", topic: "1.6", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to -2} \dfrac{x^{2} + 7 x + 10}{x^{2} - 4 x - 12}$?`,
    choices: [String.raw`$- \frac{3}{8}$`, String.raw`The limit does not exist.`, String.raw`$0$`, String.raw`$- \frac{5}{6}$`],
    why: [
      String.raw`Both factor with $x + 2$: $\dfrac{(x + 2)(x + 5)}{(x + 2)(x - 6)}$. Canceling and substituting $x = -2$ gives $\dfrac{-2 + 5}{-2 - 6} = - \dfrac{3}{8}$.`,
      String.raw`Substituting gives $\dfrac{0}{0}$, which is indeterminate, not a sign that the limit fails to exist. Factoring removes the common factor.`,
      String.raw`$\dfrac{0}{0}$ is not $0$. It means more work is needed.`,
      String.raw`This is the ratio of the constant terms, $10$ over $-12$, as if the other terms canceled. Only common factors cancel.`,
    ], answer: 0 },
  { id: "bq106-f1a", type: "frq", skill: "u1", topic: "1.6", calc: false, set: "bq106-s1", part: "(a)", prompt: String.raw`$\displaystyle \lim_{x \to -3} \dfrac{2x^{2} + 5x - 3}{x^{2} - 9}$`,
    rows: [{ name: "Answer", earns: String.raw`$\dfrac{7}{6}$, with the common factor $x + 3$ removed` }],
    solution: String.raw`Substitution gives $\dfrac{0}{0}$, so factor: $$\dfrac{2x^{2} + 5x - 3}{x^{2} - 9} = \dfrac{(2x - 1)(x + 3)}{(x - 3)(x + 3)} = \dfrac{2x - 1}{x - 3} \quad (x \ne -3).$$ The limit is $\dfrac{2(-3) - 1}{-3 - 3} = \dfrac{-7}{-6} = \dfrac{7}{6}$.` },
  { id: "bq106-f1b", type: "frq", skill: "u1", topic: "1.6", calc: false, set: "bq106-s1", part: "(b)", prompt: String.raw`$\displaystyle \lim_{x \to 0} \dfrac{\sin(5x)}{\sin(2x)}$`,
    rows: [{ name: "Answer", earns: String.raw`$\dfrac{5}{2}$, using $\displaystyle \lim_{u \to 0} \dfrac{\sin u}{u} = 1$` }],
    solution: String.raw`Rewrite: $$\dfrac{\sin(5x)}{\sin(2x)} = \dfrac{\sin(5x)}{5x} \cdot \dfrac{2x}{\sin(2x)} \cdot \dfrac{5}{2}.$$ Since $\displaystyle \lim_{u \to 0} \dfrac{\sin u}{u} = 1$, the first two factors each approach $1$, so the limit is $\dfrac{5}{2}$.` },
  { id: "bq106-f1c", type: "frq", skill: "u1", topic: "1.6", calc: false, set: "bq106-s1", part: "(c)", prompt: String.raw`$\displaystyle \lim_{x \to 0} \dfrac{\sqrt{x^{2} + 16} - 4}{x^{2}}$`,
    rows: [{ name: "Multiplies by the conjugate", earns: String.raw`$\dfrac{\sqrt{x^{2} + 16} - 4}{x^{2}} \cdot \dfrac{\sqrt{x^{2} + 16} + 4}{\sqrt{x^{2} + 16} + 4}$ and simplifies the numerator to $x^{2}$` }, { name: "Answer", earns: String.raw`$\dfrac{1}{8}$` }],
    solution: String.raw`Substitution gives $\dfrac{0}{0}$, so multiply by the conjugate: $$\dfrac{\sqrt{x^{2} + 16} - 4}{x^{2}} \cdot \dfrac{\sqrt{x^{2} + 16} + 4}{\sqrt{x^{2} + 16} + 4} = \dfrac{x^{2}}{x^{2}\left(\sqrt{x^{2} + 16} + 4\right)} = \dfrac{1}{\sqrt{x^{2} + 16} + 4}.$$ The limit is $\dfrac{1}{4 + 4} = \dfrac{1}{8}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq106", name: "Topic 1.6 Quiz: Limits by Algebraic Manipulation", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
