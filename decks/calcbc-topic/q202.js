// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq202-s1": { name: "A limit definition", label: "Free response", intro: String.raw`Let $f$ be the function given by $f(x) = \dfrac{3}{x}$ for $x \ne 0$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq202-001", type: "mcq", skill: "u2", topic: "2.2", calc: false, difficulty: "difficult",
    question: String.raw`The function $f$ is differentiable at $x = 3$. Which of the following limits are equal to $f'(3)$?

I. $\displaystyle \lim_{h \to 0} \frac{f(3) - f(3 - h)}{h}$
II. $\displaystyle \lim_{x \to 3} \frac{f(x) - f(3)}{3 - x}$
III. $\displaystyle \lim_{h \to 0} \frac{f(3 + 2h) - f(3)}{2h}$`,
    choices: [String.raw`I and III only`, String.raw`I only`, String.raw`I, II, and III`, String.raw`III only`],
    why: [
      String.raw`I: with $k = -h$, it becomes $\displaystyle \lim_{k \to 0} \frac{f(3 + k) - f(3)}{k} = f'(3)$. III: with $k = 2h$, it is the same definition. II reverses the denominator but not the numerator, so it equals $-f'(3)$.`,
      String.raw`III is also equal to $f'(3)$. As $h \to 0$, $2h \to 0$, and the numerator and denominator use the same step $2h$.`,
      String.raw`II is not equal to $f'(3)$. Its numerator is $f(x) - f(3)$ but its denominator is $3 - x$, so it equals $-f'(3)$.`,
      String.raw`I is also equal to $f'(3)$. Both its numerator and denominator measure the change from $x = 3 - h$ to $x = 3$.`,
    ], answer: 0 },
  { id: "bq202-002", type: "mcq", skill: "u2", topic: "2.2", calc: false, difficulty: "moderate",
    question: String.raw`The function $f$ satisfies $f(3) = 4$ and $\displaystyle \lim_{h \to 0} \frac{f(3 + h) - 4}{h} = -4$. Which of the following is an equation of the line perpendicular to the graph of $f$ at $x = 3$ (the normal line)?`,
    choices: [String.raw`$y - 4 = \frac{1}{4}\left(x - 3\right)$`, String.raw`$y - 4 = -4\left(x - 3\right)$`, String.raw`$y - 4 = - \frac{1}{4}\left(x - 3\right)$`, String.raw`$y - 4 = 4\left(x - 3\right)$`],
    why: [
      String.raw`The limit is $f'(3) = -4$, the slope of the tangent line. The perpendicular line has the negative reciprocal slope, $\frac{1}{4}$, and passes through $(3, 4)$.`,
      String.raw`This is the tangent line, with slope $f'(3) = -4$. The perpendicular line has the negative reciprocal slope.`,
      String.raw`This uses the reciprocal of $-4$ without changing its sign. Perpendicular slopes have a product of $-1$.`,
      String.raw`This changes the sign of $-4$ but does not take the reciprocal. Perpendicular slopes have a product of $-1$.`,
    ], answer: 0 },
  { id: "bq202-003", type: "mcq", skill: "u2", topic: "2.2", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{h \to 0} \frac{\ln(4 + h) - \ln 4}{h}$?`,
    choices: [String.raw`$\frac{1}{4}$`, String.raw`$\ln 4$`, String.raw`$4$`, String.raw`$0$`],
    why: [
      String.raw`This is the definition of the derivative of $f(x) = \ln x$ at $x = 4$, so the limit equals $f'(4) = \frac{1}{4}$.`,
      String.raw`$\ln 4$ is $f(4)$, a value of the function, not $f'(4)$.`,
      String.raw`The derivative of $\ln x$ is $\dfrac{1}{x}$, not $x$.`,
      String.raw`The numerator and the denominator both approach $0$, so the quotient approaches the derivative, not $0$.`,
    ], answer: 0 },
  { id: "bq202-004", type: "mcq", skill: "u2", topic: "2.2", calc: false, difficulty: "moderate",
    question: String.raw`The function $f$ satisfies $f(-2) = -1$ and $\displaystyle \lim_{h \to 0} \frac{f(-2 + h) + 1}{h} = 2$. Which of the following is an equation of the line perpendicular to the graph of $f$ at $x = -2$ (the normal line)?`,
    choices: [String.raw`$y + 1 = - \frac{1}{2}\left(x + 2\right)$`, String.raw`$y + 1 = 2\left(x + 2\right)$`, String.raw`$y + 1 = \frac{1}{2}\left(x + 2\right)$`, String.raw`$y + 1 = -2\left(x + 2\right)$`],
    why: [
      String.raw`The limit is $f'(-2) = 2$, the slope of the tangent line. The perpendicular line has the negative reciprocal slope, $- \frac{1}{2}$, and passes through $(-2, -1)$.`,
      String.raw`This is the tangent line, with slope $f'(-2) = 2$. The perpendicular line has the negative reciprocal slope.`,
      String.raw`This uses the reciprocal of $2$ without changing its sign. Perpendicular slopes have a product of $-1$.`,
      String.raw`This changes the sign of $2$ but does not take the reciprocal. Perpendicular slopes have a product of $-1$.`,
    ], answer: 0 },
  { id: "bq202-005", type: "mcq", skill: "u2", topic: "2.2", calc: false, difficulty: "easy",
    question: String.raw`What is $\displaystyle \lim_{h \to 0} \frac{\sqrt{16 + h} - 4}{h}$?`,
    choices: [String.raw`$\frac{1}{8}$`, String.raw`$4$`, String.raw`$\frac{1}{4}$`, String.raw`$0$`],
    why: [
      String.raw`This is the definition of the derivative of $f(x) = \sqrt{x}$ at $x = 16$, so the limit equals $f'(16) = \frac{1}{8}$.`,
      String.raw`$4$ is $\sqrt{16}$, a value of the function, not its derivative.`,
      String.raw`This uses $\dfrac{1}{\sqrt{x}}$ as the derivative of $\sqrt{x}$. The derivative is $\dfrac{1}{2\sqrt{x}}$, which is $\dfrac{1}{8}$ at $x = 16$.`,
      String.raw`The numerator and the denominator both approach $0$, so the quotient approaches the derivative, not $0$.`,
    ], answer: 0 },
  { id: "bq202-006", type: "mcq", skill: "u2", topic: "2.2", calc: false, difficulty: "moderate",
    question: String.raw`The function $f$ satisfies $f(1) = -1$ and $\displaystyle \lim_{h \to 0} \frac{f(1 + h) + 1}{h} = 2$. Which of the following is an equation of the line perpendicular to the graph of $f$ at $x = 1$ (the normal line)?`,
    choices: [String.raw`$y + 1 = - \frac{1}{2}\left(x - 1\right)$`, String.raw`$y + 1 = 2\left(x - 1\right)$`, String.raw`$y + 1 = \frac{1}{2}\left(x - 1\right)$`, String.raw`$y + 1 = -2\left(x - 1\right)$`],
    why: [
      String.raw`The limit is $f'(1) = 2$, the slope of the tangent line. The perpendicular line has the negative reciprocal slope, $- \frac{1}{2}$, and passes through $(1, -1)$.`,
      String.raw`This is the tangent line, with slope $f'(1) = 2$. The perpendicular line has the negative reciprocal slope.`,
      String.raw`This uses the reciprocal of $2$ without changing its sign. Perpendicular slopes have a product of $-1$.`,
      String.raw`This changes the sign of $2$ but does not take the reciprocal. Perpendicular slopes have a product of $-1$.`,
    ], answer: 0 },
  { id: "bq202-f1a", type: "frq", skill: "u2", topic: "2.2", calc: false, set: "bq202-s1", part: "(a)",
    prompt: String.raw`Use the definition of the derivative as a limit to find $f'(2)$.`,
    rows: [
      { name: "Difference quotient", earns: String.raw`$f'(2) = \displaystyle\lim_{h \to 0} \dfrac{f(2 + h) - f(2)}{h} = \displaystyle\lim_{h \to 0} \dfrac{\dfrac{3}{2 + h} - \dfrac{3}{2}}{h}$` },
      { name: "Simplification", earns: String.raw`Combines the fractions and cancels $h$: $\dfrac{-3}{2(2 + h)}$` },
      { name: "Answer", earns: String.raw`$f'(2) = -\dfrac{3}{4}$` },
    ],
    solution: String.raw`$$f'(2) = \displaystyle\lim_{h \to 0} \dfrac{\dfrac{3}{2 + h} - \dfrac{3}{2}}{h} = \displaystyle\lim_{h \to 0} \dfrac{\dfrac{6 - 3(2 + h)}{2(2 + h)}}{h} = \displaystyle\lim_{h \to 0} \dfrac{-3h}{2h(2 + h)} = \displaystyle\lim_{h \to 0} \dfrac{-3}{2(2 + h)} = -\dfrac{3}{4}.$$` },
  { id: "bq202-f1b", type: "frq", skill: "u2", topic: "2.2", calc: false, set: "bq202-s1", part: "(b)",
    prompt: String.raw`Write an equation of the line tangent to the graph of $f$ at $x = 2$.`,
    rows: [{ name: "Tangent line", earns: String.raw`$y - \dfrac{3}{2} = -\dfrac{3}{4}(x - 2)$, using $f(2) = \dfrac{3}{2}$ and the slope from part (a)` }],
    solution: String.raw`$f(2) = \dfrac{3}{2}$ and the slope is $f'(2) = -\dfrac{3}{4}$, so an equation of the tangent line is $y - \dfrac{3}{2} = -\dfrac{3}{4}(x - 2)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq202", name: "Topic 2.2 Quiz: The Derivative and Its Notation", group: "Unit 2: Differentiation: Definition and Fundamental Properties", items: items.sort((a, b) => rank(a) - rank(b)) }] };
