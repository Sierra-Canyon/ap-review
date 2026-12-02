// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq703-g1": { name: "A slope field", label: "Graph", intro: String.raw`The slope field for a certain differential equation is shown below.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-2.5, 2.5], y: [-3.5, 3.5], width: 300, height: 396, labelEvery: 1000,
      labels: [[-2.1667, -3.8542, "−2"], [-1.1667, -3.8542, "−1"], [-0.0833, -3.8542, "0"], [0.9167, -3.8542, "1"], [1.9167, -3.8542, "2"], [-2.9583, -3.0833, "−3"], [-2.9583, -2.0833, "−2"], [-2.9583, -1.0833, "−1"], [-2.7917, -0.0833, "0"], [-2.7917, 0.9167, "1"], [-2.7917, 1.9167, "2"], [-2.7917, 2.9167, "3"]],
      xname: "x", yname: "y", field: { f: (x, y) => -3 * x + y, step: 1 },
      alt: "Slope field on the grid from x = -2 to 2 and y = -3 to 3. The segments are horizontal at the points (-1, -3), (0, 0), (1, 3), which lie on one line through the origin. The segment at (1, 0) has slope -3 and the segment at (0, 1) has slope 1. Along any line parallel to the horizontal segments' line, all segments have the same slope." }) }] }] },
  "bq703-g2": { name: "A slope field", label: "Graph", intro: String.raw`The slope field for a certain differential equation is shown below.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-2.5, 2.5], y: [-3.5, 3.5], width: 300, height: 396, labelEvery: 1000,
      labels: [[-2.1667, -3.8542, "−2"], [-1.1667, -3.8542, "−1"], [-0.0833, -3.8542, "0"], [0.9167, -3.8542, "1"], [1.9167, -3.8542, "2"], [-2.9583, -3.0833, "−3"], [-2.9583, -2.0833, "−2"], [-2.9583, -1.0833, "−1"], [-2.7917, -0.0833, "0"], [-2.7917, 0.9167, "1"], [-2.7917, 1.9167, "2"], [-2.7917, 2.9167, "3"]],
      xname: "x", yname: "y", field: { f: (x, y) => 3 * x + y, step: 1 },
      alt: "Slope field on the grid from x = -2 to 2 and y = -3 to 3. The segments are horizontal at the points (-1, 3), (0, 0), (1, -3), which lie on one line through the origin. The segment at (1, 0) has slope 3 and the segment at (0, 1) has slope 1. Along any line parallel to the horizontal segments' line, all segments have the same slope." }) }] }] },
  "bq703-g3": { name: "A slope field", label: "Graph", intro: String.raw`The slope field for a certain differential equation is shown below.`,
    sources: [{ title: "", blocks: [{ svg: graph({ x: [-2.5, 2.5], y: [-2.5, 2.5], width: 360, height: 360, labelEvery: 1000,
      labels: [[-2.1333, -2.7833, "−2"], [-1.1333, -2.7833, "−1"], [-0.0667, -2.7833, "0"], [0.9333, -2.7833, "1"], [1.9333, -2.7833, "2"], [-2.8667, -2.0667, "−2"], [-2.8667, -1.0667, "−1"], [-2.7333, -0.0667, "0"], [-2.7333, 0.9333, "1"], [-2.7333, 1.9333, "2"]],
      xname: "x", yname: "y", field: { f: (x, y) => x - 2 * y, step: 1 },
      alt: "Slope field on the grid from x = -2 to 2 and y = -2 to 2. The segments are horizontal at the points (-2, -1), (0, 0), (2, 1), which lie on one line through the origin. The segment at (1, 0) has slope 1 and the segment at (0, 1) has slope -2. Along any line parallel to the horizontal segments' line, all segments have the same slope." }) }] }] },
  "bq703-s1": { name: "Slopes from a differential equation", label: "Free response", intro: String.raw`A slope field is to be drawn for the differential equation $\dfrac{dy}{dx} = (2 - x)(y + 1)$.`, sources: [{ title: "", blocks: [{ p: String.raw`The lines $x = 2$ and $y = -1$ divide the $xy$-plane into four regions.` }] }] },
};

const items = [
  { id: "bq703-001", type: "mcq", skill: "u7", topic: "7.3", calc: false, difficulty: "moderate", set: "bq703-g1",
    question: String.raw`The slope field shown is for which of the following differential equations?`,
    choices: [String.raw`$\frac{dy}{dx} = - 3 x + y$`, String.raw`$\frac{dy}{dx} = x - 3 y$`, String.raw`$\frac{dy}{dx} = 3 x - y$`, String.raw`$\frac{dy}{dx} = - 3 x - y$`],
    why: [
      String.raw`The horizontal segments lie on the line $y = 3 x$, where $- 3 x + y = 0$. The segment at $(1, 0)$ has slope $-3$ and the segment at $(0, 1)$ has slope $1$, which are the values of $- 3 x + y$.`,
      String.raw`The coefficients of $x$ and $y$ are swapped. At $(1, 0)$ this equation gives slope $1$, but the segment drawn there has slope $-3$.`,
      String.raw`This has the same horizontal segments on $y = 3 x$, but every other slope has the opposite sign. At $(1, 0)$ this equation gives slope $3$, but the segment drawn there has slope $-3$.`,
      String.raw`The sign of the $y$ term is reversed. At $(0, 1)$ this equation gives slope $-1$, but the segment drawn there has slope $1$.`,
    ], answer: 0 },
  { id: "bq703-002", type: "mcq", skill: "u7", topic: "7.3", calc: false, difficulty: "easy", set: "bq703-g1",
    question: String.raw`In the slope field shown, the segments are horizontal at every point of which line?`,
    choices: [String.raw`The line $y = 3 x$`, String.raw`The line $y = - 3 x$`, String.raw`The line $y = \frac{x}{3}$`, String.raw`The line $y = - \frac{x}{3}$`],
    why: [
      String.raw`The horizontal segments are at $(-1, -3)$, $(0, 0)$, $(1, 3)$. These points lie on $y = 3 x$.`,
      String.raw`The horizontal segments pass through $(0, 0)$ and $(1, 3)$, so their line has slope $3$. This line has slope $-3$, the opposite sign.`,
      String.raw`The horizontal segments pass through $(0, 0)$ and $(1, 3)$, so their line has slope $3$. This line has slope $\frac{1}{3}$, the reciprocal: the rise and the run are swapped.`,
      String.raw`The horizontal segments pass through $(0, 0)$ and $(1, 3)$, so their line has slope $3$. This line has slope $- \frac{1}{3}$, the negative reciprocal, so it is perpendicular to the right line.`,
    ], answer: 0 },
  { id: "bq703-003", type: "mcq", skill: "u7", topic: "7.3", calc: false, difficulty: "moderate", set: "bq703-g2",
    question: String.raw`The slope field shown is for which of the following differential equations?`,
    choices: [String.raw`$\frac{dy}{dx} = 3 x + y$`, String.raw`$\frac{dy}{dx} = x + 3 y$`, String.raw`$\frac{dy}{dx} = - 3 x - y$`, String.raw`$\frac{dy}{dx} = 3 x - y$`],
    why: [
      String.raw`The horizontal segments lie on the line $y = - 3 x$, where $3 x + y = 0$. The segment at $(1, 0)$ has slope $3$ and the segment at $(0, 1)$ has slope $1$, which are the values of $3 x + y$.`,
      String.raw`The coefficients of $x$ and $y$ are swapped. At $(1, 0)$ this equation gives slope $1$, but the segment drawn there has slope $3$.`,
      String.raw`This has the same horizontal segments on $y = - 3 x$, but every other slope has the opposite sign. At $(1, 0)$ this equation gives slope $-3$, but the segment drawn there has slope $3$.`,
      String.raw`The sign of the $y$ term is reversed. At $(0, 1)$ this equation gives slope $-1$, but the segment drawn there has slope $1$.`,
    ], answer: 0 },
  { id: "bq703-004", type: "mcq", skill: "u7", topic: "7.3", calc: false, difficulty: "easy", set: "bq703-g2",
    question: String.raw`In the slope field shown, the segments are horizontal at every point of which line?`,
    choices: [String.raw`The line $y = - 3 x$`, String.raw`The line $y = 3 x$`, String.raw`The line $y = - \frac{x}{3}$`, String.raw`The line $y = \frac{x}{3}$`],
    why: [
      String.raw`The horizontal segments are at $(-1, 3)$, $(0, 0)$, $(1, -3)$. These points lie on $y = - 3 x$.`,
      String.raw`The horizontal segments pass through $(0, 0)$ and $(1, -3)$, so their line has slope $-3$. This line has slope $3$, the opposite sign.`,
      String.raw`The horizontal segments pass through $(0, 0)$ and $(1, -3)$, so their line has slope $-3$. This line has slope $- \frac{1}{3}$, the reciprocal: the rise and the run are swapped.`,
      String.raw`The horizontal segments pass through $(0, 0)$ and $(1, -3)$, so their line has slope $-3$. This line has slope $\frac{1}{3}$, the negative reciprocal, so it is perpendicular to the right line.`,
    ], answer: 0 },
  { id: "bq703-005", type: "mcq", skill: "u7", topic: "7.3", calc: false, difficulty: "moderate", set: "bq703-g3",
    question: String.raw`The slope field shown is for which of the following differential equations?`,
    choices: [String.raw`$\frac{dy}{dx} = x - 2 y$`, String.raw`$\frac{dy}{dx} = - 2 x + y$`, String.raw`$\frac{dy}{dx} = - x + 2 y$`, String.raw`$\frac{dy}{dx} = x + 2 y$`],
    why: [
      String.raw`The horizontal segments lie on the line $y = \frac{x}{2}$, where $x - 2 y = 0$. The segment at $(1, 0)$ has slope $1$ and the segment at $(0, 1)$ has slope $-2$, which are the values of $x - 2 y$.`,
      String.raw`The coefficients of $x$ and $y$ are swapped. At $(1, 0)$ this equation gives slope $-2$, but the segment drawn there has slope $1$.`,
      String.raw`This has the same horizontal segments on $y = \frac{x}{2}$, but every other slope has the opposite sign. At $(1, 0)$ this equation gives slope $-1$, but the segment drawn there has slope $1$.`,
      String.raw`The sign of the $y$ term is reversed. At $(0, 1)$ this equation gives slope $2$, but the segment drawn there has slope $-2$.`,
    ], answer: 0 },
  { id: "bq703-006", type: "mcq", skill: "u7", topic: "7.3", calc: false, difficulty: "easy", set: "bq703-g3",
    question: String.raw`In the slope field shown, the segments are horizontal at every point of which line?`,
    choices: [String.raw`The line $y = \frac{x}{2}$`, String.raw`The line $y = - \frac{x}{2}$`, String.raw`The line $y = 2 x$`, String.raw`The line $y = - 2 x$`],
    why: [
      String.raw`The horizontal segments are at $(-2, -1)$, $(0, 0)$, $(2, 1)$. These points lie on $y = \frac{x}{2}$.`,
      String.raw`The horizontal segments pass through $(0, 0)$ and $(2, 1)$, so their line has slope $\frac{1}{2}$. This line has slope $- \frac{1}{2}$, the opposite sign.`,
      String.raw`The horizontal segments pass through $(0, 0)$ and $(2, 1)$, so their line has slope $\frac{1}{2}$. This line has slope $2$, the reciprocal: the rise and the run are swapped.`,
      String.raw`The horizontal segments pass through $(0, 0)$ and $(2, 1)$, so their line has slope $\frac{1}{2}$. This line has slope $-2$, the negative reciprocal, so it is perpendicular to the right line.`,
    ], answer: 0 },
  { id: "bq703-f1a", type: "frq", skill: "u7", topic: "7.3", calc: false, set: "bq703-s1", part: "(a)", prompt: String.raw`Find the slope of the segment of the slope field at each of the points $(0, 0)$, $(2, 1)$, $(3, -1)$, and $(1, -2)$.`,
    rows: [{ name: "Four slopes", earns: String.raw`$2$ at $(0, 0)$, $0$ at $(2, 1)$, $0$ at $(3, -1)$, and $-1$ at $(1, -2)$` }],
    solution: String.raw`Substitute each point into $\dfrac{dy}{dx} = (2 - x)(y + 1)$. At $(0, 0)$: $(2)(1) = 2$. At $(2, 1)$: $(0)(2) = 0$. At $(3, -1)$: $(-1)(0) = 0$. At $(1, -2)$: $(1)(-1) = -1$.` },
  { id: "bq703-f1b", type: "frq", skill: "u7", topic: "7.3", calc: false, set: "bq703-s1", part: "(b)", prompt: String.raw`Describe all points at which the segments of the slope field are horizontal.`,
    rows: [{ name: "Horizontal segments", earns: String.raw`All points on the line $x = 2$ and all points on the line $y = -1$` }],
    solution: String.raw`A segment is horizontal where $\dfrac{dy}{dx} = (2 - x)(y + 1) = 0$. This happens when $x = 2$ or $y = -1$, so at every point of the line $x = 2$ and every point of the line $y = -1$.` },
  { id: "bq703-f1c", type: "frq", skill: "u7", topic: "7.3", calc: false, set: "bq703-s1", part: "(c)", prompt: String.raw`For each of the four regions, state whether the segments of the slope field have positive slope or negative slope.`,
    rows: [{ name: "Signs in all four regions", earns: String.raw`Positive for $x < 2$ and $y > -1$; negative for $x > 2$ and $y > -1$; negative for $x < 2$ and $y < -1$; positive for $x > 2$ and $y < -1$` }],
    solution: String.raw`The sign of $(2 - x)(y + 1)$ is the product of the signs of $2 - x$ and $y + 1$. For $x < 2$ and $y > -1$, both factors are positive, so the slope is positive. For $x > 2$ and $y > -1$, $2 - x < 0$ and $y + 1 > 0$, so the slope is negative. For $x < 2$ and $y < -1$, $2 - x > 0$ and $y + 1 < 0$, so the slope is negative. For $x > 2$ and $y < -1$, both factors are negative, so the slope is positive.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq703", name: "Topic 7.3 Quiz: Sketching Slope Fields", group: "Unit 7: Differential Equations", items: items.sort((a, b) => rank(a) - rank(b)) }] };
