// AP Calculus BC review, Unit 6: free response (and multiple choice the generator does not cover), written for this course.
import { graph } from "../../plot.js";
export const sets = {
  "bc6r-s1": { name: "Packages at a sorting center", label: "Free response", intro: String.raw`At a sorting center, packages arrive at the rate $A(t) = 20 + 16te^{-t/3}$ packages per hour, where $t$ is the number of hours since the shift began, for $0 \le t \le 12$. Packages are sorted at a rate $S(t)$ packages per hour. Selected values of $S(t)$ are given in the table. At $t = 0$ there are $300$ packages waiting to be sorted.`,
    sources: [{ title: "", blocks: [
      { table: { head: [String.raw`$t$ (hours)`, "$0$", "$3$", "$5$", "$8$", "$12$"], rows: [[String.raw`$S(t)$ (packages per hour)`, "$34$", "$41$", "$46$", "$40$", "$26$"]] } },
      { p: String.raw`A graphing calculator is allowed. Give decimal answers correct to three decimal places.` }] }] },
  "bc6r-s2": { name: "An accumulation function from the graph of f", label: "Free response",
    intro: String.raw`The graph of the function $f$ on $[0, 8]$ is shown. It consists of line segments and a semicircle with center $(7, 0)$. Let $g(x) = \displaystyle\int_{0}^{x} f(t)\,dt$.`,
    sources: [{ title: "", blocks: [
      { svg: graph({ x: [0, 8], y: [-2, 3], xname: "x", yname: "y", step: 1,
        segments: [[0, 2, 2, 2], [2, 2, 5, -1], [5, -1, 6, 0]],
        paths: [{ x: (t) => 7 + Math.cos(t), y: (t) => Math.sin(t), from: 0, to: Math.PI }],
        labels: [[1, 2.4, "f"]],
        alt: String.raw`Graph of f on 0 to 8. f equals 2 from x = 0 to 2, then decreases along a line through (4, 0) to (5, -1), then increases along a line to (6, 0). From x = 6 to 8 the graph is the upper half of a circle of radius 1 centered at (7, 0).` }) },
      { p: String.raw`A calculator is not allowed.` }] }] },
  "bc6r-s3": { name: "A rational function and improper integrals", label: "Free response", intro: String.raw`Let $f(x) = \dfrac{12}{(x + 1)(x + 3)}$ for $x \ge 0$.`, sources: [{ title: "", blocks: [{ p: String.raw`A calculator is not allowed.` }] }] },
};

export default [
  { id: "bc6r-m1", type: "mcq", skill: "u6", topic: "6.1", calc: false, difficulty: "moderate",
    question: String.raw`Grain is poured into an empty bin at the rate $r(t) = 6\sqrt{t}$ kilograms per minute, where $t$ is in minutes. The bin already holds $20$ kilograms of grain at $t = 0$. How many kilograms of grain are in the bin at $t = 9$?`,
    choices: [String.raw`$128$`, String.raw`$108$`, String.raw`$38$`, String.raw`$182$`],
    why: [
      String.raw`The amount at $t = 9$ is $20 + \displaystyle\int_{0}^{9} 6\sqrt{t}\,dt = 20 + 4t^{3/2}\Big|_{0}^{9} = 20 + 108 = 128$.`,
      String.raw`This is only the amount poured in, $\displaystyle\int_{0}^{9} r(t)\,dt$. It leaves out the $20$ kilograms already in the bin.`,
      String.raw`This adds the rate $r(9) = 18$ to $20$. The rate at one moment is not the amount accumulated.`,
      String.raw`This antidifferentiates $6t^{1/2}$ as $6t^{3/2}$, without dividing by $\dfrac{3}{2}$, giving $20 + 162$.`,
    ], answer: 0 },
  { id: "bc6r-m2", type: "mcq", skill: "u6", topic: "6.1", calc: false, difficulty: "easy",
    question: String.raw`Fuel is pumped into a truck's tank at the rate $p(t)$ liters per minute, where $t$ is the number of minutes since pumping began. The tank holds $35$ liters when pumping begins. Which of the following expressions gives the number of liters in the tank at $t = 6$?`,
    choices: [String.raw`$35 + \displaystyle\int_{0}^{6} p(t)\,dt$`, String.raw`$\displaystyle\int_{0}^{6} p(t)\,dt$`, String.raw`$35 + p(6)$`, String.raw`$35 + p'(6)$`],
    why: [
      String.raw`The amount in the tank is the starting amount plus the net change, which is the integral of the rate from $0$ to $6$.`,
      String.raw`This is only the fuel added during the first $6$ minutes. It leaves out the $35$ liters already in the tank.`,
      String.raw`$p(6)$ is the pumping rate at $t = 6$, in liters per minute, not an amount of fuel.`,
      String.raw`$p'(6)$ is the rate of change of the pumping rate, in liters per minute squared, not an amount of fuel.`,
    ], answer: 0 },

  { id: "bc6r-f1a", type: "frq", skill: "u6", topic: "6.1", calc: true, set: "bc6r-s1", part: "(a)", prompt: String.raw`Find the number of packages that arrive during the first $12$ hours of the shift.`,
    rows: [{ name: "Setup", earns: String.raw`$\displaystyle\int_{0}^{12} A(t)\,dt$` }, { name: "Answer", earns: String.raw`$370.813$ packages` }],
    solution: String.raw`$$\int_{0}^{12} A(t)\,dt = \int_{0}^{12}\left(20 + 16te^{-t/3}\right)dt = 370.813.$$
About $370.813$ packages arrive during the first $12$ hours.` },
  { id: "bc6r-f1b", type: "frq", skill: "u6", topic: "6.2", calc: true, set: "bc6r-s1", part: "(b)", prompt: String.raw`Use a trapezoidal sum with the four subintervals indicated by the table to approximate $\displaystyle\int_{0}^{12} S(t)\,dt$.`,
    rows: [{ name: "Setup", earns: String.raw`$\dfrac{3(34 + 41)}{2} + \dfrac{2(41 + 46)}{2} + \dfrac{3(46 + 40)}{2} + \dfrac{4(40 + 26)}{2}$` }, { name: "Answer", earns: String.raw`$460.500$` }],
    solution: String.raw`$$\int_{0}^{12} S(t)\,dt \approx \dfrac{3(34 + 41)}{2} + \dfrac{2(41 + 46)}{2} + \dfrac{3(46 + 40)}{2} + \dfrac{4(40 + 26)}{2} = 112.5 + 87 + 129 + 132 = 460.500.$$` },
  { id: "bc6r-f1c", type: "frq", skill: "u6", topic: "6.1", calc: true, set: "bc6r-s1", part: "(c)", prompt: String.raw`Using your results from parts (a) and (b), approximate the number of packages waiting to be sorted at $t = 12$.`,
    rows: [{ name: "Answer", earns: String.raw`$300 + 370.813 - 460.500 = 210.313$ packages` }],
    solution: String.raw`The number waiting at $t = 12$ is the initial amount plus the packages that arrive minus the packages sorted:
$$300 + \int_{0}^{12} A(t)\,dt - \int_{0}^{12} S(t)\,dt \approx 300 + 370.813 - 460.500 = 210.313.$$
About $210.313$ packages are waiting.` },
  { id: "bc6r-f1d", type: "frq", skill: "u6", topic: "6.1", calc: true, set: "bc6r-s1", part: "(d)", prompt: String.raw`At $t = 8$, is the number of packages waiting to be sorted increasing or decreasing? Give a reason for your answer.`,
    rows: [{ name: "Rate of change", earns: String.raw`$A(8) - S(8) = 28.894 - 40 = -11.106$ packages per hour` }, { name: "Conclusion", earns: String.raw`Decreasing, because the rate of change is negative (packages arrive more slowly than they are sorted)` }],
    solution: String.raw`The rate of change of the number waiting is $A(t) - S(t)$. At $t = 8$, $A(8) = 28.894$ and $S(8) = 40$, so
$$A(8) - S(8) = -11.106.$$
The rate of change is negative, so the number of packages waiting is decreasing at $t = 8$.` },
  { id: "bc6r-f1e", type: "frq", skill: "u6", topic: "6.1", calc: true, set: "bc6r-s1", part: "(e)", prompt: String.raw`For $0 \le t \le 12$, at what time $t$ do packages arrive at the greatest rate? Justify your answer.`,
    rows: [{ name: "Critical point", earns: String.raw`$A'(t) = 16e^{-t/3}\left(1 - \dfrac{t}{3}\right) = 0$ gives $t = 3$` }, { name: "Justification", earns: String.raw`Compares $A(0) = 20$, $A(3) = 37.658$, $A(12) = 23.517$ (or shows $A'$ changes from positive to negative at $t = 3$), and concludes $t = 3$ hours` }],
    solution: String.raw`$A'(t) = 16e^{-t/3} - \dfrac{16t}{3}e^{-t/3} = 16e^{-t/3}\left(1 - \dfrac{t}{3}\right)$, which is $0$ only at $t = 3$. The candidates are $t = 0$, $t = 3$, and $t = 12$:
$$A(0) = 20,\qquad A(3) = 37.658,\qquad A(12) = 23.517.$$
The greatest rate occurs at $t = 3$ hours.` },

  { id: "bc6r-f2a", type: "frq", skill: "u6", topic: "6.4", calc: false, set: "bc6r-s2", part: "(a)", prompt: String.raw`Find $g(5)$ and $g(8)$.`,
    rows: [{ name: "g(5)", earns: String.raw`$g(5) = \dfrac{11}{2}$` }, { name: "g(8)", earns: String.raw`$g(8) = 5 + \dfrac{\pi}{2}$` }],
    solution: String.raw`Use areas between the graph and the $x$-axis. On $[0, 2]$ the area is $4$. On $[2, 4]$ the area is the triangle $\dfrac{1}{2}(2)(2) = 2$. On $[4, 5]$ the signed area is $-\dfrac{1}{2}(1)(1) = -\dfrac{1}{2}$. So
$$g(5) = 4 + 2 - \dfrac{1}{2} = \dfrac{11}{2}.$$
On $[5, 6]$ the signed area is $-\dfrac{1}{2}$, and on $[6, 8]$ the semicircle has area $\dfrac{1}{2}\pi(1)^{2} = \dfrac{\pi}{2}$. So
$$g(8) = \dfrac{11}{2} - \dfrac{1}{2} + \dfrac{\pi}{2} = 5 + \dfrac{\pi}{2}.$$` },
  { id: "bc6r-f2b", type: "frq", skill: "u6", topic: "6.4", calc: false, set: "bc6r-s2", part: "(b)", prompt: String.raw`Find $g'(3)$ and $g''(3)$.`,
    rows: [{ name: "g'(3)", earns: String.raw`$g'(3) = f(3) = 1$` }, { name: "g''(3)", earns: String.raw`$g''(3) = f'(3) = -1$` }],
    solution: String.raw`By the Fundamental Theorem of Calculus, $g'(x) = f(x)$, so $g'(3) = f(3) = 1$. Then $g''(x) = f'(x)$, and $f$ has slope $-1$ on $(2, 5)$, so $g''(3) = f'(3) = -1$.` },
  { id: "bc6r-f2c", type: "frq", skill: "u6", topic: "6.5", calc: false, set: "bc6r-s2", part: "(c)", prompt: String.raw`Find the value of $x$ in $[0, 8]$ at which $g$ has its absolute maximum. Justify your answer.`,
    rows: [{ name: "Critical points", earns: String.raw`$g'(x) = f(x) = 0$ at $x = 4$ and $x = 6$; $g'$ changes from positive to negative at $x = 4$ and from negative to positive at $x = 6$` }, { name: "Candidate values", earns: String.raw`$g(0) = 0$, $g(4) = 6$, $g(8) = 5 + \dfrac{\pi}{2}$` }, { name: "Answer", earns: String.raw`$x = 8$, because $5 + \dfrac{\pi}{2} > 6$` }],
    solution: String.raw`Since $g'(x) = f(x)$ and $f(x) = 0$ at $x = 4$ and $x = 6$, those are the critical points. The sign of $f$ is positive on $(0, 4)$, negative on $(4, 6)$, and positive on $(6, 8)$. So $g$ has a relative maximum at $x = 4$ and a relative minimum at $x = 6$. The candidates for the absolute maximum are $x = 0$, $x = 4$, and $x = 8$:
$$g(0) = 0,\qquad g(4) = 4 + 2 = 6,\qquad g(8) = 5 + \dfrac{\pi}{2} \approx 6.571.$$
Since $5 + \dfrac{\pi}{2} > 6$, the absolute maximum of $g$ is at $x = 8$.` },
  { id: "bc6r-f2d", type: "frq", skill: "u6", topic: "6.5", calc: false, set: "bc6r-s2", part: "(d)", prompt: String.raw`On what open interval is the graph of $g$ concave up? Give a reason for your answer.`,
    rows: [{ name: "Interval", earns: String.raw`$5 < x < 7$` }, { name: "Reason", earns: String.raw`$g'' = f' > 0$ there (equivalently, $g' = f$ is increasing on $(5, 7)$)` }],
    solution: String.raw`The graph of $g$ is concave up where $g''(x) = f'(x) > 0$, that is, where $f$ is increasing. The graph of $f$ is increasing on $(5, 7)$: along the line from $(5, -1)$ to $(6, 0)$ and along the left half of the semicircle up to its top at $x = 7$. The graph of $g$ is concave up on $(5, 7)$.` },

  { id: "bc6r-f3a", type: "frq", skill: "u6", topic: "6.12", calc: false, set: "bc6r-s3", part: "(a)", prompt: String.raw`Write $f(x)$ as a sum of two fractions with linear denominators.`,
    rows: [{ name: "Setup", earns: String.raw`$12 = A(x + 3) + B(x + 1)$` }, { name: "Answer", earns: String.raw`$f(x) = \dfrac{6}{x + 1} - \dfrac{6}{x + 3}$` }],
    solution: String.raw`Write $\dfrac{12}{(x + 1)(x + 3)} = \dfrac{A}{x + 1} + \dfrac{B}{x + 3}$, so $12 = A(x + 3) + B(x + 1)$. Setting $x = -1$ gives $12 = 2A$, so $A = 6$. Setting $x = -3$ gives $12 = -2B$, so $B = -6$. Then
$$f(x) = \dfrac{6}{x + 1} - \dfrac{6}{x + 3}.$$` },
  { id: "bc6r-f3b", type: "frq", skill: "u6", topic: "6.13", calc: false, set: "bc6r-s3", part: "(b)", prompt: String.raw`Find the exact value of $\displaystyle\int_{0}^{\infty} f(x)\,dx$, or show that the integral diverges.`,
    rows: [{ name: "Limit", earns: String.raw`Writes $\displaystyle\lim_{b\to\infty}\int_{0}^{b} f(x)\,dx$` }, { name: "Antiderivative", earns: String.raw`$6\ln(x + 1) - 6\ln(x + 3)$, or $6\ln\dfrac{x + 1}{x + 3}$` }, { name: "Answer", earns: String.raw`$6\ln 3$` }],
    solution: String.raw`$$\int_{0}^{\infty} f(x)\,dx = \lim_{b\to\infty}\Big[6\ln(x + 1) - 6\ln(x + 3)\Big]_{0}^{b} = \lim_{b\to\infty}\left[6\ln\dfrac{b + 1}{b + 3} - 6\ln\dfrac{1}{3}\right].$$
As $b \to \infty$, $\dfrac{b + 1}{b + 3} \to 1$, so the first term approaches $0$. The integral converges to $-6\ln\dfrac{1}{3} = 6\ln 3$.` },
  { id: "bc6r-f3c", type: "frq", skill: "u6", topic: "6.13", calc: false, set: "bc6r-s3", part: "(c)", prompt: String.raw`Does $\displaystyle\int_{0}^{\infty} x f(x)\,dx$ converge? Give a reason for your answer.`,
    rows: [{ name: "Conclusion with reason", earns: String.raw`Diverges. Either $xf(x) = \dfrac{12x}{(x + 1)(x + 3)}$ has antiderivative $18\ln(x + 3) - 6\ln(x + 1)$, which approaches $\infty$, or a comparison with $\displaystyle\int_{1}^{\infty}\dfrac{1}{x}\,dx$ shows divergence` }],
    solution: String.raw`Partial fractions give $xf(x) = \dfrac{12x}{(x + 1)(x + 3)} = \dfrac{18}{x + 3} - \dfrac{6}{x + 1}$. Then
$$\int_{0}^{b} xf(x)\,dx = \Big[18\ln(x + 3) - 6\ln(x + 1)\Big]_{0}^{b} = 18\ln(b + 3) - 6\ln(b + 1) - 18\ln 3.$$
Since $18\ln(b + 3) - 6\ln(b + 1) = 12\ln(b + 3) + 6\ln\dfrac{b + 3}{b + 1} \to \infty$, the limit is infinite. The integral diverges.` },
];
