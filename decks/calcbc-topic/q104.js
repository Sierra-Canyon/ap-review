// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq104-g1": { name: "Values of f near 0", label: "Table", intro: String.raw`The function $f$ is defined for $x \ne 0$. The table gives values of $f$, rounded to six decimal places.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$-0.1$", "$-0.01$", "$-0.001$", "$0.001$", "$0.01$", "$0.1$"], rows: [["$f(x)$", "$4.794255$", "$4.997917$", "$4.999979$", "$4.999979$", "$4.997917$", "$4.794255$"]] } }] }] },
  "bq104-g2": { name: "Values of h near 1", label: "Table", intro: String.raw`The table gives selected values of the function $h$, including its value at $x = 1$.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$0.9$", "$0.99$", "$0.999$", "$1$", "$1.001$", "$1.01$", "$1.1$"], rows: [["$h(x)$", "$4.8$", "$4.98$", "$4.998$", "$10$", "$1.003$", "$1.03$", "$1.3$"]] } }] }] },
  "bq104-g3": { name: "Values of g near 5", label: "Table", intro: String.raw`The function $g$ is not defined at $x = 5$. The table gives selected values of $g$.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$4.9$", "$4.99$", "$4.999$", "$5.001$", "$5.01$", "$5.1$"], rows: [["$g(x)$", "$-6$", "$-96$", "$-996$", "$1004$", "$104$", "$14$"]] } }] }] },
  "bq104-g4": { name: "Values of f near 0", label: "Table", intro: String.raw`The function $f$ is defined for $x \ne 0$. The table gives values of $f$, rounded to six decimal places.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$-0.1$", "$-0.01$", "$-0.001$", "$0.001$", "$0.01$", "$0.1$"], rows: [["$f(x)$", "$2.397128$", "$2.498958$", "$2.499990$", "$2.499990$", "$2.498958$", "$2.397128$"]] } }] }] },
  "bq104-g5": { name: "Values of h near 4", label: "Table", intro: String.raw`The table gives selected values of the function $h$, including its value at $x = 4$.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$3.9$", "$3.99$", "$3.999$", "$4$", "$4.001$", "$4.01$", "$4.1$"], rows: [["$h(x)$", "$-2.2$", "$-2.02$", "$-2.002$", "$10$", "$-0.997$", "$-0.97$", "$-0.7$"]] } }] }] },
  "bq104-g6": { name: "Values of g near 3", label: "Table", intro: String.raw`The function $g$ is not defined at $x = 3$. The table gives selected values of $g$.`,
    sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$2.9$", "$2.99$", "$2.999$", "$3.001$", "$3.01$", "$3.1$"], rows: [["$g(x)$", "$-9$", "$-99$", "$-999$", "$1001$", "$101$", "$11$"]] } }] }] },
  "bq104-s1": { name: "Tables of values near a point", label: "Free response", intro: String.raw`The functions $p$ and $q$ are defined for all $x$ except $x = 2$ and $x = 5$, respectively. The tables give selected values of $p$ and $q$.`,
    sources: [{ title: "Values of p", blocks: [{ table: { head: ["$x$", "$1.9$", "$1.99$", "$1.999$", "$2$", "$2.001$", "$2.01$", "$2.1$"], rows: [["$p(x)$", "$2.955202$", "$2.999550$", "$2.999996$", "undefined", "$2.999996$", "$2.999550$", "$2.955202$"]] } }] },
      { title: "Values of q", blocks: [{ table: { head: ["$x$", "$4.9$", "$4.99$", "$4.999$", "$5$", "$5.001$", "$5.01$", "$5.1$"], rows: [["$q(x)$", "$1.01$", "$1.0001$", "$1.000001$", "undefined", "$2.999999$", "$2.9999$", "$2.99$"]] } }] }] },
};

const items = [
  { id: "bq104-001", type: "mcq", skill: "u1", topic: "1.4", calc: false, difficulty: "easy", set: "bq104-g1",
    question: String.raw`Based on the table, which of the following is the best estimate of $\displaystyle \lim_{x \to 0} f(x)$?`,
    choices: [String.raw`$5$`, String.raw`$4.79$`, String.raw`$0$`, String.raw`The limit does not exist, because $f(0)$ is undefined.`],
    why: [
      String.raw`From both sides the values close in on $5$ as $x$ gets close to $0$: $4.999979$ and $4.999979$ at $x = \mp 0.001$.`,
      String.raw`$4.79$ is about $f(0.1)$, the value farthest from $0$ in the table. The values for $x$ closer to $0$ approach $5$.`,
      String.raw`$0$ is the input $x$ approaches, not the value the outputs approach.`,
      String.raw`A limit can exist where the function is undefined. The table shows the outputs approaching one number from both sides.`,
    ], answer: 0 },
  { id: "bq104-002", type: "mcq", skill: "u1", topic: "1.4", calc: false, difficulty: "moderate", set: "bq104-g2",
    question: String.raw`Based on the table, which of the following is the best estimate of $\displaystyle \lim_{x \to 1^-} h(x)$?`,
    choices: [String.raw`$5$`, String.raw`$1$`, String.raw`$10$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`As $x$ approaches $1$ from the left, the values of $h$ close in on $5$.`,
      String.raw`$1$ is what the values approach from the right.`,
      String.raw`$10$ is $h(1)$. A limit depends on the values of $h$ near $1$, not the value at $1$.`,
      String.raw`The two-sided limit does not exist, but each one-sided limit does.`,
    ], answer: 0 },
  { id: "bq104-003", type: "mcq", skill: "u1", topic: "1.4", calc: false, difficulty: "difficult", set: "bq104-g3",
    question: String.raw`Which of the following best describes $\displaystyle \lim_{x \to 5^-} g(x)$, based on the table?`,
    choices: [String.raw`$-\infty$`, String.raw`$-996$`, String.raw`$\infty$`, String.raw`$5$`],
    why: [
      String.raw`As $x \to 5^-$, the values $-6$, $-96$, $-996$ decrease without bound: each time $x$ moves $10$ times closer to $5$, the distance from $4$ grows about $10$ times.`,
      String.raw`$-996$ is the table entry closest to $x = 5$. The pattern shows the values do not level off, so no table entry is the limit.`,
      String.raw`That is the behavior from the right of $5$. From the left the values are negative.`,
      String.raw`$5$ is the input $x$ approaches, not a value of $g$.`,
    ], answer: 0 },
  { id: "bq104-004", type: "mcq", skill: "u1", topic: "1.4", calc: false, difficulty: "easy", set: "bq104-g4",
    question: String.raw`Based on the table, which of the following is the best estimate of $\displaystyle \lim_{x \to 0} f(x)$?`,
    choices: [String.raw`$2.5$`, String.raw`$2.40$`, String.raw`$0$`, String.raw`The limit does not exist, because $f(0)$ is undefined.`],
    why: [
      String.raw`From both sides the values close in on $2.5$ as $x$ gets close to $0$: $2.499990$ and $2.499990$ at $x = \mp 0.001$.`,
      String.raw`$2.40$ is about $f(0.1)$, the value farthest from $0$ in the table. The values for $x$ closer to $0$ approach $2.5$.`,
      String.raw`$0$ is the input $x$ approaches, not the value the outputs approach.`,
      String.raw`A limit can exist where the function is undefined. The table shows the outputs approaching one number from both sides.`,
    ], answer: 0 },
  { id: "bq104-005", type: "mcq", skill: "u1", topic: "1.4", calc: false, difficulty: "moderate", set: "bq104-g5",
    question: String.raw`Based on the table, which of the following is the best estimate of $\displaystyle \lim_{x \to 4^+} h(x)$?`,
    choices: [String.raw`$-1$`, String.raw`$-2$`, String.raw`$10$`, String.raw`The limit does not exist.`],
    why: [
      String.raw`As $x$ approaches $4$ from the right, the values of $h$ close in on $-1$.`,
      String.raw`$-2$ is what the values approach from the left.`,
      String.raw`$10$ is $h(4)$. A limit depends on the values of $h$ near $4$, not the value at $4$.`,
      String.raw`The two-sided limit does not exist, but each one-sided limit does.`,
    ], answer: 0 },
  { id: "bq104-006", type: "mcq", skill: "u1", topic: "1.4", calc: false, difficulty: "difficult", set: "bq104-g6",
    question: String.raw`Which of the following best describes $\displaystyle \lim_{x \to 3^+} g(x)$, based on the table?`,
    choices: [String.raw`$\infty$`, String.raw`$1001$`, String.raw`$-\infty$`, String.raw`$3$`],
    why: [
      String.raw`As $x \to 3^+$, the values $11$, $101$, $1001$ grow without bound: each time $x$ moves $10$ times closer to $3$, the distance from $1$ grows about $10$ times.`,
      String.raw`$1001$ is the table entry closest to $x = 3$. The pattern shows the values do not level off, so no table entry is the limit.`,
      String.raw`That is the behavior from the left of $3$. From the right the values are positive.`,
      String.raw`$3$ is the input $x$ approaches, not a value of $g$.`,
    ], answer: 0 },
  { id: "bq104-f1a", type: "frq", skill: "u1", topic: "1.4", calc: false, set: "bq104-s1", part: "(a)", prompt: String.raw`Based on the table, estimate $\displaystyle \lim_{x \to 2} p(x)$. Give a reason for your estimate.`,
    rows: [{ name: "Estimate with reason", earns: String.raw`$3$, because the values of $p(x)$ approach $3$ as $x$ approaches $2$ from both sides` }],
    solution: String.raw`As $x$ approaches $2$ from the left ($1.9$, $1.99$, $1.999$) and from the right ($2.1$, $2.01$, $2.001$), the values of $p(x)$ get closer to $3$. The estimate is $\displaystyle \lim_{x \to 2} p(x) \approx 3$.` },
  { id: "bq104-f1b", type: "frq", skill: "u1", topic: "1.4", calc: false, set: "bq104-s1", part: "(b)", prompt: String.raw`Based on the table, estimate $\displaystyle \lim_{x \to 5^-} q(x)$ and $\displaystyle \lim_{x \to 5^+} q(x)$. Does the table suggest that $\displaystyle \lim_{x \to 5} q(x)$ exists? Give a reason for your answer.`,
    rows: [{ name: "Both one-sided estimates", earns: String.raw`$\displaystyle \lim_{x \to 5^-} q(x) \approx 1$ and $\displaystyle \lim_{x \to 5^+} q(x) \approx 3$` }, { name: "Conclusion with reason", earns: String.raw`The limit does not appear to exist because the one-sided limits are not equal` }],
    solution: String.raw`As $x$ approaches $5$ from the left, $q(x)$ approaches $1$. As $x$ approaches $5$ from the right, $q(x)$ approaches $3$. Because the one-sided values differ, the table suggests that $\displaystyle \lim_{x \to 5} q(x)$ does not exist.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq104", name: "Topic 1.4 Quiz: Limits from Tables", group: "Unit 1: Limits and Continuity", items: items.sort((a, b) => rank(a) - rank(b)) }] };
