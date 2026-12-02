// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq905-s1": { name: "Velocity and position from acceleration", label: "Free response", intro: String.raw`A particle moves in the $xy$-plane for $t \ge 0$. Its acceleration vector is given below. At time $t = 0$, its velocity is $\langle 1, -2 \rangle$ and its position is $(0, 3)$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$\mathbf{a}(t) = \langle 2t,\ 4\cos(2t) \rangle$$` }] }] },
};

const items = [
  { id: "bq905-001", type: "mcq", skill: "u9", topic: "9.5", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle\int_{1}^{3} \langle 4 t^{3} + t^{2} - t - 3, - t^{2} + 6 t + 1\rangle\,dt$?`,
    choices: [String.raw`$\langle \frac{236}{3}, \frac{52}{3}\rangle$`, String.raw`$\langle \frac{153}{2}, 21\rangle$`, String.raw`$\langle 100, -4\rangle$`, String.raw`$\langle 332, 24\rangle$`],
    why: [
      String.raw`Integrate each component: $\displaystyle\int_{1}^{3} \left(4 t^{3} + t^{2} - t - 3\right)dt = \dfrac{236}{3}$ and $\displaystyle\int_{1}^{3} \left(- t^{2} + 6 t + 1\right)dt = \dfrac{52}{3}$.`,
      String.raw`This evaluates the antiderivatives at the upper limit $3$ only. The values at $1$ must be subtracted.`,
      String.raw`This differentiates each component and evaluates the change in the derivative, instead of integrating.`,
      String.raw`This raises each power by one without dividing by the new exponent.`,
    ], answer: 0 },
  { id: "bq905-002", type: "mcq", skill: "u9", topic: "9.5", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle\int_{0}^{\frac{\pi}{6}} \langle 4 \cos\left(2 t\right), 5 \cos\left(2 t\right)\rangle\,dt$?`,
    choices: [String.raw`$\langle \sqrt{3}, \frac{5 \sqrt{3}}{4}\rangle$`, String.raw`$\langle 2 \sqrt{3}, \frac{5 \sqrt{3}}{2}\rangle$`, String.raw`$\langle - \sqrt{3}, - \frac{5 \sqrt{3}}{4}\rangle$`, String.raw`$\langle - 4 \sqrt{3}, - 5 \sqrt{3}\rangle$`],
    why: [
      String.raw`$\displaystyle\int 4 \cos\left(2 t\right)\,dt = 2 \sin\left(2 t\right)$ and $\displaystyle\int 5 \cos\left(2 t\right)\,dt = \dfrac{5 \sin\left(2 t\right)}{2}$. Evaluating from $0$ to $\dfrac{\pi}{6}$ gives $\langle \sqrt{3}, \dfrac{5 \sqrt{3}}{4}\rangle$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$ in each antiderivative. The derivative of $2t$ is $2$, so the antiderivative of $\sin(2t)$ or $\cos(2t)$ is divided by $2$.`,
      String.raw`This has the wrong sign on each antiderivative. The antiderivative of $\sin$ is $-\cos$ and the antiderivative of $\cos$ is $\sin$.`,
      String.raw`This differentiates each component instead of integrating it.`,
    ], answer: 0 },
  { id: "bq905-003", type: "mcq", skill: "u9", topic: "9.5", calc: false, difficulty: "moderate",
    question: String.raw`A particle moves in the plane with velocity vector $\mathbf{v}(t) = \langle - t - 2, - 3 t - 3\rangle$ for $t \ge 0$. At $t = 0$ the particle is at the point $(1, 1)$. What is the position of the particle at $t = 2$?`,
    choices: [String.raw`$\langle -5, -11\rangle$`, String.raw`$\langle -6, -12\rangle$`, String.raw`$\langle -4, -9\rangle$`, String.raw`$\langle -5, -12\rangle$`],
    why: [
      String.raw`$\mathbf{r}(2) = \mathbf{r}(0) + \displaystyle\int_0^{2} \mathbf{v}(t)\,dt = \langle 1, 1 \rangle + \langle -6, -12\rangle = \langle -5, -11\rangle$.`,
      String.raw`This is the displacement $\displaystyle\int_0^{2} \mathbf{v}(t)\,dt$. The initial position $\langle 1, 1 \rangle$ must be added.`,
      String.raw`This is the velocity $\mathbf{v}(2)$, not the position. The position comes from integrating the velocity.`,
      String.raw`This adds the initial position to the $x$-coordinate only. Both coordinates need the initial value.`,
    ], answer: 0 },
  { id: "bq905-004", type: "mcq", skill: "u9", topic: "9.5", calc: false, difficulty: "moderate",
    question: String.raw`A particle moves in the plane with velocity $\mathbf{v}(t) = \langle 4 t - 4, 2 e^{t}\rangle$. At $t = 0$ the particle is at the point $(-4, 4)$. Which vector is the position $\mathbf{r}(t)$?`,
    choices: [String.raw`$\langle 2 t^{2} - 4 t - 4, 2 e^{t} + 2\rangle$`, String.raw`$\langle 2 t^{2} - 4 t, 2 e^{t} - 2\rangle$`, String.raw`$\langle 2 t^{2} - 4 t, 2 e^{t}\rangle$`, String.raw`$\langle 2 t^{2} - 4 t + 4, 2 e^{t} - 6\rangle$`],
    why: [
      String.raw`Integrating gives $\mathbf{r}(t) = \langle 2 t^{2} - 4 t, 2 e^{t}\rangle + \mathbf{C}$. The condition $\mathbf{r}(0) = \langle -4, 4 \rangle$ fixes the constant vector, so $\mathbf{r}(t) = \langle 2 t^{2} - 4 t - 4, 2 e^{t} + 2\rangle$.`,
      String.raw`This is $\displaystyle\int_0^{t} \mathbf{v}(s)\,ds$ and leaves out the initial position.`,
      String.raw`This drops the constant of integration. The initial position determines it.`,
      String.raw`This adds the initial $x$-coordinate to the $y$-component and the initial $y$-coordinate to the $x$-component.`,
    ], answer: 0 },
  { id: "bq905-005", type: "mcq", skill: "u9", topic: "9.5", calc: false, difficulty: "difficult",
    question: String.raw`A particle moves in the plane with acceleration $\mathbf{a}(t) = \langle 1 - 2 t, 2 t\rangle$. At $t = 0$, its velocity is $\langle 1, -4 \rangle$ and its position is $(5, 1)$. What is the position of the particle at $t = 1$?`,
    choices: [String.raw`$\langle \frac{37}{6}, - \frac{8}{3}\rangle$`, String.raw`$\langle \frac{31}{6}, \frac{4}{3}\rangle$`, String.raw`$\langle \frac{7}{6}, - \frac{11}{3}\rangle$`, String.raw`$\langle 1, -3\rangle$`],
    why: [
      String.raw`Integrating once gives $\mathbf{v}(t) = \langle - t^{2} + t + 1, t^{2} - 4\rangle$, and integrating again gives $\mathbf{r}(t) = \langle - \dfrac{t^{3}}{3} + \dfrac{t^{2}}{2} + t + 5, \dfrac{t^{3}}{3} - 4 t + 1\rangle$. At $t = 1$ this is $\langle \dfrac{37}{6}, - \dfrac{8}{3}\rangle$.`,
      String.raw`This leaves out the initial velocity when integrating the acceleration. The velocity is $\mathbf{v}(0) + \displaystyle\int_0^{t} \mathbf{a}(s)\,ds$.`,
      String.raw`This leaves out the initial position in the final step.`,
      String.raw`This is the velocity $\mathbf{v}(1)$ after one integration. The position needs a second integration.`,
    ], answer: 0 },
  { id: "bq905-006", type: "mcq", skill: "u9", topic: "9.5", calc: false, difficulty: "moderate",
    question: String.raw`The velocity vector of a particle is $\mathbf{v}(t) = \langle 3 t^{2} + 2 t, 4 - t\rangle$. What is the average velocity vector of the particle on the interval $2 \le t \le 6$?`,
    choices: [String.raw`$\langle 60, 0\rangle$`, String.raw`$\langle 240, 0\rangle$`, String.raw`$\langle 68, 0\rangle$`, String.raw`$\langle 40, 0\rangle$`],
    why: [
      String.raw`The average velocity is $\dfrac{1}{6 - 2}\displaystyle\int_{2}^{6} \mathbf{v}(t)\,dt = \dfrac{1}{4}\langle 240, 0\rangle = \langle 60, 0\rangle$.`,
      String.raw`This is the integral of $\mathbf{v}$, the displacement, without dividing by the length of the interval, $4$.`,
      String.raw`This averages the velocities at the endpoints, $\dfrac{\mathbf{v}(2) + \mathbf{v}(6)}{2}$. The average velocity comes from the integral.`,
      String.raw`This divides by $6$, the upper limit, instead of by the length $4$ of the interval.`,
    ], answer: 0 },
  { id: "bq905-f1a", type: "frq", skill: "u9", topic: "9.5", calc: false, set: "bq905-s1", part: "(a)",
    prompt: String.raw`Find the velocity vector $\mathbf{v}(t)$ of the particle.`,
    rows: [
      { name: "Velocity vector", earns: String.raw`$\mathbf{v}(t) = \langle t^2 + 1,\ 2\sin(2t) - 2 \rangle$, with the constants found from $\mathbf{v}(0) = \langle 1, -2 \rangle$` },
    ],
    solution: String.raw`Integrating each component, $v_x(t) = t^2 + C_1$ and $v_y(t) = 2\sin(2t) + C_2$. From $\mathbf{v}(0) = \langle 1, -2 \rangle$, $C_1 = 1$ and $C_2 = -2$. So $\mathbf{v}(t) = \langle t^2 + 1,\ 2\sin(2t) - 2 \rangle$.` },
  { id: "bq905-f1b", type: "frq", skill: "u9", topic: "9.5", calc: false, set: "bq905-s1", part: "(b)",
    prompt: String.raw`Find the position vector $\mathbf{r}(t)$ of the particle.`,
    rows: [
      { name: "Antiderivatives", earns: String.raw`$x(t) = \dfrac{t^3}{3} + t + C_3$ and $y(t) = -\cos(2t) - 2t + C_4$` },
      { name: "Position vector", earns: String.raw`Uses $\mathbf{r}(0) = \langle 0, 3 \rangle$ to get $\mathbf{r}(t) = \left\langle \dfrac{t^3}{3} + t,\ 4 - \cos(2t) - 2t \right\rangle$` },
    ],
    solution: String.raw`Integrating $\mathbf{v}(t)$, $x(t) = \dfrac{t^3}{3} + t + C_3$ and $y(t) = -\cos(2t) - 2t + C_4$. From $x(0) = 0$, $C_3 = 0$. From $y(0) = -1 + C_4 = 3$, $C_4 = 4$. So $\mathbf{r}(t) = \left\langle \dfrac{t^3}{3} + t,\ 4 - \cos(2t) - 2t \right\rangle$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq905", name: "Topic 9.5 Quiz: Integrating Vector-Valued Functions", group: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
