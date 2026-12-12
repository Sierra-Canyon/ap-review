// 3.5 Boolean expressions.
export default {
  id: "u1-bool", topic: "3.5", title: "Boolean expressions", minutes: 25, taught: "2027-01-28",
  goals: ["Evaluate comparisons with = ≠ < > ≤ ≥", "Evaluate NOT, AND, and OR, including combinations", "Pick values that make a Boolean expression true or false"],
  blocks: [
    { type: "text", md: "A **Boolean** value is `true` or `false`. Comparisons make Boolean values:\n\n| AP pseudocode | C# | Means |\n| --- | --- | --- |\n| `a = b` | `a == b` | equal |\n| `a ≠ b` | `a != b` | not equal |\n| `a < b`, `a > b` | same | less, greater |\n| `a ≤ b`, `a ≥ b` | `a <= b`, `a >= b` | at most, at least |\n\nOn the exam, a single `=` compares. It never assigns; the arrow assigns." },
    { type: "pseudo", code: "health ← 4\nDISPLAY(health = 4)\nDISPLAY(health ≠ 4)\nDISPLAY(health ≥ 5)", note: "Type != for ≠ and >= for ≥ on a keyboard." },
    { type: "text", md: "## NOT, AND, OR\n\n- `NOT x` is true when x is false.\n- `x AND y` is true only when both are true.\n- `x OR y` is true when at least one is true.\n\nNOT goes first, then AND, then OR, like C#'s `!`, `&&`, `||`. When in doubt, the exam adds parentheses." },
    { type: "pseudo", code: "hasKey ← true\nhealth ← 3\nDISPLAY(hasKey AND health > 5)\nDISPLAY(hasKey OR health > 5)\nDISPLAY(NOT (health > 5))", note: "Change health to 8 and predict all three lines before you run it." },
    { type: "text", md: "## Picking values\n\nMany questions ask for values that make an expression true, or false. For `x > 3 AND x < 8`, try a value inside the range (5: true), one on the edge (8: false, because 8 < 8 is false), and one outside (2: false)." },
    { type: "note", kind: "trap", md: "`NOT (a AND b)` is not the same as `NOT a AND NOT b`. When a is true and b is false, the first is true and the second is false. To flip an AND, flip each part **and** change AND to OR." },
    { type: "ap", md: "This topic shows up inside conditionals and loops all through the exam, and in the written response that asks for a Boolean expression and values that make it false (2025 Set 2, 2(a) on your Create Task)." },
    { type: "summary", items: ["Comparisons give true or false; `=` compares and `←` assigns.", "`AND` is true only when both sides are true.", "`OR` is true when at least one side is true.", "`NOT` flips true and false.", "Test values on the edges of a comparison: 8 < 8 is false."] },
  ],
  practice: [
    { id: "u1b-01", type: "out", q: "What is displayed?", code: "x ← 7\nDISPLAY(x > 3 AND x < 7)", answer: "false", why: "7 > 3 is true, but 7 < 7 is false, and AND needs both." },
    { id: "u1b-02", type: "out", q: "What is displayed?", code: "a ← 2\nb ← 9\nDISPLAY(a = 3 OR b = 9)", answer: "true", why: "a = 3 is false, but b = 9 is true, and OR needs only one." },
    { id: "u1b-03", type: "mcq", q: "For which value of n is (n ≥ 10) AND (n MOD 2 = 1) true?", choices: ["11", "10", "9", "12"], answer: 0, why: ["11 is at least 10, and 11 MOD 2 is 1.", "10 is even: 10 MOD 2 is 0.", "9 is less than 10.", "12 is even."] },
    { id: "u1b-04", type: "out", q: "What is displayed?", code: "door ← false\nDISPLAY(NOT door)", answer: "true", why: "NOT flips false to true." },
    { id: "u1b-05", type: "mcq", q: "Which expression is true exactly when health is between 1 and 10, including 1 and 10?", choices: ["health ≥ 1 AND health ≤ 10", "health ≥ 1 OR health ≤ 10", "health > 1 AND health < 10", "NOT (health ≥ 1)"], mono: true, answer: 0, why: ["Both ends are included with ≥ and ≤, and AND requires both.", "With OR, every number is at least 1 or at most 10, so this is always true.", "This leaves out 1 and 10.", "This is true for numbers below 1."] },
    { id: "u1b-06", type: "out", q: "What is displayed?", code: "p ← true\nq ← false\nDISPLAY(NOT p OR q)", answer: "false", why: "NOT p is false, and q is false, so the OR is false." },
    { id: "u1b-07", type: "mcq", q: "Which expression has the same value as NOT (x > 5 AND y > 5) for every x and y?", choices: ["x ≤ 5 OR y ≤ 5", "x ≤ 5 AND y ≤ 5", "x < 5 OR y < 5", "NOT x > 5 AND y > 5"], mono: true, answer: 0, why: ["Flip each comparison and change AND to OR.", "When x is 9 and y is 2, the original is true and this is false.", "x < 5 leaves out x = 5, where the original is true.", "Here NOT applies only to the first part."] },
    { id: "u1b-08", type: "out", q: "What is displayed?", code: "gold ← 15\ncost ← 15\nDISPLAY(gold ≥ cost)\nDISPLAY(gold > cost)", answer: "true false", why: "15 ≥ 15 is true; 15 > 15 is false." },
    { id: "u1b-09", type: "mcq", q: "What is displayed?", code: "a ← 4\nb ← 6\nDISPLAY((a + b = 10) AND NOT (a = b))", choices: ["true", "false", "10", "an error"], answer: 0, why: ["a + b is 10, so the first part is true; a = b is false, so NOT makes it true.", "Both parts are true.", "The expression is a comparison, so it gives true or false.", "Comparing numbers and using NOT on a Boolean is allowed."] },
    { id: "u1b-10", type: "out", q: "What is displayed?", code: "x ← 0\nDISPLAY(x ≠ 0 OR x = 0)", answer: "true", why: "Every value is either not 0 or 0, so this OR is always true." },
  ],
};
