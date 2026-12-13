// AP Calculus BC review, Unit 10: free response (and multiple choice the generator does not cover), written for this course.
import { graph } from "../../plot.js";
export const sets = {
  "bc10r-s1": { name: "A power series", label: "Free response", intro: String.raw`Let $f$ be the function given by the power series below. The series converges for $-1 \le x \le 3$ and diverges for all other values of $x$ ($f$ is defined only where the series converges).`, sources: [{ title: "", blocks: [{ p: String.raw`$$f(x) = \sum_{n=1}^{\infty} \dfrac{(x-1)^{n}}{n^{2}\,2^{n}}$$` }] }] },
  "bc10r-s2": { name: "A Taylor polynomial and its error", label: "Free response", intro: String.raw`A function $f$ has derivatives of all orders. The values $f(2) = 4$, $f'(2) = 3$, $f''(2) = -2$, and $f'''(2) = 6$ are known. Also, $\left|f^{(4)}(x)\right| \le 10$ for all $x$ in the interval $[2, 2.4]$. Let $P_3$ be the Taylor polynomial of degree $3$ for $f$ about $x = 2$.`, sources: [{ title: "", blocks: [] }] },
  "bc10r-s3": { name: "Testing series for convergence", label: "Free response", intro: String.raw`Consider the series $\displaystyle\sum_{n=2}^{\infty} \dfrac{1}{n\ln n}$ and $\displaystyle\sum_{n=2}^{\infty} \dfrac{(-1)^{n}}{n\ln n}$.`, sources: [{ title: "", blocks: [] }] },
  "bc10r-as1": { name: "Values of f and its derivatives", label: "Table", intro: String.raw`The function $f$ has derivatives of all orders. The table gives selected values of $f$ and its first two derivatives.`, sources: [{ title: "", blocks: [{ table: { head: ["$x$", "$2$", "$3$", "$5$"], rows: [[String.raw`$f(x)$`, "$7$", "$6$", "$1$"], [String.raw`$f'(x)$`, "$-1$", String.raw`$-\dfrac{3}{2}$`, "$2$"], [String.raw`$f''(x)$`, "$3$", "$4$", "$-2$"]] } }] }] },
};

export default [
  { id: "bc10r-f1a", type: "frq", skill: "u10", topic: "10.13", calc: false, set: "bc10r-s1", part: "(a)",
    prompt: String.raw`Use the ratio test to find the radius of convergence of the series. Then show that the series converges at both endpoints of its interval of convergence.`,
    rows: [{ name: "Ratio", earns: String.raw`$\displaystyle\lim_{n\to\infty}\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{|x-1|}{2}$` }, { name: "Radius", earns: String.raw`$\dfrac{|x-1|}{2} < 1$, so the radius of convergence is $2$` }, { name: "Endpoint $x = 3$", earns: String.raw`The series is $\displaystyle\sum \dfrac{1}{n^{2}}$, a convergent $p$-series ($p = 2 > 1$)` }, { name: "Endpoint $x = -1$", earns: String.raw`The series is $\displaystyle\sum \dfrac{(-1)^{n}}{n^{2}}$, which converges absolutely because $\sum \dfrac{1}{n^{2}}$ converges` }],
    solution: String.raw`$\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{|x-1|^{n+1}}{(n+1)^{2}2^{n+1}}\cdot\dfrac{n^{2}2^{n}}{|x-1|^{n}} = \dfrac{|x-1|}{2}\left(\dfrac{n}{n+1}\right)^{2} \to \dfrac{|x-1|}{2}$. The series converges when $\dfrac{|x-1|}{2} < 1$, so the radius of convergence is $2$. At $x = 3$ the series is $\sum \dfrac{2^{n}}{n^{2}2^{n}} = \sum \dfrac{1}{n^{2}}$, a $p$-series with $p = 2 > 1$, which converges. At $x = -1$ the series is $\sum \dfrac{(-2)^{n}}{n^{2}2^{n}} = \sum \dfrac{(-1)^{n}}{n^{2}}$. The series of absolute values is $\sum \dfrac{1}{n^{2}}$, which converges, so this series converges.` },
  { id: "bc10r-f1b", type: "frq", skill: "u10", topic: "10.13", calc: false, set: "bc10r-s1", part: "(b)",
    prompt: String.raw`Write the first three terms and the general term of the power series for $f'(x)$. Find the interval of convergence of the series for $f'(x)$. Justify your answer.`,
    rows: [{ name: "Series for $f'$", earns: String.raw`$f'(x) = \dfrac{1}{2} + \dfrac{x-1}{2\cdot 4} + \dfrac{(x-1)^{2}}{3\cdot 8} + \cdots + \dfrac{(x-1)^{n-1}}{n\,2^{n}} + \cdots$, that is, $\dfrac{1}{2} + \dfrac{x-1}{8} + \dfrac{(x-1)^{2}}{24} + \cdots$` }, { name: "Endpoint $x = 3$", earns: String.raw`The series is $\displaystyle\sum \dfrac{1}{2n}$, which diverges (harmonic series)` }, { name: "Endpoint $x = -1$ and interval", earns: String.raw`The series is $\displaystyle\sum \dfrac{(-1)^{n-1}}{2n}$, which converges by the alternating series test. The interval of convergence is $[-1, 3)$` }],
    solution: String.raw`Differentiating term by term, $f'(x) = \sum_{n=1}^{\infty} \dfrac{n(x-1)^{n-1}}{n^{2}2^{n}} = \sum_{n=1}^{\infty} \dfrac{(x-1)^{n-1}}{n\,2^{n}} = \dfrac{1}{2} + \dfrac{x-1}{8} + \dfrac{(x-1)^{2}}{24} + \cdots$. The radius of convergence is still $2$, so the series converges on $(-1, 3)$. At $x = 3$ the series is $\sum \dfrac{2^{n-1}}{n\,2^{n}} = \sum \dfrac{1}{2n}$, a constant multiple of the harmonic series, which diverges. At $x = -1$ the series is $\sum \dfrac{(-2)^{n-1}}{n\,2^{n}} = \sum \dfrac{(-1)^{n-1}}{2n}$. The terms $\dfrac{1}{2n}$ are positive, decrease, and approach $0$, so the series converges by the alternating series test. The interval of convergence is $[-1, 3)$.` },
  { id: "bc10r-f1c", type: "frq", skill: "u10", topic: "10.10", calc: false, set: "bc10r-s1", part: "(c)",
    prompt: String.raw`The series for $f(0)$ is an alternating series. Use the sum of its first three terms to approximate $f(0)$. Use the alternating series error bound to find an upper bound for the error in this approximation.`,
    rows: [{ name: "Approximation", earns: String.raw`$f(0) \approx -\dfrac{1}{2} + \dfrac{1}{16} - \dfrac{1}{72} = -\dfrac{65}{144}$` }, { name: "Error bound", earns: String.raw`$\left|f(0) - S_3\right| \le a_4 = \dfrac{1}{4^{2}\cdot 2^{4}} = \dfrac{1}{256}$` }],
    solution: String.raw`At $x = 0$, $f(0) = \sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{n^{2}2^{n}} = -\dfrac{1}{2} + \dfrac{1}{16} - \dfrac{1}{72} + \cdots$. The sum of the first three terms is $-\dfrac{72}{144} + \dfrac{9}{144} - \dfrac{2}{144} = -\dfrac{65}{144}$. The terms $\dfrac{1}{n^{2}2^{n}}$ are positive, decrease, and approach $0$, so the alternating series error bound applies: $\left|f(0) - S_3\right| \le \dfrac{1}{4^{2}\cdot 2^{4}} = \dfrac{1}{256}$.` },

  { id: "bc10r-f2a", type: "frq", skill: "u10", topic: "10.11", calc: true, set: "bc10r-s2", part: "(a)",
    prompt: String.raw`Write the Taylor polynomial $P_3(x)$ for $f$ about $x = 2$.`,
    rows: [{ name: "Coefficients", earns: String.raw`$\dfrac{f''(2)}{2!} = -1$ and $\dfrac{f'''(2)}{3!} = 1$` }, { name: "Polynomial", earns: String.raw`$P_3(x) = 4 + 3(x-2) - (x-2)^{2} + (x-2)^{3}$` }],
    solution: String.raw`$P_3(x) = f(2) + f'(2)(x-2) + \dfrac{f''(2)}{2!}(x-2)^{2} + \dfrac{f'''(2)}{3!}(x-2)^{3} = 4 + 3(x-2) - (x-2)^{2} + (x-2)^{3}$.` },
  { id: "bc10r-f2b", type: "frq", skill: "u10", topic: "10.11", calc: true, set: "bc10r-s2", part: "(b)",
    prompt: String.raw`Use $P_3$ to approximate $f(2.4)$.`,
    rows: [{ name: "Approximation", earns: String.raw`$P_3(2.4) = 5.104$` }],
    solution: String.raw`$f(2.4) \approx P_3(2.4) = 4 + 3(0.4) - (0.4)^{2} + (0.4)^{3} = 4 + 1.2 - 0.16 + 0.064 = 5.104$.` },
  { id: "bc10r-f2c", type: "frq", skill: "u10", topic: "10.12", calc: true, set: "bc10r-s2", part: "(c)",
    prompt: String.raw`Use the Lagrange error bound to find an upper bound for $\left|f(2.4) - P_3(2.4)\right|$.`,
    rows: [{ name: "Setup", earns: String.raw`$\left|f(2.4) - P_3(2.4)\right| \le \dfrac{\max\left|f^{(4)}(x)\right|}{4!}\,|2.4 - 2|^{4} \le \dfrac{10}{4!}(0.4)^{4}$` }, { name: "Value", earns: String.raw`$0.011$ (the bound is $0.01067$ to five decimal places)` }],
    solution: String.raw`By the Lagrange error bound, $\left|f(2.4) - P_3(2.4)\right| \le \dfrac{10}{4!}\,|2.4 - 2|^{4} = \dfrac{10}{24}(0.4)^{4} = 0.011$ (to three decimal places; the exact value is $0.010\overline{6}$).` },
  { id: "bc10r-f2d", type: "frq", skill: "u10", topic: "10.12", calc: true, set: "bc10r-s2", part: "(d)",
    prompt: String.raw`Could $f(2.4) = 5.12$? Explain why or why not.`,
    rows: [{ name: "Interval", earns: String.raw`$5.104 - 0.0107 \le f(2.4) \le 5.104 + 0.0107$, so $5.093 \le f(2.4) \le 5.115$` }, { name: "Conclusion", earns: String.raw`No. Since $5.12 > 5.115$, the value $5.12$ is outside the interval` }],
    solution: String.raw`From parts (b) and (c), $\left|f(2.4) - 5.104\right| \le 0.01067$, so $5.0933 \le f(2.4) \le 5.1147$. Because $5.12 > 5.1147$, $f(2.4)$ cannot equal $5.12$.` },

  { id: "bc10r-f3a", type: "frq", skill: "u10", topic: "10.4", calc: false, set: "bc10r-s3", part: "(a)",
    prompt: String.raw`Use the integral test to determine whether $\displaystyle\sum_{n=2}^{\infty} \dfrac{1}{n\ln n}$ converges or diverges. Show the conditions that make the test applicable.`,
    rows: [{ name: "Conditions", earns: String.raw`$f(x) = \dfrac{1}{x\ln x}$ is positive, continuous, and decreasing for $x \ge 2$` }, { name: "Improper integral", earns: String.raw`$\displaystyle\int_{2}^{\infty} \dfrac{1}{x\ln x}\,dx = \lim_{b\to\infty}\left[\ln(\ln x)\right]_{2}^{b} = \infty$` }, { name: "Conclusion", earns: String.raw`The integral diverges, so the series diverges by the integral test` }],
    solution: String.raw`Let $f(x) = \dfrac{1}{x\ln x}$. For $x \ge 2$, $f$ is positive and continuous, and $f$ is decreasing because $x \ln x$ is increasing. Then $\int_{2}^{\infty} \dfrac{1}{x\ln x}\,dx = \lim_{b\to\infty}\left[\ln(\ln x)\right]_{2}^{b} = \lim_{b\to\infty}\left(\ln(\ln b) - \ln(\ln 2)\right) = \infty$. The integral diverges, so by the integral test the series $\sum_{n=2}^{\infty} \dfrac{1}{n\ln n}$ diverges.` },
  { id: "bc10r-f3b", type: "frq", skill: "u10", topic: "10.9", calc: false, set: "bc10r-s3", part: "(b)",
    prompt: String.raw`Determine whether $\displaystyle\sum_{n=2}^{\infty} \dfrac{(-1)^{n}}{n\ln n}$ converges absolutely, converges conditionally, or diverges. Justify your answer.`,
    rows: [{ name: "Alternating series test", earns: String.raw`The terms $\dfrac{1}{n\ln n}$ are positive, decrease, and approach $0$, so the series converges` }, { name: "Classification", earns: String.raw`The series of absolute values is the series in part (a), which diverges, so the series converges conditionally` }],
    solution: String.raw`The terms $\dfrac{1}{n\ln n}$ are positive and decrease as $n$ increases, and $\lim_{n\to\infty}\dfrac{1}{n\ln n} = 0$. By the alternating series test, the series converges. The series of absolute values is $\sum \dfrac{1}{n\ln n}$, which diverges by part (a). The series converges conditionally.` },
  { id: "bc10r-f3c", type: "frq", skill: "u10", topic: "10.2", calc: false, set: "bc10r-s3", part: "(c)",
    prompt: String.raw`Find the sum of the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{2^{n} + (-3)^{n}}{5^{n}}$.`,
    rows: [{ name: "Two geometric series", earns: String.raw`$\displaystyle\sum_{n=1}^{\infty}\left(\dfrac{2}{5}\right)^{n} = \dfrac{2/5}{1 - 2/5} = \dfrac{2}{3}$ and $\displaystyle\sum_{n=1}^{\infty}\left(-\dfrac{3}{5}\right)^{n} = \dfrac{-3/5}{1 + 3/5} = -\dfrac{3}{8}$` }, { name: "Sum", earns: String.raw`$\dfrac{2}{3} - \dfrac{3}{8} = \dfrac{7}{24}$` }],
    solution: String.raw`The series is the sum of two geometric series, each with $|r| < 1$: $\sum_{n=1}^{\infty}\left(\dfrac{2}{5}\right)^{n} = \dfrac{2/5}{1 - 2/5} = \dfrac{2}{3}$ and $\sum_{n=1}^{\infty}\left(-\dfrac{3}{5}\right)^{n} = \dfrac{-3/5}{1 + 3/5} = -\dfrac{3}{8}$. The sum is $\dfrac{2}{3} - \dfrac{3}{8} = \dfrac{16 - 9}{24} = \dfrac{7}{24}$.` },
  // Added after the Albert check: styles and content the generated multiple choice lacks.
  { id: "bc10r-a1", type: "mcq", skill: "u10", topic: "10.1", calc: false, difficulty: "moderate",
    question: String.raw`Let $a_n = \ln\left(\dfrac{n}{n+1}\right)$ for $n \ge 1$, and let $S_N$ be the $N$th partial sum of $\displaystyle\sum_{n=1}^{\infty} a_n$. Which of the following statements are true?

I. $\displaystyle\lim_{n \to \infty} a_n = 0$
II. The sequence $S_N$ converges.
III. $S_N = -\ln(N+1)$`,
    choices: [String.raw`I and III only`, String.raw`I only`, String.raw`I and II only`, String.raw`II and III only`],
    why: [
      String.raw`$a_n = \ln n - \ln(n+1)$, so the partial sum telescopes: $S_N = \ln 1 - \ln(N+1) = -\ln(N+1)$ (III is true). Since $\dfrac{n}{n+1} \to 1$, $a_n \to \ln 1 = 0$ (I is true). But $S_N \to -\infty$, so II is false.`,
      String.raw`III is also true: the terms cancel in pairs and leave $\ln 1 - \ln(N+1)$.`,
      String.raw`The terms go to $0$, but that does not make the partial sums converge. Here $S_N = -\ln(N+1) \to -\infty$.`,
      String.raw`I is true because $a_n \to 0$, and II is false because $S_N \to -\infty$.`,
    ], answer: 0 },
  { id: "bc10r-a2", type: "mcq", skill: "u10", topic: "10.1", calc: false, difficulty: "moderate",
    question: String.raw`What is the sum of the series $\displaystyle\sum_{n=1}^{\infty} \left(\dfrac{1}{2n+1} - \dfrac{1}{2n+5}\right)$?`,
    choices: [String.raw`$\dfrac{8}{15}$`, String.raw`$\dfrac{1}{3}$`, String.raw`$\dfrac{71}{105}$`, String.raw`$\dfrac{2}{15}$`],
    why: [
      String.raw`The negative part $\dfrac{1}{2n+5}$ matches the positive part $\dfrac{1}{2(n+2)+1}$ two terms later. So $S_N = \dfrac{1}{3} + \dfrac{1}{5} - \dfrac{1}{2N+3} - \dfrac{1}{2N+5}$, which approaches $\dfrac{1}{3} + \dfrac{1}{5} = \dfrac{8}{15}$.`,
      String.raw`This keeps only the first term $\dfrac{1}{3}$. The terms cancel two places apart, so $\dfrac{1}{5}$ also survives.`,
      String.raw`This keeps three leftover terms, $\dfrac{1}{3} + \dfrac{1}{5} + \dfrac{1}{7}$. Only the first two survive.`,
      String.raw`This subtracts, $\dfrac{1}{3} - \dfrac{1}{5}$. Both leftover terms are positive.`,
    ], answer: 0 },
  { id: "bc10r-a3", type: "mcq", skill: "u10", topic: "10.1", calc: false, difficulty: "difficult",
    question: String.raw`The $n$th partial sum of a series $\displaystyle\sum_{n=1}^{\infty} a_n$ is $S_n = (-1)^{n} + \dfrac{1}{n}$. Which of the following statements are true?

I. The series converges.
II. $\displaystyle\lim_{n \to \infty} a_n = 0$
III. The sequence of partial sums is bounded.`,
    choices: [String.raw`III only`, String.raw`I and III only`, String.raw`II only`, String.raw`I, II, and III`],
    why: [
      String.raw`$|S_n| \le 1 + \dfrac{1}{n} \le 2$, so the partial sums are bounded (III). They alternate near $-1$ and $1$, so $S_n$ has no limit and the series diverges (I is false). Then $a_n = S_n - S_{n-1}$ is near $\pm 2$, so $a_n \not\to 0$ (II is false).`,
      String.raw`A bounded sequence of partial sums need not converge. Here $S_n$ is near $-1$ for odd $n$ and near $1$ for even $n$.`,
      String.raw`The terms $a_n = S_n - S_{n-1}$ are near $2$ and $-2$, so they do not approach $0$. The series diverges by the $n$th term test.`,
      String.raw`The partial sums oscillate between values near $-1$ and $1$, so the series does not converge, and its terms do not approach $0$.`,
    ], answer: 0 },
  { id: "bc10r-a4", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following series converge?

I. $\displaystyle\sum_{n=0}^{\infty} \dfrac{4^{n}}{5^{n+1}}$
II. $\displaystyle\sum_{n=0}^{\infty} \dfrac{5^{n+1}}{7^{n}}$
III. $\displaystyle\sum_{n=0}^{\infty} \dfrac{(-3)^{n}}{2^{n+2}}$`,
    choices: [String.raw`I and II only`, String.raw`I only`, String.raw`I and III only`, String.raw`II and III only`],
    why: [
      String.raw`I is geometric with $r = \dfrac{4}{5}$ and II is geometric with $r = \dfrac{5}{7}$, both with $|r| < 1$. III has $r = -\dfrac{3}{2}$ and $|r| > 1$, so it diverges.`,
      String.raw`II also converges. Writing $5^{n+1} = 5 \cdot 5^{n}$ shows $r = \dfrac{5}{7}$.`,
      String.raw`The ratio in III is $-\dfrac{3}{2}$. A negative ratio does not help when $|r| > 1$.`,
      String.raw`I converges with $r = \dfrac{4}{5}$, and III diverges because $|r| = \dfrac{3}{2} > 1$.`,
    ], answer: 0 },
  { id: "bc10r-a5", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "easy",
    question: String.raw`A convergent geometric series has first term $8$ and sum $20$. What is the third term of the series?`,
    choices: [String.raw`$\dfrac{72}{25}$`, String.raw`$\dfrac{24}{5}$`, String.raw`$\dfrac{32}{25}$`, String.raw`$\dfrac{8}{25}$`],
    why: [
      String.raw`From $\dfrac{8}{1 - r} = 20$, $1 - r = \dfrac{2}{5}$, so $r = \dfrac{3}{5}$. The third term is $8r^{2} = 8 \cdot \dfrac{9}{25} = \dfrac{72}{25}$.`,
      String.raw`This is the second term, $8r$. The third term has $r^{2}$.`,
      String.raw`This uses $r = \dfrac{8}{20} = \dfrac{2}{5}$, which is $1 - r$, not $r$.`,
      String.raw`This uses $r = \dfrac{1}{5}$, which does not satisfy $\dfrac{8}{1 - r} = 20$.`,
    ], answer: 0 },
  { id: "bc10r-a6", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "moderate",
    question: String.raw`A patient takes $20$ milligrams of a medication at the start of each day. Just before the next dose, $25\%$ of the amount in the body from the previous day is still there. In the long run, how many milligrams are in the body immediately after a dose is taken?`,
    choices: [String.raw`$\dfrac{80}{3}$`, String.raw`$\dfrac{20}{3}$`, String.raw`$80$`, String.raw`$25$`],
    why: [
      String.raw`Immediately after the $n$th dose the amount is $20 + 20(0.25) + 20(0.25)^{2} + \cdots$, a geometric series with $a = 20$ and $r = \dfrac{1}{4}$. The long-run amount is $\dfrac{20}{1 - \frac{1}{4}} = \dfrac{80}{3}$.`,
      String.raw`This is the amount just before a dose, $\dfrac{20 \cdot \frac{1}{4}}{1 - \frac{1}{4}}$. The question asks about the moment after the dose.`,
      String.raw`This divides by $r = \dfrac{1}{4}$ instead of $1 - r$.`,
      String.raw`This uses $1 - r = 0.8$. The ratio is $0.25$, so $1 - r = 0.75$.`,
    ], answer: 0 },
  { id: "bc10r-a7", type: "mcq", skill: "u10", topic: "10.2", calc: false, difficulty: "easy",
    question: String.raw`Which of the following series has a sum equal to the repeating decimal $0.\overline{24}$?`,
    choices: [String.raw`$\displaystyle\sum_{n=1}^{\infty} 24\left(\dfrac{1}{100}\right)^{n}$`, String.raw`$\displaystyle\sum_{n=1}^{\infty} \dfrac{24}{10^{n}}$`, String.raw`$\displaystyle\sum_{n=0}^{\infty} 24\left(\dfrac{1}{100}\right)^{n}$`, String.raw`$\displaystyle\sum_{n=0}^{\infty} \dfrac{24}{100}\left(\dfrac{1}{10}\right)^{n}$`],
    why: [
      String.raw`$0.\overline{24} = 0.24 + 0.0024 + \cdots$ has first term $\dfrac{24}{100}$ and ratio $\dfrac{1}{100}$. This series starts at $n = 1$ with $24 \cdot \dfrac{1}{100}$, and its sum is $\dfrac{24/100}{1 - 1/100} = \dfrac{8}{33}$.`,
      String.raw`The ratio is $\dfrac{1}{10}$, which shifts the digits one place at a time. The sum is $\dfrac{8}{3}$.`,
      String.raw`Starting at $n = 0$ makes the first term $24$, not $0.24$. The sum is $\dfrac{800}{33}$.`,
      String.raw`The ratio $\dfrac{1}{10}$ is wrong for a two-digit repeat. The sum is $\dfrac{4}{15}$.`,
    ], answer: 0 },
  { id: "bc10r-a8", type: "mcq", skill: "u10", topic: "10.3", calc: false, difficulty: "moderate",
    question: String.raw`For which of the following series does the $n$th term test show that the series diverges?

I. $\displaystyle\sum_{n=1}^{\infty} \cos\left(\dfrac{1}{n}\right)$
II. $\displaystyle\sum_{n=1}^{\infty} n \sin\left(\dfrac{1}{n}\right)$
III. $\displaystyle\sum_{n=2}^{\infty} \dfrac{\ln n}{\sqrt{n}}$`,
    choices: [String.raw`I and II only`, String.raw`I only`, String.raw`I and III only`, String.raw`I, II, and III`],
    why: [
      String.raw`$\cos\left(\dfrac{1}{n}\right) \to \cos 0 = 1$ and $n \sin\left(\dfrac{1}{n}\right) = \dfrac{\sin(1/n)}{1/n} \to 1$, so the terms of I and II do not approach $0$. In III, $\dfrac{\ln n}{\sqrt{n}} \to 0$, so the test says nothing.`,
      String.raw`The terms of II approach $1$, so the test shows divergence there too.`,
      String.raw`The terms of III approach $0$. When the terms approach $0$ the test is inconclusive.`,
      String.raw`The terms of III approach $0$, so the test cannot show that III diverges. (It does diverge, but by another test.)`,
    ], answer: 0 },
  { id: "bc10r-a9", type: "mcq", skill: "u10", topic: "10.3", calc: false, difficulty: "easy",
    question: String.raw`Which of the following series can NOT be shown to diverge by the $n$th term test?`,
    choices: [String.raw`$\displaystyle\sum_{n=1}^{\infty} \dfrac{n^{2}}{2^{n}}$`, String.raw`$\displaystyle\sum_{n=1}^{\infty} \dfrac{2n+1}{3n-1}$`, String.raw`$\displaystyle\sum_{n=1}^{\infty} e^{1/n}$`, String.raw`$\displaystyle\sum_{n=1}^{\infty} \arctan n$`],
    why: [
      String.raw`$\dfrac{n^{2}}{2^{n}} \to 0$, because exponential growth beats polynomial growth. The test is inconclusive for this series.`,
      String.raw`$\dfrac{2n+1}{3n-1} \to \dfrac{2}{3} \ne 0$, so the series diverges by the test.`,
      String.raw`$e^{1/n} \to e^{0} = 1 \ne 0$, so the series diverges by the test.`,
      String.raw`$\arctan n \to \dfrac{\pi}{2} \ne 0$, so the series diverges by the test.`,
    ], answer: 0 },
  { id: "bc10r-a10", type: "mcq", skill: "u10", topic: "10.3", calc: false, difficulty: "difficult",
    question: String.raw`The series $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. For which of the following series does the $n$th term test show that the series diverges?`,
    choices: [String.raw`$\displaystyle\sum_{n=1}^{\infty} \cos(a_n)$`, String.raw`$\displaystyle\sum_{n=1}^{\infty} \sin(a_n)$`, String.raw`$\displaystyle\sum_{n=1}^{\infty} \left(e^{a_n} - 1\right)$`, String.raw`$\displaystyle\sum_{n=1}^{\infty} \dfrac{a_n}{1 + a_n^{2}}$`],
    why: [
      String.raw`Because $\sum a_n$ converges, $a_n \to 0$. Then $\cos(a_n) \to \cos 0 = 1 \ne 0$, so $\sum \cos(a_n)$ diverges by the test.`,
      String.raw`$\sin(a_n) \to \sin 0 = 0$, so the test is inconclusive.`,
      String.raw`$e^{a_n} - 1 \to e^{0} - 1 = 0$, so the test is inconclusive.`,
      String.raw`$\dfrac{a_n}{1 + a_n^{2}} \to 0$, so the test is inconclusive.`,
    ], answer: 0 },
  { id: "bc10r-a11", type: "mcq", skill: "u10", topic: "10.4", calc: false, difficulty: "difficult",
    question: String.raw`Let $f(x) = xe^{-x}$. It is known that $f$ is positive, continuous, and decreasing for $x \ge 1$, and that $\displaystyle\int_{1}^{\infty} f(x)\,dx = \dfrac{2}{e}$. Which of the following statements are true?

I. $\displaystyle\sum_{n=1}^{\infty} ne^{-n}$ converges.
II. $\displaystyle\sum_{n=1}^{\infty} ne^{-n} = \dfrac{2}{e}$
III. $\displaystyle\sum_{n=2}^{\infty} ne^{-n} < \dfrac{2}{e}$`,
    choices: [String.raw`I and III only`, String.raw`I only`, String.raw`I and II only`, String.raw`II and III only`],
    why: [
      String.raw`The integral converges, so the series converges by the integral test (I). For a decreasing $f$, $\sum_{n=2}^{\infty} f(n) < \int_{1}^{\infty} f(x)\,dx$ because each term is the area of a rectangle under the curve (III). The integral is only a bound, not the sum, so II is false: the sum of the series is about $0.921$, not $\dfrac{2}{e} \approx 0.736$.`,
      String.raw`III is also true. The rectangles with heights $f(2), f(3), \ldots$ and width $1$ lie under the curve from $x = 1$.`,
      String.raw`The integral value is not the sum of the series. The integral test gives only convergence and a bound.`,
      String.raw`I is true, since the integral converges. The test applies and the series converges.`,
    ], answer: 0 },
  { id: "bc10r-a12", type: "mcq", skill: "u10", topic: "10.4", calc: false, difficulty: "moderate",
    question: String.raw`The integral test is used to bound the tail $T = \displaystyle\sum_{n=11}^{\infty} \dfrac{1}{n^{3}}$. Which of the following is the upper bound on $T$ that the integral test gives?`,
    choices: [String.raw`$\dfrac{1}{200}$`, String.raw`$\dfrac{1}{242}$`, String.raw`$\dfrac{1}{2000}$`, String.raw`$\dfrac{1}{10}$`],
    why: [
      String.raw`Since $\dfrac{1}{x^{3}}$ is decreasing, each term $\dfrac{1}{n^{3}}$ for $n \ge 11$ is at most the area under the curve on $[n-1, n]$. So $T \le \displaystyle\int_{10}^{\infty} x^{-3}\,dx = \dfrac{1}{2 \cdot 10^{2}} = \dfrac{1}{200}$.`,
      String.raw`This is $\displaystyle\int_{11}^{\infty} x^{-3}\,dx$, which is a lower bound for $T$, not an upper bound.`,
      String.raw`This takes the antiderivative to be $-\dfrac{1}{2x^{3}}$. The antiderivative of $x^{-3}$ is $-\dfrac{1}{2x^{2}}$.`,
      String.raw`This is $\displaystyle\int_{10}^{\infty} x^{-2}\,dx$, the integral of the wrong power.`,
    ], answer: 0 },
  { id: "bc10r-a13", type: "mcq", skill: "u10", topic: "10.5", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following series converge?

I. $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{\ln 3}}$
II. $\displaystyle\sum_{n=1}^{\infty} \dfrac{\sqrt{n}}{n^{2}}$
III. $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{\sqrt[3]{n^{2}}}$`,
    choices: [String.raw`I and II only`, String.raw`II only`, String.raw`I and III only`, String.raw`I, II, and III`],
    why: [
      String.raw`I is a $p$-series with $p = \ln 3 \approx 1.099 > 1$. II simplifies to $\dfrac{1}{n^{3/2}}$, with $p = \dfrac{3}{2} > 1$. III is $\dfrac{1}{n^{2/3}}$, with $p = \dfrac{2}{3} \le 1$, so it diverges.`,
      String.raw`I also converges. Its exponent $\ln 3$ is a number slightly greater than $1$.`,
      String.raw`III is a $p$-series with $p = \dfrac{2}{3}$. Since $p \le 1$, it diverges.`,
      String.raw`III has exponent $\dfrac{2}{3}$, which is less than $1$, so it diverges.`,
    ], answer: 0 },
  { id: "bc10r-a14", type: "mcq", skill: "u10", topic: "10.5", calc: false, difficulty: "easy",
    question: String.raw`Which of the following statements is false?`,
    choices: [String.raw`$\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{p}}$ converges for every $p > 0$.`, String.raw`$\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n}$ diverges even though $\displaystyle\lim_{n \to \infty} \dfrac{1}{n} = 0$.`, String.raw`$\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{1.001}}$ converges.`, String.raw`If $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{p}}$ converges, then $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{p+1}}$ converges.`],
    why: [
      String.raw`This is false. The series converges only for $p > 1$. For $0 < p \le 1$ it diverges.`,
      String.raw`This is true. The harmonic series diverges, and its terms still approach $0$.`,
      String.raw`This is true. It is a $p$-series with $p = 1.001 > 1$.`,
      String.raw`This is true. If $p > 1$ then $p + 1 > 1$ as well.`,
    ], answer: 0 },
  { id: "bc10r-a15", type: "mcq", skill: "u10", topic: "10.6", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following series converge?

I. $\displaystyle\sum_{n=1}^{\infty} \dfrac{2n+1}{n^{3}+n}$
II. $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{\sqrt{n^{2}+n}}$
III. $\displaystyle\sum_{n=1}^{\infty} \dfrac{3^{n}}{4^{n}+1}$`,
    choices: [String.raw`I and III only`, String.raw`I only`, String.raw`I and II only`, String.raw`I, II, and III`],
    why: [
      String.raw`I: compare with $\sum \dfrac{1}{n^{2}}$; the limit of the ratio is $2$, so I converges. II: compare with $\sum \dfrac{1}{n}$; the limit is $1$, so II diverges. III: $\dfrac{3^{n}}{4^{n}+1} < \left(\dfrac{3}{4}\right)^{n}$, a convergent geometric series, so III converges.`,
      String.raw`III also converges, by direct comparison with $\sum \left(\dfrac{3}{4}\right)^{n}$.`,
      String.raw`For large $n$, $\sqrt{n^{2}+n}$ behaves like $n$, so II behaves like $\dfrac{1}{n}$. It diverges.`,
      String.raw`II diverges by limit comparison with the harmonic series.`,
    ], answer: 0 },
  { id: "bc10r-a16", type: "mcq", skill: "u10", topic: "10.6", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following gives the correct conclusion about $\displaystyle\sum_{n=1}^{\infty} \dfrac{\sqrt{n}+2}{n^{2}+n}$ and a valid comparison series?`,
    choices: [String.raw`Converges, by limit comparison with $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{3/2}}$`, String.raw`Diverges, by limit comparison with $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n}$`, String.raw`Converges, by limit comparison with $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{2}}$`, String.raw`Diverges, by limit comparison with $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{\sqrt{n}}$`],
    why: [
      String.raw`For large $n$ the term behaves like $\dfrac{\sqrt{n}}{n^{2}} = \dfrac{1}{n^{3/2}}$. The limit of the ratio is $1$, a positive finite number, and $\sum \dfrac{1}{n^{3/2}}$ converges.`,
      String.raw`The limit of the ratio to $\dfrac{1}{n}$ is $0$. When the limit is $0$ and the comparison series diverges, limit comparison tells nothing.`,
      String.raw`The limit of the ratio to $\dfrac{1}{n^{2}}$ is infinite, so limit comparison does not apply.`,
      String.raw`The limit of the ratio to $\dfrac{1}{\sqrt{n}}$ is $0$, so the test does not apply, and the series does not diverge.`,
    ], answer: 0 },
  { id: "bc10r-a17", type: "mcq", skill: "u10", topic: "10.6", calc: false, difficulty: "difficult",
    question: String.raw`Let $a_n > 0$ and $b_n > 0$ for all $n$, with $\displaystyle\lim_{n \to \infty} \dfrac{a_n}{b_n} = 0$. Which of the following statements must be true?

I. If $\sum b_n$ converges, then $\sum a_n$ converges.
II. If $\sum a_n$ converges, then $\sum b_n$ converges.
III. If $\sum b_n$ diverges, then $\sum a_n$ diverges.`,
    choices: [String.raw`I only`, String.raw`I and II only`, String.raw`II and III only`, String.raw`III only`],
    why: [
      String.raw`Since $\dfrac{a_n}{b_n} \to 0$, eventually $a_n < b_n$. Direct comparison then shows that if $\sum b_n$ converges, so does $\sum a_n$ (I). For II, take $a_n = \dfrac{1}{n^{2}}$ and $b_n = \dfrac{1}{n}$: $\sum a_n$ converges but $\sum b_n$ diverges. For III, the same example has $\sum b_n$ divergent and $\sum a_n$ convergent.`,
      String.raw`II fails for $a_n = \dfrac{1}{n^{2}}$, $b_n = \dfrac{1}{n}$. A smaller series can converge while the larger one diverges.`,
      String.raw`These reverse the direction of the comparison. The smaller series converging does not force the larger one to converge, and the larger diverging does not force the smaller one to diverge.`,
      String.raw`III fails for $a_n = \dfrac{1}{n^{2}}$, $b_n = \dfrac{1}{n}$. The larger series diverging says nothing about the smaller one.`,
    ], answer: 0 },
  { id: "bc10r-a18", type: "mcq", skill: "u10", topic: "10.7", calc: false, difficulty: "easy",
    question: String.raw`For which of the following series do the hypotheses of the alternating series test hold, so that the test shows the series converges? (Each pattern continues.)`,
    choices: [String.raw`$2 - 1 + \dfrac{2}{3} - \dfrac{1}{2} + \dfrac{2}{5} - \cdots$`, String.raw`$1 - \dfrac{2}{3} + \dfrac{3}{5} - \dfrac{4}{7} + \dfrac{5}{9} - \cdots$`, String.raw`$1 - \dfrac{1}{4} + \dfrac{1}{3} - \dfrac{1}{8} + \dfrac{1}{5} - \dfrac{1}{12} + \cdots$`, String.raw`$1 - \dfrac{3}{2} + \dfrac{9}{4} - \dfrac{27}{8} + \cdots$`],
    why: [
      String.raw`The absolute values are $\dfrac{2}{n}$, which decrease and approach $0$. Both hypotheses hold.`,
      String.raw`The absolute values are $\dfrac{n}{2n-1}$, which decrease but approach $\dfrac{1}{2}$, not $0$.`,
      String.raw`The absolute values are $1, \dfrac{1}{4}, \dfrac{1}{3}, \dfrac{1}{8}, \dfrac{1}{5}, \ldots$. They approach $0$, but they do not decrease, since $\dfrac{1}{3} > \dfrac{1}{4}$.`,
      String.raw`The absolute values are $\left(\dfrac{3}{2}\right)^{n-1}$, which increase without bound.`,
    ], answer: 0 },
  { id: "bc10r-a19", type: "mcq", skill: "u10", topic: "10.7", calc: false, difficulty: "difficult",
    question: String.raw`For $x > 0$, let $b_n = \dfrac{x^{n}}{n}$. For which values of $x$ do both hypotheses of the alternating series test hold for $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} b_n$?`,
    choices: [String.raw`$0 < x \le 1$`, String.raw`$0 < x < 1$`, String.raw`$0 < x < 2$`, String.raw`$x > 0$`],
    why: [
      String.raw`If $0 < x \le 1$, then $b_n = \dfrac{x^{n}}{n}$ is decreasing and $b_n \to 0$. At $x = 1$, $b_n = \dfrac{1}{n}$ still decreases to $0$. If $x > 1$, then $b_n \to \infty$.`,
      String.raw`This leaves out $x = 1$. At $x = 1$ the terms $\dfrac{1}{n}$ decrease to $0$, so the test applies.`,
      String.raw`For $1 < x < 2$, $\dfrac{x^{n}}{n} \to \infty$, so $b_n$ does not approach $0$.`,
      String.raw`For $x > 1$, exponential growth wins and $b_n \to \infty$, so the test does not apply.`,
    ], answer: 0 },
  { id: "bc10r-a20", type: "mcq", skill: "u10", topic: "10.7", calc: false, difficulty: "moderate",
    question: String.raw`The alternating series test shows that which of the following series converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \dfrac{n+3}{n^{2}+2n}$
II. $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \dfrac{n}{\sqrt{n^{2}+1}}$
III. $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \arctan\left(\dfrac{1}{n}\right)$`,
    choices: [String.raw`I and III only`, String.raw`I only`, String.raw`I and II only`, String.raw`II and III only`],
    why: [
      String.raw`In I, $\dfrac{n+3}{n^{2}+2n}$ decreases to $0$. In III, $\arctan\left(\dfrac{1}{n}\right)$ decreases to $0$. In II, $\dfrac{n}{\sqrt{n^{2}+1}} \to 1$, so the terms do not approach $0$ and the series diverges.`,
      String.raw`III also satisfies both hypotheses: $\arctan\left(\dfrac{1}{n}\right)$ is decreasing and approaches $\arctan 0 = 0$.`,
      String.raw`In II the absolute values approach $1$. The alternating sign does not fix a nonzero limit.`,
      String.raw`I satisfies both hypotheses as well, and II does not, because its absolute values approach $1$.`,
    ], answer: 0 },
  { id: "bc10r-a21", type: "mcq", skill: "u10", topic: "10.8", calc: false, difficulty: "moderate",
    question: String.raw`For which of the following series does the ratio test show that the series converges?

I. $\displaystyle\sum_{n=1}^{\infty} \dfrac{(n!)^{3}}{(3n)!}$
II. $\displaystyle\sum_{n=1}^{\infty} \dfrac{(2n)!}{4^{n}(n!)^{2}}$
III. $\displaystyle\sum_{n=1}^{\infty} \dfrac{n^{2}\,3^{n}}{4^{2n}}$`,
    choices: [String.raw`I and III only`, String.raw`I only`, String.raw`I and II only`, String.raw`I, II, and III`],
    why: [
      String.raw`In I the ratio is $\dfrac{(n+1)^{3}}{(3n+3)(3n+2)(3n+1)} \to \dfrac{1}{27} < 1$. In III the ratio is $\dfrac{(n+1)^{2}}{n^{2}} \cdot \dfrac{3}{16} \to \dfrac{3}{16} < 1$. In II the ratio is $\dfrac{(2n+2)(2n+1)}{4(n+1)^{2}} = \dfrac{2n+1}{2n+2} \to 1$, so the test is inconclusive.`,
      String.raw`III also has ratio limit $\dfrac{3}{16} < 1$, so the ratio test shows it converges.`,
      String.raw`The ratio in II is $\dfrac{2n+1}{2n+2}$, whose limit is $1$. A limit of $1$ means the ratio test is inconclusive.`,
      String.raw`In II the limit of the ratio is $1$, so the test does not show convergence.`,
    ], answer: 0 },
  { id: "bc10r-a22", type: "mcq", skill: "u10", topic: "10.8", calc: false, difficulty: "moderate",
    question: String.raw`For which values of $x$ does the ratio test show that $\displaystyle\sum_{n=1}^{\infty} \dfrac{n\,(x+2)^{3n}}{8^{n}}$ converges?`,
    choices: [String.raw`$-4 < x < 0$`, String.raw`$-10 < x < 6$`, String.raw`$-2 < x < 2$`, String.raw`$0 < x < 4$`],
    why: [
      String.raw`The ratio of consecutive terms has absolute value $\dfrac{n+1}{n} \cdot \dfrac{|x+2|^{3}}{8} \to \dfrac{|x+2|^{3}}{8}$. This is less than $1$ when $|x+2|^{3} < 8$, so $|x+2| < 2$, that is, $-4 < x < 0$.`,
      String.raw`This solves $|x+2| < 8$. The condition is $|x+2|^{3} < 8$, so $|x+2| < 2$.`,
      String.raw`This drops the center. The condition is on $x + 2$, not on $x$.`,
      String.raw`This uses $|x - 2| < 2$. The center is $-2$, since the factor is $x + 2$.`,
    ], answer: 0 },
  { id: "bc10r-a23", type: "mcq", skill: "u10", topic: "10.9", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following series converge conditionally?

I. $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{n^{4/5}}$
II. $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{\sqrt{n^{3}}}$
III. $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \dfrac{n+1}{n^{2}+3n}$`,
    choices: [String.raw`I and III only`, String.raw`I only`, String.raw`II only`, String.raw`II and III only`],
    why: [
      String.raw`I: the terms decrease to $0$, so it converges, but $\sum \dfrac{1}{n^{4/5}}$ diverges ($p = 0.8 \le 1$). III: the terms decrease to $0$, and $\dfrac{n+1}{n^{2}+3n}$ behaves like $\dfrac{1}{n}$, so the absolute series diverges. II: $\sum \dfrac{1}{n^{3/2}}$ converges, so II converges absolutely.`,
      String.raw`III also converges but not absolutely. By limit comparison with $\sum \dfrac{1}{n}$, the absolute series diverges.`,
      String.raw`II converges absolutely, since $p = \dfrac{3}{2} > 1$. Absolute convergence is not conditional convergence.`,
      String.raw`II is absolutely convergent, so it is not conditional.`,
    ], answer: 0 },
  { id: "bc10r-a24", type: "mcq", skill: "u10", topic: "10.9", calc: false, difficulty: "difficult",
    question: String.raw`Suppose $\displaystyle\sum_{n=1}^{\infty} |a_n|$ converges. Which of the following must be true?

I. $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.
II. $\displaystyle\sum_{n=1}^{\infty} a_n^{2}$ converges.
III. $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} a_n$ converges.`,
    choices: [String.raw`I, II, and III`, String.raw`I only`, String.raw`I and III only`, String.raw`II and III only`],
    why: [
      String.raw`I: absolute convergence implies convergence. III: $|(-1)^{n} a_n| = |a_n|$, so it converges absolutely. II: $|a_n| \to 0$, so eventually $|a_n| < 1$ and $a_n^{2} \le |a_n|$; direct comparison gives convergence.`,
      String.raw`II and III are also true. Squaring small terms makes them smaller, and multiplying by $(-1)^{n}$ does not change $|a_n|$.`,
      String.raw`II is also true: eventually $a_n^{2} \le |a_n|$, so $\sum a_n^{2}$ converges by comparison.`,
      String.raw`I is true too, because absolute convergence implies convergence.`,
    ], answer: 0 },
  { id: "bc10r-a25", type: "mcq", skill: "u10", topic: "10.10", calc: true, difficulty: "moderate",
    question: String.raw`The series $S = \displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{n^{2}+1}$ converges. The alternating series error bound is used with the partial sum $S_{3}$ to give an interval $[S_{3} - E, S_{3} + E]$ guaranteed to contain $S$, where $E$ is the bound. Which of the following is that interval, to three decimal places?`,
    choices: [String.raw`$[0.341,\ 0.459]$`, String.raw`$[0.300,\ 0.500]$`, String.raw`$[0.362,\ 0.438]$`, String.raw`$[0.282,\ 0.400]$`],
    why: [
      String.raw`$S_{3} = \dfrac{1}{2} - \dfrac{1}{5} + \dfrac{1}{10} = 0.4$. The error is at most the first omitted term, $\dfrac{1}{4^{2}+1} = \dfrac{1}{17} \approx 0.0588$. So $S$ is in $[0.341,\ 0.459]$.`,
      String.raw`This uses the last term kept, $\dfrac{1}{10}$, rather than the first omitted term $\dfrac{1}{17}$. The bound $E = 0.1$ is too large.`,
      String.raw`This uses $E = \dfrac{1}{26}$, the term after the first omitted term.`,
      String.raw`This is centered on $S_{4} = 0.341$ with $E = \dfrac{1}{17}$. The partial sum used is $S_{3}$, and the interval is centered on it.`,
    ], answer: 0 },
  { id: "bc10r-a26", type: "mcq", skill: "u10", topic: "10.10", calc: false, difficulty: "moderate",
    question: String.raw`The series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{n^{2}+n}$ converges. By the alternating series error bound, what is the least number of terms $N$ for which the partial sum $S_{N}$ is guaranteed to be within $0.002$ of the sum?`,
    choices: [String.raw`$21$`, String.raw`$22$`, String.raw`$20$`, String.raw`$500$`],
    why: [
      String.raw`The error is at most the first omitted term, $\dfrac{1}{(N+1)(N+2)}$. The requirement is $(N+1)(N+2) > 500$. For $N = 21$ this is $22 \cdot 23 = 506$, and for $N = 20$ it is $21 \cdot 22 = 462$.`,
      String.raw`This requires the last term kept, $\dfrac{1}{N(N+1)}$, to be below $0.002$, which first holds at $N = 22$. The bound uses the first omitted term, so $N = 21$ is enough.`,
      String.raw`For $N = 20$ the first omitted term is $\dfrac{1}{21 \cdot 22} \approx 0.00216$, which is larger than $0.002$.`,
      String.raw`This sets $\dfrac{1}{N} = 0.002$, which treats the terms as $\dfrac{1}{n}$ and ignores the factor $n + 1$ in the denominator.`,
    ], answer: 0 },
  { id: "bc10r-a27", type: "mcq", skill: "u10", topic: "10.11", calc: false, difficulty: "easy",
    question: String.raw`The Taylor polynomial of degree $2$ for $f(x) = \sqrt{x}$ about $x = 4$ is used to approximate $\sqrt{4.4}$. What is the approximation?`,
    choices: [String.raw`$2.0975$`, String.raw`$2.095$`, String.raw`$2.1$`, String.raw`$2.1025$`],
    why: [
      String.raw`$f(4) = 2$, $f'(4) = \dfrac{1}{4}$, $f''(4) = -\dfrac{1}{32}$. So $P_{2}(4.4) = 2 + \dfrac{1}{4}(0.4) - \dfrac{1}{64}(0.4)^{2} = 2 + 0.1 - 0.0025 = 2.0975$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2!}$ in the quadratic term, using $-\dfrac{1}{32}(0.4)^{2} = -0.005$.`,
      String.raw`This is the linear approximation $P_{1}(4.4)$. The quadratic term is missing.`,
      String.raw`This adds the quadratic term. Since $f''(4) < 0$, the term is negative.`,
    ], answer: 0 },
  { id: "bc10r-a28", type: "mcq", skill: "u10", topic: "10.11", calc: false, difficulty: "moderate", set: "bc10r-as1",
    question: String.raw`The second-degree Taylor polynomial for $f$ about $x = 5$ is used to approximate $f(4.6)$. What is the approximation?`,
    choices: [String.raw`$0.04$`, String.raw`$1.64$`, String.raw`$-0.12$`, String.raw`$0.2$`],
    why: [
      String.raw`From the table, $f(5) = 1$, $f'(5) = 2$, and $f''(5) = -2$, and $x - 5 = -0.4$. So $P_{2}(4.6) = 1 + 2(-0.4) + \dfrac{-2}{2}(-0.4)^{2} = 1 - 0.8 - 0.16 = 0.04$.`,
      String.raw`This uses $x - 5 = 0.4$. Since $4.6 < 5$, $x - 5 = -0.4$, so the linear term is $-0.8$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2!}$ in the quadratic term, using $-2(0.4)^{2} = -0.32$.`,
      String.raw`This is the linear approximation, $1 - 0.8$. It omits the quadratic term.`,
    ], answer: 0 },
  { id: "bc10r-a29", type: "mcq", skill: "u10", topic: "10.11", calc: false, difficulty: "moderate",
    question: String.raw`The Maclaurin polynomial of degree $4$ for a function $f$ is $P_{4}(x) = 3 - 2x^{2} + \dfrac{1}{2}x^{4}$. Which of the following statements must be true?

I. $f'(0) = 0$
II. $f$ has a relative maximum at $x = 0$.
III. $f''(0) = -2$`,
    choices: [String.raw`I and II only`, String.raw`I only`, String.raw`I and III only`, String.raw`I, II, and III`],
    why: [
      String.raw`The coefficient of $x$ is $0$, so $f'(0) = 0$ (I). The coefficient of $x^{2}$ is $\dfrac{f''(0)}{2!} = -2$, so $f''(0) = -4 < 0$. With $f'(0) = 0$ and $f''(0) < 0$, $f$ has a relative maximum at $0$ (II). III is false.`,
      String.raw`The second derivative is $f''(0) = -4$, so II is also true.`,
      String.raw`The coefficient $-2$ equals $\dfrac{f''(0)}{2!}$, not $f''(0)$. Here $f''(0) = -4$.`,
      String.raw`III confuses the coefficient with the derivative. Since $\dfrac{f''(0)}{2} = -2$, $f''(0) = -4$.`,
    ], answer: 0 },
  { id: "bc10r-a30", type: "mcq", skill: "u10", topic: "10.12", calc: false, difficulty: "difficult",
    question: String.raw`The function $f$ has derivatives of all orders. On the interval $[0, 2]$, $f^{(4)}$ is increasing, with $f^{(4)}(0) = -6$ and $f^{(4)}(2) = 4$. The Taylor polynomial $P_{3}$ for $f$ about $x = 0$ is used to approximate $f(2)$. By the Lagrange error bound, which of the following is the smallest guaranteed bound that can be obtained from this information?`,
    choices: [String.raw`$4$`, String.raw`$\dfrac{8}{3}$`, String.raw`$96$`, String.raw`$2$`],
    why: [
      String.raw`Since $f^{(4)}$ increases from $-6$ to $4$, $\left|f^{(4)}(t)\right| \le 6$ on $[0, 2]$ (the largest absolute value occurs at the left end). The bound is $\dfrac{6}{4!}\,|2 - 0|^{4} = \dfrac{6 \cdot 16}{24} = 4$.`,
      String.raw`This uses $M = 4$, the value at the right end. The largest value of $\left|f^{(4)}\right|$ is $6$, at $x = 0$.`,
      String.raw`This leaves out the factor $\dfrac{1}{4!}$: $6 \cdot 2^{4} = 96$.`,
      String.raw`This uses $2^{3}$ instead of $2^{4}$: $\dfrac{6 \cdot 8}{24} = 2$. The power is $n + 1 = 4$.`,
    ], answer: 0 },
  { id: "bc10r-a31", type: "mcq", skill: "u10", topic: "10.12", calc: false, difficulty: "moderate",
    question: String.raw`The Taylor polynomial $P_{2}$ for $f(x) = \sqrt{x}$ about $x = 9$ is used to approximate $f(9.6)$. Which of the following is the Lagrange error bound, using the largest value of $\left|f'''(t)\right|$ on $[9, 9.6]$?`,
    choices: [String.raw`$\dfrac{1}{18000}$`, String.raw`$\dfrac{1}{600}$`, String.raw`$\dfrac{1}{3000}$`, String.raw`$\dfrac{1}{10800}$`],
    why: [
      String.raw`$f'''(x) = \dfrac{3}{8}x^{-5/2}$ is positive and decreasing, so its maximum on $[9, 9.6]$ is $f'''(9) = \dfrac{3}{8 \cdot 243} = \dfrac{1}{648}$. The bound is $\dfrac{1/648}{3!}(0.6)^{3} = \dfrac{0.216}{3888} = \dfrac{1}{18000}$.`,
      String.raw`This uses $\left|f''(9)\right| = \dfrac{1}{108}$ with $\dfrac{(0.6)^{2}}{2!}$. For $P_{2}$ the bound needs the third derivative.`,
      String.raw`This leaves out the factor $\dfrac{1}{3!}$.`,
      String.raw`This uses $(0.6)^{2}$ instead of $(0.6)^{3}$.`,
    ], answer: 0 },
  { id: "bc10r-a32", type: "mcq", skill: "u10", topic: "10.12", calc: true, difficulty: "difficult",
    question: String.raw`The Maclaurin polynomial $P_{4}(x) = 1 - \dfrac{x^{2}}{2} + \dfrac{x^{4}}{24}$ for $f(x) = \cos x$ is used to approximate $\cos 1$. Which of the following statements are true?

I. $\left|\cos 1 - P_{4}(1)\right| \le \dfrac{1}{120}$
II. $\left|\cos 1 - P_{4}(1)\right| \le \dfrac{1}{720}$
III. $\left|\cos 1 - P_{4}(1)\right| \le \dfrac{1}{6000}$`,
    choices: [String.raw`I and II only`, String.raw`I only`, String.raw`II and III only`, String.raw`I, II, and III`],
    why: [
      String.raw`$\left|\cos 1 - P_{4}(1)\right| \approx 0.00136$. The Lagrange bound with $\left|f^{(5)}\right| \le 1$ gives $\dfrac{1}{120}$ (I). Since $P_{4} = P_{5}$ for cosine, the bound with $\left|f^{(6)}\right| \le 1$ gives $\dfrac{1}{720} \approx 0.00139$ (II). III is false: $\dfrac{1}{6000} \approx 0.000167 < 0.00136$.`,
      String.raw`II is also true, because the degree-$5$ polynomial equals $P_{4}$ and $\left|f^{(6)}\right| \le 1$.`,
      String.raw`I is true. The bound $\dfrac{1}{120}$ comes from $\left|f^{(5)}\right| \le 1$ and is valid.`,
      String.raw`III is false. The actual error is about $0.00136$, which is larger than $\dfrac{1}{6000}$.`,
    ], answer: 0 },
  { id: "bc10r-a33", type: "mcq", skill: "u10", topic: "10.13", calc: false, difficulty: "moderate",
    question: String.raw`For which values of $x$ does the series $\displaystyle\sum_{n=0}^{\infty} \dfrac{(\ln x)^{n}}{3^{n}}$ converge?`,
    choices: [String.raw`$e^{-3} < x < e^{3}$`, String.raw`$-3 < x < 3$`, String.raw`$0 < x < e^{3}$`, String.raw`$e^{-1/3} < x < e^{1/3}$`],
    why: [
      String.raw`The series is geometric with ratio $r = \dfrac{\ln x}{3}$, so it converges when $|\ln x| < 3$, that is, $-3 < \ln x < 3$, so $e^{-3} < x < e^{3}$.`,
      String.raw`This solves $|x| < 3$. The condition is on $\ln x$, not on $x$.`,
      String.raw`This keeps only $\ln x < 3$. The ratio also needs $\ln x > -3$.`,
      String.raw`This solves $|3 \ln x| < 1$, which inverts the ratio. The ratio is $\dfrac{\ln x}{3}$.`,
    ], answer: 0 },
  { id: "bc10r-a34", type: "mcq", skill: "u10", topic: "10.13", calc: false, difficulty: "moderate",
    question: String.raw`For which values of $x$ does the power series $\displaystyle\sum_{n=1}^{\infty} n^{n}(x-2)^{n}$ converge?`,
    choices: [String.raw`Only $x = 2$`, String.raw`$|x - 2| < 1$`, String.raw`$|x - 2| < \dfrac{1}{e}$`, String.raw`All real $x$`],
    why: [
      String.raw`The ratio of consecutive terms has absolute value $\dfrac{(n+1)^{n+1}}{n^{n}}|x-2| = (n+1)\left(1 + \dfrac{1}{n}\right)^{n}|x-2| \to \infty$ for every $x \ne 2$. So the radius is $0$.`,
      String.raw`This takes the radius to be $1$. The factor $n^{n}$ grows far faster than a power of a constant.`,
      String.raw`This uses $\left(1 + \dfrac{1}{n}\right)^{n} \to e$ but drops the factor $n + 1$, which makes the ratio grow without bound.`,
      String.raw`This is the result for a factorial in the denominator. Here $n^{n}$ is in the numerator, so the terms grow.`,
    ], answer: 0 },
  { id: "bc10r-a35", type: "mcq", skill: "u10", topic: "10.13", calc: false, difficulty: "difficult",
    question: String.raw`The power series $\displaystyle\sum_{n=0}^{\infty} c_{n}(x-2)^{n}$ converges at $x = 5$ and diverges at $x = -3$. Which of the following must be true?

I. The series converges at $x = 0$.
II. The series diverges at $x = 8$.
III. The series converges at $x = -1$.`,
    choices: [String.raw`I and II only`, String.raw`I only`, String.raw`I and III only`, String.raw`I, II, and III`],
    why: [
      String.raw`Convergence at $x = 5$, which is $3$ from the center, gives radius $R \ge 3$. Divergence at $x = -3$, which is $5$ from the center, gives $R \le 5$. The point $x = 0$ is $2$ from the center, inside $R$, so it converges (I). The point $x = 8$ is $6$ from the center, outside $R$, so it diverges (II). The point $x = -1$ is exactly $3$ from the center; if $R = 3$ it is an endpoint, and convergence there is not determined (III).`,
      String.raw`II is also true: $x = 8$ is $6$ away from the center, and $R \le 5$.`,
      String.raw`At $x = -1$, the distance from the center is $3$, which may equal $R$. At an endpoint the series can diverge, even though it converges at the other point $x = 5$.`,
      String.raw`III is not guaranteed. The distance $3$ could be the radius, and endpoint behavior is not forced to be the same at both ends.`,
    ], answer: 0 },
  { id: "bc10r-a36", type: "mcq", skill: "u10", topic: "10.14", calc: false, difficulty: "difficult",
    question: String.raw`Let $f(x) = \cos x - e^{-x^{2}/2}$. What is the least positive integer $n$ for which $f^{(n)}(0) \ne 0$, and what is the value of $f^{(n)}(0)$?`,
    choices: [String.raw`$n = 4$, $f^{(4)}(0) = -2$`, String.raw`$n = 4$, $f^{(4)}(0) = -\dfrac{1}{12}$`, String.raw`$n = 6$, $f^{(6)}(0) = 14$`, String.raw`$n = 4$, $f^{(4)}(0) = 2$`],
    why: [
      String.raw`$\cos x = 1 - \dfrac{x^{2}}{2} + \dfrac{x^{4}}{24} - \cdots$ and $e^{-x^{2}/2} = 1 - \dfrac{x^{2}}{2} + \dfrac{x^{4}}{8} - \cdots$. The difference has no $x^{2}$ term; the first term is $\left(\dfrac{1}{24} - \dfrac{1}{8}\right)x^{4} = -\dfrac{x^{4}}{12}$. Then $f^{(4)}(0) = 4! \cdot \left(-\dfrac{1}{12}\right) = -2$.`,
      String.raw`$-\dfrac{1}{12}$ is the coefficient of $x^{4}$. The derivative is $4!$ times the coefficient.`,
      String.raw`This assumes the $x^{4}$ terms cancel as the $x^{2}$ terms do. They do not ($\dfrac{1}{24} \ne \dfrac{1}{8}$), so $f^{(4)}(0) \ne 0$.`,
      String.raw`The sign is reversed: this is $f^{(4)}(0)$ for $e^{-x^{2}/2} - \cos x$.`,
    ], answer: 0 },
  { id: "bc10r-a37", type: "mcq", skill: "u10", topic: "10.14", calc: false, difficulty: "moderate",
    question: String.raw`Which of the following functions have a Maclaurin series that contains only even powers of $x$?

I. $f(x) = x \sin x$
II. $g(x) = \sin x \cos x$
III. $h(x) = \cos(3x)$`,
    choices: [String.raw`I and III only`, String.raw`I only`, String.raw`II and III only`, String.raw`I, II, and III`],
    why: [
      String.raw`$x \sin x = x^{2} - \dfrac{x^{4}}{6} + \cdots$ and $\cos(3x) = 1 - \dfrac{9x^{2}}{2} + \cdots$ have only even powers. $\sin x \cos x = \dfrac{1}{2}\sin(2x) = x - \dfrac{2x^{3}}{3} + \cdots$ has only odd powers.`,
      String.raw`$\cos(3x)$ is also even: its series is $\sum \dfrac{(-1)^{n}(3x)^{2n}}{(2n)!}$.`,
      String.raw`$\sin x \cos x = \dfrac{1}{2}\sin(2x)$ is an odd function. Its series has only odd powers.`,
      String.raw`$\sin x \cos x = \dfrac{1}{2}\sin(2x)$, which has only odd powers, so II does not qualify.`,
    ], answer: 0 },
  { id: "bc10r-a38", type: "mcq", skill: "u10", topic: "10.14", calc: true, difficulty: "moderate",
    question: String.raw`The Maclaurin polynomial $P_{3}(x) = x - \dfrac{x^{3}}{6}$ is used to approximate $\sin x$ for $x \ge 0$. What is the greatest value of $x$ for which $\left|\sin x - P_{3}(x)\right| \le 0.005$?`,
    choices: [String.raw`$0.906$`, String.raw`$0.903$`, String.raw`$0.311$`, String.raw`$0.589$`],
    why: [
      String.raw`For $x \ge 0$, $\sin x - P_{3}(x)$ is increasing, since its derivative $\cos x - 1 + \dfrac{x^{2}}{2} \ge 0$. Solving $\sin x - x + \dfrac{x^{3}}{6} = 0.005$ on a calculator gives $x \approx 0.906$.`,
      String.raw`This solves $\dfrac{x^{5}}{120} = 0.005$, the Lagrange bound with $M = 1$. That bound is only an overestimate of the error, so it gives a smaller $x$, not the greatest one.`,
      String.raw`This solves $\dfrac{x^{3}}{6} = 0.005$, which treats the whole cubic term as the error.`,
      String.raw`This solves $\dfrac{x^{4}}{24} = 0.005$, using the fourth power in the error term.`,
    ], answer: 0 },
  { id: "bc10r-a39", type: "mcq", skill: "u10", topic: "10.14", calc: false, difficulty: "moderate",
    question: String.raw`What is the sum of the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{2^{n}}{n!}$?`,
    choices: [String.raw`$e^{2} - 1$`, String.raw`$e^{2}$`, String.raw`$e^{2} - 2$`, String.raw`$2e - 1$`],
    why: [
      String.raw`$e^{x} = \displaystyle\sum_{n=0}^{\infty} \dfrac{x^{n}}{n!}$, so $e^{2} = 1 + \displaystyle\sum_{n=1}^{\infty} \dfrac{2^{n}}{n!}$. Hence the sum from $n = 1$ is $e^{2} - 1$.`,
      String.raw`This is the sum from $n = 0$. The $n = 0$ term, $1$, is not part of this series.`,
      String.raw`This subtracts the $n = 1$ term, $2$, in place of the $n = 0$ term, $1$.`,
      String.raw`This evaluates the series at the wrong input: $e^{x}$ at $x = 2$ is $e^{2}$, not $2e$.`,
    ], answer: 0 },
  { id: "bc10r-a40", type: "mcq", skill: "u10", topic: "10.15", calc: false, difficulty: "moderate",
    question: String.raw`Let $F(x) = \displaystyle\int_{0}^{x} e^{-t^{3}}\,dt$. What is the coefficient of $x^{7}$ in the Maclaurin series for $F$?`,
    choices: [String.raw`$\dfrac{1}{14}$`, String.raw`$\dfrac{1}{7}$`, String.raw`$\dfrac{1}{42}$`, String.raw`$\dfrac{1}{2}$`],
    why: [
      String.raw`$e^{-t^{3}} = 1 - t^{3} + \dfrac{t^{6}}{2!} - \cdots$. Integrating from $0$ to $x$, the term $\dfrac{t^{6}}{2}$ becomes $\dfrac{x^{7}}{2 \cdot 7} = \dfrac{x^{7}}{14}$.`,
      String.raw`This leaves out the factor $\dfrac{1}{2!}$ in the $t^{6}$ term.`,
      String.raw`This uses $3!$ in place of $2!$: the $t^{6}$ term of $e^{u}$ with $u = -t^{3}$ has $\dfrac{u^{2}}{2!}$.`,
      String.raw`This is the coefficient of $t^{6}$ in the series for $e^{-t^{3}}$. Integration divides it by $7$.`,
    ], answer: 0 },
  { id: "bc10r-a41", type: "mcq", skill: "u10", topic: "10.15", calc: false, difficulty: "moderate",
    question: String.raw`What is the sum of the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{n}{3^{n}}$?`,
    choices: [String.raw`$\dfrac{3}{4}$`, String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{9}{4}$`, String.raw`$\dfrac{3}{2}$`],
    why: [
      String.raw`Differentiating $\displaystyle\sum_{n=0}^{\infty} x^{n} = \dfrac{1}{1-x}$ and multiplying by $x$ gives $\displaystyle\sum_{n=1}^{\infty} nx^{n} = \dfrac{x}{(1-x)^{2}}$ for $|x| < 1$. At $x = \dfrac{1}{3}$ this is $\dfrac{1/3}{(2/3)^{2}} = \dfrac{3}{4}$.`,
      String.raw`This is the geometric sum $\displaystyle\sum_{n=1}^{\infty}\left(\dfrac{1}{3}\right)^{n} = \dfrac{1/3}{2/3}$. The factor $n$ is ignored.`,
      String.raw`This is $\dfrac{1}{(1-x)^{2}}$ at $x = \dfrac{1}{3}$. It drops the factor $x$.`,
      String.raw`This is $\dfrac{1}{1-x}$ at $x = \dfrac{1}{3}$, the sum of the geometric series starting at $n = 0$.`,
    ], answer: 0 },
];
