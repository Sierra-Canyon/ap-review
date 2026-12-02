// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq803-s1": { name: "People in a gallery", label: "Free response", intro: String.raw`People enter a museum gallery at a rate of $E(t) = 100e^{-0.25t}$ people per hour and leave the gallery at a rate of $L(t) = 12 + 2t$ people per hour, for $0 \le t \le 8$, where $t$ is measured in hours since the gallery opened. There are $40$ people in the gallery at time $t = 0$.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator may be used on all parts.` }] }] },
};

const items = [
  { id: "bq803-001", type: "mcq", skill: "u8", topic: "8.3", calc: false, difficulty: "easy",
    question: String.raw`A bin holds $25$ kilograms of grain at time $t = 0$. Grain is added to the bin at a rate of $r(t) = 8 + 3t$ kilograms per hour, and none is removed. How many kilograms of grain are in the bin at $t = 4$ hours?`,
    choices: [String.raw`$81$`, String.raw`$56$`, String.raw`$45$`, String.raw`$105$`],
    why: [
      String.raw`$25 + \displaystyle\int_0^{4} \left(8 + 3t\right)dt = 25 + \Big[8t + \frac{3}{2}t^{2}\Big]_0^{4} = 25 + 56 = 81$.`,
      String.raw`This is the grain added from $t = 0$ to $t = 4$, $56$, without the $25$ kilograms already in the bin.`,
      String.raw`This adds the rate at $t = 4$, $r(4) = 20$ kilograms per hour, instead of the amount added.`,
      String.raw`This uses $r(4) \cdot 4$ for the amount added, as if grain were added at the constant rate $r(4)$ the whole time.`,
    ], answer: 0 },
  { id: "bq803-002", type: "mcq", skill: "u8", topic: "8.3", calc: true, difficulty: "moderate",
    question: String.raw`A pond holds $350$ cubic meters of water at time $t = 0$. Water flows in from a stream at a rate of $W(t) = 12 + 6\sin\left(\dfrac{t^2}{5}\right)$ cubic meters per hour, and no water leaves. How many cubic meters of water are in the pond at $t = 6$ hours?`,
    choices: [String.raw`$428.776$`, String.raw`$78.776$`, String.raw`$366.762$`, String.raw`$450.572$`],
    why: [
      String.raw`The amount at $t = 6$ is $350 + \displaystyle\int_0^{6} W(t)\,dt = 350 + 78.776 = 428.776$ cubic meters.`,
      String.raw`This is $\displaystyle\int_0^{6} W(t)\,dt$, the change from $t = 0$ to $t = 6$, without the starting value $350$.`,
      String.raw`This adds the rate at $t = 6$, $W(6)$, to the starting value instead of the integral of the rate.`,
      String.raw`This uses $W(6) \cdot 6$ for the change, as if the rate stayed at its value at $t = 6$ the whole time.`,
    ], answer: 0 },
  { id: "bq803-003", type: "mcq", skill: "u8", topic: "8.3", calc: false, difficulty: "easy",
    question: String.raw`A bin holds $120$ kilograms of grain at time $t = 0$. Grain is added to the bin at a rate of $r(t) = 15 + 4t$ kilograms per hour, and none is removed. How many kilograms of grain are in the bin at $t = 5$ hours?`,
    choices: [String.raw`$245$`, String.raw`$125$`, String.raw`$155$`, String.raw`$295$`],
    why: [
      String.raw`$120 + \displaystyle\int_0^{5} \left(15 + 4t\right)dt = 120 + \Big[15t + 2t^{2}\Big]_0^{5} = 120 + 125 = 245$.`,
      String.raw`This is the grain added from $t = 0$ to $t = 5$, $125$, without the $120$ kilograms already in the bin.`,
      String.raw`This adds the rate at $t = 5$, $r(5) = 35$ kilograms per hour, instead of the amount added.`,
      String.raw`This uses $r(5) \cdot 5$ for the amount added, as if grain were added at the constant rate $r(5)$ the whole time.`,
    ], answer: 0 },
  { id: "bq803-004", type: "mcq", skill: "u8", topic: "8.3", calc: false, difficulty: "easy",
    question: String.raw`A bin holds $25$ kilograms of grain at time $t = 0$. Grain is added to the bin at a rate of $r(t) = 8 + 4t$ kilograms per hour, and none is removed. How many kilograms of grain are in the bin at $t = 5$ hours?`,
    choices: [String.raw`$115$`, String.raw`$90$`, String.raw`$53$`, String.raw`$165$`],
    why: [
      String.raw`$25 + \displaystyle\int_0^{5} \left(8 + 4t\right)dt = 25 + \Big[8t + 2t^{2}\Big]_0^{5} = 25 + 90 = 115$.`,
      String.raw`This is the grain added from $t = 0$ to $t = 5$, $90$, without the $25$ kilograms already in the bin.`,
      String.raw`This adds the rate at $t = 5$, $r(5) = 28$ kilograms per hour, instead of the amount added.`,
      String.raw`This uses $r(5) \cdot 5$ for the amount added, as if grain were added at the constant rate $r(5)$ the whole time.`,
    ], answer: 0 },
  { id: "bq803-005", type: "mcq", skill: "u8", topic: "8.3", calc: false, difficulty: "easy",
    question: String.raw`A bin holds $120$ kilograms of grain at time $t = 0$. Grain is added to the bin at a rate of $r(t) = 8 + 3t$ kilograms per hour, and none is removed. How many kilograms of grain are in the bin at $t = 5$ hours?`,
    choices: [String.raw`$\frac{395}{2}$`, String.raw`$\frac{155}{2}$`, String.raw`$143$`, String.raw`$235$`],
    why: [
      String.raw`$120 + \displaystyle\int_0^{5} \left(8 + 3t\right)dt = 120 + \Big[8t + \frac{3}{2}t^{2}\Big]_0^{5} = 120 + \frac{155}{2} = \frac{395}{2}$.`,
      String.raw`This is the grain added from $t = 0$ to $t = 5$, $\frac{155}{2}$, without the $120$ kilograms already in the bin.`,
      String.raw`This adds the rate at $t = 5$, $r(5) = 23$ kilograms per hour, instead of the amount added.`,
      String.raw`This uses $r(5) \cdot 5$ for the amount added, as if grain were added at the constant rate $r(5)$ the whole time.`,
    ], answer: 0 },
  { id: "bq803-m1", type: "mcq", skill: "u8", topic: "8.3", calc: false, difficulty: "easy", question: String.raw`Water flows into a tank at a rate of $R(t)$ gallons per minute and flows out at a rate of $S(t)$ gallons per minute, where $t$ is measured in minutes. The tank holds $40$ gallons at time $t = 0$. Which of the following gives the number of gallons of water in the tank at time $t = 6$?`,
    choices: [String.raw`$40 + \displaystyle\int_0^6 \left(R(t) - S(t)\right)dt$`, String.raw`$\displaystyle\int_0^6 \left(R(t) - S(t)\right)dt$`, String.raw`$40 + R(6) - S(6)$`, String.raw`$40 + \displaystyle\int_0^6 \left(R(t) + S(t)\right)dt$`],
    why: [String.raw`The amount at time $6$ is the initial amount plus the net change, and the net change is the integral of the rate in minus the rate out.`, String.raw`This is only the net change from $t = 0$ to $t = 6$. The $40$ gallons already in the tank are left out.`, String.raw`$R(6) - S(6)$ is the net rate of change at the single instant $t = 6$, in gallons per minute. It is not an amount of water.`, String.raw`This adds the rate out to the rate in. Water leaving the tank decreases the amount, so $S(t)$ must be subtracted.`], answer: 0 },
  { id: "bq803-f1a", type: "frq", skill: "u8", topic: "8.3", calc: true, set: "bq803-s1", part: "(a)", prompt: String.raw`How many people are in the gallery at time $t = 8$? Show the work that leads to your answer.`,
    rows: [{ name: "Net change integral", earns: String.raw`$40 + \displaystyle\int_0^8 \left(E(t) - L(t)\right)dt$` }, { name: "Answer", earns: String.raw`$225.866$ people` }],
    solution: String.raw`The number of people at $t = 8$ is the initial number plus the net change: $40 + \displaystyle\int_0^8 \left(100e^{-0.25t} - 12 - 2t\right)dt = 225.866$ people.` },
  { id: "bq803-f1b", type: "frq", skill: "u8", topic: "8.3", calc: true, set: "bq803-s1", part: "(b)", prompt: String.raw`At what time $t$, for $0 \le t \le 8$, is the number of people in the gallery greatest? Justify your answer.`,
    rows: [{ name: "Time when the rate of change is zero", earns: String.raw`Let $N(t)$ be the number of people. $N'(t) = E(t) - L(t) = 0$ when $t = 5.782$ hours` }, { name: "Justification", earns: String.raw`$N'(t) > 0$ for $0 \le t < 5.782$ and $N'(t) < 0$ for $5.782 < t \le 8$, so $N$ is greatest at $t = 5.782$` }],
    solution: String.raw`Let $N(t)$ be the number of people in the gallery, so $N'(t) = E(t) - L(t)$. On $[0, 8]$, $N'(t) = 0$ only at $t = 5.782$ hours. For example, $N'(5.7) > 0$ and $N'(5.9) < 0$, so $N'$ changes from positive to negative at $t = 5.782$. The number of people increases before this time and decreases after it, so the number is greatest at $t = 5.782$ hours.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq803", name: "Topic 8.3 Quiz: Accumulation in Context", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
