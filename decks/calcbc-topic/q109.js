// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq109-g1": { name: "A formula and a table", label: "Table", intro: String.raw`The function $f$ is defined by $f(x) = \begin{cases} x^{2} + 1, & x < 1 \\ 4 x - 2, & x \ge 1 \end{cases}$. The table gives selected values of the function $g$, and the values of $g$ near $x = 1$ follow the pattern shown.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$0.9$", "$0.99$", "$1$", "$1.01$", "$1.1$"], rows: [["$g(x)$", "$4.9$", "$4.99$", "$6$", "$5.01$", "$5.1$"]] } }] }] },
  "bq109-g2": { name: "A formula and a table", label: "Table", intro: String.raw`The function $f$ is defined by $f(x) = \begin{cases} x + 3, & x < 2 \\ 2 x - 8, & x \ge 2 \end{cases}$. The table gives selected values of the function $g$, and the values of $g$ near $x = 2$ follow the pattern shown.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$1.9$", "$1.99$", "$2$", "$2.01$", "$2.1$"], rows: [["$g(x)$", "$-0.2$", "$-0.02$", "$-3$", "$0.02$", "$0.2$"]] } }] }] },
  "bq109-g3": { name: "A formula and a table", label: "Table", intro: String.raw`The function $f$ is defined by $f(x) = \begin{cases} x^{2} - 2, & x < 2 \\ 2 x - 2, & x \ge 2 \end{cases}$. The table gives selected values of the function $g$, and the values of $g$ near $x = 2$ follow the pattern shown.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$1.9$", "$1.99$", "$2$", "$2.01$", "$2.1$"], rows: [["$g(x)$", "$4.9$", "$4.99$", "$2$", "$5.01$", "$5.1$"]] } }] }] },
  "bq109-s1": {
    name: "Limits from a graph and a formula",
    label: "Free response",
    intro: String.raw`The graph of the function $f$ is shown, on the domain $0 \le x \le 5$. The function $g$ is defined by $g(x) = \dfrac{2x^{2} - 18}{x - 3}$ for $x \ne 3$.`,
    sources: [{ title: "", blocks: [{ svg: graph({
      x: [0, 5], y: [0, 5], step: 1,
      segments: [[0, 1, 3, 4], [3, 2, 5, 1]],
      dots: [[3, 4, "open"], [3, 2, "open"], [3, 1, "closed"]],
      xname: "x", yname: "y", labels: [[1.2, 3, "f"]],
      alt: "Graph of f on 0 to 5. A line segment rises from (0, 1) to an open circle at (3, 4). A second segment falls from an open circle at (3, 2) to (5, 1). A filled circle is at (3, 1)."
    }) }] }],
  },
};

const items = [
  { id: "bq109-001", type: "mcq", skill: "u1", topic: "1.9", calc: false, difficulty: "moderate", set: "bq109-g1",
    question: String.raw`What is $\displaystyle \lim_{x \to 1} f(x)\,g(x)$?`,
    choices: [String.raw`$10$`, String.raw`$12$`, String.raw`$7$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`From both sides $f(x) \to 2$, since $1 + 1 = 4(1) - 2$, and the table shows $g(x) \to 5$. The limit of the product is $(2)(5) = 10$.`,
      String.raw`This uses $g(1) = 6$ in place of the limit of $g$, which is $5$. A limit depends on values near $1$, not at it.`,
      String.raw`This adds the limits. The expression is a product.`,
      String.raw`Both formulas for $f$ give $2$ at $x = 1$, so $\displaystyle \lim_{x \to 1} f(x)$ exists, and so does the limit of $g$.`,
    ], answer: 0 },
  { id: "bq109-002", type: "mcq", skill: "u1", topic: "1.9", calc: false, difficulty: "easy", set: "bq109-g1",
    question: String.raw`What is $\displaystyle \lim_{x \to 1^-} \left[f(x) - g(x)\right]$?`,
    choices: [String.raw`$-3$`, String.raw`$-4$`, String.raw`$3$`, String.raw`$7$`],
    why: [
      String.raw`From the left, $f(x) = x^{2} + 1 \to 2$ and the table shows $g(x) \to 5$, so the limit is $2 - 5 = -3$.`,
      String.raw`This uses $g(1) = 6$ in place of the left-hand limit of $g$, which is $5$.`,
      String.raw`This subtracts in the wrong order.`,
      String.raw`This adds the limits. The expression is a difference.`,
    ], answer: 0 },
  { id: "bq109-003", type: "mcq", skill: "u1", topic: "1.9", calc: false, difficulty: "difficult", set: "bq109-g2",
    question: String.raw`What is $\displaystyle \lim_{x \to 2} f(x)\,g(x)$?`,
    choices: [String.raw`$0$`, String.raw`The limit does not exist.`, String.raw`$12$`, String.raw`$-15$`],
    why: [
      String.raw`From the left $f(x) \to 5$ and from the right $f(x) \to -4$, while the table shows $g(x) \to 0$ from both sides. So $f(x)g(x) \to (5)(0) = 0$ from the left and $(-4)(0) = 0$ from the right, and the limit is $0$.`,
      String.raw`$\displaystyle \lim_{x \to 2} f(x)$ does not exist, but the product's one-sided limits are both $0$ because $g(x) \to 0$, so the product's limit exists.`,
      String.raw`This uses the values $f(2) = -4$ and $g(2) = -3$. The limit depends on values near $2$.`,
      String.raw`This multiplies the left-hand limit of $f$ by $g(2) = -3$ instead of by the limit of $g$, which is $0$.`,
    ], answer: 0 },
  { id: "bq109-004", type: "mcq", skill: "u1", topic: "1.9", calc: false, difficulty: "easy", set: "bq109-g2",
    question: String.raw`What is $\displaystyle \lim_{x \to 2^-} \left[f(x) + g(x)\right]$?`,
    choices: [String.raw`$5$`, String.raw`$-4$`, String.raw`$2$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`From the left, $f(x) = x + 3 \to 5$ and the table shows $g(x) \to 0$, so the limit is $5 + 0 = 5$.`,
      String.raw`$-4$ uses the formula for $x \ge 2$, which gives the right-hand limit.`,
      String.raw`This adds $g(2) = -3$ in place of the limit of $g$, which is $0$.`,
      String.raw`The two-sided limit of $f$ does not exist, but this left-hand limit does.`,
    ], answer: 0 },
  { id: "bq109-005", type: "mcq", skill: "u1", topic: "1.9", calc: false, difficulty: "moderate", set: "bq109-g3",
    question: String.raw`What is $\displaystyle \lim_{x \to 2} f(x)\,g(x)$?`,
    choices: [String.raw`$10$`, String.raw`$4$`, String.raw`$7$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`From both sides $f(x) \to 2$, since $4 - 2 = 2(2) - 2$, and the table shows $g(x) \to 5$. The limit of the product is $(2)(5) = 10$.`,
      String.raw`This uses $g(2) = 2$ in place of the limit of $g$, which is $5$. A limit depends on values near $2$, not at it.`,
      String.raw`This adds the limits. The expression is a product.`,
      String.raw`Both formulas for $f$ give $2$ at $x = 2$, so $\displaystyle \lim_{x \to 2} f(x)$ exists, and so does the limit of $g$.`,
    ], answer: 0 },
  { id: "bq109-006", type: "mcq", skill: "u1", topic: "1.9", calc: false, difficulty: "easy", set: "bq109-g3",
    question: String.raw`What is $\displaystyle \lim_{x \to 2^-} \left[f(x) - g(x)\right]$?`,
    choices: [String.raw`$-3$`, String.raw`$0$`, String.raw`$3$`, String.raw`$7$`],
    why: [
      String.raw`From the left, $f(x) = x^{2} - 2 \to 2$ and the table shows $g(x) \to 5$, so the limit is $2 - 5 = -3$.`,
      String.raw`This uses $g(2) = 2$ in place of the left-hand limit of $g$, which is $5$.`,
      String.raw`This subtracts in the wrong order.`,
      String.raw`This adds the limits. The expression is a difference.`,
    ], answer: 0 },
  { id: "bq109-f1a", type: "frq", skill: "u1", topic: "1.9", calc: false, set: "bq109-s1", part: "(a)",
    prompt: String.raw`Find $\displaystyle \lim_{x \to 3} f(x)$, or state that it does not exist. Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`The limit does not exist, because $\displaystyle \lim_{x \to 3^-} f(x) = 4$ and $\displaystyle \lim_{x \to 3^+} f(x) = 2$ are not equal.` }],
    solution: String.raw`From the graph, $\displaystyle \lim_{x \to 3^-} f(x) = 4$ and $\displaystyle \lim_{x \to 3^+} f(x) = 2$. The one-sided limits are not equal, so $\displaystyle \lim_{x \to 3} f(x)$ does not exist. The value $f(3) = 1$ does not affect the limit.` },
  { id: "bq109-f1b", type: "frq", skill: "u1", topic: "1.9", calc: false, set: "bq109-s1", part: "(b)",
    prompt: String.raw`Find $\displaystyle \lim_{x \to 3} g(x)$. Show the work that leads to your answer.`,
    rows: [{ name: "Algebraic work", earns: String.raw`Factors and cancels: $g(x) = \dfrac{2(x - 3)(x + 3)}{x - 3} = 2(x + 3)$ for $x \ne 3$` }, { name: "Answer", earns: String.raw`$12$` }],
    solution: String.raw`For $x \ne 3$, $g(x) = \dfrac{2(x - 3)(x + 3)}{x - 3} = 2(x + 3)$. Then $\displaystyle \lim_{x \to 3} g(x) = \lim_{x \to 3} 2(x + 3) = 12$.` },
  { id: "bq109-f1c", type: "frq", skill: "u1", topic: "1.9", calc: false, set: "bq109-s1", part: "(c)",
    prompt: String.raw`Find $\displaystyle \lim_{x \to 3^-} \dfrac{f(x)}{g(x)}$ and $\displaystyle \lim_{x \to 3^+} \dfrac{f(x)}{g(x)}$. Does $\displaystyle \lim_{x \to 3} \dfrac{f(x)}{g(x)}$ exist? Give a reason for your answer.`,
    rows: [{ name: "One-sided limits and conclusion", earns: String.raw`$\displaystyle \lim_{x \to 3^-} \dfrac{f(x)}{g(x)} = \dfrac{4}{12} = \dfrac{1}{3}$ and $\displaystyle \lim_{x \to 3^+} \dfrac{f(x)}{g(x)} = \dfrac{2}{12} = \dfrac{1}{6}$; the two-sided limit does not exist because these are not equal` }],
    solution: String.raw`Because $\displaystyle \lim_{x \to 3} g(x) = 12 \ne 0$, the quotient property applies on each side. $\displaystyle \lim_{x \to 3^-} \dfrac{f(x)}{g(x)} = \dfrac{4}{12} = \dfrac{1}{3}$ and $\displaystyle \lim_{x \to 3^+} \dfrac{f(x)}{g(x)} = \dfrac{2}{12} = \dfrac{1}{6}$. The one-sided limits differ, so $\displaystyle \lim_{x \to 3} \dfrac{f(x)}{g(x)}$ does not exist.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq109", name: "Topic 1.9 Quiz: Multiple Representations of Limits", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
