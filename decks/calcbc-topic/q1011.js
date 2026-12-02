// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1011-s1": { name: "A Taylor polynomial for a reciprocal root", label: "Free response", intro: String.raw`Let $f(x) = \dfrac{1}{\sqrt{x}}$.`, sources: [{ title: "", blocks: [] }] },
};

const items = [
  { id: "bq1011-001", type: "mcq", skill: "u10", topic: "10.11", calc: false, difficulty: "moderate",
    question: String.raw`What is the coefficient of $(x - 1)^{2}$ in the Taylor polynomial for $f(x) = e^{x}$ about $x = 1$?`,
    choices: [String.raw`$\frac{e}{2}$`, String.raw`$\frac{e}{6}$`, String.raw`$e$`, String.raw`$2 e$`],
    why: [
      String.raw`The coefficient is $\dfrac{f^{(2)}(1)}{2!} = \dfrac{e}{2} = \dfrac{e}{2}$.`,
      String.raw`This uses the derivative of order $3$ and divides by $3!$. The coefficient of the power $2$ uses $f^{(2)}(1)$ and $2!$.`,
      String.raw`This is $f^{(2)}(1)$. The coefficient divides by $2! = 2$.`,
      String.raw`This multiplies by $2!$ instead of dividing by it.`,
    ], answer: 0 },
  { id: "bq1011-002", type: "mcq", skill: "u10", topic: "10.11", calc: false, difficulty: "moderate",
    question: String.raw`A function $f$ has $f(4) = 4$, $f'(4) = 3$, $f''(4) = -6$, $f'''(4) = 4$. What is the Taylor polynomial of degree $3$ for $f$ about $x = 4$?`,
    choices: [String.raw`$4 + 3(x - 4) - 3(x - 4)^{2} + \dfrac{2}{3}(x - 4)^{3}$`, String.raw`$4 + 3(x - 4) - 3(x - 4)^{2} + \dfrac{4}{3}(x - 4)^{3}$`, String.raw`$4 + 3x - 3x^{2} + \dfrac{2}{3}x^{3}$`, String.raw`$4 + 3(x - 4) - 6(x - 4)^{2} + 4(x - 4)^{3}$`],
    why: [
      String.raw`$P_{3}(x) = \sum_{k=0}^{3} \dfrac{f^{(k)}(4)}{k!}(x - 4)^{k} = 4 + 3(x - 4) - 3(x - 4)^{2} + \dfrac{2}{3}(x - 4)^{3}$.`,
      String.raw`This divides by $k$ instead of $k!$.`,
      String.raw`This uses powers of $x$. A Taylor polynomial about $x = 4$ uses powers of $(x - 4)$.`,
      String.raw`This leaves out the factorials, using $f^{(k)}(a)$ itself as the coefficient of $(x - a)^{k}$.`,
    ], answer: 0 },
  { id: "bq1011-003", type: "mcq", skill: "u10", topic: "10.11", calc: false, difficulty: "moderate",
    question: String.raw`A function $f$ has $f(3) = -2$, $f'(3) = 6$, $f''(3) = -4$. The Taylor polynomial of degree $2$ for $f$ about $x = 3$ is used to approximate $f(\dfrac{7}{2})$. What is the approximation?`,
    choices: [String.raw`$\frac{1}{2}$`, String.raw`$1$`, String.raw`$0$`, String.raw`$- \frac{11}{2}$`],
    why: [
      String.raw`$P_{2}(\dfrac{7}{2}) = \dfrac{-2}{1}\left(\dfrac{1}{2}\right)^{0} + \dfrac{6}{1}\left(\dfrac{1}{2}\right)^{1} + \dfrac{-4}{2}\left(\dfrac{1}{2}\right)^{2} = \dfrac{1}{2}$.`,
      String.raw`This is the degree-$1$ polynomial. The degree-$2$ term is missing.`,
      String.raw`This leaves out the factorials. The term of order $k$ is $\dfrac{f^{(k)}(a)}{k!}(x-a)^{k}$.`,
      String.raw`This uses $\dfrac{7}{2}$ in place of $x - 3 = \dfrac{1}{2}$ in each power. The polynomial is in powers of $x - a$.`,
    ], answer: 0 },
  { id: "bq1011-004", type: "mcq", skill: "u10", topic: "10.11", calc: false, difficulty: "moderate",
    question: String.raw`What is the Taylor polynomial of degree $3$ for $f(x) = \dfrac{1}{x}$ about $x = 3$?`,
    choices: [String.raw`$\frac{1}{3} - \dfrac{1}{9}(x - 3) + \dfrac{1}{27}(x - 3)^{2} - \dfrac{1}{81}(x - 3)^{3}$`, String.raw`$\frac{1}{3} - \dfrac{1}{9}(x - 3) + \dfrac{1}{27}(x - 3)^{2} - \dfrac{2}{81}(x - 3)^{3}$`, String.raw`$\frac{1}{3} + \dfrac{1}{9}(x - 3) + \dfrac{1}{27}(x - 3)^{2} + \dfrac{1}{81}(x - 3)^{3}$`, String.raw`$\frac{1}{3} - \dfrac{1}{9}x + \dfrac{1}{27}x^{2} - \dfrac{1}{81}x^{3}$`],
    why: [
      String.raw`Use $\dfrac{f^{(k)}(3)}{k!}$ for $k = 0, \ldots, 3$: the coefficients are $\dfrac{1}{3}, - \dfrac{1}{9}, \dfrac{1}{27}, - \dfrac{1}{81}$. So $P_{3}(x) = \dfrac{1}{3} - \dfrac{1}{9}(x - 3) + \dfrac{1}{27}(x - 3)^{2} - \dfrac{1}{81}(x - 3)^{3}$.`,
      String.raw`This divides by $k$ instead of $k!$.`,
      String.raw`This changes the sign of every odd-order term, which comes from a sign error in the derivatives.`,
      String.raw`This uses powers of $x$. A Taylor polynomial about $x = 3$ uses powers of $(x - 3)$.`,
    ], answer: 0 },
  { id: "bq1011-005", type: "mcq", skill: "u10", topic: "10.11", calc: false, difficulty: "moderate",
    question: String.raw`The Taylor polynomial of degree $4$ for a function $f$ about $x = 2$ is $P_{4}(x) = 2 - (x - 2) + 2(x - 2)^{2} - \dfrac{1}{2}(x - 2)^{3} + \dfrac{1}{12}(x - 2)^{4}$. What is $f''(2)$?`,
    choices: [String.raw`$4$`, String.raw`$-1$`, String.raw`$1$`, String.raw`$2$`],
    why: [
      String.raw`The coefficient of $(x - 2)^{2}$ is $\dfrac{f^{(2)}(2)}{2!} = 2$, so $f^{(2)}(2) = 2!\left(2\right) = 4$.`,
      String.raw`This is $f^{(1)}(2)$, the derivative one order too low.`,
      String.raw`This divides by $2!$ a second time. The coefficient already includes the division.`,
      String.raw`This is the coefficient of $(x - 2)^{2}$, which equals $\dfrac{f^{(2)}(2)}{2!}$. The derivative is $2!$ times the coefficient.`,
    ], answer: 0 },
  { id: "bq1011-006", type: "mcq", skill: "u10", topic: "10.11", calc: false, difficulty: "difficult",
    question: String.raw`The Taylor polynomial of degree $3$ for a function $f$ about $x = -1$ is $P_{3}(x) = 4 + 2(x + 1)^{2} - 4(x + 1)^{3}$. Assume $f$ has a continuous third derivative. What does this indicate about $f$ at $x = -1$?`,
    choices: [String.raw`$f$ has a relative minimum at $x = -1$.`, String.raw`$f$ has a relative maximum at $x = -1$.`, String.raw`$f$ has neither a relative minimum nor a relative maximum at $x = -1$.`, String.raw`$f$ has a point of inflection at $x = -1$ and a relative extremum there.`],
    why: [
      String.raw`The coefficient of $(x + 1)$ is $0$, so $f'(-1) = 0$, and $f''(-1) = 2\left(2\right) = 4 > 0$. So $f$ has a relative minimum at $x = -1$.`,
      String.raw`$f''(-1) = 4$ is positive, which indicates a minimum, not a maximum.`,
      String.raw`Since $f'(-1) = 0$ and $f''(-1) \neq 0$, the second derivative test applies and gives an extremum.`,
      String.raw`A point of inflection requires $f''(-1) = 0$, but $f''(-1) = 4$.`,
    ], answer: 0 },
  { id: "bq1011-f1a", type: "frq", skill: "u10", topic: "10.11", calc: false, set: "bq1011-s1", part: "(a)",
    prompt: String.raw`Find the Taylor polynomial of degree $2$ for $f$ about $x = 4$.`,
    rows: [{ name: "Derivative values", earns: String.raw`$f(4) = \dfrac{1}{2}$, $f'(4) = -\dfrac{1}{16}$, $f''(4) = \dfrac{3}{128}$` }, { name: "Polynomial", earns: String.raw`$P_2(x) = \dfrac{1}{2} - \dfrac{1}{16}(x - 4) + \dfrac{3}{256}(x - 4)^{2}$` }],
    solution: String.raw`$f'(x) = -\dfrac{1}{2}x^{-3/2}$ and $f''(x) = \dfrac{3}{4}x^{-5/2}$. So $f(4) = \dfrac{1}{2}$, $f'(4) = -\dfrac{1}{2\cdot 8} = -\dfrac{1}{16}$, and $f''(4) = \dfrac{3}{4\cdot 32} = \dfrac{3}{128}$. Then $P_2(x) = \dfrac{1}{2} - \dfrac{1}{16}(x - 4) + \dfrac{3/128}{2!}(x - 4)^{2} = \dfrac{1}{2} - \dfrac{1}{16}(x - 4) + \dfrac{3}{256}(x - 4)^{2}$.` },
  { id: "bq1011-f1b", type: "frq", skill: "u10", topic: "10.11", calc: false, set: "bq1011-s1", part: "(b)",
    prompt: String.raw`Use $P_2$ to approximate $\dfrac{1}{\sqrt{5}}$.`,
    rows: [{ name: "Approximation", earns: String.raw`$P_2(5) = \dfrac{1}{2} - \dfrac{1}{16} + \dfrac{3}{256} = \dfrac{115}{256}$` }],
    solution: String.raw`$\dfrac{1}{\sqrt{5}} = f(5) \approx P_2(5) = \dfrac{1}{2} - \dfrac{1}{16} + \dfrac{3}{256} = \dfrac{128 - 16 + 3}{256} = \dfrac{115}{256}$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1011", name: "Topic 10.11 Quiz: Taylor Polynomials", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
