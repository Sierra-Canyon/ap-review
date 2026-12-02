// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq802-s1": { name: "A particle on the x-axis", label: "Free response", intro: String.raw`A particle moves along the $x$-axis for $0 \le t \le 9$ with acceleration $a(t) = 6t - 30$. At time $t = 0$, the velocity of the particle is $48$ and its position is $x = 5$.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator may not be used on any part.` }] }] },
};

const items = [
  { id: "bq802-001", type: "mcq", skill: "u8", topic: "8.2", calc: false, difficulty: "easy",
    question: String.raw`A particle moves along the $x$-axis with velocity $v(t) = 3 t^{2} - 4 t - 5$. At time $t = 0$, the particle is at $x = 7$. What is the position of the particle at time $t = 3$?`,
    choices: [String.raw`$1$`, String.raw`$-6$`, String.raw`$-13$`, String.raw`$17$`],
    why: [
      String.raw`$x(3) = x(0) + \displaystyle\int_0^{3} v(t)\,dt = 7 + \Big[t^{3} - 2 t^{2} - 5 t\Big]_0^{3} = 7 - 6 = 1$.`,
      String.raw`This is the displacement, $\displaystyle\int_0^{3} v(t)\,dt = -6$. The starting position $x(0) = 7$ must be added.`,
      String.raw`This subtracts the starting position. The position is $x(0) + \displaystyle\int_0^{3} v(t)\,dt$.`,
      String.raw`This adds the velocity at $t = 3$, $v(3) = 10$, to the starting position instead of adding the integral of the velocity.`,
    ], answer: 0 },
  { id: "bq802-002", type: "mcq", skill: "u8", topic: "8.2", calc: false, difficulty: "moderate",
    question: String.raw`A particle moves along the $x$-axis with velocity $v(t) = 3 t^{2} - 2$. At time $t = 1$, the particle is at $x = -1$. What is the position of the particle at time $t = 3$?`,
    choices: [String.raw`$21$`, String.raw`$20$`, String.raw`$22$`, String.raw`$-23$`],
    why: [
      String.raw`The known position is at $t = 1$, so $x(3) = x(1) + \displaystyle\int_1^{3} v(t)\,dt = -1 + \Big[t^{3} - 2 t\Big]_1^{3} = -1 + 22 = 21$.`,
      String.raw`This integrates from $t = 0$, as if the particle were at $x = -1$ at $t = 0$. The given position is at $t = 1$, so the integral starts at $t = 1$.`,
      String.raw`This is the displacement from $t = 1$ to $t = 3$, without adding the position $x(1) = -1$.`,
      String.raw`This subtracts the displacement from $x(1)$. The position is $x(1)$ plus the integral of the velocity.`,
    ], answer: 0 },
  { id: "bq802-003", type: "mcq", skill: "u8", topic: "8.2", calc: false, difficulty: "difficult",
    question: String.raw`A particle moves along a line with velocity $v(t) = 3 t^{2} - 15 t + 12$. What is the total distance the particle travels from $t = 0$ to $t = 3$?`,
    choices: [String.raw`$\frac{31}{2}$`, String.raw`$- \frac{9}{2}$`, String.raw`$\frac{11}{2}$`, String.raw`$10$`],
    why: [
      String.raw`$v(t) = 3(t - 1)(t - 4)$ is positive on $0 < t < 1$ and negative on $1 < t < 3$. $\displaystyle\int_0^{1} v(t)\,dt = \frac{11}{2}$ and $\displaystyle\int_{1}^{3} v(t)\,dt = -10$, so the total distance is $\frac{11}{2} + 10 = \frac{31}{2}$.`,
      String.raw`This is the displacement, $\displaystyle\int_0^{3} v(t)\,dt$. The particle turns around at $t = 1$, so the motion to the left must be added as a positive distance.`,
      String.raw`This is the distance traveled before the particle turns around at $t = 1$. It leaves out the motion on $1 < t < 3$.`,
      String.raw`This is the distance traveled after the particle turns around at $t = 1$ only. It leaves out the motion on $0 < t < 1$.`,
    ], answer: 0 },
  { id: "bq802-004", type: "mcq", skill: "u8", topic: "8.2", calc: false, difficulty: "difficult",
    question: String.raw`A particle moves along the $x$-axis with acceleration $a(t) = 6 t + 4$. At time $t = 0$, its velocity is $-5$ and its position is $x = -1$. What is the position of the particle at time $t = 3$?`,
    choices: [String.raw`$29$`, String.raw`$44$`, String.raw`$30$`, String.raw`$34$`],
    why: [
      String.raw`$v(t) = -5 + \displaystyle\int_0^t a(s)\,ds = 3 t^{2} + 4 t - 5$. Then $x(3) = -1 + \displaystyle\int_0^{3} \left(3 t^{2} + 4 t - 5\right)dt = -1 + 30 = 29$.`,
      String.raw`This leaves out the initial velocity $-5$ when finding $v(t)$, so the term $-5t$ is missing from the position.`,
      String.raw`This is the displacement from $t = 0$ to $t = 3$. It leaves out the starting position $x(0) = -1$.`,
      String.raw`This is the velocity at $t = 3$, $v(3)$. The acceleration must be integrated twice to reach position.`,
    ], answer: 0 },
  { id: "bq802-005", type: "mcq", skill: "u8", topic: "8.2", calc: false, difficulty: "difficult",
    question: String.raw`A cart moves along a straight track with velocity $v(t) = 16 - 4\sqrt{t}$ meters per second, starting at $t = 0$. How many meters does the cart travel before it first comes to a stop?`,
    choices: [String.raw`$\frac{256}{3}$`, String.raw`$\frac{128}{3}$`, String.raw`$256$`, String.raw`$128$`],
    why: [
      String.raw`The cart stops when $16 - 4\sqrt{t} = 0$, so $\sqrt{t} = 4$ and $t = 16$. The velocity is positive before then, so the distance is $\displaystyle\int_0^{16} \left(16 - 4\sqrt{t}\right)dt = \Big[16t - \frac{8}{3}t^{3/2}\Big]_0^{16} = \frac{256}{3}$.`,
      String.raw`This stops the integral at $t = 4$, the value of $\sqrt{t}$, not of $t$. The cart stops at $t = 16$.`,
      String.raw`This is $16 \cdot 16$, which treats the velocity as constant at its starting value of $16$.`,
      String.raw`This is the average of the starting and final velocities times the time, $\dfrac{16 + 0}{2} \cdot 16$. That works only when the velocity decreases linearly, and $\sqrt{t}$ is not linear.`,
    ], answer: 0 },
  { id: "bq802-006", type: "mcq", skill: "u8", topic: "8.2", calc: false, difficulty: "easy",
    question: String.raw`A particle moves along a line with velocity $v(t)$ and acceleration $a(t)$ at time $t$ seconds. Which of the following is the meaning of $\dfrac{1}{10}\displaystyle\int_0^{10} v(t)\,dt$?`,
    choices: [String.raw`The particle's average velocity from $t = 0$ to $t = 10$.`, String.raw`The total distance the particle travels from $t = 0$ to $t = 10$.`, String.raw`The change in the particle's position from $t = 0$ to $t = 10$.`, String.raw`The change in the particle's velocity from $t = 0$ to $t = 10$.`],
    why: [
      String.raw`Dividing the displacement $\displaystyle\int v(t)\,dt$ by the length of the time interval gives the average velocity.`,
      String.raw`This is $\displaystyle\int \left|v(t)\right|dt$, which counts motion in both directions as positive.`,
      String.raw`This is $\displaystyle\int v(t)\,dt$, the net change in position, where motion to the left counts as negative.`,
      String.raw`This is $\displaystyle\int a(t)\,dt$. Acceleration is the rate of change of velocity, so its integral is a change in velocity.`,
    ], answer: 0 },
  { id: "bq802-f1a", type: "frq", skill: "u8", topic: "8.2", calc: false, set: "bq802-s1", part: "(a)", prompt: String.raw`Find the velocity $v(t)$ of the particle.`,
    rows: [{ name: "Velocity", earns: String.raw`$v(t) = 3t^2 - 30t + 48$` }],
    solution: String.raw`$v(t) = v(0) + \displaystyle\int_0^t a(s)\,ds = 48 + \left(3t^2 - 30t\right) = 3t^2 - 30t + 48$.` },
  { id: "bq802-f1b", type: "frq", skill: "u8", topic: "8.2", calc: false, set: "bq802-s1", part: "(b)", prompt: String.raw`Find the position of the particle at time $t = 9$.`,
    rows: [{ name: "Position at $t = 9$", earns: String.raw`$x(9) = 5 + \displaystyle\int_0^9 v(t)\,dt = -49$` }],
    solution: String.raw`$x(9) = x(0) + \displaystyle\int_0^9 \left(3t^2 - 30t + 48\right)dt = 5 + \Big[t^3 - 15t^2 + 48t\Big]_0^9 = 5 + (729 - 1215 + 432) = -49$.` },
  { id: "bq802-f1c", type: "frq", skill: "u8", topic: "8.2", calc: false, set: "bq802-s1", part: "(c)", prompt: String.raw`Find the total distance the particle travels from time $t = 0$ to time $t = 9$.`,
    rows: [{ name: "Integral of the speed split where $v$ changes sign", earns: String.raw`$v(t) = 3(t - 2)(t - 8)$ changes sign at $t = 2$ and $t = 8$, so the distance is $\displaystyle\int_0^9 |v(t)|\,dt$, split at $2$ and $8$` }, { name: "Answer", earns: String.raw`$162$` }],
    solution: String.raw`Since $v(t) = 3(t - 2)(t - 8)$, $v > 0$ on $[0, 2)$, $v < 0$ on $(2, 8)$, and $v > 0$ on $(8, 9]$. With $\displaystyle\int v\,dt = t^3 - 15t^2 + 48t$, the total distance is $\displaystyle\int_0^2 v\,dt - \int_2^8 v\,dt + \int_8^9 v\,dt = 44 + 108 + 10 = 162$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq802", name: "Topic 8.2 Quiz: Motion Using Integrals", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
