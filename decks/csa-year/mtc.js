// AP CSA mock form: Midterm Practice C (Midterm, Mon 12/14).
// Shape of the real Midterm: 30 multiple choice in MT.md's topic order (Units 1 and 2), each on the same pattern as
// the same number in Midterm Practice A, then two 7-row free responses
// (FRQ 1: a while-loop simulation that calls methods on an object; FRQ 2: a String traversal).
// In every mcq the key is written first and answer is 0 (the site shuffles).
// Settings: a ski lift, an aquarium, a bus line, a radio, a hot air balloon, a weather log, and the dungeon world in plain variables.

const GROUP = "Midterm";
const DATE = "2026-12-14";

// ---------- classes the object items call ----------

const ODOMETER = `class Odometer
{
    private int miles;

    public Odometer(int start)
    {
        miles = start;
    }

    public void drive(int m)
    {
        miles = miles + m;
    }

    public int getMiles()
    {
        return miles;
    }
}`;

const BADGE = `class Badge
{
    private int level;

    public Badge(int start)
    {
        level = start;
    }

    public void promote()
    {
        level++;
    }

    public int getLevel()
    {
        return level;
    }
}`;

const FARE = `class Fare
{
    public static double price(int zones, boolean peak)
    {
        if (peak)
        {
            return zones * 2.5 + 1;
        }
        return zones * 2.5;
    }
}

class Ride
{
    private int zones;

    public Ride(int z)
    {
        zones = z;
    }

    public int getZones()
    {
        return zones;
    }
}`;

const RADIO = `class Radio
{
    private int volume;

    public Radio(int start)
    {
        volume = start;
    }

    public void turnUp(int steps)
    {
        volume = volume + steps * 5;
    }

    public int getVolume()
    {
        return volume;
    }
}`;

const BALLOON = `class Balloon
{
    private int height;
    private int fuel;

    public Balloon(int h, int f)
    {
        height = h;
        fuel = f;
    }

    public int getHeight()
    {
        return height;
    }

    public int getFuel()
    {
        return fuel;
    }

    public boolean isLanded()
    {
        return height == 0;
    }

    public void burn()
    {
        if (fuel > 0)
        {
            fuel--;
            height = height + 30;
        }
    }

    public void drift()
    {
        height = height - 20;
        if (height < 0)
        {
            height = 0;
        }
    }
}`;

// ---------- templates for the choices that are code ----------

const C28 = (start, cond, op) => `int count = ${start};
for (int k = 1; k <= 50; k++)
{
    if (${cond})
    {
        ${op};
    }
}
System.out.print(count);`;

const C29 = (test, printFirst) => printFirst
  ? `int k = 2;
while (${test})
{
    System.out.print(k + " ");
    k *= 3;
}`
  : `int k = 2;
while (${test})
{
    k *= 3;
    System.out.print(k + " ");
}`;

const C30 = (test, cond) => `int num = 70737;
int sevens = 0;
while (${test})
{
    if (${cond})
    {
        sevens++;
    }
    num /= 10;
}
System.out.println(sevens);`;

const C30_KEY = C30("num > 0", "num % 10 == 7");
const C30_B = C30("num > 0", "num / 10 == 7");
const C30_C = C30("num >= 10", "num % 10 == 7");
const C30_D = C30("num > 0", "num % 10 != 7");

// ---------- free responses ----------

const FRQ_C1 = `int flown = 0;
int high = 0;
while (flown < minutes && !balloon.isLanded())
{
    if (balloon.getHeight() < target && balloon.getFuel() > 0)
    {
        balloon.burn();
    }
    else
    {
        balloon.drift();
    }
    flown++;
    if (balloon.getHeight() >= target)
    {
        high++;
    }
}
System.out.println("Minutes flown: " + flown);
System.out.println("Minutes high: " + high);
if (balloon.isLanded())
{
    System.out.println("Result: landed");
}
else
{
    System.out.println("Result: still flying");
}`;
const frqC1 = (h, f, minutes, target, out) => ({ run: `Balloon balloon = new Balloon(${h}, ${f});\nint minutes = ${minutes};\nint target = ${target};\n${FRQ_C1}`, out });

const FRQ_C2 = `int rainy = 0;
int run = 0;
int longest = 0;
int start = -1;
for (int i = 0; i < weather.length(); i++)
{
    if (weather.substring(i, i + 1).equals("R"))
    {
        rainy++;
        run++;
        if (run > longest)
        {
            longest = run;
            start = i - run + 1;
        }
    }
    else
    {
        run = 0;
    }
}
System.out.println("Rainy days: " + rainy);
System.out.println("Longest spell: " + longest);
System.out.println("Starts on day: " + start);`;
const frqC2 = (weather, out) => ({ run: `String weather = "${weather}";\n${FRQ_C2}`, out });

// ---------- Midterm Practice C ----------

const mtc = [
  { id: "mtc-01", skill: "arith", type: "mcq", topic: "1.3", difficulty: "easy",
    stem: "A ski lift seats 4 riders on each chair. Consider the following code segment.",
    code: `int riders = 30;
int seats = 4;
int chairs = riders / seats;
int alone = riders % seats;
double perCar = riders / 8.0;
System.out.println(chairs + " " + alone + " " + perCar);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["7 2 3.75", "7 2 3.0", "2 7 3.75", "8 2 3.75"], mono: true,
    why: [
      "`riders / seats` divides two ints, so it keeps only the 7 full chairs, and `riders % seats` is the 2 riders left over. `8.0` is a double, so the last division keeps its fraction.",
      "`8.0` is a double, so `riders / 8.0` is done in doubles and keeps the .75.",
      "This swaps the two operators. `/` gives the number of full chairs and `%` gives the riders left over.",
      "Integer division drops the fraction. It never rounds up, so `30 / 4` is 7.",
    ],
    answer: 0,
    verify: { out: "7 2 3.75" } },

  { id: "mtc-02", skill: "arith", type: "mcq", topic: "1.5", difficulty: "moderate",
    stem: "An aquarium splits 46 grams of food among 4 tanks. Consider the following code segment.",
    code: `int grams = 46;
int tanks = 4;
double x = grams / tanks;
double y = grams / (double) tanks;
int z = (int) y * 2;
System.out.println(x + " " + y + " " + z);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["11.0 11.5 22", "11.5 11.5 22", "11.0 11.5 23", "11 11.5 22"], mono: true,
    why: [
      "In `x` the division is between two ints, so the fraction is gone before the value is stored. In `y` the cast makes `tanks` a double first, so the division keeps 11.5. In `z` the cast applies to `y` alone, so 11.5 becomes 11 before it is doubled.",
      "Storing the result in a double does not bring back the fraction. `grams / tanks` has already been done in int.",
      "A cast applies only to the value right after it. `(int) y * 2` casts `y` first and then multiplies, so it is 11 times 2.",
      "`x` is a double, so it prints with a decimal point.",
    ],
    answer: 0,
    verify: { out: "11.0 11.5 22" } },

  { id: "mtc-03", skill: "arith", type: "mcq", topic: "1.6", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int laps = 9;
laps += 5;
laps %= 4;
laps *= laps + 3;
laps--;
laps /= 2;
System.out.println(laps);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["4", "3", "5", "8"], mono: true,
    why: [
      "Each line uses the current value: `9 + 5` is 14, `14 % 4` is 2, `laps *= laps + 3` multiplies 2 by 5 to make 10, `laps--` makes 9, and `9 / 2` is 4 in int division.",
      "`laps *= laps + 3` multiplies by the whole right side, `laps + 3`. It is not `laps * laps + 3`.",
      "`laps--;` on a line of its own still takes 1 away before the last line runs.",
      "`%=` keeps the remainder. This divides instead, so 14 becomes 3 instead of 2.",
    ],
    answer: 0,
    verify: { out: "4" } },

  { id: "mtc-04", skill: "types", type: "mcq", topic: "1.3", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int a = 7;
int b = 2;
System.out.println(a / b + "/" + a % b + a * b);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3/114", "3/15", "3.5/114", "Nothing is printed. The code segment does not compile."], mono: false,
    why: [
      "`*`, `/`, and `%` happen before `+`. `a / b` is 3 in int division, and joining `\"/\"` onto it makes the text `3/`. After that, every `+` joins text, so 1 and then 14 are joined on.",
      "Once a String is on the left, `+` joins text. 1 and 14 are joined side by side, not added.",
      "`a / b` divides two ints, so it is 3, not 3.5.",
      "Joining an int onto a String compiles. Java turns the number into text.",
    ],
    answer: 0,
    verify: { out: "3/114" } },

  { id: "mtc-05", skill: "objects", type: "mcq", topic: "1.11", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int t = -12;
double r = Math.sqrt(Math.abs(t) + 13) - 1;
int p = (int) Math.pow(r, 3) % 10;
System.out.println(r + " " + p);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["4.0 4", "4.0 4.0", "0.0 0", "4.0 1"], mono: true,
    why: [
      "`Math.abs(-12)` is 12, and `Math.sqrt(25)` is 5.0, so r is 4.0. `Math.pow(4.0, 3)` is 64.0, the cast makes it 64, and `64 % 10` is 4.",
      "The cast makes p an int, so p prints without a decimal point, even though `Math.pow` returns a double.",
      "`Math.abs` returns the distance from 0, so `Math.abs(-12)` is 12, not -12.",
      "The first argument of `Math.pow` is the base and the second is the exponent. This works out 3 to the power 4.",
    ],
    answer: 0,
    verify: { out: "4.0 4" } },

  { id: "mtc-06", skill: "arith", type: "mcq", topic: "1.5", difficulty: "difficult",
    stem: "A game keeps a player's score in an int. Consider the following code segment.",
    code: `int top = Integer.MAX_VALUE;
int a = top + top;
int b = Integer.MIN_VALUE - 1;
System.out.println((a < 0) + " " + (b > 0));`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["true true", "false false", "true false", "Nothing is printed. An ArithmeticException is thrown."], mono: false,
    why: [
      "An int cannot go past `Integer.MAX_VALUE`. `top + top` goes past it and wraps around to a negative number, and subtracting 1 from `Integer.MIN_VALUE` wraps around to `Integer.MAX_VALUE`, which is positive.",
      "int values do not keep growing or shrinking past the limits. They wrap around, with no error.",
      "Wrapping happens at both ends. `Integer.MIN_VALUE - 1` wraps up to the largest int, so b is positive.",
      "Integer overflow throws no exception in Java. The value wraps around, silently.",
    ],
    answer: 0,
    verify: { out: "true true" } },

  { id: "mtc-07", skill: "objects", type: "mcq", topic: "1.15", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `String email = "snack.bar@reef.org";
int at = email.indexOf("@");
String user = email.substring(0, at);
String site = email.substring(at + 1);
System.out.println(user.indexOf(".") + " " + site.substring(0, site.indexOf(".")) + " " + site.length());`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["5 reef 8", "5 reef. 8", "5 @reef 9", "5 reef 18"], mono: true,
    why: [
      "The dot in `\"snack.bar\"` is at index 5. `substring(at + 1)` starts just after the `@`, so `site` is `\"reef.org\"`, whose dot is at index 4, and `substring(0, 4)` stops just before it.",
      "The second index of `substring` is not included, so `site.substring(0, site.indexOf(\".\"))` stops just before the dot.",
      "`substring(at + 1)` starts just after the `@`, so the `@` is not part of `site`.",
      "`site.length()` is the length of `site` alone, not of the whole address.",
    ],
    answer: 0,
    verify: { out: "5 reef 8" } },

  { id: "mtc-08", skill: "objects", type: "mcq", topic: "1.15", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `String a = "trout";
String b = "trot";
String c = "troupe";
String last = a;
if (b.compareTo(last) > 0)
{
    last = b;
}
if (c.compareTo(last) > 0)
{
    last = c;
}
System.out.println(last);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["trout", "troupe", "trot", "Nothing is printed. The code segment does not compile."], mono: false,
    why: [
      "`compareTo` compares letter by letter, and the first difference decides. `\"trot\"` comes before `\"trout\"` (t before u), and `\"troupe\"` comes before `\"trout\"` (p before t), so `last` never changes.",
      "Length does not decide the order. The first letter that differs does, and in `\"troupe\"` that letter, p, comes before t.",
      "This keeps the word that comes FIRST. `b.compareTo(last) > 0` is true when b comes after `last`.",
      "`compareTo` returns an int, so `b.compareTo(last) > 0` is a boolean and the code compiles.",
    ],
    answer: 0,
    verify: { out: "trout" } },

  { id: "mtc-09", skill: "objects", type: "mcq", topic: "1.13", difficulty: "difficult",
    stem: "The `Odometer` class has a constructor that sets the starting miles, the method `void drive(int m)`, which adds m miles, and the method `int getMiles()`. Consider the following code segment.",
    classes: ODOMETER,
    code: `Odometer x = new Odometer(10);
Odometer y = new Odometer(20);
Odometer z = y;
y.drive(5);
y = x;
y.drive(2);
z.drive(1);
System.out.println(x.getMiles() + " " + y.getMiles() + " " + z.getMiles());`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["12 12 26", "10 12 21", "13 13 13", "12 12 21"], mono: true,
    why: [
      "`z = y` copies the reference, so z and y name the same odometer, and `y.drive(5)` makes it 25. `y = x` points y at the first odometer, so `y.drive(2)` makes that one 12. z still names the second one, and `z.drive(1)` makes it 26.",
      "That is the result if every assignment made a copy. Assigning one object variable to another copies the reference, not the object.",
      "`y = x` moves only y. z keeps referring to the odometer it was given, so it does not follow y.",
      "`z = y` does not copy the odometer, so `y.drive(5)` changes the one z refers to as well.",
    ],
    answer: 0,
    verify: { out: "12 12 26" } },

  { id: "mtc-10", skill: "objects", type: "mcq", topic: "1.14", difficulty: "moderate",
    stem: "The `Badge` class has a constructor that sets the level, the method `void promote()`, which adds 1 to the level, and the method `int getLevel()`. Consider the following code segment.",
    classes: BADGE,
    code: `Badge mine = new Badge(1);
Badge spare = new Badge(4);
spare = mine;
mine.promote();
mine = null;
System.out.println(spare.getLevel());
spare = mine;
System.out.println(spare.getLevel());`,
    question: "What is the result of executing the code segment?",
    choices: [
      "2 is printed, and then a NullPointerException is thrown.",
      "1 is printed, and then a NullPointerException is thrown.",
      "2 is printed, and then 2 is printed.",
      "Nothing is printed. The first println throws a NullPointerException.",
    ], mono: false,
    why: [
      "`spare = mine` copies the reference, so the promotion shows through `spare` too. Setting `mine` to null changes only that variable. Then `spare = mine` copies that null into `spare`, and calling a method on null throws.",
      "`spare = mine` does not copy the badge. Both names refer to one badge, so `mine.promote()` changes the badge `spare` refers to.",
      "`spare = mine` copies whatever `mine` holds at that moment, which is null. A variable set to null refers to no object at all.",
      "`mine = null` changes only `mine`. `spare` still refers to the badge, so the first line prints.",
    ],
    answer: 0,
    verify: { throws: "NullPointerException" } },

  { id: "mtc-11", skill: "objects", type: "mcq", topic: "1.9", difficulty: "moderate",
    stem: "The `Fare` class has the method `static double price(int zones, boolean peak)`, and `ride` is a `Ride` object with the method `int getZones()`.",
    classes: FARE,
    question: "Which of the following statements compiles?",
    choices: [
      "double cost = Fare.price(ride.getZones(), true);",
      "double cost = Fare.price(true, ride.getZones());",
      "double cost = Fare.price(ride.getZones(), \"true\");",
      "int cost = Fare.price(ride.getZones(), true);",
    ], mono: true,
    why: [
      "The arguments match the parameters in order: an int, then a boolean. The method is static, so it is called on the class name, and its double result is stored in a double.",
      "Arguments go in the order of the parameters. The first parameter is an int, and `true` cannot be passed to it.",
      "`\"true\"` in quotes is a String, not a boolean, so it does not match the second parameter.",
      "`price` returns a double, and a double cannot be stored in an int without a cast.",
    ],
    answer: 0,
    verify: { cases: [
      { run: "Ride ride = new Ride(3);\ndouble cost = Fare.price(ride.getZones(), true);\nSystem.out.println(cost);", out: "8.5" },
      { run: "Ride ride = new Ride(3);\ndouble cost = Fare.price(true, ride.getZones());\nSystem.out.println(cost);", error: "boolean cannot be converted to int" },
      { run: "Ride ride = new Ride(3);\ndouble cost = Fare.price(ride.getZones(), \"true\");\nSystem.out.println(cost);", error: "String cannot be converted to boolean" },
      { run: "Ride ride = new Ride(3);\nint cost = Fare.price(ride.getZones(), true);\nSystem.out.println(cost);", error: "possible lossy conversion from double to int" },
    ] } },

  { id: "mtc-12", skill: "objects", type: "mcq", topic: "1.14", difficulty: "moderate",
    stem: "The `Radio` class has the methods `void turnUp(int steps)`, which raises the volume, and `int getVolume()`, which returns it. The variable `radio` refers to a `Radio` object.",
    classes: RADIO,
    question: "Which of the following statements does NOT compile?",
    choices: [
      "boolean loud = radio.turnUp(3) > 50;",
      "radio.getVolume();",
      "radio.turnUp(radio.getVolume() / 10);",
      "String s = radio.getVolume() + \" dB\";",
    ], mono: true,
    why: [
      "`turnUp` is void: it returns no value, so there is nothing to compare with 50.",
      "Calling a method that returns a value and ignoring the value compiles. The value is simply lost.",
      "`radio.getVolume() / 10` is an int, which matches the int parameter of `turnUp`, and a void method called as a statement on its own is how it is meant to be used.",
      "`getVolume` returns an int, and joining an int onto a String compiles.",
    ],
    answer: 0,
    verify: { cases: [
      { run: "Radio radio = new Radio(40);\nboolean loud = radio.turnUp(3) > 50;\nSystem.out.println(loud);", error: "'void' type not allowed here" },
      { run: "Radio radio = new Radio(40);\nradio.getVolume();\nSystem.out.println(radio.getVolume());", out: "40" },
      { run: "Radio radio = new Radio(40);\nradio.turnUp(radio.getVolume() / 10);\nSystem.out.println(radio.getVolume());", out: "60" },
      { run: "Radio radio = new Radio(40);\nString s = radio.getVolume() + \" dB\";\nSystem.out.println(s);", out: "40 dB" },
    ] } },

  { id: "mtc-13", skill: "if", type: "mcq", topic: "2.3", difficulty: "moderate",
    stem: "A ski resort decides how many lifts to open from the snow depth in inches. Consider the following code segment.",
    code: `int snow = 42;
int lifts = 2;
if (snow > 10)
{
    lifts = 5;
}
else if (snow > 30)
{
    lifts = 9;
}
else
{
    lifts = 0;
}
if (snow >= 40)
{
    lifts += 3;
}
System.out.println(lifts);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["8", "12", "5", "9"], mono: true,
    why: [
      "The chain stops at the FIRST true test. `snow > 10` is true, so lifts becomes 5 and the rest of the chain is skipped. The last if is a separate statement, so it is tested too, and it adds 3.",
      "This picks the `snow > 30` branch. Once `snow > 10` is true, no later branch in the chain is tested.",
      "The last if is not part of the chain. It is tested after the chain, and `snow >= 40` is true.",
      "Two mistakes: the chain stops at `snow > 10`, and the separate if still runs.",
    ],
    answer: 0,
    verify: { out: "8" } },

  { id: "mtc-14", skill: "if", type: "mcq", topic: "2.4", difficulty: "moderate",
    stem: "An aquarium picks a tank for a new fish. Consider the following code segment.",
    code: `int temp = 77;
boolean salt = true;
String tank = "none";
if (salt)
{
    if (temp > 80)
    {
        tank = "coral";
    }
    else if (temp < 72)
    {
        tank = "arctic";
    }
}
else
{
    tank = "river";
}
System.out.println(tank);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["none", "arctic", "coral", "river"], mono: true,
    why: [
      "`salt` is true, so the inner chain runs. 77 is not above 80 and not below 72, and the inner chain has no else, so `tank` keeps its first value.",
      "`temp < 72` is false when temp is 77.",
      "`temp > 80` is false when temp is 77.",
      "Follow the braces: the else belongs to the OUTER `if (salt)`, and `salt` is true.",
    ],
    answer: 0,
    verify: { out: "none" } },

  { id: "mtc-15", skill: "bool", type: "mcq", topic: "2.6", difficulty: "moderate",
    stem: "A bus keeps running as long as `!(fuel < 10 && miles >= 300)` is true, where `fuel` and `miles` are int variables.",
    question: "Which of the following expressions is equivalent for all values of `fuel` and `miles`?",
    choices: ["fuel >= 10 || miles < 300", "fuel >= 10 && miles < 300", "fuel > 10 || miles < 300", "fuel >= 10 || miles <= 300"], mono: true,
    why: [
      "De Morgan: `!(p && q)` is `!p || !q`. The opposite of `<` is `>=`, and the opposite of `>=` is `<`.",
      "Each part is negated correctly, but the `&&` must become `||`.",
      "The opposite of `<` is `>=`, not `>`. With fuel equal to 10 and miles equal to 300, the original is true and this is false.",
      "The opposite of `>=` is `<`, not `<=`. With fuel equal to 5 and miles equal to 300, the original is false and this is true.",
    ],
    answer: 0,
    verify: { cases: [
      { run: "String s = \"\";\nfor (int fuel = 5; fuel <= 15; fuel++)\n{\n    for (int miles = 290; miles <= 310; miles++)\n    {\n        if ((fuel >= 10 || miles < 300) != !(fuel < 10 && miles >= 300))\n        {\n            s += \"x\";\n        }\n    }\n}\nSystem.out.println(\"differences: \" + s.length());", out: "differences: 0" },
      { run: "int fuel = 12;\nint miles = 320;\nSystem.out.println((fuel >= 10 && miles < 300) + \" \" + !(fuel < 10 && miles >= 300));", out: "false true" },
      { run: "int fuel = 10;\nint miles = 300;\nSystem.out.println((fuel > 10 || miles < 300) + \" \" + !(fuel < 10 && miles >= 300));", out: "false true" },
      { run: "int fuel = 5;\nint miles = 300;\nSystem.out.println((fuel >= 10 || miles <= 300) + \" \" + !(fuel < 10 && miles >= 300));", out: "true false" },
    ] } },

  { id: "mtc-16", skill: "bool", type: "mcq", topic: "2.5", difficulty: "difficult",
    stem: "A scanner reads a code, which may be empty. Consider the following code segment.",
    code: `String code = "";
int n = code.length();
boolean a = n > 0 && code.substring(0, 1).equals("Z");
boolean b = n == 0 || code.substring(n - 1).equals("Z");
boolean c = n == 0 || n > 9 && n % 2 == 1;
System.out.println(a + " " + b + " " + c);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["false true true", "Nothing is printed. A StringIndexOutOfBoundsException is thrown.", "false true false", "false false true"], mono: false,
    why: [
      "In a, `n > 0` is false, so `&&` skips the call to `substring`. In b, `n == 0` is true, so `||` skips it. In c, `&&` is done before `||`, so c is `n == 0 || (n > 9 && n % 2 == 1)`, which is true.",
      "Short-circuit evaluation skips the right side of `&&` once the left side is false, and the right side of `||` once the left side is true. Neither `substring` call ever runs.",
      "This groups the `||` first. `&&` is evaluated before `||`, so c is true as soon as `n == 0` is true.",
      "`||` is true as soon as its left side is true. In b, `n == 0` is true.",
    ],
    answer: 0,
    verify: { out: "false true true" } },

  { id: "mtc-17", skill: "while", type: "mcq", topic: "2.7", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `int n = 3;
int steps = 0;
while (n < 60)
{
    n = n * 2 + 3;
    steps++;
}
System.out.println(n + " " + steps);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["93 4", "45 3", "93 5", "96 5"], mono: true,
    why: [
      "n goes 3, 9, 21, 45, 93. The test is checked before each pass, and 93 is not below 60, so the body runs 4 times.",
      "This stops one pass early. 45 is still below 60, so the body runs once more.",
      "The last test, with n equal to 93, is not a pass. `steps` counts only the passes that run.",
      "Each pass doubles n and THEN adds 3. Leaving out the + 3 gives 6, 12, 24, 48, 96.",
    ],
    answer: 0,
    verify: { out: "93 4" } },

  { id: "mtc-18", skill: "for", type: "mcq", topic: "2.8", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `for (int k = 3; k <= 50; k += 8)
{
    System.out.println("Beep");
}`,
    question: "How many times is `Beep` printed?",
    choices: ["6", "5", "7", "The loop never ends, because k never equals 50."], mono: false,
    why: [
      "List the values of k: 3, 11, 19, 27, 35, 43. The next value, 51, fails `k <= 50`. That is 6 values.",
      "That is `(50 - 3) / 8` with the remainder dropped. Count the values instead: the first one, 3, counts too.",
      "This lets in one value too many. After 43 comes 51, and `k <= 50` is false.",
      "The test is `k <= 50`, not `k != 50`. It is false as soon as k goes past 50, even though k skips over 50.",
    ],
    answer: 0,
    verify: { out: "Beep\nBeep\nBeep\nBeep\nBeep\nBeep" } },

  { id: "mtc-19", skill: "algo", type: "mcq", topic: "2.9", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int sum = 0;
int count = 0;
for (int n = 4; n <= 30; n += 5)
{
    sum += n;
    count++;
}
double avg = sum / count * 1.0;
System.out.println(sum + " " + avg);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["99 16.0", "99 16.5", "99 16", "133 19.0"], mono: true,
    why: [
      "The loop adds 4, 9, 14, 19, 24, and 29: a sum of 99 over 6 values. `*` and `/` go left to right, so `sum / count` is done first, between two ints, and gives 16. Multiplying by 1.0 then makes 16.0.",
      "The `* 1.0` comes too late. `sum / count` has already been done in int, so the fraction is gone.",
      "`avg` is a double, so it prints with a decimal point.",
      "The loop stops after 29, because the next value, 34, fails `n <= 30`. 34 is never added.",
    ],
    answer: 0,
    verify: { out: "99 16.0" } },

  { id: "mtc-20", skill: "string", type: "mcq", topic: "2.10", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `String s = "repaper";
int lo = 0;
int hi = s.length() - 1;
int checks = 0;
while (lo < hi && s.substring(lo, lo + 1).equals(s.substring(hi, hi + 1)))
{
    lo++;
    hi--;
    checks++;
}
System.out.println(checks + " " + (lo >= hi));`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3 true", "4 true", "3 false", "Nothing is printed. A StringIndexOutOfBoundsException is thrown."], mono: false,
    why: [
      "The loop compares the letters at lo and hi, moving both inward while they match. The r's, e's, and p's all match. Then lo and hi are both 3, the middle letter, and `lo < hi` is false, so the loop stops.",
      "The middle letter is never compared with itself. When lo and hi are equal, `lo < hi` is false.",
      "The loop did not stop at a mismatch. It stopped because lo reached hi, so `lo >= hi` is true.",
      "hi starts at `s.length() - 1`, the last index, so `s.substring(hi, hi + 1)` stays inside the String.",
    ],
    answer: 0,
    verify: { out: "3 true" } },

  { id: "mtc-21", skill: "string", type: "mcq", topic: "2.10", difficulty: "moderate",
    stem: "A heart monitor stores one character per second: `b` for a beat and `-` for a quiet second. Consider the following code segment.",
    code: `String trace = "b--b---b-";
int gaps = 0;
for (int i = 0; i < trace.length() - 1; i++)
{
    if (trace.substring(i, i + 2).equals("--"))
    {
        gaps++;
    }
}
System.out.println(gaps);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["3", "2", "6", "Nothing is printed. A StringIndexOutOfBoundsException is thrown."], mono: false,
    why: [
      "`substring(i, i + 2)` is the pair starting at i, and i moves 1 at a time, so pairs overlap. The pairs that are two quiet seconds start at indexes 1, 4, and 5.",
      "That is the number of groups of two or more quiet seconds. In the group of three, the pairs at 4 and 5 both count.",
      "That counts every quiet second. The code counts pairs of quiet seconds in a row.",
      "The loop stops at `trace.length() - 2`, so `substring(i, i + 2)` never goes past the end.",
    ],
    answer: 0,
    verify: { out: "3" } },

  { id: "mtc-22", skill: "nested", type: "mcq", topic: "2.11", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int count = 0;
for (int i = 0; i < 4; i++)
{
    for (int j = 0; j < i * 2; j++)
    {
        count++;
    }
}
System.out.println(count);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["12", "16", "20", "6"], mono: true,
    why: [
      "For each i, the inner loop runs `i * 2` times: 0, 2, 4, and 6 passes, for a total of 12.",
      "That counts 4 inner passes for every i. The inner loop's limit, `i * 2`, changes with i.",
      "That lets i reach 4. The outer test is `i < 4`, so the last value of i is 3.",
      "That is the count if the inner limit were i. It is `i * 2`.",
    ],
    answer: 0,
    verify: { out: "12" } },

  { id: "mtc-23", skill: "nested", type: "mcq", topic: "2.11", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `for (int r = 3; r >= 1; r--)
{
    for (int c = 1; c <= r; c++)
    {
        System.out.print(r * c);
    }
    System.out.print("/");
}`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["369/24/1/", "123/12/1/", "1/24/369/", "3/6/9/2/4/1/"], mono: true,
    why: [
      "The outer loop counts r down from 3. For each r, the inner loop runs c from 1 to r and prints `r * c`, so row 3 prints 3, 6, 9, row 2 prints 2, 4, and row 1 prints 1.",
      "The code prints `r * c`, not c.",
      "The outer loop starts at 3 and counts DOWN with `r--`.",
      "`System.out.print(\"/\")` is after the inner loop, so it runs once per row, not once per number.",
    ],
    answer: 0,
    verify: { out: "369/24/1/" } },

  { id: "mtc-24", skill: "runtime", type: "mcq", topic: "2.12", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int n = 12;
int a = 0;
int b = 0;
for (int i = 0; i < n; i += 3)
{
    for (int j = 0; j < n; j++)
    {
        a++;
    }
}
for (int i = 1; i < n; i *= 3)
{
    b++;
}
System.out.println(a + " " + b);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["48 3", "144 3", "48 4", "16 3"], mono: true,
    why: [
      "The outer loop runs for i equal to 0, 3, 6, and 9, and the inner loop runs all 12 of its passes each time: 48 in all. The second loop triples i (1, 3, 9), so it needs only 3 passes.",
      "The outer loop steps by 3, so it runs 4 times, not 12.",
      "After 9 comes 27, and `27 < 12` is false. There is no pass for 27.",
      "Nested loops multiply: the inner loop runs completely for every pass of the outer loop.",
    ],
    answer: 0,
    verify: { out: "48 3" } },

  { id: "mtc-25", skill: "while", type: "mcq", topic: "2.7", difficulty: "difficult",
    stem: "A wizard in the dungeon casts one spell per turn. Consider the following code segment.",
    code: `int mana = 18;
int turn = 0;
int big = 0;
while (mana > 0 && turn < 10)
{
    turn++;
    if (mana >= 7)
    {
        mana -= 7;
        big++;
    }
    else
    {
        mana -= 2;
    }
    if (turn % 3 == 0)
    {
        mana += 4;
    }
}
System.out.println(turn + " " + mana + " " + big);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["8 0 2", "10 0 2", "4 -1 3", "6 -1 3"], mono: true,
    why: [
      "Trace it turn by turn: a big spell costs 7 while mana is at least 7, a small one costs 2, and turns 3 and 6 add 4. Mana goes 11, 4, 6, 4, 2, 4, 2, 0, and the loop stops after turn 8.",
      "The loop also stops when mana is no longer above 0: `mana > 0` is part of the condition.",
      "The 4 is added AFTER the spell. Adding it first gives a third big spell on turn 3.",
      "`turn % 3 == 0` is true when turn is a multiple of 3. This reads it as `turn / 3 == 0`, which adds the 4 on turns 1 and 2 instead.",
    ],
    answer: 0,
    verify: { out: "8 0 2" } },

  { id: "mtc-26", skill: "arith", type: "mcq", topic: "1.3", difficulty: "moderate",
    stem: "A torch in the dungeon burns for 400 hours. A week is 168 hours and a day is 24 hours. Consider the following code segment.",
    code: `int hours = 400;
int wk = hours / 168;
int d = hours % 168 / 24;
int h = hours % 24;
System.out.println(wk + " wk " + d + " d " + h + " h");`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["2 wk 2 d 16 h", "2 wk 16 d 16 h", "2 wk 1 d 16 h", "2 wk 2 d 64 h"], mono: true,
    why: [
      "`hours / 168` is the whole weeks, 2. `hours % 168` is the 64 hours left after them, and `/ 24` turns those into 2 whole days. `hours % 24` is the 16 hours left over.",
      "That is `hours / 24`, the days in the whole time. The `% 168` first removes the full weeks.",
      "`%` and `/` have the same precedence and go left to right, so `hours % 168 / 24` is `(hours % 168) / 24`, not `hours % (168 / 24)`.",
      "`hours % 24` is the remainder after whole days, which is always less than 24.",
    ],
    answer: 0,
    verify: { out: "2 wk 2 d 16 h" } },

  { id: "mtc-27", skill: "string", type: "mcq", topic: "2.10", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `String s = "harbor";
String r = "";
for (int i = s.length() - 1; i > 0; i -= 2)
{
    r += s.substring(i - 1, i);
}
System.out.println(r);`,
    question: "What is printed as a result of executing the code segment?",
    choices: ["orh", "rba", "hro", "Nothing is printed. A StringIndexOutOfBoundsException is thrown."], mono: false,
    why: [
      "i takes the values 5, 3, and 1, and `substring(i - 1, i)` is the letter just BEFORE index i: o, r, and h. Each one is added to the end of r.",
      "`substring(i - 1, i)` is the letter at index `i - 1`, not the letter at index i.",
      "`r += ...` adds the new letter to the END of r, so the letters stay in the order they are picked.",
      "The smallest i that passes `i > 0` is 1, and `substring(0, 1)` is inside the String.",
    ],
    answer: 0,
    verify: { out: "orh" } },

  { id: "mtc-28", skill: "algo", type: "mcq", topic: "2.9", difficulty: "moderate",
    stem: "There are 7 multiples of 7 from 1 to 50, inclusive.",
    question: "Which of the following code segments prints that number?",
    choices: [
      C28("0", "k % 7 == 0", "count++"),
      C28("1", "k % 7 == 0", "count++"),
      C28("0", "k / 7 == 0", "count++"),
      C28("0", "k % 7 == 0", "count += k"),
    ], mono: true,
    why: [
      "count starts at 0, and it goes up by 1 for each k from 1 to 50 that `k % 7 == 0` says is a multiple of 7.",
      "A count must start at 0. Starting at 1 counts one extra.",
      "`k / 7 == 0` is true when k is less than 7. It is `%` that tests for a multiple.",
      "`count += k` adds up the multiples instead of counting them.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C28("0", "k % 7 == 0", "count++"), out: "7" },
      { run: C28("1", "k % 7 == 0", "count++"), out: "8" },
      { run: C28("0", "k / 7 == 0", "count++"), out: "6" },
      { run: C28("0", "k % 7 == 0", "count += k"), out: "196" },
    ] } },

  { id: "mtc-29", skill: "for", type: "mcq", topic: "2.8", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `for (int k = 2; k <= 54; k *= 3)
{
    System.out.print(k + " ");
}`,
    question: "Which of the following code segments prints exactly the same output?",
    choices: [C29("k <= 54", true), C29("k <= 54", false), C29("k < 54", true), C29("k > 54", true)], mono: true,
    why: [
      "The start goes before the loop, the test goes in the while, and the update goes at the END of the body, after the print. It prints 2 6 18 54.",
      "The update runs before the print, so the first value printed is 6, not 2.",
      "`k < 54` keeps out 54, which the for loop's test `k <= 54` lets in.",
      "The while test is the condition to keep going. `k > 54` is false at the start, so nothing is printed.",
    ],
    answer: 0,
    verify: { cases: [
      { run: "for (int k = 2; k <= 54; k *= 3)\n{\n    System.out.print(k + \" \");\n}", out: "2 6 18 54 " },
      { run: C29("k <= 54", true), out: "2 6 18 54 " },
      { run: C29("k <= 54", false), out: "6 18 54 162 " },
      { run: C29("k < 54", true), out: "2 6 18 " },
      { run: C29("k > 54", true), out: "" },
    ] } },

  { id: "mtc-30", skill: "algo", type: "mcq", topic: "2.9", difficulty: "difficult",
    stem: "A treasure map in the dungeon is marked with a five-digit number. The following code segment is intended to print how many digits of `num` are 7, but it does not work as intended.",
    code: C30("num > 9", "num % 10 == 7"),
    question: "Which of the following versions works as intended?",
    choices: [C30_KEY, C30_B, C30_C, C30_D], mono: true,
    why: [
      "The original stops while `num` still has one digit left, so the leftmost 7 is never checked and it prints 2. `num > 0` keeps going until every digit has been checked.",
      "`num / 10` drops the last digit. It is `num % 10` that gives it.",
      "`num >= 10` is the same test as `num > 9`, so the leftmost digit is still skipped.",
      "`!=` counts the digits that are NOT 7.",
    ],
    answer: 0,
    verify: { cases: [
      { run: C30("num > 9", "num % 10 == 7"), out: "2" },
      { run: C30_KEY, out: "3" },
      { run: C30_B, out: "1" },
      { run: C30_C, out: "2" },
      { run: C30_D, out: "2" },
    ] } },

  { id: "mtc-f1", skill: "frq", type: "code", topic: "2.7", title: "The hot air balloon",
    prompt: "A hot air balloon rides over a valley, one minute at a time. The following methods are available for a `Balloon` object: `int getHeight()`, `int getFuel()`, `boolean isLanded()` (true when the height is 0), `void burn()` (uses 1 unit of fuel and raises the height by 30, and does nothing when the fuel is 0), and `void drift()` (lowers the height by 20, never below 0).\n\nThe variables `balloon` (a `Balloon`), `minutes` (an `int`, the length of the flight plan in minutes, at least 1), and `target` (an `int`, the height the pilot wants to stay at or above, at least 1) have already been declared and given values. The balloon may already be on the ground at the start. Write a code segment that flies the balloon one minute at a time, as long as minutes are left in the plan and the balloon has not landed. In each minute:\n\n- If the height is below `target` and the balloon has fuel, the balloon burns. Otherwise, it drifts.\n- After that move, if the height is at or above `target`, the minute counts as a high minute.\n\nAfter the flight, print three lines: `Minutes flown: ` and the number of minutes flown, `Minutes high: ` and the number of high minutes, and `Result: ` followed by `landed` if the balloon has landed and `still flying` otherwise.\n\nWrite the code segment as it would appear inside `main`. Do not write any methods, and do not use arrays. Use only the methods shown in the question.",
    sample: "With a balloon at height 50 with 2 units of fuel, `minutes` equal to 8, and `target` equal to 60, the code segment prints\n\nMinutes flown: 8\nMinutes high: 3\nResult: landed",
    classes: BALLOON,
    rows: [
      { name: "Repeats while minutes are left and the balloon is up", earns: "Uses a loop whose condition requires both that fewer than `minutes` minutes have been flown and that `balloon.isLanded()` is false, joined with `&&` (or an equivalent, such as `balloon.getHeight() > 0`)." },
      { name: "Chooses the move", earns: "Burns only when the height is below `target` AND the fuel is above 0, and drifts in every other case." },
      { name: "One move per minute", earns: "Calls exactly one of `burn` or `drift` on each pass, never both and never neither." },
      { name: "Counts the minutes flown", earns: "Adds 1 to the count of minutes flown on each pass, and uses that count in the loop condition so the flight stops at the limit." },
      { name: "Counts the high minutes", earns: "After the move, adds 1 to the high count when `balloon.getHeight() >= target`." },
      { name: "The result", earns: "Prints `landed` when the balloon has landed and `still flying` otherwise." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after the loop, using the values the code computed." },
    ],
    notes: "One point for each row. Award a row for what the code actually does, and ignore small typing slips that do not change the logic. A loop that runs `minutes` times without stopping when the balloon lands does not earn the first row. Testing the height for the high count BEFORE the move, or with `>` instead of `>=`, does not earn Counts the high minutes. Changing the height or fuel any way other than `burn` and `drift` earns neither row that uses them. A response that never handles a balloon that starts on the ground earns the first row only if its loop runs zero times in that case.",
    solution: FRQ_C1,
    verify: { cases: [
      frqC1(50, 2, 8, 60, "Minutes flown: 8\nMinutes high: 3\nResult: landed"),
      frqC1(0, 3, 5, 40, "Minutes flown: 0\nMinutes high: 0\nResult: landed"),
      frqC1(100, 0, 3, 50, "Minutes flown: 3\nMinutes high: 2\nResult: still flying"),
      frqC1(30, 0, 10, 40, "Minutes flown: 2\nMinutes high: 0\nResult: landed"),
      frqC1(10, 1, 1, 40, "Minutes flown: 1\nMinutes high: 1\nResult: still flying"),
      frqC1(60, 5, 4, 60, "Minutes flown: 4\nMinutes high: 2\nResult: still flying"),
      frqC1(20, 3, 12, 100, "Minutes flown: 9\nMinutes high: 1\nResult: landed"),
    ] } },

  { id: "mtc-f2", skill: "frq", type: "code", topic: "2.10", title: "Wet spells",
    prompt: "A weather station logs the sky once a day. The variable `weather` has already been declared and holds a `String` of one or more characters, one per day, starting with day 0. Each character is `S` (sun), `C` (clouds), or `R` (rain).\n\nA **wet spell** is a group of `R` days in a row, with no other day between them. A single `R` day on its own is a wet spell of length 1.\n\nWrite a code segment that prints three lines:\n\n1. `Rainy days: ` followed by the number of `R` days\n2. `Longest spell: ` followed by the length of the longest wet spell (0 if there is no rain)\n3. `Starts on day: ` followed by the day the longest wet spell begins, or -1 if there is no rain. If two or more spells tie for the longest, use the one that comes first.\n\nWrite the code segment as it would appear inside `main`. Do not write any methods, and do not use arrays. Use only `String` methods from the Java Quick Reference: `length`, `substring`, `indexOf`, `equals`, and `compareTo`.",
    sample: "If `weather` is `\"SRRCRRRSR\"`, the code segment prints\n\nRainy days: 6\nLongest spell: 3\nStarts on day: 4",
    rows: [
      { name: "Traverses the log", earns: "Visits every character of `weather` with a loop, without going past the end." },
      { name: "Compares Strings correctly", earns: "Recognizes `R` with `equals` on one-character Strings (or `indexOf`), never with `==` or `!=`." },
      { name: "Counts the rainy days", earns: "Adds 1 to the rainy count for each `R`, and for no other character." },
      { name: "Tracks the current spell", earns: "Adds 1 to the length of the current spell for each `R`, and sets it back to 0 on any other day." },
      { name: "Keeps the longest spell", earns: "Keeps the largest spell length reached at any point, including a spell that runs to the last day, and replaces it only when a spell is strictly longer, so the first of a tie is kept." },
      { name: "Finds the start day", earns: "Records the day the longest spell begins (for example, `i - run + 1` at the moment the longest is updated), and leaves it at -1 when there is no rain." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after the loop." },
    ],
    notes: "One point for each row. Award a row for what the code actually does, and ignore small typing slips that do not change the logic. A response that compares the spell with the longest only when a non-`R` day comes misses a spell at the end of the log and does not earn Keeps the longest spell. Using `>=` to replace the longest keeps the LAST of a tie, which does not earn Finds the start day. Recording the day the spell ends instead of the day it begins does not earn Finds the start day. Using `charAt` or `char` does not earn the Compares Strings correctly row.",
    solution: FRQ_C2,
    verify: { cases: [
      frqC2("SRRCRRRSR", "Rainy days: 6\nLongest spell: 3\nStarts on day: 4"),
      frqC2("SSC", "Rainy days: 0\nLongest spell: 0\nStarts on day: -1"),
      frqC2("R", "Rainy days: 1\nLongest spell: 1\nStarts on day: 0"),
      frqC2("S", "Rainy days: 0\nLongest spell: 0\nStarts on day: -1"),
      frqC2("CRRSRR", "Rainy days: 4\nLongest spell: 2\nStarts on day: 1"),
      frqC2("SCRRRR", "Rainy days: 4\nLongest spell: 4\nStarts on day: 2"),
      frqC2("RRRRS", "Rainy days: 4\nLongest spell: 4\nStarts on day: 0"),
      frqC2("RSRSRC", "Rainy days: 3\nLongest spell: 1\nStarts on day: 0"),
    ] } },
];

export default {
  forms: [
    { id: "mtc", name: "Midterm Practice C", group: GROUP, date: DATE, items: mtc },
  ],
};
