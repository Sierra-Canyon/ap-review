// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq305-s1": { name: "Choosing a differentiation method", label: "Free response", intro: String.raw`Let $f(x) = \dfrac{\arctan x}{e^{2x}}$. The curve $C$ is given by $\arctan y + xy = \dfrac{\pi}{4} + 1$, and the point $(1, 1)$ lies on $C$.`, sources: [] },
};

const items = [
  { id: "bq305-m1", type: "mcq", skill: "u3", topic: "3.5", calc: false, difficulty: "moderate",
    question: String.raw`If $f(x) = xe^{3x}$, what is $f'(2)$?`,
    choices: [String.raw`$7e^{6}$`, String.raw`$3e^{6}$`, String.raw`$6e^{6}$`, String.raw`$4e^{6}$`],
    why: [
      String.raw`By the product rule and chain rule, $f'(x) = e^{3x} + x \cdot 3e^{3x} = e^{3x}(1 + 3x)$, so $f'(2) = 7e^{6}$.`,
      String.raw`This leaves out the factor $3$ from the chain rule: $e^{3x} + xe^{3x}$ is $3e^{6}$ at $x = 2$.`,
      String.raw`This keeps only $x \cdot 3e^{3x}$ and leaves out the term $e^{3x}$ from the product rule.`,
      String.raw`This evaluates the term $x \cdot 3e^{3x}$ as $3e^{3x}$, dropping the factor $x = 2$.`,
    ], answer: 0 },
  { id: "bq305-m2", type: "mcq", skill: "u3", topic: "3.5", calc: false, difficulty: "moderate",
    question: String.raw`If $g(x) = \ln\left(\cos(2x)\right)$, what is $g'\left(\dfrac{\pi}{6}\right)$?`,
    choices: [String.raw`$-2\sqrt{3}$`, String.raw`$-\sqrt{3}$`, String.raw`$2\sqrt{3}$`, String.raw`$-\dfrac{2\sqrt{3}}{3}$`],
    why: [
      String.raw`$g'(x) = \dfrac{-2\sin(2x)}{\cos(2x)} = -2\tan(2x)$, so $g'\left(\tfrac{\pi}{6}\right) = -2\tan\left(\tfrac{\pi}{3}\right) = -2\sqrt{3}$.`,
      String.raw`This leaves out the factor $2$, the derivative of $2x$, in the derivative of $\cos(2x)$.`,
      String.raw`The derivative of $\cos u$ is $-\sin u \cdot u'$. The negative sign is lost.`,
      String.raw`This uses $\cot$ in place of $\tan$: the ratio $\dfrac{\sin(2x)}{\cos(2x)}$ is $\tan(2x)$.`,
    ], answer: 0 },
  { id: "bq305-m3", type: "mcq", skill: "u3", topic: "3.5", calc: false, difficulty: "moderate",
    question: String.raw`The point $(-1, 2)$ lies on the curve $y^{3} + xy = 6$. What is $\dfrac{dy}{dx}$ at this point?`,
    choices: [String.raw`$-\dfrac{2}{11}$`, String.raw`$-\dfrac{1}{6}$`, String.raw`$\dfrac{2}{11}$`, String.raw`$-\dfrac{2}{13}$`],
    why: [
      String.raw`$3y^{2}\dfrac{dy}{dx} + y + x\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{y}{3y^{2} + x} = -\dfrac{2}{12 - 1} = -\dfrac{2}{11}$.`,
      String.raw`This leaves out the term $x\dfrac{dy}{dx}$ from the product rule, so the denominator is $3y^{2} = 12$.`,
      String.raw`The sign is lost when $y$ is moved to the other side.`,
      String.raw`The denominator $3y^{2} + x$ is $12 + (-1) = 11$, not $12 + 1$. The sign of $x$ is changed.`,
    ], answer: 0 },
  { id: "bq305-m4", type: "mcq", skill: "u3", topic: "3.5", calc: false, difficulty: "difficult",
    question: String.raw`If $f(x) = x^{x}$ for $x > 0$, what is $f'(2)$?`,
    choices: [String.raw`$4 + 4\ln 2$`, String.raw`$4$`, String.raw`$4\ln 2$`, String.raw`$1 + \ln 2$`],
    why: [
      String.raw`Let $y = x^{x}$. Then $\ln y = x\ln x$, so $\dfrac{y'}{y} = \ln x + 1$ and $y' = x^{x}(\ln x + 1)$. At $x = 2$: $4(\ln 2 + 1) = 4 + 4\ln 2$.`,
      String.raw`This applies the power rule, $x \cdot x^{x - 1} = x^{x}$. The exponent here is not constant.`,
      String.raw`This applies the rule for $b^{x}$, giving $x^{x}\ln x$. The base here is not constant.`,
      String.raw`This is $\dfrac{y'}{y}$ at $x = 2$. It leaves out the multiplication by $y = x^{x} = 4$.`,
    ], answer: 0 },
  { id: "bq305-m5", type: "mcq", skill: "u3", topic: "3.5", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = x^{3} + \ln x$ for $x > 0$, and let $g$ be the inverse function of $f$. What is $g'(1)$?`,
    choices: [String.raw`$\dfrac{1}{4}$`, String.raw`$4$`, String.raw`$\dfrac{1}{3}$`, String.raw`$-\dfrac{1}{4}$`],
    why: [
      String.raw`$f(1) = 1$, so $g(1) = 1$. Since $f'(x) = 3x^{2} + \dfrac{1}{x}$, $f'(1) = 4$ and $g'(1) = \dfrac{1}{f'(1)} = \dfrac{1}{4}$.`,
      String.raw`This is $f'(1)$. The derivative of the inverse is its reciprocal.`,
      String.raw`This leaves out the derivative of $\ln x$, which is $\dfrac{1}{x}$, so $f'(1)$ is taken as $3$.`,
      String.raw`This is the negative reciprocal. The slope of the inverse at the corresponding point is the plain reciprocal.`,
    ], answer: 0 },
  { id: "bq305-m6", type: "mcq", skill: "u3", topic: "3.5", calc: false, difficulty: "difficult",
    question: String.raw`If $h(x) = \dfrac{e^{2x}}{x^{2} + 1}$, what is $h'(1)$?`,
    choices: [String.raw`$\dfrac{e^{2}}{2}$`, String.raw`$-\dfrac{e^{2}}{2}$`, String.raw`$e^{2}$`, String.raw`$0$`],
    why: [
      String.raw`By the quotient rule, $h'(x) = \dfrac{2e^{2x}\left(x^{2} + 1\right) - e^{2x}(2x)}{\left(x^{2} + 1\right)^{2}}$. At $x = 1$: $\dfrac{4e^{2} - 2e^{2}}{4} = \dfrac{e^{2}}{2}$.`,
      String.raw`This reverses the order of the terms in the numerator of the quotient rule, which changes the sign.`,
      String.raw`This divides the derivatives, $\dfrac{2e^{2x}}{2x}$, instead of using the quotient rule.`,
      String.raw`This leaves out the factor $2$ in the derivative of $e^{2x}$, so the numerator is $2e^{2} - 2e^{2}$.`,
    ], answer: 0 },
  { id: "bq305-f1a", type: "frq", skill: "u3", topic: "3.5", calc: false, set: "bq305-s1", part: "(a)", prompt: String.raw`Find $f'(1)$.`,
    rows: [{ name: "Derivative", earns: String.raw`$f'(x) = \dfrac{\dfrac{1}{1 + x^{2}} \cdot e^{2x} - \arctan x \cdot 2e^{2x}}{e^{4x}}$ or an equivalent product rule form` }, { name: "Answer", earns: String.raw`$f'(1) = \dfrac{1 - \pi}{2e^{2}}$` }],
    solution: String.raw`By the quotient rule, $f'(x) = \dfrac{\dfrac{1}{1 + x^{2}} \cdot e^{2x} - \arctan x \cdot 2e^{2x}}{e^{4x}} = \dfrac{\dfrac{1}{1 + x^{2}} - 2\arctan x}{e^{2x}}$. Then $f'(1) = \dfrac{\tfrac{1}{2} - 2 \cdot \tfrac{\pi}{4}}{e^{2}} = \dfrac{1 - \pi}{2e^{2}}$.` },
  { id: "bq305-f1b", type: "frq", skill: "u3", topic: "3.5", calc: false, set: "bq305-s1", part: "(b)", prompt: String.raw`Find $\dfrac{dy}{dx}$ at the point $(1, 1)$ on the curve $C$.`,
    rows: [{ name: "Implicit differentiation", earns: String.raw`$\dfrac{1}{1 + y^{2}}\dfrac{dy}{dx} + y + x\dfrac{dy}{dx} = 0$` }, { name: "Answer", earns: String.raw`$\dfrac{dy}{dx} = -\dfrac{2}{3}$` }],
    solution: String.raw`Differentiating both sides with respect to $x$: $\dfrac{1}{1 + y^{2}}\dfrac{dy}{dx} + y + x\dfrac{dy}{dx} = 0$. At $(1, 1)$: $\dfrac{1}{2}\dfrac{dy}{dx} + 1 + \dfrac{dy}{dx} = 0$, so $\dfrac{3}{2}\dfrac{dy}{dx} = -1$ and $\dfrac{dy}{dx} = -\dfrac{2}{3}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq305", name: "Topic 3.5 Quiz: Selecting Procedures for Derivatives", group: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions", items: items.sort((a, b) => rank(a) - rank(b)) }] };
