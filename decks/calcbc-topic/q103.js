// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq103-g1": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the function $f$ on the interval $[-3, 4]$ is shown below. It consists of two line segments and one isolated point.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-3, 4], y: [-3, 5], xname: "x", yname: "y", segments: [[-3, 0, 1, 4], [1, -1, 4, 2]], dots: [[-3, 0, "closed"], [-1, 2, "open"], [-1, -2, "closed"], [1, 4, "open"], [1, -1, "closed"], [4, 2, "closed"]], alt: "Graph of f on [-3, 4]. A line rises from the filled point (-3, 0) to an open circle at (1, 4), with an open circle on it at (-1, 2) and a separate filled point at (-1, -2). A second line starts at the filled point (1, -1) and goes to the filled point (4, 2)." }) }] }] },
  "bq103-g2": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the function $f$ on the interval $[-3, 4]$ is shown below. It consists of two line segments and one isolated point.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-3, 4], y: [-3, 5], xname: "x", yname: "y", segments: [[-3, 1, 1, 3], [1, -1, 4, 1]], dots: [[-3, 1, "closed"], [-1, 2, "open"], [-1, -2, "closed"], [1, 3, "open"], [1, -1, "closed"], [4, 1, "closed"]], alt: "Graph of f on [-3, 4]. A line rises from the filled point (-3, 1) to an open circle at (1, 3), with an open circle on it at (-1, 2) and a separate filled point at (-1, -2). A second line starts at the filled point (1, -1) and goes to the filled point (4, 1)." }) }] }] },
  "bq103-g3": { name: "The graph of f", label: "Graph", intro: String.raw`The graph of the function $f$ on the interval $[-3, 4]$ is shown below. It consists of two line segments and one isolated point.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-3, 4], y: [-3, 5], xname: "x", yname: "y", segments: [[-3, 0, 1, 4], [1, 0, 4, 1]], dots: [[-3, 0, "closed"], [-1, 2, "open"], [-1, -2, "closed"], [1, 4, "open"], [1, 0, "closed"], [4, 1, "closed"]], alt: "Graph of f on [-3, 4]. A line rises from the filled point (-3, 0) to an open circle at (1, 4), with an open circle on it at (-1, 2) and a separate filled point at (-1, -2). A second line starts at the filled point (1, 0) and goes to the filled point (4, 1)." }) }] }] },
  "bq103-s1": { name: "Reading limits from a graph", label: "Free response", intro: String.raw`The graph of the function $h$ is shown. The function is defined for $-4 \le x \le 4$.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-4, 4], y: [-2, 4], step: 1, segments: [[-4, 0, -2, 2], [-2, 2, 1, -1], [1, 3, 4, 0]], dots: [[-4, 0, "closed"], [-2, 2, "open"], [-2, -1, "closed"], [1, -1, "open"], [1, 3, "open"], [1, 1, "closed"], [4, 0, "closed"]], xname: "x", yname: "y",
      alt: "Graph of h on [-4, 4] made of three line segments. The first rises from (-4, 0) to an open circle at (-2, 2). The second falls from that open circle at (-2, 2) to an open circle at (1, -1). The third falls from an open circle at (1, 3) to (4, 0), passing through (2, 2). There is a filled point at (-2, -1) and a filled point at (1, 1)." }) }] }] },
};

const items = [
  { id: "bq103-001", type: "mcq", skill: "u1", topic: "1.3", calc: false, difficulty: "easy", set: "bq103-g1",
    question: String.raw`What is $\displaystyle \lim_{x \to -1} f(x)$?`,
    choices: [String.raw`$2$`, String.raw`$-2$`, String.raw`The limit does not exist.`, String.raw`$-1$`],
    why: [
      String.raw`As $x$ approaches $-1$ from either side, the points on the line approach the open circle at $(-1, 2)$, so the limit is $2$.`,
      String.raw`$-2$ is $f(-1)$, the value at the isolated point. The limit depends on values near $x = -1$, not at it.`,
      String.raw`The graph approaches the same height, $2$, from both sides of $x = -1$, so the limit exists even though there is a hole.`,
      String.raw`$-1$ is the $x$-value being approached. The limit is the height the graph approaches.`,
    ], answer: 0 },
  { id: "bq103-002", type: "mcq", skill: "u1", topic: "1.3", calc: false, difficulty: "moderate", set: "bq103-g1",
    question: String.raw`What is $\displaystyle \lim_{x \to 1^-} f(x)$?`,
    choices: [String.raw`$4$`, String.raw`$-1$`, String.raw`The limit does not exist.`, String.raw`$\frac{3}{2}$`],
    why: [
      String.raw`From the left, the graph approaches the point at height $4$ as $x \to 1^-$.`,
      String.raw`$-1$ is the limit from the right.`,
      String.raw`The two-sided limit does not exist because the one-sided limits differ, but each one-sided limit exists.`,
      String.raw`This averages the two one-sided limits. A one-sided limit follows only the graph on that side.`,
    ], answer: 0 },
  { id: "bq103-003", type: "mcq", skill: "u1", topic: "1.3", calc: false, difficulty: "moderate", set: "bq103-g2",
    question: String.raw`What is $\displaystyle \lim_{x \to 1} f(x)$?`,
    choices: [String.raw`The limit does not exist.`, String.raw`$-1$`, String.raw`$3$`, String.raw`$1$`],
    why: [
      String.raw`From the left the graph approaches $3$, and from the right it approaches $-1$. The one-sided limits differ, so the two-sided limit does not exist.`,
      String.raw`$-1$ is $f(1)$, the filled point, and also the right-hand limit. From the left the graph approaches $3$.`,
      String.raw`$3$ is only the left-hand limit. From the right the graph approaches $-1$.`,
      String.raw`This averages the one-sided limits. When they differ, the limit does not exist.`,
    ], answer: 0 },
  { id: "bq103-004", type: "mcq", skill: "u1", topic: "1.3", calc: false, difficulty: "difficult", set: "bq103-g2",
    question: String.raw`Based on the graph, which of the following statements are true?

I. $\displaystyle \lim_{x \to -1} f(x) = f(-1)$
II. $\displaystyle \lim_{x \to 1} f(x) = -1$
III. $\displaystyle \lim_{x \to 1^+} f(x) = f(1)$`,
    choices: [String.raw`III only`, String.raw`I and III only`, String.raw`II and III only`, String.raw`I, II, and III`],
    why: [
      String.raw`I is false: the limit is $2$, but $f(-1) = -2$. II is false: the one-sided limits at $1$ are $3$ and $-1$, so the limit does not exist, even though $f(1) = -1$. III is true: from the right the graph approaches $-1$, and $f(1) = -1$.`,
      String.raw`I is false: the limit is $2$, but $f(-1) = -2$.`,
      String.raw`II is false: the one-sided limits at $1$ are $3$ and $-1$, so the limit does not exist, even though $f(1) = -1$.`,
      String.raw`I is false: the limit is $2$, but $f(-1) = -2$. II is false: the one-sided limits at $1$ are $3$ and $-1$, so the limit does not exist, even though $f(1) = -1$.`,
    ], answer: 0 },
  { id: "bq103-005", type: "mcq", skill: "u1", topic: "1.3", calc: false, difficulty: "moderate", set: "bq103-g3",
    question: String.raw`What is $\displaystyle \lim_{x \to 1} f(x)$?`,
    choices: [String.raw`The limit does not exist.`, String.raw`$0$`, String.raw`$4$`, String.raw`$2$`],
    why: [
      String.raw`From the left the graph approaches $4$, and from the right it approaches $0$. The one-sided limits differ, so the two-sided limit does not exist.`,
      String.raw`$0$ is $f(1)$, the filled point, and also the right-hand limit. From the left the graph approaches $4$.`,
      String.raw`$4$ is only the left-hand limit. From the right the graph approaches $0$.`,
      String.raw`This averages the one-sided limits. When they differ, the limit does not exist.`,
    ], answer: 0 },
  { id: "bq103-006", type: "mcq", skill: "u1", topic: "1.3", calc: false, difficulty: "difficult", set: "bq103-g3",
    question: String.raw`Based on the graph, which of the following statements are true?

I. $\displaystyle \lim_{x \to -1} f(x) = 2$
II. $\displaystyle \lim_{x \to 1} f(x) = 0$
III. $\displaystyle \lim_{x \to 1^+} f(x) = 4$`,
    choices: [String.raw`I only`, String.raw`I and III only`, String.raw`I and II only`, String.raw`I, II, and III`],
    why: [
      String.raw`I is true: the line approaches the open circle at height $2$ from both sides. II is false: the one-sided limits at $1$ are $4$ and $0$, so the limit does not exist, even though $f(1) = 0$. III is false: $4$ is the left-hand limit. From the right the graph approaches $0$.`,
      String.raw`III is false: $4$ is the left-hand limit. From the right the graph approaches $0$.`,
      String.raw`II is false: the one-sided limits at $1$ are $4$ and $0$, so the limit does not exist, even though $f(1) = 0$.`,
      String.raw`II is false: the one-sided limits at $1$ are $4$ and $0$, so the limit does not exist, even though $f(1) = 0$. III is false: $4$ is the left-hand limit. From the right the graph approaches $0$.`,
    ], answer: 0 },
  { id: "bq103-f1a", type: "frq", skill: "u1", topic: "1.3", calc: false, set: "bq103-s1", part: "(a)", prompt: String.raw`Find $\displaystyle \lim_{x \to -2} h(x)$.`,
    rows: [{ name: "Answer", earns: String.raw`$2$` }],
    solution: String.raw`From both sides the graph approaches the height $2$ at $x = -2$, so $\displaystyle \lim_{x \to -2} h(x) = 2$. The filled point $h(-2) = -1$ does not change the limit.` },
  { id: "bq103-f1b", type: "frq", skill: "u1", topic: "1.3", calc: false, set: "bq103-s1", part: "(b)", prompt: String.raw`Find $\displaystyle \lim_{x \to 1^-} h(x)$ and $\displaystyle \lim_{x \to 1^+} h(x)$. Does $\displaystyle \lim_{x \to 1} h(x)$ exist? Give a reason for your answer.`,
    rows: [{ name: "Both one-sided limits", earns: String.raw`$\displaystyle \lim_{x \to 1^-} h(x) = -1$ and $\displaystyle \lim_{x \to 1^+} h(x) = 3$` }, { name: "Conclusion with reason", earns: String.raw`The limit does not exist because the one-sided limits are not equal` }],
    solution: String.raw`From the left the graph approaches $-1$, so $\displaystyle \lim_{x \to 1^-} h(x) = -1$. From the right the graph approaches $3$, so $\displaystyle \lim_{x \to 1^+} h(x) = 3$. Because $-1 \ne 3$, $\displaystyle \lim_{x \to 1} h(x)$ does not exist.` },
  { id: "bq103-f1c", type: "frq", skill: "u1", topic: "1.3", calc: false, set: "bq103-s1", part: "(c)", prompt: String.raw`Find $\displaystyle \lim_{x \to -2} h\bigl(h(x)\bigr)$.`,
    rows: [{ name: "Answer", earns: String.raw`$2$` }],
    solution: String.raw`As $x \to -2$, $h(x) \to 2$ through values less than $2$. Near $u = 2$ the graph of $h$ is the third segment, which passes through $(2, 2)$, so $\displaystyle \lim_{u \to 2} h(u) = 2$. Therefore $\displaystyle \lim_{x \to -2} h\bigl(h(x)\bigr) = 2$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq103", name: "Topic 1.3 Quiz: Limits from Graphs", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
