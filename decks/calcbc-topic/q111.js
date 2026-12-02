// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq111-s1": {
    name: "Continuity at a point",
    label: "Free response",
    intro: String.raw`The function $g$ is defined by $g(x) = \begin{cases} \dfrac{\sqrt{x + 7} - 3}{x - 2}, & x \ne 2 \\ \dfrac{1}{6}, & x = 2. \end{cases}$ The function $r$ is defined by $r(x) = \begin{cases} \dfrac{x^{3} + 1}{x + 1}, & x \ne -1 \\ 2, & x = -1. \end{cases}$`,
    sources: [{ title: "", blocks: [] }],
  },
};

const items = [
  { id: "bq111-001", type: "mcq", skill: "u1", topic: "1.11", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = \begin{cases} 2 x - 3, & x \ne 3 \\ -5, & x = 3 \end{cases}$. Which of the following is true about $f$ at $x = 3$?`,
    choices: [String.raw`$\displaystyle \lim_{x \to 3} f(x) = 3$, so $f$ is not continuous at $x = 3$.`, String.raw`$f$ is continuous at $x = 3$ because $f(3)$ is defined.`, String.raw`$\displaystyle \lim_{x \to 3} f(x) = -5$, so $f$ is continuous at $x = 3$.`, String.raw`$\displaystyle \lim_{x \to 3} f(x)$ does not exist, so $f$ is not continuous.`],
    why: [
      String.raw`Near $x = 3$, $f(x) = 2 x - 3$, which approaches $3$. Since $f(3) = -5 \ne 3$, the third condition of continuity fails.`,
      String.raw`Being defined is only one of the three conditions; the limit must also equal the value.`,
      String.raw`$-5$ is $f(3)$. The limit comes from the values near $3$, which approach $3$.`,
      String.raw`Near $x = 3$, $f(x) = 2 x - 3$ from both sides, so the limit exists and equals $3$.`,
    ], answer: 0 },
  { id: "bq111-002", type: "mcq", skill: "u1", topic: "1.11", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = \begin{cases} x^{2} - 1, & x < -1 \\ x + 2, & -1 \le x < 2 \\ 7, & x \ge 2 \end{cases}$. At which of the values $x = -1$ and $x = 2$ is $f$ continuous?`,
    choices: [String.raw`At neither value`, String.raw`At both $x = -1$ and $x = 2$`, String.raw`At $x = -1$ only`, String.raw`At $x = 2$ only`],
    why: [
      String.raw`At $x = -1$ the left-hand limit is $0$ and $f(-1) = 1$, which is also the right-hand limit. At $x = 2$ the left-hand limit is $4$ and $f(2) = 7$, which is also the right-hand limit. $f$ is continuous where these agree.`,
      String.raw`Check each joint: at $x = -1$ the left-hand limit and $f(-1)$ are $0 \ne 1$ and at $x = 2$ the left-hand limit and $f(2)$ are $4 \ne 7$.`,
      String.raw`Check each joint: at $x = -1$ the left-hand limit and $f(-1)$ are $0 \ne 1$.`,
      String.raw`Check each joint: at $x = 2$ the left-hand limit and $f(2)$ are $4 \ne 7$.`,
    ], answer: 0 },
  { id: "bq111-003", type: "mcq", skill: "u1", topic: "1.11", calc: false, difficulty: "difficult",
    question: String.raw`Let $f(x) = \begin{cases} \dfrac{x^{2} - 9}{|x - 3|}, & x \ne 3 \\ 6, & x = 3 \end{cases}$. Which of the following is true?`,
    choices: [String.raw`$f$ is not continuous at $x = 3$, because $\displaystyle \lim_{x \to 3} f(x)$ does not exist.`, String.raw`$f$ is continuous at $x = 3$, because $f(3)$ equals $\displaystyle \lim_{x \to 3^+} f(x)$.`, String.raw`$f$ is not continuous at $x = 3$, because the formula is undefined there.`, String.raw`$f$ is continuous at $x = 3$, because both one-sided limits at $3$ exist.`],
    why: [
      String.raw`For $x > 3$, $f(x) = x + 3 \to 6$. For $x < 3$, $f(x) = -(x + 3) \to -6$. The one-sided limits differ, so the limit does not exist and $f$ is not continuous at $3$.`,
      String.raw`$f(3) = 6$ matches only the right-hand limit. Continuity needs the two-sided limit to exist and equal $f(3)$.`,
      String.raw`$f(3) = 6$ is defined by the second line, so the first condition holds. The failure is that the limit does not exist.`,
      String.raw`Both one-sided limits exist, but they are $6$ and $-6$. They must be equal to each other and to $f(3)$.`,
    ], answer: 0 },
  { id: "bq111-004", type: "mcq", skill: "u1", topic: "1.11", calc: false, difficulty: "easy",
    question: String.raw`Let $f(x) = \begin{cases} 3 x - 3, & x \ne 1 \\ -5, & x = 1 \end{cases}$. Which of the following is true about $f$ at $x = 1$?`,
    choices: [String.raw`$\displaystyle \lim_{x \to 1} f(x) = 0$, so $f$ is not continuous at $x = 1$.`, String.raw`$f$ is continuous at $x = 1$ because $f(1)$ is defined.`, String.raw`$\displaystyle \lim_{x \to 1} f(x) = -5$, so $f$ is continuous at $x = 1$.`, String.raw`$\displaystyle \lim_{x \to 1} f(x)$ does not exist, so $f$ is not continuous.`],
    why: [
      String.raw`Near $x = 1$, $f(x) = 3 x - 3$, which approaches $0$. Since $f(1) = -5 \ne 0$, the third condition of continuity fails.`,
      String.raw`Being defined is only one of the three conditions; the limit must also equal the value.`,
      String.raw`$-5$ is $f(1)$. The limit comes from the values near $1$, which approach $0$.`,
      String.raw`Near $x = 1$, $f(x) = 3 x - 3$ from both sides, so the limit exists and equals $0$.`,
    ], answer: 0 },
  { id: "bq111-005", type: "mcq", skill: "u1", topic: "1.11", calc: false, difficulty: "moderate",
    question: String.raw`Let $f(x) = \begin{cases} x^{2} - 1, & x < -1 \\ 2 x + 2, & -1 \le x < 2 \\ 9, & x \ge 2 \end{cases}$. At which of the values $x = -1$ and $x = 2$ is $f$ continuous?`,
    choices: [String.raw`At $x = -1$ only`, String.raw`At both $x = -1$ and $x = 2$`, String.raw`At $x = 2$ only`, String.raw`At neither value`],
    why: [
      String.raw`At $x = -1$ the left-hand limit is $0$ and $f(-1) = 0$, which is also the right-hand limit. At $x = 2$ the left-hand limit is $6$ and $f(2) = 9$, which is also the right-hand limit. $f$ is continuous where these agree.`,
      String.raw`Check each joint: at $x = 2$ the left-hand limit and $f(2)$ are $6 \ne 9$.`,
      String.raw`Check each joint: at $x = -1$ the left-hand limit and $f(-1)$ are $0 = 0$ and at $x = 2$ the left-hand limit and $f(2)$ are $6 \ne 9$.`,
      String.raw`Check each joint: at $x = -1$ the left-hand limit and $f(-1)$ are $0 = 0$.`,
    ], answer: 0 },
  { id: "bq111-006", type: "mcq", skill: "u1", topic: "1.11", calc: false, difficulty: "difficult",
    question: String.raw`Let $f(x) = \begin{cases} \dfrac{x^{2} - 16}{|x - 4|}, & x \ne 4 \\ -8, & x = 4 \end{cases}$. Which of the following is true?`,
    choices: [String.raw`$f$ is not continuous at $x = 4$, because $\displaystyle \lim_{x \to 4} f(x)$ does not exist.`, String.raw`$f$ is continuous at $x = 4$, because $f(4)$ equals $\displaystyle \lim_{x \to 4^-} f(x)$.`, String.raw`$f$ is not continuous at $x = 4$, because the formula is undefined there.`, String.raw`$f$ is continuous at $x = 4$, because both one-sided limits at $4$ exist.`],
    why: [
      String.raw`For $x > 4$, $f(x) = x + 4 \to 8$. For $x < 4$, $f(x) = -(x + 4) \to -8$. The one-sided limits differ, so the limit does not exist and $f$ is not continuous at $4$.`,
      String.raw`$f(4) = -8$ matches only the left-hand limit. Continuity needs the two-sided limit to exist and equal $f(4)$.`,
      String.raw`$f(4) = -8$ is defined by the second line, so the first condition holds. The failure is that the limit does not exist.`,
      String.raw`Both one-sided limits exist, but they are $8$ and $-8$. They must be equal to each other and to $f(4)$.`,
    ], answer: 0 },
  { id: "bq111-f1a", type: "frq", skill: "u1", topic: "1.11", calc: false, set: "bq111-s1", part: "(a)",
    prompt: String.raw`Use the definition of continuity to show that $g$ is continuous at $x = 2$.`,
    rows: [{ name: "Limit", earns: String.raw`$\displaystyle \lim_{x \to 2} g(x) = \lim_{x \to 2} \dfrac{(x + 7) - 9}{(x - 2)\left(\sqrt{x + 7} + 3\right)} = \dfrac{1}{6}$` }, { name: "Continuity conclusion", earns: String.raw`$g(2) = \dfrac{1}{6}$ is defined and equals $\displaystyle \lim_{x \to 2} g(x)$, so $g$ is continuous at $x = 2$` }],
    solution: String.raw`The value $g(2) = \dfrac{1}{6}$ is defined. For $x \ne 2$, multiply by the conjugate: $g(x) = \dfrac{(x + 7) - 9}{(x - 2)\left(\sqrt{x + 7} + 3\right)} = \dfrac{1}{\sqrt{x + 7} + 3}$, so $\displaystyle \lim_{x \to 2} g(x) = \dfrac{1}{3 + 3} = \dfrac{1}{6}$. Since $\displaystyle \lim_{x \to 2} g(x) = g(2)$, $g$ is continuous at $x = 2$.` },
  { id: "bq111-f1b", type: "frq", skill: "u1", topic: "1.11", calc: false, set: "bq111-s1", part: "(b)",
    prompt: String.raw`Is $r$ continuous at $x = -1$? Justify your answer.`,
    rows: [{ name: "Limit", earns: String.raw`$\displaystyle \lim_{x \to -1} r(x) = \lim_{x \to -1} \left(x^{2} - x + 1\right) = 3$` }, { name: "Conclusion", earns: String.raw`Not continuous, because $\displaystyle \lim_{x \to -1} r(x) = 3 \ne 2 = r(-1)$` }],
    solution: String.raw`For $x \ne -1$, $r(x) = \dfrac{(x + 1)\left(x^{2} - x + 1\right)}{x + 1} = x^{2} - x + 1$, so $\displaystyle \lim_{x \to -1} r(x) = 1 + 1 + 1 = 3$. But $r(-1) = 2$. Since $\displaystyle \lim_{x \to -1} r(x) \ne r(-1)$, $r$ is not continuous at $x = -1$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq111", name: "Topic 1.11 Quiz: Continuity at a Point", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
