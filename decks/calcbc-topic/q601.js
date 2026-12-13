// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq601-g1": { name: "Flow into a tank", label: "Graph", intro: String.raw`Water flows into and out of a tank. The graph shows $r(t)$, the net rate of flow in liters per minute, for $0 \le t \le 6$, where $t$ is measured in minutes. A positive value means the tank is filling. The graph consists of line segments. The tank holds $12$ liters at $t = 0$.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 6], y: [-4, 5], xname: "t", yname: "r(t)", segments: [[0, 0, 2, 4], [2, 4, 4, 0], [4, 0, 6, -3]], dots: [[0, 0, "closed"], [2, 4, "closed"], [4, 0, "closed"], [6, -3, "closed"]], alt: "Graph of r on [0, 6]. A line rises from (0, 0) to (2, 4), falls to (4, 0), and continues falling to (6, -3)." }) }] }] },
  "bq601-g2": { name: "Flow out of a basin", label: "Graph", intro: String.raw`Water flows into and out of a basin. The graph shows $q(t)$, the net rate of change of the amount of water in the basin in cubic meters per hour, for $0 \le t \le 8$. The graph consists of line segments.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 8], y: [-3, 7], xname: "t", yname: "q(t)", segments: [[0, 2, 2, 6], [2, 6, 6, -2], [6, -2, 8, -2]], dots: [[0, 2, "closed"], [2, 6, "closed"], [6, -2, "closed"], [8, -2, "closed"]], alt: "Graph of q on [0, 8]. A line rises from (0, 2) to (2, 6), falls through the t-axis at t = 5 to (6, -2), and then runs horizontally to (8, -2)." }) }] }] },
  "bq601-s1": { name: "A cooling pond", label: "Free response", intro: String.raw`A cooling pond holds $500$ thousand gallons of water at time $t = 0$, where $t$ is measured in hours. For $0 \le t \le 4$, water flows into the pond at the rate $I(t) = 18 - 2t$ thousand gallons per hour and flows out at the rate $O(t) = 2t + 7$ thousand gallons per hour.`, sources: [{ title: "", blocks: [{ p: String.raw`Water flows through the pond for the first four hours.` }] }] },
};

const items = [
  { id: "bq601-001", type: "mcq", skill: "u6", topic: "6.1", calc: false, difficulty: "easy",
    question: String.raw`Air is pumped into a balloon at a rate of $V(t)$ cubic centimeters per second, where $t$ is measured in seconds. What are the units of $\displaystyle\int_{0}^{10} V(t)\,dt$?`,
    choices: [String.raw`Cubic centimeters`, String.raw`Cubic centimeters per second`, String.raw`Cubic centimeters per second per second`, String.raw`Seconds per cubic centimeter`],
    why: [
      String.raw`The integral adds up (rate)(time): (cubic centimeters per second)(seconds) gives cubic centimeters, the amount that accumulates.`,
      String.raw`Those are the units of $V(t)$ itself. Integrating multiplies by the units of $t$.`,
      String.raw`That divides by time again, the units of a derivative of the rate. Integrating multiplies by time.`,
      String.raw`This turns the rate's units upside down. The integral multiplies cubic centimeters per second by seconds, which gives cubic centimeters.`,
    ], answer: 0 },
  { id: "bq601-002", type: "mcq", skill: "u6", topic: "6.1", calc: false, difficulty: "easy",
    question: String.raw`A bakery sells bread at a rate of $B(t)$ loaves per day, where $t$ is measured in days. What are the units of $\displaystyle\int_{0}^{7} B(t)\,dt$?`,
    choices: [String.raw`Loaves`, String.raw`Loaves per day`, String.raw`Loaves per day per day`, String.raw`Days per loaf`],
    why: [
      String.raw`The integral adds up (rate)(time): (loaves per day)(days) gives loaves, the amount that accumulates.`,
      String.raw`Those are the units of $B(t)$ itself. Integrating multiplies by the units of $t$.`,
      String.raw`That divides by time again, the units of a derivative of the rate. Integrating multiplies by time.`,
      String.raw`This turns the rate's units upside down. The integral multiplies loaves per day by days, which gives loaves.`,
    ], answer: 0 },
  { id: "bq601-m1", type: "mcq", skill: "u6", topic: "6.1", calc: false, difficulty: "easy",
    question: String.raw`Fish enter a hatchery channel at a rate of $F(t)$ fish per week, where $t$ is measured in weeks. Which of the following best describes $\displaystyle\int_{2}^{8} F(t)\,dt$?`,
    choices: [String.raw`The number of fish that enter the channel from week $2$ to week $8$`, String.raw`The average rate, in fish per week, at which fish enter the channel from week $2$ to week $8$`, String.raw`The change in the rate at which fish enter the channel from week $2$ to week $8$`, String.raw`The rate at which fish enter the channel at week $8$`],
    why: [String.raw`$F(t)$ is a rate in fish per week. Its integral over $[2, 8]$ accumulates the rate over time, which is the number of fish that enter during those weeks.`, String.raw`An average rate would be $\dfrac{1}{6}\displaystyle\int_{2}^{8} F(t)\,dt$. The integral alone is not divided by the length of the interval.`, String.raw`The change in the rate is $F(8) - F(2)$, which is not an integral of $F$.`, String.raw`That value is $F(8)$. An integral over an interval gives an amount, not the rate at one instant.`], answer: 0 },
  { id: "bq601-m2", type: "mcq", skill: "u6", topic: "6.1", calc: false, difficulty: "moderate", set: "bq601-g1",
    question: String.raw`How many liters of water are in the tank at $t = 6$?`,
    choices: [String.raw`$17$`, String.raw`$20$`, String.raw`$23$`, String.raw`$5$`],
    why: [String.raw`The amount at $t = 6$ is $12 + \displaystyle\int_{0}^{6} r(t)\,dt$. The area above the axis on $[0, 4]$ is $\frac{1}{2}(4)(4) = 8$, and the signed area on $[4, 6]$ is $-\frac{1}{2}(2)(3) = -3$, so the amount is $12 + 8 - 3 = 17$.`, String.raw`This is $12 + 8$. It leaves out the interval $[4, 6]$, where the tank is losing water.`, String.raw`This is $12 + 8 + 3$. The area below the axis was added instead of subtracted.`, String.raw`This is $8 - 3$. The $12$ liters in the tank at $t = 0$ were left out.`], answer: 0 },
  { id: "bq601-m3", type: "mcq", skill: "u6", topic: "6.1", calc: false, difficulty: "moderate",
    question: String.raw`A vat contains $50$ gallons of syrup at time $t = 0$, where $t$ is measured in hours. Syrup is pumped in at a rate of $A(t)$ gallons per hour and drawn off at a rate of $B(t)$ gallons per hour. Which of the following gives the number of gallons of syrup in the vat at $t = 4$?`,
    choices: [String.raw`$50 + \displaystyle\int_{0}^{4} \left(A(t) - B(t)\right)dt$`, String.raw`$50 + \displaystyle\int_{0}^{4} \left(A(t) + B(t)\right)dt$`, String.raw`$\displaystyle\int_{0}^{4} \left(A(t) - B(t)\right)dt$`, String.raw`$50 + A(4) - B(4)$`],
    why: [String.raw`The amount at $t = 4$ is the initial amount plus the net change, and the net rate of change is the rate in minus the rate out.`, String.raw`This adds the amount drawn off. Syrup leaving the vat decreases the amount.`, String.raw`This is only the net change from $t = 0$ to $t = 4$. The initial $50$ gallons are missing.`, String.raw`$A(4) - B(4)$ is the net rate of change at one instant, in gallons per hour, not an amount of syrup.`], answer: 0 },
  { id: "bq601-m4", type: "mcq", skill: "u6", topic: "6.1", calc: false, difficulty: "moderate", set: "bq601-g2",
    question: String.raw`At which time $t$, for $0 \le t \le 8$, is the amount of water in the basin greatest?`,
    choices: [String.raw`$t = 5$`, String.raw`$t = 2$`, String.raw`$t = 6$`, String.raw`$t = 8$`],
    why: [String.raw`The amount increases while $q(t) > 0$ and decreases while $q(t) < 0$. The graph crosses from positive to negative at $t = 5$, so the amount is greatest there.`, String.raw`At $t = 2$ the rate of change is greatest, but the rate is still positive, so the amount is still increasing.`, String.raw`At $t = 6$ the rate is already negative, so the amount has been decreasing since $t = 5$.`, String.raw`The rate is negative on $(5, 8]$, so the amount at $t = 8$ is less than the amount at $t = 5$.`], answer: 0 },
  { id: "bq601-f1a", type: "frq", skill: "u6", topic: "6.1", calc: false, set: "bq601-s1", part: "(a)", prompt: String.raw`Find the value of $\displaystyle\int_{0}^{4} I(t)\,dt$. Using correct units, explain the meaning of this value in the context of the problem.`,
    rows: [{ name: "Value", earns: String.raw`$\displaystyle\int_{0}^{4} (18 - 2t)\,dt = 56$` }, { name: "Meaning with units", earns: String.raw`The pond receives $56$ thousand gallons of water from $t = 0$ to $t = 4$ hours.` }],
    solution: String.raw`$\displaystyle\int_{0}^{4} (18 - 2t)\,dt = \left[18t - t^{2}\right]_{0}^{4} = 72 - 16 = 56$. A total of $56$ thousand gallons of water flows into the pond during the first $4$ hours.` },
  { id: "bq601-f1b", type: "frq", skill: "u6", topic: "6.1", calc: false, set: "bq601-s1", part: "(b)", prompt: String.raw`Write an expression involving one or more integrals for $W(t)$, the number of thousand gallons of water in the pond at time $t$, for $0 \le t \le 4$.`,
    rows: [{ name: "Expression", earns: String.raw`$W(t) = 500 + \displaystyle\int_{0}^{t} \left(I(s) - O(s)\right)ds$` }],
    solution: String.raw`$W(t) = 500 + \displaystyle\int_{0}^{t} \left(I(s) - O(s)\right)ds$, the initial amount plus the water that has flowed in minus the water that has flowed out.` },
  { id: "bq601-f1c", type: "frq", skill: "u6", topic: "6.1", calc: false, set: "bq601-s1", part: "(c)", prompt: String.raw`Is the amount of water in the pond increasing or decreasing at $t = 4$? Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`$W'(4) = I(4) - O(4) = 10 - 15 = -5 < 0$, so the amount of water is decreasing at $t = 4$.` }],
    solution: String.raw`$W'(t) = I(t) - O(t)$, so $W'(4) = (18 - 8) - (8 + 7) = 10 - 15 = -5$. Since $W'(4) < 0$, the amount of water in the pond is decreasing at $t = 4$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq601", name: "Topic 6.1 Quiz: Exploring Accumulations of Change", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
