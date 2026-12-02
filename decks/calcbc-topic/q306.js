// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq306-s1": { name: "Second derivative of a composite function", label: "Free response", intro: String.raw`Let $f(x) = \sin\left(x^{2}\right)$.`, sources: [] },
};

const items = [
  { id: "bq306-001", type: "mcq", skill: "u3", topic: "3.6", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = 2 x^{4} - 2 x^{3} - 7 x$, what is $f''(1)$?`,
    choices: [String.raw`$12$`, String.raw`$-5$`, String.raw`$18$`, String.raw`$36$`],
    why: [
      String.raw`$f'(x) = 8 x^{3} - 6 x^{2} - 7$ and $f''(x) = 12 x \left(2 x - 1\right)$, so $f''(1) = 12$.`,
      String.raw`This is $f'(1)$, the first derivative.`,
      String.raw`The second derivative of $cx^{3}$ is $6cx$, not $3cx$.`,
      String.raw`This is the third derivative.`,
    ], answer: 0 },
  { id: "bq306-002", type: "mcq", skill: "u3", topic: "3.6", calc: false, difficulty: "easy",
    question: String.raw`What is $\dfrac{d^{2}}{dx^{2}}\left[\cos x\right]$?`,
    choices: [String.raw`$- \cos x$`, String.raw`$\sin x$`, String.raw`$\cos x$`, String.raw`$- \sin x$`],
    why: [
      String.raw`Differentiating $2$ times: $- \sin x$, then $- \cos x$.`,
      String.raw`$\sin x$ comes after three derivatives, not two.`,
      String.raw`$\cos x$ is the function itself, before any derivative.`,
      String.raw`$- \sin x$ comes after one derivative, not two.`,
    ], answer: 0 },
  { id: "bq306-003", type: "mcq", skill: "u3", topic: "3.6", calc: false, difficulty: "moderate",
    question: String.raw`What is $\dfrac{d^{34}}{dx^{34}}\left[\cos x\right]$?`,
    choices: [String.raw`$- \cos x$`, String.raw`$\sin x$`, String.raw`$\cos x$`, String.raw`$- \sin x$`],
    why: [
      String.raw`The derivatives of $\cos x$ repeat every $4$. Since $34 = 4(8) + 2$, derivative number $34$ is the same as derivative number $2$, which is $- \cos x$.`,
      String.raw`$\sin x$ is derivative number $3$ in the cycle (or $7$, $11$, and so on), but $34$ leaves remainder $2$ when divided by $4$.`,
      String.raw`$\cos x$ is derivative number $0$ in the cycle (or $4$, $8$, and so on), but $34$ leaves remainder $2$ when divided by $4$.`,
      String.raw`$- \sin x$ is derivative number $1$ in the cycle (or $5$, $9$, and so on), but $34$ leaves remainder $2$ when divided by $4$.`,
    ], answer: 0 },
  { id: "bq306-004", type: "mcq", skill: "u3", topic: "3.6", calc: false, difficulty: "easy",
    question: String.raw`If $f(x) = 2 x^{4} + 3 x^{3} + 3 x$, what is $f''(1)$?`,
    choices: [String.raw`$42$`, String.raw`$20$`, String.raw`$33$`, String.raw`$66$`],
    why: [
      String.raw`$f'(x) = 8 x^{3} + 9 x^{2} + 3$ and $f''(x) = 6 x \left(4 x + 3\right)$, so $f''(1) = 42$.`,
      String.raw`This is $f'(1)$, the first derivative.`,
      String.raw`The second derivative of $cx^{3}$ is $6cx$, not $3cx$.`,
      String.raw`This is the third derivative.`,
    ], answer: 0 },
  { id: "bq306-005", type: "mcq", skill: "u3", topic: "3.6", calc: false, difficulty: "moderate",
    question: String.raw`What is $\dfrac{d^{6}}{dx^{6}}\left[\sin x\right]$?`,
    choices: [String.raw`$- \sin x$`, String.raw`$\sin x$`, String.raw`$\cos x$`, String.raw`$- \cos x$`],
    why: [
      String.raw`The derivatives of $\sin x$ repeat every $4$. Since $6 = 4(1) + 2$, derivative number $6$ is the same as derivative number $2$, which is $- \sin x$.`,
      String.raw`$\sin x$ is derivative number $0$ in the cycle (or $4$, $8$, and so on), but $6$ leaves remainder $2$ when divided by $4$.`,
      String.raw`$\cos x$ is derivative number $1$ in the cycle (or $5$, $9$, and so on), but $6$ leaves remainder $2$ when divided by $4$.`,
      String.raw`$- \cos x$ is derivative number $3$ in the cycle (or $7$, $11$, and so on), but $6$ leaves remainder $2$ when divided by $4$.`,
    ], answer: 0 },
  { id: "bq306-006", type: "mcq", skill: "u3", topic: "3.6", calc: false, difficulty: "difficult",
    question: String.raw`For the curve $x^{2} + y^{2} = 25$, $\dfrac{dy}{dx} = -\dfrac{x}{y}$. What is $\dfrac{d^{2}y}{dx^{2}}$ at the point $(3, 4)$?`,
    choices: [String.raw`$- \frac{25}{64}$`, String.raw`$- \frac{3}{4}$`, String.raw`$- \frac{1}{4}$`, String.raw`$\frac{25}{64}$`],
    why: [
      String.raw`By the quotient rule, $\dfrac{d^{2}y}{dx^{2}} = -\dfrac{y - x\frac{dy}{dx}}{y^{2}}$. Substituting $\dfrac{dy}{dx} = -\dfrac{x}{y}$ gives $-\dfrac{x^{2} + y^{2}}{y^{3}} = -\dfrac{25}{64}$ at this point.`,
      String.raw`This is $\dfrac{dy}{dx}$, the first derivative.`,
      String.raw`This differentiates $-\dfrac{x}{y}$ as if $y$ were a constant, giving $-\dfrac{1}{y}$.`,
      String.raw`The sign is lost when $-\dfrac{x}{y}$ is substituted for $\dfrac{dy}{dx}$.`,
    ], answer: 0 },
  { id: "bq306-f1a", type: "frq", skill: "u3", topic: "3.6", calc: false, set: "bq306-s1", part: "(a)", prompt: String.raw`Find $f'(x)$ and $f''(x)$.`,
    rows: [{ name: "First derivative", earns: String.raw`$f'(x) = 2x\cos\left(x^{2}\right)$` }, { name: "Second derivative", earns: String.raw`$f''(x) = 2\cos\left(x^{2}\right) - 4x^{2}\sin\left(x^{2}\right)$` }],
    solution: String.raw`By the chain rule, $f'(x) = \cos\left(x^{2}\right) \cdot 2x = 2x\cos\left(x^{2}\right)$. By the product rule and chain rule, $f''(x) = 2\cos\left(x^{2}\right) + 2x \cdot \left(-\sin\left(x^{2}\right) \cdot 2x\right) = 2\cos\left(x^{2}\right) - 4x^{2}\sin\left(x^{2}\right)$.` },
  { id: "bq306-f1b", type: "frq", skill: "u3", topic: "3.6", calc: false, set: "bq306-s1", part: "(b)", prompt: String.raw`Find $f''\left(\sqrt{\pi}\right)$. Is the graph of $f$ concave up or concave down at $x = \sqrt{\pi}$? Give a reason.`,
    rows: [{ name: "Value and conclusion", earns: String.raw`$f''\left(\sqrt{\pi}\right) = -2$; concave down because $f'' < 0$` }],
    solution: String.raw`$f''\left(\sqrt{\pi}\right) = 2\cos(\pi) - 4\pi\sin(\pi) = 2(-1) - 0 = -2$. Since $f''\left(\sqrt{\pi}\right) < 0$, the graph of $f$ is concave down at $x = \sqrt{\pi}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq306", name: "Topic 3.6 Quiz: Higher-Order Derivatives", group: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
