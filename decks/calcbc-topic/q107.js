// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq107-s1": { name: "Choosing a method for a limit", label: "Free response", intro: String.raw`Let $f(x) = \dfrac{x^{3} - 8}{x^{2} - 4}$.`, sources: [] },
};

const items = [
  { id: "bq107-001", type: "mcq", skill: "u1", topic: "1.7", calc: false, difficulty: "easy",
    question: String.raw`Which limit can be found by substituting the value of $x$ directly into the expression?`,
    choices: [String.raw`$\displaystyle \lim_{x \to 3} \frac{x^{2} - 9}{x + 3}$`, String.raw`$\displaystyle \lim_{x \to 3} \frac{x^{2} - 9}{x - 3}$`, String.raw`$\displaystyle \lim_{x \to 9} \frac{\sqrt{x} - 3}{x - 9}$`, String.raw`$\displaystyle \lim_{x \to 0} \frac{\sin x}{x}$`],
    why: [
      String.raw`At $x = 3$ the denominator is $6$, not $0$, and the function is continuous there, so substituting gives $\dfrac{0}{6} = 0$, the limit.`,
      String.raw`Substituting gives $\dfrac{0}{0}$, an indeterminate form, so the expression must be factored first.`,
      String.raw`Substituting gives $\dfrac{0}{0}$; multiplying by the conjugate, or factoring $x - 9$ as $(\sqrt{x} - 3)(\sqrt{x} + 3)$, is needed first.`,
      String.raw`Substituting gives $\dfrac{0}{0}$; this limit, $1$, comes from the squeeze theorem, not from substitution.`,
    ], answer: 0 },
  { id: "bq107-002", type: "mcq", skill: "u1", topic: "1.7", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to 2} \dfrac{x^{2} + 2 x - 8}{x - 2}$, and which procedure finds it?`,
    choices: [String.raw`$6$, by factoring and canceling $x - 2$`, String.raw`$0$, by direct substitution`, String.raw`$6$, by direct substitution`, String.raw`No limit, since the denominator goes to $0$`],
    why: [
      String.raw`Substitution gives $\dfrac{0}{0}$. Factoring the numerator as $(x - 2)(x + 4)$ and canceling leaves $x + 4 \to 6$.`,
      String.raw`Direct substitution gives $\dfrac{0}{0}$, which is indeterminate, not $0$.`,
      String.raw`The value is right, but direct substitution gives $\dfrac{0}{0}$. Factoring is the step that finds it.`,
      String.raw`A denominator approaching $0$ does not settle the question when the numerator also approaches $0$.`,
    ], answer: 0 },
  { id: "bq107-003", type: "mcq", skill: "u1", topic: "1.7", calc: false, difficulty: "difficult",
    question: String.raw`Let $f(x) = \begin{cases} \dfrac{x^{2} - 25}{x - 5}, & x < 5 \\ 0, & x = 5 \\ 3 x - 5, & x > 5 \end{cases}$. What is $\displaystyle \lim_{x \to 5} f(x)$?`,
    choices: [String.raw`$10$`, String.raw`$0$`, String.raw`The limit does not exist.`, String.raw`$5$`],
    why: [
      String.raw`From the left, $\dfrac{x^{2} - 25}{x - 5} = x + 5$ for $x \ne 5$, which approaches $10$. From the right, $3 x - 5$ approaches $10$. The one-sided limits agree, so the limit is $10$. The value $f(5) = 0$ does not affect it.`,
      String.raw`$0$ is $f(5)$, the assigned value. The limit depends on values of $f$ near $5$.`,
      String.raw`Different formulas on each side do not prevent a limit. After canceling, both one-sided limits are $10$.`,
      String.raw`This substitutes $5$ into only the factor $x$ after canceling, leaving out the $5$ in $x + 5$.`,
    ], answer: 0 },
  { id: "bq107-004", type: "mcq", skill: "u1", topic: "1.7", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to 3} \dfrac{x^{2} + 2 x - 15}{x - 3}$, and which procedure finds it?`,
    choices: [String.raw`$8$, by factoring and canceling $x - 3$`, String.raw`$0$, by direct substitution`, String.raw`$8$, by direct substitution`, String.raw`No limit, since the denominator goes to $0$`],
    why: [
      String.raw`Substitution gives $\dfrac{0}{0}$. Factoring the numerator as $(x - 3)(x + 5)$ and canceling leaves $x + 5 \to 8$.`,
      String.raw`Direct substitution gives $\dfrac{0}{0}$, which is indeterminate, not $0$.`,
      String.raw`The value is right, but direct substitution gives $\dfrac{0}{0}$. Factoring is the step that finds it.`,
      String.raw`A denominator approaching $0$ does not settle the question when the numerator also approaches $0$.`,
    ], answer: 0 },
  { id: "bq107-005", type: "mcq", skill: "u1", topic: "1.7", calc: false, difficulty: "difficult",
    question: String.raw`Let $f(x) = \begin{cases} \dfrac{x^{2} - 4}{x + 2}, & x < -2 \\ 0, & x = -2 \\ 3 x + 2, & x > -2 \end{cases}$. What is $\displaystyle \lim_{x \to -2} f(x)$?`,
    choices: [String.raw`$-4$`, String.raw`$0$`, String.raw`The limit does not exist.`, String.raw`$-2$`],
    why: [
      String.raw`From the left, $\dfrac{x^{2} - 4}{x + 2} = x - 2$ for $x \ne -2$, which approaches $-4$. From the right, $3 x + 2$ approaches $-4$. The one-sided limits agree, so the limit is $-4$. The value $f(-2) = 0$ does not affect it.`,
      String.raw`$0$ is $f(-2)$, the assigned value. The limit depends on values of $f$ near $-2$.`,
      String.raw`Different formulas on each side do not prevent a limit. After canceling, both one-sided limits are $-4$.`,
      String.raw`This substitutes $-2$ into only the factor $x$ after canceling, leaving out the $-2$ in $x - 2$.`,
    ], answer: 0 },
  { id: "bq107-006", type: "mcq", skill: "u1", topic: "1.7", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{x \to 3} \dfrac{x^{2} + x - 12}{x - 3}$, and which procedure finds it?`,
    choices: [String.raw`$7$, by factoring and canceling $x - 3$`, String.raw`$0$, by direct substitution`, String.raw`$7$, by direct substitution`, String.raw`No limit, since the denominator goes to $0$`],
    why: [
      String.raw`Substitution gives $\dfrac{0}{0}$. Factoring the numerator as $(x - 3)(x + 4)$ and canceling leaves $x + 4 \to 7$.`,
      String.raw`Direct substitution gives $\dfrac{0}{0}$, which is indeterminate, not $0$.`,
      String.raw`The value is right, but direct substitution gives $\dfrac{0}{0}$. Factoring is the step that finds it.`,
      String.raw`A denominator approaching $0$ does not settle the question when the numerator also approaches $0$.`,
    ], answer: 0 },
  { id: "bq107-f1a", type: "frq", skill: "u1", topic: "1.7", calc: false, set: "bq107-s1", part: "(a)", prompt: String.raw`Find $\displaystyle \lim_{x \to -1} f(x)$. State the method you use and why it applies.`,
    rows: [{ name: "Answer with method", earns: String.raw`$3$, by direct substitution, because the denominator is not $0$ at $x = -1$` }],
    solution: String.raw`At $x = -1$ the denominator is $(-1)^{2} - 4 = -3 \ne 0$, so $f$ is defined there and equals a quotient of polynomials with a nonzero denominator. Direct substitution gives $\dfrac{-1 - 8}{1 - 4} = \dfrac{-9}{-3} = 3$.` },
  { id: "bq107-f1b", type: "frq", skill: "u1", topic: "1.7", calc: false, set: "bq107-s1", part: "(b)", prompt: String.raw`Find $\displaystyle \lim_{x \to 2} f(x)$. State the method you use.`,
    rows: [{ name: "Factors and cancels", earns: String.raw`$\dfrac{(x - 2)(x^{2} + 2x + 4)}{(x - 2)(x + 2)} = \dfrac{x^{2} + 2x + 4}{x + 2}$ for $x \ne 2$` }, { name: "Answer", earns: String.raw`$3$` }],
    solution: String.raw`Substitution gives $\dfrac{0}{0}$, so factor the numerator as a difference of cubes and the denominator as a difference of squares: $$f(x) = \dfrac{(x - 2)(x^{2} + 2x + 4)}{(x - 2)(x + 2)} = \dfrac{x^{2} + 2x + 4}{x + 2} \quad (x \ne 2).$$ The limit is $\dfrac{4 + 4 + 4}{4} = 3$.` },
  { id: "bq107-f1c", type: "frq", skill: "u1", topic: "1.7", calc: false, set: "bq107-s1", part: "(c)", prompt: String.raw`Explain why neither direct substitution nor canceling a common factor gives a finite value for $\displaystyle \lim_{x \to -2} f(x)$.`,
    rows: [{ name: "Explanation", earns: String.raw`At $x = -2$ the numerator is $-16$, which is not $0$, while the denominator is $0$, so there is no common factor to cancel and no finite limit` }],
    solution: String.raw`At $x = -2$ the numerator is $(-2)^{3} - 8 = -16$, which is not $0$, and the denominator is $0$. Substitution gives $\dfrac{-16}{0}$, which is undefined. Because the numerator is not $0$, $x + 2$ is not a common factor, so nothing cancels. The numerator approaches $-16$ while the denominator approaches $0$, so $f(x)$ does not approach a finite number.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq107", name: "Topic 1.7 Quiz: Selecting Procedures for Limits", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
