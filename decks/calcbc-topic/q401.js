// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq401-g1": { name: "Water in a reservoir", label: "Table", intro: String.raw`The volume of water in a reservoir is $R(t)$ millions of gallons, where $R$ is differentiable and $t$ is measured in days, $0 \le t \le 12$. Selected values of $R(t)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$t$ (days)`, String.raw`$0$`, String.raw`$3$`, String.raw`$5$`, String.raw`$9$`, String.raw`$12$`], rows: [[String.raw`$R(t)$ (millions of gallons)`, String.raw`$81$`, String.raw`$76$`, String.raw`$71$`, String.raw`$66$`, String.raw`$65$`]] } }] }] },
  "bq401-s1": { name: "Temperature of a kiln", label: "Free response", intro: String.raw`A kiln is heated so that its temperature is $T(h)$ degrees Celsius, where $T$ is a differentiable function and $h$ is the number of hours after the heating begins, $0 \le h \le 10$. Selected values of $T(h)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$h$ (hours)`, String.raw`$0$`, String.raw`$1$`, String.raw`$3$`, String.raw`$6$`, String.raw`$10$`], rows: [[String.raw`$T(h)$ (degrees Celsius)`, String.raw`$20$`, String.raw`$180$`, String.raw`$410$`, String.raw`$620$`, String.raw`$740$`]] } }] }] },
};

const items = [
  { id: "bq401-001", type: "mcq", skill: "u4", topic: "4.1", calc: false, difficulty: "easy", set: "bq401-g1",
    question: String.raw`Using the data in the table, what is the best estimate of $R'(7)$, in millions of gallons per day?`,
    choices: [String.raw`$- \frac{5}{4}$`, String.raw`$- \frac{11}{9}$`, String.raw`$-5$`, String.raw`$- \frac{5}{3}$`],
    why: [
      String.raw`Use the smallest interval in the table that contains $t = 7$: $R'(7) \approx \dfrac{R(9) - R(5)}{9 - 5} = \dfrac{66 - 71}{4} = - \dfrac{5}{4}$.`,
      String.raw`This uses $\dfrac{R(12) - R(3)}{12 - 3}$, a wider interval than needed. The values at $t = 5$ and $t = 9$ are closer to $t = 7$.`,
      String.raw`This is the change $R(9) - R(5)$, not divided by the $4$ days it takes.`,
      String.raw`This is the average rate from $t = 0$ to $t = 9$, $\dfrac{R(9) - R(0)}{9}$, which starts too far from $t = 7$.`,
    ], answer: 0 },
  { id: "bq401-002", type: "mcq", skill: "u4", topic: "4.1", calc: false, difficulty: "moderate", set: "bq401-g1",
    question: String.raw`Based on the table, which of the following best describes the water in the reservoir at $t = 7$?`,
    choices: [String.raw`At $t = 7$, the volume is decreasing at about $1.25$ million gallons per day.`, String.raw`At $t = 7$, the volume is decreasing at about $1.25$ gallons per day.`, String.raw`At $t = 7$, the volume is increasing at about $1.25$ million gallons per day.`, String.raw`From $t = 0$ to $t = 7$, the volume falls by about $1.25$ million gallons.`],
    why: [
      String.raw`$R'(7) \approx \dfrac{R(9) - R(5)}{4} = - \dfrac{5}{4}$. The derivative is a rate in millions of gallons per day, and the negative sign means the volume is going down.`,
      String.raw`$R$ is measured in millions of gallons, so the rate is in millions of gallons per day.`,
      String.raw`The values fall from $t = 5$ to $t = 9$, so the estimate is negative and the volume is decreasing.`,
      String.raw`This reads a rate at one instant as a total change over the first $7$ days.`,
    ], answer: 0 },
  { id: "bq401-003", type: "mcq", skill: "u4", topic: "4.1", calc: false, difficulty: "easy", set: "bq401-g1",
    question: String.raw`Let $W(t)$ be the amount of water in a rain barrel, in gallons, where $t$ is measured in minutes. Which statement best explains $W'(8) = -6$?`,
    choices: [String.raw`When $t = 8$, $W$ is decreasing at a rate of $6$ gallons per minute.`, String.raw`When $t = 8$, the value of $W$ is $6$ gallons.`, String.raw`Over the first $8$ minutes, $W$ changes by $-6$ gallons in total.`, String.raw`When $t = 8$, $W$ is increasing at a rate of $6$ gallons per minute.`],
    why: [
      String.raw`$W'(8)$ is the instantaneous rate of change of $W$ at $t = 8$, in gallons per minute. The negative sign means $W$ is decreasing there.`,
      String.raw`This reads the derivative as the value of the function. $W(8)$ is the amount; $W'(8)$ is how fast it changes.`,
      String.raw`This reads $W'(8)$ as the total change $W(8) - W(0)$. A derivative is a rate at one input.`,
      String.raw`The sign is read backward: $W'(8) = -6$ means $W$ is decreasing.`,
    ], answer: 0 },
  { id: "bq401-004", type: "mcq", skill: "u4", topic: "4.1", calc: false, difficulty: "easy", set: "bq401-g1",
    question: String.raw`Let $H(t)$ be the height of a sunflower, in centimeters, where $t$ is measured in days. What are the units of $H'(t)$?`,
    choices: [String.raw`centimeters per day`, String.raw`centimeters`, String.raw`days per centimeter`, String.raw`centimeters per day per day`],
    why: [
      String.raw`A derivative is output over input: centimeters per day.`,
      String.raw`Those are the units of the function itself, not of its rate of change.`,
      String.raw`The ratio is upside down. The units of a derivative are output per input.`,
      String.raw`Those are the units of the second derivative, the rate of change of the rate.`,
    ], answer: 0 },
  { id: "bq401-005", type: "mcq", skill: "u4", topic: "4.1", calc: false, difficulty: "easy", set: "bq401-g1",
    question: String.raw`Let $P(t)$ be the number of people in a stadium, where $t$ is measured in minutes. At $t = 4$, $P'(4) > 0$ and $P''(4) < 0$. Which statement is true at $t = 4$?`,
    choices: [String.raw`$P$ is increasing, and its rate of change is decreasing.`, String.raw`$P$ is increasing, and its rate of increase is increasing.`, String.raw`$P$ is decreasing, and its rate of decrease is decreasing.`, String.raw`$P$ is decreasing, and its rate of decrease is increasing.`],
    why: [
      String.raw`$P'(4) > 0$ means $P$ is increasing. $P''(4) < 0$ means the rate $P'$ is decreasing: $P$ still grows, but more slowly.`,
      String.raw`$P''(4) < 0$ means the rate of increase, $P'$, is getting smaller, not larger.`,
      String.raw`$P'(4) > 0$ means $P$ is increasing. The sign of $P''$ does not give the direction of $P$.`,
      String.raw`Both signs are read backward here.`,
    ], answer: 0 },
  { id: "bq401-006", type: "mcq", skill: "u4", topic: "4.1", calc: false, difficulty: "easy", set: "bq401-g1",
    question: String.raw`Let $W(t)$ be the amount of water, in gallons, in a tank $t$ minutes after a drain is opened. At $t = 9$ minutes, water is draining from the tank at a rate of $6$ gallons per minute. Which of the following is true?`,
    choices: [String.raw`$W'(9) = -6$`, String.raw`$W'(9) = 6$`, String.raw`$W(9) = -6$`, String.raw`$W'(6) = -9$`],
    why: [
      String.raw`The rate of change of the amount is $W'$. Draining means the amount is going down, so $W'(9) = -6$.`,
      String.raw`The amount of water is decreasing, so its rate of change is negative.`,
      String.raw`$W(9)$ is the amount of water at $t = 9$, not the rate.`,
      String.raw`The input and the output are switched. The input of $W'$ is the time, $9$.`,
    ], answer: 0 },
  { id: "bq401-f1a", type: "frq", skill: "u4", topic: "4.1", calc: false, set: "bq401-s1", part: "(a)", prompt: String.raw`Use the data in the table to approximate $T'(4)$. Show the computations that lead to your answer, and include units of measure.`,
    rows: [{ name: "Difference quotient", earns: String.raw`$\dfrac{T(6) - T(3)}{6 - 3}$, using the values at $h = 3$ and $h = 6$` }, { name: "Answer with units", earns: String.raw`$70$ degrees Celsius per hour` }],
    solution: String.raw`The values at $h = 3$ and $h = 6$ are the closest in the table with $h = 4$ between them, so $T'(4) \approx \dfrac{T(6) - T(3)}{6 - 3} = \dfrac{620 - 410}{3} = 70$ degrees Celsius per hour.` },
  { id: "bq401-f1b", type: "frq", skill: "u4", topic: "4.1", calc: false, set: "bq401-s1", part: "(b)", prompt: String.raw`Using correct units, interpret the meaning of $T'(4)$ in the context of this problem.`,
    rows: [{ name: "Interpretation", earns: String.raw`At $4$ hours after the heating begins, the temperature of the kiln is changing (increasing) at a rate of $T'(4)$ degrees Celsius per hour` }],
    solution: String.raw`$T'(4)$ is the instantaneous rate of change of the temperature of the kiln, in degrees Celsius per hour, $4$ hours after the heating begins. Because $T'(4) \approx 70 > 0$, the temperature is increasing at that moment.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq401", name: "Topic 4.1 Quiz: The Derivative in Context", group: "Unit 4: Contextual Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
