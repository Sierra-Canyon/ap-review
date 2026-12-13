// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq501-002-s": { name: "Fuel in a tank", label: "Table", intro: String.raw`The amount of fuel in a generator's tank, $F(t)$ liters, is a differentiable function of time $t$ hours. Selected values are given in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (hours)`, String.raw`$0$`, String.raw`$3$`, String.raw`$4$`, String.raw`$8$`, String.raw`$10$`], rows: [[String.raw`$F(t)$`, String.raw`$20$`, String.raw`$16$`, String.raw`$28$`, String.raw`$29$`, String.raw`$21$`]] } }] }] },
  "bq501-s1": { name: "The Mean Value Theorem for a cube root curve", label: "Free response", intro: String.raw`Let $f(x) = x^{2/3}$.`, sources: [{ title: "", blocks: [{ p: String.raw`Let $f(x) = x^{2/3}$.` }] }] },
};

const items = [
  { id: "bq501-001", type: "mcq", skill: "u5", topic: "5.1", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = - 2 x^{2} - 4 x + 1$. What value of $c$ satisfies the conclusion of the Mean Value Theorem for $f$ on $\left[-1, 5\right]$?`,
    choices: [String.raw`$2$`, String.raw`$-12$`, String.raw`$5$`, String.raw`$4$`],
    why: [
      String.raw`The average rate of change is $\dfrac{f(5) - f(-1)}{5 + 1} = -12$. Since $f'(x) = - 4 x - 4$, solving $f'(c) = -12$ gives $c = 2$, which is in $(-1, 5)$.`,
      String.raw`This is the average rate of change, the slope that $f'(c)$ must equal, not the value of $c$.`,
      String.raw`$5$ is the right endpoint. The value of $c$ must be strictly between $-1$ and $5$, and here $f'(5) \ne -12$.`,
      String.raw`This uses $- 2 x - 4$ as $f'(x)$, differentiating $- 2 x^{2}$ as $- 2 x$ instead of $- 4 x$.`,
    ], answer: 0 },
  { id: "bq501-002", set: "bq501-002-s", type: "mcq", skill: "u5", topic: "5.1", calc: false, difficulty: "moderate",
    question: String.raw`For which interval does the Mean Value Theorem guarantee a time $t$ at which $F'(t) = -4$ liters per hour?`,
    choices: [String.raw`$(8, 10)$`, String.raw`$(0, 3)$`, String.raw`$(3, 4)$`, String.raw`$(4, 8)$`],
    why: [
      String.raw`$F$ is differentiable, so it is continuous on each closed interval. On $(8, 10)$ the average rate of change is $\dfrac{21 - 29}{10 - 8} = -4$, so by the Mean Value Theorem $F'(t) = -4$ for some $t$ in $(8, 10)$.`,
      String.raw`On $(0, 3)$ the average rate of change is $\dfrac{16 - 20}{3 - 0} = - \frac{4}{3}$, not $-4$. $F$ changes by $-4$ there, but over $3$ hours.`,
      String.raw`On $(3, 4)$ the average rate of change is $\dfrac{28 - 16}{4 - 3} = 12$, not $-4$, so the theorem guarantees $F'(t) = 12$ there instead.`,
      String.raw`On $(4, 8)$ the average rate of change is $\dfrac{29 - 28}{8 - 4} = \frac{1}{4}$, not $-4$, so the theorem guarantees $F'(t) = \frac{1}{4}$ there instead.`,
    ], answer: 0 },
  { id: "bq501-003", type: "mcq", skill: "u5", topic: "5.1", calc: false, difficulty: "difficult",
    question: String.raw`The function $f$ is differentiable for all $x$, with $f(2) = 6$ and $-1 \le f'(x) \le 3$ for all $x$. What is the greatest possible value of $f(7)$?`,
    choices: [String.raw`$21$`, String.raw`$1$`, String.raw`$15$`, String.raw`$27$`],
    why: [
      String.raw`By the Mean Value Theorem, $\dfrac{f(7) - f(2)}{5} = f'(c) \le 3$ for some $c$, so $f(7) \le 6 + 3(5) = 21$. The function $f(x) = 6 + 3(x - 2)$ reaches it.`,
      String.raw`This uses the lower bound $-1$. The greatest value of $f(7)$ comes from the greatest slope, $3$.`,
      String.raw`$3 \cdot 5 = 15$ is the greatest possible change in $f$. It must be added to $f(2) = 6$.`,
      String.raw`This multiplies by $7$ instead of the length of the interval, $7 - 2 = 5$.`,
    ], answer: 0 },
  { id: "bq501-004", type: "mcq", skill: "u5", topic: "5.1", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = x^{3}$. What value of $c$ satisfies the conclusion of the Mean Value Theorem for $f$ on $\left[0, 6\right]$?`,
    choices: [String.raw`$2 \sqrt{3}$`, String.raw`$6$`, String.raw`$3$`, String.raw`$- 2 \sqrt{3}$`],
    why: [
      String.raw`The average rate of change is $\dfrac{216 - 0}{6} = 36$. Then $3c^{2} = 36$, so $c = 2 \sqrt{3}$, the root inside $(0, 6)$.`,
      String.raw`This solves $c^{2} = 36$, forgetting the factor $3$ in $f'(c) = 3c^{2}$.`,
      String.raw`The midpoint works for a quadratic, not for a cubic. Solve $f'(c)$ equal to the average rate of change.`,
      String.raw`This root solves $3c^{2} = 36$ but is not in the open interval $(0, 6)$.`,
    ], answer: 0 },
  { id: "bq501-005", type: "mcq", skill: "u5", topic: "5.1", calc: false, difficulty: "easy",
    question: String.raw`A car travels $120$ miles in $8$ hours, and its position is a differentiable function of time. Which statement must be true?`,
    choices: [String.raw`At some moment the car's speed is exactly $15$ miles per hour.`, String.raw`The car's speed is $15$ miles per hour at every moment.`, String.raw`At some moment the car's speed is exactly $30$ miles per hour.`, String.raw`The car's speed is never above $15$ miles per hour.`],
    why: [
      String.raw`The average velocity is $\dfrac{120}{8} = 15$ miles per hour, and the Mean Value Theorem says the instantaneous velocity equals it at some time.`,
      String.raw`The theorem guarantees one moment, not a constant speed.`,
      String.raw`Nothing forces the speed to reach twice the average.`,
      String.raw`The car may go faster than the average at some times and slower at others.`,
    ], answer: 0 },
  { id: "bq501-006", type: "mcq", skill: "u5", topic: "5.1", calc: false, difficulty: "moderate",
    question: String.raw`For which function are the hypotheses of the Mean Value Theorem satisfied on $\left[-1, 1\right]$?`,
    choices: [String.raw`$f(x) = x^{3} - 2x$`, String.raw`$f(x) = |x|$`, String.raw`$f(x) = \dfrac{1}{x}$`, String.raw`$f(x) = x^{2/3}$`],
    why: [
      String.raw`A polynomial is continuous and differentiable everywhere, so the hypotheses hold.`,
      String.raw`$|x|$ is continuous, but it has a corner at $x = 0$, so it is not differentiable there.`,
      String.raw`$\dfrac{1}{x}$ is not defined at $x = 0$, which is in the interval, so it is not continuous there.`,
      String.raw`$x^{2/3}$ is continuous, but it has a cusp at $x = 0$, where $f'(x) = \dfrac{2}{3x^{1/3}}$ does not exist.`,
    ], answer: 0 },
  { id: "bq501-f1a", type: "frq", skill: "u5", topic: "5.1", calc: false, set: "bq501-s1", part: "(a)",
    prompt: String.raw`Show that $f$ satisfies the hypotheses of the Mean Value Theorem on the interval $[0, 8]$. Then find the value of $c$ in $(0, 8)$ guaranteed by the theorem.`,
    rows: [
      { name: "Hypotheses", earns: String.raw`States that $f$ is continuous on $[0, 8]$ and differentiable on $(0, 8)$, because $f'(x) = \dfrac{2}{3}x^{-1/3}$ exists for every $x > 0$.` },
      { name: "Value of c", earns: String.raw`$\dfrac{f(8) - f(0)}{8 - 0} = \dfrac{1}{2}$ and $\dfrac{2}{3}c^{-1/3} = \dfrac{1}{2}$, so $c = \dfrac{64}{27}$.` },
    ],
    solution: String.raw`$f$ is a power function, so it is continuous on $[0, 8]$. $f'(x) = \dfrac{2}{3}x^{-1/3}$ exists for every $x$ in $(0, 8)$, so $f$ is differentiable on $(0, 8)$. The hypotheses hold. The average rate of change is $\dfrac{f(8) - f(0)}{8 - 0} = \dfrac{4 - 0}{8} = \dfrac{1}{2}$. Setting $\dfrac{2}{3}c^{-1/3} = \dfrac{1}{2}$ gives $c^{1/3} = \dfrac{4}{3}$, so $c = \dfrac{64}{27}$.` },
  { id: "bq501-f1b", type: "frq", skill: "u5", topic: "5.1", calc: false, set: "bq501-s1", part: "(b)",
    prompt: String.raw`Note that $f(-8) = f(8)$, but there is no value of $x$ in $(-8, 8)$ for which $f'(x) = 0$. Explain why this does not contradict the Mean Value Theorem on $[-8, 8]$.`,
    rows: [
      { name: "Explanation", earns: String.raw`$f$ is not differentiable at $x = 0$, which is in $(-8, 8)$, because $f'(x) = \dfrac{2}{3}x^{-1/3}$ does not exist there. A hypothesis of the theorem fails, so the theorem does not apply on $[-8, 8]$.` },
    ],
    solution: String.raw`The average rate of change on $[-8, 8]$ is $\dfrac{f(8) - f(-8)}{16} = 0$, but $f'(x) = \dfrac{2}{3}x^{-1/3}$ is never $0$. The Mean Value Theorem requires $f$ to be differentiable on the open interval $(-8, 8)$. Here $f'(0)$ does not exist, so the hypothesis fails and the theorem makes no claim.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq501", name: "Topic 5.1 Quiz: The Mean Value Theorem", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
