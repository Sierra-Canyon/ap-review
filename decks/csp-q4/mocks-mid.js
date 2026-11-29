// AP CSP · midterm review · practice forms for WR14 to WR18
// Same item shape as decks/csp-q4/mocks-m2.js. Every block of code here is checked on .NET 10 by tools/verify.mjs.
// Each form is the shape of the quiz: 3 code-reading multiple choice, then 1 written response of the day's kind,
// asked about printed code of a sample feature that is in no review item: the Torch Rack (WR14, Algorithm),
// the Rune Board (WR15, Calls and errors), the Pet Kennel (WR16, Lists), the Map Room (WR17, Procedures and parameters)
// and the Quest Log (WR18, Program design).
// An item's feedback ends (in facts) with one sentence on answering the same prompt on the quiz and about the student's own code.
// released: the released prompt, as year, set and part ("2024s1-2b", "2026-q1"); the field prompt already holds the prompt's text.

// ---------------------------------------------------------------- the released prompts, word for word
const P_ALGO = "Consider the first iteration statement in the Procedure section of your Personalized Project Reference. Identify the variable(s) that determine when the iteration statement stops iterating. Identify specific values for the variable(s) that will cause the iteration statement to stop. Explain why these value(s) would cause the iteration statement to stop. If there are no such variable(s) or specific value(s), explain how the iteration statement stops.";
const P_CALLS = "Consider the procedure and procedure call identified in parts (i) and (ii) of the Procedure section of your Personalized Project Reference. Describe the outcome that your procedure call is intended to produce. Write a new procedure call with at least one different argument value that will produce the same outcome, if possible, and explain why this procedure call produces the same outcome. If it is not possible to write a new procedure call that produces the same outcome, explain why this is not possible.";
const P_VALIDITY = "Suppose another programmer provides you with a procedure called checkValidity(value) that returns true if a value passed as an argument is considered valid by the other programmer and returns false otherwise. Using the list identified in the List section of your Personalized Project Reference, explain in detailed steps an algorithm that uses checkValidity to check whether all elements in your list are considered valid by the other programmer. Your explanation must be detailed enough for someone else to write the program code for the algorithm that uses checkValidity.";
const P_PARAMS = "Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.";
const P_INVALID = "Identify an unexpected or invalid input that a user could provide to your program. Describe the behavior of your program after it receives this input. If it is not possible for your program to accept an unexpected or invalid input, explain why this is the case.";

const PROC = ["Procedure (i)", "Procedure (ii)"];
const FILES = ["MyFeature.cs", "Program.cs"];

const NOTE_ALGO = "One point, earned or not, as on the exam, and only when both halves are there: the variables, and values for them with the reason they stop the loop.";
const NOTE_CALLS = "One point, earned or not, as on the exam, and only when both halves are there. The new call needs at least one different argument value, and the reason has to come from the code.";
const NOTE_VALIDITY = "One point, earned or not, as on the exam. The steps earn the point only if they visit every element, pass each element (not its index) to checkValidity, give false when one call is false, and give true only after the loop.";
const NOTE_PARAMS = "One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how a list manages complexity instead of the parameters.";
const NOTE_INVALID = "One point, earned or not, as on the exam: a specific unexpected or invalid input and what the program really does after it. A valid input earns nothing, and so does \"the program crashes\" when it does not.";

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

// ---------------------------------------------------------------- the Torch Rack (WR14)
const TORCH_BURN = `int BurnDown(List<int> rack, int slot, int turns)
{
    int fuel = rack[slot];
    int burned = 0;
    while (fuel > 0 && burned < turns)
    {
        fuel = fuel - 1;
        burned = burned + 1;
    }
    rack[slot] = fuel;
    return burned;
}`;
const TORCH_II = `List<int> rack = new List<int> { 5, 2, 0 };
Console.WriteLine("THE TORCH RACK");
int burned = BurnDown(rack, 1, 4);
Console.WriteLine("Slot 1 burned " + burned + " turns.");
Console.WriteLine("Fuel left: " + rack[1]);`;
const TORCH_OUT = "THE TORCH RACK\nSlot 1 burned 2 turns.\nFuel left: 0";

// ---------------------------------------------------------------- the Rune Board (WR15)
const RUNE_CARVE = `void Carve(List<string> board, int slot, string rune)
{
    if (slot < 0)
    {
        slot = 0;
    }
    if (slot > board.Count - 1)
    {
        slot = board.Count - 1;
    }
    board[slot] = rune;
}`;
const RUNE_BOARD = `List<string> board = new List<string> { "-", "-", "-", "-" };`;
const runeII = (call) => `${RUNE_BOARD}\n${call}\nConsole.WriteLine("THE RUNE BOARD: " + string.Join(" ", board));`;
const RUNE_II = runeII(`Carve(board, 9, "fire");`);
const RUNE_OUT = "THE RUNE BOARD: - - - fire";

// ---------------------------------------------------------------- the Pet Kennel (WR16)
const PET_ADMIT = `void Admit(List<string> kennel, string pet)
{
    if (pet != "")
    {
        kennel.Add(pet);
    }
}`;
const PET_LIST = `List<string> kennel = new List<string>();
Admit(kennel, "Biscuit");
Admit(kennel, "Pepper");
Admit(kennel, "Mochi");`;
const PET_REPORT = `string KennelReport(List<string> kennel)
{
    string report = "";
    for (int i = 0; i < kennel.Count; i++)
    {
        report = report + (i + 1) + ". " + kennel[i] + "\\n";
    }
    return report + "Pets: " + kennel.Count;
}`;
const PET_CALL = `Console.WriteLine("THE PET KENNEL");
Console.WriteLine(KennelReport(kennel));`;
const PET_OUT = "THE PET KENNEL\n1. Biscuit\n2. Pepper\n3. Mochi\nPets: 3";
const PET_ALL = `bool AllValid(List<string> kennel)
{
    for (int i = 0; i < kennel.Count; i++)
    {
        if (checkValidity(kennel[i]) == false)
        {
            return false;
        }
    }
    return true;
}
// A stand-in: this programmer counts a name as valid when it starts with a capital letter.
bool checkValidity(string value)
{
    return value.Length > 0 && char.IsUpper(value[0]);
}`;

// ---------------------------------------------------------------- the Map Room (WR17)
const ROOM_MAKE = `List<string> MakeRoom(int width, int height, char floor)
{
    List<string> room = new List<string>();
    for (int y = 0; y < height; y++)
    {
        string row = "";
        for (int x = 0; x < width; x++)
        {
            if (y == 0 || y == height - 1 || x == 0 || x == width - 1)
            {
                row = row + "#";
            }
            else
            {
                row = row + floor;
            }
        }
        room.Add(row);
    }
    return room;
}`;
const ROOM_SHOW = `for (int y = 0; y < room.Count; y++)
{
    Console.WriteLine(room[y]);
}`;
const ROOM_II = `Console.WriteLine("THE MAP ROOM");
List<string> room = MakeRoom(6, 4, '.');
${ROOM_SHOW}`;
const ROOM_OUT = "THE MAP ROOM\n######\n#....#\n#....#\n######";

// ---------------------------------------------------------------- the Quest Log (WR18)
const QUEST_WORD = `string MyFeatureWord()
{
    return "quests";
}

void MyRecord(List<string> log, string quest)
{
    if (quest != "")
    {
        log.Add(quest);
    }
}`;
const QUEST_BRANCH = `List<string> log = new List<string> { "ogre", "key" };
string command = ReadCommand();
if (FirstWord(command) == "accept")
{
    MyRecord(log, SecondWord(command));
    Console.WriteLine("Quests accepted: " + log.Count);
}
else if (command == MyFeatureWord())
{
    Console.WriteLine("THE QUEST LOG: every quest the party has accepted");
    for (int i = 0; i < log.Count; i++)
    {
        Console.WriteLine((i + 1) + ". " + log[i]);
    }
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`;
const questRun = (t) => `${QUEST_BRANCH}\n${typed(t)}\n${WORDS}\n${QUEST_WORD}`;

const items = [
  // ================================================================ WR14 Practice: Algorithm
  {
    id: "mid14-m1", skill: "forloop", type: "mcq",
    stem: "Consider the following code segment.",
    code: `int fuel = 7;
int turns = 0;
while (fuel > 2)
{
    fuel = fuel - 3;
    turns = turns + 1;
}
Console.WriteLine(turns + " " + fuel);`,
    question: "What is printed?",
    choices: ["2 1", "3 -2", "1 4", "2 4"],
    why: [
      "fuel is 7, and 7 > 2 is true, so fuel becomes 4 and turns 1. 4 > 2 is true, so fuel becomes 1 and turns 2. 1 > 2 is false, so the loop stops with turns at 2 and fuel at 1.",
      "3 -2 is what the loop would give if it ran while fuel > 0. The test is fuel > 2, so it stops as soon as fuel is 2 or less.",
      "1 4 stops after one pass. 4 > 2 is still true, so the loop runs again.",
      "2 4 prints the fuel from before the second pass. The loop takes 3 from fuel on every pass, so fuel ends at 1.",
    ],
    answer: 0,
    verify: { out: "2 1" },
  },
  {
    id: "mid14-m2", skill: "listloop", type: "mcq",
    stem: "Strongest is meant to give the largest attack in the list.",
    code: `List<int> attack = new List<int>();
attack.Add(3);
attack.Add(9);
attack.Add(4);
Console.WriteLine(Strongest(attack));

string Strongest(List<int> attack)
{
    int best = attack[0];
    for (int i = 1; i < attack.Count; i++)
    {
        if (attack[i] > best)
        {
            best = attack[i];
        }
    }
    return best;
}`,
    question: "What happens?",
    choices: [
      "It does not build.",
      "It prints 9, the largest attack.",
      "It prints 1, the index of the largest.",
      "It crashes when it runs.",
    ],
    why: [
      "The header says Strongest gives back a string, and best is an int. C# will not turn an int into a string for return, so the build stops (CS0029). The header needs int.",
      "9 is what the loop finds, but the program never runs. The header promises a string and the return gives an int.",
      "The loop keeps the value in best, not the index. The program does not build, so nothing prints.",
      "The loop never goes past the end of the list, and the program does not build, so it cannot run.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `List<int> attack = new List<int>();
attack.Add(3);
attack.Add(9);
attack.Add(4);
Console.WriteLine(Strongest(attack));

string Strongest(List<int> attack)
{
    int best = attack[0];
    for (int i = 1; i < attack.Count; i++)
    {
        if (attack[i] > best)
        {
            best = attack[i];
        }
    }
    return best;
}`, error: "CS0029" },
        { run: `List<int> attack = new List<int>();
attack.Add(3);
attack.Add(9);
attack.Add(4);
Console.WriteLine(Strongest(attack));

int Strongest(List<int> attack)
{
    int best = attack[0];
    for (int i = 1; i < attack.Count; i++)
    {
        if (attack[i] > best)
        {
            best = attack[i];
        }
    }
    return best;
}`, out: "9" },
      ],
    },
  },
  {
    id: "mid14-m3", skill: "rewrite", type: "mcq",
    stem: "Light names how well a torch burns for the fuel it has left.",
    code: `string Light(int fuel)
{
    string label = "dark";
    if (fuel > 0)
    {
        label = "dim";
    }
    if (fuel > 3)
    {
        label = "bright";
    }
    else if (fuel > 6)
    {
        label = "blazing";
    }
    return label;
}

Console.WriteLine(Light(8));`,
    question: "What is printed?",
    choices: ["bright", "blazing", "dim", "dark"],
    why: [
      "fuel is 8. The first if sets label to dim, and the second if sets it to bright. The else if belongs to the second if, and it is skipped because fuel > 3 was true.",
      "blazing is what 8 should give, but the else if is only checked when fuel > 3 is false. A fuel that is above 6 is always above 3, so blazing can never be reached.",
      "dim is the label after the first if. The second if is a separate test that also runs, and it is true for 8.",
      "dark is the label before any test runs. fuel > 0 is true, so label changes.",
    ],
    answer: 0,
    verify: { out: "bright" },
  },
  {
    id: "mid14-w1", skill: "wr-algo", type: "wr",
    source: "2026 exam, question 2(a)",
    released: "2026-2a",
    labels: PROC,
    listI: TORCH_BURN,
    listII: TORCH_II,
    prompt: P_ALGO,
    rows: [
      {
        name: "The variables that decide when it stops",
        levels: [
          "Missing, or names something that does not stop the loop: rack, slot, or the list rack.",
          "Names only one of them, such as fuel, or names the three but does not say how the loop test uses them.",
          "fuel and burned, with turns, the three names in the condition fuel > 0 && burned < turns.",
        ],
      },
      {
        name: "Values that stop it, and why",
        levels: [
          "Missing, values that would not stop it (fuel is 2 and burned is 0), or \"it stops when the torch is gone\" with no values.",
          "Gives values with no reason, or a reason with no values.",
          "For this call fuel starts at 2 and turns is 4. When fuel becomes 0, fuel > 0 is false, so the && is false and the loop stops with burned at 2. Reaching burned of 4 would also stop it.",
        ],
      },
    ],
    model: "The variables that decide when the loop stops are fuel, burned, and turns. The loop runs while fuel > 0 && burned < turns.\n\nIn this call fuel starts as 2 and turns is 4. Each pass takes 1 from fuel and adds 1 to burned. After two passes fuel is 0 and burned is 2. Now fuel > 0 is false, so the whole && is false and the loop stops. The call returns 2. If the torch had more fuel, the loop would stop when burned reached 4, because burned < turns would be false.",
    note: NOTE_ALGO,
    facts: "The call prints Slot 1 burned 2 turns. and Fuel left: 0. BurnDown(rack, 0, 4) on the same rack stops because burned reaches turns, so it returns 4 and leaves 1 in slot 0. On the quiz, and on the exam about your own code: copy the loop's condition, name each variable in it, give values for those variables that make the condition false, and say why the loop stops then.",
    verify: {
      cases: [
        { run: `${TORCH_II}\n${TORCH_BURN}`, out: TORCH_OUT },
        { run: `List<int> rack = new List<int> { 5, 2, 0 };\nint burned = BurnDown(rack, 0, 4);\nConsole.WriteLine(burned + " " + rack[0]);\n${TORCH_BURN}`, out: "4 1" },
      ],
    },
  },

  // ================================================================ WR15 Practice: Calls and errors
  {
    id: "mid15-m1", skill: "index", type: "mcq",
    stem: "FindCharacter gives the index of a name, or -1 when the name is not there.",
    code: `List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");
List<int> health = new List<int>();
health.Add(10);
health.Add(7);
health.Add(8);
int found = FindCharacter(names, "Bat");
Console.WriteLine(health[found]);

int FindCharacter(List<string> names, string name)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == name) return i;
    }
    return -1;
}`,
    question: "What happens?",
    choices: [
      "It crashes when it runs.",
      "It prints 10, the health of Rook.",
      "It prints -1, the value of found.",
      "It does not build: found could be -1.",
    ],
    why: [
      "Bat is not in names, so FindCharacter returns -1. health[-1] is not an element, so the program builds and then crashes on that line (ArgumentOutOfRangeException).",
      "10 is health[0]. -1 does not wrap around to the start of a list.",
      "-1 is what found holds, but the line prints health[found], and that line cannot run.",
      "The compiler does not know what FindCharacter will return. The program builds, and the crash comes when it runs.",
    ],
    answer: 0,
    verify: { crash: "ArgumentOutOfRangeException" },
  },
  {
    id: "mid15-m2", skill: "rewrite", type: "mcq",
    stem: "Drink adds 3 to one hero's health.",
    code: `List<int> health = new List<int>();
health.Add(5);
health.Add(9);
void Drink(List<int> health, int i)
{
    health[i] = health[i] + 3;
}

int after = Drink(health, 0);
Console.WriteLine(after);`,
    question: "What happens?",
    choices: [
      "It does not build: Drink gives back nothing, so after has no number to hold.",
      "It prints 8, the new health of the first hero in the list.",
      "It builds, then crashes when it runs (ArgumentOutOfRangeException).",
      "It prints 0, because Drink does not return anything to after.",
    ],
    why: [
      "Drink is void, so a call to it is not a number. int after = Drink(health, 0); cannot build (CS0029). The call has to stand alone, and the new health is read from health[0].",
      "8 is what health[0] holds after the call, but the program does not build. A void procedure gives back nothing to store.",
      "Index 0 is in the list, and the program never runs. The error is in the types, which the compiler checks.",
      "C# does not store a default number when a procedure gives back nothing. It stops the build instead.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `List<int> health = new List<int>();
health.Add(5);
health.Add(9);
void Drink(List<int> health, int i)
{
    health[i] = health[i] + 3;
}

int after = Drink(health, 0);
Console.WriteLine(after);`, error: "CS0029" },
        { run: `List<int> health = new List<int>();
health.Add(5);
health.Add(9);
void Drink(List<int> health, int i)
{
    health[i] = health[i] + 3;
}

Drink(health, 0);
Console.WriteLine(health[0]);`, out: "8" },
      ],
    },
  },
  {
    id: "mid15-m3", skill: "rewrite", type: "mcq",
    stem: "Heal is from the game. The code should heal the hero at index i.",
    code: `int Heal(int hp)
{
    return hp + 3;
}

List<int> health = new List<int>();
health.Add(6);
health.Add(9);
int i = 1;
health[i] = Heal(i);
Console.WriteLine(health[i]);`,
    question: "What is printed?",
    choices: ["4", "12", "9", "6"],
    why: [
      "The call passes i, not health[i]. i is 1, so Heal(1) is 4, and that is stored in health[1].",
      "12 is what the hero should get: Heal(health[i]) is Heal(9). The call passes the index instead of the health.",
      "9 would stay if the result were never stored. It is stored, in health[i].",
      "6 is health[0]. The line changes health[1], and the answer is its new value.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `int Heal(int hp)
{
    return hp + 3;
}

List<int> health = new List<int>();
health.Add(6);
health.Add(9);
int i = 1;
health[i] = Heal(i);
Console.WriteLine(health[i]);`, out: "4" },
        { run: `int Heal(int hp)
{
    return hp + 3;
}

List<int> health = new List<int>();
health.Add(6);
health.Add(9);
int i = 1;
health[i] = Heal(health[i]);
Console.WriteLine(health[i]);`, out: "12" },
      ],
    },
  },
  {
    id: "mid15-w1", skill: "wr-calls", type: "wr",
    source: "2024 exam, Set 2, question 2(b)",
    released: "2024s2-2b",
    labels: PROC,
    listI: RUNE_CARVE,
    listII: RUNE_II,
    prompt: P_CALLS,
    rows: [
      {
        name: "The outcome of the call in Procedure (ii)",
        levels: [
          "Missing, or about Carve in general with nothing about this board and \"fire\".",
          "Says it carves a rune, but not where, or what the board shows afterward.",
          "Carve(board, 9, \"fire\") puts fire in the last slot, slot 3, because 9 is too big and is cut back to board.Count - 1. The line prints THE RUNE BOARD: - - - fire.",
        ],
      },
      {
        name: "A new call with the same outcome, and why",
        levels: [
          "Missing, the same arguments again, or a call that gives a different board (like Carve(board, 0, \"fire\"), which puts fire in the first slot).",
          "A call that does give the same board, with no reason, or a reason with no call.",
          "A call such as Carve(board, 3, \"fire\") or Carve(board, 20, \"fire\"), with the reason: slot 3 is the last slot, and a slot above 3 is set to 3, so fire ends up in the same place.",
        ],
      },
    ],
    model: "The call Carve(board, 9, \"fire\") is meant to carve the rune fire into the board. 9 is bigger than board.Count - 1, which is 3, so the second if sets slot to 3. Then board[3] becomes \"fire\". The board shows - - - fire, and the program prints THE RUNE BOARD: - - - fire.\n\nA new call with a different argument is Carve(board, 3, \"fire\"). Slot 3 is already the last slot, so neither if changes it, and board[3] becomes \"fire\". The board is the same as before.",
    note: NOTE_CALLS,
    facts: "Carve(board, 9, \"fire\"), Carve(board, 3, \"fire\") and Carve(board, 20, \"fire\") each print THE RUNE BOARD: - - - fire. Carve(board, -4, \"fire\") prints THE RUNE BOARD: fire - - - and Carve(board, 1, \"fire\") prints THE RUNE BOARD: - fire - -, so those are different outcomes. On the quiz, and on the exam about your own code: say what the shown call does, then pick a different argument that reaches the same result through the same code, and say why from the procedure.",
    verify: {
      cases: [
        { run: `${RUNE_II}\n${RUNE_CARVE}`, out: RUNE_OUT },
        { run: `${runeII('Carve(board, 3, "fire");')}\n${RUNE_CARVE}`, out: RUNE_OUT },
        { run: `${runeII('Carve(board, 20, "fire");')}\n${RUNE_CARVE}`, out: RUNE_OUT },
        { run: `${runeII('Carve(board, -4, "fire");')}\n${RUNE_CARVE}`, out: "THE RUNE BOARD: fire - - -" },
        { run: `${runeII('Carve(board, 1, "fire");')}\n${RUNE_CARVE}`, out: "THE RUNE BOARD: - fire - -" },
      ],
    },
  },

  // ================================================================ WR16 Practice: Lists
  {
    id: "mid16-m1", skill: "index", type: "mcq",
    stem: "Consider the following code segment.",
    code: `List<string> line = new List<string>();
line.Add("Rook");
line.Add("Mote");
line.Add("Hero");
line.RemoveAt(0);
line.Add("Grub");
Console.WriteLine(line[0] + " " + line[2] + " " + line.Count);`,
    question: "What is printed?",
    choices: ["Mote Grub 3", "Rook Grub 4", "Mote Hero 3", "Rook Hero 3"],
    why: [
      "RemoveAt(0) takes Rook out and the others move up, so the list is Mote, Hero. Add puts Grub at the end: Mote, Hero, Grub. line[0] is Mote, line[2] is Grub, and Count is 3.",
      "Rook is gone, and so the list never holds four items. RemoveAt makes the list one shorter.",
      "Hero is at index 1 after the move. Grub is added at the end, and it is line[2].",
      "Rook was removed from the front, so it is not at index 0, and Hero is not at index 2.",
    ],
    answer: 0,
    verify: { out: "Mote Grub 3" },
  },
  {
    id: "mid16-m2", skill: "listloop", type: "mcq",
    stem: "Each hero has a name and a health in two lists. The health list is missing one entry.",
    code: `List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");
List<int> health = new List<int>();
health.Add(10);
health.Add(7);
for (int i = 0; i < names.Count; i++)
{
    Console.WriteLine(names[i] + " " + health[i]);
}`,
    question: "What happens?",
    choices: [
      "It prints two lines, then crashes when it runs.",
      "It prints three lines, with Hero 0 last.",
      "It crashes before anything is printed.",
      "It does not build: the two lists have different lengths.",
    ],
    why: [
      "The loop follows names, which has 3 entries. i is 0 and 1, and Rook 10 and Mote 7 are printed. At i = 2 the line reads health[2], and health has only two entries, so it crashes (ArgumentOutOfRangeException).",
      "A list does not fill in a missing entry with 0. health[2] is not there to read.",
      "The first two passes run fine. The line is printed before the crash on the third pass.",
      "C# does not compare the lengths of two lists when it builds. The crash comes when the loop reaches index 2.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");
List<int> health = new List<int>();
health.Add(10);
health.Add(7);
for (int i = 0; i < names.Count; i++)
{
    Console.WriteLine(names[i] + " " + health[i]);
}`, crash: "ArgumentOutOfRangeException" },
        { run: `List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");
List<int> health = new List<int>();
health.Add(10);
health.Add(7);
for (int i = 0; i < health.Count; i++)
{
    Console.WriteLine(names[i] + " " + health[i]);
}`, out: "Rook 10\nMote 7" },
      ],
    },
  },
  {
    id: "mid16-m3", skill: "totals", type: "mcq",
    stem: "TotalLoot should add up every coin amount in the list.",
    code: `List<int> coins = new List<int>();
coins.Add(5);
coins.Add(2);
coins.Add(8);
coins.Add(3);
Console.WriteLine(TotalLoot(coins));

int TotalLoot(List<int> coins)
{
    int total = 0;
    for (int i = 0; i < coins.Count - 1; i++)
    {
        total = total + coins[i];
    }
    return total;
}`,
    question: "What is printed?",
    choices: ["15", "18", "10", "13"],
    why: [
      "The loop stops when i < 3 is false, so it adds the entries at 0, 1 and 2: 5 + 2 + 8 = 15. The last entry, 3, is never added.",
      "18 is the right total, 5 + 2 + 8 + 3. It needs i < coins.Count, without the - 1.",
      "10 is 8 + 2, two of the entries. The loop adds the first three.",
      "13 is the total without the first entry, 2 + 8 + 3. The loop starts at 0, so it counts the 5.",
    ],
    answer: 0,
    verify: { out: "15" },
  },
  {
    id: "mid16-w1", skill: "wr-validity", type: "wr",
    source: "2024 exam, Set 1, question 2(c)",
    released: "2024s1-2c",
    listI: PET_LIST,
    listII: PET_REPORT,
    call: PET_CALL,
    prompt: P_VALIDITY,
    rows: [
      {
        name: "Visits every element and passes each one to checkValidity",
        levels: [
          "Missing, checks only one pet, or passes the index i (or the whole list kennel) to checkValidity.",
          "Loops over kennel, but too vague to code: no start or stop, or it is unclear what is passed.",
          "Starts i at 0 and keeps going while i < kennel.Count, calling checkValidity(kennel[i]) on each pass, so each call gets one pet name.",
        ],
      },
      {
        name: "Returns the right answer at the right time",
        levels: [
          "Missing, or returns true as soon as one name is valid.",
          "Returns false for an invalid name, but does not say when true is returned, or returns true inside the loop.",
          "Returns false as soon as one call gives false, and returns true only after the loop has checked every pet.",
        ],
      },
    ],
    model: "1. Write a procedure AllValid that takes the list kennel.\n2. Set i to 0.\n3. While i is less than kennel.Count, call checkValidity(kennel[i]). This passes one pet name, like \"Mochi\", not the number i.\n4. If that call returns false, stop and return false. One invalid pet is enough.\n5. If it returns true, add 1 to i and go back to step 3.\n6. When the loop ends, every pet has been checked and none was invalid, so return true.",
    note: NOTE_VALIDITY,
    facts: "A C# version of these steps, with a stand-in checkValidity that accepts a name starting with a capital letter, gives True for Biscuit, Pepper, Mochi. After Admit(kennel, \"rex\"); it gives False. Calling checkValidity(kennel) does not build (CS1503): kennel is a whole list, and checkValidity takes one string. On the quiz, and on the exam about your own code: write the same steps with the list's own name, a loop to its Count, and checkValidity on each entry, list[i].",
    verify: {
      cases: [
        { run: `${PET_LIST}\n${PET_CALL}\n${PET_ADMIT}\n${PET_REPORT}`, out: PET_OUT },
        { run: `${PET_LIST}\nConsole.WriteLine(AllValid(kennel));\nAdmit(kennel, "rex");\nConsole.WriteLine(AllValid(kennel));\n${PET_ADMIT}\n${PET_ALL}`, out: "True\nFalse" },
        { run: `List<string> kennel = new List<string> { "Biscuit", "Pepper" };
Console.WriteLine(AllValid(kennel));
bool AllValid(List<string> kennel)
{
    if (checkValidity(kennel) == false)
    {
        return false;
    }
    return true;
}
bool checkValidity(string value)
{
    return value.Length > 0 && char.IsUpper(value[0]);
}`, error: "CS1503" },
      ],
    },
  },

  // ================================================================ WR17 Practice: Procedures and parameters
  {
    id: "mid17-m1", skill: "byhand", type: "mcq",
    stem: "Weaken is meant to lower a hero's health by 3.",
    code: `void Weaken(int hp)
{
    hp = hp - 3;
}

int hp = 9;
Weaken(hp);
Console.WriteLine(hp);`,
    question: "What is printed?",
    choices: ["9", "6", "0", "-3"],
    why: [
      "The parameter hp is a copy of the 9 that was passed in. Weaken changes the copy, and the variable hp in the main program stays 9.",
      "6 is the value of the copy inside Weaken, after 3 is taken away. The main program never sees it.",
      "0 is not a value in this code. Nothing in the program sets hp to 0.",
      "-3 would come from a variable that started at 0. hp starts at 9.",
    ],
    answer: 0,
    verify: { out: "9" },
  },
  {
    id: "mid17-m2", skill: "rewrite", type: "mcq",
    stem: "Repeat should give a piece of text a number of times.",
    code: `string Repeat(string piece, int times)
{
    string line = "";
    for (int i = 0; i < times; i++)
    {
        line = line + piece;
    }
    return line;
}

Console.WriteLine(Repeat(3, "ab"));`,
    question: "What happens?",
    choices: [
      "It does not build.",
      "It prints ababab, three copies of ab.",
      "It prints 3ab, the arguments in order.",
      "It crashes when it runs.",
    ],
    why: [
      "The first parameter is a string and the second is an int, but the call passes 3 first and \"ab\" second. The arguments are in the wrong order, and an int cannot be passed as a string, so the build stops (CS1503).",
      "ababab is what Repeat(\"ab\", 3) gives. The call here has its arguments in the other order.",
      "Repeat never prints its arguments. It does not get as far as running, because the call does not build.",
      "A crash needs a program that builds. The wrong types are found when the program is built.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `string Repeat(string piece, int times)
{
    string line = "";
    for (int i = 0; i < times; i++)
    {
        line = line + piece;
    }
    return line;
}

Console.WriteLine(Repeat(3, "ab"));`, error: "CS1503" },
        { run: `string Repeat(string piece, int times)
{
    string line = "";
    for (int i = 0; i < times; i++)
    {
        line = line + piece;
    }
    return line;
}

Console.WriteLine(Repeat("ab", 3));`, out: "ababab" },
      ],
    },
  },
  {
    id: "mid17-m3", skill: "rewrite", type: "mcq",
    stem: "Damage and Clamp are from the game.",
    code: `int Damage(int attackPower, int defense)
{
    int dealt = attackPower - defense;
    if (dealt < 1) dealt = 1;
    return dealt;
}

int Clamp(int value, int low, int high)
{
    if (value < low) return low;
    else if (value > high) return high;
    else return value;
}

Console.WriteLine(Damage(Clamp(9, 0, 6), 2) + Damage(1, 4));`,
    question: "What is printed?",
    choices: ["5", "8", "1", "4"],
    why: [
      "The innermost call goes first: Clamp(9, 0, 6) is 6. Damage(6, 2) is 4. Damage(1, 4) is 1 - 4 = -3, which is below 1, so it gives 1. The sum is 5.",
      "8 skips the Clamp, so Damage(9, 2) is 7 and the second call adds 1. Clamp(9, 0, 6) cuts the 9 back to 6.",
      "1 is only the second call, Damage(1, 4). The line adds the two calls.",
      "4 is only the first call, Damage(Clamp(9, 0, 6), 2). The line adds the two calls.",
    ],
    answer: 0,
    verify: { out: "5" },
  },
  {
    id: "mid17-w1", skill: "wr-params", type: "wr",
    source: "2024 exam, Set 2, question 2(c)",
    released: "2024s2-2c",
    labels: PROC,
    listI: ROOM_MAKE,
    listII: ROOM_II,
    prompt: P_PARAMS,
    rows: [
      {
        name: "The parameters, from the procedure header",
        levels: [
          "Missing, or names the arguments 6, 4 and '.', or a variable inside the procedure (row, x, y).",
          "Names one or two of them, or mixes a parameter with an argument.",
          "width, height, and floor, from the header MakeRoom(int width, int height, char floor).",
        ],
      },
      {
        name: "How the parameters manage complexity",
        levels: [
          "Missing, or explains how a list manages complexity instead of the parameters.",
          "Vague: \"it makes the code reusable,\" with nothing about what width, height and floor change.",
          "One procedure builds a room of any size and floor: width and height decide how many tiles each row and the room have, and floor decides the tile inside the walls, so the same loops make a 6 by 4 room or a 4 by 3 room. Without them there would be one procedure per room.",
        ],
      },
    ],
    model: "The parameters are width, height, and floor, in the header List<string> MakeRoom(int width, int height, char floor).\n\nwidth and height let one procedure build a room of any size. The inner loop runs while x < width and the outer loop runs while y < height, so MakeRoom(6, 4, '.') gives a room 6 wide and 4 tall, and MakeRoom(4, 3, '~') gives a smaller one with the same code. floor is the tile inside the walls, so the same procedure can build a room of dots or a room of water. Without the parameters I would need a different procedure for every size and every floor.",
    note: NOTE_PARAMS,
    facts: "MakeRoom(6, 4, '.') gives the four rows ######, #....#, #....#, ######. MakeRoom(4, 3, '~') gives ####, #~~#, ####. On the quiz, and on the exam about your own code: name every parameter from the header of the procedure on your Personalized Project Reference, not the values in the call, and say what each one lets a single procedure change.",
    verify: {
      cases: [
        { run: `${ROOM_II}\n${ROOM_MAKE}`, out: ROOM_OUT },
        { run: `List<string> room = MakeRoom(4, 3, '~');\n${ROOM_SHOW}\n${ROOM_MAKE}`, out: "####\n#~~#\n####" },
      ],
    },
  },

  // ================================================================ WR18 Practice: Program design
  {
    id: "mid18-m1", skill: "grid", type: "mcq",
    stem: "This loop goes down each column instead of across each row.",
    code: `List<string> level = new List<string>();
level.Add("#.@");
level.Add("#$.");
for (int x = 0; x < level[0].Length; x++)
{
    for (int y = 0; y < level.Count; y++)
    {
        Console.Write(level[y][x]);
    }
    Console.WriteLine();
}`,
    question: "What is the second line printed?",
    choices: [".$", "#.", "$.", "@."],
    why: [
      "The outer loop is x, so each line is one column. For x = 1 the inner loop reads level[0][1], which is ., and then level[1][1], which is $. The line is .$",
      "#. is the start of the first row, level[0]. The loop reads the column, with y changing fastest.",
      "$. is the second row, from index 1 on. It reads across the row, and the loop reads down the column.",
      "@. is the last column, x = 2, so it is the third line.",
    ],
    answer: 0,
    verify: { out: "##\n.$\n@." },
  },
  {
    id: "mid18-m2", skill: "grid", type: "mcq",
    stem: "This code finds the first $ in the level, reading row by row.",
    code: `List<string> level = new List<string>();
level.Add("#####");
level.Add("#..$#");
level.Add("#$..#");
level.Add("#####");
Console.WriteLine(FindTileX(level, '$') + " " + FindTileY(level, '$'));

char TileAt(List<string> level, int x, int y)
{
    if (y < 0 || y >= level.Count) return '#';
    if (x < 0 || x >= level[y].Length) return '#';
    return level[y][x];
}

int FindTileX(List<string> level, char tile)
{
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) return x;
        }
    }
    return -1;
}

int FindTileY(List<string> level, char tile)
{
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) return y;
        }
    }
    return -1;
}`,
    question: "What is printed?",
    choices: ["3 1", "1 2", "3 2", "1 1"],
    why: [
      "Both functions stop at the first $ they meet, and the rows are read from the top. The first $ is in row 1 at column 3, so FindTileX gives 3 and FindTileY gives 1.",
      "1 2 is the place of the second $, in row 2 at column 1. The functions return at the first match and never look at row 2.",
      "3 2 mixes the two: the column of the first $ and the row of the second. Both functions find the same $.",
      "1 1 mixes the other way: the column of the second $ and the row of the first.",
    ],
    answer: 0,
    verify: { out: "3 1" },
  },
  {
    id: "mid18-m3", skill: "draw", type: "mcq",
    stem: "This code is meant to copy the second row of the level into row.",
    code: `List<string> level = new List<string>();
level.Add("#..#");
level.Add("#$.#");
string row = "";
for (int x = 0; x < level[1].Length; x++)
{
    row = level[1][x];
}
Console.WriteLine(row);`,
    question: "What happens?",
    choices: [
      "It does not build: level[1][x] is a char, and row holds a string.",
      "It prints #, the last tile of the row.",
      "It prints #$.#, the whole second row.",
      "It crashes when it runs.",
    ],
    why: [
      "level[1][x] is one tile, a char. row is a string, and C# does not turn a char into a string on its own, so the build stops (CS0029). The line needs row = row + level[1][x];",
      "# is what row would hold if each pass replaced it, but the program never runs. The assignment does not build.",
      "#$.# is what row = row + level[1][x] would give. Without the row + the program does not build.",
      "x never goes past the end of the row. The program does not build, so it never runs.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `List<string> level = new List<string>();
level.Add("#..#");
level.Add("#$.#");
string row = "";
for (int x = 0; x < level[1].Length; x++)
{
    row = level[1][x];
}
Console.WriteLine(row);`, error: "CS0029" },
        { run: `List<string> level = new List<string>();
level.Add("#..#");
level.Add("#$.#");
string row = "";
for (int x = 0; x < level[1].Length; x++)
{
    row = row + level[1][x];
}
Console.WriteLine(row);`, out: "#$.#" },
      ],
    },
  },
  {
    id: "mid18-w1", skill: "wr-io", type: "wr",
    source: "2025 exam, Set 2, question 1",
    released: "2025s2-q1",
    labels: FILES,
    listI: QUEST_WORD,
    listII: QUEST_BRANCH,
    prompt: P_INVALID,
    rows: [
      {
        name: "A specific unexpected or invalid input",
        levels: [
          "Missing, no specific input, or a valid input like quests or accept ogre.",
          "Describes a kind of input (\"a typo\") without the exact text.",
          "An exact input the program does not expect: accept with no quest, Quests with a capital Q, or jump.",
        ],
      },
      {
        name: "What the program does after it",
        levels: [
          "Missing, or a behavior the code does not have (\"the game crashes\").",
          "\"It ignores it,\" with nothing about what is printed or kept.",
          "What really happens: for accept alone, SecondWord gives \"\", MyRecord adds nothing, and it prints Quests accepted: 2, the same as before. For Quests, \"Quests\" == \"quests\" is false, so it prints I don't know that command. Type help.",
        ],
      },
    ],
    model: "An unexpected input is accept, with no quest after it.\n\nFirstWord(command) is accept, so the first if runs. SecondWord(command) is \"\", because nothing was typed after accept. MyRecord checks quest != \"\", which is false, so nothing is added to log. The program prints Quests accepted: 2, the same number as before, so no empty quest ends up in the log and nothing crashes.",
    note: NOTE_INVALID,
    facts: "With accept typed, it prints Quests accepted: 2. With Quests typed, it prints I don't know that command. Type help. With accept dragon typed, it prints Quests accepted: 3, so a quest the program has never heard of is still added. With jump typed, it prints I don't know that command. Type help. On the quiz, and on the exam about your own code: give the feature's word with a capital letter, or a command with its second word left out, and say exactly what the program prints.",
    verify: {
      cases: [
        { run: questRun("accept"), out: "Quests accepted: 2" },
        { run: questRun("Quests"), out: "I don't know that command. Type help." },
        { run: questRun("accept dragon"), out: "Quests accepted: 3" },
        { run: questRun("jump"), out: "I don't know that command. Type help." },
        { run: questRun("quests"), out: "THE QUEST LOG: every quest the party has accepted\n1. ogre\n2. key" },
      ],
    },
  },
];

const form = (n) => items.filter((it) => it.id.startsWith(`mid${n}-`));

export default {
  items,
  forms: [
    { id: "mid14", name: "WR14 practice: Algorithm", items: form(14) },
    { id: "mid15", name: "WR15 practice: Calls and errors", items: form(15) },
    { id: "mid16", name: "WR16 practice: Lists", items: form(16) },
    { id: "mid17", name: "WR17 practice: Procedures and parameters", items: form(17) },
    { id: "mid18", name: "WR18 practice: Program design", items: form(18) },
  ],
};
