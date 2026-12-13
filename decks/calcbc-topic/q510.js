// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq510-005-s": { name: "Profit and staff", label: "Table", intro: String.raw`A shop's daily profit $P(n)$, in dollars, depends on the number $n$ of workers on a shift, treated as a continuous variable. $P$ is twice differentiable and $P''(n) < 0$ for all $n$. Selected values of $P'(n)$ are given in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$n$`, String.raw`$2$`, String.raw`$4$`, String.raw`$6$`, String.raw`$8$`, String.raw`$10$`], rows: [[String.raw`$P'(n)$`, String.raw`$14$`, String.raw`$8$`, String.raw`$5$`, String.raw`$-1$`, String.raw`$-6$`]] } }] }] },
  "bq510-006-s": { name: "A rectangle in a triangle", label: "Diagram", intro: String.raw`A rectangle has its base on the $x$-axis and its two upper corners on the sides of the triangle with vertices $(-4, 0)$, $(4, 0)$, and $(0, 6)$, as shown below. The upper right corner is $(x, y)$.`, sources: [{ title: "", blocks: [{ svg: graph({ x: [-5, 5], y: [0, 7], xname: "x", yname: "y", segments: [[-4, 0, 0, 6], [0, 6, 4, 0], [-1.3333333333333333, 0, -1.3333333333333333, 4.0], [-1.3333333333333333, 4.0, 1.3333333333333333, 4.0], [1.3333333333333333, 4.0, 1.3333333333333333, 0]], dots: [[1.3333333333333333, 4.0, "closed"]], labels: [[1.5333333333333332, 4.3, "(x, y)"]], alt: "An isosceles triangle with base from (-4, 0) to (4, 0) on the x-axis and top vertex at (0, 6). A rectangle stands on the base, centered on the y-axis, with its two upper corners on the slanted sides; the upper right corner is labeled (x, y)." }) }] }] },
  "bq510-s1": { name: "A pollutant in a pond", label: "Free response", intro: String.raw`After a spill, the concentration of a pollutant in a pond, in milligrams per liter, is modeled by $P(t) = \dfrac{30t}{t^2 + 16}$ for $0 \le t \le 10$, where $t$ is the number of days since the spill.`,
    sources: [{ title: "", blocks: [{ p: String.raw`A graphing calculator is allowed. Give decimal answers to three decimal places.` }] }] },
};

const items = [
  { id: "bq510-001", type: "mcq", skill: "u5", topic: "5.10", calc: false, difficulty: "easy",
    question: String.raw`Two numbers differ by $20$. What is the least possible value of their product?`,
    choices: [String.raw`$-100$`, String.raw`$100$`, String.raw`$-10$`, String.raw`$0$`],
    why: [
      String.raw`With numbers $x$ and $x + 20$, $P(x) = x^{2} + 20x$ and $P'(x) = 2x + 20 = 0$ at $x = -10$. $P'' = 2 > 0$, so the least product is $(-10)(10) = -100$.`,
      String.raw`The sign is dropped. The numbers $-10$ and $10$ have a negative product.`,
      String.raw`$-10$ is the smaller number, not the product.`,
      String.raw`$0$ is the product when one number is $0$. A negative product, such as $(-10)(10)$, is smaller.`,
    ], answer: 0 },
  { id: "bq510-002", type: "mcq", skill: "u5", topic: "5.10", calc: false, difficulty: "easy",
    question: String.raw`Two numbers differ by $12$. What is the least possible value of their product?`,
    choices: [String.raw`$-36$`, String.raw`$36$`, String.raw`$-6$`, String.raw`$0$`],
    why: [
      String.raw`With numbers $x$ and $x + 12$, $P(x) = x^{2} + 12x$ and $P'(x) = 2x + 12 = 0$ at $x = -6$. $P'' = 2 > 0$, so the least product is $(-6)(6) = -36$.`,
      String.raw`The sign is dropped. The numbers $-6$ and $6$ have a negative product.`,
      String.raw`$-6$ is the smaller number, not the product.`,
      String.raw`$0$ is the product when one number is $0$. A negative product, such as $(-6)(6)$, is smaller.`,
    ], answer: 0 },
  { id: "bq510-003", type: "mcq", skill: "u5", topic: "5.10", calc: false, difficulty: "easy",
    question: String.raw`Two numbers differ by $16$. What is the least possible value of their product?`,
    choices: [String.raw`$-64$`, String.raw`$64$`, String.raw`$-8$`, String.raw`$0$`],
    why: [
      String.raw`With numbers $x$ and $x + 16$, $P(x) = x^{2} + 16x$ and $P'(x) = 2x + 16 = 0$ at $x = -8$. $P'' = 2 > 0$, so the least product is $(-8)(8) = -64$.`,
      String.raw`The sign is dropped. The numbers $-8$ and $8$ have a negative product.`,
      String.raw`$-8$ is the smaller number, not the product.`,
      String.raw`$0$ is the product when one number is $0$. A negative product, such as $(-8)(8)$, is smaller.`,
    ], answer: 0 },
  { id: "bq510-004", type: "mcq", skill: "u5", topic: "5.10", calc: false, difficulty: "easy",
    question: String.raw`Two numbers differ by $10$. What is the least possible value of their product?`,
    choices: [String.raw`$-25$`, String.raw`$25$`, String.raw`$-5$`, String.raw`$0$`],
    why: [
      String.raw`With numbers $x$ and $x + 10$, $P(x) = x^{2} + 10x$ and $P'(x) = 2x + 10 = 0$ at $x = -5$. $P'' = 2 > 0$, so the least product is $(-5)(5) = -25$.`,
      String.raw`The sign is dropped. The numbers $-5$ and $5$ have a negative product.`,
      String.raw`$-5$ is the smaller number, not the product.`,
      String.raw`$0$ is the product when one number is $0$. A negative product, such as $(-5)(5)$, is smaller.`,
    ], answer: 0 },
  { id: "bq510-005", set: "bq510-005-s", type: "mcq", skill: "u5", topic: "5.10", calc: false, difficulty: "moderate",
    question: String.raw`Based on the table, the number of workers that maximizes the profit is in which interval?`,
    choices: [String.raw`$(6, 8)$`, String.raw`$(2, 4)$`, String.raw`$(4, 6)$`, String.raw`$(8, 10)$`],
    why: [
      String.raw`$P'$ is continuous and decreasing, and it changes from $5$ to $-1$ on $(6, 8)$. So $P'$ is $0$ once in that interval, where $P$ changes from increasing to decreasing: the maximum.`,
      String.raw`$P'$ is positive at both ends of $(2, 4)$ and $P'$ is decreasing, so $P' > 0$ there and $P$ is still increasing.`,
      String.raw`$P'$ is positive at both ends of $(4, 6)$ and $P'$ is decreasing, so $P' > 0$ there and $P$ is still increasing.`,
      String.raw`$P'$ is negative at both ends of $(8, 10)$, so $P$ is already decreasing there.`,
    ], answer: 0 },
  { id: "bq510-006", set: "bq510-006-s", type: "mcq", skill: "u5", topic: "5.10", calc: false, difficulty: "moderate",
    question: String.raw`What is the greatest possible area of the rectangle?`,
    choices: [String.raw`$12$`, String.raw`$24$`, String.raw`$2$`, String.raw`$\frac{576}{49}$`],
    why: [
      String.raw`The right side of the triangle is $y = 6 - \frac{3}{2}x$, and the rectangle is $2x$ wide, so $A(x) = 2x\left(6 - \frac{3}{2}x\right)$ for $0 < x < 4$. $A'(x) = 12 - 6x = 0$ at $x = 2$, where $A'$ changes from positive to negative. Then $y = 3$ and the area is $2\left(2\right)\left(3\right) = 12$.`,
      String.raw`$24$ is the area of the whole triangle. The rectangle cannot fill it; at best it fills half.`,
      String.raw`$2$ is the value of $x$ that gives the greatest area, not the area.`,
      String.raw`This assumes the best rectangle is a square, $2x = y$. That square fits, but its area, $\frac{576}{49}$, is smaller.`,
    ], answer: 0 },
  { id: "bq510-f1a", type: "frq", skill: "u5", topic: "5.10", calc: true, set: "bq510-s1", part: "(a)",
    prompt: String.raw`At what time $t$ is the concentration greatest? Justify your answer.`,
    rows: [{ name: "Critical point", earns: String.raw`$P'(t) = \dfrac{30(16 - t^2)}{(t^2+16)^2} = 0$ gives $t = 4$.` }, { name: "Justification", earns: String.raw`Compares $P(0) = 0$, $P(4) = 3.750$, and $P(10) = 2.586$ (or shows that $P'$ changes from positive to negative at $t = 4$), and concludes the greatest concentration occurs at $t = 4$ days.` }],
    solution: String.raw`By the quotient rule, $P'(t) = \dfrac{30(t^2 + 16) - 30t(2t)}{(t^2+16)^2} = \dfrac{30(16 - t^2)}{(t^2+16)^2}$. On $[0, 10]$, $P'(t) = 0$ only at $t = 4$. The candidates are $P(0) = 0$, $P(4) = 3.750$, and $P(10) = 2.586$. The greatest value is $P(4)$, so the concentration is greatest at $t = 4$ days.` },
  { id: "bq510-f1b", type: "frq", skill: "u5", topic: "5.10", calc: true, set: "bq510-s1", part: "(b)",
    prompt: String.raw`What is the greatest concentration of the pollutant, in milligrams per liter, for $0 \le t \le 10$?`,
    rows: [{ name: "Answer", earns: String.raw`$P(4) = \dfrac{120}{32} = 3.750$ milligrams per liter.` }],
    solution: String.raw`The greatest concentration is $P(4) = \dfrac{120}{32} = 3.750$ milligrams per liter.` },
  { id: "bq510-f1c", type: "frq", skill: "u5", topic: "5.10", calc: true, set: "bq510-s1", part: "(c)",
    prompt: String.raw`What is the least concentration of the pollutant, in milligrams per liter, for $0 \le t \le 10$? Justify your answer.`,
    rows: [{ name: "Answer with justification", earns: String.raw`The least concentration is $0$ milligrams per liter, at $t = 0$, because $P(0) = 0$ is less than the other candidate values $P(4) = 3.750$ and $P(10) = 2.586$.` }],
    solution: String.raw`The only critical point is $t = 4$, so the candidates for the least value are the endpoints and $t = 4$. Since $P(0) = 0$, $P(4) = 3.750$, and $P(10) = 2.586$, the least concentration is $0$ milligrams per liter, at $t = 0$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq510", name: "Topic 5.10 Quiz: Introduction to Optimization", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
