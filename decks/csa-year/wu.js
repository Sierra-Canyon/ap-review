// AP CSA midterm warm-up practice: six forms, one for each Midterm warm-up quiz (11/30 to 12/10).
// Shape of every warm-up: 2 multiple choice, then 1 free response scored on 4 rows (6 points).
// In every mcq the key is written first and answer is 0 (the site shuffles).
// Settings: a parking lot, a garden bed, a cinema, a bus pass, a hiking trail, dice rolls, a loyalty card, a hike,
// a Hero against a Slime, a shopping list, a voice message. The crawler classes are defined in verify only.

const GROUP = "Midterm warm-ups";
const REF = "Use only `String` methods from the Java Quick Reference: `length`, `substring`, `indexOf`, `equals`, and `compareTo`.";
const TAIL = "Write the code segment as it would appear inside `main`. Do not write any methods, and do not use arrays. " + REF;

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

// ---------- Warm-up 1 Practice: Strings in One Main ----------
// A parking lot as one String (rebuild with substring), a garden bed as rows of one String (index to row and plot),
// and a cinema chart (book the first open seat).

const LOT = (first, leaving, second) => `String lot = "..C.C.";
int spot = 3;
lot = ${first};
int leaving = lot.indexOf("C")${leaving};
lot = ${second};
System.out.println(lot);`;
const LOT_FIRST = 'lot.substring(0, spot) + "C" + lot.substring(spot + 1)';
const LOT_FIRST_BAD = 'lot.substring(0, spot) + "C" + lot.substring(spot)';
const LOT_SECOND = 'lot.substring(0, leaving) + "." + lot.substring(leaving + 1)';
const LOT_SECOND_BAD = 'lot.substring(0, leaving) + "." + lot.substring(leaving)';

const BED = (second, line) => `int plotsPerRow = 5;
String bed = "....rr...t..r.t";
int first = bed.indexOf("t");
int second = ${second};
System.out.println(${line});`;
const BED_SECOND = 'first + 1 + bed.substring(first + 1).indexOf("t")';
const BED_LINE = '"Row " + second / plotsPerRow + ", plot " + second % plotsPerRow';
const BED_LINE_SWAP = '"Row " + second % plotsPerRow + ", plot " + second / plotsPerRow';

const CINEMA = (chart, perRow) => `String chart = "${chart}";
int seatsPerRow = ${perRow};`;
const CINEMA_SOL = `int at = chart.indexOf("o");
if (at >= 0)
{
    chart = chart.substring(0, at) + "x" + chart.substring(at + 1);
    System.out.println(chart);
    System.out.println("Booked: row " + (at / seatsPerRow + 1) + ", seat " + (at % seatsPerRow + 1));
}
else
{
    System.out.println(chart);
    System.out.println("Sold out");
}`;
const cin = (chart, perRow, out) => ({ run: CINEMA(chart, perRow) + "\n" + CINEMA_SOL, out });

const wu1p = [
  { id: "wu1p-01", skill: "string", type: "mcq", topic: "2.10",
    stem: "A parking lot is stored as one `String`, one character for each spot: `.` is an empty spot and `C` is a car. Consider the following code segment.",
    code: LOT(LOT_FIRST, "", LOT_SECOND),
    question: "What is printed as a result of executing the code segment?",
    choices: ["...CC.", "...CCC.", "..C.C.", "...C.C."], mono: true,
    why: [
      "The first line puts a car in spot 3, which makes `\"..CCC.\"`. The first `C` is then at index 2, and the second line puts an empty spot there. Each line keeps the part before the changed spot and the part after it, so the length stays 6.",
      "`substring(leaving)` starts AT the spot being changed, so the old `C` is kept and the lot grows by one character. To skip the old character, start at `leaving + 1`.",
      "This takes the car from index 3, one spot too far right. `indexOf(\"C\")` is already the index of the first car, so adding 1 points at the next spot.",
      "`substring(spot)` in the first line starts at the spot being replaced, so the old `.` stays and the lot grows. The car is then placed correctly but the lot has 7 characters.",
    ],
    answer: 0,
    verify: { cases: [
      { run: LOT(LOT_FIRST, "", LOT_SECOND), out: "...CC." },
      { run: LOT(LOT_FIRST, "", LOT_SECOND_BAD), out: "...CCC." },
      { run: LOT(LOT_FIRST, " + 1", LOT_SECOND), out: "..C.C." },
      { run: LOT(LOT_FIRST_BAD, "", LOT_SECOND), out: "...C.C." },
    ] } },

  { id: "wu1p-02", skill: "string", type: "mcq", topic: "2.10",
    stem: "A garden bed has 3 rows of 5 plots and is stored as one `String`, row after row. A `t` is a tomato plant. Consider the following code segment, which finds the second tomato plant.",
    code: BED(BED_SECOND, BED_LINE),
    question: "What is printed as a result of executing the code segment?",
    choices: ["Row 2, plot 4", "Row 0, plot 4", "Row 2, plot 3", "Row 4, plot 2"], mono: true,
    why: [
      "The first `t` is at index 9. The rest of the bed starts at index 10, and its first `t` is 4 characters in, so the second `t` is at `9 + 1 + 4`, which is 14. Then `14 / 5` is the row, 2, and `14 % 5` is the plot, 4.",
      "`indexOf` on the rest of the bed counts from the start of the rest, not from the start of the whole String. The index must be added to `first + 1`.",
      "This leaves out the `+ 1`. The rest begins at `first + 1`, so the offset has to include it.",
      "This prints the plot first and the row second. `/` gives the row and `%` gives the plot.",
    ],
    answer: 0,
    verify: { cases: [
      { run: BED(BED_SECOND, BED_LINE), out: "Row 2, plot 4" },
      { run: BED('bed.substring(first + 1).indexOf("t")', BED_LINE), out: "Row 0, plot 4" },
      { run: BED('first + bed.substring(first + 1).indexOf("t")', BED_LINE), out: "Row 2, plot 3" },
      { run: BED(BED_SECOND, BED_LINE_SWAP), out: "Row 4, plot 2" },
    ] } },

  { id: "wu1p-f1", skill: "frq", type: "code", topic: "2.10", title: "Booking a seat",
    prompt: "A cinema stores the seating chart for one show in the `String` variable `chart`, one character for each seat, row after row. An `o` is an open seat and an `x` is a taken seat. The `int` variable `seatsPerRow` holds the number of seats in each row, and `chart.length()` is a multiple of `seatsPerRow`.\n\nWrite a code segment that books the open seat with the smallest index. If there is an open seat, change it to `x` in `chart`, then print the updated chart on one line, then print `Booked: row ` followed by the row number, `, seat `, and the seat number. Rows and seats are numbered from 1. If no seat is open, print the chart unchanged and then `Sold out`.\n\n" + TAIL,
    sample: "If `seatsPerRow` is 4 and `chart` is `\"xxxxxxoxxoox\"`, the code segment prints\n\nxxxxxxxxxoox\nBooked: row 2, seat 3",
    rows: [
      { name: "Finds the seat", earns: "Uses `indexOf(\"o\")` for the first open seat and checks for -1 (no open seat) before changing the chart." },
      { name: "Rebuilds the chart", earns: "Assigns `chart` a new String made of everything before the seat, `\"x\"`, and everything after it (`substring(0, at)` and `substring(at + 1)`), so the length is unchanged." },
      { name: "Row and seat", earns: "Finds the row with `/ seatsPerRow` and the seat with `% seatsPerRow`, and adds 1 to each so they count from 1." },
      { name: "Prints the results", earns: "Prints the updated chart and the `Booked: ` line when a seat was booked, and the unchanged chart and `Sold out` when none was open." },
    ],
    notes: "One point for each row. Award a row for what the code actually does, and ignore small typing slips that do not change the logic. Using `substring(at)` instead of `substring(at + 1)` does not earn Rebuilds the chart. Comparing with `==` anywhere does not earn Finds the seat.",
    solution: CINEMA_SOL,
    verify: { cases: [
      cin("xxxxxxoxxoox", 4, "xxxxxxxxxoox\nBooked: row 2, seat 3"),
      cin("oxxxxxxx", 4, "xxxxxxxx\nBooked: row 1, seat 1"),
      cin("xxxxxxxo", 4, "xxxxxxxx\nBooked: row 2, seat 4"),
      cin("xxxxxxxx", 4, "xxxxxxxx\nSold out"),
      cin("xxxoooxxx", 3, "xxxxooxxx\nBooked: row 2, seat 1"),
      cin("o", 1, "x\nBooked: row 1, seat 1"),
    ] } },
];

// ---------- Warm-up 2 Practice: Objects and substring ----------

const PASS = `class Pass
{
    private String code;
    private int rides;

    public Pass(String c, int r)
    {
        code = c;
        rides = r;
    }

    public String getCode()
    {
        return code;
    }

    public int getRides()
    {
        return rides;
    }

    public void use(int n)
    {
        rides = rides - n;
    }

    public void load(int n)
    {
        rides = rides + n;
    }
}`;

const P1 = (body) => `Pass pass = new Pass("B-4471", 8);
${body}
System.out.println(before + " " + after + " " + pass.getRides());`;
const P1_KEY = `int before = pass.getRides();
pass.use(3);
pass.load(10);
int after = pass.getRides();
pass.use(before);`;
const P1_STALE = `pass.use(3);
pass.load(10);
int before = pass.getRides();
int after = pass.getRides();
pass.use(before);`;
const P1_NOLOAD = `int before = pass.getRides();
pass.use(3);
int after = pass.getRides();
pass.use(before);`;
const P1_AFTER = `int before = pass.getRides();
pass.use(3);
pass.load(10);
int after = pass.getRides();
pass.use(after);`;

const P2 = (tail, mid, use) => `Pass pass = new Pass("K7284", 5);
String code = pass.getCode();
String tail = ${tail};
String mid = ${mid};
pass.use(${use});
System.out.println(tail + " " + mid + " " + pass.getRides());`;

const PASS_SOL = `Pass pass = new Pass(serial, 12);
int before = pass.getRides();
pass.use(5);
pass.load(20);
System.out.println("Before: " + before);
System.out.println("After: " + pass.getRides());
System.out.println("Route: " + serial.substring(1));`;
const ps = (serial, out) => ({ run: `String serial = "${serial}";\n${PASS_SOL}`, out });

const wu2p = [
  { id: "wu2p-01", skill: "objects", type: "mcq", topic: "1.14",
    stem: "The `Pass` class has a constructor `Pass(String c, int r)` that sets the code and the number of rides, the method `int getRides()`, the method `void use(int n)`, which takes n rides off the pass, and the method `void load(int n)`, which adds n rides. Consider the following code segment.",
    classes: PASS,
    code: P1(P1_KEY),
    question: "What is printed as a result of executing the code segment?",
    choices: ["8 15 7", "15 15 0", "8 5 -3", "8 15 0"], mono: true,
    why: [
      "`before` is a copy of the 8 rides the pass had when `getRides()` was called, and it never changes. The pass then goes to 5, then 15. The last call, `pass.use(before)`, takes 8 off, which leaves 7.",
      "This reads `before` after the pass has already changed. In the code, `getRides()` is called first, while the pass still has 8 rides.",
      "This skips `pass.load(10)`. `load` is a void method that adds rides, so the pass does go up by 10.",
      "The last call is `pass.use(before)`, which takes off 8, the value `before` kept. It does not take off `after`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: P1(P1_KEY), out: "8 15 7" },
      { run: P1(P1_STALE), out: "15 15 0" },
      { run: P1(P1_NOLOAD), out: "8 5 -3" },
      { run: P1(P1_AFTER), out: "8 15 0" },
    ] } },

  { id: "wu2p-02", skill: "objects", type: "mcq", topic: "1.15",
    stem: "The `Pass` class has a constructor `Pass(String c, int r)` that sets the code and the number of rides, the method `String getCode()`, the method `int getRides()`, and the method `void use(int n)`, which takes n rides off the pass. Consider the following code segment.",
    classes: PASS,
    code: P2("code.substring(1)", "code.substring(1, 3)", "tail.length()"),
    question: "What is printed as a result of executing the code segment?",
    choices: ["7284 72 1", "72 72 3", "7284 728 1", "7284 72 0"], mono: true,
    why: [
      "`substring(1)` is everything from index 1 to the end, `\"7284\"`, which has 4 characters. `substring(1, 3)` stops before index 3, so it is `\"72\"`. The pass starts with 5 rides and `use(4)` leaves 1.",
      "`substring(1)` with one number goes to the END of the String. Only `substring(1, 3)` stops at index 3.",
      "The second number of `substring` is not included, so `substring(1, 3)` ends at index 2 and gives 2 characters.",
      "`tail.length()` is 4, the length of `\"7284\"`, not the 5 characters of the whole code.",
    ],
    answer: 0,
    verify: { cases: [
      { run: P2("code.substring(1)", "code.substring(1, 3)", "tail.length()"), out: "7284 72 1" },
      { run: P2("code.substring(1, 3)", "code.substring(1, 3)", "tail.length()"), out: "72 72 3" },
      { run: P2("code.substring(1)", "code.substring(1, 4)", "tail.length()"), out: "7284 728 1" },
      { run: P2("code.substring(1)", "code.substring(1, 3)", "code.length()"), out: "7284 72 0" },
    ] } },

  { id: "wu2p-f1", skill: "frq", type: "code", topic: "1.14", title: "The bus pass",
    prompt: "A transit app keeps track of bus passes. A `Pass` object has the methods `String getCode()`, `int getRides()`, `void use(int n)` (takes n rides off the pass), and `void load(int n)` (adds n rides). The constructor is `Pass(String c, int r)`.\n\nThe variable `serial` (a `String` of at least 2 characters, such as `\"R814\"`) has already been declared and given a value. Write a code segment that does the following, in order:\n\n- Creates a `Pass` variable named `pass` with the code `serial` and 12 rides.\n- Uses `use` to take 5 rides off the pass, and then `load` to add 20.\n- Prints `Before: ` and the number of rides the pass had before those two calls, then `After: ` and the number of rides it has now, then `Route: ` and `serial` without its first character.\n\n" + TAIL,
    sample: "If `serial` is `\"R814\"`, the code segment prints\n\nBefore: 12\nAfter: 27\nRoute: 814",
    classes: PASS,
    rows: [
      { name: "Creates the pass", earns: "Declares `Pass pass` and creates it with `new Pass(serial, 12)`, with the arguments in that order." },
      { name: "Keeps the value before it changes", earns: "Stores `pass.getRides()` in a variable BEFORE calling `use` and `load`, and uses that variable for the `Before` line." },
      { name: "Calls the void methods", earns: "Calls `pass.use(5)` and `pass.load(20)` as statements of their own, without assigning or printing what they return." },
      { name: "Prints the results", earns: "Prints the three labeled lines, with `After` read from `getRides()` after the calls and `Route` made with `substring(1)`." },
    ],
    notes: "One point for each row. Award a row for what the code actually does, and ignore small typing slips that do not change the logic. Reading `getRides()` for the Before line after the two calls does not earn Keeps the value before it changes. Writing a variable assignment such as `int left = pass.use(5);` does not earn Calls the void methods, because `void` gives back no value. `substring(1, 3)` does not earn the Route part of Prints the results.",
    solution: PASS_SOL,
    verify: { cases: [
      ps("R814", "Before: 12\nAfter: 27\nRoute: 814"),
      ps("Q7", "Before: 12\nAfter: 27\nRoute: 7"),
      ps("ab-2231-z", "Before: 12\nAfter: 27\nRoute: b-2231-z"),
    ] } },
];

// ---------- Warm-up 3 Practice: Traversing a String ----------

const TRAIL1 = (header) => `String trail = "DDFUUU";
int repeats = 0;
${header}
{
    if (trail.substring(i, i + 1).equals(trail.substring(i + 1, i + 2)))
    {
        repeats++;
    }
}
System.out.println(repeats);`;
const T1_HOLE = "/* missing loop header */";
const t1h = (h) => TRAIL1(h);
const H_KEY = "for (int i = 0; i < trail.length() - 1; i++)";
const H_PAST = "for (int i = 0; i < trail.length(); i++)";
const H_SHORT = "for (int i = 0; i < trail.length() - 2; i++)";
const H_LATE = "for (int i = 1; i < trail.length() - 1; i += 1)";

const TRAIL2 = (test, header) => `String trail = "UDUUFU";
int ups = 0;
${header}
{
    if (trail.substring(i, i + 1)${test})
    {
        ups++;
    }
}
System.out.println(ups);`;
const T2_EQ = '.equals("U")';
const T2_HEAD = "for (int i = 0; i < trail.length(); i++)";

const TRAIL_SOL = `int ups = 0;
int repeats = 0;
for (int i = 0; i < trail.length(); i++)
{
    String step = trail.substring(i, i + 1);
    if (step.equals("U"))
    {
        ups++;
    }
    if (i < trail.length() - 1 && step.equals(trail.substring(i + 1, i + 2)))
    {
        repeats++;
    }
}
System.out.println("Ups: " + ups);
System.out.println("Repeats: " + repeats);`;
const tr = (trail, ups, repeats) => ({ run: `String trail = "${trail}";\n${TRAIL_SOL}`, out: `Ups: ${ups}\nRepeats: ${repeats}` });

const wu3p = [
  { id: "wu3p-01", skill: "string", type: "mcq", topic: "2.10",
    stem: "A hiking trail is stored as a `String` of steps: `U` for uphill, `D` for downhill, and `F` for flat. The following code segment is intended to print 3, the number of steps that are the same as the step right after them.",
    code: TRAIL1(T1_HOLE),
    question: "Which of the following can replace `/* missing loop header */` so that the code segment works as intended?",
    choices: [H_KEY, H_PAST, H_SHORT, H_LATE], mono: true,
    why: [
      "The code looks at the step at `i` and the step at `i + 1`. The last value `i` can have is `trail.length() - 2`, so the test `i < trail.length() - 1` stops in time and still checks every pair.",
      "When `i` is the last index, `substring(i + 1, i + 2)` goes past the end of the String and throws a `StringIndexOutOfBoundsException`.",
      "`i < trail.length() - 2` stops one pair too soon. The last pair, the two final `U` characters, is never compared, and the code prints 2.",
      "Starting at 1 skips the first pair, the two `D` characters, so the code prints 2.",
    ],
    answer: 0,
    verify: { cases: [
      { run: TRAIL1(H_KEY), out: "3" },
      { run: TRAIL1(H_PAST), throws: "StringIndexOutOfBoundsException" },
      { run: TRAIL1(H_SHORT), out: "2" },
      { run: TRAIL1(H_LATE), out: "2" },
    ] } },

  { id: "wu3p-02", skill: "string", type: "mcq", topic: "2.10",
    stem: "A hiking trail is stored as a `String` of steps: `U` for uphill, `D` for downhill, and `F` for flat. Consider the following code segment.",
    code: TRAIL2(' == "U"', T2_HEAD),
    question: "What is printed as a result of executing the code segment?",
    choices: ["0", "4", "3", "Nothing is printed. A StringIndexOutOfBoundsException is thrown."], mono: false,
    why: [
      "`==` on Strings compares whether both names refer to the same object. `substring` builds a new String each time, so it is never the same object as the literal `\"U\"`, and the test is never true. `equals` is the way to compare the characters.",
      "This is the count of `U` steps, which is what `equals(\"U\")` would give. The code uses `==`, so the test is never true.",
      "This is the count if the loop stopped one step early. The loop test is `i < trail.length()`, which visits every step, but the `==` test is never true.",
      "`substring(i, i + 1)` with `i` up to `trail.length() - 1` stays inside the String, so no exception is thrown.",
    ],
    answer: 0,
    verify: { cases: [
      { run: TRAIL2(' == "U"', T2_HEAD), out: "0" },
      { run: TRAIL2(T2_EQ, T2_HEAD), out: "4" },
      { run: TRAIL2(T2_EQ, "for (int i = 0; i < trail.length() - 1; i++)"), out: "3" },
      { run: TRAIL2(T2_EQ, "for (int i = 0; i <= trail.length(); i++)"), throws: "StringIndexOutOfBoundsException" },
    ] } },

  { id: "wu3p-f1", skill: "frq", type: "code", topic: "2.10", title: "The trail log",
    prompt: "A hiking app records a trail as a `String`, one character for each step: `U` for uphill, `D` for downhill, and `F` for flat. The variable `trail` has already been declared and holds one or more characters.\n\nWrite a code segment that prints two lines:\n\n1. `Ups: ` followed by the number of steps that are `U`\n2. `Repeats: ` followed by the number of steps that are the same as the step right after them\n\nFor example, in `\"UUDFFU\"` the first `U` and the first `F` are each followed by the same step, so there are 2 repeats.\n\n" + TAIL,
    sample: "If `trail` is `\"UUDFFU\"`, the code segment prints\n\nUps: 3\nRepeats: 2",
    rows: [
      { name: "Visits every step", earns: "Uses a loop over the indexes of `trail`, from the first step through the last, so a `U` at the end is counted." },
      { name: "Counts the uphill steps", earns: "Adds 1 for each step that is `U`, comparing one-character Strings with `equals`, never with `==`." },
      { name: "Compares neighbors safely", earns: "Compares each step with the next one using `substring`, and never reads past the end: the last step has no next step and is not compared." },
      { name: "Prints the results", earns: "Prints both labeled lines once, after the loop." },
    ],
    notes: "One point for each row. Award a row for what the code actually does, and ignore small typing slips that do not change the logic. A loop that stops at `trail.length() - 1` for the whole segment does not earn Visits every step, because it leaves the last step out of the count of `U`. Code that throws a `StringIndexOutOfBoundsException` for any trail does not earn Compares neighbors safely. Using `charAt` or `char` does not earn Counts the uphill steps.",
    solution: TRAIL_SOL,
    verify: { cases: [
      tr("UUDFFU", 3, 2),
      tr("U", 1, 0),
      tr("DDDD", 0, 3),
      tr("FUUU", 3, 2),
      tr("DFDF", 0, 0),
      tr("UD", 1, 0),
    ] } },
];

// ---------- Warm-up 4 Practice: if and Boolean logic ----------

const ROLL = (a, b, c) => `int roll = 20;
${a}
${b}
${c}`;
const R_HIT = `if (roll >= 10)
{
    System.out.print("hit ");
}`;
const R_CRIT_ELSE = `else if (roll >= 20)
{
    System.out.print("crit ");
}`;
const R_CRIT_IF = `if (roll >= 20)
{
    System.out.print("crit ");
}`;
const R_HIT_ELSE = `else if (roll >= 10)
{
    System.out.print("hit ");
}`;
const R_GRAZE = `if (roll >= 2)
{
    System.out.print("graze ");
}
else
{
    System.out.print("miss ");
}`;
const R_GRAZE_ELSE = R_GRAZE.replace(/^if/, "else if");
const rollKey = ROLL(R_HIT, R_CRIT_ELSE, R_GRAZE);
const rollB = ROLL(R_CRIT_IF, R_HIT_ELSE, R_GRAZE);
const rollC = ROLL(R_HIT, R_CRIT_IF, R_GRAZE);
const rollD = ROLL(R_HIT, R_CRIT_ELSE, R_GRAZE_ELSE);

const DM = (expr) => `String s = "";
for (int coins = 3; coins <= 7; coins++)
{
    for (int tickets = -1; tickets <= 3; tickets++)
    {
        if ((${expr}) != !(coins >= 5 && tickets > 0))
        {
            s += "x";
        }
    }
}
System.out.println("differences: " + s.length());`;
const DM_ONE = (expr, coins, tickets) => `int coins = ${coins};
int tickets = ${tickets};
System.out.println((${expr}) + " " + !(coins >= 5 && tickets > 0));`;

const CARD_SOL = `if (member && visits >= 10)
{
    System.out.println("Level: Gold");
}
else if (visits > 0 && spent / visits >= 15)
{
    System.out.println("Level: Silver");
}
else if (member || visits >= 5)
{
    System.out.println("Level: Bronze");
}
else
{
    System.out.println("Level: Guest");
}`;
const card = (member, visits, spent, level) => ({ run: `boolean member = ${member};\nint visits = ${visits};\nint spent = ${spent};\n${CARD_SOL}`, out: "Level: " + level });

const wu4p = [
  { id: "wu4p-01", skill: "if", type: "mcq", topic: "2.3",
    stem: "A game prints a result for an attack roll. Consider the following code segment.",
    code: rollKey,
    question: "What is printed as a result of executing the code segment?",
    choices: ["hit graze", "crit graze", "hit crit graze", "hit"], mono: false,
    why: [
      "The first chain stops at its FIRST true test. `roll >= 10` is true, so `hit` prints and the `else if` is skipped. The second `if` is a new statement, so it is tested too, and `roll >= 2` is true.",
      "This picks the most specific branch. A chain does not look for the best match, it stops at the first true test, and `roll >= 10` comes first.",
      "This treats the `else if` as a separate `if`. Because it is joined to the first `if` with `else`, it is skipped once `roll >= 10` has run.",
      "The second `if` is not part of the first chain. It is tested on its own, and `roll >= 2` is true.",
    ],
    answer: 0,
    verify: { cases: [
      { run: rollKey, out: "hit graze " },
      { run: rollB, out: "crit graze " },
      { run: rollC, out: "hit crit graze " },
      { run: rollD, out: "hit " },
    ] } },

  { id: "wu4p-02", skill: "bool", type: "mcq", topic: "2.6",
    stem: "A prize booth gives out a sticker when `!(coins >= 5 && tickets > 0)` is true, where `coins` and `tickets` are int variables.",
    question: "Which of the following expressions is equivalent for all values of `coins` and `tickets`?",
    choices: ["coins < 5 || tickets <= 0", "coins < 5 && tickets <= 0", "coins <= 5 || tickets < 0", "coins < 5 || tickets > 0"], mono: true,
    why: [
      "De Morgan: `!(p && q)` is `!p || !q`. The opposite of `>=` is `<`, and the opposite of `>` is `<=`.",
      "Each part is negated correctly, but the `&&` must become `||`.",
      "The opposite of `>=` is `<`, not `<=`, and the opposite of `>` is `<=`, not `<`. With coins equal to 5 and tickets equal to 2, the original is false and this is true.",
      "The `!` has to reach both parts. `tickets > 0` must become `tickets <= 0`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: DM("coins < 5 || tickets <= 0"), out: "differences: 0" },
      { run: DM_ONE("coins < 5 && tickets <= 0", 2, 3), out: "false true" },
      { run: DM_ONE("coins <= 5 || tickets < 0", 5, 2), out: "true false" },
      { run: DM_ONE("coins < 5 || tickets > 0", 7, 2), out: "true false" },
    ] } },

  { id: "wu4p-f1", skill: "frq", type: "code", topic: "2.5", title: "The loyalty card",
    prompt: "A coffee shop gives each customer a level. The variables `visits` (an `int`, the number of visits, 0 or more), `spent` (an `int`, the dollars spent in all), and `member` (a `boolean`) have already been declared and given values.\n\nWrite a code segment that prints exactly one line, `Level: ` followed by the first level in this list that applies:\n\n1. `Gold`, if the customer is a member and has made 10 or more visits.\n2. `Silver`, if the customer has made at least one visit and `spent / visits` (integer division) is 15 or more.\n3. `Bronze`, if the customer is a member or has made 5 or more visits.\n4. `Guest`, otherwise.\n\nThe code segment must not divide by 0 when `visits` is 0.\n\n" + TAIL,
    sample: "If `member` is `false`, `visits` is 4, and `spent` is 70, the code segment prints\n\nLevel: Silver",
    rows: [
      { name: "Gold first", earns: "Tests `member && visits >= 10` as the first test of an if chain and prints `Level: Gold` for it." },
      { name: "Silver without dividing by 0", earns: "Tests `visits > 0` and `spent / visits >= 15`, joined with `&&` and with `visits > 0` written first, so no division happens when `visits` is 0." },
      { name: "Bronze", earns: "Tests `member || visits >= 5` correctly, as a later `else if` in the same chain." },
      { name: "Exactly one line", earns: "Ends the chain with an `else` that prints `Level: Guest`, so exactly one `Level:` line prints for any customer." },
    ],
    notes: "One point for each row. Award a row for what the code actually does, and ignore small typing slips that do not change the logic. Putting `spent / visits >= 15` before `visits > 0` does not earn Silver without dividing by 0, because it throws an `ArithmeticException` when `visits` is 0. Separate `if` statements that can print two lines for one customer do not earn Exactly one line, and do not earn Gold first either when Gold is not tested before the others.",
    solution: CARD_SOL,
    verify: { cases: [
      card("true", 12, 300, "Gold"),
      card("false", 12, 300, "Silver"),
      card("false", 0, 0, "Guest"),
      card("false", 0, 40, "Guest"),
      card("true", 3, 10, "Bronze"),
      card("false", 6, 30, "Bronze"),
      card("false", 4, 63, "Silver"),
      card("false", 4, 59, "Guest"),
      card("true", 0, 0, "Bronze"),
      card("true", 10, 100, "Gold"),
    ] } },
];

// ---------- Warm-up 5 Practice: A while loop with objects ----------

const HIKE = (test, bump) => `int water = 20;
int hours = 0;
int miles = 0;
while (${test})
{
${bump ? "" : "    hours++;\n"}    if (hours % 2 == 0)
    {
        water -= 5;
    }
    else
    {
        water -= 2;
    }
    miles += 3;
${bump ? "    hours++;\n" : ""}}
System.out.println(hours + " " + water + " " + miles);`;

const FIGHT = (loop, hit) => `Hero hero = new Hero("Mira", 12, 5);
Monster slime = new Monster("Slime", 16, 2, 0, 0);
int rounds = 0;
while (${loop})
{
    slime.takeDamage(Combat.damage(hero.getAttack(), 1));
${hit}
    rounds++;
}
System.out.println(rounds + " " + hero.getHealth() + " " + slime.getHealth());`;
const F_HIT = "    hero.takeDamage(Combat.damage(slime.getAttack(), 3));";
const F_GUARD = "    if (slime.isAlive())\n    {\n        hero.takeDamage(Combat.damage(slime.getAttack(), 3));\n    }";
const F_RAW = "    hero.takeDamage(slime.getAttack() - 3);";

const AMBUSH_SOL = `int rounds = 0;
while (hero.isAlive() && monster.isAlive())
{
    rounds++;
    monster.takeDamage(Combat.damage(hero.getAttack(), 2));
    if (monster.isAlive())
    {
        hero.takeDamage(Combat.damage(monster.getAttack() + rounds, 1));
    }
}
System.out.println("Rounds: " + rounds);
if (hero.isAlive())
{
    System.out.println("Winner: " + hero.getName());
}
else
{
    System.out.println("Winner: " + monster.getName());
}
System.out.println("Hero health: " + hero.getHealth());`;
const amb = (hh, ha, mh, ma, out) => ({
  run: `Hero hero = new Hero("Ines", ${hh}, ${ha});\nMonster monster = new Monster("Wraith", ${mh}, ${ma}, 0, 0);\n${AMBUSH_SOL}`, out });

const wu5p = [
  { id: "wu5p-01", skill: "while", type: "mcq", topic: "2.7",
    stem: "A hiker starts with 20 units of water and walks 3 miles each hour. Consider the following code segment.",
    code: HIKE("water > 0 && miles < 9", false),
    question: "What is printed as a result of executing the code segment?",
    choices: ["3 11 9", "6 -1 18", "4 6 12", "3 8 9"], mono: true,
    why: [
      "The loop keeps going only while BOTH tests are true. Water goes 18, 13, 11 and miles go 3, 6, 9. After the third hour `miles < 9` is false, so the loop stops with `hours` at 3.",
      "This is the result of `||`. With `||` the loop keeps going until BOTH tests are false, so the hiker goes on until the water runs out and then some.",
      "This lets the loop run one hour too long, as if the test were `miles <= 9`. When `miles` is 9, `miles < 9` is false.",
      "`hours++` comes first in the loop body, so the first hour is hour 1, which is odd. The hiker drinks 2 in hour 1, 5 in hour 2, and 2 in hour 3.",
    ],
    answer: 0,
    verify: { cases: [
      { run: HIKE("water > 0 && miles < 9", false), out: "3 11 9" },
      { run: HIKE("water > 0 || miles < 9", false), out: "6 -1 18" },
      { run: HIKE("water > 0 && miles <= 9", false), out: "4 6 12" },
      { run: HIKE("water > 0 && miles < 9", true), out: "3 8 9" },
    ] } },

  { id: "wu5p-02", skill: "while", type: "mcq", topic: "2.7",
    stem: "A `Hero` fights a `Monster`. `getAttack()` gives an attack power, `takeDamage(int n)` lowers a health by n and never below 0, `isAlive()` is true while health is above 0, and `Combat.damage(attackPower, defense)` returns the attack power minus the defense, but never less than 1. Consider the following code segment.",
    code: FIGHT("hero.isAlive() && slime.isAlive()", F_HIT),
    question: "What is printed as a result of executing the code segment?",
    choices: ["4 8 0", "4 9 0", "4 16 0", "12 0 0"], mono: true,
    why: [
      "The hero hits for 4 each round, so the slime falls in round 4. The slime's hit is `Combat.damage(2, 3)`, which is 1 and never less. The loop does not check between the two hits, so the slime still hits in round 4, and the hero loses 4 health in all.",
      "This skips the slime's hit in round 4. Nothing in the code stops the slime from hitting after it has fallen, because the loop condition is tested only at the top of each round.",
      "This subtracts the defense in the code, so each hit becomes -1 and heals the hero. `Combat.damage` never gives less than 1.",
      "This is the result of `||`. With `||` the loop goes on until BOTH have fallen, so the slime keeps being hit and the hero keeps losing health until health is 0.",
    ],
    answer: 0,
    verify: { classes: CRAWLER, cases: [
      { run: FIGHT("hero.isAlive() && slime.isAlive()", F_HIT), out: "4 8 0" },
      { run: FIGHT("hero.isAlive() && slime.isAlive()", F_GUARD), out: "4 9 0" },
      { run: FIGHT("hero.isAlive() && slime.isAlive()", F_RAW), out: "4 16 0" },
      { run: FIGHT("hero.isAlive() || slime.isAlive()", F_HIT), out: "12 0 0" },
    ] } },

  { id: "wu5p-f1", skill: "frq", type: "code", topic: "2.7", title: "The ambush",
    prompt: "In a dungeon game, a `Hero` fights a `Monster`. Both have `String getName()`, `int getHealth()`, `int getAttack()`, `boolean isAlive()`, and `void takeDamage(int n)`, which lowers the health by n and never below 0. `Combat.damage(int attackPower, int defense)` returns the attack power minus the defense, but never less than 1.\n\nThe variables `hero` (a `Hero`) and `monster` (a `Monster`) have already been declared and given values. Both are alive at the start. Write a code segment that runs a fight one round at a time while both are alive. The first round is round 1. In each round:\n\n- The hero hits the monster for `Combat.damage(hero.getAttack(), 2)`.\n- If the monster is still alive, it hits the hero for `Combat.damage(monster.getAttack() + r, 1)`, where `r` is the number of the round.\n\nAfter the fight, print three lines: `Rounds: ` and the number of rounds, `Winner: ` and the name of the one still alive, and `Hero health: ` and the hero's health.\n\n" + TAIL.replace(" " + REF, " Use only the methods shown in the question."),
    sample: "With a hero named Ines of health 20 and attack 6, and a monster named Wraith of health 15 and attack 2, the code segment prints\n\nRounds: 4\nWinner: Ines\nHero health: 11",
    rows: [
      { name: "Repeats while both are alive", earns: "Uses a loop whose condition requires both the hero and the monster to be alive, joined with `&&` (with `isAlive()` or a health test)." },
      { name: "The hero's hit and the guard", earns: "In each round, hits the monster with `Combat.damage(hero.getAttack(), 2)`, and has the monster hit back only if the monster is still alive." },
      { name: "The growing hit", earns: "Counts the rounds starting at 1 and uses the current round number in the monster's hit, `Combat.damage(monster.getAttack() + r, 1)`, calling `takeDamage` with the result." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after the loop, with the winner found from `isAlive()` and the health from `getHealth()`." },
    ],
    notes: "One point for each row. Award a row for what the code actually does, and ignore small typing slips that do not change the logic. A loop condition joined with `||` does not earn Repeats while both are alive. A monster that hits back after it has fallen does not earn The hero's hit and the guard. Subtracting the defense by hand, without `Combat.damage`, does not earn either row that uses it. Changing a health in any way other than `takeDamage` does not earn the rows that use it.",
    solution: AMBUSH_SOL,
    verify: { classes: CRAWLER, cases: [
      amb(20, 6, 15, 2, "Rounds: 4\nWinner: Ines\nHero health: 11"),
      amb(5, 3, 30, 2, "Rounds: 2\nWinner: Wraith\nHero health: 0"),
      amb(30, 9, 7, 4, "Rounds: 1\nWinner: Ines\nHero health: 30"),
      amb(12, 4, 6, 1, "Rounds: 3\nWinner: Ines\nHero health: 9"),
      amb(9, 2, 40, 1, "Rounds: 4\nWinner: Wraith\nHero health: 0"),
    ] } },
];

// ---------- Warm-up 6 Practice: Words in a String ----------

const LIST = (change) => `String list = "milk eggs flour";
int items = ${change.start};
int space = list.indexOf(" ");
${change.loop}
{
    items++;
    list = ${change.cut};
    space = list.indexOf(" ");
}
System.out.println(items + " " + list);`;
const LK = { start: "0", loop: "while (space >= 0)", cut: "list.substring(space + 1)" };

const LONG = (cmp, last) => `String rest = "wren cod salmon eel trouts";
int space = rest.indexOf(" ");
String best = rest.substring(0, space);
rest = rest.substring(space + 1);
while (rest.indexOf(" ") >= 0)
{
    space = rest.indexOf(" ");
    String word = rest.substring(0, space);
    if (${cmp("word", "best")})
    {
        best = word;
    }
    rest = rest.substring(space + 1);
}
if (${last})
{
    best = rest;
}
System.out.println(best);`;
const GT = (a, b) => `${a}.length() > ${b}.length()`;
const GE = (a, b) => `${a}.length() >= ${b}.length()`;
const LT = (a, b) => `${a}.length() < ${b}.length()`;
const CMP = (a, b) => `${a}.compareTo(${b}) > 0`;

const MSG_SOL = `String rest = message;
int words = 0;
String longest = "";
while (rest.indexOf(" ") >= 0)
{
    int space = rest.indexOf(" ");
    String word = rest.substring(0, space);
    words++;
    if (word.length() > longest.length())
    {
        longest = word;
    }
    rest = rest.substring(space + 1);
}
words++;
if (rest.length() > longest.length())
{
    longest = rest;
}
System.out.println("Words: " + words);
System.out.println("Longest: " + longest);
System.out.println("Last: " + rest);`;
const msg = (message, words, longest, last) => ({ run: `String message = "${message}";\n${MSG_SOL}`, out: `Words: ${words}\nLongest: ${longest}\nLast: ${last}` });

const wu6p = [
  { id: "wu6p-01", skill: "string", type: "mcq", topic: "2.10",
    stem: "A shopping list is stored as words with one space between them and no space after the last word. Consider the following code segment.",
    code: LIST(LK),
    question: "What is printed as a result of executing the code segment?",
    choices: ["2 flour", "3 flour", "1 milk", "1 eggs flour"], mono: true,
    why: [
      "The loop runs once for each space, and there are 2 spaces. Each pass cuts off the first word and the space after it. The last word, `flour`, has no space after it, so the loop ends with it still in `list`.",
      "The loop counts the words that are followed by a space. The last word has no space after it, so it is never counted by the loop.",
      "`substring(0, space)` keeps the part BEFORE the space, which is the first word. To cut that word off, keep `substring(space + 1)`.",
      "`while` repeats as long as there is a space. With an `if`, the body would run only once.",
    ],
    answer: 0,
    verify: { cases: [
      { run: LIST(LK), out: "2 flour" },
      { run: LIST({ ...LK, start: "1" }), out: "3 flour" },
      { run: LIST({ ...LK, cut: "list.substring(0, space)" }), out: "1 milk" },
      { run: LIST({ ...LK, loop: "if (space >= 0)" }), out: "1 eggs flour" },
    ] } },

  { id: "wu6p-02", skill: "string", type: "mcq", topic: "2.10",
    stem: "A fish market lists the day's catch as words with one space between them and no space after the last word. The following code segment finds the longest word. When two words tie for the longest, the first of them should be kept.",
    code: LONG(GT, GT("rest", "best")),
    question: "What is printed as a result of executing the code segment?",
    choices: ["salmon", "trouts", "wren", "cod"], mono: true,
    why: [
      "`salmon` and `trouts` both have 6 letters. The test uses `>`, so a word replaces `best` only when it is strictly longer, and the first 6-letter word stays. The last word is checked after the loop with the same rule.",
      "This is what `>=` would give. With `>=`, a tie replaces the first word, so the later word wins. The code uses `>`.",
      "This compares the words by `compareTo`, which orders them by letters, not by length. The code compares lengths.",
      "This picks the shortest word. A word replaces `best` when it is LONGER, not shorter.",
    ],
    answer: 0,
    verify: { cases: [
      { run: LONG(GT, GT("rest", "best")), out: "salmon" },
      { run: LONG(GE, GE("rest", "best")), out: "trouts" },
      { run: LONG(CMP, CMP("rest", "best")), out: "wren" },
      { run: LONG(LT, LT("rest", "best")), out: "cod" },
    ] } },

  { id: "wu6p-f1", skill: "frq", type: "code", topic: "2.10", title: "The voice message",
    prompt: "A phone turns a voice message into text. The variable `message` has already been declared. It holds one or more words made of lowercase letters, with exactly one space between words and no space at the start or the end.\n\nWrite a code segment that prints three lines:\n\n1. `Words: ` followed by the number of words\n2. `Longest: ` followed by the longest word. If two or more words tie for longest, use the first of them.\n3. `Last: ` followed by the last word\n\nThe message may have only one word. " + TAIL,
    sample: "If `message` is `\"meet at the old harbor at noon\"`, the code segment prints\n\nWords: 7\nLongest: harbor\nLast: noon",
    rows: [
      { name: "Takes the words one at a time", earns: "Uses a loop with `indexOf(\" \")` and `substring` to take each word that is followed by a space, and cuts it off, with the space, from the rest of the message." },
      { name: "Handles the last word", earns: "After the loop, treats what is left, the last word, which has no space after it, as a word: it is counted, compared, and printed as `Last`. This also works when the message has one word." },
      { name: "Keeps the longest", earns: "Keeps the longest word seen so far by comparing lengths with `>`, so a tie keeps the first word, and includes the last word in the comparison." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after the loops, with a word count that includes the last word." },
    ],
    notes: "One point for each row. Award a row for what the code actually does, and ignore small typing slips that do not change the logic. A loop that stops when no space is left and never looks at the last word does not earn Handles the last word, and it does not earn Keeps the longest when the longest word is the last one. Code that throws an exception for a one-word message does not earn Handles the last word. Adding a space to the end of `message` first is a correct way to handle the last word. Using `>=` does not earn Keeps the longest.",
    solution: MSG_SOL,
    verify: { cases: [
      msg("meet at the old harbor at noon", 7, "harbor", "noon"),
      msg("hello", 1, "hello", "hello"),
      msg("cat dog", 2, "cat", "dog"),
      msg("a bc def", 3, "def", "def"),
      msg("longest is first", 3, "longest", "first"),
      msg("go", 1, "go", "go"),
      msg("tie one two six ten", 5, "tie", "ten"),
    ] } },
];

// ---------- the six forms ----------

export default {
  forms: [
    { id: "wu1p", name: "Warm-up 1 Practice: Strings in One Main", group: GROUP, date: "2026-11-30", items: wu1p },
    { id: "wu2p", name: "Warm-up 2 Practice: Objects and substring", group: GROUP, date: "2026-12-02", items: wu2p },
    { id: "wu3p", name: "Warm-up 3 Practice: Traversing a String", group: GROUP, date: "2026-12-03", items: wu3p },
    { id: "wu4p", name: "Warm-up 4 Practice: if and Boolean logic", group: GROUP, date: "2026-12-04", items: wu4p },
    { id: "wu5p", name: "Warm-up 5 Practice: A while loop with objects", group: GROUP, date: "2026-12-09", items: wu5p },
    { id: "wu6p", name: "Warm-up 6 Practice: Words in a String", group: GROUP, date: "2026-12-10", items: wu6p },
  ],
};
