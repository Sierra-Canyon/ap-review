// AP CSA review bank, Unit 1, part B: APIs and libraries, comments and preconditions, method signatures,
// calling class methods, the Math class, objects and classes, creating objects with constructors.
// In every mcq the key is written first and answer is 0 (the site shuffles).

const M18 = `public static String describe(String name, int level, double health)
{
    return name + " L" + level + " " + health;
}`;
const M21 = `public static double half(int n)
{
    return n / 2.0;
}`;

const GLIDER = `class Glider
{
    private String color;
    private int stringLength;

    public Glider(String c, int len)
    {
        color = c;
        stringLength = len;
    }

    public void reelIn(int meters)
    {
        stringLength = stringLength - meters;
    }

    public int getStringLength()
    {
        return stringLength;
    }
}`;

// Converter variants: the library author changes something, the client keeps calling toCelsius(212).
const conv = (header, body, extra) => `class Converter
{
    // Returns the Celsius temperature for a Fahrenheit temperature.
    public static ${header}
    {
        ${body}
    }${extra || ""}
}`;
const convRun = `System.out.println(Converter.toCelsius(212));`;

const PACE = `class Pace
{
    // Precondition: days > 0
    // Returns the number of pages to read each day, rounded down.
    public static int pagesPerDay(int pages, int days)
    {
        return pages / days;
    }
}`;

const SEATS = `class Seating
{
    // Precondition: 0 <= sold <= capacity
    // Postcondition: returns the number of unsold seats
    public static int seatsLeft(int sold, int capacity)
    {
        return capacity - sold;
    }
}`;

const SUMTO = `class Totals
{
    // Precondition: n >= 0
    // Postcondition: returns 1 + 2 + ... + n
    public static int sumTo(int n)
    {
        return n * (n + 1) / 2;
    }
}`;

const GRADE = `class Report
{
    // Precondition: 0 <= percent <= 100
    // Postcondition: returns "A" for 90 or more, otherwise "not A"
    public static String letter(int percent)
    {
        return percent >= 90 ? "A" : "not A";
    }
}`;

const MINLEFT = `class Clock
{
    // Precondition: seconds >= 0
    // Postcondition: returns the number of whole minutes in seconds
    public static int minutesLeft(int seconds)
    {
        return seconds / 60;
    }
}`;
const minRun = (guard, left) => `int used = ${left === 300 ? 0 : 75};
int allowed = ${left === 300 ? 300 : 60};
int left = allowed - used;
${guard}`;

const KILN = `class Kiln
{
    public static int temp(int c)
    {
        return c * 2;
    }

    public static void log(int c)
    {
        System.out.println("fired at " + c);
    }

    public int size()
    {
        return 5;
    }
}`;

const PICK = `class Pick
{
    public static int max2(int a, int b)
    {
        return a > b ? a : b;
    }
}`;

const HIVE = `class Beehive
{
    private int honey;

    public Beehive()
    {
        honey = 0;
    }

    public void addHoney(int amount)
    {
        honey = honey + amount;
    }

    public int getHoney()
    {
        return honey;
    }
}`;

const PIZZA = `class Pizza
{
    private String crust;
    private int slices;

    public Pizza()
    {
        crust = "regular";
        slices = 8;
    }

    public Pizza(String c)
    {
        crust = c;
        slices = 8;
    }

    public Pizza(String c, int s)
    {
        crust = c;
        slices = s;
    }

    public String toString()
    {
        return crust + "/" + slices;
    }
}`;

const SATCHEL = `class Satchel
{
    private String color;
    private int liters;

    public Satchel()
    {
        color = "gray";
        liters = 10;
    }

    public Satchel(int l)
    {
        color = "gray";
        liters = l;
    }

    public Satchel(String c, int l)
    {
        color = c;
        liters = l;
    }

    public String toString()
    {
        return color + " " + liters;
    }
}`;

const TROPHY = `class Trophy
{
    private String event;
    private int year;

    public Trophy()
    {
        event = "none";
        year = 0;
    }

    public Trophy(String e)
    {
        event = e;
        year = 2000;
    }

    public Trophy(String e, int y)
    {
        event = e;
        year = y;
    }

    public String getLabel()
    {
        return event + " " + year;
    }
}`;

const RECITAL = `class Choir
{
    private String name;

    public Choir(String n)
    {
        name = n;
    }

    public void rename(String n)
    {
        name = n;
    }

    public String getName()
    {
        return name;
    }
}

class Recital
{
    private Choir group;
    private int seats;

    public Recital(Choir g, int s)
    {
        group = g;
        seats = s;
    }

    public String describe()
    {
        return group.getName() + " x " + seats;
    }
}`;

const DIAL = `class Dial
{
    public Dial(int low, int high)
    {
        System.out.println("range " + low + " to " + high);
    }

    public Dial(double start)
    {
        System.out.println("start " + start);
    }

    public Dial()
    {
        System.out.println("zero");
    }
}`;

// Random range check: runs the expression many times and prints the smallest and largest value.
const rangeB = (expr) => `int lo = 1000;
int hi = -1000;
for (int t = 0; t < 400000; t++)
{
    int v = ${expr};
    if (v < lo) { lo = v; }
    if (v > hi) { hi = v; }
}
System.out.println(lo + " " + hi);`;

const MEDAL = (header) => `class Medal
{
    private String owner;
    private int rank;

    ${header}
    {
        owner = "Ana";
        rank = 1;
    }
}`;

export default [
  // ---------- 1.7 APIs and libraries ----------
  { id: "u1r-b-01", skill: "objects", type: "mcq", topic: "1.7", difficulty: "easy",
    stem: "A student writes the following code segment. The `Math` class is part of the Java library, and its documentation says that `Math.abs(int a)` returns the absolute value of `a`.",
    code: `int gap = Math.abs(3 - 11);
System.out.println(gap);`,
    question: "Which of the following statements about the code segment is true?",
    choices: [
      "The student can call `Math.abs` knowing only what it does and what it needs, without seeing how the method is written.",
      "The student must write the body of `abs` before the call can run.",
      "The code compiles only if the student copies the `Math` class into the program.",
      "The call works only if the student knows the steps `abs` uses to find the absolute value.",
    ], mono: false,
    why: [
      "A library method is described by its documentation: its name, parameters, return type and what it does. The call `Math.abs(-8)` returns 8, so `8` is printed, and the body of `abs` never has to be known.",
      "The body of `abs` is already written inside the library. A program only calls it.",
      "A class in the Java library is available to the program without copying it, and `Math` needs no extra step.",
      "The documentation is there so that a programmer does not need to know the steps inside the method.",
    ],
    answer: 0,
    verify: { out: "8" } },

  { id: "u1r-b-02", skill: "objects", type: "mcq", topic: "1.7", difficulty: "easy",
    stem: "Consider the following statement.",
    code: `double side = Math.sqrt(49);`,
    question: "Which part of the statement is the name of a class from the Java library?",
    choices: ["Math", "sqrt", "side", "double"], mono: true,
    why: [
      "`Math` is a class in the Java library. Its methods are called with the class name, then a dot, then the method name.",
      "`sqrt` is the name of a method in the `Math` class, not a class.",
      "`side` is a variable that the programmer chose to hold the result.",
      "`double` is a primitive data type, not a class.",
    ],
    answer: 0,
    verify: { cases: [{ run: `double side = Math.sqrt(49);\nSystem.out.println(side);`, out: "7.0" }] } },

  { id: "u1r-b-03", skill: "objects", type: "mcq", topic: "1.7", difficulty: "moderate",
    stem: "The following is an excerpt from the documentation of the `Math` class.",
    code: `static int abs(int a)
    Returns the absolute value of an int value.
static double pow(double a, double b)
    Returns the value of a raised to the power b.
static double sqrt(double a)
    Returns the positive square root of a double value.
static double random()
    Returns a double greater than or equal to 0.0 and less than 1.0.`,
    question: "A program needs the length of one side of a square patio whose area is 144 square feet. Which of the following calls, based on the documentation, gives the side length?",
    choices: ["Math.sqrt(144)", "Math.pow(144, 2)", "Math.abs(144)", "Math.random(144)"], mono: true,
    why: [
      "The side of a square is the square root of its area, and the documentation shows that `sqrt` returns the positive square root. The call gives `12.0`.",
      "`pow(144, 2)` squares the area and gives `20736.0`, which is the opposite of what is needed.",
      "`abs(144)` returns 144, the area itself, because 144 is already positive.",
      "The documentation shows that `random` takes no parameters, so a call with an argument does not compile.",
    ],
    answer: 0,
    verify: { cases: [
      { run: `System.out.println(Math.sqrt(144));`, out: "12.0" },
      { run: `System.out.println(Math.pow(144, 2));`, out: "20736.0" },
      { run: `System.out.println(Math.abs(144));`, out: "144" },
      { run: `System.out.println(Math.random(144));`, error: "cannot be applied" },
    ] } },

  { id: "u1r-b-04", skill: "objects", type: "mcq", topic: "1.7", difficulty: "moderate",
    stem: "The following box describes a class named `Glider`.",
    code: `Glider
-------------------------
- color : String
- stringLength : int
-------------------------
+ Glider(c : String, len : int)
+ reelIn(meters : int) : void
+ getStringLength() : int`,
    question: "Which of the following lists only methods of the `Glider` class that can be called by other classes?",
    choices: [
      "reelIn and getStringLength",
      "color and stringLength",
      "Glider and color",
      "reelIn and stringLength",
    ], mono: true,
    why: [
      "The bottom section of the box lists the methods, and the `+` shows that they are public. `reelIn` and `getStringLength` are both there.",
      "These are the attributes in the top section. They are marked `-`, so they are private, and they are data, not methods.",
      "`Glider` is the name of the class (the constructor has the same name), and `color` is an attribute.",
      "`reelIn` is a method, but `stringLength` is a private attribute.",
    ],
    answer: 0,
    classes: GLIDER,
    verify: { cases: [{ run: `Glider g = new Glider("red", 120);\ng.reelIn(50);\nSystem.out.println(g.getStringLength());`, out: "70" }] } },

  { id: "u1r-b-05", skill: "objects", type: "mcq", topic: "1.7", difficulty: "moderate",
    stem: "A student reads the documentation of the `Math` class. It lists `abs`, `pow`, `sqrt` and `random`, but no method named `cube`. The student then writes the following code segment, hoping to print 27.",
    code: `int volume = Math.cube(3);
System.out.println(volume);`,
    question: "What is the result of compiling and running the code segment?",
    choices: [
      "A compile-time error occurs because the `Math` class has no method named `cube`.",
      "A run-time exception occurs because `cube` is not defined.",
      "27 is printed, because `Math` calculates any power the program needs.",
      "0 is printed, because the result is stored in an `int`.",
    ], mono: false,
    why: [
      "A program can call only the methods that the class provides. The compiler cannot find `cube` in `Math`, so it reports `cannot find symbol` and the program never runs.",
      "A missing method is found by the compiler, before the program starts. A run-time exception is not what happens here.",
      "The `Math` class has `pow`, but a call to a method that does not exist does not become a call to `pow`.",
      "No value is stored at all, because the code does not compile.",
    ],
    answer: 0,
    verify: { error: "cannot find symbol" } },

  { id: "u1r-b-06", skill: "objects", type: "mcq", topic: "1.7", difficulty: "difficult",
    stem: "A class named `Converter` is part of a library that many programs use. Another programmer's code segment calls it as shown.",
    code: `System.out.println(Converter.toCelsius(212));`,
    question: "The author of `Converter` updates the library. Which of the following changes will cause the code segment above to stop compiling?",
    choices: [
      "Renaming the method `toCelsius` to `celsiusOf`",
      "Rewriting the body of `toCelsius` to use `(f - 32) / 1.8` instead of `(f - 32) * 5 / 9`",
      "Adding a new method `toKelvin` to the class",
      "Adding more comments above the method",
    ],
    why: [
      "The code segment depends on the name, parameters and return type of the method. When the name changes, the call `Converter.toCelsius(212)` refers to a method that no longer exists, and the compiler reports `cannot find symbol`.",
      "The body is hidden from the caller. The header and the result are unchanged, so the code still compiles and prints `100.0`.",
      "A new method does not affect calls to the existing one, so the code still compiles and prints `100.0`.",
      "Comments are ignored by the compiler. The code still compiles and prints `100.0`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: convRun, classes: conv("double celsiusOf(double f)", "return (f - 32) * 5 / 9;"), error: "cannot find symbol" },
      { run: convRun, classes: conv("double toCelsius(double f)", "return (f - 32) / 1.8;"), out: "100.0" },
      { run: convRun, classes: conv("double toCelsius(double f)", "return (f - 32) * 5 / 9;", "\n\n    public static double toKelvin(double f)\n    {\n        return toCelsius(f) + 273.15;\n    }"), out: "100.0" },
      { run: convRun, classes: conv("double toCelsius(double f)", "// subtract 32, then scale\n        return (f - 32) * 5 / 9;"), out: "100.0" },
    ] } },

  // ---------- 1.8 documentation with comments ----------
  { id: "u1r-b-07", skill: "objects", type: "mcq", topic: "1.8", difficulty: "easy",
    stem: "Consider the following method, which appears in a class named `Pace`.",
    code: `// Precondition: days > 0
// Returns the number of pages to read each day, rounded down.
public static int pagesPerDay(int pages, int days)
{
    return pages / days;
}`,
    question: "Which of the following statements about the precondition is true?",
    choices: [
      "The code that calls `pagesPerDay` is responsible for making sure that `days` is greater than 0.",
      "The method checks `days` and prints a message when it is not greater than 0.",
      "The method guarantees that `days` is greater than 0 after the call finishes.",
      "The compiler stops the program if `days` is not greater than 0.",
    ],
    why: [
      "A precondition describes what must be true before the method is called. The caller has to satisfy it, and the method assumes it.",
      "Nothing in the method checks `days`. A precondition is a comment, and the method may do nothing to enforce it.",
      "That describes a postcondition, something true after the method runs. A precondition is about the time before the call.",
      "The compiler does not read comments, and it cannot know the value of `days` while compiling.",
    ],
    answer: 0,
    classes: PACE,
    verify: { cases: [{ run: `System.out.println(Pace.pagesPerDay(90, 6));`, out: "15" }] } },

  { id: "u1r-b-08", skill: "objects", type: "mcq", topic: "1.8", difficulty: "moderate",
    stem: "The method `pagesPerDay` is documented with the precondition `days > 0`. A student calls it as shown.",
    code: `int result = Pace.pagesPerDay(90, 0);
System.out.println(result);`,
    question: "Which of the following statements about the call is true?",
    choices: [
      "The call breaks the precondition, so the documentation does not promise a result. Here an `ArithmeticException` is thrown.",
      "The method is at fault, because it should have prevented the call.",
      "The call prints `0`, because dividing by 0 gives 0 in an `int` expression.",
      "The code does not compile, because a call that breaks the precondition is a syntax error.",
    ],
    why: [
      "When the caller breaks a precondition, the method is no longer required to behave correctly. Here `90 / 0` is integer division by zero, which throws an `ArithmeticException` while the program runs.",
      "The caller is responsible for the precondition. A method that documents `days > 0` has done its part.",
      "Integer division by zero does not give 0. It throws an exception.",
      "The compiler does not know the preconditions. The call has the right number and types of arguments, so it compiles.",
    ],
    answer: 0,
    classes: PACE,
    verify: { throws: "ArithmeticException" } },

  { id: "u1r-b-09", skill: "objects", type: "output", topic: "1.8", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `System.out.println("Round 1");
/* System.out.println("Round 2");
   System.out.println("Round 3"); */
System.out.println("Round 4"); // System.out.println("Round 5");`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "Round 1\nRound 4",
    why: "The block comment from `/*` to `*/` hides the printing of Rounds 2 and 3. A `//` comment hides the rest of its own line, so the printing of Round 5 never runs. Only the first and the fourth statements run.",
    verify: { out: "Round 1\nRound 4" } },

  { id: "u1r-b-10", skill: "objects", type: "mcq", topic: "1.8", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int shots = 3;
// double the shots /*
shots = shots * 2;
/* print them */
System.out.println(shots); */`,
    question: "What is the result of compiling and running the code segment?",
    choices: [
      "A compile-time error occurs.",
      "6 is printed.",
      "3 is printed.",
      "Nothing is printed.",
    ], mono: false,
    why: [
      "Line 2 is a `//` comment, so the `/*` inside it means nothing. Line 3 runs and line 4 is a complete block comment. Line 5 then ends with a `*/` that closes no comment, and the compiler rejects it.",
      "This ignores the final `*/`. The statement is valid, but the `*/` after it is not.",
      "This treats the `/*` on line 2 as the start of a block comment that ends at the `*/` on line 4. A `//` comment ends at the end of its line, so the `/*` inside it is just text.",
      "The code does not reach a run, and even if the last `*/` were not there, the print statement is not inside a comment.",
    ],
    answer: 0,
    verify: { error: "error" } },

  { id: "u1r-b-11", skill: "objects", type: "mcq", topic: "1.8", difficulty: "moderate",
    stem: "Consider the following method and its comments.",
    code: `// Precondition: 0 <= sold <= capacity
// Postcondition: returns the number of unsold seats
public static int seatsLeft(int sold, int capacity)
{
    return capacity - sold;
}`,
    question: "Which of the following calls to `seatsLeft` satisfies the precondition? The precondition is written in terms of the parameter names `sold` and `capacity` as `0 <= sold <= capacity`.",
    choices: [
      "Seating.seatsLeft(40, 120)",
      "Seating.seatsLeft(130, 120)",
      "Seating.seatsLeft(-5, 120)",
      "Seating.seatsLeft(120, 40)",
    ], mono: true,
    why: [
      "With `sold` equal to 40 and `capacity` equal to 120, `0 <= 40 <= 120` is true, and the call returns 80.",
      "`sold` is 130, which is more than `capacity`, so the second part of the precondition is false. The call returns -10, which is not a count of unsold seats.",
      "`sold` is negative, so `0 <= sold` is false. The call returns 125.",
      "The arguments are in the wrong order. `sold` is 120 and `capacity` is 40, so `sold <= capacity` is false and the call returns -80.",
    ],
    answer: 0,
    classes: SEATS,
    verify: { cases: [
      { run: `System.out.println(Seating.seatsLeft(40, 120));`, out: "80" },
      { run: `System.out.println(Seating.seatsLeft(130, 120));`, out: "-10" },
      { run: `System.out.println(Seating.seatsLeft(-5, 120));`, out: "125" },
      { run: `System.out.println(Seating.seatsLeft(120, 40));`, out: "-80" },
    ] } },

  { id: "u1r-b-12", skill: "objects", type: "mcq", topic: "1.8", difficulty: "difficult",
    stem: "Consider the following method and a call to it.",
    code: `// Precondition: n >= 0
// Postcondition: returns 1 + 2 + ... + n
public static int sumTo(int n)
{
    return n * (n + 1) / 2;
}

int total = Totals.sumTo(-3);
System.out.println(total);`,
    question: "The code segment prints 3. Which of the following statements is correct?",
    choices: [
      "The call breaks the precondition, so the value 3 is not covered by the postcondition and cannot be trusted.",
      "The value 3 is correct, because the postcondition describes the sum of the numbers from n up to 0.",
      "The method has a bug, because a method must always satisfy its postcondition.",
      "The precondition is ignored by the compiler, so `sumTo(-3)` is treated as `sumTo(3)`.",
    ],
    why: [
      "The postcondition is promised only when the precondition was true before the call. Since `-3` is not `>= 0`, the method may return any value, and `-3 * -2 / 2` happens to be 3.",
      "The postcondition says `1 + 2 + ... + n`, and for a negative `n` that sum has no meaning, so the postcondition makes no promise here.",
      "A method meets its postcondition only for calls that satisfy the precondition. The call here is the problem, not the method.",
      "The compiler does not use the comments at all, and it never changes an argument.",
    ],
    answer: 0,
    classes: SUMTO,
    verify: { cases: [{ run: `int total = Totals.sumTo(-3);\nSystem.out.println(total);`, out: "3" }] } },

  { id: "u1r-b-13", skill: "objects", type: "mcq", topic: "1.8", difficulty: "moderate",
    stem: "Consider the following comment block above a method.",
    code: `// Precondition: 0 <= percent <= 100
// Postcondition: returns "A" for 90 or more, otherwise "not A"
public static String letter(int percent)`,
    question: "Which of the following statements describes a postcondition of the method?",
    choices: [
      "The returned String is \"A\" when `percent` is 90 or more.",
      "The parameter `percent` is between 0 and 100.",
      "The caller must pass an `int` value.",
      "The method is declared `public static`.",
    ],
    why: [
      "A postcondition describes what is true when the method has finished, such as what it returns. This is the second comment line.",
      "That is the precondition, a condition on the argument before the call.",
      "The type of the parameter is part of the method header. Neither comment line says this.",
      "The modifiers are part of the header. They are not a statement about the result.",
    ],
    answer: 0,
    classes: GRADE,
    verify: { cases: [{ run: `System.out.println(Report.letter(95));\nSystem.out.println(Report.letter(70));`, out: "A\nnot A" }] } },

  { id: "u1r-b-14", skill: "objects", type: "mcq", topic: "1.8", difficulty: "difficult",
    stem: "The method `minutesLeft` is documented with the precondition `seconds >= 0`. Another class contains the following code, where `left` might be negative.",
    code: `int used = 75;
int allowed = 60;
int left = allowed - used;
/* missing code */`,
    question: "Which of the following can replace `/* missing code */` so that `minutesLeft` is called only when its precondition is satisfied?",
    choices: [
      "if (left >= 0)\n{\n    System.out.println(Clock.minutesLeft(left));\n}",
      "if (left <= 0)\n{\n    System.out.println(Clock.minutesLeft(left));\n}",
      "if (Clock.minutesLeft(left) >= 0)\n{\n    System.out.println(left);\n}",
      "if (left != 0)\n{\n    System.out.println(Clock.minutesLeft(left));\n}",
    ], mono: true,
    why: [
      "The guard `left >= 0` is the precondition itself, checked before the call. With `left` equal to -15, nothing is printed.",
      "This reverses the test. It calls `minutesLeft` exactly when `left` is negative, and it prints `0` for -15.",
      "The call `minutesLeft(left)` is made in the condition, before anything is checked, so it already breaks the precondition.",
      "This lets every negative value through. The test only avoids the value 0.",
    ],
    answer: 0,
    classes: MINLEFT,
    verify: { cases: [
      { run: minRun(`if (left >= 0)\n{\n    System.out.println(Clock.minutesLeft(left));\n}\nSystem.out.println("done");`), out: "done" },
      { run: minRun(`if (left >= 0)\n{\n    System.out.println(Clock.minutesLeft(left));\n}\nSystem.out.println("done");`, 300), out: "5\ndone" },
      { run: minRun(`if (left <= 0)\n{\n    System.out.println(Clock.minutesLeft(left));\n}\nSystem.out.println("done");`), out: "0\ndone" },
      { run: minRun(`if (Clock.minutesLeft(left) >= 0)\n{\n    System.out.println(left);\n}\nSystem.out.println("done");`), out: "-15\ndone" },
      { run: minRun(`if (left != 0)\n{\n    System.out.println(Clock.minutesLeft(left));\n}\nSystem.out.println("done");`), out: "0\ndone" },
    ] } },

  // ---------- 1.9 method signatures ----------
  { id: "u1r-b-15", skill: "objects", type: "mcq", topic: "1.9", difficulty: "easy",
    stem: "A method named `isLong` takes a `String` named `word` and tells whether the word has more than 8 characters. The body is `return word.length() > 8;`.",
    question: "Which of the following is the correct header for the method?",
    choices: [
      "public static boolean isLong(String word)",
      "public static void isLong(String word)",
      "public static String isLong(String word)",
      "public static boolean isLong()",
    ], mono: true,
    why: [
      "The method answers a yes or no question, so it returns a `boolean`, and it needs the word as a `String` parameter.",
      "A `void` method cannot return a value, so `return word.length() > 8;` does not compile.",
      "The expression `word.length() > 8` is a `boolean`, which cannot be returned as a `String`.",
      "With no parameter, `word` does not exist inside the method, so the body does not compile.",
    ],
    answer: 0,
    verify: { cases: [
      { methods: `public static boolean isLong(String word)\n{\n    return word.length() > 8;\n}`, run: `System.out.println(isLong("adventure"));`, out: "true" },
      { methods: `public static void isLong(String word)\n{\n    return word.length() > 8;\n}`, run: `isLong("adventure");`, error: "incompatible types" },
      { methods: `public static String isLong(String word)\n{\n    return word.length() > 8;\n}`, run: `System.out.println(isLong("adventure"));`, error: "incompatible types" },
      { methods: `public static boolean isLong()\n{\n    return word.length() > 8;\n}`, run: `System.out.println(isLong());`, error: "cannot find symbol" },
    ] } },

  { id: "u1r-b-16", skill: "objects", type: "output", topic: "1.9", difficulty: "moderate",
    stem: "Consider the following methods and code segment. Both methods are `static` methods of the same class as the code segment.",
    methods: `public static void label(String text)
{
    System.out.println("[" + text + "]");
}

public static void banner(String first, String second)
{
    label(second);
    label(first);
}`,
    code: `banner("Sun", "Moon");
label("Star");`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "[Moon]\n[Sun]\n[Star]",
    why: "The arguments are matched to the parameters by position, so `first` is \"Sun\" and `second` is \"Moon\". `banner` calls `label(second)` first, which prints `[Moon]`, then `label(first)`, which prints `[Sun]`. The last statement prints `[Star]`.",
    verify: { out: "[Moon]\n[Sun]\n[Star]" } },

  { id: "u1r-b-17", skill: "objects", type: "mcq", topic: "1.9", difficulty: "moderate",
    stem: "Consider the following method, which prints a bill and does not return a value.",
    code: `public static void tally(int items)
{
    System.out.println("items: " + items);
}

int total = tally(3) + 2;`,
    question: "What is the result of compiling and running the code segment?",
    choices: [
      "A compile-time error occurs because `tally` does not return a value that can be used in the addition.",
      "`items: 3` is printed, and `total` is 5.",
      "`items: 3` is printed, and `total` is 2.",
      "A run-time exception occurs because `tally` is `void`.",
    ], mono: false,
    why: [
      "A `void` method has no result, so `tally(3) + 2` has nothing to add to 2. The compiler rejects it.",
      "A `void` method does not produce 3 or any other value. Its call can only stand as a statement on its own.",
      "Even though the call prints something, it contributes nothing to the expression, and the code does not compile.",
      "The mistake is found by the compiler, before the program runs.",
    ],
    answer: 0,
    verify: { error: "void" } },

  { id: "u1r-b-18", skill: "objects", type: "mcq", topic: "1.9", difficulty: "moderate",
    stem: "Consider the following method header.",
    code: `public static String describe(String name, int level, double health)`,
    question: "Which of the following is a valid call to the method?",
    choices: [
      "describe(\"Mira\", 7, 82.5)",
      "describe(7, \"Mira\", 82.5)",
      "describe(\"Mira\", 82.5, 7)",
      "describe(\"Mira\", 7)",
    ], mono: true,
    why: [
      "The arguments match the parameters in number, order and type: a `String`, an `int` and a `double`.",
      "The first argument is an `int` but the first parameter is a `String`, so the order is wrong.",
      "A `double` such as 82.5 cannot be passed to the `int` parameter `level`, because it would lose its decimal part.",
      "A call must give one argument for each parameter, and there are three parameters.",
    ],
    answer: 0,
    verify: { cases: [
      { methods: M18, run: `System.out.println(describe("Mira", 7, 82.5));`, out: "Mira L7 82.5" },
      { methods: M18, run: `System.out.println(describe(7, "Mira", 82.5));`, error: "cannot be applied" },
      { methods: M18, run: `System.out.println(describe("Mira", 82.5, 7));`, error: "cannot be applied" },
      { methods: M18, run: `System.out.println(describe("Mira", 7));`, error: "cannot be applied" },
    ] } },

  { id: "u1r-b-19", skill: "objects", type: "mcq", topic: "1.9", difficulty: "moderate",
    stem: "A farm stand sells apples by the pound. A method named `totalCost` takes the price per pound, which can have cents, and the whole number of pounds bought, and returns the total cost with cents. The body is `return pricePerPound * pounds;` and the call `totalCost(3.25, 4)` is meant to give 13.0.",
    question: "Which of the following is the correct header for the method?",
    choices: [
      "public static double totalCost(double pricePerPound, int pounds)",
      "public static int totalCost(double pricePerPound, int pounds)",
      "public static double totalCost(int pricePerPound, int pounds)",
      "public static void totalCost(double pricePerPound, int pounds)",
    ], mono: true,
    why: [
      "The price has cents, so it is a `double`. The pounds are whole, so they are an `int`. A `double` times an `int` is a `double`, so the method returns a `double`.",
      "The product is a `double`, and returning it as an `int` would lose the cents, so the body does not compile.",
      "The call `totalCost(3.25, 4)` passes a `double` to an `int` parameter, which does not compile.",
      "A `void` method cannot return the value, so the `return` statement does not compile.",
    ],
    answer: 0,
    verify: { cases: [
      { methods: `public static double totalCost(double pricePerPound, int pounds)\n{\n    return pricePerPound * pounds;\n}`, run: `System.out.println(totalCost(3.25, 4));`, out: "13.0" },
      { methods: `public static int totalCost(double pricePerPound, int pounds)\n{\n    return pricePerPound * pounds;\n}`, run: `System.out.println(totalCost(3.25, 4));`, error: "incompatible types" },
      { methods: `public static double totalCost(int pricePerPound, int pounds)\n{\n    return pricePerPound * pounds;\n}`, run: `System.out.println(totalCost(3.25, 4));`, error: "cannot be applied" },
      { methods: `public static void totalCost(double pricePerPound, int pounds)\n{\n    return pricePerPound * pounds;\n}`, run: `totalCost(3.25, 4);`, error: "incompatible types" },
    ] } },

  { id: "u1r-b-20", skill: "objects", type: "mcq", topic: "1.9", difficulty: "difficult",
    stem: "A class already contains the following method.",
    code: `public static int area(int side)
{
    return side * side;
}`,
    question: "Which of the following methods can be added to the same class without causing a compile-time error?",
    choices: [
      "public static int area(int width, int height)\n{\n    return width * height;\n}",
      "public static double area(int side)\n{\n    return side * side * 1.0;\n}",
      "public static int area(int length)\n{\n    return length * length;\n}",
      "public static int area(int side, int side)\n{\n    return side * side;\n}",
    ], mono: true,
    why: [
      "The new method has a different parameter list, so it is a valid overload of `area`. The compiler picks it from the number of arguments.",
      "A method is identified by its name and parameter types. A different return type is not enough, so this is a second `area(int)`, and the compiler reports `already defined`.",
      "Only the parameter name changed. The signature is still `area(int)`, which is already defined.",
      "Two parameters in the same header cannot have the same name, so this is rejected.",
    ],
    answer: 0,
    methods: `public static int area(int side)
{
    return side * side;
}`,
    verify: { cases: [
      { methods: `public static int area(int side)\n{\n    return side * side;\n}\n\npublic static int area(int width, int height)\n{\n    return width * height;\n}`, run: `System.out.println(area(5) + " " + area(3, 4));`, out: "25 12" },
      { methods: `public static int area(int side)\n{\n    return side * side;\n}\n\npublic static double area(int side)\n{\n    return side * side * 1.0;\n}`, run: `System.out.println(area(5));`, error: "already defined" },
      { methods: `public static int area(int side)\n{\n    return side * side;\n}\n\npublic static int area(int length)\n{\n    return length * length;\n}`, run: `System.out.println(area(5));`, error: "already defined" },
      { methods: `public static int area(int side)\n{\n    return side * side;\n}\n\npublic static int area(int side, int side)\n{\n    return side * side;\n}`, run: `System.out.println(area(5));`, error: "already defined" },
    ] } },

  { id: "u1r-b-21", skill: "objects", type: "mcq", topic: "1.9", difficulty: "easy",
    stem: "Consider the following method header and code segment.",
    code: `public static double half(int n)

double h = half(7);`,
    question: "Which of the following statements about the code segment is true?",
    choices: [
      "The call `half(7)` gives a `double`, so it can be stored in `h`.",
      "The call `half(7)` gives an `int`, because 7 is an `int`.",
      "The call `half(7)` gives nothing, so `h` has no value.",
      "The call `half(7)` does not compile, because `half` takes an `int` and returns a `double`.",
    ], mono: false,
    why: [
      "The word before the method name is the return type. A method declared `double` hands back a `double`, so storing it in a `double` variable is correct.",
      "The type of the argument does not decide the type of the result. The return type in the header does.",
      "Only a `void` method gives nothing back. This header says `double`.",
      "A method may take one type and return another. The parameter type and the return type are independent.",
    ],
    answer: 0,
    verify: { cases: [
      { methods: M21, run: `double h = half(7);\nSystem.out.println(h);`, out: "3.5" },
      { methods: M21, run: `int h = half(7);\nSystem.out.println(h);`, error: "incompatible types" },
    ] } },

  // ---------- 1.10 calling class methods ----------
  { id: "u1r-b-22", skill: "objects", type: "mcq", topic: "1.10", difficulty: "easy",
    stem: "Consider the following class, which is in a separate file from the class that contains `main`.",
    code: `public class Temp
{
    public static double toKelvin(double celsius)
    {
        return celsius + 273.15;
    }
}`,
    question: "Which of the following statements, written inside the `main` method of another class, correctly calls `toKelvin` with 25.0?",
    choices: [
      "double k = Temp.toKelvin(25.0);",
      "double k = toKelvin(25.0);",
      "double k = Temp.toKelvin();",
      "double k = toKelvin.Temp(25.0);",
    ], mono: true,
    why: [
      "A `static` method of another class is called with the class name, a dot, the method name and the arguments.",
      "Without the class name, the compiler looks for `toKelvin` in the current class and does not find it.",
      "The method needs one `double` argument, and this call gives none.",
      "The class name comes first, then the method name. Here they are reversed, so neither name is found as written.",
    ],
    classes: `class Temp
{
    public static double toKelvin(double celsius)
    {
        return celsius + 273.15;
    }
}`,
    answer: 0,
    verify: { cases: [
      { run: `double k = Temp.toKelvin(25.0);\nSystem.out.println(k);`, out: "298.15" },
      { run: `double k = toKelvin(25.0);`, error: "cannot find symbol" },
      { run: `double k = Temp.toKelvin();`, error: "cannot be applied" },
      { run: `double k = toKelvin.Temp(25.0);`, error: "cannot find symbol" },
    ] } },

  { id: "u1r-b-23", skill: "objects", type: "output", topic: "1.10", difficulty: "easy",
    stem: "Consider the following methods and code segment. All three methods are `static` methods in the same class as the code segment.",
    methods: `public static void third()
{
    System.out.println("third");
}

public static void second()
{
    third();
    System.out.println("second");
}

public static void first()
{
    System.out.println("first");
    second();
    System.out.println("first again");
}`,
    code: `first();`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "first\nthird\nsecond\nfirst again",
    why: "`first` prints `first`, then calls `second`. `second` calls `third` before it prints anything, so `third` prints next. Control returns to `second`, which prints `second`, and then back to `first`, which prints `first again`.",
    verify: { out: "first\nthird\nsecond\nfirst again" } },

  { id: "u1r-b-24", skill: "objects", type: "output", topic: "1.10", difficulty: "moderate",
    stem: "Consider the following class and code segment. The code segment appears in a class other than `Rates`.",
    classes: `class Rates
{
    public static int base(int minutes)
    {
        return minutes / 15;
    }

    public static int fee(int blocks)
    {
        return blocks * 4 - 3;
    }

    public static int cap(int cost)
    {
        return cost - 10;
    }
}`,
    code: `System.out.println(Rates.cap(Rates.fee(Rates.base(50))));
System.out.println(Rates.fee(Rates.base(14)) * 2);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "-1\n-6",
    why: "In a nested call the innermost call runs first. `base(50)` is `50 / 15`, which is 3 in integer division. Then `fee(3)` is `3 * 4 - 3`, which is 9, and `cap(9)` is -1. In the second line `base(14)` is 0, `fee(0)` is `0 * 4 - 3`, which is -3, and doubling it gives -6.",
    verify: { out: "-1\n-6" } },

  { id: "u1r-b-25", skill: "objects", type: "mcq", topic: "1.10", difficulty: "difficult",
    stem: "Consider the following class. The statements in the choices appear in a class other than `Kiln`.",
    classes: KILN,
    code: `public class Kiln
{
    public static int temp(int c)
    {
        return c * 2;
    }

    public static void log(int c)
    {
        System.out.println("fired at " + c);
    }

    public int size()
    {
        return 5;
    }
}`,
    question: "Which of the following statements compiles without error?",
    choices: [
      "Kiln.log(Kiln.temp(5));",
      "int x = Kiln.log(5);",
      "int y = Kiln.size();",
      "Kiln.temp();",
    ], mono: true,
    why: [
      "`Kiln.temp(5)` is a `static` call that returns 10, and that value is passed to `Kiln.log`, which prints `fired at 10`.",
      "`log` is `void`, so there is no value to store in an `int`.",
      "`size` is not `static`, so it cannot be called through the class name. It would need an object of the class.",
      "`temp` has one parameter, and this call gives no argument.",
    ],
    answer: 0,
    verify: { cases: [
      { run: `Kiln.log(Kiln.temp(5));`, out: "fired at 10" },
      { run: `int x = Kiln.log(5);`, error: "incompatible types" },
      { run: `int y = Kiln.size();`, error: "non-static" },
      { run: `Kiln.temp();`, error: "cannot be applied" },
    ] } },

  { id: "u1r-b-26", skill: "objects", type: "mcq", topic: "1.10", difficulty: "moderate",
    stem: "The `main` method of a class named `Report` contains the following statement. The method `average` is a `static` method of a different class named `Stats`.",
    code: `double mean = average(80.0, 91.0);`,
    question: "Which of the following changes fixes the statement?",
    choices: [
      "Writing `Stats.average(80.0, 91.0)`",
      "Writing `average.Stats(80.0, 91.0)`",
      "Writing `Stats(average(80.0, 91.0))`",
      "Changing the type of `mean` to `int`",
    ], mono: true,
    why: [
      "A `static` method that is in another class is called with the name of its class and a dot before the method name.",
      "The class name has to come first. `average.Stats` looks for a class named `average`.",
      "`Stats(...)` would be a call to a method named `Stats`, which does not exist, and `average` is still missing its class name.",
      "The error is that the compiler cannot find `average` in `Report`. The type of `mean` is not the problem.",
    ],
    classes: `class Stats
{
    public static double average(double a, double b)
    {
        return (a + b) / 2;
    }
}`,
    answer: 0,
    verify: { cases: [
      { run: `double mean = Stats.average(80.0, 91.0);\nSystem.out.println(mean);`, out: "85.5" },
      { run: `double mean = average.Stats(80.0, 91.0);`, error: "cannot find symbol" },
      { run: `double mean = Stats(average(80.0, 91.0));`, error: "cannot find symbol" },
      { run: `int mean = average(80.0, 91.0);`, error: "cannot find symbol" },
    ] } },

  { id: "u1r-b-27", skill: "objects", type: "mcq", topic: "1.10", difficulty: "moderate",
    stem: "Consider the following class, and the three variables declared in a class other than `Pick`.",
    classes: PICK,
    code: `public static int max2(int a, int b)
{
    return a > b ? a : b;
}

int a = 7;
int b = 12;
int c = 19;`,
    question: "Which of the following expressions evaluates to the largest of `a`, `b` and `c`?",
    choices: [
      "Pick.max2(Pick.max2(a, b), c)",
      "Pick.max2(Pick.max2(a, b), a)",
      "Pick.max2(a, b, c)",
      "Pick.max2(a, b) + Pick.max2(b, c)",
    ], mono: true,
    why: [
      "The inner call gives the larger of `a` and `b`, which is 12. The outer call compares 12 with `c` and gives 19.",
      "This compares the larger of `a` and `b` with `a` again, and `c` is never used. The value is 12.",
      "`max2` has two parameters, and this call gives three arguments, so it does not compile.",
      "This adds two results instead of choosing one. The value is 12 + 19, which is 31.",
    ],
    answer: 0,
    verify: { cases: [
      { run: `int a = 7;\nint b = 12;\nint c = 19;\nSystem.out.println(Pick.max2(Pick.max2(a, b), c));`, out: "19" },
      { run: `int a = 7;\nint b = 12;\nint c = 19;\nSystem.out.println(Pick.max2(Pick.max2(a, b), a));`, out: "12" },
      { run: `int a = 7;\nint b = 12;\nint c = 19;\nSystem.out.println(Pick.max2(a, b, c));`, error: "cannot be applied" },
      { run: `int a = 7;\nint b = 12;\nint c = 19;\nSystem.out.println(Pick.max2(a, b) + Pick.max2(b, c));`, out: "31" },
    ] } },

  { id: "u1r-b-28", skill: "objects", type: "output", topic: "1.10", difficulty: "difficult",
    stem: "Consider the following class and code segment. The code segment appears in a class other than `Rink`.",
    classes: `class Rink
{
    public static double rate(int goals, int games)
    {
        return (double) goals / games;
    }

    public static int pct(double r)
    {
        return (int) (r * 100);
    }

    public static String tag(int p)
    {
        return "P" + p;
    }
}`,
    code: `System.out.println(Rink.tag(Rink.pct(Rink.rate(7, 8))) + Rink.pct(Rink.rate(1, 3)));`,
    question: "What is printed? Type it exactly.",
    answer: "P8733",
    why: "`rate(7, 8)` casts first, so it is `7.0 / 8`, which is 0.875. `pct(0.875)` is `(int) 87.5`, which truncates to 87, and `tag(87)` is \"P87\". `rate(1, 3)` is 0.3333..., `pct` of it is `(int) 33.33...`, which is 33. The `+` joins the String \"P87\" and the `int` 33 as text, giving `P8733`.",
    verify: { out: "P8733" } },

  // ---------- 1.11 Math class ----------
  { id: "u1r-b-29", skill: "objects", type: "output", topic: "1.11", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `System.out.println(Math.abs(-7) + 3);
System.out.println(Math.sqrt(81));
System.out.println(Math.pow(2, 4));`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "10\n9.0\n16.0",
    why: "`Math.abs(-7)` is the `int` 7, so adding 3 gives the `int` 10. `Math.sqrt` and `Math.pow` always return a `double`, so they print `9.0` and `16.0`, with the decimal point.",
    verify: { out: "10\n9.0\n16.0" } },

  { id: "u1r-b-30", skill: "objects", type: "mcq", topic: "1.11", difficulty: "moderate",
    stem: "A ramp has a horizontal run `a` and a vertical rise `b`, both `double` variables. The following code segment is meant to calculate the slanted length of the ramp, which is the square root of the sum of the squares of `a` and `b`.",
    code: `double a = 6.0;
double b = 8.0;
double length = /* missing expression */;
System.out.println(length);`,
    question: "Which of the following can replace `/* missing expression */` so that 10.0 is printed?",
    choices: [
      "Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2))",
      "Math.pow(a, 2) + Math.pow(b, 2)",
      "Math.sqrt(a) + Math.sqrt(b)",
      "Math.sqrt(a + b)",
    ], mono: true,
    why: [
      "`pow(a, 2)` is 36.0 and `pow(b, 2)` is 64.0. Their sum is 100.0, and its square root is 10.0.",
      "This forgets the square root and prints 100.0.",
      "This takes the square root of each number first, then adds. It does not undo the squares and prints about 5.28.",
      "This adds first and takes one square root of 14.0, which prints about 3.74.",
    ],
    answer: 0,
    verify: { cases: [
      { run: `double a = 6.0;\ndouble b = 8.0;\ndouble length = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));\nSystem.out.println(length);`, out: "10.0" },
      { run: `double a = 6.0;\ndouble b = 8.0;\ndouble length = Math.pow(a, 2) + Math.pow(b, 2);\nSystem.out.println(length);`, out: "100.0" },
      { run: `double a = 6.0;\ndouble b = 8.0;\ndouble length = Math.sqrt(a) + Math.sqrt(b);\nSystem.out.println(length);`, out: "5.277916867529369" },
      { run: `double a = 6.0;\ndouble b = 8.0;\ndouble length = Math.sqrt(a + b);\nSystem.out.println(length);`, out: "3.7416573867739413" },
    ] } },

  { id: "u1r-b-31", skill: "objects", type: "mcq", topic: "1.11", difficulty: "moderate",
    stem: "A board game uses a spinner that should show a whole number from 5 to 12, with every number from 5 through 12 possible.",
    question: "Which of the following expressions produces such a number?",
    choices: [
      "(int) (Math.random() * 8) + 5",
      "(int) (Math.random() * 7) + 5",
      "(int) (Math.random() * 12) + 5",
      "(int) (Math.random() * 13)",
    ], mono: true,
    why: [
      "There are 8 numbers from 5 to 12. `Math.random() * 8` is at least 0 and less than 8, the cast gives 0 to 7, and adding 5 gives 5 to 12.",
      "This multiplies by 7, so the cast gives 0 to 6, and the result is 5 to 11. The 12 never appears.",
      "This uses 12, the largest number, as the count. The result is 5 to 16.",
      "This gives 0 to 12 because it has no shift. The numbers 0 to 4 are not allowed.",
    ],
    answer: 0,
    verify: { cases: [
      { run: rangeB("(int) (Math.random() * 8) + 5"), out: "5 12" },
      { run: rangeB("(int) (Math.random() * 7) + 5"), out: "5 11" },
      { run: rangeB("(int) (Math.random() * 12) + 5"), out: "5 16" },
      { run: rangeB("(int) (Math.random() * 13)"), out: "0 12" },
    ] } },

  { id: "u1r-b-32", skill: "objects", type: "mcq", topic: "1.11", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int n = (int) (Math.random() * 4) + 1;
System.out.println(Math.sqrt(Math.pow(n, 2)));`,
    question: "Which of the following describes the output of the code segment?",
    choices: [
      "One of the four values 1.0, 2.0, 3.0 or 4.0, with the decimal point",
      "Any `double` value from 1.0 up to but not including 4.0",
      "One of the four values 1, 2, 3 or 4, without a decimal point",
      "One of the three values 1.0, 2.0 or 3.0",
    ],
    why: [
      "`n` is 1, 2, 3 or 4. `pow(n, 2)` squares it as a `double`, and `sqrt` returns the exact root, which is `n` as a `double`, so the output has a decimal point.",
      "Only four values can occur, because `n` is a whole number. The cast removes everything between them.",
      "Both `Math.pow` and `Math.sqrt` return a `double`, so the output is printed as `1.0`, not `1`.",
      "The cast gives 0 to 3 and the `+ 1` makes it 1 to 4, so the value 4 does occur. Only a multiplier of 3 would leave it out.",
    ],
    answer: 0,
    verify: { cases: [{ out: "[1.0, 2.0, 3.0, 4.0]", run: `TreeSet<String> seen = new TreeSet<String>();
for (int t = 0; t < 100000; t++)
{
    int n = (int) (Math.random() * 4) + 1;
    seen.add("" + Math.sqrt(Math.pow(n, 2)));
}
System.out.println(seen);` }] } },

  { id: "u1r-b-33", skill: "objects", type: "output", topic: "1.11", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `double a = Math.pow(16, 1 / 2);
double b = Math.pow(16, 1.0 / 2);
int c = (int) Math.sqrt(40);
int d = (int) Math.pow(2, 3) / 3;
System.out.println(a + " " + b + " " + c + " " + d);`,
    question: "What is printed? Type it exactly.",
    answer: "1.0 4.0 6 2",
    why: "In the first line `1 / 2` is integer division, which is 0, so `pow(16, 0)` is 1.0. In the second line `1.0 / 2` is 0.5, and 16 to the power 0.5 is 4.0. `Math.sqrt(40)` is about 6.32, and the cast truncates it to 6. The cast on the last line applies to `Math.pow(2, 3)`, giving 8, and `8 / 3` is 2 in integer division.",
    verify: { out: "1.0 4.0 6 2" } },

  { id: "u1r-b-34", skill: "objects", type: "mcq", topic: "1.11", difficulty: "easy",
    stem: "Consider the following statement, where `v` is an `int` variable.",
    code: `int v = /* expression */;`,
    question: "Which of the following expressions can replace `/* expression */` so that the statement compiles?",
    choices: ["Math.abs(-3)", "Math.sqrt(9)", "Math.pow(3, 1)", "Math.abs(-3.0)"], mono: true,
    why: [
      "`Math.abs` returns an `int` when it is given an `int`, so the value 3 can be stored in an `int` variable.",
      "`Math.sqrt` always returns a `double`, and a `double` cannot be stored in an `int` without a cast.",
      "`Math.pow` always returns a `double`, even when the result is a whole number.",
      "`Math.abs` returns a `double` when it is given a `double`, so the result is 3.0.",
    ],
    answer: 0,
    verify: { cases: [
      { run: `int v = Math.abs(-3);\nSystem.out.println(v);`, out: "3" },
      { run: `int v = Math.sqrt(9);`, error: "incompatible types" },
      { run: `int v = Math.pow(3, 1);`, error: "incompatible types" },
      { run: `int v = Math.abs(-3.0);`, error: "incompatible types" },
    ] } },

  { id: "u1r-b-35", skill: "objects", type: "output", topic: "1.11", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int a = -17 % 5;
int b = Math.abs(a) * 3;
double c = Math.abs(-7 / 2);
double d = Math.abs(-7 / 2.0);
System.out.println(a + " " + b + " " + c + " " + d);`,
    question: "What is printed? Type it exactly.",
    answer: "-2 6 3.0 3.5",
    why: "In Java the sign of `%` follows the left operand, so `-17 % 5` is -2. `Math.abs(-2) * 3` is 6. In `-7 / 2` both operands are `int`, so the division is -3 before `abs` runs, and `abs` gives 3, which is stored in a `double` as 3.0. With `-7 / 2.0` the division is -3.5, and `abs` gives 3.5.",
    verify: { out: "-2 6 3.0 3.5" } },

  // ---------- 1.12 objects and classes ----------
  { id: "u1r-b-36", skill: "objects", type: "mcq", topic: "1.12", difficulty: "easy",
    stem: "Consider the following class and code segment.",
    code: `class Cupcake
{
    private String flavor;

    public Cupcake(String f)
    {
        flavor = f;
    }

    public String getFlavor()
    {
        return flavor;
    }
}

Cupcake a = new Cupcake("lemon");
Cupcake b = new Cupcake("mocha");`,
    question: "Which of the following statements describes the code?",
    choices: [
      "`Cupcake` is a class, and `a` and `b` refer to two different objects of that class.",
      "`Cupcake` is an object, and `a` and `b` are two classes that it creates.",
      "`Cupcake` is a class, and `a` and `b` are two names for one object.",
      "`flavor` is a behavior of `Cupcake`, and `getFlavor` is an attribute.",
    ],
    why: [
      "A class is the blueprint, and each `new` builds a separate object from it. Here there are two objects, and each holds its own flavor.",
      "It is the other way around. The class is the template, and `a` and `b` are variables that refer to objects.",
      "Each `new Cupcake(...)` makes a new object, so there are two objects, not one.",
      "`flavor` is stored data, so it is an attribute. `getFlavor` is code that can be called, so it is a behavior.",
    ],
    answer: 0,
    verify: { cases: [{ out: "lemon mocha", run: `Cupcake a = new Cupcake("lemon");\nCupcake b = new Cupcake("mocha");\nSystem.out.println(a.getFlavor() + " " + b.getFlavor());`,
      classes: `class Cupcake\n{\n    private String flavor;\n\n    public Cupcake(String f)\n    {\n        flavor = f;\n    }\n\n    public String getFlavor()\n    {\n        return flavor;\n    }\n}` }] } },

  { id: "u1r-b-37", skill: "objects", type: "mcq", topic: "1.12", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `Beehive hive = new Beehive();
String name = "Clover";
int boxes = 4;`,
    question: "Which of the variables hold a reference to an object?",
    choices: [
      "`hive` and `name`",
      "`hive` only",
      "`name` and `boxes`",
      "`hive`, `name` and `boxes`",
    ], mono: false,
    why: [
      "`hive` refers to a `Beehive` object, and `name` refers to a `String` object. A `String` is an object even though its literal is written without `new`.",
      "A `String` is also an object, so `name` holds a reference too.",
      "`boxes` is a primitive `int`. It holds the value 4 itself, not a reference.",
      "A primitive variable such as an `int` stores its value directly. Only the variables of class types hold references.",
    ],
    classes: HIVE,
    answer: 0,
    verify: { cases: [{ run: `Beehive hive = new Beehive();\nString name = "Clover";\nint boxes = 4;\nSystem.out.println(name.length() + " " + boxes);`, out: "6 4" }] } },

  { id: "u1r-b-38", skill: "objects", type: "output", topic: "1.12", difficulty: "easy",
    stem: "Consider the following class and code segment. The code segment appears in a class other than `Beehive`.",
    classes: HIVE,
    code: `Beehive north = new Beehive();
Beehive south = new Beehive();
north.addHoney(5);
south.addHoney(3);
north.addHoney(2);
System.out.println(north.getHoney() + " " + south.getHoney());`,
    question: "What is printed? Type it exactly.",
    answer: "7 3",
    why: "Each `new Beehive()` creates a separate object with its own `honey`, which starts at 0. `north` receives 5 and then 2, and `south` receives only 3.",
    verify: { out: "7 3" } },

  { id: "u1r-b-39", skill: "objects", type: "mcq", topic: "1.12", difficulty: "difficult",
    stem: "Consider the following class and code segment. The code segment appears in a class other than `Beehive`.",
    classes: HIVE,
    code: `Beehive a = new Beehive();
Beehive b = a;
b.addHoney(4);
Beehive c = new Beehive();
c.addHoney(9);
b = c;
a.addHoney(1);
System.out.println(a.getHoney() + " " + b.getHoney() + " " + c.getHoney());`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["5 9 9", "1 9 9", "5 5 9", "5 5 5"], mono: true,
    why: [
      "`b = a` makes both variables refer to the first hive, so `b.addHoney(4)` gives it 4. `b = c` then points `b` at the second hive, which holds 9. `a` still refers to the first hive, which now gets 1 more and holds 5.",
      "This treats `b = a` as a copy of the hive. The two variables share one object, so the 4 is already in `a`'s hive.",
      "After `b = c`, `b` refers to the second hive, which has 9. `b` does not keep its link to `a`'s hive.",
      "An assignment changes only the variable on its left. It does not join `a` and `c`, and they never refer to the same hive.",
    ],
    answer: 0,
    verify: { out: "5 9 9" } },

  { id: "u1r-b-40", skill: "objects", type: "output", topic: "1.12", difficulty: "difficult",
    stem: "Consider the following class, method and code segment. The method and the code segment are in a class other than `Beehive`.",
    classes: HIVE,
    methods: `public static void restock(Beehive h)
{
    h.addHoney(10);
    h = new Beehive();
    h.addHoney(100);
}`,
    code: `Beehive hive = new Beehive();
hive.addHoney(1);
restock(hive);
System.out.println(hive.getHoney());`,
    question: "What is printed? Type it exactly.",
    answer: "11",
    why: "The parameter `h` starts as a copy of the reference in `hive`, so `h.addHoney(10)` changes the hive that the caller also sees, and it holds 11. The statement `h = new Beehive()` points only the local `h` at a new hive. The 100 goes into that new hive, and `hive` is not changed.",
    verify: { out: "11" } },

  { id: "u1r-b-41", skill: "objects", type: "mcq", topic: "1.12", difficulty: "moderate",
    stem: "Consider the following code segment. The class `Beehive` has a method `getHoney` that returns an `int`.",
    code: `Beehive hive = null;
System.out.println(hive.getHoney());`,
    question: "What is the result of executing the code segment?",
    choices: [
      "A `NullPointerException` is thrown because `hive` does not refer to an object.",
      "0 is printed, because a new hive has no honey.",
      "The code does not compile, because `null` is not a valid value for `Beehive`.",
      "`null` is printed.",
    ],
    why: [
      "`null` means that the variable refers to no object. Calling a method on it gives a `NullPointerException` while the program runs.",
      "No hive was created. `null` is not a hive that holds 0.",
      "`null` is a valid value for any variable that holds an object reference, so the code compiles.",
      "`getHoney` is never run, so nothing is returned or printed.",
    ],
    classes: HIVE,
    answer: 0,
    verify: { throws: "NullPointerException" } },

  // ---------- 1.13 creating objects ----------
  { id: "u1r-b-42", skill: "objects", type: "mcq", topic: "1.13", difficulty: "easy",
    stem: "The `Pizza` class has three constructors: `Pizza()`, `Pizza(String c)` and `Pizza(String c, int s)`, where `c` is the crust and `s` is the number of slices.",
    question: "Which of the following statements correctly creates a pizza with a thin crust and 12 slices?",
    choices: [
      "Pizza p = new Pizza(\"thin\", 12);",
      "Pizza p = new Pizza(12, \"thin\");",
      "Pizza p = Pizza(\"thin\", 12);",
      "Pizza p = new Pizza(\"thin 12\");",
    ], mono: true,
    why: [
      "The arguments are a `String` and then an `int`, which matches `Pizza(String c, int s)`, and the call uses `new`.",
      "The arguments are in the wrong order. No constructor takes an `int` first and a `String` second.",
      "A constructor is called with `new`. Without it, the compiler looks for a method named `Pizza`.",
      "This matches `Pizza(String c)`, so the crust is \"thin 12\" and the slices are 8.",
    ],
    classes: PIZZA,
    answer: 0,
    verify: { cases: [
      { run: `Pizza p = new Pizza("thin", 12);\nSystem.out.println(p);`, out: "thin/12" },
      { run: `Pizza p = new Pizza(12, "thin");`, error: "no suitable constructor" },
      { run: `Pizza p = Pizza("thin", 12);`, error: "cannot find symbol" },
      { run: `Pizza p = new Pizza("thin 12");\nSystem.out.println(p);`, out: "thin 12/8" },
    ] } },

  { id: "u1r-b-43", skill: "objects", type: "mcq", topic: "1.13", difficulty: "moderate",
    stem: "The `Satchel` class has three constructors: `Satchel()`, `Satchel(int l)` and `Satchel(String c, int l)`, where `l` is the capacity in liters and `c` is the color. The following statements appear in a class other than `Satchel`.",
    question: "Which of the following statements causes a compile-time error?",
    choices: [
      "Satchel s = new Satchel(\"red\");",
      "Satchel s = new Satchel();",
      "Satchel s = new Satchel(30);",
      "Satchel s = new Satchel(\"red\", 30);",
    ], mono: true,
    why: [
      "No constructor takes a single `String`. The compiler reports `no suitable constructor found`.",
      "This calls the constructor with no parameters, which exists.",
      "This matches `Satchel(int l)`, which exists.",
      "This matches `Satchel(String c, int l)`, which exists.",
    ],
    classes: SATCHEL,
    answer: 0,
    verify: { cases: [
      { run: `Satchel s = new Satchel("red");`, error: "no suitable constructor" },
      { run: `Satchel s = new Satchel();\nSystem.out.println(s);`, out: "gray 10" },
      { run: `Satchel s = new Satchel(30);\nSystem.out.println(s);`, out: "gray 30" },
      { run: `Satchel s = new Satchel("red", 30);\nSystem.out.println(s);`, out: "red 30" },
    ] } },

  { id: "u1r-b-44", skill: "objects", type: "output", topic: "1.13", difficulty: "easy",
    stem: "Consider the following class and code segment. The code segment appears in a class other than `Trophy`.",
    classes: TROPHY,
    code: `Trophy a = new Trophy();
Trophy b = new Trophy("relay");
Trophy c = new Trophy("relay", 2019);
System.out.println(a.getLabel());
System.out.println(b.getLabel());
System.out.println(c.getLabel());`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "none 0\nrelay 2000\nrelay 2019",
    why: "Each call uses the constructor whose parameter list matches the arguments. The call with no arguments sets \"none\" and 0. The call with one `String` sets the event and the year 2000. The call with a `String` and an `int` sets both from the arguments.",
    verify: { out: "none 0\nrelay 2000\nrelay 2019" } },

  { id: "u1r-b-45", skill: "objects", type: "mcq", topic: "1.13", difficulty: "moderate",
    stem: "A `Recital` object is created from a `Choir` object and a number of seats. The constructors are `Choir(String n)` and `Recital(Choir g, int s)`.",
    question: "Which of the following statements correctly creates a recital for a choir named \"Echo\" with 500 seats?",
    choices: [
      "Recital r = new Recital(new Choir(\"Echo\"), 500);",
      "Recital r = new Recital(\"Echo\", 500);",
      "Recital r = new Recital(Choir(\"Echo\"), 500);",
      "Recital r = new Recital(new Choir(\"Echo\", 500));",
    ], mono: true,
    why: [
      "The first argument has to be a `Choir` object, so one is created with `new Choir(\"Echo\")` and passed in, followed by the `int`.",
      "The first parameter is a `Choir`, and a `String` cannot be passed where a `Choir` is needed.",
      "The `Choir` is built without `new`, so the compiler looks for a method named `Choir`.",
      "`Choir` has no constructor that takes a `String` and an `int`, and `Recital` needs two arguments.",
    ],
    classes: RECITAL,
    answer: 0,
    verify: { cases: [
      { run: `Recital r = new Recital(new Choir("Echo"), 500);\nSystem.out.println(r.describe());`, out: "Echo x 500" },
      { run: `Recital r = new Recital("Echo", 500);`, error: "cannot be applied" },
      { run: `Recital r = new Recital(Choir("Echo"), 500);`, error: "cannot find symbol" },
      { run: `Recital r = new Recital(new Choir("Echo", 500));`, error: "cannot be applied" },
    ] } },

  { id: "u1r-b-46", skill: "objects", type: "output", topic: "1.13", difficulty: "difficult",
    stem: "Consider the following classes and code segment. The code segment appears in a class other than `Choir` and `Recital`.",
    classes: RECITAL,
    code: `Choir act = new Choir("Echo");
Recital first = new Recital(act, 100);
Recital second = new Recital(act, 250);
act.rename("Pulse");
System.out.println(first.describe());
System.out.println(second.describe());`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "Pulse x 100\nPulse x 250",
    why: "Each `Recital` stores the reference to the `Choir` object that was passed in, not a copy of it. Both recitals refer to the one choir that `act` refers to. Renaming it changes what both recitals see, so both lines show `Pulse`.",
    verify: { out: "Pulse x 100\nPulse x 250" } },

  { id: "u1r-b-47", skill: "objects", type: "output", topic: "1.13", difficulty: "difficult",
    stem: "Consider the following class and code segment. The code segment appears in a class other than `Dial`.",
    classes: DIAL,
    code: `Dial a = new Dial(5);
Dial b = new Dial(5.5);
Dial c = new Dial(2, 8);
Dial d = new Dial();`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "start 5.0\nstart 5.5\nrange 2 to 8\nzero",
    why: "The class has no constructor with one `int` parameter. The `int` 5 can be widened to a `double`, so `Dial(double start)` runs and prints `start 5.0`. The 5.5 matches the same constructor. Two arguments match `Dial(int low, int high)`, and no arguments match the constructor with no parameters.",
    verify: { out: "start 5.0\nstart 5.5\nrange 2 to 8\nzero" } },

  { id: "u1r-b-48", skill: "objects", type: "mcq", topic: "1.13", difficulty: "easy",
    stem: "A class named `Medal` has two instance variables, `owner` and `rank`.",
    question: "Which of the following is a correct header for a constructor of the `Medal` class that takes the owner and the rank?",
    choices: [
      "public Medal(String owner, int rank)",
      "public void Medal(String owner, int rank)",
      "public medal(String owner, int rank)",
      "public Medal(owner, rank)",
    ], mono: true,
    why: [
      "A constructor has the same name as the class, has no return type, and lists the type of each parameter.",
      "A constructor has no return type. With `void` it becomes an ordinary method that happens to be named `Medal`, so `new Medal(\"Ana\", 1)` finds no constructor.",
      "The name must match the class exactly, including the capital `M`. Without a return type, `medal` is not a valid method header either.",
      "Every parameter needs a type before its name.",
    ],
    answer: 0,
    verify: { cases: [
      { classes: MEDAL("public Medal(String owner, int rank)"), run: `Medal m = new Medal("Ana", 1);\nSystem.out.println("ok");`, out: "ok" },
      { classes: MEDAL("public void Medal(String owner, int rank)"), run: `Medal m = new Medal("Ana", 1);`, error: "cannot be applied" },
      { classes: MEDAL("public medal(String owner, int rank)"), run: `Medal m = new Medal("Ana", 1);`, error: "invalid method declaration" },
      { classes: MEDAL("public Medal(owner, rank)"), run: `Medal m = new Medal("Ana", 1);`, error: "error" },
    ] } },
];
