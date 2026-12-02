// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq702-s1": { name: "Verifying a solution", label: "Free response", intro: String.raw`Consider the differential equation $\dfrac{dy}{dx} = 2y - 6x$.`, sources: [{ title: "", blocks: [{ p: String.raw`Let $C$ be a constant.` }] }] },
};

const items = [
  { id: "bq702-001", type: "mcq", skill: "u7", topic: "7.2", calc: false, difficulty: "easy",
    question: String.raw`Which function is a solution of the differential equation $\dfrac{dy}{dx} = 4y$?`,
    choices: [String.raw`$y = 5e^{4x}$`, String.raw`$y = e^{4x} + 5$`, String.raw`$y = 5e^{\frac{1}{4}x}$`, String.raw`$y = 5e^{2x^{2}}$`],
    why: [
      String.raw`Then $\dfrac{dy}{dx} = 20e^{4x} = 4\left(5e^{4x}\right) = 4y$.`,
      String.raw`Its derivative is $4e^{4x}$, but $4y = 4e^{4x} + 20$. A constant added to the exponential does not carry through.`,
      String.raw`Its derivative is $\frac{1}{4}y$. The coefficient in the exponent must be $4$, the constant in the equation.`,
      String.raw`Its derivative is $4xy$, so it solves $\dfrac{dy}{dx} = 4xy$, not $\dfrac{dy}{dx} = 4y$.`,
    ], answer: 0 },
  { id: "bq702-002", type: "mcq", skill: "u7", topic: "7.2", calc: false, difficulty: "moderate",
    question: String.raw`Which function is a solution of the differential equation $\dfrac{dy}{dx} = y\tan x$ for $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$?`,
    choices: [String.raw`$y = 3\sec x$`, String.raw`$y = -3\cos x$`, String.raw`$y = 3 + \sec x$`, String.raw`$y = 3\sec^{2} x$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = 3\sec x\tan x$, and $y\tan x = 3\sec x\tan x$. The two sides are equal.`,
      String.raw`$\dfrac{dy}{dx} = 3\sin x$, but $y\tan x = -3\cos x\tan x = -3\sin x$. The signs differ.`,
      String.raw`$\dfrac{dy}{dx} = \sec x\tan x$, but $y\tan x = 3\tan x + \sec x\tan x$. The added constant does not carry through.`,
      String.raw`$\dfrac{dy}{dx} = 6\sec^{2} x\tan x = 2y\tan x$, twice the right side.`,
    ], answer: 0 },
  { id: "bq702-003", type: "mcq", skill: "u7", topic: "7.2", calc: false, difficulty: "easy",
    question: String.raw`Which function is a solution of the differential equation $\dfrac{dy}{dx} = -2y$?`,
    choices: [String.raw`$y = 5e^{-2x}$`, String.raw`$y = e^{-2x} + 5$`, String.raw`$y = 5e^{- \frac{1}{2}x}$`, String.raw`$y = 5e^{-x^{2}}$`],
    why: [
      String.raw`Then $\dfrac{dy}{dx} = -10e^{-2x} = -2\left(5e^{-2x}\right) = -2y$.`,
      String.raw`Its derivative is $-2e^{-2x}$, but $-2y = -2e^{-2x} - 10$. A constant added to the exponential does not carry through.`,
      String.raw`Its derivative is $- \frac{1}{2}y$. The coefficient in the exponent must be $-2$, the constant in the equation.`,
      String.raw`Its derivative is $-2xy$, so it solves $\dfrac{dy}{dx} = -2xy$, not $\dfrac{dy}{dx} = -2y$.`,
    ], answer: 0 },
  { id: "bq702-004", type: "mcq", skill: "u7", topic: "7.2", calc: false, difficulty: "moderate",
    question: String.raw`Which function is a solution of the differential equation $\dfrac{dy}{dx} = y\tan x$ for $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$?`,
    choices: [String.raw`$y = 5\sec x$`, String.raw`$y = -5\cos x$`, String.raw`$y = 5 + \sec x$`, String.raw`$y = 5\sec^{2} x$`],
    why: [
      String.raw`$\dfrac{dy}{dx} = 5\sec x\tan x$, and $y\tan x = 5\sec x\tan x$. The two sides are equal.`,
      String.raw`$\dfrac{dy}{dx} = 5\sin x$, but $y\tan x = -5\cos x\tan x = -5\sin x$. The signs differ.`,
      String.raw`$\dfrac{dy}{dx} = \sec x\tan x$, but $y\tan x = 5\tan x + \sec x\tan x$. The added constant does not carry through.`,
      String.raw`$\dfrac{dy}{dx} = 10\sec^{2} x\tan x = 2y\tan x$, twice the right side.`,
    ], answer: 0 },
  { id: "bq702-m1", type: "mcq", skill: "u7", topic: "7.2", calc: false, difficulty: "moderate", question: String.raw`For which value of $k$ is $y = e^{kx}$ a solution to the differential equation $y'' - 2y' - 8y = 0$?`,
    choices: [String.raw`$4$`, String.raw`$2$`, String.raw`$-4$`, String.raw`$8$`],
    why: [String.raw`With $y = e^{kx}$, $y'' - 2y' - 8y = (k^2 - 2k - 8)e^{kx} = (k - 4)(k + 2)e^{kx}$. This is $0$ for $k = 4$.`, String.raw`For $k = 2$, $k^2 - 2k - 8 = -8$, not $0$.`, String.raw`For $k = -4$, $k^2 - 2k - 8 = 16$, not $0$. The sign of the root is reversed.`, String.raw`For $k = 8$, $k^2 - 2k - 8 = 40$, not $0$. This takes the constant term as the root.`], answer: 0 },
  { id: "bq702-m2", type: "mcq", skill: "u7", topic: "7.2", calc: false, difficulty: "moderate", question: String.raw`Which function is the solution to $\dfrac{dy}{dx} = \dfrac{x}{y}$ with $y(0) = 3$?`,
    choices: [String.raw`$y = \sqrt{x^2 + 9}$`, String.raw`$y = \sqrt{9 - x^2}$`, String.raw`$y = 3 + \dfrac{x^2}{6}$`, String.raw`$y = x^2 + 9$`],
    why: [String.raw`$y' = \dfrac{x}{\sqrt{x^2 + 9}} = \dfrac{x}{y}$, and $y(0) = 3$.`, String.raw`$y' = \dfrac{-x}{\sqrt{9 - x^2}} = -\dfrac{x}{y}$, which has the wrong sign.`, String.raw`$y' = \dfrac{x}{3}$, which equals $\dfrac{x}{y}$ only when $y = 3$.`, String.raw`$y' = 2x$, which does not equal $\dfrac{x}{y}$.`], answer: 0 },
  { id: "bq702-f1a", type: "frq", skill: "u7", topic: "7.2", calc: false, set: "bq702-s1", part: "(a)", prompt: String.raw`Show that $y = 3x + \dfrac{3}{2} + Ce^{2x}$ is a solution to the differential equation for every value of $C$.`,
    rows: [{ name: "Derivative", earns: String.raw`$\dfrac{dy}{dx} = 3 + 2Ce^{2x}$` }, { name: "Substitution", earns: String.raw`$2y - 6x = 6x + 3 + 2Ce^{2x} - 6x = 3 + 2Ce^{2x}$, which equals $\dfrac{dy}{dx}$` }],
    solution: String.raw`Differentiating gives $\dfrac{dy}{dx} = 3 + 2Ce^{2x}$. Substituting $y$ into the right side gives $2y - 6x = 2\left(3x + \dfrac{3}{2} + Ce^{2x}\right) - 6x = 6x + 3 + 2Ce^{2x} - 6x = 3 + 2Ce^{2x}$. The two sides are equal for every $C$, so $y$ is a solution.` },
  { id: "bq702-f1b", type: "frq", skill: "u7", topic: "7.2", calc: false, set: "bq702-s1", part: "(b)", prompt: String.raw`Find the value of $C$ for which $y(0) = 1$.`,
    rows: [{ name: "Value of C", earns: String.raw`$\dfrac{3}{2} + C = 1$, so $C = -\dfrac{1}{2}$` }],
    solution: String.raw`$y(0) = 0 + \dfrac{3}{2} + Ce^{0} = \dfrac{3}{2} + C$. Setting $\dfrac{3}{2} + C = 1$ gives $C = -\dfrac{1}{2}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq702", name: "Topic 7.2 Quiz: Verifying Solutions", group: "Unit 7: Differential Equations", items: items.sort((a, b) => rank(a) - rank(b)) }] };
