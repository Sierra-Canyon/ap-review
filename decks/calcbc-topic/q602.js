// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq602-001-s": { name: "Oil pumped into a tanker", label: "Table", intro: String.raw`Oil is pumped into a tanker at a rate of $P(t)$ barrels per hour, where $P$ is continuous and $t$ is measured in hours. Selected values of $P(t)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (hours)`, String.raw`$0$`, String.raw`$3$`, String.raw`$5$`, String.raw`$8$`, String.raw`$12$`], rows: [[String.raw`$P(t)$ (barrels per hour)`, String.raw`$7$`, String.raw`$22$`, String.raw`$5$`, String.raw`$29$`, String.raw`$12$`]] } }] }] },
  "bq602-002-s": { name: "Sand delivered to a site", label: "Table", intro: String.raw`Sand is delivered to a construction site at a rate of $S(t)$ tons per hour, where $S$ is continuous and $t$ is measured in hours. Selected values of $S(t)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (hours)`, String.raw`$0$`, String.raw`$3$`, String.raw`$7$`, String.raw`$9$`, String.raw`$10$`], rows: [[String.raw`$S(t)$ (tons per hour)`, String.raw`$16$`, String.raw`$5$`, String.raw`$5$`, String.raw`$17$`, String.raw`$4$`]] } }] }] },
  "bq602-003-s": { name: "Values of f", label: "Table", intro: String.raw`The function $f$ is continuous. Selected values of $f(x)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$0$`, String.raw`$2$`, String.raw`$4$`, String.raw`$6$`, String.raw`$8$`], rows: [[String.raw`$f(x)$`, String.raw`$13$`, String.raw`$9$`, String.raw`$4$`, String.raw`$3$`, String.raw`$6$`]] } }] }] },
  "bq602-004-s": { name: "Values of h", label: "Table", intro: String.raw`The function $h$ is continuous. Selected values of $h(x)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`$5$`, String.raw`$6$`, String.raw`$7$`, String.raw`$8$`], rows: [[String.raw`$h(x)$`, String.raw`$6$`, String.raw`$10$`, String.raw`$4$`, String.raw`$1$`, String.raw`$3$`, String.raw`$5$`, String.raw`$6$`, String.raw`$9$`, String.raw`$7$`]] } }] }] },
  "bq602-006-s": { name: "Electricity use", label: "Table", intro: String.raw`A building uses electricity at a rate of $E(t)$ kilowatts, where $E$ is continuous and $t$ is measured in hours. Selected values of $E(t)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (hours)`, String.raw`$0$`, String.raw`$3$`, String.raw`$8$`, String.raw`$10$`, String.raw`$12$`], rows: [[String.raw`$E(t)$ (kilowatts)`, String.raw`$6$`, String.raw`$14$`, String.raw`$28$`, String.raw`$21$`, String.raw`$8$`]] } }] }] },
  "bq602-s1": { name: "Water use at a campground", label: "Free response", intro: String.raw`The rate at which a campground uses water is modeled by a differentiable function $W$, where $W(t)$ is measured in gallons per hour and $t$ is the number of hours after $6$ A.M. The function $W$ is increasing. Selected values of $W(t)$ are shown in the table.`,
    sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (hours)`, "0", "3", "5", "8", "12"], rows: [[String.raw`$W(t)$ (gallons per hour)`, "4", "7", "9", "10", "14"]] } }] }] },
};

const items = [
  { id: "bq602-001", set: "bq602-001-s", type: "mcq", skill: "u6", topic: "6.2", calc: false, difficulty: "moderate",
    question: String.raw`Using a left Riemann sum with the four subintervals indicated by the table, what is the approximation of $\displaystyle\int_{0}^{12} P(t)\,dt$?`,
    choices: [String.raw`$196$`, String.raw`$211$`, String.raw`$189$`, String.raw`$63$`],
    why: [
      String.raw`The widths are $3, 2, 3, 4$. The left sum is $3(7) + 2(22) + 3(5) + 4(29) = 196$.`,
      String.raw`This is the right Riemann sum, which uses the right endpoint of each subinterval.`,
      String.raw`This treats the four subintervals as if each had width $3$. The table values are not equally spaced, so each height is multiplied by its own width.`,
      String.raw`This adds the heights without multiplying each by the width of its subinterval.`,
    ], answer: 0 },
  { id: "bq602-002", set: "bq602-002-s", type: "mcq", skill: "u6", topic: "6.2", calc: false, difficulty: "moderate",
    question: String.raw`Using a trapezoidal sum with the four subintervals indicated by the table, what is the approximation of $\displaystyle\int_{0}^{10} S(t)\,dt$?`,
    choices: [String.raw`$84$`, String.raw`$95$`, String.raw`$73$`, String.raw`$92.5$`],
    why: [
      String.raw`Each trapezoid has area $\dfrac{\text{width}}{2}(\text{left value} + \text{right value})$: $\dfrac{3(16 + 5)}{2} + \dfrac{4(5 + 5)}{2} + \dfrac{2(5 + 17)}{2} + \dfrac{1(17 + 4)}{2} = 84$.`,
      String.raw`This is the left Riemann sum. A trapezoidal sum averages the two endpoint values on each subinterval.`,
      String.raw`This is the right Riemann sum. A trapezoidal sum averages the two endpoint values on each subinterval.`,
      String.raw`This uses the equal-width trapezoidal rule with width $2.5$. The subintervals in the table have different widths.`,
    ], answer: 0 },
  { id: "bq602-003", set: "bq602-003-s", type: "mcq", skill: "u6", topic: "6.2", calc: false, difficulty: "easy",
    question: String.raw`Using a right Riemann sum with the four subintervals of equal length indicated by the table, what is the approximation of $\displaystyle\int_{0}^{8} f(x)\,dx$?`,
    choices: [String.raw`$44$`, String.raw`$58$`, String.raw`$22$`, String.raw`$70$`],
    why: [
      String.raw`Each subinterval has width $2$, so the right sum is $2(9 + 4 + 3 + 6) = 44$.`,
      String.raw`This is the left Riemann sum.`,
      String.raw`This adds the four heights but leaves out the width $2$ of each subinterval.`,
      String.raw`This uses all five table values. Four subintervals use only four heights.`,
    ], answer: 0 },
  { id: "bq602-004", set: "bq602-004-s", type: "mcq", skill: "u6", topic: "6.2", calc: false, difficulty: "difficult",
    question: String.raw`Using a midpoint Riemann sum with four subintervals of equal length, what is the approximation of $\displaystyle\int_{0}^{8} h(x)\,dx$?`,
    choices: [String.raw`$50$`, String.raw`$38$`, String.raw`$44$`, String.raw`$25$`],
    why: [
      String.raw`The subintervals are $[0, 2]$, $[2, 4]$, $[4, 6]$, and $[6, 8]$, with midpoints $1$, $3$, $5$, and $7$. The sum is $2\left(h(1) + h(3) + h(5) + h(7)\right) = 2(10 + 1 + 5 + 9) = 50$.`,
      String.raw`This uses the left endpoints $0$, $2$, $4$, and $6$ of the four subintervals instead of their midpoints.`,
      String.raw`This is a left Riemann sum with eight subintervals of width $1$, which uses every table value but the last. The question asks for four subintervals and their midpoints.`,
      String.raw`This adds $h(1) + h(3) + h(5) + h(7)$ without multiplying by the width $2$.`,
    ], answer: 0 },
  { id: "bq602-005", type: "mcq", skill: "u6", topic: "6.2", calc: false, difficulty: "difficult",
    question: String.raw`The function $f$ is decreasing and its graph is concave down on $[a, b]$. Let $I = \displaystyle\int_{a}^{b} f(x)\,dx$, and let $L$, $R$, and $T$ be the left Riemann sum, the right Riemann sum, and the trapezoidal sum with the same subintervals. Which of the following is true?`,
    choices: [String.raw`$R < T < I < L$`, String.raw`$L < T < I < R$`, String.raw`$R < I < T < L$`, String.raw`$L < I < T < R$`],
    why: [
      String.raw`Since $f$ is decreasing, the left sum is an overestimate and the other is an underestimate. Since the graph is concave down, each trapezoid's top lies below the curve, so $T$ is an underestimate. Together: $R < T < I < L$.`,
      String.raw`This swaps $L$ and $R$, as if $f$ were increasing. For a decreasing function the left endpoint gives the greatest height on each subinterval.`,
      String.raw`The order of $L$ and $R$ is right, but it puts $T$ on the wrong side of $I$. On a graph that is concave down, the trapezoids' tops lie below the curve.`,
      String.raw`This has both comparisons backward: the order of the endpoint sums and the side of $I$ on which $T$ lies.`,
    ], answer: 0 },
  { id: "bq602-006", set: "bq602-006-s", type: "mcq", skill: "u6", topic: "6.2", calc: false, difficulty: "moderate",
    question: String.raw`Using a right Riemann sum with the four subintervals indicated by the table, what is the approximation of $\displaystyle\int_{0}^{12} E(t)\,dt$?`,
    choices: [String.raw`$240$`, String.raw`$186$`, String.raw`$213$`, String.raw`$71$`],
    why: [
      String.raw`The widths are $3, 5, 2, 2$. The right sum is $3(14) + 5(28) + 2(21) + 2(8) = 240$.`,
      String.raw`This is the left Riemann sum, which uses the left endpoint of each subinterval.`,
      String.raw`This treats the four subintervals as if each had width $3$. The table values are not equally spaced, so each height is multiplied by its own width.`,
      String.raw`This adds the heights without multiplying each by the width of its subinterval.`,
    ], answer: 0 },
  { id: "bq602-f1a", type: "frq", skill: "u6", topic: "6.2", calc: false, set: "bq602-s1", part: "(a)", prompt: String.raw`Use a trapezoidal sum with the four subintervals indicated by the table to approximate $\displaystyle\int_{0}^{12} W(t)\,dt$. Show the computations that lead to your answer.`,
    rows: [{ name: "Trapezoidal setup", earns: String.raw`$\dfrac{4 + 7}{2}(3) + \dfrac{7 + 9}{2}(2) + \dfrac{9 + 10}{2}(3) + \dfrac{10 + 14}{2}(4)$` }, { name: "Answer", earns: String.raw`$109$` }],
    solution: String.raw`$\displaystyle\int_{0}^{12} W(t)\,dt \approx \dfrac{4 + 7}{2}(3) + \dfrac{7 + 9}{2}(2) + \dfrac{9 + 10}{2}(3) + \dfrac{10 + 14}{2}(4) = 16.5 + 16 + 28.5 + 48 = 109$.` },
  { id: "bq602-f1b", type: "frq", skill: "u6", topic: "6.2", calc: false, set: "bq602-s1", part: "(b)", prompt: String.raw`A left Riemann sum with the four subintervals indicated by the table is used to approximate $\displaystyle\int_{0}^{12} W(t)\,dt$. Is this approximation less than, equal to, or greater than the value of the integral? Give a reason for your answer.`,
    rows: [{ name: "Conclusion with reason", earns: String.raw`Less than the integral, because $W$ is increasing, so on each subinterval the left endpoint value is less than the values of $W$ on the rest of the subinterval.` }],
    solution: String.raw`The left Riemann sum is $4(3) + 7(2) + 9(3) + 10(4) = 93$. Because $W$ is increasing, the left endpoint gives the smallest value of $W$ on each subinterval, so the left Riemann sum is less than $\displaystyle\int_{0}^{12} W(t)\,dt$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq602", name: "Topic 6.2 Quiz: Approximating Areas with Riemann Sums", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
