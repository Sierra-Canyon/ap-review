// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq609-s1": { name: "Two integrals by substitution", label: "Free response", intro: String.raw`Use substitution to evaluate each integral.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator is not allowed.` }] }] },
};

const items = [
  { id: "bq609-001", type: "mcq", skill: "u6", topic: "6.9", calc: false, difficulty: "easy",
    question: String.raw`$\displaystyle\int 2x\left(x^{2} - 3\right)^{4}\,dx =$`,
    choices: [String.raw`$\frac{1}{5}\left(x^{2} - 3\right)^{5} + C$`, String.raw`$\frac{1}{10}\left(x^{2} - 3\right)^{5} + C$`, String.raw`$\frac{x^{2}}{5}\left(x^{2} - 3\right)^{5} + C$`, String.raw`$8x\left(x^{2} - 3\right)^{3} + C$`],
    why: [
      String.raw`Let $u = x^{2} - 3$, so $du = 2x\,dx$. Then $\displaystyle\int u^{4}\,du = \dfrac{u^{5}}{5} + C$.`,
      String.raw`This divides by $2$ as if $du = x\,dx$. Here $du = 2x\,dx$ exactly, so no constant adjustment is needed.`,
      String.raw`This antidifferentiates the factor $2x$ and the power separately and multiplies the results.`,
      String.raw`This lowers the exponent, as when differentiating. Antidifferentiating raises it.`,
    ], answer: 0 },
  { id: "bq609-002", type: "mcq", skill: "u6", topic: "6.9", calc: false, difficulty: "moderate",
    question: String.raw`What is the value of $\displaystyle\int_{1}^{e^{2}} \frac{(\ln x)^{3}}{x}\,dx$?`,
    choices: [String.raw`$4$`, String.raw`$\frac{8}{3}$`, String.raw`$12$`, String.raw`$\frac{e^{8} - 1}{4}$`],
    why: [
      String.raw`Let $u = \ln x$, so $du = \dfrac{dx}{x}$. When $x = 1$, $u = 0$; when $x = e^{2}$, $u = 2$. The value is $\displaystyle\int_{0}^{2} u^{3}\,du = 4$.`,
      String.raw`This uses $\dfrac{u^{3}}{3}$ as the antiderivative of $u^{3}$. The exponent goes up to $4$, and the division is by $4$.`,
      String.raw`This differentiates $u^{3}$ instead of antidifferentiating it.`,
      String.raw`This keeps the $x$-limits $1$ and $e^{2}$ in place of the $u$-limits $\ln 1 = 0$ and $\ln e^{2} = 2$.`,
    ], answer: 0 },
  { id: "bq609-003", type: "mcq", skill: "u6", topic: "6.9", calc: false, difficulty: "difficult",
    question: String.raw`$\displaystyle\int x(x - 1)^{4}\,dx =$`,
    choices: [String.raw`$\frac{(x - 1)^{6}}{6} + \frac{(x - 1)^{5}}{5} + C$`, String.raw`$\frac{x(x - 1)^{5}}{5} + C$`, String.raw`$\frac{(x - 1)^{6}}{6} + C$`, String.raw`$\frac{x^{2}(x - 1)^{5}}{10} + C$`],
    why: [
      String.raw`Let $u = x - 1$, so $x = u + 1$ and $du = dx$. Then $\displaystyle\int (u + 1)u^{4}\,du = \displaystyle\int \left(u^{5} + u^{4}\right)du = \dfrac{u^{6}}{6} + \dfrac{u^{5}}{5} + C$.`,
      String.raw`This treats the factor $x$ as a constant. It is not constant, so it must be written in terms of $u$ before integrating.`,
      String.raw`This writes $x$ as $u$ instead of $u + 1$, leaving out the second term.`,
      String.raw`This antidifferentiates the two factors separately and multiplies. The antiderivative of a product is not the product of antiderivatives.`,
    ], answer: 0 },
  { id: "bq609-004", type: "mcq", skill: "u6", topic: "6.9", calc: false, difficulty: "difficult",
    question: String.raw`Using the substitution $u = \cos x$, the integral $\displaystyle\int_{0}^{\pi/3} \sin x\sqrt{\cos x}\,dx$ is equal to which of the following?`,
    choices: [String.raw`$\displaystyle\int_{\frac{1}{2}}^{1} \sqrt{u}\,du$`, String.raw`$\displaystyle\int_{1}^{\frac{1}{2}} \sqrt{u}\,du$`, String.raw`$-\displaystyle\int_{\frac{1}{2}}^{1} \sqrt{u}\,du$`, String.raw`$-\displaystyle\int_{0}^{\pi/3} \sqrt{u}\,du$`],
    why: [
      String.raw`$du = -\sin x\,dx$, so the integral is $-\displaystyle\int_{1}^{\frac{1}{2}} \sqrt{u}\,du$, since $\cos 0 = 1$ and $\cos \dfrac{\pi}{3} = \frac{1}{2}$. Reversing the limits removes the negative sign: $\displaystyle\int_{\frac{1}{2}}^{1} \sqrt{u}\,du$.`,
      String.raw`This changes the limits but drops the negative sign from $du = -\sin x\,dx$.`,
      String.raw`This uses the negative sign and also reverses the limits. Either one alone accounts for the sign; using both changes the sign twice.`,
      String.raw`This keeps the $x$-limits. In terms of $u$, the limits are $\cos 0 = 1$ and $\cos$ of the upper limit.`,
    ], answer: 0 },
  { id: "bq609-005", type: "mcq", skill: "u6", topic: "6.9", calc: false, difficulty: "difficult",
    question: String.raw`The function $f$ is continuous, $\displaystyle\int_{0}^{1} f(x)\,dx = 4$, and $\displaystyle\int_{0}^{5} f(x)\,dx = 13$. What is the value of $\displaystyle\int_{0}^{2} f(2x + 1)\,dx$?`,
    choices: [String.raw`$\frac{9}{2}$`, String.raw`$18$`, String.raw`$9$`, String.raw`$\frac{13}{2}$`],
    why: [
      String.raw`Let $u = 2x + 1$, so $dx = \dfrac{1}{2}du$, and $u$ runs from $1$ to $5$. The value is $\dfrac{1}{2}\displaystyle\int_{1}^{5} f(u)\,du = \dfrac{1}{2}\left(13 - 4\right) = \frac{9}{2}$.`,
      String.raw`This multiplies by $2$. With $u = 2x + 1$, $du = 2\,dx$, so $dx = \dfrac{1}{2}du$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2}$ from $dx = \dfrac{1}{2}du$.`,
      String.raw`This changes only the upper limit. At $x = 0$, $u = 1$, so the integral runs from $u = 1$, not $u = 0$.`,
    ], answer: 0 },
  { id: "bq609-006", type: "mcq", skill: "u6", topic: "6.9", calc: false, difficulty: "difficult",
    question: String.raw`The function $f$ satisfies $f'(x) = 3x^{2}\sqrt{x^{3} + 1}$ and $f(0) = 4$. What is the value of $f(2)$?`,
    choices: [String.raw`$\frac{64}{3}$`, String.raw`$\frac{52}{3}$`, String.raw`$22$`, String.raw`$43$`],
    why: [
      String.raw`$f(2) = f(0) + \displaystyle\int_{0}^{2} 3x^{2}\sqrt{x^{3} + 1}\,dx$. With $u = x^{3} + 1$, $du = 3x^{2}\,dx$ and $u$ runs from $1$ to $9$: $\displaystyle\int_{1}^{9} u^{1/2}\,du = \dfrac{2}{3}(27 - 1) = \dfrac{52}{3}$. So $f(2) = 4 + \dfrac{52}{3} = \frac{64}{3}$.`,
      String.raw`This is the change in $f$ from $x = 0$ to $x = 2$. The starting value $f(0)$ must be added.`,
      String.raw`This leaves out the value at the lower limit. When $x = 0$, $u = 1$, so $\dfrac{2}{3}(1)^{3/2}$ must be subtracted.`,
      String.raw`This multiplies by $\dfrac{3}{2}$ instead of dividing by it. The antiderivative of $u^{1/2}$ is $\dfrac{2}{3}u^{3/2}$.`,
    ], answer: 0 },
  { id: "bq609-f1a", type: "frq", skill: "u6", topic: "6.9", calc: false, set: "bq609-s1", part: "(a)", prompt: String.raw`Find $\displaystyle\int \dfrac{x^{2}}{x^{3} + 5}\,dx$.`,
    rows: [{ name: "Substitution", earns: String.raw`Substitutes $u = x^{3} + 5$ with $du = 3x^{2}\,dx$ and writes $\dfrac{1}{3}\displaystyle\int \dfrac{1}{u}\,du$` }, { name: "Answer", earns: String.raw`$\dfrac{1}{3}\ln\left|x^{3} + 5\right| + C$` }],
    solution: String.raw`Let $u = x^{3} + 5$. Then $du = 3x^{2}\,dx$, so $x^{2}\,dx = \dfrac{1}{3}\,du$.
$$\int \dfrac{x^{2}}{x^{3} + 5}\,dx = \dfrac{1}{3}\int \dfrac{1}{u}\,du = \dfrac{1}{3}\ln|u| + C = \dfrac{1}{3}\ln\left|x^{3} + 5\right| + C.$$` },
  { id: "bq609-f1b", type: "frq", skill: "u6", topic: "6.9", calc: false, set: "bq609-s1", part: "(b)", prompt: String.raw`Evaluate $\displaystyle\int_{0}^{\pi/4} e^{\tan x}\sec^{2}x\,dx$.`,
    rows: [{ name: "Substitution and limits", earns: String.raw`Substitutes $u = \tan x$, $du = \sec^{2}x\,dx$, and changes the limits to $0$ and $1$` }, { name: "Answer", earns: String.raw`$e - 1$` }],
    solution: String.raw`Let $u = \tan x$. Then $du = \sec^{2}x\,dx$. When $x = 0$, $u = 0$. When $x = \dfrac{\pi}{4}$, $u = 1$.
$$\int_{0}^{\pi/4} e^{\tan x}\sec^{2}x\,dx = \int_{0}^{1} e^{u}\,du = e^{u}\Big|_{0}^{1} = e - 1.$$` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq609", name: "Topic 6.9 Quiz: Integrating Using Substitution", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
