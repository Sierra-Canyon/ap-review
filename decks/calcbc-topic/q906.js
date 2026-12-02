// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq906-s1": { name: "Speed and distance of a particle", label: "Free response", intro: String.raw`A particle moves in the $xy$-plane for $0 \le t \le 3$. Its velocity vector is given below.`, sources: [{ title: "", blocks: [{ p: String.raw`$$\mathbf{v}(t) = \langle 5 - t^2,\ 2\ln(t + 1) \rangle$$` }] }] },
};

const items = [
  { id: "bq906-001", type: "mcq", skill: "u9", topic: "9.6", calc: false, difficulty: "easy",
    question: String.raw`A particle moves in the plane with velocity vector $\mathbf{v}(t) = \langle t^{2} - 3 t - 4, - 3 t^{2} + 2 t + 4\rangle$. What is the speed of the particle at $t = 1$?`,
    choices: [String.raw`$3 \sqrt{5}$`, String.raw`$45$`, String.raw`$9$`, String.raw`$\sqrt{17}$`],
    why: [
      String.raw`$\mathbf{v}(1) = \langle -6, 3\rangle$, so the speed is $\sqrt{\left(-6\right)^{2} + \left(3\right)^{2}} = 3 \sqrt{5}$.`,
      String.raw`This is the sum of the squares of the components, without the square root.`,
      String.raw`This adds the absolute values of the components. Speed is the magnitude of the velocity vector.`,
      String.raw`This is the magnitude of the acceleration vector $\mathbf{a}(t) = \mathbf{v}'(t)$, not the speed.`,
    ], answer: 0 },
  { id: "bq906-002", type: "mcq", skill: "u9", topic: "9.6", calc: true, difficulty: "moderate",
    question: String.raw`A particle moves in the plane with velocity $\mathbf{v}(t) = \left\langle \sqrt{t} + 1, \cos t \right\rangle$ for $0 \le t \le 4$. To three decimal places, what is the total distance the particle travels from $t = 0$ to $t = 4$?`,
    choices: [String.raw`$9.822$`, String.raw`$9.364$`, String.raw`$12.090$`, String.raw`$24.914$`],
    why: [
      String.raw`The distance traveled is $\displaystyle\int_0^{4} \sqrt{\left(\sqrt{t} + 1\right)^{2} + \left(\cos t\right)^{2}}\,dt = 9.822$ by calculator.`,
      String.raw`This is the magnitude of the displacement, $\left\|\displaystyle\int_0^{4} \mathbf{v}(t)\,dt\right\|$, the straight-line distance from the start to the end. The distance traveled is the integral of the speed.`,
      String.raw`This integrates $\left|v_{x}\right| + \left|v_{y}\right|$. The speed is the square root of the sum of the squares.`,
      String.raw`This integrates the sum of the squares without the square root.`,
    ], answer: 0 },
  { id: "bq906-003", type: "mcq", skill: "u9", topic: "9.6", calc: true, difficulty: "moderate",
    question: String.raw`A particle moves in the plane with velocity $\mathbf{v}(t) = \left\langle \sqrt{t} + 1, \cos t \right\rangle$. To three decimal places, what is the speed of the particle at $t = 2$?`,
    choices: [String.raw`$2.450$`, String.raw`$6.002$`, String.raw`$2.830$`, String.raw`$0.976$`],
    why: [
      String.raw`$\mathbf{v}(2) = \langle 2.414, -0.416 \rangle$, so the speed is $\sqrt{\left(2.414\right)^{2} + \left(-0.416\right)^{2}} = 2.450$.`,
      String.raw`This is the sum of the squares of the components, without the square root.`,
      String.raw`This adds the absolute values of the components. Speed is the magnitude of the velocity vector.`,
      String.raw`This is the magnitude of the acceleration vector, not the speed.`,
    ], answer: 0 },
  { id: "bq906-004", type: "mcq", skill: "u9", topic: "9.6", calc: true, difficulty: "difficult",
    question: String.raw`A particle moves in the plane with velocity $\mathbf{v}(t) = \left\langle \sqrt{t} + 1, \cos t \right\rangle$ for $t \ge 0$. At $t = 0$ the particle is at $(1, 4)$. To three decimal places, how far is the particle from the origin at $t = 1$?`,
    choices: [String.raw`$5.527$`, String.raw`$1.867$`, String.raw`$2.072$`, String.raw`$5.958$`],
    why: [
      String.raw`The position at $t = 1$ is $\langle 1 + 1.667, 4 + 0.841 \rangle$ (with the integrals found by calculator), so the distance from the origin is $5.527$.`,
      String.raw`This is the magnitude of the displacement. It leaves out the starting point.`,
      String.raw`This is the speed at $t = 1$, not the distance from the origin.`,
      String.raw`This swaps the integrals between the coordinates.`,
    ], answer: 0 },
  { id: "bq906-005", type: "mcq", skill: "u9", topic: "9.6", calc: false, difficulty: "moderate",
    question: String.raw`The position of a particle at time $t$ is $\mathbf{r}(t) = \langle 5 t^{2} - t, 5 t^{2} + 2 t\rangle$. What is the average velocity vector of the particle from $t = 1$ to $t = 5$?`,
    choices: [String.raw`$\langle 29, 32\rangle$`, String.raw`$\langle 116, 128\rangle$`, String.raw`$\langle 32, 29\rangle$`, String.raw`$\sqrt{1865}$`],
    why: [
      String.raw`The average velocity is $\dfrac{\mathbf{r}(5) - \mathbf{r}(1)}{5 - 1} = \dfrac{\langle 120, 135\rangle - \langle 4, 7\rangle}{4} = \langle 29, 32\rangle$.`,
      String.raw`This is the displacement $\mathbf{r}(5) - \mathbf{r}(1)$ without dividing by the elapsed time $4$.`,
      String.raw`This swaps the components of the average velocity.`,
      String.raw`This is the magnitude of the average velocity, a number, not the vector.`,
    ], answer: 0 },
  { id: "bq906-006", type: "mcq", skill: "u9", topic: "9.6", calc: false, difficulty: "difficult",
    question: String.raw`The position of a particle at time $t$ is $\mathbf{r}(t) = \langle t^{3} - 2 t^{2} - t, 2 t^{3} - 3 t^{2} - 3 t\rangle$. At which time is the speed of the particle decreasing?`,
    choices: [String.raw`$t = 1$`, String.raw`$t = 3$`, String.raw`$t = 5$`, String.raw`$t = 6$`],
    why: [
      String.raw`At $t = 1$, $\mathbf{v} = \langle -2, -3\rangle$ and $\mathbf{a} = \langle 2, 6\rangle$, so $\mathbf{v} \cdot \mathbf{a} = -22$, which is negative, so the speed is decreasing.`,
      String.raw`At $t = 3$, $\mathbf{v} = \langle 14, 33\rangle$ and $\mathbf{a} = \langle 14, 30\rangle$, so $\mathbf{v} \cdot \mathbf{a} = 1186$, which is positive, so the speed is increasing.`,
      String.raw`At $t = 5$, $\mathbf{v} = \langle 54, 117\rangle$ and $\mathbf{a} = \langle 26, 54\rangle$, so $\mathbf{v} \cdot \mathbf{a} = 7722$, which is positive, so the speed is increasing.`,
      String.raw`At $t = 6$, $\mathbf{v} = \langle 83, 177\rangle$ and $\mathbf{a} = \langle 32, 66\rangle$, so $\mathbf{v} \cdot \mathbf{a} = 14338$, which is positive, so the speed is increasing.`,
    ], answer: 0 },
  { id: "bq906-f1a", type: "frq", skill: "u9", topic: "9.6", calc: true, set: "bq906-s1", part: "(a)",
    prompt: String.raw`Find the speed of the particle at time $t = 2$.`,
    rows: [
      { name: "Speed", earns: String.raw`$\sqrt{1^2 + (2\ln 3)^2} = 2.414$` },
    ],
    solution: String.raw`$\mathbf{v}(2) = \langle 1,\ 2\ln 3 \rangle$, so the speed is $\sqrt{1^2 + (2\ln 3)^2} = 2.414$.` },
  { id: "bq906-f1b", type: "frq", skill: "u9", topic: "9.6", calc: true, set: "bq906-s1", part: "(b)",
    prompt: String.raw`Is the speed of the particle increasing or decreasing at time $t = 2$? Give a reason for your answer.`,
    rows: [
      { name: "Decreasing with reason", earns: String.raw`$\mathbf{a}(2) = \left\langle -4, \dfrac{2}{3} \right\rangle$ and $v_x(2)\,a_x(2) + v_y(2)\,a_y(2) = -2.535 < 0$, so the speed is decreasing.` },
    ],
    solution: String.raw`$\mathbf{a}(t) = \left\langle -2t,\ \dfrac{2}{t + 1} \right\rangle$, so $\mathbf{a}(2) = \left\langle -4, \dfrac{2}{3} \right\rangle$. Then $\mathbf{v}(2) \cdot \mathbf{a}(2) = (1)(-4) + (2\ln 3)\left(\dfrac{2}{3}\right) = -2.535$. The velocity and acceleration vectors have a negative dot product, so the speed is decreasing at $t = 2$.` },
  { id: "bq906-f1c", type: "frq", skill: "u9", topic: "9.6", calc: true, set: "bq906-s1", part: "(c)",
    prompt: String.raw`Find the total distance the particle travels from $t = 0$ to $t = 3$.`,
    rows: [
      { name: "Integral", earns: String.raw`$\displaystyle\int_0^3 \sqrt{(5 - t^2)^2 + \left(2\ln(t + 1)\right)^2}\,dt$` },
      { name: "Answer", earns: String.raw`$11.143$` },
    ],
    solution: String.raw`The total distance is the integral of the speed: $\displaystyle\int_0^3 \sqrt{(5 - t^2)^2 + \left(2\ln(t + 1)\right)^2}\,dt = 11.143$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq906", name: "Topic 9.6 Quiz: Motion with Parametric and Vector Functions", group: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
