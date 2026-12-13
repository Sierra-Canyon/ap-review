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
  "bc6r-as1": { name: "Values of two functions", label: "Multiple choice", intro: String.raw`The table gives values of the differentiable functions $f$ and $g$.`, sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$f(x)$", "$g(x)$"], rows: [["$0$", "$2$", "$1$"], ["$2$", "$5$", "$3$"]] } }] }] },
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
  { id: "bc6r-a1", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "difficult", set: "bc6r-as1", question: String.raw`The functions $f$ and $g$ are differentiable, and the table gives their values at $x = 0$ and $x = 2$. It is also known that $\displaystyle\int_{0}^{2} f'(x)g(x)\,dx = 4$. What is the value of $\displaystyle\int_{0}^{2} f(x)g'(x)\,dx$?`,
    choices: [String.raw`$9$`, String.raw`$17$`, String.raw`$11$`, String.raw`$13$`],
    why: [String.raw`Integrate by parts with $u = f(x)$ and $dv = g'(x)\,dx$: $\displaystyle\int_{0}^{2} f g'\,dx = \Big[f(x)g(x)\Big]_{0}^{2} - \int_{0}^{2} f'g\,dx = (5\cdot 3 - 2\cdot 1) - 4 = 9$.`, String.raw`This adds $\displaystyle\int_{0}^{2} f'g\,dx$ instead of subtracting it, a sign error in the parts formula: $13 + 4 = 17$.`, String.raw`This leaves out the lower boundary value $f(0)g(0) = 2$: $15 - 4 = 11$.`, String.raw`This leaves out the integral term: $5\cdot 3 - 2\cdot 1 = 13$.`], answer: 0 },
  { id: "bc6r-a2", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "moderate", question: String.raw`What is the value of $\displaystyle\int_{0}^{1} x^{3}e^{x^{2}}\,dx$?`,
    choices: [String.raw`$\dfrac{1}{2}$`, String.raw`$1$`, String.raw`$\dfrac{e}{2}$`, String.raw`$\dfrac{2e - 1}{2}$`],
    why: [String.raw`Let $w = x^{2}$, so $x\,dx = \tfrac{1}{2}\,dw$ and the integral is $\dfrac{1}{2}\displaystyle\int_{0}^{1} we^{w}\,dw$. By parts, $\displaystyle\int we^{w}\,dw = we^{w} - e^{w}$, so the value is $\dfrac{1}{2}\Big[we^{w} - e^{w}\Big]_{0}^{1} = \dfrac{1}{2}(0 - (-1)) = \dfrac{1}{2}$.`, String.raw`This leaves out the factor $\tfrac{1}{2}$ from the substitution $x\,dx = \tfrac{1}{2}\,dw$.`, String.raw`This drops the $-e^{w}$ term, using $\displaystyle\int we^{w}\,dw = we^{w}$.`, String.raw`This has a sign error in the parts formula, using $we^{w} + e^{w}$: $\dfrac{1}{2}\big[(e + e) - (0 + 1)\big] = \dfrac{2e - 1}{2}$.`], answer: 0 },
  { id: "bc6r-a3", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "moderate", question: String.raw`What is the value of $\displaystyle\int_{0}^{\pi} e^{x}\sin x\,dx$?`,
    choices: [String.raw`$\dfrac{e^{\pi} + 1}{2}$`, String.raw`$e^{\pi} + 1$`, String.raw`$\dfrac{e^{\pi} - 1}{2}$`, String.raw`$-\dfrac{e^{\pi} + 1}{2}$`],
    why: [String.raw`Two applications of parts give $\displaystyle\int e^{x}\sin x\,dx = e^{x}\sin x - e^{x}\cos x - \int e^{x}\sin x\,dx$, so an antiderivative is $\dfrac{e^{x}(\sin x - \cos x)}{2}$. Then the value is $\dfrac{e^{\pi}}{2} - \left(-\dfrac{1}{2}\right) = \dfrac{e^{\pi} + 1}{2}$.`, String.raw`This does not divide by $2$ after the integral reappears on the right side.`, String.raw`This evaluates the lower limit as $+\tfrac{1}{2}$ instead of $-\tfrac{1}{2}$, so the lower value is subtracted with the wrong sign.`, String.raw`This uses the antiderivative $\dfrac{e^{x}(\sin x + \cos x)}{2}$, which has the wrong sign on the cosine term.`], answer: 0 },
  { id: "bc6r-a4", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "moderate", question: String.raw`For which of the following integrals does substitution alone fail to give an antiderivative, so that integration by parts is needed?

I. $\displaystyle\int x\cos\left(x^{2}\right)dx$
II. $\displaystyle\int \ln x\,dx$
III. $\displaystyle\int x\sec^{2}x\,dx$`,
    choices: [String.raw`II and III only`, String.raw`I and II only`, String.raw`I and III only`, String.raw`III only`],
    why: [String.raw`I is done by substitution with $w = x^{2}$, giving $\tfrac{1}{2}\sin\left(x^{2}\right) + C$. II needs parts with $u = \ln x$ and $dv = dx$. III needs parts with $u = x$ and $dv = \sec^{2}x\,dx$.`, String.raw`This includes I, which substitution handles directly, because the factor $x$ is the derivative of the inner function up to a constant.`, String.raw`This includes I, which substitution handles, and leaves out II, for which no substitution works.`, String.raw`This leaves out II. Integration of $\ln x$ is a standard parts problem with $dv = dx$.`], answer: 0 },
  { id: "bc6r-a5", type: "mcq", skill: "u6", topic: "6.11", calc: false, difficulty: "moderate", question: String.raw`Integration by parts is applied once to $\displaystyle\int x^{2}\sin(2x)\,dx$ with $u = x^{2}$ and $dv = \sin(2x)\,dx$. Which expression is equal to the integral?`,
    choices: [String.raw`$-\dfrac{1}{2}x^{2}\cos(2x) + \displaystyle\int x\cos(2x)\,dx$`, String.raw`$-\dfrac{1}{2}x^{2}\cos(2x) - \displaystyle\int x\cos(2x)\,dx$`, String.raw`$-x^{2}\cos(2x) + \displaystyle\int 2x\cos(2x)\,dx$`, String.raw`$\dfrac{1}{2}x^{2}\cos(2x) + \displaystyle\int x\cos(2x)\,dx$`],
    why: [String.raw`With $u = x^{2}$, $du = 2x\,dx$, $dv = \sin(2x)\,dx$ and $v = -\tfrac{1}{2}\cos(2x)$, the formula $uv - \int v\,du$ gives $-\tfrac{1}{2}x^{2}\cos(2x) + \int x\cos(2x)\,dx$.`, String.raw`This has a sign error in the formula: $-\int v\,du$ with $v = -\tfrac{1}{2}\cos(2x)$ is positive, not negative.`, String.raw`This uses $v = -\cos(2x)$, forgetting the factor $\tfrac{1}{2}$ when antidifferentiating $\sin(2x)$.`, String.raw`This uses $v = +\tfrac{1}{2}\cos(2x)$, the wrong sign for the antiderivative of $\sin(2x)$.`], answer: 0 },
  { id: "bc6r-a6", type: "mcq", skill: "u6", topic: "6.12", calc: false, difficulty: "moderate", question: String.raw`A particle moves along a line with velocity $v(t) = \dfrac{9}{(t + 1)(t + 4)}$ meters per second for $t \ge 0$. What distance does the particle travel from $t = 0$ to $t = 2$?`,
    choices: [String.raw`$3\ln 2$ meters`, String.raw`$9\ln 2$ meters`, String.raw`$\ln 2$ meters`, String.raw`$-3\ln 2$ meters`],
    why: [String.raw`Partial fractions give $\dfrac{9}{(t + 1)(t + 4)} = \dfrac{3}{t + 1} - \dfrac{3}{t + 4}$. Then $v>0$ and the distance is $\Big[3\ln\dfrac{t + 1}{t + 4}\Big]_{0}^{2} = 3\ln\dfrac{1}{2} - 3\ln\dfrac{1}{4} = 3\ln 2$.`, String.raw`This uses coefficients $9$ instead of $3$ in the decomposition, forgetting to divide by $4 - 1 = 3$.`, String.raw`This uses coefficients $1$ and $-1$, as for $\dfrac{3}{(t + 1)(t + 4)}$.`, String.raw`This inverts the ratio inside the logarithm. Since $v(t) > 0$, the distance must be positive.`], answer: 0 },
  { id: "bc6r-a7", type: "mcq", skill: "u6", topic: "6.12", calc: false, difficulty: "difficult", question: String.raw`Which of the following are equal to $\displaystyle\int \dfrac{6}{x^{2} - 9}\,dx$ for $x > 3$?

I. $\displaystyle\int\left(\dfrac{1}{x - 3} - \dfrac{1}{x + 3}\right)dx$
II. $\ln\left(\dfrac{x - 3}{x + 3}\right) + C$
III. $3\ln\left(x^{2} - 9\right) + C$`,
    choices: [String.raw`I and II only`, String.raw`I only`, String.raw`II and III only`, String.raw`I, II, and III`],
    why: [String.raw`Partial fractions give $\dfrac{6}{(x - 3)(x + 3)} = \dfrac{1}{x - 3} - \dfrac{1}{x + 3}$, which is I. Integrating gives $\ln(x - 3) - \ln(x + 3) = \ln\dfrac{x - 3}{x + 3} + C$, which is II. The derivative of III is $\dfrac{6x}{x^{2} - 9}$, not the integrand.`, String.raw`This rejects II, although II is the antiderivative of I written as one logarithm.`, String.raw`This rejects I and accepts III. The decomposition in I is correct, and the derivative of III is $\dfrac{6x}{x^{2} - 9}$.`, String.raw`This accepts III, whose derivative is $\dfrac{6x}{x^{2} - 9}$, not the integrand.`], answer: 0 },
  { id: "bc6r-a8", type: "mcq", skill: "u6", topic: "6.12", calc: false, difficulty: "difficult", question: String.raw`What is the value of $\displaystyle\int_{2}^{\infty} \dfrac{4}{x^{2} - 1}\,dx$?`,
    choices: [String.raw`$2\ln 3$`, String.raw`$\ln 3$`, String.raw`$-2\ln 3$`, String.raw`The integral diverges.`],
    why: [String.raw`Partial fractions give $\dfrac{4}{x^{2} - 1} = \dfrac{2}{x - 1} - \dfrac{2}{x + 1}$. Then $\displaystyle\lim_{b\to\infty}\Big[2\ln\dfrac{x - 1}{x + 1}\Big]_{2}^{b} = 2\ln 1 - 2\ln\dfrac{1}{3} = 2\ln 3$.`, String.raw`This halves both coefficients, using $\dfrac{1}{x - 1} - \dfrac{1}{x + 1}$, which equals $\dfrac{2}{x^{2} - 1}$.`, String.raw`This inverts the ratio inside the logarithm. The integrand is positive, so the value is positive.`, String.raw`Each term diverges separately, but the difference $2\ln\dfrac{b - 1}{b + 1}$ approaches $0$, so the integral converges.`], answer: 0 },
  { id: "bc6r-a9", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "moderate", question: String.raw`For which values of $k$ does $\displaystyle\int_{1}^{\infty} x^{2k}\,dx$ converge?`,
    choices: [String.raw`$k < -\dfrac{1}{2}$`, String.raw`$k < -1$`, String.raw`$k > -\dfrac{1}{2}$`, String.raw`$k \le -\dfrac{1}{2}$`],
    why: [String.raw`The integral $\displaystyle\int_{1}^{\infty} x^{p}\,dx$ converges exactly when $p < -1$. Here $p = 2k$, so $2k < -1$ and $k < -\tfrac{1}{2}$.`, String.raw`This applies the condition $p < -1$ to $k$ instead of to the exponent $2k$.`, String.raw`This reverses the inequality. For large $x$ the integrand must decrease fast enough, which needs a very negative exponent.`, String.raw`At $k = -\tfrac{1}{2}$ the integrand is $\dfrac{1}{x}$, and $\displaystyle\int_{1}^{\infty}\dfrac{1}{x}\,dx$ diverges.`], answer: 0 },
  { id: "bc6r-a10", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "difficult", question: String.raw`What is the value of $\displaystyle\int_{-\infty}^{\infty} \dfrac{x}{x^{2} + 4}\,dx$?`,
    choices: [String.raw`The integral diverges.`, String.raw`$0$`, String.raw`$\dfrac{\pi}{2}$`, String.raw`$\dfrac{\pi}{4}$`],
    why: [String.raw`Split at $0$. $\displaystyle\int_{0}^{b}\dfrac{x}{x^{2} + 4}\,dx = \tfrac{1}{2}\ln\dfrac{b^{2} + 4}{4} \to \infty$, so $\displaystyle\int_{0}^{\infty}$ diverges, and the whole integral diverges. The two halves are not allowed to cancel.`, String.raw`This uses the symmetry of an odd function over $(-\infty, \infty)$. The cancellation is valid only when each half converges.`, String.raw`This is the value of $\displaystyle\int_{-\infty}^{\infty}\dfrac{1}{x^{2} + 4}\,dx$, which has a different numerator.`, String.raw`This is the value of $\displaystyle\int_{0}^{\infty}\dfrac{1}{x^{2} + 4}\,dx$, which uses an arctangent antiderivative. The integrand here has numerator $x$, not $1$.`], answer: 0 },
  { id: "bc6r-a11", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "moderate", question: String.raw`Which of the following improper integrals converge?

I. $\displaystyle\int_{0}^{1} x^{-1/2}\,dx$
II. $\displaystyle\int_{1}^{\infty} x^{-1/2}\,dx$
III. $\displaystyle\int_{0}^{\infty} e^{-3x}\,dx$`,
    choices: [String.raw`I and III only`, String.raw`I only`, String.raw`II and III only`, String.raw`I, II, and III`],
    why: [String.raw`I converges: $\displaystyle\int_{0}^{1} x^{-1/2}\,dx = \Big[2\sqrt{x}\Big]_{0}^{1} = 2$. II diverges, since $\displaystyle\lim_{b\to\infty} 2\sqrt{b} = \infty$. III converges to $\dfrac{1}{3}$.`, String.raw`This misses that III converges to $\dfrac{1}{3}$.`, String.raw`This treats II as convergent and I as divergent, reversing the roles of the exponent test at $0$ and at $\infty$.`, String.raw`This treats II as convergent. At infinity, $x^{-1/2}$ decays too slowly because $p = \tfrac{1}{2} \le 1$.`], answer: 0 },
  { id: "bc6r-a12", type: "mcq", skill: "u6", topic: "6.13", calc: false, difficulty: "difficult", question: String.raw`What is the value of $\displaystyle\int_{-\infty}^{0} x^{2}e^{2x}\,dx$?`,
    choices: [String.raw`$\dfrac{1}{4}$`, String.raw`$\dfrac{1}{8}$`, String.raw`$-\dfrac{1}{4}$`, String.raw`The integral diverges.`],
    why: [String.raw`Two applications of parts give $\displaystyle\int x^{2}e^{2x}\,dx = e^{2x}\left(\dfrac{x^{2}}{2} - \dfrac{x}{2} + \dfrac{1}{4}\right) + C$. At $0$ the value is $\dfrac{1}{4}$, and as $x\to-\infty$ the value approaches $0$, so the integral is $\dfrac{1}{4}$.`, String.raw`This uses $du = x\,dx$ instead of $du = 2x\,dx$ in the first application of parts, so the second integral is $\tfrac{1}{2}\displaystyle\int xe^{2x}\,dx$ instead of $\displaystyle\int xe^{2x}\,dx$ and the constant term becomes $\dfrac{1}{8}$.`, String.raw`This subtracts in the wrong order. The integrand is nonnegative, so the value cannot be negative.`, String.raw`The factor $x^{2}$ grows, but $e^{2x}$ decays faster as $x \to -\infty$, so the integral converges.`], answer: 0 },
];
