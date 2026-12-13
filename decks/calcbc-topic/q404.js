// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq404-s1": { name: "A heated metal rod", label: "Free response", intro: String.raw`A solid metal rod in the shape of a right circular cylinder expands as it is heated. At time $t$ minutes, the radius of the rod is $r$ centimeters and its length is $h$ centimeters, so its volume is $V = \pi r^{2} h$. The radius is increasing at $0.02$ centimeter per minute and the length is increasing at $0.5$ centimeter per minute.`, sources: [] },
};

const items = [
  { id: "bq404-001", type: "mcq", skill: "u4", topic: "4.4", calc: false, difficulty: "easy",
    question: String.raw`A crystal in the shape of a cube grows so that each edge increases at $3$ millimeters per hour. How fast is the volume of the crystal increasing when each edge is $7$ millimeters, in cubic millimeters per hour?`,
    choices: [String.raw`$441$`, String.raw`$147$`, String.raw`$1029$`, String.raw`$252$`],
    why: [
      String.raw`$V = s^{3}$, so $\dfrac{dV}{dt} = 3s^{2}\dfrac{ds}{dt} = 3(49)(3) = 441$.`,
      String.raw`This is $\dfrac{dV}{ds} = 3s^{2}$. It still needs the factor $\dfrac{ds}{dt}$.`,
      String.raw`This multiplies the volume, $7^{3} = 343$, by the rate instead of differentiating.`,
      String.raw`This is the rate of change of the surface area $6s^{2}$, which is $12s\dfrac{ds}{dt}$, not the rate of change of the volume.`,
    ], answer: 0 },
  { id: "bq404-002", type: "mcq", skill: "u4", topic: "4.4", calc: false, difficulty: "easy",
    question: String.raw`The variables $x$ and $y$ are differentiable functions of $t$ with $y = 3 x^{2} - x$. If $\dfrac{dx}{dt} = 4$ when $x = -1$, what is $\dfrac{dy}{dt}$ at that instant?`,
    choices: [String.raw`$-28$`, String.raw`$-7$`, String.raw`$16$`, String.raw`$-24$`],
    why: [
      String.raw`$\dfrac{dy}{dt} = \left(6 x - 1\right)\dfrac{dx}{dt} = (-7)(4) = -28$.`,
      String.raw`This is $\dfrac{dy}{dx}$ at that point; it still needs the factor $\dfrac{dx}{dt}$.`,
      String.raw`This multiplies $y$ by $\dfrac{dx}{dt}$ instead of differentiating.`,
      String.raw`The derivative of $-x$ is left out; it contributes $-\dfrac{dx}{dt}$.`,
    ], answer: 0 },
  { id: "bq404-003", type: "mcq", skill: "u4", topic: "4.4", calc: false, difficulty: "moderate",
    question: String.raw`For a gas kept at a constant temperature, the pressure $P$, in kilopascals, and the volume $V$, in liters, satisfy $PV = 1200$. At the instant $V = 20$ liters, the volume is increasing at $2$ liters per minute. At what rate is the pressure changing at that instant, in kilopascals per minute?`,
    choices: [String.raw`$-6$`, String.raw`$6$`, String.raw`$- \frac{2}{3}$`, String.raw`$-2$`],
    why: [
      String.raw`By the product rule, $\dfrac{dP}{dt}V + P\dfrac{dV}{dt} = 0$. When $V = 20$, $P = 60$, so $\dfrac{dP}{dt} = -\dfrac{P}{V}\dfrac{dV}{dt} = -\dfrac{60}{20}(2) = -6$.`,
      String.raw`The sign is lost when solving for $\dfrac{dP}{dt}$. As the volume grows, the pressure falls.`,
      String.raw`$P$ and $V$ are switched: this uses $-\dfrac{V}{P}\dfrac{dV}{dt}$.`,
      String.raw`This assumes the two rates are equal and opposite, as if $P + V$ were constant. It is the product $PV$ that is constant.`,
    ], answer: 0 },
  { id: "bq404-004", type: "mcq", skill: "u4", topic: "4.4", calc: false, difficulty: "difficult",
    question: String.raw`The surface area of a sphere is increasing at $10$ square centimeters per second. At what rate is the volume of the sphere increasing when the radius is $2$ centimeters, in cubic centimeters per second? $\left(S = 4\pi r^{2},\ V = \tfrac{4}{3}\pi r^{3}\right)$`,
    choices: [String.raw`$10$`, String.raw`$\frac{5}{8 \pi}$`, String.raw`$160 \pi$`, String.raw`$20$`],
    why: [
      String.raw`From $S$: $10 = 8\pi(2)\dfrac{dr}{dt}$, so $\dfrac{dr}{dt} = \frac{5}{8 \pi}$. Then $\dfrac{dV}{dt} = 4\pi r^{2}\dfrac{dr}{dt} = 4\pi(4)\left(\frac{5}{8 \pi}\right) = 10$.`,
      String.raw`This is $\dfrac{dr}{dt}$, the rate of the radius. The question asks for $\dfrac{dV}{dt}$.`,
      String.raw`This uses $10$ as $\dfrac{dr}{dt}$. $10$ is the rate of the surface area; $\dfrac{dr}{dt}$ comes from $\dfrac{dS}{dt} = 8\pi r\dfrac{dr}{dt}$.`,
      String.raw`The derivative of $4\pi r^{2}$ is taken as $4\pi r$, which doubles $\dfrac{dr}{dt}$ and the answer.`,
    ], answer: 0 },
  { id: "bq404-005", type: "mcq", skill: "u4", topic: "4.4", calc: false, difficulty: "difficult",
    question: String.raw`The base $b$ of a triangle is increasing at $2$ centimeters per second, and its height $h$ is decreasing at $3$ centimeters per second. At the instant $b = 12$ centimeters and $h = 6$ centimeters, how is the area of the triangle changing?`,
    choices: [String.raw`Decreasing at $12$ square centimeters per second`, String.raw`Increasing at $12$ square centimeters per second`, String.raw`Increasing at $24$ square centimeters per second`, String.raw`Decreasing at $3$ square centimeters per second`],
    why: [
      String.raw`$A = \dfrac{1}{2}bh$, so $\dfrac{dA}{dt} = \dfrac{1}{2}\left(\dfrac{db}{dt}h + b\dfrac{dh}{dt}\right) = \dfrac{1}{2}\left(2(6) + 12(-3)\right) = -12$, so the area is decreasing.`,
      String.raw`The value is right, but the sign is not: $\dfrac{dA}{dt} = -12$.`,
      String.raw`This uses $\dfrac{dh}{dt} = 3$. The height is decreasing, so $\dfrac{dh}{dt} = -3$.`,
      String.raw`This multiplies the two rates, $\dfrac{1}{2}\dfrac{db}{dt}\cdot\dfrac{dh}{dt}$. The product rule gives two terms.`,
    ], answer: 0 },
  { id: "bq404-006", type: "mcq", skill: "u4", topic: "4.4", calc: false, difficulty: "easy",
    question: String.raw`A square sheet of metal expands as it is heated, and each side grows at $2$ millimeters per minute. How fast is the area of the sheet growing when each side is $70$ millimeters, in square millimeters per minute?`,
    choices: [String.raw`$280$`, String.raw`$140$`, String.raw`$9800$`, String.raw`$8$`],
    why: [
      String.raw`$A = s^{2}$, so $\dfrac{dA}{dt} = 2s\dfrac{ds}{dt} = 2(70)(2) = 280$.`,
      String.raw`This is $\dfrac{dA}{ds} = 2s$. It still needs the factor $\dfrac{ds}{dt}$.`,
      String.raw`This multiplies the area, $70^{2} = 4900$, by the rate instead of differentiating.`,
      String.raw`This is the rate of change of the perimeter $4s$, which is $4\dfrac{ds}{dt}$, not the rate of change of the area.`,
    ], answer: 0 },
  { id: "bq404-f1a", type: "frq", skill: "u4", topic: "4.4", calc: false, set: "bq404-s1", part: "(a)", prompt: String.raw`Write an expression for $\dfrac{dV}{dt}$ in terms of $r$, $h$, $\dfrac{dr}{dt}$, and $\dfrac{dh}{dt}$.`,
    rows: [{ name: "Product rule and chain rule", earns: String.raw`Differentiates both sides with respect to $t$ using the product rule, with $\dfrac{d}{dt}\left(r^{2}\right) = 2r\dfrac{dr}{dt}$` }, { name: "Expression", earns: String.raw`$\dfrac{dV}{dt} = \pi\left(2rh\dfrac{dr}{dt} + r^{2}\dfrac{dh}{dt}\right)$` }],
    solution: String.raw`$V = \pi r^{2} h$, where $r$ and $h$ both depend on $t$. By the product and chain rules, $\dfrac{dV}{dt} = \pi\left(2rh\dfrac{dr}{dt} + r^{2}\dfrac{dh}{dt}\right)$.` },
  { id: "bq404-f1b", type: "frq", skill: "u4", topic: "4.4", calc: false, set: "bq404-s1", part: "(b)", prompt: String.raw`At the instant when $r = 3$ centimeters and $h = 40$ centimeters, at what rate is the volume of the rod changing? Include units of measure.`,
    rows: [{ name: "Answer with units", earns: String.raw`$\dfrac{dV}{dt} = 9.3\pi$ cubic centimeters per minute` }],
    solution: String.raw`$\dfrac{dV}{dt} = \pi\left(2(3)(40)(0.02) + 3^{2}(0.5)\right) = \pi(4.8 + 4.5) = 9.3\pi$ cubic centimeters per minute.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq404", name: "Topic 4.4 Quiz: Introduction to Related Rates", group: "Unit 4: Contextual Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
