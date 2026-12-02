// AP Calculus BC. The first multiple choice comes from tools/gen-calc (bc_pool.py, bc_build.py); the free response and the
// rest are written for this course. Nothing here appears in the review bank, another quiz or test, or the AB course.
import { graph } from "../../plot.js";

export const sets = {
  "bq708-s1": { name: "Radioactive decay", label: "Free response", intro: String.raw`A sample of a radioactive isotope decays at a rate proportional to its mass. The mass $M(t)$, in grams, of the sample $t$ days after the start of an experiment satisfies $\dfrac{dM}{dt} = -kM$ for a positive constant $k$. At the start, $M(0) = 80$, and after $6$ days, $M(6) = 50$.`, sources: [{ title: "", blocks: [{ p: String.raw`Use the unrounded value of $k$ in all later calculations.` }] }] },
};

const items = [
  { id: "bq708-001", type: "mcq", skill: "u7", topic: "7.8", calc: false, difficulty: "easy",
    question: String.raw`A population grows at a rate proportional to its size. It starts at $500$ and doubles every $3$ years. What is the population after $9$ years?`,
    choices: [String.raw`$4000$`, String.raw`$3000$`, String.raw`$2000$`, String.raw`$8000$`],
    why: [
      String.raw`In $9$ years there are $3$ doubling periods, so the population is $500\cdot 2^{3} = 4000$.`,
      String.raw`This multiplies by $2 \cdot 3 = 6$. Three doublings multiply by $2^{3} = 8$.`,
      String.raw`This adds $500$ in each period, a linear model. Growth proportional to size doubles the whole population each period.`,
      String.raw`This counts four doubling periods. In $9$ years there are three.`,
    ], answer: 0 },
  { id: "bq708-002", type: "mcq", skill: "u7", topic: "7.8", calc: false, difficulty: "easy",
    question: String.raw`A population grows at a rate proportional to its size. It starts at $200$ and doubles every $4$ years. What is the population after $12$ years?`,
    choices: [String.raw`$1600$`, String.raw`$1200$`, String.raw`$800$`, String.raw`$3200$`],
    why: [
      String.raw`In $12$ years there are $3$ doubling periods, so the population is $200\cdot 2^{3} = 1600$.`,
      String.raw`This multiplies by $2 \cdot 3 = 6$. Three doublings multiply by $2^{3} = 8$.`,
      String.raw`This adds $200$ in each period, a linear model. Growth proportional to size doubles the whole population each period.`,
      String.raw`This counts four doubling periods. In $12$ years there are three.`,
    ], answer: 0 },
  { id: "bq708-003", type: "mcq", skill: "u7", topic: "7.8", calc: false, difficulty: "easy",
    question: String.raw`A population grows at a rate proportional to its size. It starts at $200$ and doubles every $3$ years. What is the population after $9$ years?`,
    choices: [String.raw`$1600$`, String.raw`$1200$`, String.raw`$800$`, String.raw`$3200$`],
    why: [
      String.raw`In $9$ years there are $3$ doubling periods, so the population is $200\cdot 2^{3} = 1600$.`,
      String.raw`This multiplies by $2 \cdot 3 = 6$. Three doublings multiply by $2^{3} = 8$.`,
      String.raw`This adds $200$ in each period, a linear model. Growth proportional to size doubles the whole population each period.`,
      String.raw`This counts four doubling periods. In $9$ years there are three.`,
    ], answer: 0 },
  { id: "bq708-004", type: "mcq", skill: "u7", topic: "7.8", calc: false, difficulty: "easy",
    question: String.raw`A population grows at a rate proportional to its size. It starts at $100$ and doubles every $4$ years. What is the population after $12$ years?`,
    choices: [String.raw`$800$`, String.raw`$600$`, String.raw`$400$`, String.raw`$1600$`],
    why: [
      String.raw`In $12$ years there are $3$ doubling periods, so the population is $100\cdot 2^{3} = 800$.`,
      String.raw`This multiplies by $2 \cdot 3 = 6$. Three doublings multiply by $2^{3} = 8$.`,
      String.raw`This adds $100$ in each period, a linear model. Growth proportional to size doubles the whole population each period.`,
      String.raw`This counts four doubling periods. In $12$ years there are three.`,
    ], answer: 0 },
  { id: "bq708-m1", type: "mcq", skill: "u7", topic: "7.8", calc: false, difficulty: "moderate", question: String.raw`A quantity $y$ satisfies $\dfrac{dy}{dt} = ky$ with $y(0) = 6$ and $y(2) = 24$. What is $y(5)$?`,
    choices: [String.raw`$192$`, String.raw`$96$`, String.raw`$60$`, String.raw`$51$`],
    why: [String.raw`$y = 6e^{kt}$ and $e^{2k} = 4$, so $e^{k} = 2$. Then $y(5) = 6\cdot 2^5 = 192$.`, String.raw`This is $y(4) = 6\cdot 2^4$. It uses $4$ as the exponent instead of $5$.`, String.raw`This scales $y(2) = 24$ by $\dfrac{5}{2}$, treating the quantity as proportional to time.`, String.raw`This treats the growth as linear with slope $9$, giving $6 + 5(9)$.`], answer: 0 },
  { id: "bq708-m2", type: "mcq", skill: "u7", topic: "7.8", calc: false, difficulty: "moderate", question: String.raw`The mass $m$ of a sample, in milligrams, satisfies $\dfrac{dm}{dt} = -km$, where $t$ is measured in years. The half-life of the sample is $10$ years, and $m(0) = 80$. After how many years is the mass $5$ milligrams?`,
    choices: [String.raw`$40$`, String.raw`$30$`, String.raw`$20$`, String.raw`$160$`],
    why: [String.raw`The mass halves every $10$ years: $80 \to 40 \to 20 \to 10 \to 5$. That is $4$ half-lives, or $40$ years.`, String.raw`After $30$ years the mass is $10$ milligrams, three half-lives, not $5$.`, String.raw`After $20$ years the mass is $20$ milligrams, two half-lives.`, String.raw`This multiplies $10$ by the ratio $\dfrac{80}{5} = 16$. The mass halves each period, so the count of half-lives is $4$, not $16$.`], answer: 0 },
  { id: "bq708-f1a", type: "frq", skill: "u7", topic: "7.8", calc: true, set: "bq708-s1", part: "(a)", prompt: String.raw`Find $M(t)$. Give the value of $k$ to three decimal places.`,
    rows: [{ name: "Exponential form", earns: String.raw`$M(t) = 80e^{-kt}$` }, { name: "Value of k", earns: String.raw`$50 = 80e^{-6k}$, so $k = \dfrac{1}{6}\ln\dfrac{80}{50} = 0.078$` }],
    solution: String.raw`Solutions of $\dfrac{dM}{dt} = -kM$ have the form $M(t) = M(0)e^{-kt} = 80e^{-kt}$. From $M(6) = 50$, $50 = 80e^{-6k}$, so $e^{-6k} = \dfrac{5}{8}$ and $k = \dfrac{1}{6}\ln\dfrac{8}{5} = 0.078$. Thus $M(t) = 80e^{-kt}$ with $k = 0.078$.` },
  { id: "bq708-f1b", type: "frq", skill: "u7", topic: "7.8", calc: true, set: "bq708-s1", part: "(b)", prompt: String.raw`At what rate is the mass changing at $t = 6$? Indicate units of measure.`,
    rows: [{ name: "Rate with units", earns: String.raw`$M'(6) = -k\cdot 50 = -3.917$ grams per day` }],
    solution: String.raw`$\dfrac{dM}{dt} = -kM$, so at $t = 6$, $\dfrac{dM}{dt} = -k(50) = -3.917$ grams per day. The mass is decreasing at $3.917$ grams per day.` },
  { id: "bq708-f1c", type: "frq", skill: "u7", topic: "7.8", calc: true, set: "bq708-s1", part: "(c)", prompt: String.raw`At what time $t$ is the mass of the sample $10$ grams?`,
    rows: [{ name: "Time", earns: String.raw`$80e^{-kt} = 10$ and $t = 26.546$ days` }],
    solution: String.raw`Set $80e^{-kt} = 10$. Then $e^{-kt} = \dfrac{1}{8}$, so $t = \dfrac{\ln 8}{k} = 26.546$ days.` },
];

const rank = (it) => (it.type === "frq" ? (it.calc ? 2 : 3) : it.calc ? 1 : 0);
export default { forms: [{ id: "bq708", name: "Topic 7.8 Quiz: Exponential Models", group: "Unit 7: Differential Equations", items: items.sort((a, b) => rank(a) - rank(b)) }] };
