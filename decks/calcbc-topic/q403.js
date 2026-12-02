// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq403-s1": { name: "A yeast culture", label: "Free response", intro: String.raw`The mass of a yeast culture, in grams, is modeled by $M(t) = \dfrac{90}{1 + 5e^{-0.6t}}$, where $t$ is the number of hours after the culture is started, $0 \le t \le 8$.`, sources: [] },
};

const items = [
  { id: "bq403-001", type: "mcq", skill: "u4", topic: "4.3", calc: false, difficulty: "easy",
    question: String.raw`The temperature of a bowl of soup, in degrees Fahrenheit, is $H(t) = 70 + 120e^{-\frac{1}{10}t}$, where $t$ is the number of minutes after it is served. What is $H'(0)$, in degrees Fahrenheit per minute?`,
    choices: [String.raw`$-12$`, String.raw`$12$`, String.raw`$190$`, String.raw`$120$`],
    why: [
      String.raw`$H'(t) = 120\left(-\frac{1}{10}\right)e^{-\frac{1}{10}t}$, so $H'(0) = -12$.`,
      String.raw`The chain rule factor from the exponent is negative; the soup is cooling, so the rate is negative.`,
      String.raw`This is $H(0)$, the temperature when the soup is served, not its rate of change.`,
      String.raw`This leaves out the chain rule factor $-\frac{1}{10}$ from the exponent.`,
    ], answer: 0 },
  { id: "bq403-002", type: "mcq", skill: "u4", topic: "4.3", calc: false, difficulty: "easy",
    question: String.raw`The number of bacteria in a dish is $B(t) = 3 t^{2} + 60$ thousand, where $t$ is in hours. At what rate, in thousands per hour, is the number changing at $t = 6$?`,
    choices: [String.raw`$36$`, String.raw`$168$`, String.raw`$18$`, String.raw`$6$`],
    why: [
      String.raw`$B'(t) = 6 t$, so $B'(6) = 36$.`,
      String.raw`This is $B(6)$, the number of bacteria at $t = 6$, not the rate.`,
      String.raw`This is the average rate $\dfrac{B(6) - B(0)}{6}$ over the first 6 hours, not the rate at $t = 6$.`,
      String.raw`This is $B''$, the rate at which the rate changes.`,
    ], answer: 0 },
  { id: "bq403-003", type: "mcq", skill: "u4", topic: "4.3", calc: false, difficulty: "moderate",
    question: String.raw`Water flows into a tank at a rate of $E(t) = 3 t + 36$ gallons per minute and flows out at a rate of $R(t) = t^{2} + 4$ gallons per minute, where $t$ is in minutes. At $t = 6$, is the amount of water in the tank increasing or decreasing, and at what rate?`,
    choices: [String.raw`Increasing at $14$ gallons per minute`, String.raw`Decreasing at $14$ gallons per minute`, String.raw`Increasing at $94$ gallons per minute`, String.raw`Decreasing at $9$ gallons per minute`],
    why: [
      String.raw`The amount changes at $E(6) - R(6) = 54 - 40 = 14$ gallons per minute, so it is increasing at $14$ gallons per minute.`,
      String.raw`The rate is $E - R$, not $R - E$. $E(6) - R(6) = 14$, so the amount is increasing.`,
      String.raw`This adds the two rates. Water flowing out lowers the amount, so subtract it.`,
      String.raw`This uses $E'(6) - R'(6) = -9$, the rate at which the net rate changes, not the net rate itself.`,
    ], answer: 0 },
  { id: "bq403-004", type: "mcq", skill: "u4", topic: "4.3", calc: false, difficulty: "difficult",
    question: String.raw`Sand is added to a pile at a rate of $A(t) = 4 t + 5$ cubic feet per hour and removed at a rate of $R(t) = t^{2}$ cubic feet per hour, where $0 \le t \le 7$ hours. Which of the following statements are true?

I. At $t = 4$, the amount of sand in the pile is increasing.
II. At $t = 6$, the amount of sand is decreasing at a rate of $7$ cubic feet per hour.
III. The amount of sand in the pile is greatest at $t = 2$.`,
    choices: [String.raw`I and II only`, String.raw`I, II, and III`, String.raw`II and III only`, String.raw`I and III only`],
    why: [
      String.raw`The amount changes at $A(t) - R(t) = - t^{2} + 4 t + 5 = -(t - 5)(t + 1)$. I: $A(4) - R(4) = 5 > 0$, true. II: $A(6) - R(6) = -7$, true. III: the rate is positive before $t = 5$ and negative after, so the amount is greatest at $t = 5$; false.`,
      String.raw`$t = 2$ is where the net rate $A - R$ is largest, not where the amount is largest. The amount keeps growing until $A - R$ changes sign at $t = 5$.`,
      String.raw`This rejects I by comparing $A'(4)$ and $R'(4)$, and it takes the largest net rate, at $t = 2$, as the largest amount. The amount increases when $A(4) > R(4)$.`,
      String.raw`This rejects II by using $A'(6) - R'(6) = -8$, and it takes the largest net rate as the largest amount. The amount changes at $A(6) - R(6) = -7$.`,
    ], answer: 0 },
  { id: "bq403-005", type: "mcq", skill: "u4", topic: "4.3", calc: false, difficulty: "easy",
    question: String.raw`The temperature of a bowl of soup, in degrees Fahrenheit, is $H(t) = 70 + 90e^{-\frac{1}{5}t}$, where $t$ is the number of minutes after it is served. What is $H'(0)$, in degrees Fahrenheit per minute?`,
    choices: [String.raw`$-18$`, String.raw`$18$`, String.raw`$160$`, String.raw`$90$`],
    why: [
      String.raw`$H'(t) = 90\left(-\frac{1}{5}\right)e^{-\frac{1}{5}t}$, so $H'(0) = -18$.`,
      String.raw`The chain rule factor from the exponent is negative; the soup is cooling, so the rate is negative.`,
      String.raw`This is $H(0)$, the temperature when the soup is served, not its rate of change.`,
      String.raw`This leaves out the chain rule factor $-\frac{1}{5}$ from the exponent.`,
    ], answer: 0 },
  { id: "bq403-006", type: "mcq", skill: "u4", topic: "4.3", calc: false, difficulty: "moderate",
    question: String.raw`The brightness of a lamp, measured in lux at a distance of $d$ meters from it, is $I(d) = \dfrac{900}{d^{2}}$. At what rate is the brightness changing with respect to distance at $d = 3$ meters, in lux per meter?`,
    choices: [String.raw`$- \frac{200}{3}$`, String.raw`$100$`, String.raw`$-200$`, String.raw`$\frac{200}{3}$`],
    why: [
      String.raw`$I(d) = 900d^{-2}$, so $I'(d) = -1800d^{-3}$ and $I'(3) = -\dfrac{1800}{27} = - \frac{200}{3}$.`,
      String.raw`This is $I(3)$, the brightness, not its rate of change.`,
      String.raw`The exponent is not lowered: the power rule gives $d^{-3}$, not $d^{-2}$.`,
      String.raw`The sign is lost. Brightness falls as the distance grows, so the rate is negative.`,
    ], answer: 0 },
  { id: "bq403-f1a", type: "frq", skill: "u4", topic: "4.3", calc: true, set: "bq403-s1", part: "(a)", prompt: String.raw`Find the average rate of change of $M$ over the interval $2 \le t \le 6$. Include units of measure.`,
    rows: [{ name: "Setup", earns: String.raw`$\dfrac{M(6) - M(2)}{6 - 2}$` }, { name: "Answer with units", earns: String.raw`$10.817$ grams per hour` }],
    solution: String.raw`$\dfrac{M(6) - M(2)}{6 - 2} = \dfrac{79.182 - 35.914}{4} = 10.817$ grams per hour.` },
  { id: "bq403-f1b", type: "frq", skill: "u4", topic: "4.3", calc: true, set: "bq403-s1", part: "(b)", prompt: String.raw`Find $M'(3)$. Using correct units, explain the meaning of $M'(3)$ in the context of the problem.`,
    rows: [{ name: "Value", earns: String.raw`$M'(3) = 13.378$` }, { name: "Meaning with units", earns: String.raw`Three hours after the culture is started, its mass is increasing at a rate of $13.378$ grams per hour` }],
    solution: String.raw`$M'(3) = 13.378$. Three hours after the culture is started, the mass of the culture is increasing at an instantaneous rate of $13.378$ grams per hour.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq403", name: "Topic 4.3 Quiz: Rates of Change in Other Contexts", group: "Unit 4: Contextual Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
