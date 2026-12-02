// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq407-s1": { name: "Two limits", label: "Free response", intro: String.raw`Evaluate each limit. Justify each use of L'Hospital's rule.`, sources: [] },
};

const items = [
  { id: "bq407-001", type: "mcq", skill: "u4", topic: "4.7", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle \lim_{x \to 16} \dfrac{\sqrt{x} - 4}{x - 16}$ is`,
    choices: [String.raw`$\frac{1}{8}$`, String.raw`$8$`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{1}{32}$`],
    why: [
      String.raw`The form is $\dfrac{0}{0}$. By L'Hospital's Rule the limit is $\displaystyle \lim_{x \to 16} \dfrac{1/(2\sqrt{x})}{1} = \dfrac{1}{2(4)} = \frac{1}{8}$.`,
      String.raw`This is the reciprocal: the derivative of the denominator was put on top.`,
      String.raw`The derivative of $\sqrt{x}$ is $\dfrac{1}{2\sqrt{x}}$; the $2$ was left out.`,
      String.raw`The derivative of $\sqrt{x}$ was taken as $\dfrac{1}{2x}$. It is $\dfrac{1}{2\sqrt{x}}$, which is $\dfrac{1}{8}$ at $x = 16$.`,
    ], answer: 0 },
  { id: "bq407-002", type: "mcq", skill: "u4", topic: "4.7", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle \lim_{x \to 0} \dfrac{e^{3x} - 1}{4x}$ is`,
    choices: [String.raw`$\frac{3}{4}$`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{4}{3}$`, String.raw`$0$`],
    why: [
      String.raw`The form is $\dfrac{0}{0}$. By L'Hospital's Rule the limit is $\displaystyle \lim_{x \to 0} \dfrac{3e^{3x}}{4} = \frac{3}{4}$.`,
      String.raw`The chain rule factor $3$ from $e^{3x}$ was left out.`,
      String.raw`This is the reciprocal: the derivative of the denominator was put on top.`,
      String.raw`This reads the form $\dfrac{0}{0}$ as $0$. The form is indeterminate.`,
    ], answer: 0 },
  { id: "bq407-003", type: "mcq", skill: "u4", topic: "4.7", calc: false, difficulty: "difficult",
    question: String.raw`$\displaystyle \lim_{x \to 0} \dfrac{\ln(1 + 4x) - 4x}{x^{2}}$ is`,
    choices: [String.raw`$-8$`, String.raw`$8$`, String.raw`$-2$`, String.raw`$0$`],
    why: [
      String.raw`The form is $\dfrac{0}{0}$. One application gives $\dfrac{\frac{4}{1 + 4x} - 4}{2x}$, still $\dfrac{0}{0}$. A second gives $\dfrac{-\frac{16}{(1 + 4x)^{2}}}{2} \to -8$.`,
      String.raw`The sign is lost in the second derivative: the derivative of $\dfrac{4}{1 + 4x}$ is negative.`,
      String.raw`The chain rule factor $4$ was left out of the second derivative of $\ln(1 + 4x)$.`,
      String.raw`This stops after one application and reads the result as $0$ because its numerator is $0$. That form is still $\dfrac{0}{0}$.`,
    ], answer: 0 },
  { id: "bq407-004", type: "mcq", skill: "u4", topic: "4.7", calc: false, difficulty: "difficult",
    question: String.raw`$\displaystyle \lim_{x \to 0} \dfrac{\sin\left(5x^{2}\right)}{1 - \cos(2x)}$ is`,
    choices: [String.raw`$\frac{5}{2}$`, String.raw`$5$`, String.raw`$\frac{5}{4}$`, String.raw`$0$`],
    why: [
      String.raw`The form is $\dfrac{0}{0}$. One application gives $\dfrac{10x\cos\left(5x^{2}\right)}{2\sin(2x)}$, still $\dfrac{0}{0}$. A second gives $\dfrac{10\cos\left(5x^{2}\right) - 100x^{2}\sin\left(5x^{2}\right)}{4\cos(2x)} \to \dfrac{10}{4} = \dfrac{5}{2}$.`,
      String.raw`The chain rule factor $2$ was left out of the second derivative of $\cos(2x)$, so the denominator is $2$ instead of $4$.`,
      String.raw`The factor $2$ from the derivative of $5x^{2}$ was left out.`,
      String.raw`This stops after one application and reads the result as $0$ because its numerator is $0$. That form is still $\dfrac{0}{0}$.`,
    ], answer: 0 },
  { id: "bq407-005", type: "mcq", skill: "u4", topic: "4.7", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle \lim_{x \to 25} \dfrac{\sqrt{x} - 5}{x - 25}$ is`,
    choices: [String.raw`$\frac{1}{10}$`, String.raw`$10$`, String.raw`$\frac{1}{5}$`, String.raw`$\frac{1}{50}$`],
    why: [
      String.raw`The form is $\dfrac{0}{0}$. By L'Hospital's Rule the limit is $\displaystyle \lim_{x \to 25} \dfrac{1/(2\sqrt{x})}{1} = \dfrac{1}{2(5)} = \frac{1}{10}$.`,
      String.raw`This is the reciprocal: the derivative of the denominator was put on top.`,
      String.raw`The derivative of $\sqrt{x}$ is $\dfrac{1}{2\sqrt{x}}$; the $2$ was left out.`,
      String.raw`The derivative of $\sqrt{x}$ was taken as $\dfrac{1}{2x}$. It is $\dfrac{1}{2\sqrt{x}}$, which is $\dfrac{1}{10}$ at $x = 25$.`,
    ], answer: 0 },
  { id: "bq407-006", type: "mcq", skill: "u4", topic: "4.7", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle \lim_{x \to 0} \dfrac{e^{5x} - 1}{4x}$ is`,
    choices: [String.raw`$\frac{5}{4}$`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{4}{5}$`, String.raw`$0$`],
    why: [
      String.raw`The form is $\dfrac{0}{0}$. By L'Hospital's Rule the limit is $\displaystyle \lim_{x \to 0} \dfrac{5e^{5x}}{4} = \frac{5}{4}$.`,
      String.raw`The chain rule factor $5$ from $e^{5x}$ was left out.`,
      String.raw`This is the reciprocal: the derivative of the denominator was put on top.`,
      String.raw`This reads the form $\dfrac{0}{0}$ as $0$. The form is indeterminate.`,
    ], answer: 0 },
  { id: "bq407-f1a", type: "frq", skill: "u4", topic: "4.7", calc: false, set: "bq407-s1", part: "(a)", prompt: String.raw`$\displaystyle \lim_{x \to 0} \dfrac{\sin(2x) - 2x}{x^{3}}$`,
    rows: [{ name: "Indeterminate form and derivatives", earns: String.raw`Notes that the form is $\dfrac{0}{0}$ and differentiates numerator and denominator: $\dfrac{2\cos(2x) - 2}{3x^{2}}$, which is again $\dfrac{0}{0}$` }, { name: "Answer", earns: String.raw`Applies L'Hospital's rule again, $\dfrac{-4\sin(2x)}{6x}$, then a third time, $\dfrac{-8\cos(2x)}{6}$; the limit is $-\dfrac{4}{3}$` }],
    solution: String.raw`As $x \to 0$, the numerator and denominator both approach $0$, so L'Hospital's rule applies: $\displaystyle \lim_{x \to 0} \dfrac{2\cos(2x) - 2}{3x^{2}}$, still of the form $\dfrac{0}{0}$. Again, $\displaystyle \lim_{x \to 0} \dfrac{-4\sin(2x)}{6x}$, still $\dfrac{0}{0}$. A third time, $\displaystyle \lim_{x \to 0} \dfrac{-8\cos(2x)}{6} = -\dfrac{4}{3}$.` },
  { id: "bq407-f1b", type: "frq", skill: "u4", topic: "4.7", calc: false, set: "bq407-s1", part: "(b)", prompt: String.raw`$\displaystyle \lim_{x \to \infty} x^{2}e^{-3x}$`,
    rows: [{ name: "Rewrite and indeterminate form", earns: String.raw`Rewrites as $\dfrac{x^{2}}{e^{3x}}$, notes the form is $\dfrac{\infty}{\infty}$, and differentiates: $\dfrac{2x}{3e^{3x}}$` }, { name: "Answer", earns: String.raw`Applies L'Hospital's rule again, $\dfrac{2}{9e^{3x}}$; the limit is $0$` }],
    solution: String.raw`$x^{2}e^{-3x} = \dfrac{x^{2}}{e^{3x}}$, and both parts approach $\infty$, so L'Hospital's rule applies: $\displaystyle \lim_{x \to \infty} \dfrac{2x}{3e^{3x}}$, still of the form $\dfrac{\infty}{\infty}$. Again, $\displaystyle \lim_{x \to \infty} \dfrac{2}{9e^{3x}} = 0$. The limit is $0$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq407", name: "Topic 4.7 Quiz: L'Hospital's Rule", group: "Unit 4: Contextual Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
