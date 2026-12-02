// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq508-s1": { name: "The graph of f'", label: "Free response", intro: String.raw`The function $f$ is twice differentiable for $0 \le x \le 6$. The graph of $f'$, the derivative of $f$, is shown below. The graph of $f'$ has a minimum at $x = 2$ and a maximum at $x = 4$, and it crosses the $x$-axis at $x = 1$, $x = 3$, and $x = 5$.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [0, 6], y: [-3, 3], step: 1, xname: "x", yname: "f'(x)", fns: [{ f: (x) => 2 * Math.cos((Math.PI * x) / 2), from: 0, to: 6 }],
      alt: "Graph of f prime on 0 to 6, a wave that starts at (0, 2), falls through the x-axis at x = 1 to a minimum of negative 2 at x = 2, rises through the x-axis at x = 3 to a maximum of 2 at x = 4, falls through the x-axis at x = 5, and ends at (6, negative 2)." }) }] },
      { title: "", blocks: [{ p: String.raw`Answer each part without a calculator. Show the work that leads to each answer.` }] }] },
};

const items = [
  { id: "bq508-001", type: "mcq", skill: "u5", topic: "5.8", calc: false, difficulty: "moderate",
    question: String.raw`On which of the following open intervals is $f$ increasing and the graph of $f$ concave down?`,
    choices: [String.raw`$(0, 1)$`, String.raw`$(-1, 0)$`, String.raw`$(-2, -1)$ and $(4, 5)$`, String.raw`$(1, 4)$ and $(5, 6)$`],
    why: [
      String.raw`$f$ is increasing where $f'(x) > 0$, on $(-1, 1)$. The graph of $f$ is concave down where $f'$ is decreasing, on $(0, 4)$ and $(5, 6)$. Both hold on $(0, 1)$.`,
      String.raw`On these intervals $f'(x) > 0$ and $f'$ is increasing, so $f$ is increasing and concave up.`,
      String.raw`On these intervals $f'(x) < 0$ and $f'$ is increasing, so $f$ is decreasing and concave up.`,
      String.raw`On these intervals $f'(x) < 0$ and $f'$ is decreasing, so $f$ is decreasing and concave down.`,
    ], answer: 0 },
  { id: "bq508-002", type: "mcq", skill: "u5", topic: "5.8", calc: false, difficulty: "difficult",
    question: String.raw`Which of the following statements must be true? I. $f$ has a relative maximum at $x = -1$. II. The graph of $f$ is concave up on $(-2, 0)$. III. $f(4) > f(1)$.`,
    choices: [String.raw`II only`, String.raw`I and II only`, String.raw`I, II, and III`, String.raw`II and III only`],
    why: [
      String.raw`I is false: $f'$ changes from negative to positive at $x = -1$, so that is a relative minimum. II is true: the graph of $f'$ rises on $(-2, 0)$, so $f''> 0$ there. III is false: $f' < 0$ on $(1, 4)$, so $f$ is decreasing there and $f(4) < f(1)$.`,
      String.raw`This judges statement I wrongly. I is false: $f'$ changes from negative to positive at $x = -1$, so that is a relative minimum. II is true: the graph of $f'$ rises on $(-2, 0)$, so $f''> 0$ there. III is false: $f' < 0$ on $(1, 4)$, so $f$ is decreasing there and $f(4) < f(1)$.`,
      String.raw`This judges statement I and statement III wrongly. I is false: $f'$ changes from negative to positive at $x = -1$, so that is a relative minimum. II is true: the graph of $f'$ rises on $(-2, 0)$, so $f''> 0$ there. III is false: $f' < 0$ on $(1, 4)$, so $f$ is decreasing there and $f(4) < f(1)$.`,
      String.raw`This judges statement III wrongly. I is false: $f'$ changes from negative to positive at $x = -1$, so that is a relative minimum. II is true: the graph of $f'$ rises on $(-2, 0)$, so $f''> 0$ there. III is false: $f' < 0$ on $(1, 4)$, so $f$ is decreasing there and $f(4) < f(1)$.`,
    ], answer: 0 },
  { id: "bq508-003", type: "mcq", skill: "u5", topic: "5.8", calc: false, difficulty: "difficult",
    question: String.raw`At which values of $x$ in the open interval $(-2, 6)$ does $f'$ have a relative minimum?`,
    choices: [String.raw`$x = 5$ only`, String.raw`$x = 1$ only`, String.raw`$x = 3$ only`, String.raw`$x = 1$ and $x = 5$`],
    why: [
      String.raw`$f''$ is the derivative of $f'$. So $f'$ has a relative minimum where $f''$ changes from negative to positive: at $x = 5$.`,
      String.raw`Here $f''$ changes from positive to negative, so $f'$ has a relative maximum.`,
      String.raw`These are where $f''$ itself has a relative minimum. This reads the graph of $f''$ as if it were the graph of $f'$.`,
      String.raw`These are all the zeros of $f''$. An extremum of $f'$ needs $f''$ to change sign, and the type depends on the direction of the change.`,
    ], answer: 0 },
  { id: "bq508-004", type: "mcq", skill: "u5", topic: "5.8", calc: false, difficulty: "difficult",
    question: String.raw`Which of the following statements must be true? I. $f$ has a relative maximum at $x = 4$. II. The graph of $f$ is concave up on $(3, 4)$. III. $f(5) > f(1)$.`,
    choices: [String.raw`II only`, String.raw`I and II only`, String.raw`I, II, and III`, String.raw`II and III only`],
    why: [
      String.raw`I is false: $f'(4) = 0$, but $f'$ does not change sign there, so there is no extremum. II is true: the graph of $f'$ rises on $(3, 4)$, so $f''> 0$ there. III is false: $f' < 0$ on $(1, 5)$, so $f$ is decreasing there and $f(5) < f(1)$.`,
      String.raw`This judges statement I wrongly. I is false: $f'(4) = 0$, but $f'$ does not change sign there, so there is no extremum. II is true: the graph of $f'$ rises on $(3, 4)$, so $f''> 0$ there. III is false: $f' < 0$ on $(1, 5)$, so $f$ is decreasing there and $f(5) < f(1)$.`,
      String.raw`This judges statement I and statement III wrongly. I is false: $f'(4) = 0$, but $f'$ does not change sign there, so there is no extremum. II is true: the graph of $f'$ rises on $(3, 4)$, so $f''> 0$ there. III is false: $f' < 0$ on $(1, 5)$, so $f$ is decreasing there and $f(5) < f(1)$.`,
      String.raw`This judges statement III wrongly. I is false: $f'(4) = 0$, but $f'$ does not change sign there, so there is no extremum. II is true: the graph of $f'$ rises on $(3, 4)$, so $f''> 0$ there. III is false: $f' < 0$ on $(1, 5)$, so $f$ is decreasing there and $f(5) < f(1)$.`,
    ], answer: 0 },
  { id: "bq508-005", type: "mcq", skill: "u5", topic: "5.8", calc: false, difficulty: "difficult",
    question: String.raw`How many points of inflection does the graph of $f$ have on the open interval $(-1, 5)$?`,
    choices: [String.raw`$3$`, String.raw`$1$`, String.raw`$4$`, String.raw`$0$`],
    why: [
      String.raw`The graph of $f$ has a point of inflection where $f'$ changes from increasing to decreasing or from decreasing to increasing. The graph of $f'$ changes direction at $x = 1$, $x = 2$, and $x = 4$, so there are $3$.`,
      String.raw`This counts the zeros of $f'$, where $f$ has horizontal tangent lines. Those are not points of inflection.`,
      String.raw`This counts every corner of the graph of $f'$. At $x = 3$ the graph of $f'$ bends but keeps rising, so $f$ does not change concavity there.`,
      String.raw`This counts where $f'$ changes sign, the relative extrema of $f$, not the points of inflection.`,
    ], answer: 0 },
  { id: "bq508-006", type: "mcq", skill: "u5", topic: "5.8", calc: false, difficulty: "difficult",
    question: String.raw`Which of the following statements must be true? I. $f$ has a relative maximum at $x = 0$. II. The graph of $f$ is concave up on $(-1, 1)$. III. $f(2) > f(0)$.`,
    choices: [String.raw`I only`, String.raw`I, II, and III`, String.raw`I and II only`, String.raw`I and III only`],
    why: [
      String.raw`I is true: $f'$ changes from positive to negative at $x = 0$. II is false: the graph of $f'$ falls on $(-1, 1)$, so $f$ is concave down there. III is false: $f' < 0$ on $(0, 2)$, so $f$ is decreasing there and $f(2) < f(0)$.`,
      String.raw`This judges statement II and statement III wrongly. I is true: $f'$ changes from positive to negative at $x = 0$. II is false: the graph of $f'$ falls on $(-1, 1)$, so $f$ is concave down there. III is false: $f' < 0$ on $(0, 2)$, so $f$ is decreasing there and $f(2) < f(0)$.`,
      String.raw`This judges statement II wrongly. I is true: $f'$ changes from positive to negative at $x = 0$. II is false: the graph of $f'$ falls on $(-1, 1)$, so $f$ is concave down there. III is false: $f' < 0$ on $(0, 2)$, so $f$ is decreasing there and $f(2) < f(0)$.`,
      String.raw`This judges statement III wrongly. I is true: $f'$ changes from positive to negative at $x = 0$. II is false: the graph of $f'$ falls on $(-1, 1)$, so $f$ is concave down there. III is false: $f' < 0$ on $(0, 2)$, so $f$ is decreasing there and $f(2) < f(0)$.`,
    ], answer: 0 },
  { id: "bq508-f1a", type: "frq", skill: "u5", topic: "5.8", calc: false, set: "bq508-s1", part: "(a)",
    prompt: String.raw`On what open intervals is $f$ increasing and the graph of $f$ concave down? Give a reason for your answer.`,
    rows: [{ name: "Intervals", earns: String.raw`$(0, 1)$ and $(4, 5)$.` }, { name: "Reason", earns: String.raw`$f$ is increasing where $f'(x) > 0$, and its graph is concave down where $f'$ is decreasing. Both conditions hold on $(0, 1)$ and on $(4, 5)$.` }],
    solution: String.raw`$f$ is increasing where $f'(x) > 0$, which is on $(0, 1)$ and $(3, 5)$. The graph of $f$ is concave down where $f'$ is decreasing, which is on $(0, 2)$ and $(4, 6)$. Both conditions hold on $(0, 1)$ and $(4, 5)$.` },
  { id: "bq508-f1b", type: "frq", skill: "u5", topic: "5.8", calc: false, set: "bq508-s1", part: "(b)",
    prompt: String.raw`Find the $x$-coordinates of all points of inflection of the graph of $f$ on the open interval $(0, 6)$. Give a reason for your answer.`,
    rows: [{ name: "Answer with reason", earns: String.raw`$x = 2$ and $x = 4$, because $f'$ changes from decreasing to increasing at $x = 2$ and from increasing to decreasing at $x = 4$, so $f''$ changes sign at both.` }],
    solution: String.raw`The graph of $f$ has a point of inflection where $f''$ changes sign, which is where $f'$ changes between increasing and decreasing. The graph of $f'$ has a minimum at $x = 2$ and a maximum at $x = 4$, so $f'$ changes from decreasing to increasing at $x = 2$ and from increasing to decreasing at $x = 4$. The points of inflection are at $x = 2$ and $x = 4$.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq508", name: "Topic 5.8 Quiz: Graphs of Functions and Derivatives", group: "Unit 5: Analytical Applications of Differentiation", items: items.sort((a, b) => rank(a) - rank(b)) }] };
