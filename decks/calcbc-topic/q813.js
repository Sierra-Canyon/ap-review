// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq813-s1": { name: "The length of a curve", label: "Free response", intro: String.raw`A curve is given by $y = e^{x} + \dfrac{1}{4}e^{-x}$ for $0 \le x \le \ln 2$.`, sources: [] },
};

const items = [
  { id: "bq813-001", type: "mcq", skill: "u8", topic: "8.13", calc: false, difficulty: "difficult",
    question: String.raw`What is the length of the curve $y = \dfrac{x^{2}}{4} - \dfrac{\ln x}{2}$ from $x = 1$ to $x = 3$?`,
    choices: [String.raw`$\frac{\ln 3}{2} + 2$`, String.raw`$2 - \frac{\ln 3}{2}$`, String.raw`$\frac{10}{3}$`, String.raw`$\frac{4}{3}$`],
    why: [
      String.raw`Here $f'(x) = \dfrac{x}{2} - \dfrac{1}{2 x}$, and $1 + \left(f'(x)\right)^{2} = \left(\dfrac{x}{2} + \dfrac{1}{2 x}\right)^{2}$. The length is $\displaystyle\int_1^{3} \left(\dfrac{x}{2} + \dfrac{1}{2 x}\right)dx = \dfrac{\ln 3}{2} + 2$.`,
      String.raw`This integrates $f'(x)$ alone, which is the change in $y$, $f(3) - f(1)$, not the length of the curve.`,
      String.raw`This integrates $1 + \left(f'(x)\right)^{2}$ without the square root.`,
      String.raw`This integrates $\left(f'(x)\right)^{2}$ and leaves out the $1$ and the square root.`,
    ], answer: 0 },
  { id: "bq813-002", type: "mcq", skill: "u8", topic: "8.13", calc: false, difficulty: "moderate",
    question: String.raw`A curve $y = f(x)$ has $\dfrac{dy}{dx} = \sqrt{e^{2x} - 1}$ for $x \ge 1$. What is the length of the curve from $x = 1$ to $x = 2$?`,
    choices: [String.raw`$e^{2} - e$`, String.raw`$e^{2}$`, String.raw`$\frac{e^{4} - e^{2}}{2} - 1$`, String.raw`$\frac{e^{4} - e^{2}}{2}$`],
    why: [
      String.raw`$1 + \left(\dfrac{dy}{dx}\right)^{2} = e^{2 x}$, so $\sqrt{1 + \left(\dfrac{dy}{dx}\right)^{2}} = e^{x}$ for $x \ge 1$. The length is $\displaystyle\int_{1}^{2} e^{x}\,dx = e^{2} - e$.`,
      String.raw`This evaluates the antiderivative at the upper limit only and never subtracts its value at $x = 1$.`,
      String.raw`This integrates $\left(\dfrac{dy}{dx}\right)^{2}$ and leaves out the $1$ under the root and the root itself.`,
      String.raw`This integrates $1 + \left(\dfrac{dy}{dx}\right)^{2} = e^{2 x}$ without the square root.`,
    ], answer: 0 },
  { id: "bq813-003", type: "mcq", skill: "u8", topic: "8.13", calc: false, difficulty: "easy",
    question: String.raw`Which of the following integrals gives the length of the curve $y = 3 x e^{x}$ from $x = 0$ to $x = 1$?`,
    choices: [String.raw`$\int_{0}^{1} \sqrt{1 + \left(3 x e^{x} + 3 e^{x}\right)^{2}}\,dx$`, String.raw`$\int_{0}^{1} \left(1 + \left(3 x e^{x} + 3 e^{x}\right)^{2}\right)dx$`, String.raw`$\int_{0}^{1} \sqrt{1 + \left(3 x e^{x}\right)^{2}}\,dx$`, String.raw`$\int_{0}^{1} \sqrt{1 + 3 x e^{x} + 3 e^{x}}\,dx$`],
    why: [
      String.raw`The length of $y = f(x)$ from $x = a$ to $x = b$ is $\displaystyle\int_a^b \sqrt{1 + \left(f'(x)\right)^{2}}\,dx$. Here $f'(x) = 3 x e^{x} + 3 e^{x}$.`,
      String.raw`This leaves out the square root.`,
      String.raw`This puts $f(x)$ under the root where the formula uses the derivative $f'(x)$.`,
      String.raw`This does not square the derivative.`,
    ], answer: 0 },
  { id: "bq813-004", type: "mcq", skill: "u8", topic: "8.13", calc: true, difficulty: "moderate",
    question: String.raw`What is the length of the curve $y = x\sin x$ from $x = 0$ to $x = 3$?`,
    choices: [String.raw`$4.594$`, String.raw`$3.216$`, String.raw`$0.423$`, String.raw`$4.553$`],
    why: [
      String.raw`The length is $\displaystyle\int_{0}^{3} \sqrt{1 + \left(x \cos x + \sin x\right)^{2}}\,dx = 4.594$.`,
      String.raw`This integrates $\left|f'(x)\right|$ and leaves out the $1$ under the root.`,
      String.raw`This is the change in $y$ between the endpoints, which ignores the horizontal motion.`,
      String.raw`This uses $f(x)$ in place of $f'(x)$ under the root.`,
    ], answer: 0 },
  { id: "bq813-005", type: "mcq", skill: "u8", topic: "8.13", calc: true, difficulty: "moderate",
    question: String.raw`What is the length of the curve $y = \ln\left(x^{2} + 1\right)$ from $x = 0$ to $x = 2$?`,
    choices: [String.raw`$2.602$`, String.raw`$1.609$`, String.raw`$3.414$`, String.raw`$2.567$`],
    why: [
      String.raw`Here $f'(x) = \dfrac{2x}{x^{2} + 1}$, and a calculator gives $\displaystyle\int_{0}^{2} \sqrt{1 + \left(\dfrac{2x}{x^{2} + 1}\right)^{2}}\,dx = 2.602$.`,
      String.raw`This is $\displaystyle\int_0^{2} \left|f'(x)\right|dx = \ln 5$, the change in $y$. It leaves out the $1$ under the root.`,
      String.raw`This integrates $1 + \left(f'(x)\right)^{2}$ without the square root.`,
      String.raw`This is the straight-line distance from $(0, 0)$ to $(2, \ln 5)$, not the length of the curve.`,
    ], answer: 0 },
  { id: "bq813-006", type: "mcq", skill: "u8", topic: "8.13", calc: false, difficulty: "difficult",
    question: String.raw`What is the length of the curve $y = \dfrac{1}{3}\left(x^{2} + 2\right)^{3/2}$ from $x = 0$ to $x = 3$?`,
    choices: [String.raw`$12$`, String.raw`$9$`, String.raw`$\frac{348}{5}$`, String.raw`$\frac{333}{5}$`],
    why: [
      String.raw`$f'(x) = x\sqrt{x^{2} + 2}$, so $1 + \left(f'(x)\right)^{2} = x^{4} + 2x^{2} + 1 = \left(x^{2} + 1\right)^{2}$. The length is $\displaystyle\int_0^{3} \left(x^{2} + 1\right)dx = 9 + 3 = 12$.`,
      String.raw`This is $\displaystyle\int_0^{3} x^{2}\,dx$. The square root of $\left(x^{2} + 1\right)^{2}$ is $x^{2} + 1$, not $x^{2}$.`,
      String.raw`This integrates $1 + \left(f'(x)\right)^{2} = \left(x^{2} + 1\right)^{2}$ without the square root.`,
      String.raw`This integrates $\left(f'(x)\right)^{2} = x^{4} + 2x^{2}$ and leaves out the $1$ and the square root.`,
    ], answer: 0 },
  { id: "bq813-f1a", type: "frq", skill: "u8", topic: "8.13", calc: false, set: "bq813-s1", part: "(a)", prompt: String.raw`Find $\dfrac{dy}{dx}$.`,
    rows: [{ name: "Derivative", earns: String.raw`$\dfrac{dy}{dx} = e^{x} - \dfrac{1}{4}e^{-x}$` }],
    solution: String.raw`$\dfrac{dy}{dx} = e^{x} - \dfrac{1}{4}e^{-x}$.` },
  { id: "bq813-f1b", type: "frq", skill: "u8", topic: "8.13", calc: false, set: "bq813-s1", part: "(b)", prompt: String.raw`Find the length of the curve.`,
    rows: [{ name: "Integral", earns: String.raw`$\displaystyle\int_0^{\ln 2}\sqrt{1 + \left(\dfrac{dy}{dx}\right)^2}\,dx$` }, { name: "Simplifies integrand", earns: String.raw`$1 + \left(\dfrac{dy}{dx}\right)^2 = \left(e^{x} + \dfrac{1}{4}e^{-x}\right)^2$, so the integrand is $e^{x} + \dfrac{1}{4}e^{-x}$` }, { name: "Answer", earns: String.raw`$\dfrac{9}{8}$` }],
    solution: String.raw`The length is $\displaystyle\int_0^{\ln 2}\sqrt{1 + \left(\dfrac{dy}{dx}\right)^2}\,dx$. Here $1 + \left(e^{x} - \dfrac{1}{4}e^{-x}\right)^2 = 1 + e^{2x} - \dfrac{1}{2} + \dfrac{1}{16}e^{-2x} = \left(e^{x} + \dfrac{1}{4}e^{-x}\right)^2$, so $$L = \int_0^{\ln 2}\left(e^{x} + \dfrac{1}{4}e^{-x}\right)dx = \left[e^{x} - \dfrac{1}{4}e^{-x}\right]_0^{\ln 2} = \left(2 - \dfrac{1}{8}\right) - \left(1 - \dfrac{1}{4}\right) = \dfrac{9}{8}.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq813", name: "Topic 8.13 Quiz: Arc Length and Distance Traveled", group: "Unit 8: Applications of Integration", items: items.sort((a, b) => rank(a) - rank(b)) }] };
