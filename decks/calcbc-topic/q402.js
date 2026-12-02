// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq402-s1": { name: "A particle on a line", label: "Free response", intro: String.raw`A particle moves along the $x$-axis so that its position at time $t$ seconds is $x(t) = 2t^{3} - 15t^{2} + 24t$ for $0 \le t \le 5$, where $x$ is measured in meters.`, sources: [] },
};

const items = [
  { id: "bq402-001", type: "mcq", skill: "u4", topic: "4.2", calc: false, difficulty: "moderate",
    question: String.raw`A particle moves along the $x$-axis with position $x(t) = 5t^{2}e^{-t}$ for $t \ge 0$. What is the acceleration of the particle at the time it changes direction?`,
    choices: [String.raw`$- \frac{10}{e^{2}}$`, String.raw`$10$`, String.raw`$\frac{20}{e^{2}}$`, String.raw`$\frac{10}{e^{2}}$`],
    why: [
      String.raw`$v(t) = 5(2t - t^{2})e^{-t}$ changes sign only at $t = 2$. $a(t) = 5(t^{2} - 4t + 2)e^{-t}$, so $a(2) = - \frac{10}{e^{2}}$.`,
      String.raw`This is $a(0)$. The velocity is $0$ at $t = 0$, but that is the start, not a change of direction.`,
      String.raw`This is $x(2)$, the position at the turn, not the acceleration.`,
      String.raw`This differentiates $v(t) = 5(2t - t^{2})e^{-t}$ as the product of the derivatives of its factors, $5(2 - 2t)\left(-e^{-t}\right)$. The product rule adds two terms.`,
    ], answer: 0 },
  { id: "bq402-002", type: "mcq", skill: "u4", topic: "4.2", calc: false, difficulty: "easy",
    question: String.raw`A particle moves along a line with position $s(t) = t^{3} - 12 t^{2} + 21 t$ for $t \ge 0$. At what times is the particle at rest?`,
    choices: [String.raw`$t = 1$ and $t = 7$`, String.raw`$t = 0$ only`, String.raw`$t = 4$ only`, String.raw`$t = 0$, $t = 1$, and $t = 7$`],
    why: [
      String.raw`At rest means $v(t) = 0$. $v(t) = 3 t^{2} - 24 t + 21 = 3(t - 1)(t - 7)$, which is $0$ at $t = 1$ and $t = 7$.`,
      String.raw`$s(0) = 0$, but at rest means the velocity is $0$, and $v(0) = 21$.`,
      String.raw`This is where the acceleration $a(t) = 6t - 24$ is $0$.`,
      String.raw`$s(t) = 0$ at $t = 0$, but $v(0) = 21 \ne 0$, so the particle is moving then.`,
    ], answer: 0 },
  { id: "bq402-003", type: "mcq", skill: "u4", topic: "4.2", calc: false, difficulty: "moderate",
    question: String.raw`A particle moves along the $x$-axis with position $x(t) = 2t^{2}e^{-t}$ for $t \ge 0$. What is the acceleration of the particle at the time it changes direction?`,
    choices: [String.raw`$- \frac{4}{e^{2}}$`, String.raw`$4$`, String.raw`$\frac{8}{e^{2}}$`, String.raw`$\frac{4}{e^{2}}$`],
    why: [
      String.raw`$v(t) = 2(2t - t^{2})e^{-t}$ changes sign only at $t = 2$. $a(t) = 2(t^{2} - 4t + 2)e^{-t}$, so $a(2) = - \frac{4}{e^{2}}$.`,
      String.raw`This is $a(0)$. The velocity is $0$ at $t = 0$, but that is the start, not a change of direction.`,
      String.raw`This is $x(2)$, the position at the turn, not the acceleration.`,
      String.raw`This differentiates $v(t) = 2(2t - t^{2})e^{-t}$ as the product of the derivatives of its factors, $2(2 - 2t)\left(-e^{-t}\right)$. The product rule adds two terms.`,
    ], answer: 0 },
  { id: "bq402-004", type: "mcq", skill: "u4", topic: "4.2", calc: false, difficulty: "difficult",
    question: String.raw`A particle moves along the $x$-axis with position $x(t) = (t - 3)e^{t}$ for $t \ge 0$. Which of the following statements are true?

I. The particle moves to the left for $0 < t < 3$.
II. The particle is speeding up for $1 < t < 2$.
III. The particle is speeding up for $t > 2$.`,
    choices: [String.raw`III only`, String.raw`I and III only`, String.raw`II and III only`, String.raw`I, II, and III`],
    why: [
      String.raw`$v(t) = (t - 2)e^{t}$ and $a(t) = (t - 1)e^{t}$. I is false: $v > 0$ for $2 < t < 3$. II is false: there $v < 0$ and $a > 0$, so the particle slows down. III is true: $v > 0$ and $a > 0$.`,
      String.raw`This judges direction by the sign of $x(t)$. $x(t) < 0$ for $t < 3$ means the particle is left of the origin; it moves left only where $v(t) < 0$, which is $t < 2$.`,
      String.raw`This judges speeding up by the sign of $a(t)$ alone. On $1 < t < 2$, $a > 0$ but $v < 0$, so the speed decreases.`,
      String.raw`This makes both mistakes: direction from the sign of $x$, and speeding up from the sign of $a$ alone.`,
    ], answer: 0 },
  { id: "bq402-005", type: "mcq", skill: "u4", topic: "4.2", calc: false, difficulty: "easy",
    question: String.raw`A particle moves along a line with position $s(t) = t^{3} - 12 t^{2} + 36 t$ for $t \ge 0$. At what times is the particle at rest?`,
    choices: [String.raw`$t = 2$ and $t = 6$`, String.raw`$t = 0$ only`, String.raw`$t = 4$ only`, String.raw`$t = 0$, $t = 2$, and $t = 6$`],
    why: [
      String.raw`At rest means $v(t) = 0$. $v(t) = 3 t^{2} - 24 t + 36 = 3(t - 2)(t - 6)$, which is $0$ at $t = 2$ and $t = 6$.`,
      String.raw`$s(0) = 0$, but at rest means the velocity is $0$, and $v(0) = 36$.`,
      String.raw`This is where the acceleration $a(t) = 6t - 24$ is $0$.`,
      String.raw`$s(t) = 0$ at $t = 0$, but $v(0) = 36 \ne 0$, so the particle is moving then.`,
    ], answer: 0 },
  { id: "bq402-m1", type: "mcq", skill: "u4", topic: "4.2", calc: false, difficulty: "moderate", question: String.raw`A particle moves along the $x$-axis with velocity $v(t) = t^{2} - 6t + 8$ for $t > 0$. For which values of $t$ is the speed of the particle increasing?`,
    choices: [String.raw`$2 < t < 3$ and $t > 4$`, String.raw`$t > 3$`, String.raw`$0 < t < 2$ and $t > 4$`, String.raw`$2 < t < 4$`],
    why: [String.raw`Speed is increasing when $v$ and $a$ have the same sign. $v(t) = (t - 2)(t - 4)$ and $a(t) = 2t - 6$. Both are negative on $2 < t < 3$, and both are positive for $t > 4$.`, String.raw`This is where $a(t) > 0$. The acceleration alone does not determine the speed. On $3 < t < 4$, $v < 0$ and $a > 0$, so the speed decreases there.`, String.raw`This is where $v(t) > 0$. Speed increases when the signs of $v$ and $a$ match, and on $0 < t < 2$ the acceleration is negative.`, String.raw`This is where $v(t) < 0$. The particle moves left there, but the speed increases only where $a$ is also negative, which is $t < 3$.`],
    answer: 0 },
  { id: "bq402-f1a", type: "frq", skill: "u4", topic: "4.2", calc: false, set: "bq402-s1", part: "(a)", prompt: String.raw`Find the velocity $v(t)$ of the particle. At what times in the interval $0 < t < 5$ does the particle change direction? Justify your answer.`,
    rows: [{ name: "Velocity", earns: String.raw`$v(t) = 6t^{2} - 30t + 24$` }, { name: "Times and justification", earns: String.raw`$t = 1$ and $t = 4$, because $v(t) = 6(t - 1)(t - 4)$ changes sign at each (positive, negative, positive)` }],
    solution: String.raw`$v(t) = x'(t) = 6t^{2} - 30t + 24 = 6(t - 1)(t - 4)$. Then $v(t) = 0$ at $t = 1$ and $t = 4$. Since $v > 0$ for $0 < t < 1$, $v < 0$ for $1 < t < 4$, and $v > 0$ for $4 < t < 5$, the velocity changes sign at both times. The particle changes direction at $t = 1$ and $t = 4$.` },
  { id: "bq402-f1b", type: "frq", skill: "u4", topic: "4.2", calc: false, set: "bq402-s1", part: "(b)", prompt: String.raw`Is the speed of the particle increasing or decreasing at $t = 3$? Give a reason for your answer.`,
    rows: [{ name: "Velocity and acceleration at t = 3", earns: String.raw`$v(3) = -12$ and $a(3) = 6$, with $a(t) = 12t - 30$` }, { name: "Conclusion with reason", earns: String.raw`Speed is decreasing, because $v(3)$ and $a(3)$ have opposite signs` }],
    solution: String.raw`$a(t) = v'(t) = 12t - 30$. At $t = 3$, $v(3) = 54 - 90 + 24 = -12$ and $a(3) = 36 - 30 = 6$. The velocity is negative and the acceleration is positive, so they have opposite signs and the speed is decreasing at $t = 3$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq402", name: "Topic 4.2 Quiz: Straight-Line Motion", group: "Unit 4: Contextual Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
