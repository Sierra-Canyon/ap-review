// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq709-s1": { name: "A logistic model", label: "Free response", intro: String.raw`The number $N(t)$ of students in a school who have heard an announcement $t$ hours after it is first made satisfies the differential equation below, with $N(0) = 50$.`, sources: [{ title: "", blocks: [{ p: String.raw`$$\dfrac{dN}{dt} = 0.004N\left(750 - N\right)$$` }] }] },
};

const items = [
  { id: "bq709-001", type: "mcq", skill: "u7", topic: "7.9", calc: false, difficulty: "easy",
    question: String.raw`The population of a species of fish in a lake satisfies the logistic differential equation $\dfrac{dP}{dt} = 0.0005P\left(1000 - P\right)$, where $t$ is measured in years. What is the carrying capacity?`,
    choices: [String.raw`$1000$`, String.raw`$500$`, String.raw`$0.0005$`, String.raw`$2000$`],
    why: [
      String.raw`The growth rate is $0$ when $1000 - P = 0$, so the carrying capacity is $P = 1000$.`,
      String.raw`This is the population at which the growth rate is largest, half of the carrying capacity.`,
      String.raw`This is the constant $k$, not the carrying capacity.`,
      String.raw`This doubles the correct value.`,
    ], answer: 0 },
  { id: "bq709-002", type: "mcq", skill: "u7", topic: "7.9", calc: false, difficulty: "easy",
    question: String.raw`The population of deer in a wildlife preserve $P(t)$ satisfies $\dfrac{dP}{dt} = 0.2P\left(1 - \dfrac{P}{5000}\right)$ with $P(0) = 625$. What is $\displaystyle\lim_{t \to \infty} P(t)$?`,
    choices: [String.raw`$5000$`, String.raw`$\infty$`, String.raw`$625$`, String.raw`$2500$`],
    why: [
      String.raw`For a logistic equation with $P(0) > 0$, the solution approaches the carrying capacity $5000$ whether $P(0)$ is below it or above it.`,
      String.raw`This treats the growth as exponential. The factor $1 - \dfrac{P}{5000}$ slows the growth to zero as $P$ approaches the carrying capacity.`,
      String.raw`This is the initial population. The population changes with time, and the limit is the carrying capacity.`,
      String.raw`This is the population at which the growth rate is largest, not the limit.`,
    ], answer: 0 },
  { id: "bq709-003", type: "mcq", skill: "u7", topic: "7.9", calc: false, difficulty: "moderate",
    question: String.raw`The population of deer in a wildlife preserve $P(t)$ satisfies $\dfrac{dP}{dt} = 0.05P\left(1 - \dfrac{P}{2400}\right)$. For what value of $P$ is the population growing fastest?`,
    choices: [String.raw`$1200$`, String.raw`$1600$`, String.raw`$0$`, String.raw`$30$`],
    why: [
      String.raw`$\dfrac{dP}{dt} = 0.05P - \dfrac{0.05}{2400}P^{2}$ is a downward parabola in $P$ with zeros at $0$ and $2400$, so its maximum is at the midpoint $P = 1200$.`,
      String.raw`The vertex of the parabola $kP - \dfrac{k}{M}P^{2}$ is at $\dfrac{M}{2}$, not $\dfrac{2M}{3}$.`,
      String.raw`At $P = 0$ the growth rate is $0$.`,
      String.raw`This is the maximum value of the growth rate, not the population at which it occurs.`,
    ], answer: 0 },
  { id: "bq709-004", type: "mcq", skill: "u7", topic: "7.9", calc: false, difficulty: "difficult",
    question: String.raw`The population of deer in a wildlife preserve $P(t)$ satisfies $\dfrac{dP}{dt} = 0.4P\left(1 - \dfrac{P}{800}\right)$ with $P(0) = 20$. Which of the following is the solution?`,
    choices: [String.raw`$P(t) = \dfrac{800}{1 + 39e^{-0.4t}}$`, String.raw`$P(t) = \dfrac{800}{1 + 39e^{0.4t}}$`, String.raw`$P(t) = \dfrac{800}{1 + 39e^{-0.0005t}}$`, String.raw`$P(t) = \dfrac{800}{1 + \frac{1}{39}e^{-0.4t}}$`],
    why: [
      String.raw`The general solution is $P(t) = \dfrac{M}{1 + Ae^{-kt}}$ with $M = 800$ and $k = 0.4$. At $t = 0$, $\dfrac{800}{1 + A} = 20$, so $A = \dfrac{800 - 20}{20} = 39$.`,
      String.raw`The exponent should be $-0.4t$. With $e^{0.4t}$ the denominator grows and the population heads to $0$.`,
      String.raw`This uses $\dfrac{k}{M}$ in the exponent, which is the coefficient of $P^{2}$ in the expanded equation. The exponent is $-kt$.`,
      String.raw`This takes $A = \dfrac{P_0}{M - P_0}$, the reciprocal of the correct constant.`,
    ], answer: 0 },
  { id: "bq709-005", type: "mcq", skill: "u7", topic: "7.9", calc: false, difficulty: "easy",
    question: String.raw`The number of bacteria, in thousands, in a culture $P(t)$ satisfies $\dfrac{dP}{dt} = 0.05P\left(1 - \dfrac{P}{800}\right)$. At the moment when $P = 200$, what is the value of $\dfrac{dP}{dt}$?`,
    choices: [String.raw`$7.5$`, String.raw`$-30$`, String.raw`$0.0375$`, String.raw`$10$`],
    why: [
      String.raw`$\dfrac{dP}{dt} = 0.05\cdot200\left(1 - \dfrac{200}{800}\right) = 7.5$.`,
      String.raw`This inverts the ratio and uses $1 - \dfrac{M}{P}$ in place of $1 - \dfrac{P}{M}$.`,
      String.raw`This is $k\left(1 - \dfrac{P}{M}\right)$ and leaves out the factor $P$.`,
      String.raw`This is $kP$ and leaves out the factor $\left(1 - \dfrac{P}{M}\right)$.`,
    ], answer: 0 },
  { id: "bq709-006", type: "mcq", skill: "u7", topic: "7.9", calc: false, difficulty: "difficult",
    question: String.raw`The population of deer in a wildlife preserve $P(t)$ satisfies $\dfrac{dP}{dt} = 0.25P\left(1 - \dfrac{P}{1500}\right)$ with $P(0) = 188$. For which values of $P$ is the graph of $P$ as a function of $t$ concave up?`,
    choices: [String.raw`$0 < P < 750$`, String.raw`$P > 1500$`, String.raw`$0 < P < 1500$`, String.raw`$375 < P < 1125$`],
    why: [
      String.raw`The rate $\dfrac{dP}{dt}$ increases while $P < 750$, so the graph is concave up there, and decreases for $750 < P < 1500$, so the graph is concave down there. Concave up corresponds to $0 < P < 750$.`,
      String.raw`This is outside the range of the solution, since $P(0) = 188$ is below the carrying capacity and $P$ stays below $1500$.`,
      String.raw`The concavity does not stay the same across the whole range. It changes at $P = \dfrac{M}{2}$.`,
      String.raw`The concavity changes at $P = \dfrac{M}{2}$, not at $\dfrac{M}{4}$ and $\dfrac{3M}{4}$.`,
    ], answer: 0 },
  { id: "bq709-f1a", type: "frq", skill: "u7", topic: "7.9", calc: false, set: "bq709-s1", part: "(a)", prompt: String.raw`Find $\displaystyle\lim_{t \to \infty} N(t)$.`,
    rows: [{ name: "Limit", earns: String.raw`$750$` }],
    solution: String.raw`The differential equation is logistic with carrying capacity $750$. Since $0 < N(0) = 50 < 750$, $N$ increases and approaches $750$, so $\displaystyle\lim_{t \to \infty} N(t) = 750$.` },
  { id: "bq709-f1b", type: "frq", skill: "u7", topic: "7.9", calc: false, set: "bq709-s1", part: "(b)", prompt: String.raw`Find the rate of change $\dfrac{dN}{dt}$ at $t = 0$. Indicate units of measure.`,
    rows: [{ name: "Rate with units", earns: String.raw`$0.004(50)(700) = 140$ students per hour` }],
    solution: String.raw`$\dfrac{dN}{dt}\Big|_{t = 0} = 0.004(50)(750 - 50) = 0.004(50)(700) = 140$ students per hour.` },
  { id: "bq709-f1c", type: "frq", skill: "u7", topic: "7.9", calc: false, set: "bq709-s1", part: "(c)", prompt: String.raw`Find $\dfrac{d^2N}{dt^2}$ in terms of $N$. For what values of $N$ with $0 < N < 750$ is the graph of $N$ concave up? Justify your answer.`,
    rows: [{ name: "Second derivative", earns: String.raw`$\dfrac{d^2N}{dt^2} = 0.004(750 - 2N)\dfrac{dN}{dt}$` }, { name: "Concave up values", earns: String.raw`$\dfrac{dN}{dt} > 0$ for $0 < N < 750$, so $\dfrac{d^2N}{dt^2} > 0$ exactly when $750 - 2N > 0$, that is, $0 < N < 375$` }],
    solution: String.raw`$\dfrac{dN}{dt} = 3N - 0.004N^2$, so $\dfrac{d^2N}{dt^2} = (3 - 0.008N)\dfrac{dN}{dt} = 0.004(750 - 2N)\dfrac{dN}{dt}$. For $0 < N < 750$, $\dfrac{dN}{dt} > 0$. Therefore $\dfrac{d^2N}{dt^2} > 0$ exactly when $750 - 2N > 0$, so the graph of $N$ is concave up for $0 < N < 375$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq709", name: "Topic 7.9 Quiz: Logistic Models", group: "Unit 7: Differential Equations", items: items.sort((a, b) => rank(a) - rank(b)) }] };
