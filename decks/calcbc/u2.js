// AP Calculus BC review, Unit 2: free response (and multiple choice the generator does not cover), written for this course.
import { graph } from "../../plot.js";
export const sets = {
  "bc2r-s1": { name: "A growing crystal", label: "Free response", intro: String.raw`In a laboratory, the mass of a crystal is modeled by $M(t) = 40 + 3t\ln t$ grams, where $t$ is the time in hours and $1 \le t \le 4$.`, sources: [{ title: "", blocks: [{ p: String.raw`A graphing calculator is allowed. Give decimal answers to three decimal places.` }] }] },
  "bc2r-s2": { name: "Values of f and g", label: "Free response", intro: String.raw`The functions $f$ and $g$ are differentiable for all real numbers. The table gives selected values of $f$, $f'$, $g$, and $g'$.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$f(x)$", "$f'(x)$", "$g(x)$", "$g'(x)$"], rows: [["$1$", "$3$", "$-2$", "$4$", "$5$"], ["$2$", "$-1$", "$6$", "$2$", "$-3$"], ["$3$", "$5$", "$1$", "$-2$", "$4$"]] } }, { p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
  "bc2r-s3": { name: "A piecewise function", label: "Free response", intro: String.raw`Let $f$ be the function defined by $f(x) = \begin{cases} 2e^{x} + x, & x < 0 \\ a\sin x + b\cos x, & x \ge 0 \end{cases}$, where $a$ and $b$ are constants. The function $f$ is differentiable at $x = 0$.`, sources: [{ title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

export default [
  { id: "bc2r-f1a", type: "frq", skill: "u2", topic: "2.1", calc: true, set: "bc2r-s1", part: "(a)",
    prompt: String.raw`Find the average rate of change of $M$ over the interval $1 \le t \le 4$. Include units.`,
    rows: [{ name: "Average rate of change", earns: String.raw`$\dfrac{M(4) - M(1)}{4 - 1} = 5.545$ grams per hour, with units` }],
    solution: String.raw`$M(4) = 40 + 12\ln 4 \approx 56.636$ and $M(1) = 40 + 3(1)\ln 1 = 40$. The average rate of change is $\dfrac{M(4) - M(1)}{4 - 1} = \dfrac{12\ln 4}{3} = 4\ln 4 \approx 5.545$ grams per hour.` },
  { id: "bc2r-f1b", type: "frq", skill: "u2", topic: "2.8", calc: true, set: "bc2r-s1", part: "(b)",
    prompt: String.raw`Find $M'(t)$.`,
    rows: [
      { name: "Product rule", earns: String.raw`$3\ln t + 3t \cdot \dfrac{1}{t}$` },
      { name: "Derivative", earns: String.raw`$M'(t) = 3\ln t + 3$` },
    ],
    solution: String.raw`By the product rule, $M'(t) = 3\ln t + (3t)\left(\dfrac{1}{t}\right) = 3\ln t + 3$.` },
  { id: "bc2r-f1c", type: "frq", skill: "u2", topic: "2.1", calc: true, set: "bc2r-s1", part: "(c)",
    prompt: String.raw`Find $M'(2)$. Using correct units, explain what $M'(2)$ means in the context of the problem.`,
    rows: [
      { name: "Value", earns: String.raw`$M'(2) = 5.079$` },
      { name: "Interpretation with units", earns: String.raw`At $t = 2$ hours, the mass of the crystal is increasing at a rate of $5.079$ grams per hour` },
    ],
    solution: String.raw`$M'(2) = 3\ln 2 + 3 \approx 5.079$. Two hours after the start, the mass of the crystal is increasing at a rate of $5.079$ grams per hour.` },
  { id: "bc2r-f1d", type: "frq", skill: "u2", topic: "2.1", calc: true, set: "bc2r-s1", part: "(d)",
    prompt: String.raw`Find the value of $t$ in the interval $1 < t < 4$ at which the instantaneous rate of change of $M$ equals the average rate of change of $M$ over the interval $1 \le t \le 4$.`,
    rows: [
      { name: "Equation", earns: String.raw`$M'(t) = 4\ln 4$ (the average rate of change from part (a))` },
      { name: "Answer", earns: String.raw`$t = 2.336$` },
    ],
    solution: String.raw`The average rate of change is $4\ln 4$, so solve $3\ln t + 3 = 4\ln 4$. Then $\ln t = \dfrac{4\ln 4}{3} - 1 \approx 0.8459$, and $t = e^{(4\ln 4)/3 - 1} \approx 2.336$ hours. This value is in the interval $1 < t < 4$.` },

  { id: "bc2r-f2a", type: "frq", skill: "u2", topic: "2.8", calc: false, set: "bc2r-s2", part: "(a)",
    prompt: String.raw`Let $P(x) = f(x)g(x)$. Find $P'(2)$.`,
    rows: [
      { name: "Product rule", earns: String.raw`$P'(2) = f'(2)g(2) + f(2)g'(2)$` },
      { name: "Answer", earns: String.raw`$P'(2) = 6(2) + (-1)(-3) = 15$` },
    ],
    solution: String.raw`By the product rule, $P'(x) = f'(x)g(x) + f(x)g'(x)$. So $P'(2) = f'(2)g(2) + f(2)g'(2) = (6)(2) + (-1)(-3) = 12 + 3 = 15$.` },
  { id: "bc2r-f2b", type: "frq", skill: "u2", topic: "2.9", calc: false, set: "bc2r-s2", part: "(b)",
    prompt: String.raw`Let $Q(x) = \dfrac{f(x)}{g(x)}$. Write an equation of the line tangent to the graph of $Q$ at $x = 3$.`,
    rows: [
      { name: "Quotient rule", earns: String.raw`$Q'(3) = \dfrac{f'(3)g(3) - f(3)g'(3)}{\left(g(3)\right)^{2}}$` },
      { name: "Slope", earns: String.raw`$Q'(3) = \dfrac{(1)(-2) - (5)(4)}{(-2)^{2}} = -\dfrac{11}{2}$` },
      { name: "Equation", earns: String.raw`$y + \dfrac{5}{2} = -\dfrac{11}{2}(x - 3)$, using $Q(3) = -\dfrac{5}{2}$` },
    ],
    solution: String.raw`By the quotient rule, $Q'(x) = \dfrac{f'(x)g(x) - f(x)g'(x)}{\left(g(x)\right)^{2}}$. So $Q'(3) = \dfrac{(1)(-2) - (5)(4)}{(-2)^{2}} = \dfrac{-22}{4} = -\dfrac{11}{2}$.

$Q(3) = \dfrac{f(3)}{g(3)} = \dfrac{5}{-2} = -\dfrac{5}{2}$. An equation of the tangent line is $y + \dfrac{5}{2} = -\dfrac{11}{2}(x - 3)$.` },
  { id: "bc2r-f2c", type: "frq", skill: "u2", topic: "2.8", calc: false, set: "bc2r-s2", part: "(c)",
    prompt: String.raw`Let $s(x) = x^{3}g(x) + 4f(x)$. Find $s'(1)$.`,
    rows: [
      { name: "Derivative of s", earns: String.raw`$s'(x) = 3x^{2}g(x) + x^{3}g'(x) + 4f'(x)$` },
      { name: "Answer", earns: String.raw`$s'(1) = 3(4) + 1(5) + 4(-2) = 9$` },
    ],
    solution: String.raw`By the product rule and the constant multiple rule, $s'(x) = 3x^{2}g(x) + x^{3}g'(x) + 4f'(x)$. So $s'(1) = 3(1)^{2}(4) + (1)^{3}(5) + 4(-2) = 12 + 5 - 8 = 9$.` },

  { id: "bc2r-f3a", type: "frq", skill: "u2", topic: "2.4", calc: false, set: "bc2r-s3", part: "(a)",
    prompt: String.raw`Find the values of $a$ and $b$. Justify your answer.`,
    rows: [
      { name: "Continuity", earns: String.raw`$f$ is continuous at $x = 0$ because it is differentiable there, so $\displaystyle\lim_{x \to 0^{-}} \left(2e^{x} + x\right) = 2 = f(0) = b$` },
      { name: "Derivative condition", earns: String.raw`The derivatives from the left and from the right are equal at $x = 0$: $2e^{0} + 1 = a\cos 0 - b\sin 0$` },
      { name: "Values", earns: String.raw`$a = 3$ and $b = 2$` },
    ],
    solution: String.raw`Because $f$ is differentiable at $x = 0$, it is continuous at $x = 0$. The limit from the left is $2e^{0} + 0 = 2$, and $f(0) = a\sin 0 + b\cos 0 = b$. So $b = 2$.

Because $f$ is differentiable at $x = 0$, the derivatives from the left and from the right are equal. For $x < 0$, $f'(x) = 2e^{x} + 1$, which approaches $3$ as $x \to 0^{-}$. For $x > 0$, $f'(x) = a\cos x - b\sin x$, which approaches $a$ as $x \to 0^{+}$. So $a = 3$.` },
  { id: "bc2r-f3b", type: "frq", skill: "u2", topic: "2.7", calc: false, set: "bc2r-s3", part: "(b)",
    prompt: String.raw`Write an equation of the line tangent to the graph of $f$ at $x = \dfrac{\pi}{2}$.`,
    rows: [
      { name: "Slope", earns: String.raw`$f'\left(\dfrac{\pi}{2}\right) = 3\cos\dfrac{\pi}{2} - 2\sin\dfrac{\pi}{2} = -2$` },
      { name: "Equation", earns: String.raw`$y - 3 = -2\left(x - \dfrac{\pi}{2}\right)$, using $f\left(\dfrac{\pi}{2}\right) = 3$` },
    ],
    solution: String.raw`For $x \ge 0$, $f(x) = 3\sin x + 2\cos x$ and $f'(x) = 3\cos x - 2\sin x$. Then $f\left(\dfrac{\pi}{2}\right) = 3(1) + 2(0) = 3$ and $f'\left(\dfrac{\pi}{2}\right) = 3(0) - 2(1) = -2$. An equation of the tangent line is $y - 3 = -2\left(x - \dfrac{\pi}{2}\right)$.` },
  { id: "bc2r-f3c", type: "frq", skill: "u2", topic: "2.10", calc: false, set: "bc2r-s3", part: "(c)",
    prompt: String.raw`Let $h(x) = f(x)\tan x$ for $0 < x < \dfrac{\pi}{2}$. Find $h'\left(\dfrac{\pi}{4}\right)$.`,
    rows: [
      { name: "Product rule", earns: String.raw`$h'(x) = f'(x)\tan x + f(x)\sec^{2} x$` },
      { name: "Values of f and f'", earns: String.raw`$f\left(\dfrac{\pi}{4}\right) = \dfrac{5\sqrt{2}}{2}$ and $f'\left(\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}$` },
      { name: "Answer", earns: String.raw`$h'\left(\dfrac{\pi}{4}\right) = \dfrac{11\sqrt{2}}{2}$` },
    ],
    solution: String.raw`By the product rule, $h'(x) = f'(x)\tan x + f(x)\sec^{2} x$. For $0 < x < \dfrac{\pi}{2}$, $f(x) = 3\sin x + 2\cos x$ and $f'(x) = 3\cos x - 2\sin x$.

$f\left(\dfrac{\pi}{4}\right) = \dfrac{3\sqrt{2}}{2} + \dfrac{2\sqrt{2}}{2} = \dfrac{5\sqrt{2}}{2}$ and $f'\left(\dfrac{\pi}{4}\right) = \dfrac{3\sqrt{2}}{2} - \dfrac{2\sqrt{2}}{2} = \dfrac{\sqrt{2}}{2}$. Also $\tan\dfrac{\pi}{4} = 1$ and $\sec^{2}\dfrac{\pi}{4} = 2$. So
$$h'\left(\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}(1) + \dfrac{5\sqrt{2}}{2}(2) = \dfrac{\sqrt{2}}{2} + 5\sqrt{2} = \dfrac{11\sqrt{2}}{2}.$$` },
];
