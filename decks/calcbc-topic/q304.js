// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq304-s1": { name: "Arctangent of a square root", label: "Free response", intro: String.raw`Let $f(x) = \arctan\left(\sqrt{x}\right)$ for $x > 0$.`, sources: [] },
};

const items = [
  { id: "bq304-001", type: "mcq", skill: "u3", topic: "3.4", calc: false, difficulty: "moderate",
    question: String.raw`What is $\dfrac{d}{dx}\left[\arctan\left(x^{2}\right)\right]$?`,
    choices: [String.raw`$\frac{2x}{1 + x^{4}}$`, String.raw`$\frac{1}{1 + x^{4}}$`, String.raw`$\frac{2x}{1 + x^{2}}$`, String.raw`$\frac{2x}{\sqrt{1 - x^{4}}}$`],
    why: [
      String.raw`$\dfrac{d}{dx}\arctan u = \dfrac{u'}{1 + u^{2}}$ with $u = x^{2}$, $u' = 2x$, and $u^{2} = x^{4}$.`,
      String.raw`This leaves out $u'$.`,
      String.raw`The denominator uses $u^{2}$, the square of the inside, not $x^{2}$.`,
      String.raw`That is the $\arcsin$ form.`,
    ], answer: 0 },
  { id: "bq304-002", type: "mcq", skill: "u3", topic: "3.4", calc: false, difficulty: "moderate",
    question: String.raw`What is $\dfrac{d}{dx}\left[\arctan\left(x^{5}\right)\right]$?`,
    choices: [String.raw`$\frac{5x^{4}}{1 + x^{10}}$`, String.raw`$\frac{1}{1 + x^{10}}$`, String.raw`$\frac{5x^{4}}{1 + x^{2}}$`, String.raw`$\frac{5x^{4}}{\sqrt{1 - x^{10}}}$`],
    why: [
      String.raw`$\dfrac{d}{dx}\arctan u = \dfrac{u'}{1 + u^{2}}$ with $u = x^{5}$, $u' = 5x^{4}$, and $u^{2} = x^{10}$.`,
      String.raw`This leaves out $u'$.`,
      String.raw`The denominator uses $u^{2}$, the square of the inside, not $x^{2}$.`,
      String.raw`That is the $\arcsin$ form.`,
    ], answer: 0 },
  { id: "bq304-003", type: "mcq", skill: "u3", topic: "3.4", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = \arcsin\left(\dfrac{x}{4}\right)$, what is $f'(1)$?`,
    choices: [String.raw`$\frac{\sqrt{15}}{15}$`, String.raw`$\frac{4 \sqrt{15}}{15}$`, String.raw`$- \frac{\sqrt{15}}{15}$`, String.raw`$\frac{4}{17}$`],
    why: [
      String.raw`$f'(x) = \dfrac{1}{\sqrt{1 - \left(\frac{x}{4}\right)^{2}}} \cdot \dfrac{1}{4}$; at $x = 1$ this is $\frac{\sqrt{15}}{15}$.`,
      String.raw`This leaves out the factor $\dfrac{1}{4}$ from the chain rule.`,
      String.raw`That is the derivative of $\arccos$, which has a negative sign.`,
      String.raw`That uses the $\arctan$ form, $\dfrac{1}{1 + u^{2}}$.`,
    ], answer: 0 },
  { id: "bq304-004", type: "mcq", skill: "u3", topic: "3.4", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = \arctan\left(e^{4x}\right)$, what is $f'(0)$?`,
    choices: [String.raw`$2$`, String.raw`$\frac{1}{2}$`, String.raw`$4$`, String.raw`$\frac{\pi}{4}$`],
    why: [
      String.raw`$f'(x) = \dfrac{4e^{4x}}{1 + e^{8x}}$, so $f'(0) = \dfrac{4}{1 + 1} = 2$.`,
      String.raw`This is $\dfrac{1}{1 + u^{2}}$ at $u = 1$ without the factor $u' = 4e^{4x}$.`,
      String.raw`This is $u' = 4e^{4x}$ at $x = 0$ without the factor $\dfrac{1}{1 + u^{2}}$.`,
      String.raw`This is $f(0) = \arctan 1$, the value of the function, not its derivative.`,
    ], answer: 0 },
  { id: "bq304-m1", type: "mcq", skill: "u3", topic: "3.4", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = \arcsin(2x)$, what is $f'\left(\dfrac{1}{4}\right)$?`,
    choices: [String.raw`$\dfrac{4\sqrt{3}}{3}$`, String.raw`$\dfrac{2\sqrt{3}}{3}$`, String.raw`$-\dfrac{4\sqrt{3}}{3}$`, String.raw`$\dfrac{8}{5}$`],
    why: [
      String.raw`$f'(x) = \dfrac{2}{\sqrt{1 - 4x^{2}}}$, so $f'\left(\tfrac{1}{4}\right) = \dfrac{2}{\sqrt{3/4}} = \dfrac{4}{\sqrt{3}} = \dfrac{4\sqrt{3}}{3}$.`,
      String.raw`This leaves out the factor $2$, the derivative of the inside function $2x$.`,
      String.raw`The derivative of $\arcsin u$ is positive. The negative sign belongs to $\arccos u$.`,
      String.raw`This uses the $\arctan$ form, $\dfrac{u'}{1 + u^{2}}$, instead of $\dfrac{u'}{\sqrt{1 - u^{2}}}$.`,
    ], answer: 0 },
  { id: "bq304-m2", type: "mcq", skill: "u3", topic: "3.4", calc: false, difficulty: "moderate",
    question: String.raw`If $h(x) = \arctan(\ln x)$, what is $h'(e)$?`,
    choices: [String.raw`$\dfrac{1}{2e}$`, String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{1}{e}$`, String.raw`$\dfrac{1}{e\left(1 + e^{2}\right)}$`],
    why: [
      String.raw`$h'(x) = \dfrac{1}{1 + (\ln x)^{2}} \cdot \dfrac{1}{x}$, so $h'(e) = \dfrac{1}{1 + 1} \cdot \dfrac{1}{e} = \dfrac{1}{2e}$.`,
      String.raw`This leaves out the factor $\dfrac{1}{x}$, the derivative of $\ln x$.`,
      String.raw`This leaves out the denominator $1 + (\ln x)^{2}$, which equals $2$ at $x = e$.`,
      String.raw`This puts $x$ in the denominator as $1 + x^{2}$. The expression squared is $\ln x$, the inside function, not $x$.`,
    ], answer: 0 },
  { id: "bq304-f1a", type: "frq", skill: "u3", topic: "3.4", calc: false, set: "bq304-s1", part: "(a)", prompt: String.raw`Find $f'(x)$.`,
    rows: [{ name: "Chain rule setup", earns: String.raw`$\dfrac{1}{1 + \left(\sqrt{x}\right)^{2}} \cdot \dfrac{1}{2\sqrt{x}}$` }, { name: "Answer", earns: String.raw`$f'(x) = \dfrac{1}{2\sqrt{x}\,(1 + x)}$` }],
    solution: String.raw`With $u = \sqrt{x}$, $f'(x) = \dfrac{1}{1 + u^{2}} \cdot u' = \dfrac{1}{1 + x} \cdot \dfrac{1}{2\sqrt{x}} = \dfrac{1}{2\sqrt{x}\,(1 + x)}$.` },
  { id: "bq304-f1b", type: "frq", skill: "u3", topic: "3.4", calc: false, set: "bq304-s1", part: "(b)", prompt: String.raw`Write an equation for the line tangent to the graph of $f$ at $x = 3$.`,
    rows: [{ name: "Tangent line", earns: String.raw`$y - \dfrac{\pi}{3} = \dfrac{\sqrt{3}}{24}(x - 3)$, using $f(3) = \dfrac{\pi}{3}$ and $f'(3) = \dfrac{1}{8\sqrt{3}}$` }],
    solution: String.raw`$f(3) = \arctan\left(\sqrt{3}\right) = \dfrac{\pi}{3}$ and $f'(3) = \dfrac{1}{2\sqrt{3}\,(4)} = \dfrac{1}{8\sqrt{3}} = \dfrac{\sqrt{3}}{24}$. The tangent line is $y - \dfrac{\pi}{3} = \dfrac{\sqrt{3}}{24}(x - 3)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq304", name: "Topic 3.4 Quiz: Inverse Trigonometric Functions", group: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
