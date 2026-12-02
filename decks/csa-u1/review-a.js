// AP CSA review bank, Unit 1, part A: 1.1 to 1.6 (compilers and errors, types, expressions and output, assignment, casting, compound assignment).
// In every mcq the key is written first and answer is 0 (the site shuffles).

// Backslash helper: "@" in these strings stands for one backslash in the Java the students read.
const j = (s) => s.replace(/@/g, "\\");

// Runs one declaration line by itself, so a case can check that it compiles or fails.
const decl = (line) => line;

const escLines = {
  a: j(`System.out.println("He said @"go@" to C:@@mods");`),
  b: j(`System.out.println("He said @"go@" to C:@mods");`),
  c: j(`System.out.println("He said "go" to C:@@mods");`),
  d: j(`System.out.println("He said @"go@" to C:@@@@mods");`),
};

const avgOf = (expr) => `int s1 = 90;
int s2 = 84;
int s3 = 85;
double avg = ${expr};
System.out.println(avg);`;

const roundOf = (expr) => `double avg = 83.4;
int rounded = ${expr};
System.out.println(rounded);`;

export default [
  // ---------- types: 1.1 to 1.4 ----------
  { id: "u1r-a-01", skill: "types", type: "mcq", topic: "1.1", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `int laps = 12
System.out.println(laps);`,
    question: "Which of the following best describes the problem with the code segment?",
    choices: [
      "A syntax error, which the compiler reports before the program runs",
      "A logic error, because the program prints the wrong number",
      "A run-time error, because the program stops while it is running",
      "There is no error, because Java adds the missing semicolon",
    ],
    why: [
      "Every statement ends with a semicolon. A missing one breaks the rules of the language, so the compiler reports it and no program is produced.",
      "A logic error is a program that compiles and runs but gives a wrong result. This code never gets that far.",
      "A run-time error happens after a successful compile. This code does not compile, so it never runs.",
      "Java does not add semicolons for the programmer. The compiler reports an error instead.",
    ],
    answer: 0,
    verify: { error: "';' expected" } },

  { id: "u1r-a-02", skill: "types", type: "mcq", topic: "1.1", difficulty: "moderate",
    stem: "A teacher wants a program that prints the average of two quiz scores. A student writes the following code segment.",
    code: `int q1 = 80;
int q2 = 90;
System.out.println("Average: " + (q1 + q2 / 2));`,
    question: "Which of the following best describes the code segment?",
    choices: [
      "It compiles and runs, but it contains a logic error because it prints 125.",
      "It contains a syntax error because the average needs a method call.",
      "It contains a run-time error because `q2 / 2` cannot be divided.",
      "It has no error, because it prints an average of the two scores.",
    ],
    why: [
      "The division happens before the addition, so the code computes `80 + 45`, which is 125. The code is legal and runs, but the result is not the average of 80 and 90, which is 85. That is a logic error. Parentheses around `q1 + q2` would fix it.",
      "The code follows the rules of Java. No method call is needed to compute an average.",
      "Dividing an `int` by 2 is always allowed. A run-time error needs something like dividing by 0.",
      "The correct average is 85, and the code prints 125. A program that runs and prints is not automatically correct.",
    ],
    answer: 0,
    verify: { out: "Average: 125" } },

  { id: "u1r-a-03", skill: "types", type: "mcq", topic: "1.1", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int riders = 48;
int buses = 0;
int perBus = riders / buses;
System.out.println("Riders per bus: " + perBus);`,
    question: "What happens when the code segment is compiled and run?",
    choices: [
      "It compiles, but an ArithmeticException is thrown when it runs, and nothing is printed.",
      "It does not compile, because the compiler sees that `buses` is 0.",
      "It compiles and prints `Riders per bus: 0`.",
      "It compiles and prints `Riders per bus: Infinity`.",
    ],
    why: [
      "The compiler checks the rules of the language, not the values in variables. The divide by 0 is only found while the program runs, and it stops the program before the `println`.",
      "The compiler does not track what values variables hold. Dividing by a variable is legal code.",
      "Java does not turn a division by 0 into 0. Integer division by 0 throws an exception.",
      "`Infinity` appears only for `double` division. Integer division by 0 throws an exception instead.",
    ],
    answer: 0,
    verify: { throws: "ArithmeticException" } },

  { id: "u1r-a-04", skill: "types", type: "mcq", topic: "1.1", difficulty: "moderate",
    stem: "A library does not charge a fee for books returned up to 3 days late. A book returned more than 3 days late is charged $0.25 for each day it is late. A programmer writes these steps.\n\nStep 1: Read `daysLate`.\nStep 2: If `daysLate` is 3 or more, set `fee` to 0.25 times `daysLate`.\nStep 3: Otherwise, set `fee` to 0.",
    question: "Which value of `daysLate` is the best test to show that the steps are wrong?",
    choices: ["3", "10", "1", "4"],
    mono: true,
    why: [
      "A book returned exactly 3 days late should be free, but Step 2 charges 0.75. A value exactly on the boundary shows that the comparison should be \"more than 3\".",
      "The steps charge 2.50 for 10 days, which is correct, so this test passes and hides the flaw.",
      "The steps charge nothing for 1 day, which is correct, so this test passes and hides the flaw.",
      "The steps charge 1.00 for 4 days, which is correct, so this test passes and hides the flaw.",
    ],
    answer: 0 },

  { id: "u1r-a-05", skill: "types", type: "mcq", topic: "1.1", difficulty: "difficult",
    stem: "The following code segment is intended to swap the values of `left` and `right`.",
    code: `int left = 6;
int right = 15;
int spare;
left = right;
spare = left;
right = spare;
System.out.println(left + " " + right);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["15 15", "15 6", "6 15", "6 6"], mono: true,
    why: [
      "`left = right` overwrites 6 with 15 before the 6 is saved. Then `spare` receives the new value 15, and `right` receives 15 again. The old 6 is lost.",
      "This is the result of a correct swap. The 6 would have to be saved in `spare` before `left` is changed.",
      "This is the original order of the values. Nothing in the code leaves both variables unchanged.",
      "Nothing in the code assigns 6 to `right`. Both assignments copy the value 15.",
    ],
    answer: 0,
    verify: { out: "15 15" } },

  { id: "u1r-a-06", skill: "types", type: "mcq", topic: "1.1", difficulty: "difficult",
    stem: "A student writes a program that computes a shipping cost. The program compiles with no errors, and it printed the correct cost for every test the student tried.",
    question: "Which conclusion is justified?",
    choices: [
      "The program may still contain a logic error that none of the tests exposed.",
      "The program cannot contain a logic error, because the compiler found no errors.",
      "The program is correct for every possible input, because it passed every test tried.",
      "The program cannot throw an exception, because it compiled.",
    ],
    why: [
      "Tests can show that a program is wrong, but a few passing tests do not prove it is right. An input that was never tried, such as a value exactly at a cutoff, could still give a wrong cost.",
      "The compiler finds syntax errors only. It cannot tell whether the program computes what was intended.",
      "Passing the tests tried says nothing about the inputs that were not tried.",
      "A program that compiles can still throw an exception while it runs, for example when it divides an `int` by 0.",
    ],
    answer: 0 },

  { id: "u1r-a-07", skill: "types", type: "mcq", topic: "1.2", difficulty: "easy",
    stem: "A weather program stores the high temperature for the day, measured to the nearest tenth of a degree, such as 71.4.",
    question: "Which of the following declarations is the best choice for the value?",
    choices: ["double high = 71.4;", "int high = 71.4;", "String high = 71.4;", "boolean high = 71.4;"], mono: true,
    why: [
      "A `double` stores numbers with a decimal part.",
      "An `int` stores whole numbers only. The code does not compile, because 71.4 would lose its decimal part.",
      "A `String` holds text in quotation marks. A number is not a `String`, so the code does not compile.",
      "A `boolean` holds only `true` or `false`. A number does not fit, so the code does not compile.",
    ],
    answer: 0,
    verify: { cases: [
      { run: `double high = 71.4;`, out: "" },
      { run: `int high = 71.4;`, error: "incompatible types" },
      { run: `String high = 71.4;`, error: "incompatible types" },
      { run: `boolean high = 71.4;`, error: "incompatible types" },
    ] } },

  { id: "u1r-a-08", skill: "types", type: "mcq", topic: "1.2", difficulty: "easy",
    stem: "Each of the following lines is a separate declaration.",
    question: "Which of the following declarations does NOT compile?",
    choices: ["int fish = 3.0;", "double depth = 12;", "String tank = \"A4\";", "boolean heated = true;"], mono: true,
    why: [
      "3.0 is a `double` value, and an `int` variable cannot hold it without a cast. The compiler reports an error.",
      "An `int` value can be stored in a `double` variable, so 12 becomes 12.0. This compiles.",
      "A text literal in quotation marks can be stored in a `String`. This compiles.",
      "`true` is a `boolean` literal. This compiles.",
    ],
    answer: 0,
    verify: { cases: [
      { run: `int fish = 3.0;`, error: "incompatible types" },
      { run: `double depth = 12;`, out: "" },
      { run: `String tank = "A4";`, out: "" },
      { run: `boolean heated = true;`, out: "" },
    ] } },

  { id: "u1r-a-09", skill: "types", type: "mcq", topic: "1.2", difficulty: "moderate",
    stem: "Each of the following lines is a separate declaration of an `int` variable.",
    question: "Which of the following declarations does NOT compile?",
    choices: ["int max-speed = 5;", "int maxSpeed = 5;", "int max_speed = 5;", "int MaxSpeed = 5;"], mono: true,
    why: [
      "A variable name cannot contain a hyphen. Java reads `max-speed` as `max` minus `speed`, which is not a name, so the line does not compile.",
      "Letters and digits are legal in a name, and starting with a lowercase letter and capitalizing the next word is the usual style.",
      "An underscore is a legal character in a name.",
      "A name may start with an uppercase letter. It is not the usual style for a variable, but it compiles.",
    ],
    answer: 0,
    verify: { cases: [
      { run: `int max-speed = 5;`, error: "error:" },
      { run: `int maxSpeed = 5;`, out: "" },
      { run: `int max_speed = 5;`, out: "" },
      { run: `int MaxSpeed = 5;`, out: "" },
    ] } },

  { id: "u1r-a-10", skill: "types", type: "mcq", topic: "1.2", difficulty: "moderate",
    stem: "A bike shop program stores a record for each rental: the name of the renter, the number of whole hours rented, the price per hour in dollars and cents, and whether the renter bought insurance. For example, Ana rents for 3 hours at $7.50 per hour with insurance.",
    question: "Which of the following lists the types for the four values in the order given?",
    choices: [
      "String, int, double, boolean",
      "String, int, int, boolean",
      "String, int, double, String",
      "int, int, double, boolean",
    ],
    mono: true,
    why: [
      "The name is text, the hours are a whole number, the price has cents, and insurance is a yes or no value.",
      "A price such as 7.50 needs a decimal part. An `int` price cannot store the cents.",
      "Insurance has two possible answers, which is what a `boolean` is for. Storing it as a `String` allows any text, such as \"maybe\".",
      "The name is text, so it needs a `String`. An `int` cannot hold \"Ana\".",
    ],
    answer: 0,
    verify: { cases: [
      { run: `String renterName = "Ana"; int hoursRented = 3; double hourlyRate = 7.5; boolean insured = true;
System.out.println(renterName + " " + hoursRented + " " + hourlyRate + " " + insured);`, out: "Ana 3 7.5 true" },
      { run: `String renterName = "Ana"; int hoursRented = 3; int hourlyRate = 7.5; boolean insured = true;`, error: "incompatible types" },
      { run: `String renterName = "Ana"; int hoursRented = 3; double hourlyRate = 7.5; String insured = true;`, error: "incompatible types" },
      { run: `int renterName = "Ana"; int hoursRented = 3; double hourlyRate = 7.5; boolean insured = true;`, error: "incompatible types" },
    ] } },

  { id: "u1r-a-11", skill: "types", type: "mcq", topic: "1.2", difficulty: "difficult",
    stem: "Each of the following answer choices is a code segment.",
    question: "Which of the following code segments compiles and runs without error?",
    choices: [
      "int seats = 40;\ndouble share = seats;\nSystem.out.println(share);",
      "double price = 3.5;\nint whole = price;\nSystem.out.println(whole);",
      "String label = 12;\nSystem.out.println(label);",
      "boolean full = 1;\nSystem.out.println(full);",
    ],
    mono: true,
    why: [
      "An `int` value can be stored in a `double` variable, so `share` holds 40.0. The code prints 40.0.",
      "A `double` value cannot be stored in an `int` variable without a cast. The compiler reports possible lossy conversion.",
      "The literal 12 is a number, not text. A `String` variable cannot be assigned a number.",
      "Java does not treat 1 as `true`. A `boolean` variable holds only `true` or `false`.",
    ],
    answer: 0,
    verify: { cases: [
      { run: `int seats = 40;
double share = seats;
System.out.println(share);`, out: "40.0" },
      { run: `double price = 3.5;
int whole = price;
System.out.println(whole);`, error: "incompatible types" },
      { run: `String label = 12;
System.out.println(label);`, error: "incompatible types" },
      { run: `boolean full = 1;
System.out.println(full);`, error: "incompatible types" },
    ] } },

  { id: "u1r-a-12", skill: "types", type: "output", topic: "1.2", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `int cars = 14;
double toll = 2.5;
String lane = "B";
boolean open = true;
System.out.println(lane + cars);
System.out.println(toll);
System.out.println(open);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "B14\n2.5\ntrue",
    why: "The first line joins the `String` \"B\" and the `int` 14 into `B14`. The `double` 2.5 prints as `2.5`, and the `boolean` prints as the word `true`.",
    verify: { out: "B14\n2.5\ntrue" } },

  // ---------- 1.3: expressions and output ----------
  { id: "u1r-a-13", skill: "types", type: "mcq", topic: "1.3", difficulty: "easy",
    stem: "Consider the following code segment, which does not compile.",
    code: `int minutes = 20;
System.out.println("Kickoff in " + minutes + " minutes";`,
    question: "Which of the following changes fixes the error without changing what the code is meant to print?",
    choices: [
      "Add a closing parenthesis before the semicolon.",
      "Change `println` to `print`.",
      "Put quotation marks around `minutes`.",
      "Remove the semicolon.",
    ],
    why: [
      "The parenthesis that opens after `println` is never closed. Adding `)` before the semicolon completes the call.",
      "`print` and `println` both need the closing parenthesis. The error would remain.",
      "That would print the word `minutes` instead of the number 20, and the missing parenthesis would still be an error.",
      "Every statement ends with a semicolon. Removing it adds a second error.",
    ],
    answer: 0,
    verify: { error: "')' or ',' expected" } },

  { id: "u1r-a-14", skill: "types", type: "mcq", topic: "1.3", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int total = 4 + 6 * 3 - 8 / 2;
System.out.println(total);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["18", "11", "26", "22"], mono: true,
    why: [
      "Multiplication and division come before addition and subtraction: `6 * 3` is 18 and `8 / 2` is 4. Then `4 + 18 - 4` is 18.",
      "This works strictly left to right: `((4 + 6) * 3 - 8) / 2`. Java does multiplication and division first.",
      "This adds `4 + 6` first, as if there were parentheses, and then subtracts 4. There are no parentheses in the code.",
      "This is `4 + 6 * 3`. It forgets to subtract `8 / 2`.",
    ],
    answer: 0,
    verify: { out: "18" } },

  { id: "u1r-a-15", skill: "types", type: "mcq", topic: "1.3", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int ounces = 70;
int pounds = ounces / 16;
int left = ounces % 16;
System.out.println(pounds + " lb " + left + " oz");`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["4 lb 6 oz", "4 lb 70 oz", "6 lb 4 oz", "5 lb 6 oz"], mono: true,
    why: [
      "`70 / 16` is 4 with the decimal part dropped, and `70 % 16` is the remainder, 6.",
      "This takes the quotient correctly but forgets that the remainder is what is left after the whole pounds are taken out.",
      "This swaps the quotient and the remainder.",
      "Integer division drops the decimal part. It does not round 4.375 up to 5.",
    ],
    answer: 0,
    verify: { out: "4 lb 6 oz" } },

  { id: "u1r-a-16", skill: "types", type: "mcq", topic: "1.3", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int a = 3;
int b = 4;
System.out.println(1 + 2 + "ab" + a + b + (a + b));`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3ab347", "12ab347", "3ab77", "3ab7"], mono: true,
    why: [
      "`1 + 2` is added first because both are `int`, giving 3. After that, each `+` has a `String` on its left, so each value is joined as text: `3ab`, then `3`, then `4`, then the parenthesized sum 7.",
      "This joins 1 and 2 as text. The first `+` has an `int` on each side, so it adds.",
      "This adds `a` and `b` before joining. Only the part inside the parentheses is added.",
      "This drops the separate `a` and `b`. Each is joined on its own before the parenthesized sum.",
    ],
    answer: 0,
    verify: { out: "3ab347" } },

  { id: "u1r-a-17", skill: "types", type: "mcq", topic: "1.3", difficulty: "moderate",
    stem: "A program must print this line exactly.",
    code: `He said "go" to C:\\mods`,
    question: "Which of the following statements prints the line?",
    choices: [escLines.a, escLines.b, escLines.c, escLines.d], mono: true,
    why: [
      "`\\\"` prints a quotation mark inside the text, and `\\\\` prints one backslash.",
      "A single backslash before `m` is not a legal escape sequence, so the code does not compile.",
      "The quotation marks around `go` end the text early, so the code does not compile. They need a backslash in front.",
      "Each `\\\\` prints one backslash, so this prints two backslashes before `mods`.",
    ].map(j),
    answer: 0,
    verify: { cases: [
      { run: escLines.a, out: j(`He said "go" to C:@mods`) },
      { run: escLines.b, error: "illegal escape" },
      { run: escLines.c, error: "error:" },
      { run: escLines.d, out: j(`He said "go" to C:@@mods`) },
    ] } },

  { id: "u1r-a-18", skill: "types", type: "mcq", topic: "1.3", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `System.out.println(5 / 2.0 + 9 / 4 * 2 - 7 % 3);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["5.5", "6.0", "5", "4.5"], mono: true,
    why: [
      "`5 / 2.0` is 2.5. `9 / 4` is integer division, 2, and `2 * 2` is 4. `7 % 3` is 1. Then `2.5 + 4 - 1` is 5.5.",
      "This treats `9 / 4` as 2.25. Both numbers are `int`, so the division drops the decimal part.",
      "This treats `5 / 2.0` as 2. One operand is a `double`, so the division keeps the decimal part, and the result is a `double`.",
      "This takes the remainder of `7 % 3` as 2. The remainder is 1.",
    ],
    answer: 0,
    verify: { out: "5.5" } },

  { id: "u1r-a-19", skill: "types", type: "output", topic: "1.3", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `System.out.print("Goal");
System.out.print("!");
System.out.println(" Goal");
System.out.print("Final");
System.out.println();
System.out.println("Score: " + 3 + "-" + 1);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "Goal! Goal\nFinal\nScore: 3-1",
    why: "`print` stays on the same line, so the first three calls make `Goal! Goal`, and the `println` ends that line. `Final` is printed, and the empty `println()` ends its line. After `\"Score: \"` the `+` joins text, so 3, `-`, and 1 are joined one at a time into `Score: 3-1`.",
    verify: { out: "Goal! Goal\nFinal\nScore: 3-1" } },

  { id: "u1r-a-20", skill: "types", type: "output", topic: "1.3", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int adults = 3;
int kids = 4;
double price = 7.5;
System.out.println("Total: " + adults + kids);
System.out.println(adults + kids + " people");
System.out.println("Cost: " + (adults + kids) * price);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "Total: 34\n7 people\nCost: 52.5",
    why: "In the first line, the `+` after the String joins 3 and then 4 as text, giving `Total: 34`. In the second line, `adults + kids` has no String yet, so it adds to 7 first. In the third line, the multiplication is done before the join: `(adults + kids) * price` is 7 * 7.5, which is 52.5.",
    verify: { out: "Total: 34\n7 people\nCost: 52.5" } },

  { id: "u1r-a-21", skill: "types", type: "output", topic: "1.3", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: j(`System.out.print("Level 1@nLevel 2@n");
System.out.println("@"Boss@" ahead");`),
    question: "What is printed? Type it exactly, one line per line.",
    answer: "Level 1\nLevel 2\n\"Boss\" ahead",
    why: j("Each `@n` ends a line, so `Level 1` and `Level 2` are on separate lines, and the second `@n` leaves the cursor at the start of a new line. The `@\"` escapes print quotation marks, so the last line is `\"Boss\" ahead`."),
    verify: { out: "Level 1\nLevel 2\n\"Boss\" ahead" } },

  { id: "u1r-a-22", skill: "types", type: "output", topic: "1.3", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int inches = 1000;
int yards = inches / 36;
int feet = inches % 36 / 12;
int rest = inches % 12;
System.out.println(yards + " yd " + feet + " ft " + rest + " in");`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "27 yd 2 ft 4 in",
    why: "`1000 / 36` is 27. In `inches % 36 / 12`, the `%` and `/` have equal priority and go left to right: `1000 % 36` is 28, and `28 / 12` is 2. Finally, `1000 % 12` is 4.",
    verify: { out: "27 yd 2 ft 4 in" } },

  // ---------- 1.4: assignment ----------
  { id: "u1r-a-23", skill: "types", type: "mcq", topic: "1.4", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `int battery = 40;
battery = battery - 15;
battery = battery * 2;
System.out.println(battery);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["50", "25", "10", "40"], mono: true,
    why: [
      "The first assignment makes `battery` 25. The second doubles the new value to 50.",
      "This stops after the first assignment. The next line changes `battery` again.",
      "This applies the subtraction after the multiplication, as in `40 - 15 * 2`. Each line is a separate statement, and the lines run in order.",
      "An assignment replaces the value in the variable. `battery` no longer holds 40 after the first assignment.",
    ],
    answer: 0,
    verify: { out: "50" } },

  { id: "u1r-a-24", skill: "types", type: "mcq", topic: "1.4", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `int a = 5;
int b;
int c = a + b;
System.out.println(c);`,
    question: "What is the result of compiling and running the code segment?",
    choices: [
      "The code does not compile, because `b` is used before it is given a value.",
      "The code prints 5, because `b` starts at 0.",
      "The code prints 0, because `b` has no value.",
      "The code compiles, and a run-time exception is thrown.",
    ],
    why: [
      "A local variable is not given a default value. The compiler reports that `b` might not have been initialized.",
      "Only fields of a class get a default of 0. A local variable gets nothing until it is assigned.",
      "The code never reaches the `println`, because it does not compile.",
      "The problem is found by the compiler before the program runs, so there is no run-time exception.",
    ],
    answer: 0,
    verify: { error: "might not have been initialized" } },

  { id: "u1r-a-25", skill: "types", type: "mcq", topic: "1.4", difficulty: "moderate",
    stem: "Three judges give a gymnast the whole-number scores 90, 84, and 85. The following code segment stores the average of the three scores, including the decimal part, in `avg`.",
    code: `int s1 = 90;
int s2 = 84;
int s3 = 85;
double avg = /* missing expression */;`,
    question: "Which of the following can replace /* missing expression */ so that the code segment works as intended?",
    choices: ["(s1 + s2 + s3) / 3.0", "(s1 + s2 + s3) / 3", "s1 + s2 + s3 / 3.0", "(s1 + s2 + s3) / 2.0"], mono: true,
    why: [
      "The sum, 259, is divided by the `double` 3.0, so the decimal part is kept and `avg` is about 86.33.",
      "Both operands are `int`, so the division drops the decimal part and gives 86. Storing it in a `double` only makes it 86.0.",
      "Division happens before addition, so only `s3` is divided by 3.0. The result is 202.3 and is not an average.",
      "This divides by 2.0, and there are three scores.",
    ],
    answer: 0,
    verify: { cases: [
      { run: avgOf("(s1 + s2 + s3) / 3.0"), out: "86.33333333333333" },
      { run: avgOf("(s1 + s2 + s3) / 3"), out: "86.0" },
      { run: avgOf("s1 + s2 + s3 / 3.0"), out: "202.33333333333334" },
      { run: avgOf("(s1 + s2 + s3) / 2.0"), out: "129.5" },
    ] } },

  { id: "u1r-a-26", skill: "types", type: "mcq", topic: "1.4", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int a = 2;
int b = 5;
int c = 9;
int t = a;
a = b;
b = c;
c = t;
System.out.println(a + " " + b + " " + c);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["5 9 2", "9 2 5", "2 5 9", "5 9 5"], mono: true,
    why: [
      "`t` saves the 2. Then `a` gets 5, `b` gets 9, and `c` gets the saved 2.",
      "The values moved the other way around. Here `a` takes the value of `b`.",
      "This is the original order. Every variable is assigned a new value.",
      "This gives `c` the new value of `a`. `c = t` uses the saved value, 2.",
    ],
    answer: 0,
    verify: { out: "5 9 2" } },

  { id: "u1r-a-27", skill: "types", type: "mcq", topic: "1.4", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int mana = 4;
int hp = 7;
mana = hp - mana;
hp = mana * hp;
mana = mana + hp;
System.out.println(mana + " " + hp);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["24 21", "31 28", "3 21", "24 7"], mono: true,
    why: [
      "`mana` becomes `7 - 4`, which is 3. Then `hp` becomes `3 * 7`, which is 21. Then `mana` becomes `3 + 21`, which is 24.",
      "This uses the original `mana`, 4, in the second line. By then `mana` has already been changed to 3.",
      "This stops before the last assignment.",
      "`hp` was changed in the second line. It no longer holds 7.",
    ],
    answer: 0,
    verify: { out: "24 21" } },

  { id: "u1r-a-28", skill: "types", type: "output", topic: "1.4", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int pages = 120;
int perDay = 25;
int days = pages / perDay;
pages = pages - days * perDay;
System.out.println(days + " days, " + pages + " pages left");`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "4 days, 20 pages left",
    why: "`120 / 25` is 4 because integer division drops the decimal part. Then `days * perDay` is 100, and the new value of `pages` is `120 - 100`, which is 20.",
    verify: { out: "4 days, 20 pages left" } },

  // ---------- arith: 1.5 casting and ranges ----------
  { id: "u1r-a-29", skill: "arith", type: "mcq", topic: "1.5", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `double speed = 62.7;
int mph = speed;
System.out.println(mph);`,
    question: "What is the result of compiling and running the code segment?",
    choices: [
      "The code does not compile, because a `double` cannot be stored in an `int` without a cast.",
      "The code prints 63, because the value is rounded.",
      "The code prints 62, because the decimal part is dropped.",
      "The code prints 62.7.",
    ],
    why: [
      "The compiler reports possible lossy conversion from `double` to `int`. A cast such as `(int) speed` is needed.",
      "Even with a cast, Java does not round. It also does not compile without a cast.",
      "This would be the result of `(int) speed`, but there is no cast in the code.",
      "An `int` variable cannot hold a decimal part, and the code does not compile.",
    ],
    answer: 0,
    verify: { error: "lossy conversion" } },

  { id: "u1r-a-30", skill: "arith", type: "mcq", topic: "1.5", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `double temp = 78.9;
int t = (int) temp;
System.out.println(t);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["78", "79", "78.0", "78.9"], mono: true,
    why: [
      "A cast to `int` drops the decimal part. It does not round.",
      "This rounds 78.9 to the nearest whole number. A cast to `int` always drops the decimal part.",
      "`t` is an `int`, so it prints without a decimal point.",
      "`t` is an `int` and cannot hold the .9.",
    ],
    answer: 0,
    verify: { out: "78" } },

  { id: "u1r-a-31", skill: "arith", type: "mcq", topic: "1.5", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int goals = 7;
int games = 2;
double r1 = (double) (goals / games);
double r2 = (double) goals / games;
System.out.println(r1 + " " + r2);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3.0 3.5", "3.5 3.5", "3.0 3.0", "3 3.5"], mono: true,
    why: [
      "In `r1`, the division of two `int` values is done first and gives 3, and then the cast makes it 3.0. In `r2`, the cast applies to `goals` alone, so the division is `7.0 / 2`, which is 3.5.",
      "This treats `r1` as a decimal division. The parentheses make the integer division happen before the cast.",
      "This treats `r2` as an integer division. The cast changes `goals` before the division is done.",
      "`r1` is a `double`, so it prints with a decimal point.",
    ],
    answer: 0,
    verify: { out: "3.0 3.5" } },

  { id: "u1r-a-32", skill: "arith", type: "mcq", topic: "1.5", difficulty: "moderate",
    stem: "A program stores a positive `double` value in `avg`. The value should be rounded to the nearest `int` and stored in `rounded`.",
    code: `double avg = 83.4;
int rounded = /* missing expression */;`,
    question: "Which of the following can replace /* missing expression */ so that `rounded` holds the `int` nearest to `avg` for every positive value?",
    choices: ["(int) (avg + 0.5)", "(int) avg + 0.5", "(int) (avg - 0.5)", "(int) avg + 1"], mono: true,
    why: [
      "Adding 0.5 pushes any value with a decimal part of .5 or more up to the next whole number, and the cast then drops the decimal part. For 83.4, it gives 83.",
      "The cast applies to `avg` only, and then 0.5 is added, which makes a `double`. The code does not compile.",
      "This rounds down for every value with a decimal part of .5 or less. For 83.4, it gives 82.",
      "This rounds every value with a decimal part up. For 83.4, it gives 84, but 83 is nearest.",
    ],
    answer: 0,
    verify: { cases: [
      { run: roundOf("(int) (avg + 0.5)"), out: "83" },
      { run: roundOf("(int) avg + 0.5"), error: "incompatible types" },
      { run: roundOf("(int) (avg - 0.5)"), out: "82" },
      { run: roundOf("(int) avg + 1"), out: "84" },
    ] } },

  { id: "u1r-a-33", skill: "arith", type: "mcq", topic: "1.5", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `double x = 3.14159;
double kept = (int) (x * 100) / 100.0;
System.out.println(kept);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3.14", "3.15", "3.0", "314.0"], mono: true,
    why: [
      "`x * 100` is 314.159, the cast drops it to 314, and `314 / 100.0` is 3.14. The code keeps two decimal places by dropping the rest.",
      "A cast drops the decimal part instead of rounding it, so 314.159 becomes 314, not 315.",
      "This puts the cast on `x` alone. Here the cast covers the whole product because of the parentheses.",
      "This skips the division by 100.0.",
    ],
    answer: 0,
    verify: { out: "3.14" } },

  { id: "u1r-a-34", skill: "arith", type: "output", topic: "1.5", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int cap = Integer.MAX_VALUE;
System.out.println(cap);
System.out.println(cap + 1);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "2147483647\n-2147483648",
    why: "`Integer.MAX_VALUE` is the largest `int`, 2147483647. Adding 1 does not fit in an `int`, so the value wraps around to the smallest `int`, -2147483648. Java does not report an error.",
    verify: { out: "2147483647\n-2147483648" } },

  { id: "u1r-a-35", skill: "arith", type: "output", topic: "1.5", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int stickers = 17;
int kids = 4;
double each = stickers / kids;
double fair = (double) stickers / kids;
System.out.println(each);
System.out.println(fair);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "4.0\n4.25",
    why: "In `each`, 17 and 4 are both `int`, so `17 / 4` is 4. Storing it in a `double` makes 4.0 and does not bring back the .25. In `fair`, the cast makes the division `17.0 / 4`, which is 4.25.",
    verify: { out: "4.0\n4.25" } },

  { id: "u1r-a-36", skill: "arith", type: "output", topic: "1.5", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `double d = 8.9;
int n = (int) d;
double back = n;
int m = (int) (-d);
int r = (int) (d + 0.5);
System.out.println(n + " " + back + " " + m + " " + r);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "8 8.0 -8 9",
    why: "`(int) d` drops the .9, so `n` is 8, and storing it in a `double` gives 8.0. A cast drops the decimal part toward 0 for a negative value too, so `(int) (-8.9)` is -8. Adding 0.5 first gives 9.4, which the cast turns into 9.",
    verify: { out: "8 8.0 -8 9" } },

  // ---------- arith: 1.6 compound assignment ----------
  { id: "u1r-a-37", skill: "arith", type: "mcq", topic: "1.6", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `int cookies = 12;
cookies += 5;
cookies -= 3;
System.out.println(cookies);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["14", "20", "17", "9"], mono: true,
    why: [
      "`cookies += 5` makes 17, and `cookies -= 3` makes 14.",
      "This adds both numbers. `-=` subtracts.",
      "This stops after the first update.",
      "This subtracts both numbers. `+=` adds.",
    ],
    answer: 0,
    verify: { out: "14" } },

  { id: "u1r-a-38", skill: "arith", type: "mcq", topic: "1.6", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `int score = 7;
score++;
score *= 3;
System.out.println(score);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["24", "22", "21", "8"], mono: true,
    why: [
      "`score++` makes 8, and `score *= 3` makes 24.",
      "This multiplies first and then adds 1. The lines run in order, and the increment comes first.",
      "This multiplies the original 7. The increment already changed `score` to 8.",
      "This stops after the increment.",
    ],
    answer: 0,
    verify: { out: "24" } },

  { id: "u1r-a-39", skill: "arith", type: "mcq", topic: "1.6", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int pts = 10;
pts *= 2 + 3;
System.out.println(pts);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["50", "23", "20", "15"], mono: true,
    why: [
      "The whole right side is computed first: `2 + 3` is 5. Then `pts *= 5` makes it 50. The statement means `pts = pts * (2 + 3)`.",
      "This computes `pts * 2` first and then adds 3. The right side of a compound assignment is one unit.",
      "This leaves out the `+ 3`.",
      "This adds the right side, `pts + 2 + 3`. The operator is `*=`, not `+=`.",
    ],
    answer: 0,
    verify: { out: "50" } },

  { id: "u1r-a-40", skill: "arith", type: "mcq", topic: "1.6", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int n = 47;
n %= 10;
n *= n;
n -= 4;
System.out.println(n);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["45", "12", "49", "2205"], mono: true,
    why: [
      "`n %= 10` leaves the remainder 7. Then `n *= n` makes 49, and `n -= 4` makes 45.",
      "This treats `%=` like `/=`. The first line leaves the remainder 7, not the quotient 4.",
      "This stops before the last line.",
      "This squares the original 47. After the first line, `n` is 7.",
    ],
    answer: 0,
    verify: { out: "45" } },

  { id: "u1r-a-41", skill: "arith", type: "mcq", topic: "1.6", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int lives = 3;
int coins = 45;
coins -= 10 * lives;
lives--;
coins /= lives;
coins %= 4;
System.out.println(lives + " " + coins);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["2 3", "2 1", "2 7", "3 1"], mono: true,
    why: [
      "`coins -= 30` makes 15, `lives--` makes 2, `coins /= 2` makes 7, and `coins %= 4` makes 3.",
      "This divides by the old value of `lives`, 3. By the time of `coins /= lives`, `lives` is 2.",
      "This stops before the last line.",
      "This ignores the decrement, so `lives` stays 3 and the division uses 3.",
    ],
    answer: 0,
    verify: { out: "2 3" } },

  { id: "u1r-a-42", skill: "arith", type: "output", topic: "1.6", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `int songs = 20;
songs += 6;
songs -= 8;
songs /= 3;
System.out.println(songs);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "6",
    why: "`songs` goes 20, 26, 18, and then `18 / 3` is 6.",
    verify: { out: "6" } },

  { id: "u1r-a-43", skill: "arith", type: "output", topic: "1.6", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int muffins = 50;
int boxes = 0;
boxes += muffins / 12;
muffins %= 12;
muffins += 2 * boxes;
System.out.println(boxes + " " + muffins);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "4 10",
    why: "`50 / 12` is 4, so `boxes` is 4. Then `muffins %= 12` leaves 2, the remainder. The last update adds `2 * boxes`, which is 8, so `muffins` is 10.",
    verify: { out: "4 10" } },

  { id: "u1r-a-44", skill: "arith", type: "output", topic: "1.6", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int x = 3;
x += x;
System.out.println(x);
x *= x + 1;
System.out.println(x);
x -= x / 5;
System.out.println(x);
x %= 10;
System.out.println(x);`,
    question: "What is printed? Type it exactly, one line per line.",
    answer: "6\n42\n34\n4",
    why: "`x += x` doubles 3 to 6. In `x *= x + 1`, the right side is computed first, 7, so `x` is 6 * 7, which is 42. Then `x / 5` is 8, and 42 - 8 is 34. Finally, 34 % 10 is 4.",
    verify: { out: "6\n42\n34\n4" } },
];
