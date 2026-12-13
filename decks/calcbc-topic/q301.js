// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq301-s1": { name: "Derivatives from a table", label: "Free response", intro: String.raw`The function $f$ is differentiable for all real numbers. Selected values of $f$ and $f'$ are given in the table.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`, String.raw`$4$`], rows: [[String.raw`$f(x)$`, "$4$", "$1$", "$6$", "$9$"], [String.raw`$f'(x)$`, "$3$", "$-2$", "$5$", "$7$"]] } }] }] },
};

const items = [
  { id: "bq301-001", type: "mcq", skill: "u3", topic: "3.1", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = \left(3 x^{2} + 4\right)^{3}$, what is $f'(-1)$?`,
    choices: [String.raw`$-882$`, String.raw`$147$`, String.raw`$-441$`, String.raw`$108$`],
    why: [
      String.raw`$f'(x) = 3\left(3 x^{2} + 4\right)^{2} \cdot 6x$; at $x = -1$ this is $-882$.`,
      String.raw`This leaves out the derivative of the inside function.`,
      String.raw`The derivative of $3 x^{2}$ is $6 x$, not $3 x$.`,
      String.raw`This applies the power to the derivative of the inside instead of to the inside function itself.`,
    ], answer: 0 },
  { id: "bq301-002", type: "mcq", skill: "u3", topic: "3.1", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = e^{x^{3} - x}$, what is $f'(0)$?`,
    choices: [String.raw`$-1$`, String.raw`$1$`, String.raw`$0$`, String.raw`$e^{-1}$`],
    why: [
      String.raw`$f'(x) = e^{x^{3} - x} \cdot \left(3 x^{2} - 1\right)$; at $x = 0$ this is $-1$.`,
      String.raw`This is $f(0)$: it leaves out the derivative of the exponent.`,
      String.raw`This treats $e^{u}$ like a power and writes $ue^{u - 1}$. The derivative of $e^{u}$ is $e^{u}u'$.`,
      String.raw`This puts the derivative of the exponent in the exponent instead of multiplying by it.`,
    ], answer: 0 },
  { id: "bq301-003", type: "mcq", skill: "u3", topic: "3.1", calc: false, difficulty: "easy",
    question: String.raw`For a differentiable function $f$, $f(1) = -1$ and $f'(1) = 5$. If $h(x) = \left(f(x)\right)^{2}$, what is $h'(1)$?`,
    choices: [String.raw`$-10$`, String.raw`$10$`, String.raw`$-2$`, String.raw`$5$`],
    why: [
      String.raw`$h'(x) = 2\left(f(x)\right)^{1} f'(x)$, so $h'(1) = 2(-1)^{1}(5) = -10$.`,
      String.raw`This is $2f'(1)$. It leaves out the factor $f(1) = -1$.`,
      String.raw`This leaves out the factor $f'(1) = 5$.`,
      String.raw`This is $f'(1)$ alone. The chain rule also brings down the power $2$ and keeps the factor $f(1)$: $h'(1) = 2f(1)f'(1)$.`,
    ], answer: 0 },
  { id: "bq301-004", type: "mcq", skill: "u3", topic: "3.1", calc: false, difficulty: "easy",
    question: String.raw`What is $\dfrac{d}{dx}\left[\tan(4x)\right]$?`,
    choices: [String.raw`$4\sec^{2}(4x)$`, String.raw`$\sec^{2}(4x)$`, String.raw`$4\sec(4x)\tan(4x)$`, String.raw`$\sec^{2}(4)$`],
    why: [
      String.raw`The derivative of $\tan u$ is $\sec^{2}u \cdot u'$, and $u' = 4$.`,
      String.raw`This leaves out the derivative of the inside, $4$.`,
      String.raw`That is the derivative of $\sec u$, not $\tan u$.`,
      String.raw`This replaces the inside, $4x$, with its derivative, $4$.`,
    ], answer: 0 },
  { id: "bq301-005", type: "mcq", skill: "u3", topic: "3.1", calc: false, difficulty: "moderate",
    question: String.raw`What is $\dfrac{d}{dx}\left[\sin^{4}(3x)\right]$?`,
    choices: [String.raw`$12\sin^{3}(3x)\cos(3x)$`, String.raw`$4\sin^{3}(3x)\cos(3x)$`, String.raw`$12\sin^{3}(3x)$`, String.raw`$12\cos^{3}(3x)$`],
    why: [
      String.raw`Write $\sin^{4}(3x) = \left(\sin(3x)\right)^{4}$. The chain rule is used twice: $4\sin^{3}(3x)$, times the derivative of $\sin(3x)$, times $3$, the derivative of $3x$.`,
      String.raw`This leaves out the factor $3$, the derivative of the innermost function $3x$.`,
      String.raw`This differentiates the fourth power and multiplies by $3$, but leaves out the derivative of the sine, $\cos(3x)$.`,
      String.raw`This differentiates the sine and keeps the power: $\cos^{3}(3x)$ is not the derivative of $\sin^{4}(3x)$. The power rule gives $4\sin^{3}(3x)$, which is then multiplied by $\cos(3x)$ and $3$.`,
    ], answer: 0 },
  { id: "bq301-006", type: "mcq", skill: "u3", topic: "3.1", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = 5^{\sqrt{x}}$, what is $f'(4)$?`,
    choices: [String.raw`$\frac{25\ln 5}{4}$`, String.raw`$\frac{25}{4}$`, String.raw`$25\ln 5$`, String.raw`$\frac{5}{2}$`],
    why: [
      String.raw`$f'(x) = 5^{\sqrt{x}}\ln 5 \cdot \dfrac{1}{2\sqrt{x}}$. At $x = 4$: $25\ln 5 \cdot \dfrac{1}{4} = \frac{25\ln 5}{4}$.`,
      String.raw`This leaves out the factor $\ln 5$; only $e^{u}$ is its own derivative.`,
      String.raw`This leaves out the derivative of the exponent, $\dfrac{1}{2\sqrt{x}}$.`,
      String.raw`This uses the power rule on $b^{u}$, lowering the exponent by $1$. The power rule needs a variable base and a constant exponent.`,
    ], answer: 0 },
  { id: "bq301-f1a", type: "frq", skill: "u3", topic: "3.1", calc: false, set: "bq301-s1", part: "(a)", prompt: String.raw`Let $p(x) = f\left(x^{2} - 1\right)$. Find $p'(2)$.`,
    rows: [{ name: "Chain rule setup", earns: String.raw`$p'(x) = f'\left(x^{2} - 1\right) \cdot 2x$` }, { name: "Answer", earns: String.raw`$p'(2) = 20$` }],
    solution: String.raw`$p'(x) = f'\left(x^{2} - 1\right) \cdot 2x$, so $p'(2) = f'(3) \cdot 4 = 5 \cdot 4 = 20$.` },
  { id: "bq301-f1b", type: "frq", skill: "u3", topic: "3.1", calc: false, set: "bq301-s1", part: "(b)", prompt: String.raw`Let $q(x) = \sqrt{f(x)}$. Find $q'(1)$.`,
    rows: [{ name: "Answer", earns: String.raw`$q'(1) = \dfrac{3}{4}$, with $q'(x) = \dfrac{f'(x)}{2\sqrt{f(x)}}$ shown or used` }],
    solution: String.raw`$q'(x) = \dfrac{1}{2\sqrt{f(x)}} \cdot f'(x)$, so $q'(1) = \dfrac{f'(1)}{2\sqrt{f(1)}} = \dfrac{3}{2\sqrt{4}} = \dfrac{3}{4}$.` },
  { id: "bq301-f1c", type: "frq", skill: "u3", topic: "3.1", calc: false, set: "bq301-s1", part: "(c)", prompt: String.raw`Let $r(x) = f\left(f(x)\right)$. Find $r'(2)$.`,
    rows: [{ name: "Answer", earns: String.raw`$r'(2) = -6$, with $r'(x) = f'\left(f(x)\right) \cdot f'(x)$ shown or used` }],
    solution: String.raw`$r'(x) = f'\left(f(x)\right) \cdot f'(x)$. Since $f(2) = 1$, $r'(2) = f'(1) \cdot f'(2) = 3 \cdot (-2) = -6$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq301", name: "Topic 3.1 Quiz: The Chain Rule", group: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
