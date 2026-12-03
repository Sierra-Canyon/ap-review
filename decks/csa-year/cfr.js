// AP CSA Cumulative Free Response (12/4): two 7-row free responses, about 20 minutes each.
// FRQ 1: a while-loop simulation that calls methods on an object, with a short-circuit guard and a cast to double.
// FRQ 2: a String traversal that uses equals, compareTo, substring, and indexOf.
// Settings: a ski hill chairlift and a sign-up sheet of names.

const GROUP = "Cumulative review";
const DATE = "2026-12-04";

const CHAIRLIFT = `class Chairlift
{
    private int waiting;
    private int capacity;
    private int loads;

    public Chairlift(int queued, int seats)
    {
        waiting = queued;
        capacity = seats;
        loads = 0;
    }

    public int getWaiting()
    {
        return waiting;
    }

    public int getCapacity()
    {
        return capacity;
    }

    public boolean hasQueue()
    {
        return waiting > 0;
    }

    public void load()
    {
        int seats = capacity - loads;
        if (seats < 1)
        {
            seats = 1;
        }
        if (seats > waiting)
        {
            seats = waiting;
        }
        waiting = waiting - seats;
        loads++;
    }
}`;

const FRQ1 = `int chairs = 0;
int carried = 0;
int full = 0;
while (lift.hasQueue() && (chairs == 0 || carried / chairs >= 2))
{
    int before = lift.getWaiting();
    lift.load();
    int riders = before - lift.getWaiting();
    chairs++;
    carried += riders;
    if (riders == lift.getCapacity())
    {
        full++;
    }
}
System.out.println("Chairs: " + chairs);
System.out.println("Full: " + full);
System.out.println("Waiting: " + lift.getWaiting());
if (chairs == 0)
{
    System.out.println("Average: none");
}
else
{
    System.out.println("Average: " + (double) carried / chairs);
}`;
const frq1 = (queued, seats, out) => ({ run: `Chairlift lift = new Chairlift(${queued}, ${seats});\n${FRQ1}`, out });

const FRQ2 = `int matches = 0;
int vowels = 0;
String first = "";
String initials = "";
int start = 0;
int count = 0;
for (int i = 0; i < line.length(); i++)
{
    if (line.substring(i, i + 1).equals(","))
    {
        String name = line.substring(start, i);
        start = i + 1;
        if (name.equals(key))
        {
            matches++;
        }
        if (count == 0 || name.compareTo(first) < 0)
        {
            first = name;
        }
        if ("aeiou".indexOf(name.substring(0, 1)) >= 0)
        {
            vowels++;
        }
        initials = initials + name.substring(0, 1);
        count++;
    }
}
System.out.println("Matches: " + matches);
System.out.println("First: " + first);
System.out.println("Vowel starts: " + vowels);
System.out.println("Initials: " + initials);`;
const frq2 = (line, key, out) => ({ run: `String line = "${line}";\nString key = "${key}";\n${FRQ2}`, out });

const items = [
  { id: "cfr1-frq1", skill: "frq", type: "code", topic: "2.7", title: "The chairlift",
    prompt: "A ski hill runs a chairlift. The following methods are available. For a `Chairlift` object: `int getWaiting()` (the number of skiers in the queue), `int getCapacity()` (the number of seats on a chair when the lift starts), `boolean hasQueue()` (true while at least one skier is waiting), and `void load()` (sends one chair up the hill and removes the skiers it carries from the queue). As the wind picks up, each chair carries one fewer skier than the chair before it, but never fewer than 1 and never more skiers than are waiting. The method `load` does not return the number of skiers it carried.\n\nThe variable `lift` (a `Chairlift`) has already been declared and given a value. Write a code segment that sends chairs up the hill, one chair at a time. The lift keeps running while skiers are waiting and the average number of skiers per chair so far, found with integer division, is at least 2. Before any chair has gone up, the average is not tested, so the first chair goes whenever skiers are waiting. For each chair:\n\n- Call `load` once, and work out how many skiers that chair carried.\n- A chair is **full** if it carried exactly `lift.getCapacity()` skiers.\n\nAfter the lift stops, print four lines: `Chairs: ` and the number of chairs sent, `Full: ` and the number of full chairs, `Waiting: ` and the number of skiers still in the queue, and `Average: ` followed by the exact average number of skiers per chair, with its decimal part (print `none` if no chair was sent).\n\nWrite the code segment as it would appear inside `main`. Do not write any methods, and do not use arrays. Use only the methods shown in the question.",
    sample: "With a lift that has 14 skiers waiting and a capacity of 5, the chairs carry 5, 4, 3, and 2 skiers, and the code segment prints\n\nChairs: 4\nFull: 1\nWaiting: 0\nAverage: 3.5",
    classes: CHAIRLIFT,
    rows: [
      { name: "Repeats while skiers are waiting and the average is high enough", earns: "Uses a loop whose condition joins `lift.hasQueue()` and a test that the average of skiers per chair, found with integer division, is at least 2, with `&&` or an equivalent." },
      { name: "Guards the division", earns: "Tests that no chair has gone up yet (`chairs == 0` or similar) before the division in the same condition, joined with `||` and written first, or an equivalent that never divides by 0." },
      { name: "Counts the skiers a chair carried", earns: "Reads `getWaiting()` before the call to `load` and again after it, and uses the difference as the number of skiers on that chair." },
      { name: "Updates the totals", earns: "On each pass, adds one to the number of chairs and adds the skiers carried to the running total, each exactly once." },
      { name: "Counts the full chairs", earns: "Adds one to the count of full chairs exactly when the skiers carried equal `lift.getCapacity()`." },
      { name: "Finds the average", earns: "Prints the total divided by the number of chairs as a decimal, using a cast to `double` on an operand (not on the finished integer quotient), and prints `none` when no chair was sent without dividing by 0." },
      { name: "Prints the results", earns: "Prints the four labeled lines once, after the loop, with the queue size from `getWaiting()`." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. A condition that divides before it tests for zero chairs, such as `carried / chairs >= 2 || chairs == 0`, does not earn Guards the division, because the first pass divides by 0. An average of `(double) (carried / chairs)` or `carried / chairs` printed without a cast does not earn Finds the average. Calling `load` more than once per pass, or reading `getWaiting()` only after the call, does not earn Counts the skiers a chair carried. A loop test that uses `carried / chairs > 2` does not earn the first row.",
    solution: FRQ1,
    verify: { cases: [
      frq1(14, 5, "Chairs: 4\nFull: 1\nWaiting: 0\nAverage: 3.5"),
      frq1(0, 5, "Chairs: 0\nFull: 0\nWaiting: 0\nAverage: none"),
      frq1(20, 3, "Chairs: 4\nFull: 1\nWaiting: 13\nAverage: 1.75"),
      frq1(5, 1, "Chairs: 1\nFull: 1\nWaiting: 4\nAverage: 1.0"),
      frq1(6, 6, "Chairs: 1\nFull: 1\nWaiting: 0\nAverage: 6.0"),
      frq1(7, 2, "Chairs: 2\nFull: 1\nWaiting: 4\nAverage: 1.5"),
      frq1(3, 4, "Chairs: 1\nFull: 0\nWaiting: 0\nAverage: 3.0"),
    ] } },

  { id: "cfr1-frq2", skill: "frq", type: "code", topic: "2.10", title: "The sign-up sheet",
    prompt: "A club keeps a sign-up sheet as one `String`. The variable `line` has already been declared and holds one or more names, each made of lowercase letters only, with a comma after every name, including the last one. For example, `\"ana,ben,cy,\"` holds three names. The variable `key` (a `String`) holds one name to look for.\n\nWrite a code segment that goes through `line` and prints four lines:\n\n1. `Matches: ` followed by the number of names that are equal to `key`\n2. `First: ` followed by the name that comes first in alphabetical order (if two names are equal, either one may be used)\n3. `Vowel starts: ` followed by the number of names whose first letter is `a`, `e`, `i`, `o`, or `u`\n4. `Initials: ` followed by a `String` made of the first letter of each name, in the order the names appear\n\nWrite the code segment as it would appear inside `main`. Do not write any methods, and do not use arrays. Use only `String` methods from the Java Quick Reference: `length`, `substring`, `indexOf`, `equals`, and `compareTo`.",
    sample: "If `line` is `\"ben,ana,ben,ed,\"` and `key` is `\"ben\"`, the code segment prints\n\nMatches: 2\nFirst: ana\nVowel starts: 2\nInitials: babe",
    rows: [
      { name: "Traverses the sheet", earns: "Visits every character of `line` with a loop, without going past the end, and recognizes each comma with `equals` on a one-character `String`, never with `==`." },
      { name: "Extracts each name", earns: "Uses `substring` with the start of the name and the position of its comma to get each name, and moves the start to just after that comma." },
      { name: "Counts the matches", earns: "Compares each name to `key` with `equals` (not `==`) and adds one for each match." },
      { name: "Starts the alphabetical search", earns: "Sets the first name from the first name on the sheet (or a test that the first name always wins), not from `\"\"` or a fixed `String`." },
      { name: "Keeps the alphabetical first", earns: "Replaces the current first name only when `compareTo` shows the new name comes before it." },
      { name: "Counts the vowel starts", earns: "Tests the one-letter `String` at the start of each name against the vowels with `indexOf` or `equals`, and counts each name that starts with a vowel once." },
      { name: "Builds and prints the results", earns: "Joins the first letter of each name onto a result `String` in order, and prints the four labeled lines once, after the loop." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. Using `==` or `!=` to compare Strings does not earn the row that uses the comparison. Testing `\"aeiou\".indexOf(name)` or `name.indexOf(\"aeiou\")` does not earn Counts the vowel starts, because neither tests the first letter. Replacing the first name when `compareTo(first) <= 0` is acceptable, since equal names may be used either way. Using `charAt` or `char` does not earn the Strings rows that depend on it. A solution that starts `first` as `\"\"` or `\"zzz\"` does not earn Starts the alphabetical search.",
    solution: FRQ2,
    verify: { cases: [
      frq2("ben,ana,ben,ed,", "ben", "Matches: 2\nFirst: ana\nVowel starts: 2\nInitials: babe"),
      frq2("cy,", "cy", "Matches: 1\nFirst: cy\nVowel starts: 0\nInitials: c"),
      frq2("ana,an,ana,", "an", "Matches: 1\nFirst: an\nVowel starts: 3\nInitials: aaa"),
      frq2("zed,zed,zed,", "bo", "Matches: 0\nFirst: zed\nVowel starts: 0\nInitials: zzz"),
      frq2("uma,bo,ivy,bob,oz,", "bob", "Matches: 1\nFirst: bo\nVowel starts: 3\nInitials: ubibo"),
      frq2("ab,abc,a,", "abc", "Matches: 1\nFirst: a\nVowel starts: 3\nInitials: aaa"),
      frq2("dan,dana,dan,", "dan", "Matches: 2\nFirst: dan\nVowel starts: 0\nInitials: ddd"),
    ] } },
];

export default { forms: [{ id: "cfr1", name: "Cumulative Free Response (12/4)", group: GROUP, date: DATE, items }] };
