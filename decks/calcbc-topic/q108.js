// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq108-s1": { name: "Applying the squeeze theorem", label: "Free response", intro: String.raw`Use the squeeze theorem in each part.`, sources: [] },
};

const items = [
  { id: "bq108-001", type: "mcq", skill: "u1", topic: "1.8", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle \lim_{x \to 0} x \sin\left(\dfrac{15}{x}\right)$?`,
    choices: [String.raw`$0$`, String.raw`$15$`, String.raw`The limit does not exist.`, String.raw`$\infty$`],
    why: [
      String.raw`Since $-1 \le \sin\left(\dfrac{15}{x}\right) \le 1$, the product is between $-|x|$ and $|x|$, and both approach $0$. By the squeeze theorem the limit is $0$.`,
      String.raw`$15$ comes from treating $\sin\left(\dfrac{15}{x}\right)$ as if it equaled $\dfrac{15}{x}$. That holds approximately only for a small angle, and here the angle grows without bound.`,
      String.raw`$\sin\left(\dfrac{15}{x}\right)$ alone has no limit at $0$, but multiplying by $x$, which approaches $0$, squeezes the product to $0$.`,
      String.raw`The angle $\dfrac{15}{x}$ grows without bound, but the sine of any angle stays between $-1$ and $1$, so the product is bounded by $|x|$.`,
    ], answer: 0 },
  { id: "bq108-002", type: "mcq", skill: "u1", topic: "1.8", calc: false, difficulty: "difficult",
    question: String.raw`For each inequality below, suppose a function $f$ satisfies it for all $x$ near $0$. For which of the inequalities does the squeeze theorem determine $\displaystyle \lim_{x \to 0} f(x)$?

I. $e^{x} \le f(x) \le e^{x} + 1$
II. $1 - x^{2} \le f(x) \le \cos x$
III. $\sin x \le f(x) \le 2 + x$`,
    choices: [String.raw`II only`, String.raw`II and III only`, String.raw`I and II only`, String.raw`I, II, and III`],
    why: [
      String.raw`I is false: the bounds approach $1$ and $2$, which differ. II is true: both bounds approach $1$ as $x \to 0$, and $1 - x^{2} \le \cos x$ near $0$. III is false: the bounds approach $0$ and $2$, which differ.`,
      String.raw`III is false: the bounds approach $0$ and $2$, which differ.`,
      String.raw`I is false: the bounds approach $1$ and $2$, which differ.`,
      String.raw`I is false: the bounds approach $1$ and $2$, which differ. III is false: the bounds approach $0$ and $2$, which differ.`,
    ], answer: 0 },
  { id: "bq108-003", type: "mcq", skill: "u1", topic: "1.8", calc: false, difficulty: "easy",
    question: String.raw`The function $f$ satisfies $4 x - 3 \le f(x) \le x^{2} + 1$ for all $x$. What is $\displaystyle \lim_{x \to 2} f(x)$?`,
    choices: [String.raw`$5$`, String.raw`It cannot be determined.`, String.raw`$4$`, String.raw`$1$`],
    why: [
      String.raw`At $x = 2$ both bounds equal $5$: $5 = 5$. By the squeeze theorem, $\displaystyle \lim_{x \to 2} f(x) = 5$.`,
      String.raw`The squeeze theorem applies: both bounding functions approach $5$ as $x \to 2$, so $f$ must too.`,
      String.raw`$4$ is the slope of the lower bound. The limit is a value that $f(x)$ approaches, not a slope.`,
      String.raw`$1$ is the value of the upper bound at $x = 0$, not at $x = 2$.`,
    ], answer: 0 },
  { id: "bq108-004", type: "mcq", skill: "u1", topic: "1.8", calc: false, difficulty: "moderate",
    question: String.raw`What is $\displaystyle \lim_{x \to -2} (x + 2) \sin\left(\dfrac{15}{x + 2}\right)$?`,
    choices: [String.raw`$0$`, String.raw`$15$`, String.raw`The limit does not exist.`, String.raw`$\infty$`],
    why: [
      String.raw`Since $-1 \le \sin\left(\dfrac{15}{x + 2}\right) \le 1$, the product is between $-|x + 2|$ and $|x + 2|$, and both approach $0$. By the squeeze theorem the limit is $0$.`,
      String.raw`$15$ comes from treating $\sin\left(\dfrac{15}{x + 2}\right)$ as if it equaled $\dfrac{15}{x + 2}$. That holds approximately only for a small angle, and here the angle grows without bound.`,
      String.raw`$\sin\left(\dfrac{15}{x + 2}\right)$ alone has no limit at $-2$, but multiplying by $x + 2$, which approaches $0$, squeezes the product to $0$.`,
      String.raw`The angle $\dfrac{15}{x + 2}$ grows without bound, but the sine of any angle stays between $-1$ and $1$, so the product is bounded by $|x + 2|$.`,
    ], answer: 0 },
  { id: "bq108-005", type: "mcq", skill: "u1", topic: "1.8", calc: false, difficulty: "difficult",
    question: String.raw`For each inequality below, suppose a function $f$ satisfies it for all $x$ near $0$. For which of the inequalities does the squeeze theorem determine $\displaystyle \lim_{x \to 0} f(x)$?

I. $-|x| \le f(x) \le x^{2} + |x|$
II. $\sin x \le f(x) \le 2 + x$
III. $e^{x} \le f(x) \le e^{x} + 1$`,
    choices: [String.raw`I only`, String.raw`I and III only`, String.raw`I and II only`, String.raw`I, II, and III`],
    why: [
      String.raw`I is true: both bounds approach $0$ as $x \to 0$. II is false: the bounds approach $0$ and $2$, which differ. III is false: the bounds approach $1$ and $2$, which differ.`,
      String.raw`III is false: the bounds approach $1$ and $2$, which differ.`,
      String.raw`II is false: the bounds approach $0$ and $2$, which differ.`,
      String.raw`II is false: the bounds approach $0$ and $2$, which differ. III is false: the bounds approach $1$ and $2$, which differ.`,
    ], answer: 0 },
  { id: "bq108-006", type: "mcq", skill: "u1", topic: "1.8", calc: false, difficulty: "easy",
    question: String.raw`The function $f$ satisfies $2 x - 1 \le f(x) \le x^{2}$ for all $x$. What is $\displaystyle \lim_{x \to 1} f(x)$?`,
    choices: [String.raw`$1$`, String.raw`It cannot be determined.`, String.raw`$2$`, String.raw`$0$`],
    why: [
      String.raw`At $x = 1$ both bounds equal $1$: $1 = 1$. By the squeeze theorem, $\displaystyle \lim_{x \to 1} f(x) = 1$.`,
      String.raw`The squeeze theorem applies: both bounding functions approach $1$ as $x \to 1$, so $f$ must too.`,
      String.raw`$2$ is the slope of the lower bound. The limit is a value that $f(x)$ approaches, not a slope.`,
      String.raw`$0$ is the value of the upper bound at $x = 0$, not at $x = 1$.`,
    ], answer: 0 },
  { id: "bq108-f1a", type: "frq", skill: "u1", topic: "1.8", calc: false, set: "bq108-s1", part: "(a)", prompt: String.raw`Find $\displaystyle \lim_{x \to 0^+} \sqrt{x}\, \cos\left(\dfrac{2}{x}\right)$. Justify your answer.`,
    rows: [{ name: "Inequality", earns: String.raw`$-\sqrt{x} \le \sqrt{x}\cos\left(\dfrac{2}{x}\right) \le \sqrt{x}$ for $x > 0$` }, { name: "Answer with justification", earns: String.raw`$0$, because $\displaystyle \lim_{x \to 0^+} \left(-\sqrt{x}\right) = \lim_{x \to 0^+} \sqrt{x} = 0$ and the squeeze theorem applies` }],
    solution: String.raw`For $x > 0$, $-1 \le \cos\left(\dfrac{2}{x}\right) \le 1$. Multiplying by $\sqrt{x} > 0$ gives $$-\sqrt{x} \le \sqrt{x}\cos\left(\dfrac{2}{x}\right) \le \sqrt{x}.$$ Since $\displaystyle \lim_{x \to 0^+} \left(-\sqrt{x}\right) = 0$ and $\displaystyle \lim_{x \to 0^+} \sqrt{x} = 0$, the squeeze theorem gives $\displaystyle \lim_{x \to 0^+} \sqrt{x}\cos\left(\dfrac{2}{x}\right) = 0$.` },
  { id: "bq108-f1b", type: "frq", skill: "u1", topic: "1.8", calc: false, set: "bq108-s1", part: "(b)", prompt: String.raw`The function $f$ satisfies $4 - (x - 3)^{2} \le f(x) \le 4 + |x - 3|$ for all $x$ near $3$. Find $\displaystyle \lim_{x \to 3} f(x)$. Justify your answer.`,
    rows: [{ name: "Limits of the bounds", earns: String.raw`$\displaystyle \lim_{x \to 3} \left[4 - (x - 3)^{2}\right] = 4$ and $\displaystyle \lim_{x \to 3} \left[4 + |x - 3|\right] = 4$` }, { name: "Answer with justification", earns: String.raw`$4$, by the squeeze theorem` }],
    solution: String.raw`As $x \to 3$, $4 - (x - 3)^{2} \to 4$ and $4 + |x - 3| \to 4$. Because $f(x)$ lies between these two functions near $x = 3$, the squeeze theorem gives $\displaystyle \lim_{x \to 3} f(x) = 4$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq108", name: "Topic 1.8 Quiz: The Squeeze Theorem", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
