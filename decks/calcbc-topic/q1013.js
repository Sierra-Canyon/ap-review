// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq1013-s1": { name: "Interval of convergence", label: "Free response", intro: String.raw`Consider the power series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(x-1)^{n}}{\sqrt{n}\;5^{n}}$.`, sources: [{ title: "", blocks: [] }] },
};

const items = [
  { id: "bq1013-001", type: "mcq", skill: "u10", topic: "10.13", calc: false, difficulty: "easy",
    question: String.raw`What is the radius of convergence of the power series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}(x - 1)^{n}}{n^{2}\,6^{n}}$?`,
    choices: [String.raw`$6$`, String.raw`$\frac{1}{6}$`, String.raw`$1$`, String.raw`$\infty$`],
    why: [
      String.raw`By the ratio test, $\left|\dfrac{a_{n+1}}{a_n}\right| \to \dfrac{|x - 1|}{6}$, which is less than $1$ when $|x - 1| < 6$. The radius is $6$.`,
      String.raw`This is the reciprocal. The condition is $\dfrac{|x - 1|}{6} < 1$, so the radius is $6$.`,
      String.raw`This ignores the $6^{n}$ in the denominator. The ratio is $\dfrac{|x - 1|}{6}$.`,
      String.raw`The ratio tends to a finite nonzero limit times $|x - h|$, so the radius is finite.`,
    ], answer: 0 },
  { id: "bq1013-002", type: "mcq", skill: "u10", topic: "10.13", calc: false, difficulty: "difficult",
    question: String.raw`What is the interval of convergence of the power series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}(x - 4)^{n}}{n\,4^{n}}$?`,
    choices: [String.raw`$\left(0, 8\right]$`, String.raw`$\left(0, 8\right)$`, String.raw`$\left[0, 8\right)$`, String.raw`$\left[0, 8\right]$`],
    why: [
      String.raw`The radius is $4$ and the center is $4$, so the series converges for $0 < x < 8$. At $x = 0$ the series diverges, and at $x = 8$ the series converges. The interval of convergence is $\left(0, 8\right]$.`,
      String.raw`The series converges at $x = 8$, so that endpoint belongs to the interval.`,
      String.raw`The series diverges at $x = 0$, so that endpoint does not belong to the interval. The series converges at $x = 8$, so that endpoint belongs to the interval.`,
      String.raw`The series diverges at $x = 0$, so that endpoint does not belong to the interval.`,
    ], answer: 0 },
  { id: "bq1013-003", type: "mcq", skill: "u10", topic: "10.13", calc: false, difficulty: "difficult",
    question: String.raw`Which is the interval of convergence of $\displaystyle\sum_{n=1}^{\infty} \dfrac{(x + 2)^{n}}{n^{2}\,3^{n}}$?`,
    choices: [String.raw`$\left[-5, 1\right]$`, String.raw`$\left[- \frac{7}{3}, - \frac{5}{3}\right]$`, String.raw`$\left[-3, 3\right]$`, String.raw`$\left[-3, -1\right]$`],
    why: [
      String.raw`The center is $x = -2$ and the radius is $3$, so the series converges on $(-5, 1)$. Testing the endpoints: at $x = -5$ the series converges and at $x = 1$ it converges, which gives $\left[-5, 1\right]$.`,
      String.raw`This uses radius $\dfrac{1}{3}$, the reciprocal of the correct radius.`,
      String.raw`This centers the interval at $0$. The center is $x = -2$.`,
      String.raw`This uses radius $1$. The radius is $3$, from the factor $3^{n}$.`,
    ], answer: 0 },
  { id: "bq1013-004", type: "mcq", skill: "u10", topic: "10.13", calc: false, difficulty: "moderate",
    question: String.raw`The power series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(x - 2)^{n}}{n^{2}\,3^{n}}$ is evaluated at $x = 5$. Which series results?`,
    choices: [String.raw`$\sum_{n=1}^{\infty} \dfrac{1}{n^{2}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{n^{2}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{3^{n}}{n^{2}}$`, String.raw`$\sum_{n=1}^{\infty} \dfrac{5^{n}}{n^{2}\,3^{n}}$`],
    why: [
      String.raw`At $x = 5$, $x - 2 = 3$, so $\dfrac{3^{n}}{n^{2}\,3^{n}} = \dfrac{1}{n^{2}}$ after the powers of $3$ cancel.`,
      String.raw`This has the sign pattern of the other endpoint. At $x = 5$, $x - 2 = 3$, which is positive, so the terms do not alternate.`,
      String.raw`This leaves $3^{n}$ in the numerator, but the denominator also has $3^{n}$, and the two cancel.`,
      String.raw`This substitutes $5$ for $x - 2$. At $x = 5$, $x - 2 = 3$.`,
    ], answer: 0 },
  { id: "bq1013-005", type: "mcq", skill: "u10", topic: "10.13", calc: false, difficulty: "moderate",
    question: String.raw`The power series $\sum_{n=0}^{\infty} c_n (x + 2)^{n}$ has radius of convergence $3$ and converges at $x = 1$. Which statement must be true?`,
    choices: [String.raw`The series converges at $x = -1$.`, String.raw`The series converges at $x = -5$.`, String.raw`The series converges at $x = -6$.`, String.raw`The series diverges at $x = -5$.`],
    why: [
      String.raw`The series converges absolutely for every $x$ with $|x + 2| < 3$, that is, on $(-5, 1)$. The value $x = -1$ is in that interval.`,
      String.raw`The left endpoint $x = -5$ is not covered. The radius does not decide convergence at an endpoint, and the given information is about $x = 1$ only.`,
      String.raw`The point $x = -6$ is more than $3$ from the center, so the series diverges there.`,
      String.raw`Nothing is known about the endpoint $x = -5$ from the given information. It may converge or diverge.`,
    ], answer: 0 },
  { id: "bq1013-006", type: "mcq", skill: "u10", topic: "10.13", calc: false, difficulty: "difficult",
    question: String.raw`The power series $f(x) = \displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}(x - 3)^{n}}{n\,4^{n}}$ has interval of convergence $\left(-1, 7\right]$. What is the interval of convergence of the series for $\displaystyle\int_{3}^{x} f(t)\,dt$, found by integrating term by term?`,
    choices: [String.raw`$\left[-1, 7\right]$`, String.raw`$\left(-1, 7\right)$`, String.raw`$\left(-1, 7\right]$`, String.raw`$\left[-1, 7\right)$`],
    why: [
      String.raw`Differentiating or integrating term by term keeps the same radius and center, here $4$ and $3$, but the endpoints must be checked again. The new series is $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}(x - 3)^{n+1}}{n(n+1)\,4^{n}}$. At $x = -1$ and at $x = 7$ its terms have absolute value $\dfrac{4}{n(n+1)} < \dfrac{4}{n^{2}}$, so it converges absolutely at both endpoints. The interval is $\left[-1, 7\right]$.`,
      String.raw`This leaves out both endpoints. At $x = -1$ and $x = 7$ the new terms have absolute value $\dfrac{4}{n(n+1)}$, so the series converges at both.`,
      String.raw`This is the interval of the original series. After integrating, the series also converges at $x = -1$, because its terms there have absolute value $\dfrac{4}{n(n+1)}$.`,
      String.raw`The series converges at $x = 7$ as well, since its terms there have absolute value $\dfrac{4}{n(n+1)}$.`,
    ], answer: 0 },
  { id: "bq1013-f1a", type: "frq", skill: "u10", topic: "10.13", calc: false, set: "bq1013-s1", part: "(a)",
    prompt: String.raw`Use the ratio test to find the radius of convergence of the series.`,
    rows: [{ name: "Ratio", earns: String.raw`$\displaystyle\lim_{n\to\infty}\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{|x-1|}{5}$` }, { name: "Radius", earns: String.raw`$\dfrac{|x-1|}{5} < 1$, so the radius of convergence is $5$` }],
    solution: String.raw`$\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{|x-1|^{n+1}}{\sqrt{n+1}\,5^{n+1}}\cdot\dfrac{\sqrt{n}\,5^{n}}{|x-1|^{n}} = \dfrac{|x-1|}{5}\sqrt{\dfrac{n}{n+1}} \to \dfrac{|x-1|}{5}$. The series converges when $\dfrac{|x-1|}{5} < 1$, that is $|x-1| < 5$. The radius of convergence is $5$.` },
  { id: "bq1013-f1b", type: "frq", skill: "u10", topic: "10.13", calc: false, set: "bq1013-s1", part: "(b)",
    prompt: String.raw`Find the interval of convergence. Show the work that leads to your answer.`,
    rows: [{ name: "Endpoint $x = 6$", earns: String.raw`The series is $\displaystyle\sum \dfrac{1}{\sqrt{n}}$, a $p$-series with $p = \dfrac{1}{2} \le 1$, which diverges` }, { name: "Endpoint $x = -4$ and interval", earns: String.raw`The series is $\displaystyle\sum \dfrac{(-1)^{n}}{\sqrt{n}}$, which converges by the alternating series test. The interval of convergence is $[-4, 6)$` }],
    solution: String.raw`The radius is $5$, so the series converges on $(-4, 6)$ and the endpoints must be checked. At $x = 6$ the series is $\sum \dfrac{5^{n}}{\sqrt{n}\,5^{n}} = \sum \dfrac{1}{\sqrt{n}}$, a $p$-series with $p = \dfrac{1}{2}$, which diverges. At $x = -4$ the series is $\sum \dfrac{(-5)^{n}}{\sqrt{n}\,5^{n}} = \sum \dfrac{(-1)^{n}}{\sqrt{n}}$. The numbers $\dfrac{1}{\sqrt{n}}$ are positive, decrease, and approach $0$, so it converges by the alternating series test. The interval of convergence is $[-4, 6)$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq1013", name: "Topic 10.13 Quiz: Radius and Interval of Convergence", group: "Unit 10: Infinite Sequences and Series", items: items.sort((a, b) => rank(a) - rank(b)) }] };
