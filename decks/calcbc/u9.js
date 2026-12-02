// AP Calculus BC review, Unit 9: free response (and multiple choice the generator does not cover), written for this course.
import { graph } from "../../plot.js";
export const sets = {
  "bc9r-s1": { name: "A particle in the plane", label: "Free response", intro: String.raw`A particle moves in the $xy$-plane so that its velocity vector for $0 \le t \le 4$ is given below. At time $t = 0$, the particle is at the point $(2, -1)$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$\mathbf{v}(t) = \left\langle t^2 - 4t + 2,\ 3\cos\left(\dfrac{t}{2}\right) \right\rangle$$` }] }] },
  "bc9r-s2": { name: "A curve defined by parametric equations", label: "Free response", intro: String.raw`A curve $C$ is defined by the parametric equations below, for $0 \le t \le 3$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$x(t) = t^2 - 2t \qquad y(t) = t^3 - 3t^2$$` }] }] },
  "bc9r-s3": { name: "A limacon and a circle", label: "Free response", intro: String.raw`The graphs of the polar curves $r = 3 + 2\cos\theta$ and $r = 2$ are shown. Let $R$ be the region that is inside the graph of $r = 3 + 2\cos\theta$ and outside the graph of $r = 2$.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-3, 6], y: [-4, 4], step: 1, width: 380, height: 300, xname: "x", yname: "y",
      paths: [{ x: (t) => (3 + 2 * Math.cos(t)) * Math.cos(t), y: (t) => (3 + 2 * Math.cos(t)) * Math.sin(t), from: 0, to: 2 * Math.PI },
              { x: (t) => 2 * Math.cos(t), y: (t) => 2 * Math.sin(t), from: 0, to: 2 * Math.PI, dash: true }],
      alt: "The curve r = 3 + 2 cos(theta) crosses the positive x-axis at (5, 0) and the negative x-axis at (-1, 0), and crosses the y-axis at (0, 3) and (0, -3). The circle r = 2 is centered at the origin and crosses the x-axis at (2, 0) and (-2, 0). The curve is inside the circle near the point (-1, 0) and outside the circle everywhere else. The two graphs intersect at two points to the left of the y-axis, where x = -1." }) }] }] },
};

export default [
  { id: "bc9r-f1a", type: "frq", skill: "u9", topic: "9.6", calc: true, set: "bc9r-s1", part: "(a)",
    prompt: String.raw`Find the speed of the particle and the acceleration vector of the particle at time $t = 2$.`,
    rows: [
      { name: "Speed", earns: String.raw`$\sqrt{(-2)^2 + \left(3\cos 1\right)^2} = 2.574$` },
      { name: "Acceleration", earns: String.raw`$\mathbf{a}(2) = \langle 0,\ -1.262 \rangle$` },
    ],
    solution: String.raw`$\mathbf{v}(2) = \langle -2,\ 3\cos 1 \rangle$, so the speed is $\sqrt{(-2)^2 + (3\cos 1)^2} = 2.574$. $\mathbf{a}(t) = \left\langle 2t - 4,\ -\dfrac{3}{2}\sin\left(\dfrac{t}{2}\right) \right\rangle$, so $\mathbf{a}(2) = \langle 0,\ -1.5\sin 1 \rangle = \langle 0,\ -1.262 \rangle$.` },
  { id: "bc9r-f1b", type: "frq", skill: "u9", topic: "9.5", calc: true, set: "bc9r-s1", part: "(b)",
    prompt: String.raw`Find the position of the particle at time $t = 3$.`,
    rows: [
      { name: "Integral expressions", earns: String.raw`$x(3) = 2 + \displaystyle\int_0^3 \left(t^2 - 4t + 2\right)dt$ and $y(3) = -1 + \displaystyle\int_0^3 3\cos\left(\dfrac{t}{2}\right)dt$` },
      { name: "Position", earns: String.raw`$(-1,\ 4.985)$` },
    ],
    solution: String.raw`$x(3) = 2 + \displaystyle\int_0^3 \left(t^2 - 4t + 2\right)dt = 2 + (9 - 18 + 6) = -1$. $y(3) = -1 + \displaystyle\int_0^3 3\cos\left(\dfrac{t}{2}\right)dt = -1 + 6\sin(1.5) = 4.985$. The particle is at $(-1,\ 4.985)$.` },
  { id: "bc9r-f1c", type: "frq", skill: "u9", topic: "9.6", calc: true, set: "bc9r-s1", part: "(c)",
    prompt: String.raw`Find the total distance the particle travels from $t = 0$ to $t = 3$.`,
    rows: [
      { name: "Integral", earns: String.raw`$\displaystyle\int_0^3 \sqrt{\left(t^2 - 4t + 2\right)^2 + \left(3\cos\left(\dfrac{t}{2}\right)\right)^2}\,dt$` },
      { name: "Answer", earns: String.raw`$7.711$` },
    ],
    solution: String.raw`The total distance is the integral of the speed, $\displaystyle\int_0^3 \sqrt{\left(t^2 - 4t + 2\right)^2 + \left(3\cos\left(\dfrac{t}{2}\right)\right)^2}\,dt = 7.711$.` },
  { id: "bc9r-f1d", type: "frq", skill: "u9", topic: "9.4", calc: true, set: "bc9r-s1", part: "(d)",
    prompt: String.raw`Find all times $t$ in $0 < t < 4$ at which the particle is moving straight up or straight down. Justify your answer.`,
    rows: [
      { name: "Equation", earns: String.raw`Sets $x'(t) = t^2 - 4t + 2 = 0$` },
      { name: "Times with justification", earns: String.raw`$t = 0.586$ and $t = 3.414$, and $y'(t) \ne 0$ at both times ($y'(0.586) = 2.872$ and $y'(3.414) = -0.408$).` },
    ],
    solution: String.raw`The particle moves vertically when $x'(t) = 0$ and $y'(t) \ne 0$. $t^2 - 4t + 2 = 0$ gives $t = 2 \pm \sqrt{2}$, which are $t = 0.586$ and $t = 3.414$, both in $0 < t < 4$. At these times $y'(t) = 3\cos\left(\dfrac{t}{2}\right)$ equals $2.872$ and $-0.408$, which are not $0$. So the particle moves vertically at $t = 0.586$ and $t = 3.414$.` },

  { id: "bc9r-f2a", type: "frq", skill: "u9", topic: "9.1", calc: false, set: "bc9r-s2", part: "(a)",
    prompt: String.raw`Find $\dfrac{dy}{dx}$ in terms of $t$. Then find the coordinates of each point on $C$ at which the tangent line is horizontal.`,
    rows: [
      { name: "Derivative", earns: String.raw`$\dfrac{dy}{dx} = \dfrac{3t^2 - 6t}{2t - 2} = \dfrac{3t(t - 2)}{2(t - 1)}$` },
      { name: "Points", earns: String.raw`$\dfrac{dy}{dt} = 0$ at $t = 0$ and $t = 2$, where $\dfrac{dx}{dt} \ne 0$, giving the points $(0, 0)$ and $(0, -4)$.` },
    ],
    solution: String.raw`$\dfrac{dx}{dt} = 2t - 2$ and $\dfrac{dy}{dt} = 3t^2 - 6t$, so $\dfrac{dy}{dx} = \dfrac{3t^2 - 6t}{2t - 2} = \dfrac{3t(t - 2)}{2(t - 1)}$. The tangent is horizontal where $\dfrac{dy}{dt} = 0$ and $\dfrac{dx}{dt} \ne 0$. $3t(t - 2) = 0$ gives $t = 0$ or $t = 2$, and $\dfrac{dx}{dt}$ is $-2$ and $2$ there. At $t = 0$ the point is $(0, 0)$. At $t = 2$ the point is $(0, -4)$.` },
  { id: "bc9r-f2b", type: "frq", skill: "u9", topic: "9.2", calc: false, set: "bc9r-s2", part: "(b)",
    prompt: String.raw`Find $\dfrac{d^2y}{dx^2}$ in terms of $t$.`,
    rows: [
      { name: "Derivative with respect to t", earns: String.raw`$\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right) = \dfrac{3(t^2 - 2t + 2)}{2(t - 1)^2}$` },
      { name: "Second derivative", earns: String.raw`$\dfrac{d^2y}{dx^2} = \dfrac{3(t^2 - 2t + 2)}{4(t - 1)^3}$` },
    ],
    solution: String.raw`Write $\dfrac{dy}{dx} = \dfrac{3}{2} \cdot \dfrac{t^2 - 2t}{t - 1}$. Then $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right) = \dfrac{3}{2} \cdot \dfrac{(2t - 2)(t - 1) - (t^2 - 2t)(1)}{(t - 1)^2} = \dfrac{3(t^2 - 2t + 2)}{2(t - 1)^2}$. Dividing by $\dfrac{dx}{dt} = 2(t - 1)$ gives $\dfrac{d^2y}{dx^2} = \dfrac{3(t^2 - 2t + 2)}{4(t - 1)^3}$.` },
  { id: "bc9r-f2c", type: "frq", skill: "u9", topic: "9.2", calc: false, set: "bc9r-s2", part: "(c)",
    prompt: String.raw`Determine whether the $y$-coordinate has a relative minimum, a relative maximum, or neither at the point $(0, -4)$. Give a reason for your answer.`,
    rows: [
      { name: "Conclusion with reason", earns: String.raw`At $t = 2$, $\dfrac{dy}{dx} = 0$ and $\dfrac{d^2y}{dx^2} = \dfrac{3}{2} > 0$, so the curve is concave up and $y$ has a relative minimum at $(0, -4)$.` },
    ],
    solution: String.raw`At $t = 2$, $\dfrac{dy}{dx} = 0$ and $\dfrac{d^2y}{dx^2} = \dfrac{3(4 - 4 + 2)}{4(1)^3} = \dfrac{3}{2}$. Because $\dfrac{d^2y}{dx^2} > 0$, the curve is concave up at $(0, -4)$, so $y$ has a relative minimum there.` },
  { id: "bc9r-f2d", type: "frq", skill: "u9", topic: "9.3", calc: false, set: "bc9r-s2", part: "(d)",
    prompt: String.raw`Write, but do not evaluate, an integral expression for the length of the portion of $C$ from $t = 0$ to $t = 2$.`,
    rows: [
      { name: "Integral", earns: String.raw`$\displaystyle\int_0^2 \sqrt{(2t - 2)^2 + (3t^2 - 6t)^2}\,dt$` },
    ],
    solution: String.raw`The length is $\displaystyle\int_0^2 \sqrt{\left(\dfrac{dx}{dt}\right)^2 + \left(\dfrac{dy}{dt}\right)^2}\,dt = \displaystyle\int_0^2 \sqrt{(2t - 2)^2 + (3t^2 - 6t)^2}\,dt$.` },

  { id: "bc9r-f3a", type: "frq", skill: "u9", topic: "9.9", calc: true, set: "bc9r-s3", part: "(a)",
    prompt: String.raw`Write an integral expression for the area of $R$.`,
    rows: [
      { name: "Limits and constant", earns: String.raw`$\dfrac{1}{2}\displaystyle\int_{-2\pi/3}^{2\pi/3}$, from $3 + 2\cos\theta = 2$, so $\cos\theta = -\dfrac{1}{2}$` },
      { name: "Integrand", earns: String.raw`$\left(3 + 2\cos\theta\right)^2 - 2^2$` },
    ],
    solution: String.raw`The graphs intersect where $3 + 2\cos\theta = 2$, so $\cos\theta = -\dfrac{1}{2}$ and $\theta = \pm\dfrac{2\pi}{3}$. For $-\dfrac{2\pi}{3} \le \theta \le \dfrac{2\pi}{3}$, $3 + 2\cos\theta \ge 2$. The area of $R$ is $\dfrac{1}{2}\displaystyle\int_{-2\pi/3}^{2\pi/3} \left[(3 + 2\cos\theta)^2 - 2^2\right]d\theta$.` },
  { id: "bc9r-f3b", type: "frq", skill: "u9", topic: "9.9", calc: true, set: "bc9r-s3", part: "(b)",
    prompt: String.raw`Find the area of $R$.`,
    rows: [
      { name: "Answer", earns: String.raw`$24.187$` },
    ],
    solution: String.raw`Evaluating the integral from part (a) gives an area of $\dfrac{11\sqrt{3}}{2} + \dfrac{14\pi}{3} = 24.187$.` },
  { id: "bc9r-f3c", type: "frq", skill: "u9", topic: "9.7", calc: true, set: "bc9r-s3", part: "(c)",
    prompt: String.raw`Find $\dfrac{dy}{dx}$ at the point on the curve $r = 3 + 2\cos\theta$ where $\theta = \dfrac{\pi}{2}$.`,
    rows: [
      { name: "Derivatives with respect to theta", earns: String.raw`$\dfrac{dy}{d\theta} = \dfrac{dr}{d\theta}\sin\theta + r\cos\theta = -2$ and $\dfrac{dx}{d\theta} = \dfrac{dr}{d\theta}\cos\theta - r\sin\theta = -3$ at $\theta = \dfrac{\pi}{2}$` },
      { name: "Slope", earns: String.raw`$\dfrac{dy}{dx} = \dfrac{2}{3}$` },
    ],
    solution: String.raw`With $\dfrac{dr}{d\theta} = -2\sin\theta$, $\dfrac{dy}{d\theta} = \dfrac{dr}{d\theta}\sin\theta + r\cos\theta$ and $\dfrac{dx}{d\theta} = \dfrac{dr}{d\theta}\cos\theta - r\sin\theta$. At $\theta = \dfrac{\pi}{2}$, $r = 3$ and $\dfrac{dr}{d\theta} = -2$, so $\dfrac{dy}{d\theta} = -2(1) + 3(0) = -2$ and $\dfrac{dx}{d\theta} = -2(0) - 3(1) = -3$. Then $\dfrac{dy}{dx} = \dfrac{-2}{-3} = \dfrac{2}{3}$.` },
];
