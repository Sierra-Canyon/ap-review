// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq503-s1": { name: "Intervals where a rational function is increasing", label: "Free response", intro: String.raw`Let $f(x) = \dfrac{x^2}{x - 2}$ for $x \ne 2$.`, sources: [{ title: "", blocks: [{ p: String.raw`Let $f(x) = \dfrac{x^2}{x - 2}$ for $x \ne 2$.` }] }] },
};

const items = [
  { id: "bq503-001", type: "mcq", skill: "u5", topic: "5.3", calc: false, difficulty: "easy",
    question: String.raw`On what interval is $f(x) = x^{3} + \frac{3 x^{2}}{2} - 6 x$ decreasing?`,
    choices: [String.raw`$\left(-2, 1\right)$`, String.raw`$\left(-\infty, -2\right) \cup \left(1, \infty\right)$`, String.raw`$\left(- \frac{1}{2}, \infty\right)$`, String.raw`$\left(-\infty, - \frac{1}{2}\right)$`],
    why: [
      String.raw`$f'(x) = 3 x^{2} + 3 x - 6 = 3(x + 2)(x - 1)$, which is negative between its zeros, on $(-2, 1)$.`,
      String.raw`Those are the intervals where $f' > 0$, where $f$ is increasing.`,
      String.raw`This is where $f''(x) = 6x + 3 > 0$, where the graph is concave up. Direction comes from the sign of $f'$.`,
      String.raw`This is where $f''(x) < 0$, where the graph is concave down, not where $f$ decreases.`,
    ], answer: 0 },
  { id: "bq503-002", type: "mcq", skill: "u5", topic: "5.3", calc: false, difficulty: "moderate",
    question: String.raw`The derivative of $f$ is $f'(x) = (x + 3)(x - 1)(x - 3)^{2}$. On which intervals is $f$ increasing?`,
    choices: [String.raw`$(-\infty, -3)$ and $(1, \infty)$`, String.raw`$(-3, 1)$`, String.raw`$(-\infty, -3)$ and $(1, 3)$`, String.raw`$(3, \infty)$`],
    why: [
      String.raw`The squared factor is never negative, so the sign of $f'$ is the sign of $(x + 3)(x - 1)$, which is positive when $x < -3$ or $x > 1$. At $x = 3$, $f'$ is $0$ but does not change sign.`,
      String.raw`On $(-3, 1)$, $f' \le 0$, so $f$ is decreasing there.`,
      String.raw`This treats $x = 3$ as a sign change. The factor at $x = 3$ is squared, so $f'$ has the same sign on both sides.`,
      String.raw`This keeps only the interval to the right of every zero. $f'$ is also positive on $(-\infty, -3)$ and $(1, 3)$.`,
    ], answer: 0 },
  { id: "bq503-003", type: "mcq", skill: "u5", topic: "5.3", calc: false, difficulty: "moderate",
    question: String.raw`On what interval is $f(x) = x e^{-4x}$ increasing?`,
    choices: [String.raw`$\left(-\infty, \frac{1}{4}\right)$`, String.raw`$\left(\frac{1}{4}, \infty\right)$`, String.raw`$\left(-\infty, 4\right)$`, String.raw`$\left(-\infty, 1\right)$`],
    why: [
      String.raw`By the product rule, $f'(x) = e^{-4x} - 4xe^{-4x} = e^{-4x}(1 - 4x)$. Since $e^{-4x} > 0$, $f' > 0$ when $x < \frac{1}{4}$.`,
      String.raw`There $1 - 4x < 0$, so $f' < 0$ and $f$ is decreasing.`,
      String.raw`This solves $1 - \dfrac{x}{4} > 0$, dividing by $4$ instead of multiplying: the chain rule gives $-4e^{-4x}$.`,
      String.raw`This uses $f'(x) = e^{-4x}(1 - x)$, leaving out the factor $4$ from the chain rule.`,
    ], answer: 0 },
  { id: "bq503-004", type: "mcq", skill: "u5", topic: "5.3", calc: false, difficulty: "moderate",
    question: String.raw`On what interval is $f(x) = x^{2} - 8\ln x$ increasing?`,
    choices: [String.raw`$\left(2, \infty\right)$`, String.raw`$\left(-\infty, -2\right) \cup \left(2, \infty\right)$`, String.raw`$\left(0, 2\right)$`, String.raw`$\left(2 \sqrt{2}, \infty\right)$`],
    why: [
      String.raw`The domain is $x > 0$. $f'(x) = 2x - \dfrac{8}{x} = \dfrac{2x^{2} - 8}{x}$, which is positive when $x^{2} > 4$, so for $x > 2$.`,
      String.raw`This ignores the domain. $\ln x$ is defined only for $x > 0$.`,
      String.raw`On this interval $f' < 0$, so $f$ is decreasing.`,
      String.raw`This solves $x^{2} = 8$, dropping the factor $2$ in $2x^{2} - 8 = 0$.`,
    ], answer: 0 },
  { id: "bq503-005", type: "mcq", skill: "u5", topic: "5.3", calc: false, difficulty: "easy",
    question: String.raw`On what interval is $f(x) = x^{3} - 6 x^{2} - 15 x$ decreasing?`,
    choices: [String.raw`$\left(-1, 5\right)$`, String.raw`$\left(-\infty, -1\right) \cup \left(5, \infty\right)$`, String.raw`$\left(2, \infty\right)$`, String.raw`$\left(-\infty, 2\right)$`],
    why: [
      String.raw`$f'(x) = 3 x^{2} - 12 x - 15 = 3(x + 1)(x - 5)$, which is negative between its zeros, on $(-1, 5)$.`,
      String.raw`Those are the intervals where $f' > 0$, where $f$ is increasing.`,
      String.raw`This is where $f''(x) = 6x - 12 > 0$, where the graph is concave up. Direction comes from the sign of $f'$.`,
      String.raw`This is where $f''(x) < 0$, where the graph is concave down, not where $f$ decreases.`,
    ], answer: 0 },
  { id: "bq503-006", type: "mcq", skill: "u5", topic: "5.3", calc: false, difficulty: "moderate",
    question: String.raw`The derivative of $f$ is $f'(x) = (x - 1)(x - 4)(x - 5)^{2}$. On which intervals is $f$ increasing?`,
    choices: [String.raw`$(-\infty, 1)$ and $(4, \infty)$`, String.raw`$(1, 4)$`, String.raw`$(-\infty, 1)$ and $(4, 5)$`, String.raw`$(5, \infty)$`],
    why: [
      String.raw`The squared factor is never negative, so the sign of $f'$ is the sign of $(x - 1)(x - 4)$, which is positive when $x < 1$ or $x > 4$. At $x = 5$, $f'$ is $0$ but does not change sign.`,
      String.raw`On $(1, 4)$, $f' \le 0$, so $f$ is decreasing there.`,
      String.raw`This treats $x = 5$ as a sign change. The factor at $x = 5$ is squared, so $f'$ has the same sign on both sides.`,
      String.raw`This keeps only the interval to the right of every zero. $f'$ is also positive on $(-\infty, 1)$ and $(4, 5)$.`,
    ], answer: 0 },
  { id: "bq503-f1a", type: "frq", skill: "u5", topic: "5.3", calc: false, set: "bq503-s1", part: "(a)",
    prompt: String.raw`Find $f'(x)$ and write it as a single fraction in factored form.`,
    rows: [
      { name: "Derivative", earns: String.raw`$f'(x) = \dfrac{2x(x - 2) - x^2}{(x - 2)^2} = \dfrac{x(x - 4)}{(x - 2)^2}$.` },
    ],
    solution: String.raw`By the quotient rule, $f'(x) = \dfrac{2x(x - 2) - x^2(1)}{(x - 2)^2} = \dfrac{x^2 - 4x}{(x - 2)^2} = \dfrac{x(x - 4)}{(x - 2)^2}$.` },
  { id: "bq503-f1b", type: "frq", skill: "u5", topic: "5.3", calc: false, set: "bq503-s1", part: "(b)",
    prompt: String.raw`Find all intervals on which $f$ is increasing. Justify your answer.`,
    rows: [
      { name: "Sign of f'", earns: String.raw`Uses the sign of $f'$, noting that $(x - 2)^2 > 0$ for $x \ne 2$, so $f'(x) > 0$ exactly when $x(x - 4) > 0$.` },
      { name: "Intervals", earns: String.raw`$f$ is increasing on $(-\infty, 0)$ and on $(4, \infty)$.` },
    ],
    solution: String.raw`The denominator $(x - 2)^2$ is positive for $x \ne 2$, so $f'(x)$ has the sign of $x(x - 4)$, which is positive when $x < 0$ or $x > 4$. Since $f'(x) > 0$ on those intervals, $f$ is increasing on $(-\infty, 0)$ and on $(4, \infty)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq503", name: "Topic 5.3 Quiz: Increasing and Decreasing Intervals", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
