// AP CSP · Midterm review · written responses on four new sample features (WR17 and WR18, the Midterm)
// Same shape as decks/csp-q4/review-m2.js. Every block of code here is checked on .NET 10 by tools/verify.mjs:
// each item's first case runs the code exactly as students see it, with any procedure it calls that is not shown.
// Four sample features, none of them the class's Bestiary, Loot Log or Spell Log: the Herb Satchel (herbs), the Guard Roster (guards),
// the Forge Queue (forge) and the Lantern Line (lanterns).
// Kinds: Program design (wr-io, the four released Question 1 prompts), Procedures and parameters (wr-params, 2024 Set 2 2(c)),
// Calls and errors (wr-calls, 2026 2(b)).
// An item's feedback ends (in facts) with one sentence on answering the same prompt on a quiz about printed code.

// ---------------------------------------------------------------- the released prompts, word for word
const P_INPUT = "Programs accept input to achieve their intended functionality. Describe at least one valid input to your program and what your program does with that input.";
const P_INVALID = "Identify an unexpected or invalid input that a user could provide to your program. Describe the behavior of your program after it receives this input. If it is not possible for your program to accept an unexpected or invalid input, explain why this is the case.";
const P_OUTPUT = "Identify an example output of your program. Explain how this output shows an aspect of your program's functionality.";
const P_DOC = "Describe one piece of documentation that would be appropriate to include with or in your program. Explain how this documentation can be used by another programmer to better understand a particular code segment in your program.";
const P_PARAMS = "Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.";
const P_BADCALL = "Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Another programmer is planning to use your procedure in a different program and wants to write some test cases to check whether it will work. Write a procedure call with specific argument(s) that your procedure will accept but will cause your procedure to behave incorrectly. Describe the incorrect behavior. Explain why the incorrect behavior occurs as a result of this call. If it is not possible for a call with accepted arguments to cause your procedure to behave incorrectly, explain why this is the case for your procedure.";

const PROC = ["Procedure (i)", "Procedure (ii)"];
const FILES = ["MyFeature.cs", "Program.cs"];

// One point each, as on the exam. The two rows are the two halves of that point.
const NOTE_INPUT = "One point, earned or not, as on the exam: a specific valid input and what the program really does with it. \"The player types a command and the program answers\" names no input and earns nothing.";
const NOTE_INVALID = "One point, earned or not, as on the exam: a specific unexpected or invalid input and what the program really does after it. A valid input earns nothing, and so does \"the program crashes\" when it does not.";
const NOTE_OUTPUT = "One point, earned or not, as on the exam: a specific output, close to word for word, and what it shows the program can do. \"It prints the roster\" with no output earns nothing.";
const NOTE_DOC = "One point, earned or not, as on the exam: a particular piece of documentation and a particular code segment it helps another programmer understand. Help for the player, or \"comments make code easier to read\", earns nothing.";
const NOTE_PARAMS = "One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how the list manages complexity instead of the parameters.";
const NOTE_UNUSED = "One point, earned or not, as on the exam. A parameter that does not change the result earns nothing, so an explanation built on keeper earns nothing even though keeper is a parameter. Naming an argument from a call instead of a parameter earns nothing too.";
const NOTE_BADCALL = "One point, earned or not, as on the exam. The call needs specific arguments the procedure accepts, and the answer must say what goes wrong and why. A call that does not build earns nothing.";

// ---------------------------------------------------------------- stand-ins the runs need (not shown)
const WORDS = `string FirstWord(string command)
{
    string[] words = command.Split(' ');
    return words[0];
}
string SecondWord(string command)
{
    string[] words = command.Split(' ');
    if (words.Length < 2) return "";
    return words[1];
}`;
const typed = (t) => `string ReadCommand()
{
    return "${t}";
}`;

// ---------------------------------------------------------------- the Herb Satchel: word "herbs", list satchel
const HERB_WORD = `string MyFeatureWord()
{
    return "herbs";
}

string MyFeatureTitle()
{
    return "THE HERB SATCHEL: everything the party has gathered";
}`;
const HERB_POTENCY = `int Potency(string herb)
{
    if (herb == "moss") return 2;
    else if (herb == "root") return 4;
    else if (herb == "bloom") return 7;
    else return 0;
}`;
const HERB_GATHER = `void Gather(List<string> satchel, string herb)
{
    if (satchel.Count < 4 && Potency(herb) > 0)
    {
        satchel.Add(herb);
    }
}`;
const HERB_REPORT = `string SatchelReport(List<string> satchel)
{
    if (satchel.Count == 0)
    {
        return "The satchel is empty.";
    }
    string report = "";
    int power = 0;
    for (int i = 0; i < satchel.Count; i++)
    {
        report = report + satchel[i] + " (" + Potency(satchel[i]) + ")\\n";
        power = power + Potency(satchel[i]);
    }
    return report + "Total potency: " + power;
}`;
const HERB_ALL = `${HERB_WORD}\n${HERB_POTENCY}\n${HERB_GATHER}\n${HERB_REPORT}`;
const HERB_BRANCH = `List<string> satchel = new List<string> { "moss", "root" };
string command = ReadCommand();
string verb = FirstWord(command);
if (verb == "gather")
{
    Gather(satchel, SecondWord(command));
    Console.WriteLine("Satchel: " + satchel.Count + " of 4");
}
else if (verb == MyFeatureWord())
{
    Console.WriteLine(MyFeatureTitle());
    Console.WriteLine(SatchelReport(satchel));
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`;
const herbRun = (t) => `${HERB_BRANCH}\n${typed(t)}\n${WORDS}\n${HERB_ALL}`;
const HERB_TOTAL = `List<string> satchel = new List<string> { "moss", "bloom", "root" };
int total = 0;
for (int i = 0; i < satchel.Count; i++)
{
    total = total + Potency(satchel[i]);
}
Console.WriteLine("Satchel potency: " + total);`;

// ---------------------------------------------------------------- the Guard Roster: word "guards", list roster
const GUARD_WORD = `string MyFeatureWord()
{
    return "guards";
}

string MyFeatureTitle()
{
    return "THE GUARD ROSTER: who stands watch tonight";
}`;
const GUARD_ASSIGN = `void Assign(List<string> roster, string guard)
{
    if (guard != "")
    {
        roster.Add(guard);
    }
}`;
const GUARD_REPORT = `string RosterReport(List<string> roster, int hoursEach)
{
    if (roster.Count == 0)
    {
        return "No guards posted.";
    }
    string report = "";
    for (int i = 0; i < roster.Count; i++)
    {
        int start = i * hoursEach;
        int end = start + hoursEach - 1;
        report = report + roster[i] + " stands from hour " + start + " to " + end + "\\n";
    }
    return report + "Night length: " + roster.Count * hoursEach + " hours";
}`;
const GUARD_ALL = `${GUARD_WORD}\n${GUARD_ASSIGN}\n${GUARD_REPORT}`;
const GUARD_BRANCH = `List<string> roster = new List<string>();
Assign(roster, "Rook");
Assign(roster, "Mote");
Assign(roster, "Hero");
string command = ReadCommand();
if (FirstWord(command) == MyFeatureWord())
{
    Console.WriteLine(MyFeatureTitle());
    Console.WriteLine(RosterReport(roster, 2));
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`;
const guardRun = (t) => `${GUARD_BRANCH}\n${typed(t)}\n${WORDS}\n${GUARD_ALL}`;
const GUARD_TITLE = "THE GUARD ROSTER: who stands watch tonight";
const GUARD_CALLS = `List<string> roster = new List<string> { "Rook", "Mote", "Hero" };
Console.WriteLine(RosterReport(roster, 2));
Console.WriteLine(RosterReport(roster, 4));`;

// ---------------------------------------------------------------- the Forge Queue: word "forge", list queue
const FORGE_WORD = `string MyFeatureWord()
{
    return "forge";
}

string MyFeatureTitle()
{
    return "THE FORGE QUEUE: every order waiting at the anvil";
}`;
const FORGE_HOURS = `int Hours(string item)
{
    if (item == "sword") return 3;
    else if (item == "shield") return 2;
    else if (item == "arrow") return 1;
    else return 0;
}`;
const FORGE_ORDER = `void Order(List<string> queue, string item)
{
    if (Hours(item) > 0)
    {
        queue.Add(item);
    }
}`;
const FORGE_REPORT = `string ForgeReport(List<string> queue)
{
    if (queue.Count == 0)
    {
        return "The forge is idle.";
    }
    string report = "";
    int wait = 0;
    for (int i = 0; i < queue.Count; i++)
    {
        wait = wait + Hours(queue[i]);
        report = report + queue[i] + " ready in hour " + wait + "\\n";
    }
    return report + "Orders: " + queue.Count;
}`;
const FORGE_ALL = `${FORGE_WORD}\n${FORGE_HOURS}\n${FORGE_ORDER}\n${FORGE_REPORT}`;
const FORGE_BRANCH = `List<string> queue = new List<string> { "sword", "arrow" };
string command = ReadCommand();
string verb = FirstWord(command);
if (verb == "order")
{
    int before = queue.Count;
    Order(queue, SecondWord(command));
    if (queue.Count == before)
    {
        Console.WriteLine("The smith can't make that.");
    }
    else
    {
        Console.WriteLine("Orders waiting: " + queue.Count);
    }
}
else if (verb == MyFeatureWord())
{
    Console.WriteLine(MyFeatureTitle());
    Console.WriteLine(ForgeReport(queue));
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`;
const forgeRun = (t) => `${FORGE_BRANCH}\n${typed(t)}\n${WORDS}\n${FORGE_ALL}`;
const FORGE_COST = `int ForgeCost(string metal, int pounds, bool rush)
{
    int rate = 2;
    if (metal == "iron")
    {
        rate = 3;
    }
    else if (metal == "steel")
    {
        rate = 6;
    }
    int cost = rate * pounds;
    if (rush)
    {
        cost = cost + 10;
    }
    return cost;
}`;
const FORGE_COST_CALLS = `Console.WriteLine("Iron, 4 pounds: " + ForgeCost("iron", 4, false) + " gold");
Console.WriteLine("Steel, 2 pounds, rush: " + ForgeCost("steel", 2, true) + " gold");`;
const FORGE_WAIT = `int WaitFor(List<string> queue, string item)
{
    int wait = 0;
    for (int i = 0; i < queue.Count; i++)
    {
        if (queue[i] == item)
        {
            return wait;
        }
        wait = wait + Hours(queue[i]);
    }
    return wait;
}`;
const FORGE_WAIT_CALLS = `List<string> queue = new List<string> { "sword", "arrow", "shield" };
Console.WriteLine("Wait for the arrow: " + WaitFor(queue, "arrow") + " hours");
Console.WriteLine("Wait for the shield: " + WaitFor(queue, "shield") + " hours");`;

// ---------------------------------------------------------------- the Lantern Line: word "lanterns", list line
const LANTERN_COUNT = `int CountLit(List<string> line)
{
    int lit = 0;
    for (int i = 0; i < line.Count; i++)
    {
        if (line[i] == "lit")
        {
            lit = lit + 1;
        }
    }
    return lit;
}`;
const LANTERN_COUNT_DOC = `// How many lanterns in the line are lit right now.
// line: one entry per lantern, first to last, each either "lit" or "dark".
${LANTERN_COUNT}`;
const LANTERN_COUNT_CALL = `List<string> line = new List<string> { "lit", "dark", "lit", "lit", "dark" };
Console.WriteLine("Lit lanterns: " + CountLit(line));`;
const LANTERN_STATUS = `string LineStatus(List<string> line, string keeper)
{
    int lit = 0;
    for (int i = 0; i < line.Count; i++)
    {
        if (line[i] == "lit")
        {
            lit = lit + 1;
        }
    }
    return "Lit: " + lit + " of " + line.Count;
}`;
const LANTERN_STATUS_CALLS = `List<string> line = new List<string> { "lit", "dark", "lit", "lit", "dark" };
Console.WriteLine(LineStatus(line, "Rook"));
Console.WriteLine(LineStatus(line, "Mote"));`;
const LANTERN_PLAN = `string LanternPlan(List<string> line, int oil)
{
    int lit = CountLit(line);
    int each = oil / lit;
    return "Each lit lantern gets " + each + " oil.";
}`;
const LANTERN_PLAN_CALL = `List<string> line = new List<string> { "lit", "dark", "lit", "lit", "dark" };
Console.WriteLine(LanternPlan(line, 12));`;

export default {
  items: [
    // ---------------------------------------------------------------- wr-io: Program design (Question 1, all four released prompts)
    {
      id: "rmid-io1", skill: "wr-io", type: "wr",
      source: "2024 exam, Set 1, question 1",
      released: "2024s1-q1",
      labels: FILES,
      listI: `${HERB_WORD}\n\n${HERB_POTENCY}\n\n${HERB_GATHER}`,
      listII: HERB_BRANCH,
      prompt: P_INPUT,
      rows: [
        {
          name: "A specific valid input",
          levels: [
            "Missing, no specific input (\"the player types a command\"), or an input the program does not accept, like gather thistle.",
            "Names the command, like gather, but not what is typed with it.",
            "A whole input the program accepts, word for word: gather moss, gather root, gather bloom, or herbs.",
          ],
        },
        {
          name: "What the program does with it",
          levels: [
            "Missing, or a behavior the code does not have (\"it heals the party\").",
            "\"It gathers the herb,\" with nothing about the list or what is printed.",
            "Follows the input through the code: gather bloom makes verb gather, Gather adds bloom to satchel because there are fewer than 4 herbs and Potency(\"bloom\") is 7, and the program prints Satchel: 3 of 4.",
          ],
        },
      ],
      model: "One valid input is gather bloom.\n\nFirstWord(command) is gather, so the first if runs. It calls Gather(satchel, \"bloom\"). Inside Gather, satchel.Count is 2, which is less than 4, and Potency(\"bloom\") is 7, which is more than 0. Both parts are true, so bloom is added to the end of satchel. Then the program prints Satchel: 3 of 4. The satchel now remembers the bloom, so typing herbs later shows it with its potency of 7.",
      note: NOTE_INPUT,
      facts: "With gather bloom typed, the program prints Satchel: 3 of 4. With herbs typed, it prints THE HERB SATCHEL: everything the party has gathered, then moss (2), root (4) and Total potency: 6. With gather thistle typed, Potency(\"thistle\") is 0, nothing is added, and it prints Satchel: 2 of 4. On a quiz about printed code, give one whole input exactly as the code would accept it, such as the command word and the item after it, and say what each line of the code does with it.",
      verify: {
        cases: [
          { run: herbRun("gather bloom"), out: "Satchel: 3 of 4" },
          { run: herbRun("herbs"), out: "THE HERB SATCHEL: everything the party has gathered\nmoss (2)\nroot (4)\nTotal potency: 6" },
          { run: herbRun("gather thistle"), out: "Satchel: 2 of 4" },
        ],
      },
    },
    {
      id: "rmid-io2", skill: "wr-io", type: "wr",
      source: "2025 exam, Set 1, question 1",
      released: "2025s1-q1",
      labels: FILES,
      listI: `${GUARD_WORD}\n\n${GUARD_ASSIGN}\n\n${GUARD_REPORT}`,
      listII: GUARD_BRANCH,
      prompt: P_OUTPUT,
      rows: [
        {
          name: "A specific output",
          levels: [
            "Missing, no specific output (\"it prints the guards\"), or an output the code cannot print.",
            "Part of an output, or one that is close but changed (\"Mote stands at hour 2\").",
            "An output close to word for word, like Mote stands from hour 2 to 3 and Night length: 6 hours after guards is typed.",
          ],
        },
        {
          name: "What it shows the program can do",
          levels: [
            "Missing, or about the program in general.",
            "\"It shows the roster works,\" with nothing about what the output proves.",
            "Ties the output to the feature: the roster remembers each guard in the order posted, gives each one a watch of 2 hours, and adds up the length of the night.",
          ],
        },
      ],
      model: "When the player types guards, the program prints THE GUARD ROSTER: who stands watch tonight, then Rook stands from hour 0 to 1, Mote stands from hour 2 to 3, Hero stands from hour 4 to 5, and finally Night length: 6 hours.\n\nThis output shows that the roster remembers every guard that was posted, in order, and gives each one a watch of 2 hours. Mote was posted second, so his watch starts at hour 2, after Rook's two hours. The last line shows the program adds up the whole night, 3 guards times 2 hours.",
      note: NOTE_OUTPUT,
      facts: "With guards typed, the program prints the title, then Rook stands from hour 0 to 1, Mote stands from hour 2 to 3, Hero stands from hour 4 to 5, and Night length: 6 hours. With jump typed, it prints I don't know that command. Type help. With an empty roster, RosterReport gives No guards posted. On a quiz about printed code, copy one output of the command word for word, after the thing the list remembers has happened, and say what that output shows the feature remembers or works out.",
      verify: {
        cases: [
          { run: guardRun("guards"), out: `${GUARD_TITLE}\nRook stands from hour 0 to 1\nMote stands from hour 2 to 3\nHero stands from hour 4 to 5\nNight length: 6 hours` },
          { run: guardRun("jump"), out: "I don't know that command. Type help." },
          { run: `Console.WriteLine(RosterReport(new List<string>(), 2));\n${GUARD_REPORT}`, out: "No guards posted." },
        ],
      },
    },
    {
      id: "rmid-io3", skill: "wr-io", type: "wr",
      source: "2025 exam, Set 2, question 1",
      released: "2025s2-q1",
      labels: FILES,
      listI: `${FORGE_WORD}\n\n${FORGE_HOURS}\n\n${FORGE_ORDER}`,
      listII: FORGE_BRANCH,
      prompt: P_INVALID,
      rows: [
        {
          name: "A specific unexpected or invalid input",
          levels: [
            "Missing, no specific input, or a valid input like forge or order shield.",
            "Describes a kind of input (\"a wrong item\") without the exact text.",
            "An exact input the program does not expect: order dagger, order with no item, or Order shield with a capital O.",
          ],
        },
        {
          name: "What the program does after it",
          levels: [
            "Missing, or a behavior the code does not have (\"the game crashes\").",
            "\"It does not add it,\" with nothing about what is printed.",
            "What really happens: for order dagger, Hours(\"dagger\") is 0, so Order adds nothing, queue.Count is still equal to before, and it prints The smith can't make that. For Order shield, \"Order\" is not exactly \"order\", so it prints I don't know that command. Type help.",
          ],
        },
      ],
      model: "An unexpected input is order dagger.\n\nFirstWord(command) is order, so the first if runs. It saves queue.Count, which is 2, in before, then calls Order(queue, \"dagger\"). Inside Order, Hours(\"dagger\") is 0, which is not more than 0, so nothing is added. Back in the program, queue.Count is still 2, which equals before, so it prints The smith can't make that. The queue is not changed and nothing crashes.",
      note: NOTE_INVALID,
      facts: "With order dagger typed, the program prints The smith can't make that. With order alone typed, SecondWord gives \"\", Hours(\"\") is 0, and it prints the same line. With Order shield typed, it prints I don't know that command. Type help. With order shield typed, it prints Orders waiting: 3. On a quiz about printed code, give an exact input the code does not expect, such as the command with a missing or unknown second word or a capital letter, and say exactly which line prints and why.",
      verify: {
        cases: [
          { run: forgeRun("order dagger"), out: "The smith can't make that." },
          { run: forgeRun("order"), out: "The smith can't make that." },
          { run: forgeRun("Order shield"), out: "I don't know that command. Type help." },
          { run: forgeRun("order shield"), out: "Orders waiting: 3" },
        ],
      },
    },
    {
      id: "rmid-io4", skill: "wr-io", type: "wr",
      source: "2026 exam, question 1",
      released: "2026-q1",
      labels: FILES,
      listI: LANTERN_COUNT_DOC,
      listII: LANTERN_COUNT_CALL,
      prompt: P_DOC,
      rows: [
        {
          name: "A particular piece of documentation",
          levels: [
            "Missing, documentation for the player (the help screen), or \"comments\" with nothing specific.",
            "Names a kind of documentation (\"a comment above the procedure\") without what it says.",
            "Names it and what it says: the two comment lines above CountLit, which say what it returns and that each entry of line is \"lit\" or \"dark\".",
          ],
        },
        {
          name: "How another programmer uses it on a particular code segment",
          levels: [
            "Missing, or \"it makes the code easier to read\" with no code segment.",
            "Says it helps another programmer, but not with which code or how.",
            "Names the code segment, CountLit, and how the comments help: they say the entries must be exactly \"lit\" or \"dark\", so another programmer knows an entry like \"Lit\" would not be counted, without reading the if inside the loop.",
          ],
        },
      ],
      model: "One piece of documentation is the two comment lines above CountLit. The first line says what the procedure does: it gives how many lanterns in the line are lit right now. The second line says what line holds: one entry per lantern, from first to last, each either \"lit\" or \"dark\".\n\nAnother programmer who wants to count lit lanterns can read those two lines and call CountLit(line) without working through the loop. The second line also tells them that the entries must be exactly \"lit\", because the if checks line[i] == \"lit\". If they store \"Lit\" or \"on\" instead, CountLit would not count it.",
      note: NOTE_DOC,
      facts: "CountLit(line) is 3 for lit, dark, lit, lit, dark, so the call prints Lit lanterns: 3. For a line holding \"Lit\", \"dark\" and \"lit\", CountLit gives 1, because == is exact and the capital L does not match. On a quiz about printed code, name the comment lines above the procedure, quote what they say, and say how they help another programmer call or change that procedure.",
      verify: {
        cases: [
          { run: `${LANTERN_COUNT_CALL}\n${LANTERN_COUNT_DOC}`, out: "Lit lanterns: 3" },
          { run: `List<string> line = new List<string> { "Lit", "dark", "lit" };\nConsole.WriteLine(CountLit(line));\n${LANTERN_COUNT}`, out: "1" },
        ],
      },
    },

    // ---------------------------------------------------------------- wr-params: Procedures and parameters (2024 Set 2, 2(c))
    {
      id: "rmid-p1", skill: "wr-params", type: "wr",
      source: "2024 exam, Set 2, question 2(c)",
      released: "2024s2-2c",
      labels: PROC,
      listI: HERB_POTENCY,
      listII: HERB_TOTAL,
      prompt: P_PARAMS,
      rows: [
        {
          name: "The parameter, from the procedure header",
          levels: [
            "Missing, or names an argument (satchel[i] or \"bloom\") or the variable total instead of the parameter.",
            "Names herb, but also names satchel or satchel[i] as if it were a parameter.",
            "herb, from the header int Potency(string herb).",
          ],
        },
        {
          name: "How the parameter manages complexity",
          levels: [
            "Missing, or explains how the list manages complexity instead of the parameter.",
            "Vague: \"it makes the code reusable,\" with nothing about what herb changes.",
            "One procedure gives the potency of any herb: the value passed in as herb decides which comparison is true, so Potency(satchel[i]) gives 2, 7 or 4 on different passes of the same loop. Without herb, there would be one procedure for each herb.",
          ],
        },
      ],
      model: "The parameter is herb, in the header int Potency(string herb).\n\nherb lets one procedure give the potency of any herb. The value passed in as herb is what the if and else if chain compares with \"moss\", \"root\" and \"bloom\". In Procedure (ii), the loop calls Potency(satchel[i]), so herb is \"moss\" on the first pass, \"bloom\" on the second and \"root\" on the third, and the same code returns 2, 7 and 4. Without herb, I would need PotencyOfMoss, PotencyOfRoot and PotencyOfBloom, and the loop could not use one call for every herb in the satchel.",
      note: NOTE_PARAMS,
      facts: "The program prints Satchel potency: 13, because 2 + 7 + 4 is 13. Potency(\"root\") is 4, and Potency(\"thistle\") is 0. On a quiz about printed code, name the parameter from the header line of the procedure, not a value from the call, and say what changes in the result when a different value is passed in.",
      verify: {
        cases: [
          { run: `${HERB_TOTAL}\n${HERB_POTENCY}`, out: "Satchel potency: 13" },
          { run: `Console.WriteLine(Potency("root"));\nConsole.WriteLine(Potency("thistle"));\n${HERB_POTENCY}`, out: "4\n0" },
        ],
      },
    },
    {
      id: "rmid-p2", skill: "wr-params", type: "wr",
      source: "2024 exam, Set 2, question 2(c)",
      released: "2024s2-2c",
      labels: PROC,
      listI: GUARD_REPORT,
      listII: GUARD_CALLS,
      prompt: P_PARAMS,
      rows: [
        {
          name: "The parameters, from the procedure header",
          levels: [
            "Missing, or names the arguments (roster, 2, 4) or the variables report and start instead of the parameters.",
            "Names one of roster and hoursEach, but not both, or mixes in an argument.",
            "roster and hoursEach, from the header RosterReport(List<string> roster, int hoursEach).",
          ],
        },
        {
          name: "How the parameters manage complexity",
          levels: [
            "Missing, or explains how the list manages complexity instead of the parameters.",
            "Vague: \"it makes the code reusable,\" with nothing about what roster and hoursEach change.",
            "One procedure makes any roster for any length of watch: hoursEach sets where each watch starts and ends, so the same loop gives 6 hours with 2 and 12 hours with 4. Without it, the length would be typed into the code, and each length would need its own copy.",
          ],
        },
      ],
      model: "The parameters are roster and hoursEach, in the header string RosterReport(List<string> roster, int hoursEach).\n\nhoursEach lets one procedure make a roster for any length of watch. It sets start as i * hoursEach and end as one less than start + hoursEach, so RosterReport(roster, 2) gives Rook from hour 0 to 1 and a night of 6 hours, and RosterReport(roster, 4) gives Rook from hour 0 to 3 and a night of 12 hours, with the same loop. roster lets the procedure report on whatever guards are passed in. Without these parameters, I would need a separate copy of the loop for every length of watch and every list of guards.",
      note: NOTE_PARAMS,
      facts: `The first call prints Rook stands from hour 0 to 1, Mote stands from hour 2 to 3, Hero stands from hour 4 to 5 and Night length: 6 hours. The second call prints Rook stands from hour 0 to 3, Mote stands from hour 4 to 7, Hero stands from hour 8 to 11 and Night length: 12 hours. On a quiz about printed code, name every parameter from the header, then pick one and say what changes in the result when its value changes.`,
      verify: {
        cases: [
          { run: `${GUARD_CALLS}\n${GUARD_REPORT}`, out: "Rook stands from hour 0 to 1\nMote stands from hour 2 to 3\nHero stands from hour 4 to 5\nNight length: 6 hours\nRook stands from hour 0 to 3\nMote stands from hour 4 to 7\nHero stands from hour 8 to 11\nNight length: 12 hours" },
        ],
      },
    },
    {
      id: "rmid-p3", skill: "wr-params", type: "wr",
      source: "2024 exam, Set 2, question 2(c)",
      released: "2024s2-2c",
      labels: PROC,
      listI: FORGE_COST,
      listII: FORGE_COST_CALLS,
      prompt: P_PARAMS,
      rows: [
        {
          name: "The parameters, from the procedure header",
          levels: [
            "Missing, or names the arguments (\"iron\", 4, false) or the variables rate and cost instead of the parameters.",
            "Names one or two of metal, pounds and rush, or mixes in an argument.",
            "metal, pounds and rush, from the header ForgeCost(string metal, int pounds, bool rush).",
          ],
        },
        {
          name: "How the parameters manage complexity",
          levels: [
            "Missing, or explains how a list manages complexity instead of the parameters.",
            "Vague: \"it makes the code reusable,\" with nothing about what the parameters change.",
            "One procedure prices every order: metal picks the rate, pounds sets how many times it is paid, and rush adds 10. Without them, there would be a procedure for every metal, weight and rush choice.",
          ],
        },
      ],
      model: "The parameters are metal, pounds and rush, in the header int ForgeCost(string metal, int pounds, bool rush).\n\nEach one changes the result. metal picks the rate: 3 for \"iron\", 6 for \"steel\" and 2 for anything else. pounds is how many pounds are paid for at that rate. rush is true or false and adds 10 gold when it is true. So ForgeCost(\"iron\", 4, false) is 12 and ForgeCost(\"steel\", 2, true) is 22 with the same code. Without these parameters, I would need a separate procedure for iron, for steel, for every weight, and for rush and not rush, which could never cover every order a player makes.",
      note: NOTE_PARAMS,
      facts: "The two lines print Iron, 4 pounds: 12 gold and Steel, 2 pounds, rush: 22 gold. ForgeCost(\"bronze\", 4, false) is 8, because any other metal pays the rate of 2. ForgeCost(\"iron\", 4, true) is 22. On a quiz about printed code, name all the parameters from the header line, not the values in the calls, and say what each one changes in the result.",
      verify: {
        cases: [
          { run: `${FORGE_COST_CALLS}\n${FORGE_COST}`, out: "Iron, 4 pounds: 12 gold\nSteel, 2 pounds, rush: 22 gold" },
          { run: `Console.WriteLine(ForgeCost("bronze", 4, false));\nConsole.WriteLine(ForgeCost("iron", 4, true));\n${FORGE_COST}`, out: "8\n22" },
        ],
      },
    },
    {
      id: "rmid-p4", skill: "wr-params", type: "wr",
      source: "2024 exam, Set 2, question 2(c)",
      released: "2024s2-2c",
      labels: PROC,
      listI: LANTERN_STATUS,
      listII: LANTERN_STATUS_CALLS,
      prompt: P_PARAMS,
      rows: [
        {
          name: "The parameters, from the procedure header",
          levels: [
            "Missing, or names the arguments (\"Rook\", \"Mote\") or the variable lit instead of the parameters.",
            "Names one of line and keeper, but not both, or mixes in an argument.",
            "line and keeper, from the header LineStatus(List<string> line, string keeper).",
          ],
        },
        {
          name: "A parameter that changes the result, and how it manages complexity",
          levels: [
            "Missing, or built on keeper, which earns nothing because the result is the same for any keeper, or explains how a list manages complexity instead of a parameter.",
            "Names line, but vague: \"it makes the code reusable,\" with nothing about what line changes.",
            "line decides what is counted: the loop checks each entry of whatever list is passed in, so one procedure reports on a line of any length. It says keeper is never used, so it does not change the result.",
          ],
        },
      ],
      model: "The parameters are line and keeper, in the header string LineStatus(List<string> line, string keeper).\n\nOnly line manages complexity. The loop checks every entry of line, counts the ones that are \"lit\", and the last line uses line.Count, so one procedure reports on a line of any length. With 5 lanterns it gives Lit: 3 of 5, and with 8 lanterns the same code gives the right answer for 8.\n\nkeeper is a parameter, but it does not change the result. It is never used inside LineStatus, so LineStatus(line, \"Rook\") and LineStatus(line, \"Mote\") give exactly the same string. Because it changes nothing, it does not help manage complexity.",
      note: NOTE_UNUSED,
      facts: "Both lines print Lit: 3 of 5, so the keeper that is passed in does not change the result. With a line of lit, lit, dark, the call LineStatus(line, \"Rook\") prints Lit: 2 of 3, so line does. On a quiz about printed code, check each parameter against the body of the procedure, explain a parameter that is really used in the result, and do not explain one the code never uses.",
      verify: {
        cases: [
          { run: `${LANTERN_STATUS_CALLS}\n${LANTERN_STATUS}`, out: "Lit: 3 of 5\nLit: 3 of 5" },
          { run: `List<string> line = new List<string> { "lit", "lit", "dark" };\nConsole.WriteLine(LineStatus(line, "Rook"));\n${LANTERN_STATUS}`, out: "Lit: 2 of 3" },
        ],
      },
    },

    // ---------------------------------------------------------------- wr-calls: Calls and errors (2026 2(b))
    {
      id: "rmid-c1", skill: "wr-calls", type: "wr",
      source: "2026 exam, question 2(b)",
      released: "2026-2b",
      labels: PROC,
      listI: `${FORGE_HOURS}\n\n${FORGE_WAIT}`,
      listII: FORGE_WAIT_CALLS,
      prompt: P_BADCALL,
      rows: [
        {
          name: "A specific call the procedure accepts",
          levels: [
            "Missing, a call with no specific arguments (\"an item that is not there\"), or a call that does not build (WaitFor(\"arrow\"), with no list).",
            "A call that builds, but one that WaitFor handles correctly, like WaitFor(queue, \"arrow\").",
            "A call with specific arguments that builds and runs, like WaitFor(queue, \"dagger\") or WaitFor(queue, \"Sword\").",
          ],
        },
        {
          name: "The incorrect behavior, and why it happens",
          levels: [
            "Missing, or a result the code does not give (\"it crashes\").",
            "Says the answer would be wrong, without saying what it gives.",
            "What it gives and why: WaitFor(queue, \"dagger\") returns 6, a wait for an order that is not in the queue. The loop never finds a match, so the return inside the if never runs, and the last return gives the whole queue's wait.",
          ],
        },
      ],
      model: "A call that WaitFor accepts but gets wrong is WaitFor(queue, \"dagger\"), with queue holding sword, arrow, shield. Both arguments are the right types, so it builds and runs.\n\nIt returns 6, which is the hours for the sword, the arrow and the shield added up. That is wrong, because no dagger is in the queue, so there is no wait to report. It happens because the only way out of the loop with a good answer is the return inside the if, which needs queue[i] == item. For \"dagger\" that is never true, so the loop adds every order and the last line, return wait, hands back the total as if the dagger were at the very end.",
      note: NOTE_BADCALL,
      facts: "Procedure (ii) prints Wait for the arrow: 3 hours and Wait for the shield: 4 hours. WaitFor(queue, \"dagger\") returns 6, and so does WaitFor(queue, \"Sword\"), because == is exact and no entry is Sword with a capital S. WaitFor(queue, \"sword\") returns 0, since nothing is ahead of the first order. On a quiz about printed code, write a call with exact arguments the procedure accepts, like a word that is not in the list, and say which return runs and what it gives.",
      verify: {
        cases: [
          { run: `${FORGE_WAIT_CALLS}\n${FORGE_HOURS}\n${FORGE_WAIT}`, out: "Wait for the arrow: 3 hours\nWait for the shield: 4 hours" },
          { run: `List<string> queue = new List<string> { "sword", "arrow", "shield" };
Console.WriteLine(WaitFor(queue, "dagger"));
Console.WriteLine(WaitFor(queue, "Sword"));
Console.WriteLine(WaitFor(queue, "sword"));
${FORGE_HOURS}
${FORGE_WAIT}`, out: "6\n6\n0" },
        ],
      },
    },
    {
      id: "rmid-c2", skill: "wr-calls", type: "wr",
      source: "2026 exam, question 2(b)",
      released: "2026-2b",
      labels: PROC,
      listI: `${LANTERN_COUNT}\n\n${LANTERN_PLAN}`,
      listII: LANTERN_PLAN_CALL,
      prompt: P_BADCALL,
      rows: [
        {
          name: "A specific call the procedure accepts",
          levels: [
            "Missing, a call with no specific arguments (\"too little oil\"), or a call that does not build (LanternPlan(12)).",
            "A call that builds, but one that LanternPlan handles correctly, like LanternPlan(line, 9).",
            "A call with specific arguments that builds and runs, like LanternPlan(new List<string> { \"dark\", \"dark\" }, 12), a line with no lit lantern.",
          ],
        },
        {
          name: "The incorrect behavior, and why it happens",
          levels: [
            "Missing, or a result the code does not give (\"it prints a wrong number\").",
            "Says it crashes, without saying when or why.",
            "A crash, with when and why: with no lit lantern, CountLit returns 0, so oil / lit divides by 0 and the program stops with a DivideByZeroException.",
          ],
        },
      ],
      model: "A call that LanternPlan accepts but cannot handle is LanternPlan(new List<string> { \"dark\", \"dark\" }, 12). A list of strings and an int are the right types, so it builds.\n\nIt crashes with a DivideByZeroException. Both lanterns are dark, so CountLit(line) returns 0 and lit is 0. The next line works out oil / lit, which is 12 / 0, and dividing a whole number by 0 stops the program. It happens because LanternPlan never checks that at least one lantern is lit before it divides.",
      note: NOTE_BADCALL,
      facts: "Procedure (ii) prints Each lit lantern gets 4 oil. LanternPlan(line, 10) prints Each lit lantern gets 3 oil, because whole number division drops the remainder and 1 oil is not shared. A line with no lit lantern crashes with a DivideByZeroException. On a quiz about printed code, pick arguments the header accepts that reach a line the code does not guard against, then say which line fails and what the values are at that point.",
      verify: {
        cases: [
          { run: `${LANTERN_PLAN_CALL}\n${LANTERN_COUNT}\n${LANTERN_PLAN}`, out: "Each lit lantern gets 4 oil." },
          { run: `List<string> line = new List<string> { "lit", "dark", "lit", "lit", "dark" };
Console.WriteLine(LanternPlan(line, 10));
${LANTERN_COUNT}
${LANTERN_PLAN}`, out: "Each lit lantern gets 3 oil." },
          { run: `Console.WriteLine(LanternPlan(new List<string> { "dark", "dark" }, 12));
${LANTERN_COUNT}
${LANTERN_PLAN}`, crash: "DivideByZeroException" },
        ],
      },
    },
  ],
};
