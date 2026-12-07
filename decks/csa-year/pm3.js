// AP CSA Practice Midterm 3: Practice A and Practice B (Practice Midterm 3, Thu 12/10 on exam.net).
// Shape of the class's practice: 10 multiple choice, one for each pattern (aliasing, null reference, method signature,
// void versus return, a potion fight loop, row and column from an index, every third character backward, summing odd
// numbers, for and while equivalence, an off-by-one count), then 2 free responses of 7 rows each (24 points).
// FRQ 1: a crawler fight loop with a round limit and Won/Lost/Draw. FRQ 2: a String walk.
// In every mcq the key is written first and answer is 0 (the site shuffles).
// Settings: Tess and Odo, a bookcase, a periwinkle, a cursed hall, a tonic fight, a ruined hall, a gem map.

const GROUP = "Practice Midterm 3";
const DATE = "2026-12-10";
const REF = "Use only `String` methods from the Java Quick Reference: `length`, `substring`, `indexOf`, `equals`, and `compareTo`.";
const TAIL = "Write the code segment as it would appear inside `main`. Do not write any methods, and do not use arrays. " + REF;
const TAIL_Q = TAIL.replace(" " + REF, " Use only the methods shown in the question.");

// ---------- crawler classes (verify only, exactly the API the handoff describes) ----------

const CRAWLER = `class Hero
{
    private String name;
    private int health;
    private int maxHealth;
    private int attack;

    public Hero(String n, int h, int a)
    {
        name = n;
        health = h;
        maxHealth = h;
        attack = a;
    }

    public String getName() { return name; }
    public int getHealth() { return health; }
    public int getMaxHealth() { return maxHealth; }
    public int getAttack() { return attack; }
    public boolean isAlive() { return health > 0; }

    public void takeDamage(int n)
    {
        health = Math.max(0, health - n);
    }

    public int heal(int n)
    {
        int before = health;
        health = Math.min(maxHealth, health + n);
        return health - before;
    }
}

class Monster
{
    private String name;
    private int health;
    private int maxHealth;
    private int attack;
    private int row;
    private int col;

    public Monster(String n, int h, int a, int r, int c)
    {
        name = n;
        health = h;
        maxHealth = h;
        attack = a;
        row = r;
        col = c;
    }

    public String getName() { return name; }
    public int getHealth() { return health; }
    public int getMaxHealth() { return maxHealth; }
    public int getAttack() { return attack; }
    public boolean isAlive() { return health > 0; }

    public void takeDamage(int n)
    {
        health = Math.max(0, health - n);
    }
}

class Combat
{
    public static int damage(int attackPower, int defense)
    {
        return Math.max(1, attackPower - defense);
    }
}`;

const CR = { classes: CRAWLER };

// ================= Practice A =================

const A01 = (alias, reassign, heal) => `Hero a = new Hero("Dova", 12, 3);
Hero b = ${alias};
b.takeDamage(5);
${heal}
${reassign}
b.takeDamage(4);
System.out.println(a.getHealth() + " " + b.getHealth());`;
const A01_ALIAS = "a";
const A01_COPY = 'new Hero("Dova", 12, 3)';
const A01_NEW = 'b = new Hero("Odo", 9, 1);';
const A01_BOTH = 'a = b = new Hero("Odo", 9, 1);';
const A01_HEAL = "a.heal(2);";

const A02 = (lines) => `Monster lurker = new Monster("Skink", 6, 2, 1, 1);
Monster ambusher = lurker;
${lines}
System.out.println(ambusher.getName());
ambusher = null;
System.out.println(lurker.getHealth());`;
const A02_KEY = A02("lurker = null;");
const A02_NONE = A02("");
const A02_TRY = `try
{
${A02_KEY}
}
catch (NullPointerException e)
{
    System.out.println("NPE");
}`;

const A03_SETUP = `Hero hero = new Hero("Lio", 10, 4);\nMonster monster = new Monster("Imp", 8, 3, 0, 0);\n`;
const A03 = (stmt) => A03_SETUP + stmt + "\nSystem.out.println(hero.getHealth());";
const A03_KEY = "hero.takeDamage(Combat.damage(monster.getAttack(), 1));";

const A04_SETUP = `Hero hero = new Hero("Lio", 10, 4);\nhero.takeDamage(6);\n`;
const A04 = (stmt) => A04_SETUP + stmt + "\nSystem.out.println(gained);";

const A05 = (test, guard, dec) => `Hero h = new Hero("Perrin", 12, 4);
Monster m = new Monster("Gnoll", 10, 5, 0, 0);
int potions = 1;
int round = 0;
while (h.isAlive() && m.isAlive())
{
    round++;
    if (${test})
    {
        h.heal(5);
        ${dec}
    }
    m.takeDamage(Combat.damage(h.getAttack(), 1));
${guard ? "    if (m.isAlive())\n    {\n        h.takeDamage(Combat.damage(m.getAttack(), 1));\n    }" : "    h.takeDamage(Combat.damage(m.getAttack(), 1));"}
}
System.out.println(round + " " + h.getHealth() + " " + potions);`;
const A05_TEST = "h.getHealth() < 8 && potions > 0";

const A06 = (calc) => `String shelf = ".....c..b....k...g..b.......";
int k = shelf.indexOf("g");
${calc}`;
const A06_KEY = 'System.out.println("Shelf " + (k / 7 + 1) + ", slot " + (k % 7 + 1));';
const A06_NOPLUS = 'System.out.println("Shelf " + k / 7 + ", slot " + k % 7);';
const A06_SWAP = 'System.out.println("Shelf " + (k % 7 + 1) + ", slot " + (k / 7 + 1));';
const A06_SIX = 'System.out.println("Shelf " + (k / 6 + 1) + ", slot " + (k % 6 + 1));';

const A07 = (start, test, step) => `String s = "periwinkle";
String r = "";
int times = 0;
for (int i = ${start}; ${test}; ${step})
{
    r += s.substring(i, i + 1);
    times++;
}
System.out.println(r + " " + times);`;

const A08 = (start, test, step, body) => `int sum = 0;
for (int k = ${start}; ${test}; ${step})
{
    ${body}
}
System.out.print(sum);`;
const A08_KEY = A08("5", "k <= 17", "k += 2", "sum += k;");
const A08_LT = A08("5", "k < 17", "k += 2", "sum += k;");
const A08_EVEN = A08("6", "k <= 17", "k += 2", "sum += k;");
const A08_COUNT = A08("5", "k <= 17", "k += 2", "sum += 1;");

const A09_GIVEN = `int n = 20;
while (n > 5)
{
    System.out.print(n + " ");
    n -= 4;
}`;
const A09 = (head, extra) => `for (${head})
{
    System.out.print(n + " ");${extra ? "\n    n -= 4;" : ""}
}`;
const A09_KEY = A09("int n = 20; n > 5; n -= 4", false);
const A09_GT8 = A09("int n = 20; n > 8; n -= 4", false);
const A09_TWICE = A09("int n = 20; n > 5; n -= 4", true);
const A09_NONE = A09("int n = 20; n < 5; n -= 4", false);

const A10_BODY = (start, test, step) => `String s = "estimate";
int n = 0;
for (int i = ${start}; ${test}; ${step})
{
    if (s.substring(i, i + 1).equals("e"))
    {
        n++;
    }
}
System.out.print(n);`;
const A10_GIVEN = A10_BODY("0", "i < s.length() - 1", "i++");
const A10_KEY = A10_BODY("0", "i < s.length()", "i++");
const A10_LE = A10_BODY("0", "i <= s.length()", "i++");
const A10_ONE = A10_BODY("1", "i < s.length()", "i++");
const A10_TWO = A10_BODY("0", "i < s.length()", "i += 2");

// ---------- Practice A free responses ----------

const A1_SOL = `int rounds = 0;
while (rounds < maxRounds && hero.isAlive() && monster.isAlive())
{
    rounds++;
    hero.takeDamage(2);
    if (hero.isAlive())
    {
        monster.takeDamage(Combat.damage(hero.getAttack(), 1));
        if (monster.isAlive())
        {
            hero.takeDamage(Combat.damage(monster.getAttack(), 1));
        }
    }
}
System.out.println("Rounds: " + rounds);
System.out.println("Hero health: " + hero.getHealth());
if (!monster.isAlive())
{
    System.out.println("Result: Won");
}
else if (!hero.isAlive())
{
    System.out.println("Result: Lost");
}
else
{
    System.out.println("Result: Draw");
}`;
const a1 = (hh, ha, mh, ma, max, out) => ({
  run: `Hero hero = new Hero("Cass", ${hh}, ${ha});\nMonster monster = new Monster("Shade", ${mh}, ${ma}, 0, 0);\nint maxRounds = ${max};\n${A1_SOL}`, out });

const A2_SOL = `String caps = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
int shouts = 0;
int capitals = 0;
int first = -1;
boolean wasCap = false;
for (int i = 0; i < msg.length(); i++)
{
    String ch = msg.substring(i, i + 1);
    if (caps.indexOf(ch) >= 0)
    {
        capitals++;
        if (!wasCap)
        {
            shouts++;
        }
        if (first == -1)
        {
            first = i;
        }
        wasCap = true;
    }
    else
    {
        wasCap = false;
    }
}
System.out.println("Shouts: " + shouts);
System.out.println("Capitals: " + capitals);
System.out.println("First: " + first);`;
const a2 = (msg, out) => ({ run: `String msg = "${msg}";\n${A2_SOL}`, out });

const pm3a = [
  { id: "pm3a-01", skill: "objects", type: "mcq", topic: "1.13",
    stem: "The `Hero` method `takeDamage(int n)` lowers a hero's health by n, never below 0, and `heal(int n)` raises it, never above the starting health. Consider the following code segment.",
    code: A01(A01_ALIAS, A01_NEW, A01_HEAL),
    question: "What is printed as a result of executing the code segment?",
    choices: ["9 5", "12 5", "5 5", "7 5"], mono: true,
    why: [
      "`Hero b = a` copies the reference, so `a` and `b` name one hero, Dova. She takes 5 (12 to 7) and heals 2 (to 9). Then `b = new Hero(...)` points only `b` at a new hero, Odo, who takes 4 (9 to 5). `a` still refers to Dova.",
      "This treats `b` as a separate copy of Dova. A copy would not have taken the 5 damage, so `a` would stay at 12 and the heal would have nothing to add. `b = a` makes two names for one object.",
      "`b = new Hero(...)` changes only the variable `b`. It does not move `a`. After it, `a` still refers to Dova and `b` refers to Odo.",
      "This skips `a.heal(2)`. The heal is called on `a`, and `a` is Dova, so her health goes from 7 to 9.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: A01(A01_ALIAS, A01_NEW, A01_HEAL), out: "9 5" },
      { run: A01(A01_COPY, A01_NEW, A01_HEAL), out: "12 5" },
      { run: A01(A01_ALIAS, A01_BOTH, A01_HEAL), out: "5 5" },
      { run: A01(A01_ALIAS, A01_NEW, ""), out: "7 5" },
    ] } },

  { id: "pm3a-02", skill: "objects", type: "mcq", topic: "1.14",
    stem: "Consider the following code segment.",
    code: A02_KEY,
    question: "What is the result of executing the code segment?",
    choices: [
      "Skink is printed, and then a NullPointerException is thrown.",
      "Skink is printed, and then 6 is printed.",
      "Nothing is printed. A NullPointerException is thrown.",
      "Nothing is printed. The code segment does not compile.",
    ], mono: false,
    why: [
      "`ambusher = lurker` copies the reference, so setting `lurker` to null leaves `ambusher` pointing at the monster, and `ambusher.getName()` prints Skink. Then `lurker` is still null, so `lurker.getHealth()` is a call on null, and it throws.",
      "This is what happens if `lurker = null` is left out. Setting `lurker` to null does not leave the monster behind it: `lurker` refers to no object, so it has no health to get.",
      "The first call is on `ambusher`, not on `lurker`. `ambusher` still refers to the monster, so its name is printed before the exception.",
      "Assigning null to an object variable compiles. The problem shows up only when a method is called on it, while the program runs.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: A02_KEY, throws: "NullPointerException" },
      { run: A02_TRY, out: "Skink\nNPE" },
      { run: A02_NONE, out: "Skink\n6" },
    ] } },

  { id: "pm3a-03", skill: "objects", type: "mcq", topic: "1.9",
    stem: "In the dungeon game, `Combat` has the method `static int damage(int attackPower, int defense)`. The variable `hero` is a `Hero` and `monster` is a `Monster`. Both have `int getAttack()`, and `Hero` has `void takeDamage(int n)`.",
    question: "Which of the following statements compiles?",
    choices: [
      "hero.takeDamage(Combat.damage(monster.getAttack(), 1));",
      "hero.takeDamage(Combat.damage(monster, 1));",
      "hero.takeDamage(Combat.damage(monster.getAttack()));",
      "hero.takeDamage(Combat.damage(1, monster.getName()));",
    ], mono: true,
    why: [
      "`damage` takes two ints, and `monster.getAttack()` and 1 are both ints. It is called on the class name, and its int result matches the int parameter of `takeDamage`.",
      "The first parameter is an int. `monster` is a `Monster` object, not a number; call `getAttack()` on it. The error is `Monster cannot be converted to int`.",
      "`damage` needs two arguments, and this passes one. The call does not match the signature.",
      "The second parameter is an int. `getName()` returns a `String`, which cannot be passed where an int is needed.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: A03(A03_KEY), out: "8" },
      { run: A03("hero.takeDamage(Combat.damage(monster, 1));"), error: "Monster cannot be converted to int" },
      { run: A03("hero.takeDamage(Combat.damage(monster.getAttack()));"), error: "cannot be applied to given types" },
      { run: A03("hero.takeDamage(Combat.damage(1, monster.getName()));"), error: "String cannot be converted to int" },
    ] } },

  { id: "pm3a-04", skill: "objects", type: "mcq", topic: "1.14",
    stem: "For a `Hero`, `void takeDamage(int n)` lowers the health and returns nothing, and `int heal(int n)` raises the health and returns how much health was gained. The variable `hero` is a `Hero` whose health is below its starting health.",
    question: "Which of the following statements stores the amount of health gained in a variable `gained`, and compiles?",
    choices: [
      "int gained = hero.heal(4);",
      "int gained = hero.takeDamage(4);",
      "String gained = hero.heal(4);",
      "boolean gained = hero.heal(4);",
    ], mono: true,
    why: [
      "`heal` returns an int, the health actually gained, so the value can be stored in an int variable.",
      "`takeDamage` is void. It returns no value, so there is nothing to store. The error is `incompatible types`.",
      "`heal` returns an int, and an int cannot be stored in a `String` without converting it.",
      "`heal` returns a number, not true or false. A number cannot be stored in a `boolean`.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: A04("int gained = hero.heal(4);"), out: "4" },
      { run: A04("int gained = hero.takeDamage(4);"), error: "incompatible types" },
      { run: A04("String gained = hero.heal(4);"), error: "incompatible types: int cannot be converted to String" },
      { run: A04("boolean gained = hero.heal(4);"), error: "incompatible types: int cannot be converted to boolean" },
    ] } },

  { id: "pm3a-05", skill: "while", type: "mcq", topic: "2.7",
    stem: "A `Hero` fights a `Monster`. `takeDamage(int n)` lowers a health by n and never below 0, `heal(int n)` raises the hero's health but never above the starting health, `isAlive()` is true while health is above 0, and `Combat.damage(attackPower, defense)` returns the attack power minus the defense, but never less than 1. Consider the following code segment.",
    code: A05(A05_TEST, true, "potions--;"),
    question: "What is printed as a result of executing the code segment?",
    choices: ["4 5 0", "4 4 0", "4 1 0", "4 10 1"], mono: true,
    why: [
      "The potion is drunk at the start of a round only when health is below 8 and one is left. Health goes 12, 8, 4, so the test is first true in round 3 (4 + 5 = 9), and the potion is used up. The monster falls in round 4 before it can hit, so the hero ends with 5.",
      "This uses `<= 8`. With `< 8` as written, a hero with exactly 8 does not drink in round 2. Drinking a round early wastes the potion on a hero who is close to full health.",
      "This lets the monster hit back after it has fallen. The hit is guarded by `m.isAlive()`, so the monster that falls in round 4 does not hit.",
      "This leaves out `potions--`. The count stays at 1, so the hero drinks again in round 4 and ends with 10.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: A05(A05_TEST, true, "potions--;"), out: "4 5 0" },
      { run: A05("h.getHealth() <= 8 && potions > 0", true, "potions--;"), out: "4 4 0" },
      { run: A05(A05_TEST, false, "potions--;"), out: "4 1 0" },
      { run: A05(A05_TEST, true, ""), out: "4 10 1" },
    ] } },

  { id: "pm3a-06", skill: "arith", type: "mcq", topic: "1.3",
    stem: "A bookcase has 4 shelves with 7 slots each. It is stored as one `String`, shelf after shelf, and a `g` marks a gem. The slot at index k is on shelf `k / 7` and in slot `k % 7`, both counting from 0. Consider the following code segment, which labels them counting from 1.",
    code: A06(A06_KEY),
    question: "What is printed as a result of executing the code segment?",
    choices: ["Shelf 3, slot 4", "Shelf 2, slot 3", "Shelf 4, slot 3", "Shelf 3, slot 6"], mono: true,
    why: [
      "The gem is at index 17. `17 / 7` is 2 whole shelves and `17 % 7` is 3 slots left over. Both count from 0, so adding 1 to each gives shelf 3, slot 4.",
      "This leaves out the `+ 1`. The code labels shelves and slots from 1, while the division and remainder count from 0.",
      "This swaps the two. `/` counts the whole shelves and `%` gives the place within the shelf.",
      "The shelf is 7 slots wide, so the divisor is 7, not 6.",
    ],
    answer: 0,
    verify: { cases: [
      { run: A06(A06_KEY), out: "Shelf 3, slot 4" },
      { run: A06(A06_NOPLUS), out: "Shelf 2, slot 3" },
      { run: A06(A06_SWAP), out: "Shelf 4, slot 3" },
      { run: A06(A06_SIX), out: "Shelf 3, slot 6" },
    ] } },

  { id: "pm3a-07", skill: "string", type: "mcq", topic: "2.10",
    stem: "Consider the following code segment.",
    code: A07("s.length() - 1", "i >= 0", "i -= 3"),
    question: "What is printed as a result of executing the code segment?",
    choices: ["enip 4", "eni 3", "pine 4", "elkniwirep 10"], mono: true,
    why: [
      "`i` starts at the last index, 9, and goes down by 3: 9, 6, 3, 0. The characters there are e, n, i, p, so `r` is `enip`, and the body runs 4 times.",
      "With `i > 0`, index 0 is never reached, so the `p` is left out and the body runs 3 times.",
      "This starts at index 0 and counts up by 3. The loop here starts at the last index and goes backward.",
      "This takes every character from the end, as if the step were `i--`. The step is 3, so most characters are skipped.",
    ],
    answer: 0,
    verify: { cases: [
      { run: A07("s.length() - 1", "i >= 0", "i -= 3"), out: "enip 4" },
      { run: A07("s.length() - 1", "i > 0", "i -= 3"), out: "eni 3" },
      { run: A07("0", "i < s.length()", "i += 3"), out: "pine 4" },
      { run: A07("s.length() - 1", "i >= 0", "i--"), out: "elkniwirep 10" },
    ] } },

  { id: "pm3a-08", skill: "for", type: "mcq", topic: "2.8",
    stem: "The sum of the odd numbers from 5 to 17, inclusive, is 77.",
    question: "Which of the following code segments prints that sum?",
    choices: [A08_KEY, A08_LT, A08_EVEN, A08_COUNT], mono: true,
    why: [
      "`k` takes the odd values 5, 7, 9, and so on up to 17, and each is added to `sum` once.",
      "`k < 17` leaves out 17, which is odd and belongs in the sum. The test must be `k <= 17`.",
      "Starting at 6 and adding 2 gives the EVEN numbers.",
      "`sum += 1` counts the odd numbers instead of adding them. It prints 7.",
    ],
    answer: 0,
    verify: { cases: [
      { run: A08_KEY, out: "77" },
      { run: A08_LT, out: "60" },
      { run: A08_EVEN, out: "66" },
      { run: A08_COUNT, out: "7" },
    ] } },

  { id: "pm3a-09", skill: "for", type: "mcq", topic: "2.8",
    stem: "Consider the following code segment.",
    code: A09_GIVEN,
    question: "Which of the following code segments prints exactly the same output?",
    choices: [A09_KEY, A09_GT8, A09_TWICE, A09_NONE], mono: true,
    why: [
      "The three parts of the for header are the start, the test, and the update of the while loop. It prints 20 16 12 8.",
      "`n > 8` stops before 8, which the while loop prints because `8 > 5` is true.",
      "This lowers `n` by 4 twice in each pass, once in the body and once in the header, so it skips every other value.",
      "The test is the condition to keep going. `n < 5` is false at the start, so nothing is printed.",
    ],
    answer: 0,
    verify: { cases: [
      { run: A09_GIVEN, out: "20 16 12 8" },
      { run: "int n;\n" + A09_KEY.replace("int n = 20", "n = 20"), out: "20 16 12 8" },
      { run: "int n;\n" + A09_GT8.replace("int n = 20", "n = 20"), out: "20 16 12" },
      { run: "int n;\n" + A09_TWICE.replace("int n = 20", "n = 20"), out: "20 12" },
      { run: "int n;\n" + A09_NONE.replace("int n = 20", "n = 20"), out: "" },
    ] } },

  { id: "pm3a-10", skill: "for", type: "mcq", topic: "2.8",
    stem: "The following code segment is intended to count how many times the letter `e` appears in `s`, but it does not work as intended.",
    code: A10_GIVEN,
    question: "Which of the following versions works as intended?",
    choices: [A10_KEY, A10_LE, A10_ONE, A10_TWO], mono: true,
    why: [
      "The last index of `s` is `s.length() - 1`, and `i < s.length()` includes it. The original stops one character early and misses the final `e`.",
      "`i <= s.length()` goes one past the last index. At `i` equal to the length, `substring(i, i + 1)` throws a `StringIndexOutOfBoundsException`.",
      "Starting at 1 skips the first character, which is an `e`, so only the `e` at index 7 is counted and the result is 1.",
      "Adding 2 each time checks only the even indexes, so the `e` at index 7 is never looked at and the result is 1.",
    ],
    answer: 0,
    verify: { cases: [
      { run: A10_GIVEN, out: "1" },
      { run: A10_KEY, out: "2" },
      { run: A10_LE, throws: "StringIndexOutOfBoundsException" },
      { run: A10_ONE, out: "1" },
      { run: A10_TWO, out: "1" },
    ] } },

  { id: "pm3a-frq1", skill: "frq", type: "code", topic: "2.7", title: "The cursed hall",
    prompt: "In a dungeon game, a `Hero` fights a `Monster` in a cursed hall. Both have `String getName()`, `int getHealth()`, `int getAttack()`, `boolean isAlive()`, and `void takeDamage(int n)`, which lowers the health by n and never below 0. `Combat.damage(int attackPower, int defense)` returns the attack power minus the defense, but never less than 1.\n\nThe variables `hero` (a `Hero`), `monster` (a `Monster`), and `maxRounds` (an `int`, at least 1) have already been declared and given values. Both are alive at the start. Write a code segment that plays the fight one round at a time. The fight ends as soon as either one falls or `maxRounds` rounds have been played. In each round, in this order:\n\n- The curse hits the hero: `hero.takeDamage(2)`.\n- If the hero is still alive, the hero hits the monster for `Combat.damage(hero.getAttack(), 1)`.\n- If the monster is still alive after that, it hits the hero for `Combat.damage(monster.getAttack(), 1)`.\n\nA round counts even if the hero falls during it. After the fight, print three lines: `Rounds: ` and the number of rounds played, `Hero health: ` and the hero's health, and `Result: ` followed by `Won` if the monster fell, `Lost` if the hero fell, or `Draw` if both are still alive.\n\n" + TAIL_Q,
    sample: "With a hero of health 20 and attack 5, a monster of health 14 and attack 3, and `maxRounds` equal to 6, the code segment prints\n\nRounds: 4\nHero health: 6\nResult: Won",
    rows: [
      { name: "Repeats while the fight goes on", earns: "Uses one loop whose condition requires all three: fewer than `maxRounds` rounds played, the hero alive, and the monster alive, joined with `&&`." },
      { name: "Counts the rounds", earns: "Adds 1 to a round counter exactly once for each round, including a round in which the hero falls, and starts it at 0." },
      { name: "The curse comes first", earns: "In each round, calls `hero.takeDamage(2)` before the hero attacks, and uses `takeDamage` to do it." },
      { name: "The hero's hit and its guard", earns: "Hits the monster with `Combat.damage(hero.getAttack(), 1)` only if the hero is still alive after the curse." },
      { name: "The monster's hit and its guard", earns: "Hits the hero with `Combat.damage(monster.getAttack(), 1)` only if the monster is still alive after the hero's hit." },
      { name: "Won, Lost, or Draw", earns: "Prints `Won` if the monster fell, `Lost` if the hero fell, and `Draw` if both are alive, so that exactly one of the three is printed." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after the loop, with the health from `getHealth()`." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. A loop condition joined with `||` does not earn Repeats while the fight goes on. A loop that leaves out the round limit also does not earn it. Several separate `if` statements that can print more than one result do not earn Won, Lost, or Draw. A hero who hits the monster after falling to the curse does not earn The hero's hit and its guard. Changing a health in any way other than `takeDamage` does not earn the rows that use it.",
    solution: A1_SOL,
    verify: { ...CR, cases: [
      a1(20, 5, 14, 3, 6, "Rounds: 4\nHero health: 6\nResult: Won"),
      a1(2, 6, 10, 3, 5, "Rounds: 1\nHero health: 0\nResult: Lost"),
      a1(30, 2, 40, 2, 3, "Rounds: 3\nHero health: 21\nResult: Draw"),
      a1(10, 20, 8, 3, 1, "Rounds: 1\nHero health: 8\nResult: Won"),
      a1(6, 2, 30, 6, 5, "Rounds: 1\nHero health: 0\nResult: Lost"),
      a1(10, 3, 20, 2, 1, "Rounds: 1\nHero health: 7\nResult: Draw"),
      a1(20, 5, 14, 3, 4, "Rounds: 4\nHero health: 6\nResult: Won"),
      a1(7, 3, 30, 2, 6, "Rounds: 3\nHero health: 0\nResult: Lost"),
    ] } },

  { id: "pm3a-frq2", skill: "frq", type: "code", topic: "2.10", title: "Shouting in a message",
    prompt: "A chat app marks a **shout** in a message: a run of capital letters that are next to each other, such as `HOME` in `Go HOME now`. The variable `msg` has already been declared and holds a `String` of one or more characters: capital letters, lowercase letters, and spaces. A run ends at any character that is not a capital letter.\n\nWrite a code segment that prints three lines:\n\n1. `Shouts: ` followed by the number of shouts (runs of capital letters) in `msg`\n2. `Capitals: ` followed by the number of capital letters in `msg`\n3. `First: ` followed by the index of the first capital letter in `msg`, or -1 if there is none\n\n" + TAIL,
    sample: "If `msg` is `\"Go HOME now AT noon\"`, the code segment prints\n\nShouts: 3\nCapitals: 7\nFirst: 0",
    rows: [
      { name: "Traverses the message", earns: "Visits every character of `msg` with a loop, including the first and the last, without going past the end." },
      { name: "Recognizes a capital letter", earns: "Tests whether a one-character `String` is a capital with `indexOf` on a `String` of the 26 capitals (or with `compareTo`), never with `==`." },
      { name: "Counts the capitals", earns: "Adds 1 to the capital count for every capital letter, and for nothing else." },
      { name: "Finds the start of a shout", earns: "Counts a shout only where a capital letter comes and the character before it is not a capital (or there is no character before it)." },
      { name: "Remembers the previous character", earns: "Keeps track of whether the previous character was a capital, and sets it to not a capital after a character that is not." },
      { name: "The first capital", earns: "Saves the index of the first capital only once, and ends with -1 when there is none." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after the loop." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. Counting every capital letter as a shout does not earn Finds the start of a shout. Looking at `substring(i - 1, i)` when `i` is 0 does not earn that row or Traverses the message, because it throws an exception. Saving the index of the last capital instead of the first does not earn The first capital. Using `charAt` or `char` does not earn Recognizes a capital letter.",
    solution: A2_SOL,
    verify: { cases: [
      a2("Go HOME now AT noon", "Shouts: 3\nCapitals: 7\nFirst: 0"),
      a2("quiet words here", "Shouts: 0\nCapitals: 0\nFirst: -1"),
      a2("Q", "Shouts: 1\nCapitals: 1\nFirst: 0"),
      a2("q", "Shouts: 0\nCapitals: 0\nFirst: -1"),
      a2("AB cd EF", "Shouts: 2\nCapitals: 4\nFirst: 0"),
      a2("ab CDE", "Shouts: 1\nCapitals: 3\nFirst: 3"),
      a2("STOP ", "Shouts: 1\nCapitals: 4\nFirst: 0"),
      a2("aBcDeF", "Shouts: 3\nCapitals: 3\nFirst: 1"),
    ] } },
];

// ================= Practice B =================

const B01 = (bLine, cLine, hit) => `Monster a = new Monster("Mole", 10, 2, 0, 0);
Monster b = ${bLine};
Monster c = ${cLine};
b.takeDamage(3);
${hit}
System.out.println(a.getHealth() + " " + b.getHealth() + " " + c.getHealth());`;
const B01_A = "a";
const B01_C = 'new Monster("Mole", 10, 2, 0, 0)';
const B01_HIT = "c.takeDamage(1);";

const B02 = (lines) => `Hero guard = new Hero("Sol", 7, 2);
Hero spare = guard;
Hero none = null;
${lines}
System.out.println(guard.getHealth());
System.out.println(spare.getHealth());`;
const B02_KEY = B02("spare = none;");
const B02_NONE = B02("");
const B02_TRY = `try
{
${B02_KEY}
}
catch (NullPointerException e)
{
    System.out.println("NPE");
}`;

const B03_SETUP = `Hero hero = new Hero("Lio", 10, 4);\nMonster monster = new Monster("Imp", 8, 3, 0, 0);\n`;
const B03 = (stmt) => B03_SETUP + stmt + "\nSystem.out.println(blow);";
const B03_KEY = "int blow = Combat.damage(hero.getAttack() + 2, monster.getAttack());";

const B04_SETUP = `Hero hero = new Hero("Lio", 10, 4);\nhero.takeDamage(6);\n`;
const B04 = (stmt) => B04_SETUP + stmt + "\nSystem.out.println(hero.getHealth());";

const B05 = (test, guard, dec, limit) => `Hero h = new Hero("Bryn", 16, 5);
Monster m = new Monster("Troll", 18, 6, 0, 0);
int potions = 2;
int round = 0;
while (h.isAlive() && m.isAlive() && round < ${limit})
{
    round++;
    if (${test})
    {
        h.heal(4);
        ${dec}
    }
    h.takeDamage(Combat.damage(m.getAttack(), 1));
${guard ? "    if (h.isAlive())\n    {\n        m.takeDamage(Combat.damage(h.getAttack(), 2));\n    }" : "    m.takeDamage(Combat.damage(h.getAttack(), 2));"}
}
System.out.println(round + " " + h.getHealth() + " " + m.getHealth() + " " + potions);`;
const B05_TEST = "h.getHealth() <= 6 && potions > 0";

const B06 = (calc) => `String hall = ".....#....mT.....$............";
int k = hall.indexOf("T");
${calc}`;
const B06_KEY = `int row = k / 6;
int col = k % 6;
int above = (row - 1) * 6 + col;
System.out.println(row + " " + col + " " + hall.substring(above, above + 1));`;
const B06_LEFT = B06_KEY.replace("(row - 1) * 6 + col", "k - 1");
const B06_BELOW = B06_KEY.replace("(row - 1) * 6 + col", "(row + 1) * 6 + col");
const B06_SWAP = B06_KEY.replace("int row = k / 6;", "int row = k % 6;").replace("int col = k % 6;", "int col = k / 6;");

const B07 = (start, test, step) => `String s = "chessboards";
String r = "";
for (int i = ${start}; ${test}; ${step})
{
    r += s.substring(i, i + 1);
}
System.out.println(r);`;

const B08 = (test, cond, body) => `int sum = 0;
for (int k = 3; ${test}; k++)
{
    if (${cond})
    {
        ${body}
    }
}
System.out.print(sum);`;
const B08_KEY = B08("k <= 19", "k % 2 == 1", "sum += k;");
const B08_EVEN = B08("k <= 19", "k % 2 == 0", "sum += k;");
const B08_LT = B08("k < 19", "k % 2 == 1", "sum += k;");
const B08_COUNT = B08("k <= 19", "k % 2 == 1", "sum++;");

const B09_GIVEN = `for (int k = 2; k < 20; k += 5)
{
    System.out.print(k + ",");
}`;
const B09 = (test, update) => `int k = 2;
while (${test})
{
${update ? "    k += 5;\n    System.out.print(k + \",\");" : "    System.out.print(k + \",\");\n    k += 5;"}
}`;
const B09_KEY = B09("k < 20", false);
const B09_FIRST = B09("k < 20", true);
const B09_LT17 = B09("k < 17", false);
const B09_NONE = B09("k >= 20", false);

const B10_BODY = (test, start, cmp) => `String s = "at the mat sat";
int n = 0;
for (int i = ${start}; ${test}; i++)
{
    if (${cmp})
    {
        n++;
    }
}
System.out.print(n);`;
const EQ = 's.substring(i, i + 2).equals("at")';
const B10_GIVEN = B10_BODY("i < s.length() - 2", "0", EQ);
const B10_KEY = B10_BODY("i < s.length() - 1", "0", EQ);
const B10_LE = B10_BODY("i <= s.length() - 1", "0", EQ);
const B10_ONE = B10_BODY("i < s.length() - 1", "1", EQ);
const B10_EQ = B10_BODY("i < s.length() - 1", "0", 's.substring(i, i + 2) == "at"');

// ---------- Practice B free responses ----------

const B1_SOL = `int rounds = 0;
int healed = 0;
while (rounds < maxRounds && hero.isAlive() && monster.isAlive())
{
    rounds++;
    if (rounds % 2 == 1)
    {
        healed += hero.heal(5);
    }
    else
    {
        monster.takeDamage(Combat.damage(hero.getAttack(), 2));
    }
    if (monster.isAlive())
    {
        hero.takeDamage(Combat.damage(monster.getAttack(), 1));
    }
}
System.out.println("Rounds: " + rounds);
System.out.println("Healed: " + healed);
if (!monster.isAlive())
{
    System.out.println("Result: Won");
}
else if (!hero.isAlive())
{
    System.out.println("Result: Lost");
}
else
{
    System.out.println("Result: Draw");
}`;
const b1 = (hh, ha, mh, ma, max, dmg, out) => ({
  run: `Hero hero = new Hero("Dara", ${hh}, ${ha});\nMonster monster = new Monster("Warden", ${mh}, ${ma}, 0, 0);\n${dmg ? `hero.takeDamage(${dmg});\n` : ""}int maxRounds = ${max};\n${B1_SOL}`, out });

const B2_SOL = `String digits = "0123456789";
String letters = "";
String nums = "";
int run = 0;
int longest = 0;
for (int i = 0; i < code.length(); i++)
{
    String ch = code.substring(i, i + 1);
    if (digits.indexOf(ch) >= 0)
    {
        nums += ch;
        run++;
        if (run > longest)
        {
            longest = run;
        }
    }
    else
    {
        letters += ch;
        run = 0;
    }
}
System.out.println("Letters: " + letters);
System.out.println("Digits: " + nums);
System.out.println("Longest: " + longest);`;
const b2 = (code, out) => ({ run: `String code = "${code}";\n${B2_SOL}`, out });

const pm3b = [
  { id: "pm3b-01", skill: "objects", type: "mcq", topic: "1.13",
    stem: "The `Monster` method `takeDamage(int n)` lowers a monster's health by n, never below 0. Consider the following code segment.",
    code: B01(B01_A, B01_C, B01_HIT),
    question: "What is printed as a result of executing the code segment?",
    choices: ["7 7 9", "10 7 9", "6 6 6", "7 7 10"], mono: true,
    why: [
      "`Monster b = a` copies the reference, so `a` and `b` are one monster, and the 3 damage shows in both: 7 and 7. `c` was made with `new`, so it is a separate monster with the same starting values, and it takes only its own 1 damage: 9.",
      "This treats `b` as a copy of `a`. `b = a` copies only the reference, so a hit on `b` is a hit on `a`.",
      "This treats `c` as another name for the same monster, so its 1 damage lands on all three. `c` was made with `new`, so it is a different object even though it has the same name and numbers.",
      "This skips `c.takeDamage(1)`. The call is made on `c`, so `c` ends with 9.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: B01(B01_A, B01_C, B01_HIT), out: "7 7 9" },
      { run: B01(B01_C, B01_C, B01_HIT), out: "10 7 9" },
      { run: B01(B01_A, "a", B01_HIT), out: "6 6 6" },
      { run: B01(B01_A, B01_C, ""), out: "7 7 10" },
    ] } },

  { id: "pm3b-02", skill: "objects", type: "mcq", topic: "1.14",
    stem: "Consider the following code segment.",
    code: B02_KEY,
    question: "What is the result of executing the code segment?",
    choices: [
      "7 is printed, and then a NullPointerException is thrown.",
      "7 is printed, and then 7 is printed.",
      "A NullPointerException is thrown before anything is printed.",
      "7 is printed, and then 0 is printed.",
    ], mono: false,
    why: [
      "`spare = none` makes `spare` refer to nothing. `guard` still refers to the hero, so its health, 7, is printed. Then `spare.getHealth()` is a call on null, and it throws.",
      "This is what happens if `spare = none` is left out. `spare` would still share the hero with `guard`. The assignment makes `spare` null.",
      "The first line to run is `guard.getHealth()`, and `guard` was never set to null. Its 7 is printed before the exception.",
      "null is not an empty hero with health 0. A variable set to null refers to no object at all, so calling a method on it throws a `NullPointerException`.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: B02_KEY, throws: "NullPointerException" },
      { run: B02_TRY, out: "7\nNPE" },
      { run: B02_NONE, out: "7\n7" },
      { run: "Hero spare = null;\nSystem.out.println(spare.getHealth());", throws: "NullPointerException" },
    ] } },

  { id: "pm3b-03", skill: "objects", type: "mcq", topic: "1.9",
    stem: "In the dungeon game, `Combat` has the method `static int damage(int attackPower, int defense)`. The variable `hero` is a `Hero` and `monster` is a `Monster`. Both have `int getAttack()`.",
    question: "Which of the following statements compiles?",
    choices: [
      "int blow = Combat.damage(hero.getAttack() + 2, monster.getAttack());",
      "int blow = Combat.damage(hero.getAttack() + 2, monster);",
      "int blow = hero.damage(hero.getAttack() + 2, monster.getAttack());",
      "String blow = Combat.damage(hero.getAttack() + 2, monster.getAttack());",
    ], mono: true,
    why: [
      "Both arguments are ints, in the order of the parameters. The method is static, so it is called on the class name, and its int result is stored in an int.",
      "The second parameter is an int. `monster` is a `Monster` object, not a number; call `getAttack()` on it.",
      "`damage` belongs to `Combat`, not to `Hero`. A static method is called on the name of its class.",
      "`damage` returns an int, which cannot be stored in a `String`.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: B03(B03_KEY), out: "3" },
      { run: B03("int blow = Combat.damage(hero.getAttack() + 2, monster);"), error: "Monster cannot be converted to int" },
      { run: B03("int blow = hero.damage(hero.getAttack() + 2, monster.getAttack());"), error: "cannot find symbol" },
      { run: B03("String blow = Combat.damage(hero.getAttack() + 2, monster.getAttack());"), error: "incompatible types: int cannot be converted to String" },
    ] } },

  { id: "pm3b-04", skill: "objects", type: "mcq", topic: "1.14",
    stem: "For a `Hero`, `void takeDamage(int n)` lowers the health and returns nothing, and `int heal(int n)` raises the health and returns how much health was gained. The variable `hero` is a `Hero`.",
    question: "Which of the following statements does NOT compile?",
    choices: [
      "System.out.println(hero.takeDamage(4));",
      "hero.heal(4);",
      "int total = hero.heal(4) + hero.heal(4);",
      "hero.takeDamage(hero.heal(4));",
    ], mono: true,
    why: [
      "`takeDamage` is void, so there is no value to print. The error is `'void' type not allowed here`.",
      "A method that returns a value can be called as a statement on its own. The value is simply lost.",
      "`heal` returns an int, so its results can be added and stored in an int.",
      "`heal(4)` is an int, which matches the int parameter of `takeDamage`, and a void method called as a statement on its own is how it is meant to be used.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: B04("System.out.println(hero.takeDamage(4));"), error: "'void' type not allowed here" },
      { run: B04("hero.heal(4);"), out: "8" },
      { run: B04("int total = hero.heal(4) + hero.heal(4);\nSystem.out.println(total);"), out: "6\n10" },
      { run: B04("hero.takeDamage(hero.heal(4));"), out: "4" },
    ] } },

  { id: "pm3b-05", skill: "while", type: "mcq", topic: "2.7",
    stem: "A `Hero` fights a `Monster`. `takeDamage(int n)` lowers a health by n and never below 0, `heal(int n)` raises the hero's health but never above the starting health, `isAlive()` is true while health is above 0, and `Combat.damage(attackPower, defense)` returns the attack power minus the defense, but never less than 1. Consider the following code segment.",
    code: B05(B05_TEST, true, "potions--;", 6),
    question: "What is printed as a result of executing the code segment?",
    choices: ["5 0 6 0", "4 0 9 1", "5 0 3 0", "6 2 0 -3"], mono: true,
    why: [
      "Each round the potion test comes first, then the monster hits, then the hero hits back only if still alive. Health goes 16, 11, 6, and at 6 the test `<= 6` is true, so potions are drunk in rounds 3 and 4. The hero falls in round 5 and does not hit back, so the monster keeps 6.",
      "This uses `< 6`. The test is `<= 6`, so a hero with exactly 6 drinks in round 3. With `< 6` that potion is skipped, and the hero falls in round 4.",
      "This lets the hero hit back after falling. The hit is guarded by `h.isAlive()`, so the monster keeps 6, not 3.",
      "This joins the potion test with `||`, which is true whenever either side is. The hero keeps drinking after the potions are gone, and the count goes below 0.",
    ],
    answer: 0,
    verify: { ...CR, cases: [
      { run: B05(B05_TEST, true, "potions--;", 6), out: "5 0 6 0" },
      { run: B05("h.getHealth() < 6 && potions > 0", true, "potions--;", 6), out: "4 0 9 1" },
      { run: B05(B05_TEST, false, "potions--;", 6), out: "5 0 3 0" },
      { run: B05("h.getHealth() <= 6 || potions > 0", true, "potions--;", 6), out: "6 2 0 -3" },
    ] } },

  { id: "pm3b-06", skill: "string", type: "mcq", topic: "2.10",
    stem: "A hall of 5 rows with 6 tiles in each is stored as one `String`, row after row. The tile at index k is in row `k / 6` and column `k % 6`, both counting from 0. Consider the following code segment.",
    code: B06(B06_KEY),
    question: "What is printed as a result of executing the code segment?",
    choices: ["1 5 #", "1 5 m", "1 5 $", "5 1 ."], mono: true,
    why: [
      "`T` is at index 11, so its row is `11 / 6`, which is 1, and its column is `11 % 6`, which is 5. The tile directly above is one whole row earlier: 6 characters back, at index 5, which is `#`.",
      "`k - 1` is the tile to the LEFT, in the same row. One row up is 6 characters earlier.",
      "Adding a row goes DOWN to the tile below, index 17. The code takes away a row.",
      "This swaps row and column. `/` counts the whole rows and `%` gives the place within the row.",
    ],
    answer: 0,
    verify: { cases: [
      { run: B06(B06_KEY), out: "1 5 #" },
      { run: B06(B06_LEFT), out: "1 5 m" },
      { run: B06(B06_BELOW), out: "1 5 $" },
      { run: B06(B06_SWAP), out: "5 1 ." },
    ] } },

  { id: "pm3b-07", skill: "string", type: "mcq", topic: "2.10",
    stem: "Consider the following code segment.",
    code: B07("s.length() - 1", "i >= 0", "i -= 3"),
    question: "What is printed as a result of executing the code segment?",
    choices: ["sash", "dosc", "csod", "sdraobssehc"], mono: true,
    why: [
      "`i` starts at the last index, 10, and goes down by 3: 10, 7, 4, 1. The characters there are s, a, s, h.",
      "This starts one index too early, at `s.length() - 2`, and so skips the last character.",
      "This starts at index 0 and counts up by 3. The loop here starts at the last index and goes backward.",
      "This takes every character from the end, as if the step were `i--`. The step is 3, so most characters are skipped.",
    ],
    answer: 0,
    verify: { cases: [
      { run: B07("s.length() - 1", "i >= 0", "i -= 3"), out: "sash" },
      { run: B07("s.length() - 2", "i >= 0", "i -= 3"), out: "dosc" },
      { run: B07("0", "i < s.length()", "i += 3"), out: "csod" },
      { run: B07("s.length() - 1", "i >= 0", "i--"), out: "sdraobssehc" },
    ] } },

  { id: "pm3b-08", skill: "for", type: "mcq", topic: "2.8",
    stem: "The sum of the odd numbers from 3 to 19, inclusive, is 99.",
    question: "Which of the following code segments prints that sum?",
    choices: [B08_KEY, B08_EVEN, B08_LT, B08_COUNT], mono: true,
    why: [
      "`k` counts from 3 to 19, and only the odd values, the ones with a remainder of 1 when divided by 2, are added to `sum`.",
      "`k % 2 == 0` is true for the EVEN numbers. Odd numbers have a remainder of 1.",
      "`k < 19` leaves out 19, which is odd and belongs in the sum. The test must be `k <= 19`.",
      "`sum++` counts the odd numbers instead of adding them. It prints 9.",
    ],
    answer: 0,
    verify: { cases: [
      { run: B08_KEY, out: "99" },
      { run: B08_EVEN, out: "88" },
      { run: B08_LT, out: "80" },
      { run: B08_COUNT, out: "9" },
    ] } },

  { id: "pm3b-09", skill: "for", type: "mcq", topic: "2.8",
    stem: "Consider the following code segment.",
    code: B09_GIVEN,
    question: "Which of the following code segments prints exactly the same output?",
    choices: [B09_KEY, B09_FIRST, B09_LT17, B09_NONE], mono: true,
    why: [
      "The start goes before the loop, the test goes in the while, and the update goes at the END of the body, after the print. It prints 2,7,12,17,.",
      "The update runs before the print, so the first value printed is 7, not 2.",
      "`k < 17` stops before 17, which the for loop prints because `17 < 20` is true.",
      "The while test is the condition to keep going. `k >= 20` is false at the start, so nothing is printed.",
    ],
    answer: 0,
    verify: { cases: [
      { run: B09_GIVEN, out: "2,7,12,17," },
      { run: B09_KEY, out: "2,7,12,17," },
      { run: B09_FIRST, out: "7,12,17,22," },
      { run: B09_LT17, out: "2,7,12," },
      { run: B09_NONE, out: "" },
    ] } },

  { id: "pm3b-10", skill: "string", type: "mcq", topic: "2.8",
    stem: "The following code segment is intended to count how many times `at` appears in `s`, but it does not work as intended.",
    code: B10_GIVEN,
    question: "Which of the following versions works as intended?",
    choices: [B10_KEY, B10_LE, B10_ONE, B10_EQ], mono: true,
    why: [
      "The last pair starts at index `s.length() - 2`, and `i < s.length() - 1` includes it. The original stops one pair early and misses the final `at`.",
      "`i <= s.length() - 1` lets `i` reach the last index, and `substring(i, i + 2)` then runs past the end and throws a `StringIndexOutOfBoundsException`.",
      "Starting at 1 skips the first pair, so the `at` at the start of the String is not counted.",
      "`==` compares references, not the characters. The `equals` method is what compares Strings.",
    ],
    answer: 0,
    verify: { cases: [
      { run: B10_GIVEN, out: "2" },
      { run: B10_KEY, out: "3" },
      { run: B10_LE, throws: "StringIndexOutOfBoundsException" },
      { run: B10_ONE, out: "2" },
      { run: B10_EQ, out: "0" },
    ] } },

  { id: "pm3b-frq1", skill: "frq", type: "code", topic: "2.7", title: "Tonic or strike",
    prompt: "In a dungeon game, a `Hero` fights a `Monster`. Both have `String getName()`, `int getHealth()`, `int getAttack()`, `boolean isAlive()`, and `void takeDamage(int n)`, which lowers the health by n and never below 0. The `Hero` also has `int heal(int n)`, which raises the health by n but never above the starting health, and **returns the amount of health actually gained**. `Combat.damage(int attackPower, int defense)` returns the attack power minus the defense, but never less than 1.\n\nThe variables `hero` (a `Hero`), `monster` (a `Monster`), and `maxRounds` (an `int`, at least 1) have already been declared and given values. Both are alive at the start. Write a code segment that plays the fight one round at a time. The first round is round 1. The fight ends as soon as either one falls or `maxRounds` rounds have been played. In each round:\n\n- On an odd round, the hero drinks a tonic: `hero.heal(5)`. The hero does not attack.\n- On an even round, the hero hits the monster for `Combat.damage(hero.getAttack(), 2)`. The hero does not drink.\n- Then, if the monster is still alive, it hits the hero for `Combat.damage(monster.getAttack(), 1)`.\n\nAfter the fight, print three lines: `Rounds: ` and the number of rounds played, `Healed: ` and the total health the hero gained from the tonics, and `Result: ` followed by `Won` if the monster fell, `Lost` if the hero fell, or `Draw` if both are still alive.\n\n" + TAIL_Q,
    sample: "With a hero of health 15 and attack 6 that has already taken 8 damage, a monster of health 12 and attack 4, and `maxRounds` equal to 6, the code segment prints\n\nRounds: 6\nHealed: 15\nResult: Won",
    rows: [
      { name: "Repeats while the fight goes on", earns: "Uses one loop whose condition requires all three: fewer than `maxRounds` rounds played, the hero alive, and the monster alive, joined with `&&`." },
      { name: "Counts the rounds", earns: "Adds 1 to a round counter exactly once for each round, starting at 0, so that the first round is round 1." },
      { name: "One action each round", earns: "Uses `rounds % 2` to choose between the tonic and the hit, in an if/else (or an equivalent), so that the hero never does both in one round." },
      { name: "Adds what heal returns", earns: "Adds the value returned by `hero.heal(5)` to the total, rather than adding 5 each time or working it out from the health." },
      { name: "The hero's hit", earns: "On an even round, hits the monster with `Combat.damage(hero.getAttack(), 2)` and passes the result to `takeDamage`." },
      { name: "The monster's hit and its guard", earns: "Hits the hero with `Combat.damage(monster.getAttack(), 1)` in every round, but only if the monster is still alive." },
      { name: "Result and prints", earns: "Prints `Won`, `Lost`, or `Draw` so that exactly one is printed, and the three labeled lines once, after the loop." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. Two separate `if` statements that can run in the same round do not earn One action each round. Adding 5 to the total in every tonic round does not earn Adds what heal returns, because a hero near full health gains less than 5. A loop condition joined with `||` does not earn Repeats while the fight goes on. Changing a health in any way other than `takeDamage` and `heal` does not earn the rows that use them.",
    solution: B1_SOL,
    verify: { ...CR, cases: [
      b1(15, 6, 12, 4, 6, 8, "Rounds: 6\nHealed: 15\nResult: Won"),
      b1(15, 6, 12, 4, 1, 0, "Rounds: 1\nHealed: 0\nResult: Draw"),
      b1(15, 6, 12, 4, 2, 0, "Rounds: 2\nHealed: 0\nResult: Draw"),
      b1(10, 3, 30, 6, 8, 0, "Rounds: 2\nHealed: 0\nResult: Lost"),
      b1(20, 9, 8, 2, 5, 0, "Rounds: 4\nHealed: 2\nResult: Won"),
      b1(30, 4, 40, 2, 3, 12, "Rounds: 3\nHealed: 10\nResult: Draw"),
      b1(6, 5, 9, 7, 6, 0, "Rounds: 1\nHealed: 0\nResult: Lost"),
    ] } },

  { id: "pm3b-frq2", skill: "frq", type: "code", topic: "2.10", title: "Splitting a code",
    prompt: "A locker code is a mix of letters and digits. The variable `code` has already been declared and holds a `String` of one or more characters, each of them a letter or a digit (`0` through `9`).\n\nWrite a code segment that prints three lines:\n\n1. `Letters: ` followed by the letters of `code`, in their original order, with the digits left out\n2. `Digits: ` followed by the digits of `code`, in their original order, with the letters left out\n3. `Longest: ` followed by the length of the longest run of digits that sit next to each other in `code` (0 if there are no digits)\n\nA run can end at the end of the `String`.\n\n" + TAIL,
    sample: "If `code` is `\"a12b345c6\"`, the code segment prints\n\nLetters: abc\nDigits: 123456\nLongest: 3",
    rows: [
      { name: "Traverses the code", earns: "Visits every character of `code` with a loop, including the first and the last, without going past the end." },
      { name: "Recognizes a digit", earns: "Tests whether a one-character `String` is a digit with `indexOf` on `\"0123456789\"` (or with `compareTo`), never with `==`." },
      { name: "Builds the letters", earns: "Builds a `String` of only the characters that are not digits, in order, starting from the empty `String`." },
      { name: "Builds the digits", earns: "Builds a `String` of only the digits, in order, starting from the empty `String`." },
      { name: "Counts a run", earns: "Adds 1 to a run counter for each digit and sets it back to 0 at each letter." },
      { name: "Keeps the longest, even at the end", earns: "Compares the run counter with the longest so far when a digit is added (or at a letter and again after the loop), so that a run that lasts to the end of the `String` is counted." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after the loop." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. Updating the longest run only at a letter does not earn Keeps the longest, even at the end, unless the code also checks after the loop. A run counter that is never reset does not earn Counts a run. Printing the number of digits instead of the longest run does not earn Counts a run or the longest row. Using `charAt` or `char` does not earn Recognizes a digit.",
    solution: B2_SOL,
    verify: { cases: [
      b2("a12b345c6", "Letters: abc\nDigits: 123456\nLongest: 3"),
      b2("abc", "Letters: abc\nDigits:\nLongest: 0"),
      b2("7", "Letters:\nDigits: 7\nLongest: 1"),
      b2("k", "Letters: k\nDigits:\nLongest: 0"),
      b2("ab9876", "Letters: ab\nDigits: 9876\nLongest: 4"),
      b2("42", "Letters:\nDigits: 42\nLongest: 2"),
      b2("1a22b333", "Letters: ab\nDigits: 122333\nLongest: 3"),
      b2("x5y55", "Letters: xy\nDigits: 555\nLongest: 2"),
    ] } },
];

export default {
  forms: [
    { id: "pm3a", name: "Practice Midterm 3 Practice A", group: GROUP, date: DATE, items: pm3a },
    { id: "pm3b", name: "Practice Midterm 3 Practice B", group: GROUP, date: DATE, items: pm3b },
  ],
};
