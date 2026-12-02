// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq210-s1": { name: "Cosecant and tangent", label: "Free response", intro: String.raw`Let $g$ be the function defined by $g(x) = 2\csc x - \tan x$ for $0 < x < \dfrac{\pi}{2}$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq210-001", type: "mcq", skill: "u2", topic: "2.10", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = 3\sec x$, what is $f'\left(\frac{\pi}{3}\right)$?`,
    choices: [String.raw`$6 \sqrt{3}$`, String.raw`$- 6 \sqrt{3}$`, String.raw`$6$`, String.raw`$2 \sqrt{3}$`],
    why: [
      String.raw`The derivative of $\sec x$ is $\sec x \tan x$, so $f'(x) = 3\left(\sec x \tan x\right)$. At $x = \dfrac{\pi}{3}$ this is $6 \sqrt{3}$.`,
      String.raw`This has the wrong sign. The derivative of $\sec x$ is $\sec x \tan x$.`,
      String.raw`This is $f\left(\dfrac{\pi}{3}\right)$, the value of the function, not its derivative.`,
      String.raw`This leaves out the constant multiple $3$.`,
    ], answer: 0 },
  { id: "bq210-002", type: "mcq", skill: "u2", topic: "2.10", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = x\tan x$, what is $f'\left(\frac{\pi}{3}\right)$?`,
    choices: [String.raw`$\sqrt{3} + \frac{4 \pi}{3}$`, String.raw`$4$`, String.raw`$\frac{\sqrt{3} \left(3 + 2 \pi\right)}{3}$`, String.raw`$\frac{\sqrt{3} \pi}{3}$`],
    why: [
      String.raw`By the product rule, $f'(x) = \tan x + x\sec^{2} x$. At $x = \dfrac{\pi}{3}$ this is $\sqrt{3} + \frac{4 \pi}{3}$.`,
      String.raw`This is $(1)(\sec^{2} x)$, the product of the derivatives of $x$ and $\tan x$.`,
      String.raw`This uses $\sec x\tan x$ as the derivative of $\tan x$. That is the derivative of $\sec x$. The derivative of $\tan x$ is $\sec^{2} x$.`,
      String.raw`This is $f\left(\dfrac{\pi}{3}\right)$, the value of the function, not its derivative.`,
    ], answer: 0 },
  { id: "bq210-003", type: "mcq", skill: "u2", topic: "2.10", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = 3\cot x$, what is $f'\left(\frac{\pi}{3}\right)$?`,
    choices: [String.raw`$-4$`, String.raw`$4$`, String.raw`$\sqrt{3}$`, String.raw`$- \frac{4}{3}$`],
    why: [
      String.raw`The derivative of $\cot x$ is $-\csc^{2} x$, so $f'(x) = 3\left(-\csc^{2} x\right)$. At $x = \dfrac{\pi}{3}$ this is $-4$.`,
      String.raw`This has the wrong sign. The derivative of $\cot x$ is $-\csc^{2} x$.`,
      String.raw`This is $f\left(\dfrac{\pi}{3}\right)$, the value of the function, not its derivative.`,
      String.raw`This leaves out the constant multiple $3$.`,
    ], answer: 0 },
  { id: "bq210-004", type: "mcq", skill: "u2", topic: "2.10", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = 3\sec x$, what is $f'\left(\frac{\pi}{6}\right)$?`,
    choices: [String.raw`$2$`, String.raw`$-2$`, String.raw`$2 \sqrt{3}$`, String.raw`$\frac{2}{3}$`],
    why: [
      String.raw`The derivative of $\sec x$ is $\sec x \tan x$, so $f'(x) = 3\left(\sec x \tan x\right)$. At $x = \dfrac{\pi}{6}$ this is $2$.`,
      String.raw`This has the wrong sign. The derivative of $\sec x$ is $\sec x \tan x$.`,
      String.raw`This is $f\left(\dfrac{\pi}{6}\right)$, the value of the function, not its derivative.`,
      String.raw`This leaves out the constant multiple $3$.`,
    ], answer: 0 },
  { id: "bq210-005", type: "mcq", skill: "u2", topic: "2.10", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = 3\tan x$, what is $f'\left(\frac{\pi}{6}\right)$?`,
    choices: [String.raw`$4$`, String.raw`$-4$`, String.raw`$\sqrt{3}$`, String.raw`$\frac{4}{3}$`],
    why: [
      String.raw`The derivative of $\tan x$ is $\sec^{2} x$, so $f'(x) = 3\left(\sec^{2} x\right)$. At $x = \dfrac{\pi}{6}$ this is $4$.`,
      String.raw`This has the wrong sign. The derivative of $\tan x$ is $\sec^{2} x$.`,
      String.raw`This is $f\left(\dfrac{\pi}{6}\right)$, the value of the function, not its derivative.`,
      String.raw`This leaves out the constant multiple $3$.`,
    ], answer: 0 },
  { id: "bq210-006", type: "mcq", skill: "u2", topic: "2.10", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = 3\csc x$, what is $f'\left(\frac{\pi}{3}\right)$?`,
    choices: [String.raw`$-2$`, String.raw`$2$`, String.raw`$2 \sqrt{3}$`, String.raw`$- \frac{2}{3}$`],
    why: [
      String.raw`The derivative of $\csc x$ is $-\csc x \cot x$, so $f'(x) = 3\left(-\csc x \cot x\right)$. At $x = \dfrac{\pi}{3}$ this is $-2$.`,
      String.raw`This has the wrong sign. The derivative of $\csc x$ is $-\csc x \cot x$.`,
      String.raw`This is $f\left(\dfrac{\pi}{3}\right)$, the value of the function, not its derivative.`,
      String.raw`This leaves out the constant multiple $3$.`,
    ], answer: 0 },
  { id: "bq210-f1a", type: "frq", skill: "u2", topic: "2.10", calc: false, set: "bq210-s1", part: "(a)",
    prompt: String.raw`Find $g'(x)$.`,
    rows: [
      { name: "Cosecant term", earns: String.raw`$-2\csc x\cot x$` },
      { name: "Tangent term", earns: String.raw`$-\sec^{2} x$` },
    ],
    solution: String.raw`Since $\dfrac{d}{dx}(\csc x) = -\csc x\cot x$ and $\dfrac{d}{dx}(\tan x) = \sec^{2} x$, $g'(x) = -2\csc x\cot x - \sec^{2} x$.` },
  { id: "bq210-f1b", type: "frq", skill: "u2", topic: "2.10", calc: false, set: "bq210-s1", part: "(b)",
    prompt: String.raw`Write an equation of the line tangent to the graph of $g$ at $x = \dfrac{\pi}{4}$.`,
    rows: [
      { name: "Slope", earns: String.raw`$g'\left(\dfrac{\pi}{4}\right) = -2\sqrt{2} - 2$` },
      { name: "Equation", earns: String.raw`$y - \left(2\sqrt{2} - 1\right) = \left(-2\sqrt{2} - 2\right)\left(x - \dfrac{\pi}{4}\right)$` },
    ],
    solution: String.raw`At $x = \dfrac{\pi}{4}$, $\csc x = \sqrt{2}$, $\cot x = 1$, $\sec^{2} x = 2$, and $\tan x = 1$. So
$$g'\left(\dfrac{\pi}{4}\right) = -2\left(\sqrt{2}\right)(1) - 2 = -2\sqrt{2} - 2, \qquad g\left(\dfrac{\pi}{4}\right) = 2\sqrt{2} - 1.$$
An equation of the tangent line is $y - \left(2\sqrt{2} - 1\right) = \left(-2\sqrt{2} - 2\right)\left(x - \dfrac{\pi}{4}\right)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq210", name: "Topic 2.10 Quiz: Derivatives of tan x, cot x, sec x, and csc x", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
