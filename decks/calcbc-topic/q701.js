// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq701-s1": { name: "Water in a tank", label: "Free response", intro: String.raw`Water flows into a tank at a constant rate of $30$ gallons per minute. Water leaves the tank at a rate proportional to the square root of the volume $V$, in gallons, of water in the tank. Time $t$ is measured in minutes. When $V = 100$, water is leaving the tank at a rate of $20$ gallons per minute.`, sources: [{ title: "", blocks: [{ p: String.raw`Let $k$ be the constant of proportionality for the rate at which water leaves the tank.` }] }] },
};

const items = [
  { id: "bq701-001", type: "mcq", skill: "u7", topic: "7.1", calc: false, difficulty: "moderate",
    question: String.raw`The rate of change of $y$ with respect to $x$ is inversely proportional to $y$. Which differential equation models this, where $k$ is a constant?`,
    choices: [String.raw`$\frac{dy}{dx} = \frac{k}{y}$`, String.raw`$\frac{dy}{dx} = ky$`, String.raw`$\frac{dy}{dx} = \frac{k}{x}$`, String.raw`$y = \frac{k}{x}$`],
    why: [
      String.raw`Inversely proportional to $y$ means a constant divided by $y$, so $\dfrac{dy}{dx} = \dfrac{k}{y}$.`,
      String.raw`This is directly proportional to $y$. Inversely proportional means a constant divided by $y$.`,
      String.raw`The rate depends on $y$, not on $x$.`,
      String.raw`This gives $y$ itself, not its rate of change, and it uses $x$ instead of $y$.`,
    ], answer: 0 },
  { id: "bq701-m1", type: "mcq", skill: "u7", topic: "7.1", calc: false, difficulty: "easy", question: String.raw`The rate of change of $y$ with respect to $x$ is equal to the sum of $x$ and the square of $y$. Which differential equation models this?`,
    choices: [String.raw`$\dfrac{dy}{dx} = x + y^2$`, String.raw`$\dfrac{dy}{dx} = (x + y)^2$`, String.raw`$\dfrac{dy}{dx} = x^2 + y$`, String.raw`$\dfrac{dy}{dx} = xy^2$`],
    why: [String.raw`The sum of $x$ and $y^2$ is $x + y^2$, and the rate of change is $\dfrac{dy}{dx}$.`, String.raw`This squares the whole sum instead of squaring only $y$.`, String.raw`This squares $x$ instead of $y$.`, String.raw`This multiplies $x$ and $y^2$ instead of adding them.`], answer: 0 },
  { id: "bq701-m2", type: "mcq", skill: "u7", topic: "7.1", calc: false, difficulty: "easy", question: String.raw`The rate of change of $y$ with respect to $x$ is proportional to the product of $x$ and $y$. Which differential equation models this, where $k$ is a constant?`,
    choices: [String.raw`$\dfrac{dy}{dx} = kxy$`, String.raw`$\dfrac{dy}{dx} = k(x + y)$`, String.raw`$\dfrac{dy}{dx} = \dfrac{kx}{y}$`, String.raw`$y = kxy$`],
    why: [String.raw`Proportional to a product means a constant multiple of $xy$.`, String.raw`This is proportional to the sum of $x$ and $y$, not the product.`, String.raw`This is proportional to the quotient $\dfrac{x}{y}$, not the product.`, String.raw`This sets $y$ itself, not its rate of change, proportional to the product.`], answer: 0 },
  { id: "bq701-m3", type: "mcq", skill: "u7", topic: "7.1", calc: false, difficulty: "moderate", question: String.raw`A rumor spreads through a school of $400$ students. The rate at which the number $N$ of students who have heard the rumor changes is proportional to the product of the number who have heard it and the number who have not. Which differential equation models this, where $k$ is a constant?`,
    choices: [String.raw`$\dfrac{dN}{dt} = kN(400 - N)$`, String.raw`$\dfrac{dN}{dt} = kN$`, String.raw`$\dfrac{dN}{dt} = k(400 - N)$`, String.raw`$\dfrac{dN}{dt} = \dfrac{kN}{400 - N}$`],
    why: [String.raw`The number who have heard it is $N$ and the number who have not is $400 - N$. The rate is proportional to their product.`, String.raw`This uses only the students who have heard the rumor and leaves out the factor for those who have not.`, String.raw`This uses only the students who have not heard the rumor and leaves out the factor $N$.`, String.raw`This divides by the number who have not heard it instead of multiplying.`], answer: 0 },
  { id: "bq701-m4", type: "mcq", skill: "u7", topic: "7.1", calc: false, difficulty: "difficult", question: String.raw`A spherical snowball melts so that its volume $V$ decreases at a rate proportional to its surface area. Which differential equation gives $\dfrac{dV}{dt}$ in terms of the radius $r$, where $k > 0$ is a constant? (The surface area of a sphere is $4\pi r^2$ and its volume is $\dfrac{4}{3}\pi r^3$.)`,
    choices: [String.raw`$\dfrac{dV}{dt} = -4k\pi r^2$`, String.raw`$\dfrac{dV}{dt} = -\dfrac{4}{3}k\pi r^3$`, String.raw`$\dfrac{dV}{dt} = -8k\pi r$`, String.raw`$\dfrac{dV}{dt} = 4k\pi r^2$`],
    why: [String.raw`Volume decreases, so the rate is negative, and it is proportional to the surface area $4\pi r^2$.`, String.raw`This uses the volume $\dfrac{4}{3}\pi r^3$ in place of the surface area.`, String.raw`This uses the derivative of the surface area with respect to $r$ in place of the surface area.`, String.raw`This has the wrong sign. A positive rate would mean the volume is increasing.`], answer: 0 },
  { id: "bq701-m5", type: "mcq", skill: "u7", topic: "7.1", calc: false, difficulty: "moderate", question: String.raw`A medication is infused into a patient at $6$ milligrams per hour, and the body removes it at a rate of $\dfrac{1}{20}$ of the amount present. The amount $A$, in milligrams, in the body satisfies $\dfrac{dA}{dt} = 6 - \dfrac{A}{20}$. Which statement is true?`,
    choices: [String.raw`$A$ is increasing when $A < 120$.`, String.raw`$A$ is increasing when $A > 120$.`, String.raw`$A$ is not changing when $A = 20$.`, String.raw`$A$ is decreasing when $A < 120$.`],
    why: [String.raw`$\dfrac{dA}{dt} > 0$ exactly when $6 - \dfrac{A}{20} > 0$, which is $A < 120$.`, String.raw`For $A > 120$, $\dfrac{dA}{dt} < 0$, so $A$ is decreasing.`, String.raw`At $A = 20$, $\dfrac{dA}{dt} = 5$. The rate is zero at $A = 120$.`, String.raw`For $A < 120$, $\dfrac{dA}{dt} > 0$, so $A$ is increasing.`], answer: 0 },
  { id: "bq701-f1a", type: "frq", skill: "u7", topic: "7.1", calc: false, set: "bq701-s1", part: "(a)", prompt: String.raw`Write a differential equation for $\dfrac{dV}{dt}$ in terms of $V$ and $k$.`,
    rows: [{ name: "Differential equation", earns: String.raw`$\dfrac{dV}{dt} = 30 - k\sqrt{V}$` }],
    solution: String.raw`The volume changes at the rate water flows in minus the rate it flows out. Water flows in at $30$ and out at $k\sqrt{V}$, so $\dfrac{dV}{dt} = 30 - k\sqrt{V}$.` },
  { id: "bq701-f1b", type: "frq", skill: "u7", topic: "7.1", calc: false, set: "bq701-s1", part: "(b)", prompt: String.raw`Find the value of $k$. Then find the volume of water in the tank for which $V$ is not changing.`,
    rows: [{ name: "Value of k", earns: String.raw`$20 = k\sqrt{100}$, so $k = 2$` }, { name: "Volume", earns: String.raw`Sets $30 - 2\sqrt{V} = 0$ and finds $V = 225$ gallons` }],
    solution: String.raw`When $V = 100$, the outflow is $k\sqrt{100} = 10k = 20$, so $k = 2$. Then $\dfrac{dV}{dt} = 30 - 2\sqrt{V}$. The volume is not changing when $\dfrac{dV}{dt} = 0$: $30 = 2\sqrt{V}$, so $\sqrt{V} = 15$ and $V = 225$ gallons.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq701", name: "Topic 7.1 Quiz: Modeling with Differential Equations", group: "Unit 7: Differential Equations", items: items.sort((a, b) => rank(a) - rank(b)) }] };
