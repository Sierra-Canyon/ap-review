// 3.3 Mathematical expressions.
export default {
  id: "u1-math", topic: "3.3", title: "Mathematical expressions", minutes: 25, taught: "2027-01-27",
  goals: ["Evaluate expressions with + - * / and MOD in the right order", "Use MOD to find a remainder, an even number, or the last digit", "Explain what a sequence of steps does with numbers"],
  blocks: [
    { type: "text", md: "AP pseudocode has the arithmetic you know from C#: `+`, `-`, `*`, and `/`, plus **MOD** for the remainder.\n\nTwo differences from C# matter on the exam:\n\n- `/` always divides exactly. `7 / 2` is 3.5 on the exam, not 3 as with C# integers.\n- The remainder is written `a MOD b`, not `a % b`. `17 MOD 5` is 2, because 17 is 3 fives with 2 left over." },
    { type: "pseudo", code: "DISPLAY(7 / 2)\nDISPLAY(17 MOD 5)\nDISPLAY(20 MOD 4)\nDISPLAY(3 MOD 8)", note: "3 MOD 8 is 3: 8 goes into 3 zero times, with 3 left over." },
    { type: "text", md: "## Order of operations\n\nMOD has the same priority as `*` and `/`. They go first, left to right, then `+` and `-`. Parentheses change the order.\n\n| Expression | Work | Value |\n| --- | --- | --- |\n| `2 + 3 * 4` | 3 * 4 first | 14 |\n| `(2 + 3) * 4` | parentheses first | 20 |\n| `10 - 7 MOD 4` | 7 MOD 4 is 3 | 7 |\n| `12 / 4 * 3` | left to right | 9 |" },
    { type: "text", md: "## What MOD is used for\n\n- **Even or odd:** `n MOD 2` is 0 when n is even and 1 when n is odd.\n- **Divides evenly:** `a MOD b = 0` is true when b divides a.\n- **Last digit:** `n MOD 10` is the ones digit of a whole number.\n- **Wrapping around:** `(day + 1) MOD 7` cycles 0, 1, ..., 6, 0, 1, ..." },
    { type: "pseudo", code: "turn ← 5\nturn ← (turn + 1) MOD 6\nDISPLAY(turn)\nturn ← (turn + 1) MOD 6\nDISPLAY(turn)", note: "After 5 comes 0: the turn counter wraps around a table of six players." },
    { type: "note", kind: "trap", md: "`a MOD b` is the remainder, not the quotient. `14 MOD 4` is 2, not 3. If you see 3, you divided instead." },
    { type: "ap", md: "Expect a few questions where an expression mixes MOD with + or *, and questions that ask which expression is true exactly when a number is even, or a multiple of something." },
    { type: "summary", items: ["`/` divides exactly: `7 / 2` is 3.5.", "`a MOD b` is the remainder when a is divided by b.", "`*`, `/`, and MOD go before `+` and `-`; parentheses go first.", "`n MOD 2 = 0` is true for even n.", "`n MOD 10` is the last digit of a whole number n."] },
  ],
  practice: [
    { id: "u1m-01", type: "out", q: "What is displayed?", code: "DISPLAY(23 MOD 5)", answer: "3", why: "23 is 4 fives (20) with 3 left over." },
    { id: "u1m-02", type: "out", q: "What is displayed?", code: "DISPLAY(4 + 6 * 2)", answer: "16", why: "6 * 2 is 12 first, then 4 + 12 is 16." },
    { id: "u1m-03", type: "mcq", q: "Which expression is true exactly when the whole number n is odd?", choices: ["n MOD 2 = 1", "n MOD 2 = 0", "n / 2 = 1", "n MOD 1 = 2"], mono: true, answer: 0, why: ["An odd number leaves a remainder of 1 when divided by 2.", "This is true when n is even.", "n / 2 is 1 only when n is 2.", "Any whole number MOD 1 is 0, never 2."] },
    { id: "u1m-04", type: "out", q: "What is displayed?", code: "x ← 17\ny ← x MOD 6\nDISPLAY(x - y)", answer: "12", why: "17 MOD 6 is 5, and 17 minus 5 is 12." },
    { id: "u1m-05", type: "mcq", q: "What is displayed?", code: "DISPLAY(9 / 2)", choices: ["4.5", "4", "1", "5"], answer: 0, why: ["On the exam, / divides exactly.", "That is C# integer division. AP pseudocode keeps the .5.", "1 is 9 MOD 2, the remainder.", "The exam does not round."] },
    { id: "u1m-06", type: "out", q: "What is displayed?", code: "a ← 3\nb ← (a + 5) MOD 3\nDISPLAY(b)", answer: "2", why: "a + 5 is 8 first, because of the parentheses. 8 MOD 3 is 2." },
    { id: "u1m-07", type: "mcq", q: "A program stores a whole number in n. Which expression is the ones digit of n?", choices: ["n MOD 10", "n / 10", "n MOD 1", "10 MOD n"], mono: true, answer: 0, why: ["Dividing by 10 leaves the ones digit as the remainder: 457 MOD 10 is 7.", "457 / 10 is 45.7, not the ones digit.", "Any whole number MOD 1 is 0.", "10 MOD 457 is 10."] },
    { id: "u1m-08", type: "out", q: "What is displayed?", code: "DISPLAY(20 - 8 MOD 5 * 2)", answer: "14", why: "8 MOD 5 is 3, then 3 * 2 is 6, then 20 minus 6 is 14. MOD and * go left to right before -." },
    { id: "u1m-09", type: "mcq", q: "What is displayed?", code: "hour ← 22\nhour ← (hour + 5) MOD 24\nDISPLAY(hour)", choices: ["3", "27", "1", "22"], answer: 0, why: ["22 + 5 is 27, and 27 MOD 24 is 3: five hours after 10 PM is 3 AM.", "27 is before the MOD. The MOD wraps it past 24.", "27 / 24 is about 1.1; MOD keeps the remainder, 3.", "The second line changes hour."] },
    { id: "u1m-10", type: "out", q: "What is displayed?", code: "p ← 10\nq ← 4\nDISPLAY(p / q)\nDISPLAY(p MOD q)", answer: "2.5 2", why: "10 / 4 is 2.5 exactly. 10 MOD 4 is 2, because 4 goes in twice with 2 left over." },
  ],
};
