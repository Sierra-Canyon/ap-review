// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq904-s1": { name: "A particle moving in the plane", label: "Free response", intro: String.raw`A particle moves in the $xy$-plane so that its position at time $t \ge 0$ is given by the vector below.`, sources: [{ title: "", blocks: [{ p: String.raw`$$\mathbf{r}(t) = \langle t^3 - 12t,\ 3t^2 - 2t^3 \rangle$$` }] }] },
};

const items = [
  { id: "bq904-001", type: "mcq", skill: "u9", topic: "9.4", calc: false, difficulty: "easy",
    question: String.raw`The position of a particle at time $t$ is $\mathbf{r}(t) = \langle - 2 t^{3} - 4 t^{2} + t, - 4 t^{3} - 3 t^{2} - 4 t\rangle$. What is the velocity vector at $t = 3$?`,
    choices: [String.raw`$\langle -77, -130\rangle$`, String.raw`$\langle -87, -147\rangle$`, String.raw`$\langle -130, -77\rangle$`, String.raw`$\langle -77, -147\rangle$`],
    why: [
      String.raw`$\mathbf{v}(t) = \mathbf{r}'(t) = \langle - 6 t^{2} - 8 t + 1, - 12 t^{2} - 6 t - 4\rangle$, so $\mathbf{v}(3) = \langle -77, -130\rangle$.`,
      String.raw`This is the position $\mathbf{r}(3)$. The velocity is the derivative of the position.`,
      String.raw`This swaps the components. The $x$-component of the velocity is $x'(t)$ and the $y$-component is $y'(t)$.`,
      String.raw`This differentiates only the first component. Both components of $\mathbf{r}(t)$ must be differentiated.`,
    ], answer: 0 },
  { id: "bq904-002", type: "mcq", skill: "u9", topic: "9.4", calc: false, difficulty: "moderate",
    question: String.raw`The position of a particle at time $t$ is $\mathbf{r}(t) = \langle 3 t + 3 \cos\left(2 t\right), 5 \ln\left(5 t + 1\right)\rangle$. What is the velocity vector at $t = 0$?`,
    choices: [String.raw`$\langle 3, 25\rangle$`, String.raw`$\langle 3, 5\rangle$`, String.raw`$\langle 3, 0\rangle$`, String.raw`$\langle 25, 3\rangle$`],
    why: [
      String.raw`$\mathbf{v}(t) = \langle 3 - 6 \sin\left(2 t\right), \dfrac{25}{5 t + 1}\rangle$, so $\mathbf{v}(0) = \langle 3, 25\rangle$.`,
      String.raw`This leaves out the chain rule factor $5$ in the $y$-component. The derivative of $5\ln(5t + 1)$ is $\dfrac{25}{5t + 1}$, which is $25$ at $t = 0$.`,
      String.raw`This is the position $\mathbf{r}(0)$. The velocity is the derivative of the position.`,
      String.raw`This swaps the components of the velocity.`,
    ], answer: 0 },
  { id: "bq904-003", type: "mcq", skill: "u9", topic: "9.4", calc: false, difficulty: "moderate",
    question: String.raw`The position of a particle at time $t$ is $\mathbf{r}(t) = \langle 2 t^{3} + 2 t^{2} + 4 t, 3 t^{2} + 5 t\rangle$. What is the speed of the particle at $t = -1$?`,
    choices: [String.raw`$\sqrt{37}$`, String.raw`$37$`, String.raw`$7$`, String.raw`$2 \sqrt{5}$`],
    why: [
      String.raw`$\mathbf{v}(-1) = \langle 6, -1\rangle$, so the speed is $\sqrt{\left(6\right)^{2} + \left(-1\right)^{2}} = \sqrt{37}$.`,
      String.raw`This is the sum of the squares of the components, without the square root.`,
      String.raw`This adds the absolute values of the components. The speed is the magnitude of the velocity vector, the square root of the sum of the squares.`,
      String.raw`This is the distance of the particle from the origin, the magnitude of the position vector, not the speed.`,
    ], answer: 0 },
  { id: "bq904-004", type: "mcq", skill: "u9", topic: "9.4", calc: false, difficulty: "moderate",
    question: String.raw`The position of a particle at time $t$ is $\mathbf{r}(t) = \langle t^{3} - 3 t, 5 e^{4 t}\rangle$ for $t > 0$. Which vector is the acceleration $\mathbf{a}(t)$?`,
    choices: [String.raw`$\langle 6 t, 80 e^{4 t}\rangle$`, String.raw`$\langle 3 t^{2} - 3, 20 e^{4 t}\rangle$`, String.raw`$\langle 6 t, 20 e^{4 t}\rangle$`, String.raw`$\langle 6, 320 e^{4 t}\rangle$`],
    why: [
      String.raw`Differentiating each component twice gives $\mathbf{a}(t) = \langle 6 t, 80 e^{4 t}\rangle$.`,
      String.raw`This is the velocity vector $\mathbf{r}'(t)$. The acceleration is the second derivative.`,
      String.raw`This has the factor $4$ once. Each differentiation of $e^{4t}$ multiplies by $4$, so the second derivative has the factor $16$.`,
      String.raw`This is the third derivative. The acceleration is the second derivative of the position.`,
    ], answer: 0 },
  { id: "bq904-005", type: "mcq", skill: "u9", topic: "9.4", calc: false, difficulty: "moderate",
    question: String.raw`The position of a particle at time $t$ is $\mathbf{r}(t) = \langle 3 t^{3} - 2 t^{2} + 2 t, t^{3} - t\rangle$. What is the magnitude of the acceleration vector at $t = 2$?`,
    choices: [String.raw`$4 \sqrt{73}$`, String.raw`$\sqrt{1021}$`, String.raw`$1168$`, String.raw`$44$`],
    why: [
      String.raw`$\mathbf{a}(t) = \langle 18 t - 4, 6 t\rangle$, so $\mathbf{a}(2) = \langle 32, 12\rangle$ and its magnitude is $\sqrt{\left(32\right)^{2} + \left(12\right)^{2}} = 4 \sqrt{73}$.`,
      String.raw`This is the speed, the magnitude of the velocity vector. The question asks for the magnitude of the acceleration.`,
      String.raw`This is the sum of the squares of the components, without the square root.`,
      String.raw`This adds the absolute values of the components of the acceleration instead of finding the magnitude.`,
    ], answer: 0 },
  { id: "bq904-006", type: "mcq", skill: "u9", topic: "9.4", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle\lim_{t \to 0} \left\langle \dfrac{1 - \cos(3t)}{t^{2}}, \dfrac{\ln(1 + 7t)}{t} \right\rangle$?`,
    choices: [String.raw`$\langle \frac{9}{2}, 7\rangle$`, String.raw`$\langle \frac{3}{2}, 7\rangle$`, String.raw`$\langle 9, 7\rangle$`, String.raw`$\langle \frac{9}{2}, 1\rangle$`],
    why: [
      String.raw`Applying L'Hospital's Rule twice gives $\displaystyle\lim_{t \to 0} \dfrac{1 - \cos(3t)}{t^{2}} = \dfrac{9}{2}$, and once gives $\displaystyle\lim_{t \to 0} \dfrac{\ln(1 + 7t)}{t} = 7$.`,
      String.raw`This uses the chain rule factor $3$ only once in the first limit. After one application of L'Hospital's Rule the limit is $\displaystyle\lim_{t \to 0} \dfrac{3\sin(3t)}{2t}$, and differentiating again brings in a second factor $3$, so the limit is $\dfrac{9}{2}$.`,
      String.raw`This leaves out the $2$ in the denominator. The second derivative of $t^{2}$ is $2$, so the limit is half of what this choice shows.`,
      String.raw`The first component is correct, but the second leaves out the chain rule factor $7$. The derivative of $\ln(1 + 7t)$ is $\dfrac{7}{1 + 7t}$, so the limit is $7$, not $1$.`,
    ], answer: 0 },
  { id: "bq904-f1a", type: "frq", skill: "u9", topic: "9.4", calc: false, set: "bq904-s1", part: "(a)",
    prompt: String.raw`Find the velocity vector and the acceleration vector of the particle at time $t = 1$.`,
    rows: [
      { name: "Velocity", earns: String.raw`$\mathbf{v}(1) = \langle -9, 0 \rangle$` },
      { name: "Acceleration", earns: String.raw`$\mathbf{a}(1) = \langle 6, -6 \rangle$` },
    ],
    solution: String.raw`$\mathbf{v}(t) = \langle 3t^2 - 12,\ 6t - 6t^2 \rangle$, so $\mathbf{v}(1) = \langle -9, 0 \rangle$. $\mathbf{a}(t) = \langle 6t,\ 6 - 12t \rangle$, so $\mathbf{a}(1) = \langle 6, -6 \rangle$.` },
  { id: "bq904-f1b", type: "frq", skill: "u9", topic: "9.4", calc: false, set: "bq904-s1", part: "(b)",
    prompt: String.raw`At what time $t > 0$ is the particle moving straight up or straight down? Justify your answer.`,
    rows: [
      { name: "Time with justification", earns: String.raw`$t = 2$, because $x'(t) = 3t^2 - 12 = 0$ at $t = 2$ and $y'(2) = -12 \ne 0$.` },
    ],
    solution: String.raw`The particle moves vertically when $x'(t) = 0$ and $y'(t) \ne 0$. $3t^2 - 12 = 0$ gives $t = 2$ for $t > 0$. At $t = 2$, $y'(2) = 12 - 24 = -12 \ne 0$. So the particle is moving straight down at $t = 2$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq904", name: "Topic 9.4 Quiz: Vector-Valued Functions and Derivatives", group: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
