// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq603-003-s": { name: "Values of f", label: "Table", intro: String.raw`The function $f$ is continuous. Selected values of $f(x)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$1$`, String.raw`$3$`, String.raw`$5$`, String.raw`$7$`, String.raw`$9$`], rows: [[String.raw`$f(x)$`, String.raw`$7$`, String.raw`$8$`, String.raw`$4$`, String.raw`$3$`, String.raw`$5$`]] } }] }] },
  "bq603-004-s": { name: "Values of f", label: "Table", intro: String.raw`The function $f$ is continuous. Selected values of $f(x)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$1$`, String.raw`$3$`, String.raw`$5$`, String.raw`$7$`, String.raw`$9$`], rows: [[String.raw`$f(x)$`, String.raw`$-2$`, String.raw`$6$`, String.raw`$2$`, String.raw`$3$`, String.raw`$5$`]] } }] }] },
  "bq603-006-s": { name: "Values of f", label: "Table", intro: String.raw`The function $f$ is continuous. Selected values of $f(x)$ are shown in the table below.`, sources: [{ title: "", blocks: [{ table: { head: [String.raw`$x$`, String.raw`$1$`, String.raw`$3$`, String.raw`$5$`, String.raw`$7$`, String.raw`$9$`], rows: [[String.raw`$f(x)$`, String.raw`$-1$`, String.raw`$2$`, String.raw`$2$`, String.raw`$5$`, String.raw`$5$`]] } }] }] },
  "bq603-s1": { name: "A limit of Riemann sums", label: "Free response", intro: String.raw`Let $L = \displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \dfrac{5}{n}\left(2 + \dfrac{5k}{n}\right)^{3}$.`, sources: [{ title: "", blocks: [{ p: String.raw`The sum is a right Riemann sum with $n$ subintervals of equal width.` }] }] },
};

const items = [
  { id: "bq603-001", type: "mcq", skill: "u6", topic: "6.3", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following is equal to $\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \frac{3}{n}\left(1 + \frac{3k}{n}\right)^{4}$?`,
    choices: [String.raw`$\displaystyle\int_{1}^{4} x^{4}\,dx$`, String.raw`$\displaystyle\int_{0}^{3} x^{4}\,dx$`, String.raw`$\displaystyle\int_{1}^{3} x^{4}\,dx$`, String.raw`$\displaystyle\int_{1}^{4} 3x^{4}\,dx$`],
    why: [
      String.raw`Here $\Delta x = \dfrac{3}{n}$ and $x_k = 1 + \dfrac{3k}{n}$, which runs from $1$ to $4$, so the limit is the integral of $x^{4}$ on $[1, 4]$.`,
      String.raw`This drops the starting value $1$. The sample points $x_k = 1 + \dfrac{3k}{n}$ run from $1$ to $4$.`,
      String.raw`The upper limit is the left end plus the length: $1 + 3 = 4$.`,
      String.raw`The factor $\dfrac{3}{n}$ is $\Delta x$, which becomes $dx$. It is not also a coefficient of the integrand.`,
    ], answer: 0 },
  { id: "bq603-002", type: "mcq", skill: "u6", topic: "6.3", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following limits is equal to $\displaystyle\int_{1}^{4} \sin x\,dx$?`,
    choices: [String.raw`$\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \frac{3}{n}\sin \left(1 + \frac{3k}{n}\right)$`, String.raw`$\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \frac{1}{n}\sin \left(1 + \frac{k}{n}\right)$`, String.raw`$\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \frac{3}{n}\sin \left(\frac{3k}{n}\right)$`, String.raw`$\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \frac{4}{n}\sin \left(1 + \frac{4k}{n}\right)$`],
    why: [
      String.raw`Here $\Delta x = \dfrac{4 - 1}{n} = \dfrac{3}{n}$ and the right endpoints are $x_k = 1 + \dfrac{3k}{n}$. The integral is the limit of $\sum f(x_k)\,\Delta x$.`,
      String.raw`This uses $\Delta x = \dfrac{1}{n}$, which fits an interval of length $1$. The interval $[1, 4]$ has length $3$.`,
      String.raw`These sample points start at $0$, not $1$, so this is the integral on $[0, 3]$.`,
      String.raw`This uses the upper limit $4$ as the length of the interval. The length is $4 - 1 = 3$.`,
    ], answer: 0 },
  { id: "bq603-003", set: "bq603-003-s", type: "mcq", skill: "u6", topic: "6.3", calc: false, difficulty: "moderate",
    question: String.raw`What is the value of $\displaystyle\sum_{k=1}^{4} f(1 + 2k) \cdot 2$, and which integral does it approximate?`,
    choices: [String.raw`$40$, a right sum for $\displaystyle\int_{1}^{9} f(x)\,dx$`, String.raw`$44$, a left sum for $\displaystyle\int_{1}^{9} f(x)\,dx$`, String.raw`$20$, a right sum for $\displaystyle\int_{1}^{9} f(x)\,dx$`, String.raw`$40$, a right sum for $\displaystyle\int_{3}^{9} f(x)\,dx$`],
    why: [
      String.raw`For $k = 1$ to $4$ the inputs are $3$, $5$, $7$, $9$, the right endpoints of $[1, 3]$, $[3, 5]$, $[5, 7]$, $[7, 9]$, each of width $2$. The sum is $2(8 + 4 + 3 + 5) = 40$.`,
      String.raw`This uses $k = 0$ to $3$, the points $1$, $3$, $5$, $7$. With $k = 1$ to $4$, the inputs $1 + 2k$ are $3$, $5$, $7$, $9$, the right endpoints.`,
      String.raw`This adds $f(3) + f(5) + f(7) + f(9)$ and leaves out the factor $2$, the width of each subinterval.`,
      String.raw`The value is right, but four subintervals of width $2$ ending at $9$ start at $1$, not $3$.`,
    ], answer: 0 },
  { id: "bq603-004", set: "bq603-004-s", type: "mcq", skill: "u6", topic: "6.3", calc: false, difficulty: "moderate",
    question: String.raw`What is the value of $\displaystyle\sum_{k=1}^{4} f(1 + 2k) \cdot 2$, and which integral does it approximate?`,
    choices: [String.raw`$32$, a right sum for $\displaystyle\int_{1}^{9} f(x)\,dx$`, String.raw`$18$, a left sum for $\displaystyle\int_{1}^{9} f(x)\,dx$`, String.raw`$16$, a right sum for $\displaystyle\int_{1}^{9} f(x)\,dx$`, String.raw`$32$, a right sum for $\displaystyle\int_{3}^{9} f(x)\,dx$`],
    why: [
      String.raw`For $k = 1$ to $4$ the inputs are $3$, $5$, $7$, $9$, the right endpoints of $[1, 3]$, $[3, 5]$, $[5, 7]$, $[7, 9]$, each of width $2$. The sum is $2(6 + 2 + 3 + 5) = 32$.`,
      String.raw`This uses $k = 0$ to $3$, the points $1$, $3$, $5$, $7$. With $k = 1$ to $4$, the inputs $1 + 2k$ are $3$, $5$, $7$, $9$, the right endpoints.`,
      String.raw`This adds $f(3) + f(5) + f(7) + f(9)$ and leaves out the factor $2$, the width of each subinterval.`,
      String.raw`The value is right, but four subintervals of width $2$ ending at $9$ start at $1$, not $3$.`,
    ], answer: 0 },
  { id: "bq603-005", type: "mcq", skill: "u6", topic: "6.3", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following limits is equal to $\displaystyle\int_{1}^{4} e^{x}\,dx$?`,
    choices: [String.raw`$\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \frac{3}{n}e^{1 + \frac{3k}{n}}$`, String.raw`$\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \frac{1}{n}e^{1 + \frac{k}{n}}$`, String.raw`$\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \frac{3}{n}e^{\frac{3k}{n}}$`, String.raw`$\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \frac{4}{n}e^{1 + \frac{4k}{n}}$`],
    why: [
      String.raw`Here $\Delta x = \dfrac{4 - 1}{n} = \dfrac{3}{n}$ and the right endpoints are $x_k = 1 + \dfrac{3k}{n}$. The integral is the limit of $\sum f(x_k)\,\Delta x$.`,
      String.raw`This uses $\Delta x = \dfrac{1}{n}$, which fits an interval of length $1$. The interval $[1, 4]$ has length $3$.`,
      String.raw`These sample points start at $0$, not $1$, so this is the integral on $[0, 3]$.`,
      String.raw`This uses the upper limit $4$ as the length of the interval. The length is $4 - 1 = 3$.`,
    ], answer: 0 },
  { id: "bq603-006", set: "bq603-006-s", type: "mcq", skill: "u6", topic: "6.3", calc: false, difficulty: "moderate",
    question: String.raw`What is the value of $\displaystyle\sum_{k=1}^{4} f(1 + 2k) \cdot 2$, and which integral does it approximate?`,
    choices: [String.raw`$28$, a right sum for $\displaystyle\int_{1}^{9} f(x)\,dx$`, String.raw`$16$, a left sum for $\displaystyle\int_{1}^{9} f(x)\,dx$`, String.raw`$14$, a right sum for $\displaystyle\int_{1}^{9} f(x)\,dx$`, String.raw`$28$, a right sum for $\displaystyle\int_{3}^{9} f(x)\,dx$`],
    why: [
      String.raw`For $k = 1$ to $4$ the inputs are $3$, $5$, $7$, $9$, the right endpoints of $[1, 3]$, $[3, 5]$, $[5, 7]$, $[7, 9]$, each of width $2$. The sum is $2(2 + 2 + 5 + 5) = 28$.`,
      String.raw`This uses $k = 0$ to $3$, the points $1$, $3$, $5$, $7$. With $k = 1$ to $4$, the inputs $1 + 2k$ are $3$, $5$, $7$, $9$, the right endpoints.`,
      String.raw`This adds $f(3) + f(5) + f(7) + f(9)$ and leaves out the factor $2$, the width of each subinterval.`,
      String.raw`The value is right, but four subintervals of width $2$ ending at $9$ start at $1$, not $3$.`,
    ], answer: 0 },
  { id: "bq603-f1a", type: "frq", skill: "u6", topic: "6.3", calc: false, set: "bq603-s1", part: "(a)", prompt: String.raw`Express $L$ as a definite integral.`,
    rows: [{ name: "Limits of integration", earns: String.raw`Lower limit $2$ and upper limit $7$` }, { name: "Integrand", earns: String.raw`$L = \displaystyle\int_{2}^{7} x^{3}\,dx$` }],
    solution: String.raw`The width of each subinterval is $\Delta x = \dfrac{5}{n}$, and the right endpoint of the $k$th subinterval is $x_k = 2 + \dfrac{5k}{n}$. The interval starts at $2$ and ends at $2 + 5 = 7$, and the function is $x^{3}$. So $L = \displaystyle\int_{2}^{7} x^{3}\,dx$.` },
  { id: "bq603-f1b", type: "frq", skill: "u6", topic: "6.3", calc: false, set: "bq603-s1", part: "(b)", prompt: String.raw`Find the value of $L$.`,
    rows: [{ name: "Answer", earns: String.raw`$L = \dfrac{2385}{4}$ (or $596.25$)` }],
    solution: String.raw`$L = \displaystyle\int_{2}^{7} x^{3}\,dx = \dfrac{x^{4}}{4}\Big|_{2}^{7} = \dfrac{2401}{4} - \dfrac{16}{4} = \dfrac{2385}{4}$.` },
  { id: "bq603-f1c", type: "frq", skill: "u6", topic: "6.3", calc: false, set: "bq603-s1", part: "(c)", prompt: String.raw`Write a limit of right Riemann sums, in summation notation with $n$ subintervals of equal width, that is equal to $\displaystyle\int_{1}^{5} \ln x\,dx$.`,
    rows: [{ name: "Limit of right Riemann sums", earns: String.raw`$\displaystyle\lim_{n \to \infty} \sum_{k=1}^{n} \dfrac{4}{n} \ln\left(1 + \dfrac{4k}{n}\right)$` }],
    solution: String.raw`The width is $\Delta x = \dfrac{5 - 1}{n} = \dfrac{4}{n}$ and the $k$th right endpoint is $1 + \dfrac{4k}{n}$, so $\displaystyle\int_{1}^{5} \ln x\,dx = \lim_{n \to \infty} \sum_{k=1}^{n} \dfrac{4}{n} \ln\left(1 + \dfrac{4k}{n}\right)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq603", name: "Topic 6.3 Quiz: Riemann Sums and Definite Integral Notation", group: "Unit 6: Integration and Accumulation of Change", items: items.sort((a, b) => rank(a) - rank(b)) }] };
