// AP CSA cumulative review quiz, Units 1 and 2 (12/2): 20 multiple choice, no free response.
// In every mcq the key is written first and answer is 0 (the site shuffles).
// Settings: a clock tower, a prize split, a lamp shop, a battery pack, stargazing, a fruit list, a speeding fine, a climbing gym.

const GROUP = "Cumulative review";
const DATE = "2026-12-02";

// Builds a verify case from the item's code with one change, so each wrong choice shows the mistake that makes it.
const mut = (code, from, to, out) => {
  if (!code.includes(from)) throw new Error("mutation target missing: " + from);
  return { run: code.replace(from, to), out };
};

// ---------- classes the items call ----------

const RENTAL = `class Tariff
{
    public static int adjust(int hours, int deposit)
    {
        int extra = hours * 2;
        deposit = deposit + extra;
        return deposit - hours;
    }
}`;

const LAMP = `class Lamp
{
    private int level;

    public Lamp(int start)
    {
        level = start;
    }

    public void dim(int n)
    {
        level = level - n;
    }

    public int getLevel()
    {
        return level;
    }
}`;

const BATTERY = `class Battery
{
    private int charge;

    public Battery(int start)
    {
        charge = start;
    }

    public void use(int n)
    {
        charge = charge - n;
    }

    public void recharge()
    {
        charge = 100;
    }

    public int getCharge()
    {
        return charge;
    }
}`;

const CHECKER = `class Checker
{
    public static boolean check(String tag, boolean v)
    {
        System.out.print(tag);
        return v;
    }
}`;

// ---------- code blocks shared by an item and its verify cases ----------

const C01 = `String label = "T";
int floors = 6;
int steps = 14;
System.out.println(label + floors + steps + " " + floors * steps);`;

const C02 = `int total = 7;
int people = 2;
double each = total / people;
double exact = (double) total / people;
int whole = (int) exact * people;
System.out.println(each + " " + exact + " " + whole);`;

const C03 = `int pages = 40;
pages += 5;
pages -= 3 * 2;
pages %= 7;
pages *= 2 + 1;
System.out.println(pages);`;

const C04 = `int hours = 3;
int deposit = 4;
int cost = Tariff.adjust(deposit, hours);
System.out.println(hours + " " + deposit + " " + cost);`;

const C06 = `Lamp a = new Lamp(10);
Lamp b = a;
Lamp c = new Lamp(10);
b.dim(4);
c.dim(3);
b = c;
b.dim(2);
System.out.println(a.getLevel() + " " + b.getLevel() + " " + c.getLevel());`;

const C07 = `Battery b = new Battery(60);
b.use(25);
b.use(50);
int first = b.getCharge();
b.recharge();
b.use(first);
System.out.println(first + " " + b.getCharge());`;

const C08 = `String word = "stargazing";
String a = word.substring(4, 7);
String b = word.substring(7);
System.out.println(a + "-" + b + "-" + word.substring(0, 1));`;

const C09 = `String line = "mango|kiwi|plum";
int bar = line.indexOf("|");
String first = line.substring(0, bar);
String rest = line.substring(bar + 1);
int next = rest.indexOf("|");
System.out.println(first + " " + next + " " + rest.indexOf("x") + " " + rest.substring(next + 1));`;

const C10 = `String a = "plum";
String b = "pl";
b = b + "um";
String c = a;
System.out.println((a == b) + " " + a.equals(b) + " " + (a == c) + " " + (a.compareTo("pear") > 0));`;

const C11 = `int sets = 14;
int size = 4;
boolean full = sets % size == 0;
boolean most = sets / size > 3;
boolean odd = !(sets % 2 == 1);
System.out.println(full + " " + most + " " + odd);`;

const C12 = `int speed = 55;
int fine = 0;
if (speed > 50)
{
    fine += 40;
    speed -= 10;
}
if (speed > 50)
{
    fine += 80;
}
else if (speed > 40)
{
    fine += 20;
}
else
{
    fine += 5;
}
if (speed % 5 == 0)
{
    fine++;
}
System.out.println(fine + " " + speed);`;

const C13 = (cond) => `if (${cond})
{
    System.out.print("X");
}
else
{
    System.out.print("Y");
}`;
const C13K = `Checker.check("A", false) && Checker.check("B", true) || Checker.check("C", true) && Checker.check("D", false)`;

const C15 = `int n = 100;
int steps = 0;
while (n > 3)
{
    n = n / 3;
    steps++;
}
System.out.println(steps + " " + n);`;

const C16 = `int total = 0;
for (int i = 3; i < 15; i += 4)
{
    total += i;
    System.out.print(total + " ");
}`;

const C18 = `String s = "bookkeeper";
int pairs = 0;
for (int i = 0; i < s.length() - 1; i++)
{
    if (s.substring(i, i + 1).equals(s.substring(i + 1, i + 2)))
    {
        pairs++;
    }
}
System.out.println(pairs);`;

const C19 = `for (int r = 1; r <= 4; r++)
{
    for (int c = 1; c <= r; c++)
    {
        if ((r + c) % 2 == 0)
        {
            System.out.print("#");
        }
        else
        {
            System.out.print(".");
        }
    }
    System.out.println();
}`;

const C20 = `int count = 0;
for (int i = 1; i < 50; i = i * 2)
{
    for (int j = 0; j < i; j++)
    {
        count++;
    }
}
System.out.println(count);`;

const SEG17 = (loop) => `int sum = 0;
${loop}
System.out.println(sum);`;
const S17A = `for (int i = 1; i <= 50; i++)
{
    if (i % 3 == 0 || i % 5 == 0)
    {
        sum += i;
    }
}`;
const S17B = `for (int i = 1; i <= 50; i++)
{
    if (i % 3 == 0 && i % 5 == 0)
    {
        sum += i;
    }
}`;
const S17C = `for (int i = 1; i < 50; i++)
{
    if (i % 3 == 0 || i % 5 == 0)
    {
        sum += i;
    }
}`;
const S17D = `for (int i = 1; i <= 50; i++)
{
    if (i % 3 == 0)
    {
        sum += i;
    }
    if (i % 5 == 0)
    {
        sum += i;
    }
}`;

const T14 = (alt) => `int same = 0;
for (int age = 20; age <= 30; age++)
{
    for (int k = 0; k < 2; k++)
    {
        boolean hasCard = k == 0;
        boolean refused = !(age >= 25 && hasCard);
        boolean alt = ${alt};
        if (refused == alt)
        {
            same++;
        }
    }
}
System.out.println(same == 22);`;

const items = [
  { id: "cr1-01", skill: "types", type: "mcq", topic: "1.3",
    stem: "A clock tower has 6 floors with 14 steps on each floor. Consider the following code segment.",
    code: C01,
    question: "What is printed as a result of executing the code segment?",
    choices: ["T614 84", "T20 84", "T614 20", "T614 614"], mono: true,
    why: [
      "`+` works left to right. `label` is a String, so `floors` and `steps` are each joined on as text, giving `T614`. In the last part, `*` happens before `+`, so `84` is joined on.",
      "`label + floors + steps` has no parentheses, so 6 and 14 are not added first. Each one is joined to the String as text.",
      "`*` is not changed to `+`. `floors * steps` is the number 84, and it is calculated before it is joined to the String.",
      "`*` has higher precedence than `+`, so `floors * steps` is calculated first and gives 84. It is not joined as the text 6 and 14.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C01, out: "T614 84" },
      mut(C01, "label + floors + steps", "label + (floors + steps)", "T20 84"),
      mut(C01, "floors * steps)", "(floors + steps))", "T614 20"),
      mut(C01, "floors * steps)", "floors + \"\" + steps)", "T614 614"),
    ] } },

  { id: "cr1-02", skill: "arith", type: "mcq", topic: "1.5",
    stem: "Seven prizes are shared among 2 people. Consider the following code segment.",
    code: C02,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3.0 3.5 6", "3.5 3.5 7", "3.0 3.5 7", "3 3.5 6"], mono: true,
    why: [
      "`total / people` divides two ints, so `each` is 3 and is stored as 3.0. In `exact` the cast comes first, so the division keeps 3.5. In `whole`, the cast applies to `exact` only, so `(int) exact` is 3, and 3 * 2 is 6.",
      "Storing the result in a double does not bring back the fraction. `total / people` is an int division, so it is already 3 before it is stored.",
      "The cast in `(int) exact * people` is done before the multiplication. It turns 3.5 into 3, and then 3 * 2 is 6. To get 7 the product would need parentheses: `(int) (exact * people)`.",
      "`each` is a double variable, so it prints with a decimal point, as `3.0`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C02, out: "3.0 3.5 6" },
      mut(C02, "double each = total / people;", "double each = (double) total / people;", "3.5 3.5 6"),
      mut(C02, "(int) exact * people", "(int) (exact * people)", "3.0 3.5 7"),
      mut(C02, "double each = total / people;", "int each = total / people;", "3 3.5 6"),
      mut(mut(C02, "double each = total / people;", "double each = (double) total / people;", "").run, "(int) exact * people", "(int) (exact * people)", "3.5 3.5 7"),
    ] } },

  { id: "cr1-03", skill: "arith", type: "mcq", topic: "1.6",
    stem: "Consider the following code segment.",
    code: C03,
    question: "What is printed as a result of executing the code segment?",
    choices: ["12", "9", "117", "15"], mono: true,
    why: [
      "Each line uses the current value: 40 + 5 is 45, then `3 * 2` is 6 so `45 - 6` is 39, then `39 % 7` is 4, and `pages *= 2 + 1` multiplies by the whole right side, 3, giving 12.",
      "`pages *= 2 + 1` multiplies by `2 + 1`, which is 3. It is not `pages * 2 + 1`, which would give 9.",
      "`%=` is not skipped. `39 % 7` is 4, so the last line starts from 4, not 39.",
      "`%=` keeps the remainder, 4. It is not the same as `/=`, which would give 5 and then 15.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C03, out: "12" },
      mut(C03, "pages *= 2 + 1;", "pages = pages * 2 + 1;", "9"),
      mut(C03, "pages %= 7;", "", "117"),
      mut(C03, "pages %= 7;", "pages /= 7;", "15"),
    ] } },

  { id: "cr1-04", skill: "objects", type: "mcq", topic: "1.10",
    stem: "The `Tariff` class has a static method `int adjust(int hours, int deposit)`. Consider the following code segment.",
    classes: RENTAL,
    code: C04,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3 4 7", "3 11 7", "3 4 11", "4 3 7"], mono: true,
    why: [
      "The call is `Tariff.adjust(4, 3)`, because the arguments go in order: `hours` is 4 and `deposit` is 3. Then `extra` is 8, the parameter `deposit` becomes 11, and the method returns 11 - 4, which is 7. The variables `hours` and `deposit` in the code segment are not changed.",
      "Changing the parameter `deposit` inside the method changes only its own copy. The variable `deposit` in the code segment stays 4.",
      "The method returns `deposit - hours`, not `deposit`. With the parameters 11 and 4, that is 7.",
      "Nothing in the code segment swaps `hours` and `deposit`. They keep the values 3 and 4.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C04, out: "3 4 7" },
      { run: "int hours = 3;\nint deposit = 4;\nint cost = Tariff.adjust(deposit, hours);\ndeposit = 11;\nSystem.out.println(hours + \" \" + deposit + \" \" + cost);", out: "3 11 7" },
      { run: "int hours = 3;\nint deposit = 4;\nint cost = 4 + 3 * 2 + 1;\nSystem.out.println(hours + \" \" + deposit + \" \" + cost);", out: "3 4 11" },
      { run: "int hours = 3;\nint deposit = 4;\nint cost = Tariff.adjust(deposit, hours);\nint t = hours;\nhours = deposit;\ndeposit = t;\nSystem.out.println(hours + \" \" + deposit + \" \" + cost);", out: "4 3 7" },
    ] } },

  { id: "cr1-05", skill: "objects", type: "mcq", topic: "1.11",
    stem: "A game needs the variable `slot` to hold a random integer from 5 to 14, inclusive, with every value equally likely.",
    question: "Which of the following statements does this?",
    choices: [
      "int slot = (int) (Math.random() * 10) + 5;",
      "int slot = (int) (Math.random() * 14) + 5;",
      "int slot = (int) (Math.random() * 9) + 5;",
      "int slot = (int) Math.random() * 10 + 5;",
    ], mono: true,
    why: [
      "`Math.random()` is from 0.0 up to but not including 1.0. Times 10 it is from 0.0 up to 10.0, the cast gives 0 to 9, and adding 5 gives 5 to 14.",
      "Multiplying by 14 gives 0 to 13, and adding 5 gives 5 to 18. The multiplier is the number of values, 10, not the largest value.",
      "Multiplying by 9 gives 0 to 8, so the result is 5 to 13 and 14 never appears.",
      "The cast applies to `Math.random()` only, and `(int) Math.random()` is always 0. The result is always 5.",
    ],
    answer: 0,
    verify: { cases: ["(int) (Math.random() * 10) + 5", "(int) (Math.random() * 14) + 5", "(int) (Math.random() * 9) + 5", "(int) Math.random() * 10 + 5"].map((e, k) => ({
      run: `int lo = 100;\nint hi = -100;\nfor (int t = 0; t < 200000; t++)\n{\n    int slot = ${e};\n    lo = Math.min(lo, slot);\n    hi = Math.max(hi, slot);\n}\nSystem.out.println(lo + " " + hi);`,
      out: ["5 14", "5 18", "5 13", "5 5"][k] })) } },

  { id: "cr1-06", skill: "objects", type: "mcq", topic: "1.13",
    stem: "A shop sells lamps. The `Lamp` class has a constructor `Lamp(int start)`, a method `void dim(int n)` that lowers the brightness level by `n`, and a method `int getLevel()`. Consider the following code segment.",
    classes: LAMP,
    code: C06,
    question: "What is printed as a result of executing the code segment?",
    choices: ["6 5 5", "6 5 7", "10 5 5", "4 4 7"], mono: true,
    why: [
      "`b = a` makes `b` another name for the first lamp, so `b.dim(4)` makes it 6. `c.dim(3)` makes the second lamp 7. Then `b = c` points `b` at the second lamp, so `b.dim(2)` makes that lamp 5, and `b` and `c` both show 5. The first lamp stays at 6.",
      "`b = c` copies a reference, not a new lamp. `b` and `c` refer to the same object, so `c` shows 5 too, not 7.",
      "`Lamp b = a;` does not create a new lamp. `b` and `a` are the same object, so the first `b.dim(4)` lowers `a` to 6.",
      "`b = c` changes which lamp `b` refers to, so `b.dim(2)` affects the second lamp. The first lamp is not lowered again.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C06, out: "6 5 5" },
      mut(C06, "b = c;\nb.dim(2);", "b = new Lamp(c.getLevel());\nb.dim(2);", "6 5 7"),
      mut(C06, "Lamp b = a;", "Lamp b = new Lamp(10);", "10 5 5"),
      mut(C06, "b = c;\n", "", "4 4 7"),
    ] } },

  { id: "cr1-07", skill: "objects", type: "mcq", topic: "1.14",
    stem: "The `Battery` class has a constructor `Battery(int start)`, methods `void use(int n)`, which lowers the charge by `n`, `void recharge()`, which sets the charge to 100, and `int getCharge()`. Consider the following code segment.",
    classes: BATTERY,
    code: C07,
    question: "What is printed as a result of executing the code segment?",
    choices: ["-15 115", "-15 85", "0 100", "-15 100"], mono: true,
    why: [
      "The charge goes 60, then 35, then -15, and `first` stores -15. After `recharge()` it is 100, and `use(-15)` takes away -15, which adds 15, giving 115.",
      "`use(first)` subtracts the value of `first`. Subtracting -15 is the same as adding 15, so the charge goes up to 115, not down to 85.",
      "`use` does not stop at 0. It simply subtracts, so the charge reaches -15, and `first` is -15.",
      "The last call `b.use(first)` still runs after `recharge()`, and it changes the charge from 100 to 115.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C07, out: "-15 115" },
      mut(C07, "b.use(first);", "b.use(Math.abs(first));", "-15 85"),
      mut(C07, "int first = b.getCharge();", "int first = Math.max(0, b.getCharge());", "0 100"),
      mut(C07, "b.use(first);\n", "", "-15 100"),
    ] } },

  { id: "cr1-08", skill: "objects", type: "mcq", topic: "1.15",
    stem: "Consider the following code segment.",
    code: C08,
    question: "What is printed as a result of executing the code segment?",
    choices: ["gaz-ing-s", "gazi-ing-s", "rga-zing-s", "gaz-ng-s"], mono: true,
    why: [
      "The characters of `stargazing` are numbered from 0: s0 t1 a2 r3 g4 a5 z6 i7 n8 g9. `substring(4, 7)` is the characters at 4, 5, and 6, which is `gaz`. `substring(7)` is everything from 7 on, `ing`, and `substring(0, 1)` is `s`.",
      "The end index of `substring` is not included. `substring(4, 7)` stops before position 7, so the `i` is not part of it.",
      "This counts the characters from 1. Java counts from 0, so position 4 is the first `g`, not the `r`.",
      "`substring(7)` starts at position 7, the `i`. Starting at 8 would skip it and give `ng`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C08, out: "gaz-ing-s" },
      mut(C08, "substring(4, 7)", "substring(4, 8)", "gazi-ing-s"),
      mut(mut(C08, "substring(4, 7)", "substring(3, 6)", "").run, "substring(7)", "substring(6)", "rga-zing-s"),
      mut(C08, "substring(7)", "substring(8)", "gaz-ng-s"),
    ] } },

  { id: "cr1-09", skill: "objects", type: "mcq", topic: "1.15",
    stem: "Consider the following code segment.",
    code: C09,
    question: "What is printed as a result of executing the code segment?",
    choices: ["mango 4 -1 plum", "mango 4 0 plum", "mango 4 -1 |plum", "mango 5 -1 plum"], mono: true,
    why: [
      "`indexOf(\"|\")` is 5, so `first` is `mango` and `rest` is `kiwi|plum`. In `rest`, the bar is at position 4, `indexOf(\"x\")` finds nothing and returns -1, and `substring(5)` is `plum`.",
      "When the text is not found, `indexOf` returns -1, not 0. A 0 would mean the text starts at the first character.",
      "`rest.substring(next)` would start at the bar. `next + 1` starts after it, so the bar is not part of the result.",
      "`indexOf` counts positions from 0, so the bar in `kiwi|plum` is at position 4, not 5.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C09, out: "mango 4 -1 plum" },
      mut(C09, "rest.indexOf(\"x\")", "0", "mango 4 0 plum"),
      mut(C09, "rest.substring(next + 1)", "rest.substring(next)", "mango 4 -1 |plum"),
      mut(C09, "next + \" \"", "(next + 1) + \" \"", "mango 5 -1 plum"),
    ] } },

  { id: "cr1-10", skill: "objects", type: "mcq", topic: "1.15",
    stem: "Consider the following code segment.",
    code: C10,
    question: "What is printed as a result of executing the code segment?",
    choices: ["false true true true", "true true true true", "false false true true", "false true true false"], mono: true,
    why: [
      "`b + \"um\"` builds a new String object, so `a == b` is false even though the text matches. `equals` compares the text, so it is true. `c` is another name for the same object as `a`, so `a == c` is true. `compareTo` finds that `l` comes after `e`, so the result is positive.",
      "`==` on objects checks whether they are the same object, not whether the text is the same. `b` was rebuilt, so it is a different object from `a`.",
      "`equals` compares the characters of the Strings, and both are `plum`, so it is true.",
      "`a.compareTo(\"pear\")` is positive when `a` comes later in alphabetical order. `plum` and `pear` first differ at the second letter, and `l` comes after `e`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C10, out: "false true true true" },
      mut(C10, "(a == b)", "a.equals(b)", "true true true true"),
      mut(C10, "a.equals(b)", "(a == b)", "false false true true"),
      mut(C10, "(a.compareTo(\"pear\") > 0)", "(a.compareTo(\"pear\") < 0)", "false true true false"),
    ] } },

  { id: "cr1-11", skill: "bool", type: "mcq", topic: "2.2",
    stem: "Consider the following code segment.",
    code: C11,
    question: "What is printed as a result of executing the code segment?",
    choices: ["false false true", "false true true", "true false true", "false false false"], mono: true,
    why: [
      "`14 % 4` is 2, so `full` is false. `14 / 4` is 3 in int division, and `3 > 3` is false, so `most` is false. `14 % 2 == 1` is false, and `!` makes `odd` true.",
      "`sets / size` is an int division, so it is 3, not 3.5. `3 > 3` is false.",
      "`14 % 4` is the remainder 2, not 0. Only an exact multiple would make `full` true.",
      "`sets % 2 == 1` is false because 14 is even, and `!` turns it into true.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C11, out: "false false true" },
      mut(C11, "sets / size > 3", "sets / (double) size > 3", "false true true"),
      mut(C11, "sets % size == 0", "sets % size == 2", "true false true"),
      mut(C11, "!(sets % 2 == 1)", "sets % 2 == 1", "false false false"),
    ] } },

  { id: "cr1-12", skill: "if", type: "mcq", topic: "2.4",
    stem: "A town sets a speeding fine in steps. Consider the following code segment.",
    code: C12,
    question: "What is printed as a result of executing the code segment?",
    choices: ["61 45", "121 45", "60 45", "66 45"], mono: true,
    why: [
      "The first `if` adds 40 and lowers `speed` to 45. The second `if` now sees 45, so it is not above 50, but it is above 40, so 20 is added: 60. Since 45 % 5 is 0, `fine++` makes it 61.",
      "The second `if` reads `speed` after the first block changed it. Speed is 45 by then, not 55, so the 80 is never added.",
      "`45 % 5 == 0` is true, so `fine++` runs and the fine is 61, not 60.",
      "In an `if`, `else if`, `else` chain only one branch runs. Once `speed > 40` is true, the `else` is skipped.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C12, out: "61 45" },
      mut(C12, "if (speed > 50)\n{\n    fine += 80;", "if (speed + 10 > 50)\n{\n    fine += 80;", "121 45"),
      mut(C12, "fine++;", "fine += 0;", "60 45"),
      mut(C12, "else\n{\n    fine += 5;\n}", "fine += 5;", "66 45"),
    ] } },

  { id: "cr1-13", skill: "bool", type: "mcq", topic: "2.5",
    stem: "The static method `Checker.check(String tag, boolean v)` prints `tag` and then returns `v`. Consider the following code segment.",
    classes: CHECKER,
    code: C13(C13K),
    question: "What is printed as a result of executing the code segment?",
    choices: ["ACDY", "ABCDY", "AY", "ACX"], mono: true,
    why: [
      "`&&` is done before `||`. The first call prints A and returns false, so the `&&` is already false and B is skipped. The `||` then needs its right side: C prints and returns true, so D must be checked. D prints and returns false, so the whole condition is false and Y is printed.",
      "Java stops evaluating an `&&` as soon as the left side is false. B is never called, so it never prints.",
      "A false value ends the `&&` only, not the whole expression. The `||` still has a right side to evaluate.",
      "The right side of the `||` is `Checker.check(\"C\", true) && Checker.check(\"D\", false)`. A true C is not enough, because D must be true too.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C13(C13K), out: "ACDY" },
      { run: C13(`Checker.check("A", false) & Checker.check("B", true) | Checker.check("C", true) & Checker.check("D", false)`), out: "ABCDY" },
      { run: C13(`Checker.check("A", false) && (Checker.check("B", true) || Checker.check("C", true) && Checker.check("D", false))`), out: "AY" },
      { run: C13(`Checker.check("A", false) && Checker.check("B", true) || Checker.check("C", true)`), out: "ACX" },
    ] } },

  { id: "cr1-14", skill: "bool", type: "mcq", topic: "2.6",
    stem: "A climbing gym refuses a climber when `!(age >= 25 && hasCard)` is true, where `age` is an int and `hasCard` is a boolean.",
    question: "Which of the following expressions are equivalent to this condition for all values of `age` and `hasCard`?\n\nI. `age < 25 || !hasCard`\nII. `age < 25 && !hasCard`\nIII. `!(age >= 25) || !hasCard`",
    choices: ["I and III only", "I only", "II only", "I, II, and III"],
    why: [
      "De Morgan's law turns `!(A && B)` into `!A || !B`. For `age >= 25`, `!A` is `age < 25`, so I is correct. III says the same thing with the `!` left outside the parentheses.",
      "III is also equivalent. `!(age >= 25)` means `age < 25`, so III is the same as I.",
      "Changing `&&` to `||` is the step that is easy to forget. II keeps `&&`, so it is true only for a young climber with no card. A 30 year old climber with no card would be refused by the original condition but not by II.",
      "II is not equivalent. When the `!` is moved inside the parentheses, the `&&` must change to `||`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: T14("age < 25 || !hasCard"), out: "true" },
      { run: T14("!(age >= 25) || !hasCard"), out: "true" },
      { run: T14("age < 25 && !hasCard"), out: "false" },
    ] } },

  { id: "cr1-15", skill: "while", type: "mcq", topic: "2.7",
    stem: "Consider the following code segment.",
    code: C15,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3 3", "4 1", "2 11", "4 3"], mono: true,
    why: [
      "`n` goes 100, 33, 11, 3 as `steps` counts 1, 2, 3. After the third pass `n` is 3, and `3 > 3` is false, so the loop stops.",
      "The condition is `n > 3`, not `n >= 3`. When `n` is 3, the loop does not run again, so there is no fourth pass.",
      "When `n` is 11, the condition `11 > 3` is still true, so the loop runs a third time and `n` becomes 3.",
      "`steps` is increased once for each pass of the loop. There are three passes, so `steps` is 3.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C15, out: "3 3" },
      mut(C15, "n > 3", "n >= 3", "4 1"),
      mut(C15, "n > 3", "n > 11", "2 11"),
      mut(C15, "steps + \" \"", "(steps + 1) + \" \"", "4 3"),
    ] } },

  { id: "cr1-16", skill: "for", type: "mcq", topic: "2.8",
    stem: "Consider the following code segment.",
    code: C16,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3 10 21", "3 7 11", "3 10 21 36", "0 3 10"], mono: true,
    why: [
      "`i` takes the values 3, 7, and 11. Then `i` is 15, and `i < 15` is false, so the loop ends. `total` is 3, then 10, then 21, and each running total is printed.",
      "The code prints `total`, not `i`. `total` is the running sum of the values of `i`.",
      "`i` reaches 15 after 11, and `15 < 15` is false, so there is no fourth pass. The loop would have to use `<=` to print 36.",
      "`total += i;` comes before the print, so each printed value already includes the current `i`. Nothing prints a 0.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C16, out: "3 10 21" },
      mut(C16, "System.out.print(total + \" \");", "System.out.print(i + \" \");", "3 7 11"),
      mut(C16, "i < 15", "i <= 15", "3 10 21 36"),
      mut(C16, "total += i;\n    System.out.print(total + \" \");", "System.out.print(total + \" \");\n    total += i;", "0 3 10"),
    ] } },

  { id: "cr1-17", skill: "algo", type: "mcq", topic: "2.9",
    stem: "A program should print the sum of all integers from 1 to 50 inclusive that are divisible by 3 or by 5, counting a number divisible by both only once.",
    question: "Which of the following code segments does this?",
    choices: [S17A, S17B, S17C, S17D].map((s) => SEG17(s)), mono: true,
    why: [
      "The loop visits 1 to 50 and the `||` is true for a multiple of 3 or of 5. Each such number is added once, for a sum of 593.",
      "`&&` is true only for multiples of both 3 and 5, which are the multiples of 15. This adds 15, 30, and 45 and prints 90.",
      "`i < 50` stops before 50, and 50 is a multiple of 5. This prints 543, which is 50 too small.",
      "Two separate `if` statements add a number once for each test it passes. A multiple of 15 is added twice, so this prints 683.",
    ],
    answer: 0,
    verify: { cases: [
      { run: SEG17(S17A), out: "593" },
      { run: SEG17(S17B), out: "90" },
      { run: SEG17(S17C), out: "543" },
      { run: SEG17(S17D), out: "683" },
    ] } },

  { id: "cr1-18", skill: "string", type: "mcq", topic: "2.10",
    stem: "Consider the following code segment.",
    code: C18,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3", "6", "2", "An exception is thrown and nothing is printed."], mono: true,
    why: [
      "The loop compares each character with the one after it. The matches are `oo`, `kk`, and `ee`, so `pairs` is 3. The loop stops at `s.length() - 1`, so `i + 2` never goes past the end.",
      "`pairs` counts the matching pairs, not the letters in them. Each pair adds 1, so three pairs give 3.",
      "`i` starts at 0, so the pair `oo` at positions 1 and 2 is counted. Missing it would give 2.",
      "The last value of `i` is `s.length() - 2`, which is 8. Then `substring(9, 10)` is valid, because 10 is the length of the String.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C18, out: "3" },
      mut(C18, "pairs++;", "pairs += 2;", "6"),
      mut(C18, "int i = 0;", "int i = 2;", "2"),
      { run: C18.replace("s.length() - 1", "s.length()"), throws: "StringIndexOutOfBoundsException" },
    ] } },

  { id: "cr1-19", skill: "nested", type: "mcq", topic: "2.11",
    stem: "Consider the following code segment.",
    code: C19,
    question: "What is printed as a result of executing the code segment?",
    choices: ["#\n.#\n#.#\n.#.#", ".\n#.\n.#.\n#.#.", "\n.\n#.\n.#.", "#.#.\n.#.#\n#.#.\n.#.#"], mono: true,
    why: [
      "The inner loop runs `r` times, so row `r` has `r` symbols. A symbol is `#` when `r + c` is even. Row 1 is `#`, row 2 is `.#`, row 3 is `#.#`, and row 4 is `.#.#`.",
      "These rows are the opposite of the correct ones: `#` and `.` are swapped. A `#` is printed when `r + c` is even, and in row 1, `1 + 1` is 2.",
      "This is what the inner loop condition `c < r` would print, with an empty first row. The code uses `c <= r`, so the inner loop runs `r` times and the first row has one symbol.",
      "The inner loop stops at `r`, not at 4. Each row is only as long as its row number, so the pattern is a triangle.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C19, out: "#\n.#\n#.#\n.#.#" },
      mut(C19, "(r + c) % 2 == 0", "(r + c) % 2 == 1", ".\n#.\n.#.\n#.#."),
      mut(C19, "c <= r", "c < r", "\n.\n#.\n.#."),
      mut(C19, "c <= r", "c <= 4", "#.#.\n.#.#\n#.#.\n.#.#"),
    ] } },

  { id: "cr1-20", skill: "runtime", type: "mcq", topic: "2.12",
    stem: "Consider the following code segment.",
    code: C20,
    question: "How many times is the statement `count++;` executed?",
    choices: ["63", "127", "1225", "6"],
    why: [
      "The outer loop runs with `i` equal to 1, 2, 4, 8, 16, and 32. For each value the inner loop runs `i` times, so the statement runs 1 + 2 + 4 + 8 + 16 + 32 = 63 times.",
      "`i` doubles from 32 to 64, and `64 < 50` is false, so the loop ends before `i` is 64. A 64 pass would be needed to reach 127.",
      "`i` doubles each time. It does not go up by 1, so it takes only the values 1, 2, 4, 8, 16, and 32. Adding 1 through 49 would give 1225.",
      "6 is the number of passes of the outer loop. The statement is inside the inner loop, which runs `i` times on each pass.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C20, out: "63" },
      mut(C20, "i < 50", "i < 100", "127"),
      mut(C20, "i = i * 2", "i++", "1225"),
      { run: C20.replace("count++;", "count += 0;").replace("int count = 0;", "int count = 0;\nint outer = 0;").replace("for (int j", "outer++;\n    for (int j").replace("System.out.println(count);", "System.out.println(outer);"), out: "6" },
    ] } },
];

export default {
  forms: [{ id: "cr1", name: "Cumulative Review (12/2)", group: GROUP, date: DATE, items }],
};
