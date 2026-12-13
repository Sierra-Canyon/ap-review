// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq405-s1": { name: "A kite in the wind", label: "Free response", intro: String.raw`A kite flies at a constant height of $60$ meters above the hand of the person holding it. The wind carries the kite horizontally away from the person at a constant rate of $5$ meters per second. Let $x$ be the horizontal distance, in meters, from the person to the kite, and let $L$ be the length, in meters, of the straight string from the person's hand to the kite. At the instant $x = 80$, $L = 100$.`, sources: [] },
};

const items = [
  { id: "bq405-001", type: "mcq", skill: "u4", topic: "4.5", calc: false, difficulty: "easy",
    question: String.raw`Air is pumped into a spherical balloon so that its volume increases at $12$ cubic feet per minute. How fast is the radius of the balloon increasing when the radius is $5$ feet, in feet per minute? $\left(V = \tfrac{4}{3}\pi r^{3}\right)$`,
    choices: [String.raw`$\frac{3}{25 \pi}$`, String.raw`$1200 \pi$`, String.raw`$\frac{9}{125 \pi}$`, String.raw`$\frac{3}{25}$`],
    why: [
      String.raw`$\dfrac{dV}{dt} = 4\pi r^{2}\dfrac{dr}{dt}$. Then $12 = 4\pi(25)\dfrac{dr}{dt}$ and $\dfrac{dr}{dt} = \dfrac{12}{100\pi} = \frac{3}{25 \pi}$.`,
      String.raw`This multiplies by $4\pi r^{2}$ instead of dividing by it.`,
      String.raw`This divides by the volume $\dfrac{4}{3}\pi(5)^{3} = \dfrac{500\pi}{3}$ instead of by $\dfrac{dV}{dr} = 4\pi r^{2}$.`,
      String.raw`The $\pi$ in $V = \dfrac{4}{3}\pi r^{3}$ is left out.`,
    ], answer: 0 },
  { id: "bq405-002", type: "mcq", skill: "u4", topic: "4.5", calc: false, difficulty: "easy",
    question: String.raw`The length of a rectangle is always $3$ times its width. The width is increasing at $2$ centimeters per second. How fast is the area increasing when the width is $7$ centimeters, in square centimeters per second?`,
    choices: [String.raw`$84$`, String.raw`$42$`, String.raw`$294$`, String.raw`$28$`],
    why: [
      String.raw`The length is $3w$, so $A = 3w^{2}$ and $\dfrac{dA}{dt} = 6w\dfrac{dw}{dt} = 6(7)(2) = 84$.`,
      String.raw`This is $\dfrac{dA}{dw} = 6w$. It still needs the factor $\dfrac{dw}{dt}$.`,
      String.raw`This multiplies the area by the rate instead of differentiating.`,
      String.raw`This uses $A = w^{2}$ and leaves out the factor $3$ from the length.`,
    ], answer: 0 },
  { id: "bq405-003", type: "mcq", skill: "u4", topic: "4.5", calc: false, difficulty: "difficult",
    question: String.raw`An airplane flies horizontally at an altitude of $3$ miles, directly away from an observer on the ground, at $5$ miles per minute. At what rate is the angle of elevation from the observer to the plane changing when the horizontal distance from the observer to the plane is $4$ miles, in radians per minute?`,
    choices: [String.raw`$- \frac{3}{5}$`, String.raw`$- \frac{15}{16}$`, String.raw`$\frac{3}{5}$`, String.raw`$- \frac{4}{5}$`],
    why: [
      String.raw`$\tan\theta = \dfrac{3}{x}$, so $\sec^{2}\theta\dfrac{d\theta}{dt} = -\dfrac{3}{x^{2}}\dfrac{dx}{dt}$. When $x = 4$, the distance to the plane is $5$, so $\sec^{2}\theta = \dfrac{25}{16}$. Then $\dfrac{d\theta}{dt} = \dfrac{16}{25}\left(-\dfrac{3}{16}\right)(5) = - \frac{3}{5}$.`,
      String.raw`The factor $\sec^{2}\theta$ from differentiating $\tan\theta$ is left out.`,
      String.raw`The sign is lost. As the plane moves away, the angle of elevation decreases.`,
      String.raw`This puts the horizontal distance $4$ in place of the altitude $3$: $-\dfrac{4}{x^{2} + 9}\dfrac{dx}{dt} = -\dfrac{4}{25}(5)$. Because $\tan\theta = \dfrac{3}{x}$, the altitude $3$ belongs in the numerator.`,
    ], answer: 0 },
  { id: "bq405-004", type: "mcq", skill: "u4", topic: "4.5", calc: false, difficulty: "difficult",
    question: String.raw`Sand pours onto a conical pile at $12$ cubic feet per minute. The diameter of the base of the pile is always $3$ times its height. How fast is the height of the pile increasing when the pile is $2$ feet high, in feet per minute? $\left(V = \tfrac{1}{3}\pi r^{2}h\right)$`,
    choices: [String.raw`$\frac{4}{3 \pi}$`, String.raw`$\frac{1}{3 \pi}$`, String.raw`$\frac{4}{\pi}$`, String.raw`$\frac{27}{4 \pi}$`],
    why: [
      String.raw`The radius is half the diameter, so $r = \dfrac{3h}{2}$ and $V = \dfrac{1}{3}\pi\left(\dfrac{3h}{2}\right)^{2}h = \dfrac{3\pi h^{3}}{4}$. Then $\dfrac{dV}{dt} = \dfrac{9\pi h^{2}}{4}\dfrac{dh}{dt}$, so $12 = \dfrac{9\pi(4)}{4}\dfrac{dh}{dt}$ and $\dfrac{dh}{dt} = \frac{4}{3 \pi}$.`,
      String.raw`This uses the diameter as the radius, $r = 3h$. The radius is half the diameter.`,
      String.raw`This holds the radius fixed at $3$ before differentiating. The radius grows with the height, so substitute $r = \dfrac{3h}{2}$ first.`,
      String.raw`The ratio is upside down: $r = \dfrac{2h}{3}$. The diameter is $3$ times the height, so $2r = 3h$.`,
    ], answer: 0 },
  { id: "bq405-005", type: "mcq", skill: "u4", topic: "4.5", calc: false, difficulty: "easy",
    question: String.raw`The volume of a cube is increasing at $6$ cubic centimeters per second. How fast is each edge of the cube increasing when each edge is $5$ centimeters, in centimeters per second?`,
    choices: [String.raw`$\frac{2}{25}$`, String.raw`$450$`, String.raw`$\frac{6}{125}$`, String.raw`$\frac{2}{5}$`],
    why: [
      String.raw`$V = s^{3}$, so $\dfrac{dV}{dt} = 3s^{2}\dfrac{ds}{dt}$. Then $6 = 3(25)\dfrac{ds}{dt}$ and $\dfrac{ds}{dt} = \dfrac{6}{75} = \frac{2}{25}$.`,
      String.raw`This multiplies by $3s^{2} = 75$ instead of dividing by it.`,
      String.raw`This divides by the volume $5^{3} = 125$ instead of by $\dfrac{dV}{ds} = 3s^{2}$.`,
      String.raw`This uses $3s$ as the derivative of $s^{3}$. The power rule gives $3s^{2}$, which is $75$ here.`,
    ], answer: 0 },
  { id: "bq405-006", type: "mcq", skill: "u4", topic: "4.5", calc: false, difficulty: "easy",
    question: String.raw`The length of a rectangle is always $4$ times its width. The width is increasing at $3$ centimeters per second. How fast is the area increasing when the width is $5$ centimeters, in square centimeters per second?`,
    choices: [String.raw`$120$`, String.raw`$40$`, String.raw`$300$`, String.raw`$30$`],
    why: [
      String.raw`The length is $4w$, so $A = 4w^{2}$ and $\dfrac{dA}{dt} = 8w\dfrac{dw}{dt} = 8(5)(3) = 120$.`,
      String.raw`This is $\dfrac{dA}{dw} = 8w$. It still needs the factor $\dfrac{dw}{dt}$.`,
      String.raw`This multiplies the area by the rate instead of differentiating.`,
      String.raw`This uses $A = w^{2}$ and leaves out the factor $4$ from the length.`,
    ], answer: 0 },
  { id: "bq405-f1a", type: "frq", skill: "u4", topic: "4.5", calc: false, set: "bq405-s1", part: "(a)", prompt: String.raw`At the instant $x = 80$ meters, how fast is the string being let out? Include units of measure.`,
    rows: [{ name: "Relationship and derivative", earns: String.raw`$x^{2} + 60^{2} = L^{2}$, so $2x\dfrac{dx}{dt} = 2L\dfrac{dL}{dt}$` }, { name: "Substitution and answer with units", earns: String.raw`$\dfrac{dx}{dt} = 5$ gives $\dfrac{dL}{dt} = 4$ meters per second` }],
    solution: String.raw`The right triangle gives $x^{2} + 3600 = L^{2}$. Differentiating with respect to $t$, $2x\dfrac{dx}{dt} = 2L\dfrac{dL}{dt}$. With $x = 80$, $L = 100$, and $\dfrac{dx}{dt} = 5$, $160(5) = 200\dfrac{dL}{dt}$, so $\dfrac{dL}{dt} = 4$ meters per second.` },
  { id: "bq405-f1b", type: "frq", skill: "u4", topic: "4.5", calc: false, set: "bq405-s1", part: "(b)", prompt: String.raw`Let $\theta$ be the angle between the string and the horizontal. At the instant $x = 80$ meters, at what rate is $\theta$ changing, in radians per second?`,
    rows: [{ name: "Relationship and derivative", earns: String.raw`$\sin\theta = \dfrac{60}{L}$, so $\cos\theta\,\dfrac{d\theta}{dt} = -\dfrac{60}{L^{2}}\dfrac{dL}{dt}$` }, { name: "Answer with units", earns: String.raw`$\dfrac{d\theta}{dt} = -0.03$ radian per second` }],
    solution: String.raw`$\sin\theta = \dfrac{60}{L}$. Differentiating, $\cos\theta\,\dfrac{d\theta}{dt} = -\dfrac{60}{L^{2}}\dfrac{dL}{dt}$. At $L = 100$, $\cos\theta = \dfrac{80}{100} = 0.8$, so $0.8\,\dfrac{d\theta}{dt} = -\dfrac{60}{10000}(4) = -0.024$ and $\dfrac{d\theta}{dt} = -0.03$ radian per second.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq405", name: "Topic 4.5 Quiz: Solving Related Rates Problems", group: "Unit 4: Contextual Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
