// AP CSA review bank, Unit 1, part C: 1.14 Calling instance methods and 1.15 String methods.
// In every mcq the key is written first and answer is 0 (the site shuffles).

const BEEHIVE = `class Beehive
{
    private int frames;
    private int jars;

    public Beehive(int f)
    {
        frames = f;
        jars = 0;
    }

    public void addJars(int n)
    {
        jars += n;
    }

    public int getJars()
    {
        return jars;
    }

    public String describe()
    {
        return frames + " frames, " + jars + " jars";
    }
}`;

const BEEHIVE2 = `class Beehive
{
    private int frames;
    private int jars;

    public Beehive(int f)
    {
        frames = f;
        jars = 0;
    }

    public void addJars(int n)
    {
        jars += n;
    }

    public boolean hasMoreJars(Beehive other)
    {
        return jars > other.jars;
    }
}`;

const TRIPLOG = `class TripLog
{
    private int miles;

    public TripLog()
    {
        miles = 0;
    }

    public void log(int m)
    {
        miles += m;
    }

    public void clear()
    {
        miles = 0;
    }

    public int getMiles()
    {
        return miles;
    }
}`;

const CANTEEN = `class Canteen
{
    private int ounces;

    public Canteen(int start)
    {
        ounces = start;
    }

    public void pourInto(Canteen other)
    {
        other.ounces += ounces;
        ounces = 0;
    }

    public int getOunces()
    {
        return ounces;
    }
}`;

const c05 = (seg) => `${seg}\nSystem.out.println(t.getMiles());`;
const C05 = [
  `TripLog t = new TripLog();
t.log(20);
t.log(10);`,
  `TripLog t = new TripLog();
t.log(20);
t.clear();
t.log(10);`,
  `TripLog t = new TripLog();
t.log(20);
t.log(10);
t.clear();`,
  `TripLog t = new TripLog();
TripLog u = new TripLog();
t.log(20);
u.log(10);`,
];

const c08 = (seg) => `Beehive a = new Beehive(8);\nBeehive b = new Beehive(8);\na.addJars(5);\n${seg}`;
const C08 = [
  `System.out.println(a.hasMoreJars(b));`,
  `Beehive c = null;\nSystem.out.println(a.hasMoreJars(c));`,
  `Beehive c = null;\nSystem.out.println(c.hasMoreJars(a));`,
  `System.out.println(a.hasMoreJars(5));`,
];

const C16 = (e) => `String plate = "7KLM482";\nSystem.out.println(${e});`;
const C16E = [
  `plate.substring(plate.length() - 3)`,
  `plate.substring(plate.length() - 3, plate.length() - 1)`,
  `plate.substring(plate.length() - 4)`,
  `plate.substring(plate.length() - 3, 3)`,
];

const C20 = (e) => `String word = "string";\nSystem.out.println(${e});`;
const C20E = [
  `word.substring(word.indexOf("r"))`,
  `word.substring(word.indexOf("i"))`,
  `word.substring(0, word.indexOf("r"))`,
  `word.substring(word.indexOf("r"), word.length() - 1)`,
];

const MID = `public static String inside(String s)
{
    return s.substring(1, s.length() - 1);
}`;
const MIDRUN = (arg) => `System.out.println("[" + inside(${arg}) + "]");`;

const MARK = `public static void mark(String s, int n)
{
    s = s + n;
    n = n + s.length();
    System.out.println(s + " " + n);
}`;

const MISS = `String town = "mississippi";
int p = town.indexOf("ss");
String rest = town.substring(p + 2);
int q = rest.indexOf("ss");
System.out.println(town.substring(0, p) + q + rest.substring(q));`;

// ---------- free response helpers ----------
const CART = `class BookCart
{
    private int capacity;
    private int books;

    public BookCart(int cap)
    {
        capacity = cap;
        books = 0;
    }

    public void add(int n)
    {
        books += n;
    }

    public int getBooks()
    {
        return books;
    }

    public int spaceLeft()
    {
        return capacity - books;
    }
}`;
const CARTSOL = `BookCart fiction = new BookCart(40);
BookCart travel = new BookCart(25);
fiction.add(27);
travel.add(19);
fiction.add(12);
int total = fiction.getBooks() + travel.getBooks();
System.out.println("Total books: " + total);
System.out.println("Fiction space: " + fiction.spaceLeft());`;

const FILMSOL = `int paren = entry.indexOf(" (");
String title = entry.substring(0, paren);
String yr = entry.substring(entry.length() - 3, entry.length() - 1);
int comma = director.indexOf(", ");
String last = director.substring(0, comma);
String first = director.substring(comma + 2);
System.out.println(first + " " + last + ": " + title + " '" + yr);`;
const film = (entry, director, out) => ({ run: `String entry = "${entry}";\nString director = "${director}";\n` + FILMSOL, out });

export default [
  // ---------- 1.14 Calling instance methods ----------
  { id: "u1r-c-01", skill: "objects", type: "mcq", topic: "1.14", difficulty: "easy",
    stem: "Consider the following class. The code segment after it appears in another class.",
    classes: TRIPLOG,
    code: `TripLog t = new TripLog();
t.log(12);
t.log(5);
t.log(8);
System.out.println(t.getMiles());`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["25", "8", "17", "12"], mono: true,
    why: [
      "The constructor sets `miles` to 0, and each call to `log` adds to it: 12, then 17, then 25.",
      "`log` adds its parameter to `miles`. It does not replace the value, so the last call does not erase the first two.",
      "That is the total after two calls. The third call, `t.log(8)`, also runs.",
      "That is the total after only the first call. Each of the three calls changes the same object.",
    ],
    answer: 0,
    verify: { out: "25" } },

  { id: "u1r-c-02", skill: "objects", type: "mcq", topic: "1.14", difficulty: "easy",
    stem: "Consider the following class. The code segment after it appears in another class.",
    classes: BEEHIVE,
    code: `Beehive east = new Beehive(10);
Beehive west = new Beehive(6);
east.addJars(3);
west.addJars(4);
east.addJars(2);
System.out.println(east.getJars() + " " + west.getJars());`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["5 4", "9 9", "2 4", "3 4"], mono: true,
    why: [
      "Each `Beehive` object keeps its own `jars`. `east` gets 3 and then 2, which is 5, and `west` gets only 4.",
      "The two objects do not share a value. The calls on `east` do not change `west`, and the calls on `west` do not change `east`.",
      "`addJars` adds to `jars`, so the second call on `east` makes it 5. It does not replace the 3.",
      "This skips the second call on `east`. All three calls to `addJars` run, and the last one adds 2 more to `east`.",
    ],
    answer: 0,
    verify: { out: "5 4" } },

  { id: "u1r-c-03", skill: "objects", type: "output", topic: "1.14", difficulty: "moderate",
    stem: "Consider the following class. The code segment after it appears in another class.",
    classes: BEEHIVE,
    code: `Beehive hive = new Beehive(9);
hive.addJars(6);
String before = hive.describe();
hive.addJars(1);
System.out.println(before);
System.out.println(hive.describe());`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "9 frames, 6 jars\n9 frames, 7 jars",
    why: "`describe` builds a new `String` each time it is called. The variable `before` holds the `String` made when `hive` had 6 jars, and a `String` does not change afterward. The second call to `describe` is made after one more jar was added.",
    verify: { out: "9 frames, 6 jars\n9 frames, 7 jars" } },

  { id: "u1r-c-04", skill: "objects", type: "mcq", topic: "1.14", difficulty: "moderate",
    stem: "Consider the following class. The code segment after it appears in another class.",
    classes: BEEHIVE,
    code: `Beehive hive = new Beehive(12);
hive.addJars(4);
System.out.println(hive.getJars());
hive = null;
System.out.println(hive.getJars());`,
    question: "What is the result of executing the code segment?",
    choices: [
      "4 is printed, and then a NullPointerException is thrown.",
      "Nothing is printed. A NullPointerException is thrown.",
      "4 is printed, and then 0 is printed.",
      "Nothing is printed. The code segment does not compile.",
    ],
    why: [
      "The first `println` runs while `hive` still refers to an object, so it prints 4. After `hive = null;` the variable refers to no object, and calling `getJars` on it throws a `NullPointerException`.",
      "The exception happens at the last line. The first `println` has already run and printed 4 before then.",
      "Setting a variable to `null` does not reset the object's data. The variable no longer refers to any object, so there is no `jars` to read.",
      "Assigning `null` to an object variable is legal, so the code compiles. The problem appears only when the program runs.",
    ],
    answer: 0,
    verify: { throws: "NullPointerException" } },

  { id: "u1r-c-05", skill: "objects", type: "mcq", topic: "1.14", difficulty: "moderate",
    stem: "Consider the following class. Each code segment below is followed by the statement `System.out.println(t.getMiles());`.",
    classes: TRIPLOG,
    question: "Which of the following code segments prints 30?",
    choices: C05, mono: true,
    why: [
      "Both calls to `log` are on `t`, so its `miles` goes 20, then 30. Nothing resets it.",
      "The call to `clear` sets `miles` back to 0 before the last call, so only the 10 is left.",
      "The 30 is reached, but the call to `clear` runs before the value is read, so 0 is printed.",
      "The 10 goes to a different object, `u`. The `t` object holds only 20, and that is what is printed.",
    ],
    answer: 0,
    verify: { cases: [
      { run: c05(C05[0]), out: "30" },
      { run: c05(C05[1]), out: "10" },
      { run: c05(C05[2]), out: "0" },
      { run: c05(C05[3]), out: "20" },
    ] } },

  { id: "u1r-c-06", skill: "objects", type: "mcq", topic: "1.14", difficulty: "difficult",
    stem: "Consider the following class. The code segment after it appears in another class. The method `pourInto` moves all of the ounces from the object it is called on into its parameter.",
    classes: CANTEEN,
    code: `Canteen a = new Canteen(8);
Canteen b = new Canteen(5);
Canteen c = new Canteen(2);
a.pourInto(b);
b.pourInto(c);
System.out.println(a.getOunces() + " " + b.getOunces() + " " + c.getOunces());`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["0 0 15", "0 13 2", "0 13 15", "0 0 13"], mono: true,
    why: [
      "The first call moves 8 into `b`, which then holds 13, and empties `a`. The second call moves all 13 into `c`, which becomes 2 + 13 = 15, and empties `b`.",
      "This stops after the first call. The second call, `b.pourInto(c)`, also runs.",
      "This forgets that `pourInto` empties the object it is called on. After the second call `b` holds 0.",
      "`pourInto` adds to the parameter's ounces. It does not replace them, so `c` ends with 2 + 13, not 13.",
    ],
    answer: 0,
    verify: { out: "0 0 15" } },

  { id: "u1r-c-07", skill: "objects", type: "output", topic: "1.14", difficulty: "difficult",
    stem: "Consider the following class. The code segment after it appears in another class.",
    classes: BEEHIVE,
    code: `Beehive x = new Beehive(10);
Beehive y = x;
y.addJars(3);
x.addJars(2);
Beehive z = new Beehive(10);
z.addJars(9);
y = z;
y.addJars(1);
System.out.println(x.getJars() + " " + y.getJars() + " " + z.getJars());`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "5 10 10",
    why: "After `Beehive y = x;` both variables refer to the same object, so the 3 and the 2 both go into it, and it holds 5 jars. Then `y = z;` makes `y` refer to the second object, which already holds 9. The last `addJars(1)` goes to that object, which `y` and `z` both refer to, so each shows 10. The object `x` refers to is not touched again.",
    verify: { out: "5 10 10" } },

  { id: "u1r-c-08", skill: "objects", type: "mcq", topic: "1.14", difficulty: "moderate",
    stem: "Consider the following class, in which `hasMoreJars` returns `true` when the object it is called on holds more jars than its parameter. Each code segment below follows the statements `Beehive a = new Beehive(8);`, `Beehive b = new Beehive(8);` and `a.addJars(5);`.",
    classes: BEEHIVE2,
    question: "Which of the following code segments prints true?",
    choices: C08, mono: true,
    why: [
      "`a` holds 5 jars and `b` holds none. The method is called on an object and is given a `Beehive`, so the call is legal, and `5 > 0` is `true`.",
      "A `null` argument is legal to pass, but the method then reads `other.jars`, which uses the `null` reference and throws a `NullPointerException`.",
      "The call is made on `c`, which is `null`. Calling a method on `null` throws a `NullPointerException` before the method starts.",
      "The parameter is a `Beehive`, and 5 is an `int`. The compiler reports `method hasMoreJars in class Beehive cannot be applied to given types`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: c08(C08[0]), out: "true" },
      { run: c08(C08[1]), throws: "NullPointerException" },
      { run: c08(C08[2]), throws: "NullPointerException" },
      { run: c08(C08[3]), error: "cannot be applied to given types" },
    ] } },

  // ---------- 1.15 String methods ----------
  { id: "u1r-c-09", skill: "objects", type: "mcq", topic: "1.15", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `String file = "report.docx";
System.out.println(file.substring(0, 6) + file.length());`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["report11", "report.11", "report10", "report6"], mono: true,
    why: [
      "`substring(0, 6)` is the characters at positions 0 through 5, which is `report`. The String has 11 characters, so `length()` is 11.",
      "The end index of `substring` is not included. Position 6 is the period, so it is not part of the result.",
      "`length()` is the number of characters, 11, not the index of the last character, 10.",
      "`length()` is called on `file`, so it counts all of `report.docx`. It is not the length of the part that `substring` returned.",
    ],
    answer: 0,
    verify: { out: "report11" } },

  { id: "u1r-c-10", skill: "objects", type: "mcq", topic: "1.15", difficulty: "easy",
    stem: "Consider the following declaration.",
    code: `String s = "banana";`,
    question: "Which of the following statements is true?",
    choices: [
      "`s` refers to an object, so its methods are called with dot notation, as in `s.length()`.",
      "`s` holds a primitive value, so `length()` is a method of the `int` type.",
      "The call `s.substring(1)` removes the first character from `s`.",
      "The call `s.indexOf(\"a\")` returns the number of times `\"a\"` appears in `s`.",
    ],
    answer: 0,
    verify: { out: "" },
    why: [
      "`String` is a class, and a `String` variable refers to an object. Methods such as `length`, `substring`, and `indexOf` are called on that object.",
      "`String` is not a primitive type. Its name starts with a capital letter because it is a class, and `length` is a method of that class.",
      "A `String` cannot be changed. `substring` returns a new `String` and leaves `s` as it was.",
      "`indexOf` returns the position of the first appearance, or -1 if the text is not found. It does not count appearances. Here it returns 1.",
    ] },

  { id: "u1r-c-11", skill: "objects", type: "output", topic: "1.15", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `String word = "lantern";
System.out.println(word.indexOf("t"));
System.out.println(word.indexOf("z"));
System.out.println(word.indexOf("n"));`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "3\n-1\n2",
    why: "Positions start at 0: l is 0, a is 1, n is 2, t is 3. The first `indexOf` returns 3. There is no `z`, so the second returns -1. The letter `n` appears at 2 and at 6, and `indexOf` gives the first one, 2.",
    verify: { out: "3\n-1\n2" } },

  { id: "u1r-c-12", skill: "objects", type: "mcq", topic: "1.15", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `String code = "AB-1234";
int dash = code.indexOf("-");
System.out.println(code.substring(dash + 1));`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["1234", "-1234", "234", "AB"], mono: true,
    why: [
      "The dash is at position 2, so `dash + 1` is 3. `substring(3)` returns everything from position 3 to the end.",
      "`substring(dash)` would start at the dash. Adding 1 starts one character later, after it.",
      "`dash + 1` is 3, and position 3 is the `1`. Starting at `dash + 2` would skip it.",
      "That would be `code.substring(0, dash)`. The code takes the part after the dash.",
    ],
    answer: 0,
    verify: { out: "1234" } },

  { id: "u1r-c-13", skill: "objects", type: "mcq", topic: "1.15", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `String a = "Maple";
String b = "maple";
System.out.println(a.equals(b));
System.out.println(a.compareTo(b) < 0);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["false\ntrue", "true\nfalse", "false\nfalse", "true\ntrue"], mono: true,
    why: [
      "`equals` is case sensitive, so `\"Maple\"` and `\"maple\"` are different and the first line is `false`. An uppercase letter comes before a lowercase letter, so `compareTo` returns a negative number and the second line is `true`.",
      "Both lines are reversed. The `M` and `m` differ, so `equals` is `false`, and `compareTo` is negative, not 0 or positive.",
      "The first line is right, but `\"Maple\"` comes before `\"maple\"`, because `M` is before `m`. A negative result makes `< 0` true.",
      "`equals` compares every character exactly, and `M` is not `m`. The Strings are not equal.",
    ],
    answer: 0,
    verify: { out: "false\ntrue" } },

  { id: "u1r-c-14", skill: "objects", type: "mcq", topic: "1.15", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `String s = "kayak";
System.out.println(s.length() + s.length() + "!" + s.length());`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["10!5", "55!5", "10!", "The code segment does not compile."], mono: true,
    why: [
      "`+` works from left to right. The first `+` has an `int` on each side, so it adds: 5 + 5 is 10. After that a `String` is involved, so `\"!\"` and then 5 are joined on.",
      "Adding does not turn into joining until a `String` is reached. The first two values are both `int`, so they are added.",
      "The last `s.length()` is also part of the output. Each `+` after the `String` joins another piece.",
      "Adding an `int` to a `String` is legal. The `int` is changed to text and joined on.",
    ],
    answer: 0,
    verify: { out: "10!5" } },

  { id: "u1r-c-15", skill: "objects", type: "output", topic: "1.15", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `String email = "kai.ng@mail.org";
int at = email.indexOf("@");
String user = email.substring(0, at);
String host = email.substring(at + 1);
int dot = host.indexOf(".");
System.out.println(user.length() + " " + host.substring(0, dot) + " " + dot);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "6 mail 4",
    why: "The `@` is at position 6, so `user` is `kai.ng`, which has 6 characters. `host` is `mail.org`, and the period in it is at position 4, so `host.substring(0, 4)` is `mail` and `dot` is 4.",
    verify: { out: "6 mail 4" } },

  { id: "u1r-c-16", skill: "objects", type: "mcq", topic: "1.15", difficulty: "moderate",
    stem: "The `String` variable `plate` holds `\"7KLM482\"`.",
    question: "Which of the following code segments prints the last three characters of `plate`?",
    choices: C16E.map((e) => `System.out.println(${e});`), mono: true,
    why: [
      "`plate.length() - 3` is 4. With one argument, `substring` goes from position 4 to the end of the String, which is `482`.",
      "The end index is not included, so ending at `plate.length() - 1` leaves off the last character. This prints `48`.",
      "This starts one character too early. It prints four characters, `M482`.",
      "The start index, 4, is larger than the end index, 3. This throws a `StringIndexOutOfBoundsException`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C16(C16E[0]), out: "482" },
      { run: C16(C16E[1]), out: "48" },
      { run: C16(C16E[2]), out: "M482" },
      { run: C16(C16E[3]), throws: "StringIndexOutOfBoundsException" },
    ] } },

  { id: "u1r-c-17", skill: "objects", type: "mcq", topic: "1.15", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `String s = "tomorrow";
System.out.println(s.substring(s.indexOf("r"), s.indexOf("r") + 3));`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["rro", "rrow", "orr", "rr"], mono: true,
    why: [
      "The first `r` is at position 4, so this is `s.substring(4, 7)`. That is positions 4, 5, and 6, which are `r`, `r`, and `o`.",
      "The end index is not included. `substring(4, 7)` stops before position 7, so the `w` is not in the result.",
      "The first `o` is at position 3, but `indexOf(\"r\")` looks for an `r`, which first appears at position 4.",
      "That would be `substring(4, 6)`. The end index is `4 + 3`, which is 7, so three characters are returned.",
    ],
    answer: 0,
    verify: { out: "rro" } },

  { id: "u1r-c-18", skill: "objects", type: "mcq", topic: "1.15", difficulty: "difficult",
    stem: "Consider the following method.",
    code: MID,
    question: "Which of the following is the least restrictive precondition that guarantees `inside` will not throw an exception?",
    choices: [
      "`s.length() >= 2`",
      "`s.length() >= 1`",
      "`s.length() >= 3`",
      "`s.length() % 2 == 0`",
    ],
    why: [
      "The call is `substring(1, s.length() - 1)`. The start must not be larger than the end, so `1 <= s.length() - 1`, which means `s.length() >= 2`. With exactly 2 characters the result is the empty String.",
      "A one-character String gives `substring(1, 0)`. The start is larger than the end, so a `StringIndexOutOfBoundsException` is thrown.",
      "This guarantees the call works, but it is more restrictive than needed. A String with 2 characters also works.",
      "The empty String has even length, and it gives `substring(1, -1)`, which throws. Even length is not what makes the call safe.",
    ],
    answer: 0,
    verify: { cases: [
      { methods: MID, run: MIDRUN('"ab"'), out: "[]" },
      { methods: MID, run: MIDRUN('"abc"'), out: "[b]" },
      { methods: MID, run: MIDRUN('"a"'), throws: "StringIndexOutOfBoundsException" },
      { methods: MID, run: MIDRUN('""'), throws: "StringIndexOutOfBoundsException" },
    ] } },

  { id: "u1r-c-19", skill: "objects", type: "output", topic: "1.15", difficulty: "difficult",
    stem: "Consider the following method and code segment.",
    methods: MARK,
    code: `String s = "win";
int n = 3;
mark(s, n);
System.out.println(s + " " + n);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "win3 7\nwin 3",
    why: "Inside `mark`, `s` and `n` are copies. The method makes its own `s` into `win3`, which has 4 characters, so its `n` becomes 3 + 4 = 7, and it prints `win3 7`. The variables in the calling code are not changed, because a `String` cannot be changed and an `int` is passed as a copy, so the last line prints `win 3`.",
    verify: { out: "win3 7\nwin 3" } },

  { id: "u1r-c-20", skill: "objects", type: "mcq", topic: "1.15", difficulty: "moderate",
    stem: "The `String` variable `word` holds `\"string\"`.",
    question: "Which of the following expressions evaluates to the `String` `\"ring\"`?",
    choices: C20E, mono: true,
    why: [
      "The first `r` is at position 2, and `substring` with one argument returns everything from there to the end.",
      "The first `i` is at position 3, so this returns `ing`. It starts one character too late.",
      "This returns the part before the `r`, which is `st`.",
      "The end index, `word.length() - 1`, is 5, and it is not included. This returns `rin` and leaves off the last character.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C20(C20E[0]), out: "ring" },
      { run: C20(C20E[1]), out: "ing" },
      { run: C20(C20E[2]), out: "st" },
      { run: C20(C20E[3]), out: "rin" },
    ] } },

  { id: "u1r-c-21", skill: "objects", type: "mcq", topic: "1.15", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: MISS,
    question: "What is printed as a result of executing the code segment?",
    choices: ["mi1ssippi", "mi5ssippi", "mi2ssippi", "mi1sippi"], mono: true,
    why: [
      "The first `ss` is at position 2, so `p` is 2 and `town.substring(0, 2)` is `mi`. `rest` is `town.substring(4)`, which is `issippi`. In `rest`, `ss` starts at position 1, so `q` is 1 and `rest.substring(1)` is `ssippi`.",
      "`q` is a position in `rest`, not in `town`. `rest.indexOf(\"ss\")` is 1, not 1 + 4.",
      "Positions start at 0. In `issippi` the `i` is at 0 and the `ss` starts at 1.",
      "`rest.substring(q)` starts at position 1, which is the first `s`. Starting at 2 would skip it.",
    ],
    answer: 0,
    verify: { cases: [
      { run: MISS, out: "mi1ssippi" },
      { run: MISS.replace("+ q +", "+ (q + 4) +"), out: "mi5ssippi" },
      { run: MISS.replace("+ q +", "+ (q + 1) +"), out: "mi2ssippi" },
      { run: MISS.replace("rest.substring(q)", "rest.substring(q + 1)"), out: "mi1sippi" },
    ] } },

  { id: "u1r-c-22", skill: "objects", type: "output", topic: "1.15", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `String hero = "dragonslayer";
System.out.println(hero.length());
System.out.println(hero.substring(hero.length() - 5));
System.out.println(hero.substring(6, 9).length());`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "12\nlayer\n3",
    why: "`dragonslayer` has 12 characters. `hero.length() - 5` is 7, so the second line is everything from position 7 to the end, `layer`. The call `substring(6, 9)` has positions 6, 7, and 8, so it returns 3 characters, and its length is 3.",
    verify: { out: "12\nlayer\n3" } },

  // ---------- free response ----------
  { id: "u1r-c-f1", skill: "frq", type: "code", topic: "1.14", title: "Book carts",
    prompt: "The `BookCart` class below represents a cart that a library uses to move books. You will use it; you do not write any of it. A new cart holds no books. The method `add` puts books on the cart, and `spaceLeft` returns how many more books fit.\n\nWrite a code segment, to appear in a `main` method in another class, that does the following.\n\n1. Creates a `BookCart` named `fiction` with a capacity of `40`, and a second `BookCart` named `travel` with a capacity of `25`.\n2. Puts `27` books on `fiction` and `19` books on `travel`, and then `12` more books on `fiction`.\n3. Finds the total number of books on both carts by calling a method of each cart.\n4. Prints exactly the two lines shown below, using the total and a `BookCart` method for the space.\n\nDo not write any methods, and do not use any `if` statements or loops.",
    given: CART,
    classes: CART,
    sample: "The code segment prints\n\nTotal books: 58\nFiction space: 1",
    rows: [
      { name: "Creates the carts", earns: "Creates two `BookCart` objects with `new`, with the capacities 40 and 25 given to the constructor, each stored in a `BookCart` variable." },
      { name: "Adds the books", earns: "Calls `add` on the correct objects: 27 and then 12 on `fiction`, and 19 on `travel`. The calls are made on the objects, not on the class `BookCart`." },
      { name: "Finds the total", earns: "Adds the values of `getBooks()` for both carts (`fiction.getBooks() + travel.getBooks()`), without typing in 58 or using a capacity." },
      { name: "Prints the two lines", earns: "Prints both lines in the exact format, with the total and with `fiction.spaceLeft()`, and the number is joined after the label (`\"Total books: \" + total`)." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips such as a missing semicolon. Typed-in results such as `58` or `1` do not earn rows 3 and 4. Computing the space as `40 - total` does not earn row 4, because the method `spaceLeft` was given. Calling `BookCart.add(27)` does not earn row 2. `int n = fiction.add(27);` does not compile, because `add` is `void`.",
    solution: CARTSOL,
    verify: { cases: [
      { run: CARTSOL, out: "Total books: 58\nFiction space: 1" },
      { run: CARTSOL.replace("add(19)", "add(1)"), out: "Total books: 40\nFiction space: 1" },
      { run: CARTSOL.replace("add(12)", "add(0)"), out: "Total books: 46\nFiction space: 13" },
      { run: CARTSOL.replace("BookCart(40)", "BookCart(50)"), out: "Total books: 58\nFiction space: 11" },
    ] } },

  { id: "u1r-c-f2", skill: "frq", type: "code", topic: "1.15", title: "Movie listing",
    prompt: "The variables `entry` and `director` have already been declared and initialized with `String` values. The variable `entry` holds a movie title, a space, and the year in parentheses, such as `\"Space Race (1998)\"`. The year always has four digits. The variable `director` holds the director's last name, a comma, a space, and the first name, such as `\"Ruiz, Ana\"`.\n\nWrite a code segment that prints one line made of the director's first name, a space, the last name, a colon and a space, the title, a space, an apostrophe, and the last two digits of the year. Your code must work for any values in these forms.\n\nFor example, if `entry` is `\"Space Race (1998)\"` and `director` is `\"Ruiz, Ana\"`, the code segment prints `Ana Ruiz: Space Race '98`. If `entry` is `\"Up (2009)\"` and `director` is `\"Lee, Jo\"`, it prints `Jo Lee: Up '09`.\n\nWrite the code segment as it would appear inside `main`. Do not write any methods, do not use any `if` statements or loops, and do not use arrays. Use only `String` methods from the Java Quick Reference: `length`, `substring`, `indexOf`, `equals`, and `compareTo`.",
    sample: "entry = \"Space Race (1998)\", director = \"Ruiz, Ana\" prints\nAna Ruiz: Space Race '98\n\nentry = \"Up (2009)\", director = \"Lee, Jo\" prints\nJo Lee: Up '09",
    rows: [
      { name: "Gets the title", earns: "Finds where the title ends with `indexOf` (of `\" (\"` or `\"(\"`, trimming the space if needed) and gets the title with `substring(0, position)`, not a typed-in position." },
      { name: "Gets the last two digits", earns: "Gets the two digits of the year before the closing parenthesis, using `entry.length()` (for example `substring(entry.length() - 3, entry.length() - 1)`) or the position found with `indexOf`, so it works for any title." },
      { name: "Rearranges the name", earns: "Finds the comma with `indexOf` and uses `substring` for the last name (before the comma) and the first name (after the comma and the space), so it works for any name." },
      { name: "Prints the line", earns: "Joins the pieces in the right order with the exact spaces, colon, and apostrophe, and prints the line once, using the values the code computed." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips such as a missing semicolon. Typed-in positions such as `substring(0, 10)` work for one example only and do not earn rows 1 through 3. A second argument of `substring` is not included in the result, so `substring(entry.length() - 3, entry.length() - 2)` returns only one digit and does not earn row 2. Using `charAt` or `split` does not earn the row for the part it replaces.",
    solution: FILMSOL,
    verify: { cases: [
      film("Space Race (1998)", "Ruiz, Ana", "Ana Ruiz: Space Race '98"),
      film("Up (2009)", "Lee, Jo", "Jo Lee: Up '09"),
      film("The Long Night Home (2021)", "Okafor, Chidi", "Chidi Okafor: The Long Night Home '21"),
      film("Rio (1999)", "Ng, Wei", "Wei Ng: Rio '99"),
    ] } },
];
