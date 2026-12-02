// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq207-s1": { name: "A tangent line", label: "Free response", intro: String.raw`Let $f$ be the function defined by $f(x) = 2e^{x} - 3\cos x$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq207-001", type: "mcq", skill: "u2", topic: "2.7", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = 2 \sin x + 3 \cos x$, what is $f'\left(\frac{\pi}{3}\right)$?`,
    choices: [String.raw`$1 - \frac{3 \sqrt{3}}{2}$`, String.raw`$1 + \frac{3 \sqrt{3}}{2}$`, String.raw`$- \frac{3 \sqrt{3}}{2} - 1$`, String.raw`$\frac{3}{2} + \sqrt{3}$`],
    why: [
      String.raw`$f'(x) = - 3 \sin x + 2 \cos x$. At $x = \dfrac{\pi}{3}$ this is $1 - \frac{3 \sqrt{3}}{2}$.`,
      String.raw`This uses $\sin x$ as the derivative of $\cos x$. The derivative of $\cos x$ is $-\sin x$.`,
      String.raw`This uses $-\cos x$ as the derivative of $\sin x$. The derivative of $\sin x$ is $\cos x$.`,
      String.raw`This is $f\left(\dfrac{\pi}{3}\right)$, the value of the function, not its derivative.`,
    ], answer: 0 },
  { id: "bq207-002", type: "mcq", skill: "u2", topic: "2.7", calc: false, difficulty: "easy",
    question: String.raw`What is the slope of the line tangent to the graph of $y = \ln x$ at the point $(3, \ln 3)$?`,
    choices: [String.raw`$\frac{1}{3}$`, String.raw`$3$`, String.raw`$\ln 3$`, String.raw`$0$`],
    why: [
      String.raw`$y' = \dfrac{1}{x}$, which is $\dfrac{1}{3}$ at $x = 3$.`,
      String.raw`This uses $x$ as the derivative of $\ln x$. The derivative is $\dfrac{1}{x}$.`,
      String.raw`$\ln 3$ is the $y$-coordinate of the point, not the slope.`,
      String.raw`The slope of $\ln x$ is $\dfrac{1}{x}$, which is never $0$.`,
    ], answer: 0 },
  { id: "bq207-003", type: "mcq", skill: "u2", topic: "2.7", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = 4 \sin x - \cos x$, what is $f'\left(\frac{\pi}{6}\right)$?`,
    choices: [String.raw`$\frac{1}{2} + 2 \sqrt{3}$`, String.raw`$- \frac{1}{2} + 2 \sqrt{3}$`, String.raw`$\frac{1}{2} - 2 \sqrt{3}$`, String.raw`$2 - \frac{\sqrt{3}}{2}$`],
    why: [
      String.raw`$f'(x) = \sin x + 4 \cos x$. At $x = \dfrac{\pi}{6}$ this is $\frac{1}{2} + 2 \sqrt{3}$.`,
      String.raw`This uses $\sin x$ as the derivative of $\cos x$. The derivative of $\cos x$ is $-\sin x$.`,
      String.raw`This uses $-\cos x$ as the derivative of $\sin x$. The derivative of $\sin x$ is $\cos x$.`,
      String.raw`This is $f\left(\dfrac{\pi}{6}\right)$, the value of the function, not its derivative.`,
    ], answer: 0 },
  { id: "bq207-004", type: "mcq", skill: "u2", topic: "2.7", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle \lim_{h \to 0} \frac{\sin(\pi + h)}{h}$?`,
    choices: [String.raw`$-1$`, String.raw`$1$`, String.raw`$0$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`Since $\sin\pi = 0$, this is $\displaystyle \lim_{h \to 0} \frac{\sin(\pi + h) - \sin\pi}{h}$, the derivative of $\sin x$ at $x = \pi$, which is $\cos\pi = -1$.`,
      String.raw`This uses $-\cos x$ as the derivative of $\sin x$, or $\cos\pi = 1$. The value is $\cos\pi = -1$.`,
      String.raw`$0$ is $\sin\pi$, the value of the function, not its derivative.`,
      String.raw`Substituting gives $\dfrac{0}{0}$, which is indeterminate. The limit is the derivative of $\sin x$ at $x = \pi$.`,
    ], answer: 0 },
  { id: "bq207-005", type: "mcq", skill: "u2", topic: "2.7", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = - 3 \sin x + 2 \cos x$, what is $f'\left(\frac{\pi}{3}\right)$?`,
    choices: [String.raw`$- \sqrt{3} - \frac{3}{2}$`, String.raw`$- \frac{3}{2} + \sqrt{3}$`, String.raw`$\frac{3}{2} - \sqrt{3}$`, String.raw`$1 - \frac{3 \sqrt{3}}{2}$`],
    why: [
      String.raw`$f'(x) = - 2 \sin x - 3 \cos x$. At $x = \dfrac{\pi}{3}$ this is $- \sqrt{3} - \frac{3}{2}$.`,
      String.raw`This uses $\sin x$ as the derivative of $\cos x$. The derivative of $\cos x$ is $-\sin x$.`,
      String.raw`This uses $-\cos x$ as the derivative of $\sin x$. The derivative of $\sin x$ is $\cos x$.`,
      String.raw`This is $f\left(\dfrac{\pi}{3}\right)$, the value of the function, not its derivative.`,
    ], answer: 0 },
  { id: "bq207-006", type: "mcq", skill: "u2", topic: "2.7", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = 2e^{x} + 4\ln x$, what is $f'(2)$?`,
    choices: [String.raw`$2 + 2 e^{2}$`, String.raw`$2 + 4 e$`, String.raw`$4 \ln 2 + 2 e^{2}$`, String.raw`$8 + 2 e^{2}$`],
    why: [
      String.raw`$f'(x) = 2e^{x} + \dfrac{4}{x}$, so $f'(2) = 2 + 2 e^{2}$.`,
      String.raw`This applies the power rule to $e^{x}$, giving $xe^{x - 1}$. The derivative of $e^{x}$ is $e^{x}$.`,
      String.raw`This is $f(2)$, the value of the function, not its derivative.`,
      String.raw`This uses $x$ as the derivative of $\ln x$. The derivative of $\ln x$ is $\dfrac{1}{x}$.`,
    ], answer: 0 },
  { id: "bq207-f1a", type: "frq", skill: "u2", topic: "2.7", calc: false, set: "bq207-s1", part: "(a)",
    prompt: String.raw`Find $f'(x)$.`,
    rows: [
      { name: "Exponential term", earns: String.raw`$2e^{x}$` },
      { name: "Cosine term", earns: String.raw`$+3\sin x$` },
    ],
    solution: String.raw`Since $\dfrac{d}{dx}\left(e^{x}\right) = e^{x}$ and $\dfrac{d}{dx}(\cos x) = -\sin x$, $f'(x) = 2e^{x} - 3(-\sin x) = 2e^{x} + 3\sin x$.` },
  { id: "bq207-f1b", type: "frq", skill: "u2", topic: "2.7", calc: false, set: "bq207-s1", part: "(b)",
    prompt: String.raw`Write an equation of the line tangent to the graph of $f$ at $x = 0$.`,
    rows: [
      { name: "Slope", earns: String.raw`$f'(0) = 2$` },
      { name: "Equation", earns: String.raw`$y + 1 = 2x$ (or $y = 2x - 1$), using $f(0) = -1$` },
    ],
    solution: String.raw`$f(0) = 2e^{0} - 3\cos 0 = 2 - 3 = -1$ and $f'(0) = 2e^{0} + 3\sin 0 = 2$. An equation of the tangent line is $y + 1 = 2x$, or $y = 2x - 1$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq207", name: "Topic 2.7 Quiz: Derivatives of cos x, sin x, e^x, and ln x", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
