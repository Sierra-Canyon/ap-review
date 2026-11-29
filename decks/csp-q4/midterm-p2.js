// AP CSP · Midterm Practice 2 · 40 multiple choice and 4 written responses, in the shape of the real Midterm
// Numbers 1 to 10 are Conditionals and Booleans, 11 to 20 Lists and loops, 21 to 30 Procedures and parameters,
// 31 to 40 Errors and tracing. The same ideas as the Midterm at each number, in different functions, data, and bugs.
// Numbers 41 to 44 are the four written responses of the Midterm, about one printed feature that is in no review item or form: the Trophy Wall.
// Same item shape as decks/csp-q4/mocks-m2.js. Every block of code here is checked on .NET 10 by tools/verify.mjs.
// An item's feedback ends (in facts) with one sentence on answering the same prompt on the Midterm.
// released: the released prompt, as year, set and part ("2024s1-2b", "2026-q1"); the field prompt already holds the prompt's text.

// ---------------------------------------------------------------- the released prompts, word for word
const P_FALSE = "Consider the first selection statement included in the Procedure section of your Personalized Project Reference. Identify the Boolean expression in this selection statement. Identify a specific value or set of values that will cause this expression to evaluate to false. Explain why the specified value(s) will cause the expression to evaluate to false.";
const P_BADCALL = "Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Another programmer is planning to use your procedure in a different program and wants to write some test cases to check whether it will work. Write a procedure call with specific argument(s) that your procedure will accept but will cause your procedure to behave incorrectly. Describe the incorrect behavior. Explain why the incorrect behavior occurs as a result of this call. If it is not possible for a call with accepted arguments to cause your procedure to behave incorrectly, explain why this is the case for your procedure.";
const P_GROWS = "Consider the list included in the List section of your Personalized Project Reference. Suppose another programmer adds several new elements to the end of the list. Explain how the code segment in part (ii) of the List section would need to be modified to account for the additional elements. If no changes to the code segment are necessary, explain why this is the case for your program.";
const P_PARAMS = "Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.";

const FILES = ["MyFeature.cs", "Program.cs"];

const NOTE_FALSE = "One point, earned or not, as on the exam: the Boolean expression of the first selection statement, a specific value or values that make it false, and why. Values that make it true, or no specific values, earn nothing.";
const NOTE_BADCALL = "One point, earned or not, as on the exam. The call needs specific arguments the procedure accepts, and the answer must say what goes wrong and why. A call that does not build earns nothing.";
const NOTE_GROWS = "One point, earned or not, as on the exam. \"No change is needed\" with no reason earns nothing, and so does a change that is not needed.";
const NOTE_PARAMS = "One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how the list manages complexity instead of the parameters.";

// ---------------------------------------------------------------- game functions the items print and run
const CLAMP = `int Clamp(int value, int low, int high)
{
    if (value < low) return low;
    else if (value > high) return high;
    else return value;
}`;
const ISALIVE = `bool IsAlive(int hp)
{
    return hp > 0;
}`;
const TILEAT = `char TileAt(List<string> level, int x, int y)
{
    if (y < 0 || y >= level.Count) return '#';
    if (x < 0 || x >= level[y].Length) return '#';
    return level[y][x];
}`;
const WORDS = `string FirstWord(string text)
{
    int space = text.IndexOf(' ');
    if (space == -1) return text;
    else return text.Substring(0, space);
}

string RestOfWords(string text)
{
    int space = text.IndexOf(' ');
    if (space == -1) return "";
    else return text.Substring(space + 1).Trim();
}`;
const FINDCHARACTER = `int FindCharacter(List<string> names, string name)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == name) return i;
    }
    return -1;
}`;

// ---------------------------------------------------------------- the multiple choice, in code the items print
const Q01 = `string WideTile(char tile)
{
    if (tile == '#') return "[]";
    else if (tile == '.') return "  ";
    else if (tile == 'M') return "}{";
    else if (tile == '$') return "<>";
    else if (tile == '+') return "||";
    else if (tile == '@') return "()";
    return "" + tile + tile;
}

Console.WriteLine("[" + WideTile('+') + "]");`;

const Q02 = `${CLAMP}

Console.WriteLine(Clamp(-2, -5, -1));`;

const Q03 = `${ISALIVE}

Console.WriteLine(IsAlive(1) + " " + IsAlive(0) + " " + IsAlive(-2));`;

const Q04 = `bool KeepPlaying(string command, bool anyAlive, bool escaped)
{
    if (command == "quit" || anyAlive == false || escaped)
    {
        return false;
    }
    return true;
}

Console.WriteLine(KeepPlaying("go", true, false) + " " + KeepPlaying("quit", true, false) + " " + KeepPlaying("go", true, true));`;

const Q05 = `bool WillDrink(int potions, int hp, bool inFight)
{
    return potions > 0 && (hp <= 3 || !inFight);
}`;

const Q06_CHAIN = `string verb = FirstWord(command);
if (command == "inv")
{
    Console.WriteLine("Inventory");
}
else if (verb == "drink" && CountItem(inventory, "potion") == 0)
{
    Console.WriteLine("You have no potions.");
}
else if (verb == "drink")
{
    Console.WriteLine("You drink a potion.");
}
else
{
    Console.WriteLine("I don't know that command.");
}`;
const Q06_RUN = `string FirstWord(string text)
{
    int space = text.IndexOf(' ');
    if (space == -1) return text;
    else return text.Substring(0, space);
}
int CountItem(List<string> inventory, string item)
{
    int count = 0;
    for (int i = 0; i < inventory.Count; i++)
    {
        if (inventory[i] == item) count = count + 1;
    }
    return count;
}
List<string> inventory = new List<string> { "arrow", "stone", "arrow" };
string command = "drink potion";
${Q06_CHAIN}`;

const Q07 = `int PowerBonus(int level)
{
    int bonus = 0;
    if (level >= 3) bonus = 1;
    if (level >= 6) bonus = 2;
    if (level >= 9) bonus = 3;
    return bonus;
}

Console.WriteLine(PowerBonus(7));`;

const Q08_FN = `string TurnType(int turn)
{
    if (turn % 6 == 0) return "boss";
    else if (turn % 3 == 0) return "rest";
    else if (turn % 2 == 0) return "fight";
    else return "walk";
}`;
const Q08 = `${Q08_FN}

Console.WriteLine(TurnType(12) + " " + TurnType(8));`;

const Q09_FN = `string RandomFoe()
{
    int roll = Roll(1, 12);
    if (roll == 12) return "Ogre";
    else if (roll >= 8) return "Bat";
    else if (roll >= 4) return "Grub";
    else return "nothing";
}`;
const Q09_RUN = `int Roll(int low, int high)
{
    return 8;
}

Console.WriteLine(RandomFoe());

${Q09_FN}`;

const Q10_FN = `int PickTarget(List<string> mNames, List<int> mHealth, string name)
{
    int m = FindCharacter(mNames, name);
    if (m == -1)
    {
        Console.WriteLine("No such monster.");
        return -1;
    }
    else if (mHealth[m] <= 0)
    {
        Console.WriteLine(name + " is already down.");
        return -1;
    }
    else
    {
        Console.WriteLine("You aim at the " + name + ".");
        return m;
    }
}`;
const Q10_RUN = `List<string> mNames = new List<string> { "Grub", "Bat", "Grub" };
List<int> mHealth = new List<int> { 0, 5, 3 };
int target = PickTarget(mNames, mHealth, "Grub");
Console.WriteLine(target);

${Q10_FN}

${FINDCHARACTER}`;

const Q11 = `List<int> health = new List<int>();
for (int i = 1; i <= 4; i++)
{
    health.Add(i * 3);
}
Console.WriteLine(health.Count + " " + health[1]);`;

const Q12 = `List<int> health = new List<int> { 4, 7, 8, 9, 5 };
Console.WriteLine(health[health.Count / 2]);`;

const Q13 = `int CountEven(List<int> attack)
{
    int count = 0;
    for (int i = 0; i < attack.Count; i++)
    {
        if (attack[i] % 2 == 0) count = count + 1;
    }
    return count;
}

List<int> attack = new List<int> { 4, 9, 2, 7, 6 };
Console.WriteLine(CountEven(attack));`;

const Q14 = `int MonsterAt(List<int> mX, List<int> mY, int x, int y)
{
    for (int i = 0; i < mX.Count; i++)
    {
        if (mX[i] == x && mY[i] == y) return i;
    }
    return -1;
}

List<int> mX = new List<int> { 3, 5, 7 };
List<int> mY = new List<int> { 1, 4, 1 };
Console.WriteLine(MonsterAt(mX, mY, 7, 1));`;

const Q15 = `List<int> power = new List<int> { 2, 3, 4, 2 };
int product = 1;
for (int i = 0; i < power.Count; i++)
{
    product = product * power[i];
}
Console.WriteLine(product);`;

const Q16 = `int WeakestAliveIndex(List<int> health)
{
    int weakest = -1;
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] > 0)
        {
            if (weakest == -1 || health[i] < health[weakest])
            {
                weakest = i;
            }
        }
    }
    return weakest;
}

List<int> health = new List<int> { 0, 7, 3, 0, 5 };
Console.WriteLine(WeakestAliveIndex(health));`;

const LEVEL_17 = `List<string> level = new List<string>();
level.Add("########");
level.Add("#@..M..#");
level.Add("#.$##..#");
level.Add("#...N+.#");
level.Add("########");`;
const Q17 = `${TILEAT}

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

${LEVEL_17}
Console.WriteLine(FindTileX(level, '+'));`;

const Q18 = `List<string> level = new List<string>();
level.Add("######");
level.Add("#@.M.#");
level.Add("#.##.#");
level.Add("#$..+#");
string column = "";
for (int y = 0; y < level.Count; y++)
{
    column = column + level[y][3];
}
Console.WriteLine(column);`;

const Q19 = `bool RemoveItem(List<string> inventory, string item)
{
    for (int i = 0; i < inventory.Count; i++)
    {
        if (inventory[i] == item)
        {
            inventory.RemoveAt(i);
            return true;
        }
    }
    return false;
}

List<string> inventory = new List<string> { "gold", "arrow", "gold", "stone" };
RemoveItem(inventory, "gold");
Console.WriteLine(inventory[0] + " " + inventory[1]);`;

const Q20 = `List<string> inventory = new List<string> { "stone", "stone", "arrow", "stone" };
for (int i = 0; i < inventory.Count; i++)
{
    if (inventory[i] == "stone")
    {
        inventory.RemoveAt(i);
        i = i - 1;
    }
}
Console.WriteLine(inventory.Count + " " + inventory[0]);`;

const Q21 = `int Double(int n)
{
    n = n * 2;
    return n;
}

int power = 4;
int result = Double(power);
Console.WriteLine(power + " " + result);`;

const Q22 = `void DropFirst(List<string> items)
{
    items.RemoveAt(0);
}

List<string> inventory = new List<string> { "arrow", "stone", "map" };
DropFirst(inventory);
DropFirst(inventory);
Console.WriteLine(inventory.Count + " " + inventory[0]);`;

const Q23_FN = `int Score(int kills, int turns)
{
    return kills * 10 - turns;
}`;
const Q23_RUN = `${Q23_FN}

Console.WriteLine(Score(12, 3));`;

const Q24 = `string Describe(int hp)
{
    if (hp > 5) return "healthy";
    return "hurt";
}

Describe(9);
Console.WriteLine("Rook is " + Describe(2));`;

const Q25 = `int AddUp(List<int> gold)
{
    int total = 0;
    for (int i = 0; i < gold.Count; i++)
    {
        total = total + gold[i];
    }
    return total;
}

List<int> gold = new List<int> { 4, 1, 5 };
int total = 100;
AddUp(gold);
Console.WriteLine(total);`;

const HEALTHBAR = `string HealthBar(string name, int hp, int maxHp)
{
    string bar = "";
    for (int i = 0; i < maxHp; i++)
    {
        if (i < hp) bar = bar + "#";
        else bar = bar + "-";
    }
    return $"{name,-8} [{bar}] {hp}/{maxHp}";
}`;

const Q27 = `${CLAMP}

int health = 14;
int mana = 3;
int speed = 0;
health = Clamp(health, 0, 10);
mana = Clamp(mana, 0, 6);
speed = Clamp(speed, 1, 4);
Console.WriteLine(health + " " + mana + " " + speed);`;

const Q28 = `int Damage(int attackPower, int defense)
{
    int dealt = attackPower - defense;
    if (dealt < 1) dealt = 1;
    return dealt;
}

Console.WriteLine(Damage(Damage(10, 4), 2));`;

const Q29 = `${WORDS}

string Tail(string text)
{
    return RestOfWords(RestOfWords(text));
}

Console.WriteLine(Tail("take big iron sword"));`;

const COUNTINCOLUMN = `int CountInColumn(List<string> level, int x, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        if (level[y][x] == tile)
        {
            count = count + 1;
        }
    }
    return count;
}`;
const Q30_RUN = `List<string> level = new List<string> { "#M#", "#.#", "#M#" };
Console.WriteLine(CountInColumn(level, 1));

${COUNTINCOLUMN}`;

const Q31 = `List<int> health = new List<int> { 6, 4, 9 };
Console.WriteLine(health[health.Count - 4]);`;

const Q32 = `${ISALIVE}

int NextAliveIndex(List<int> health)
{
    for (int i = 1; i < health.Count; i++)
    {
        if (IsAlive(health[i])) return i;
    }
    return -1;
}

List<int> health = new List<int> { 5, 0, 3 };
Console.WriteLine(NextAliveIndex(health));`;

const Q33_FN = `int TotalAttack(List<int> attack)
{
    int total = 0;
    for (int i = 0; i < attack.Count; i++)
    {
        total = total + attack[i];
    }
}`;
const Q33_RUN = `List<int> attack = new List<int> { 4, 3, 5 };
Console.WriteLine(TotalAttack(attack));

${Q33_FN}`;

const Q34_FN = `string TorchBar(int lit, int total)
{
    string bar = "";
    for (int i = 0; i < total; i++)
    {
        if (i >= total - lit) bar = bar + "o";
        else bar = bar + "x";
    }
    return bar;
}`;
const Q34_RUN = `Console.WriteLine(TorchBar(2, 5));

${Q34_FN}`;

const Q35_FN = `int CountEither(List<string> level, char a, char b)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == a || level[y][x] == b)
            {
                count = count + 1;
            }
        }
    }
    return count;
}`;
const Q35_CALL = `List<string> level = new List<string>();
level.Add("M.$");
level.Add("#$..M");
level.Add(".M");
int n = CountEither(level, '$', 'M');`;
const Q35_RUN = `int runs = 0;
List<string> level = new List<string>();
level.Add("M.$");
level.Add("#$..M");
level.Add(".M");
int n = 0;
for (int y = 0; y < level.Count; y++)
{
    for (int x = 0; x < level[y].Length; x++)
    {
        runs = runs + 1;
        if (level[y][x] == '$' || level[y][x] == 'M')
        {
            n = n + 1;
        }
    }
}
Console.WriteLine(runs + " " + n + " " + CountEither(level, '$', 'M'));

${Q35_FN}`;

const Q36 = `List<string> mNames = new List<string> { "Bat", "Bat", "Grub", "Bat", "Bat" };
for (int i = 0; i < mNames.Count; i++)
{
    if (mNames[i] == "Bat")
    {
        mNames.RemoveAt(i);
    }
}`;
const Q36_RUN = `${Q36}
Console.WriteLine(string.Join(", ", mNames));`;

const Q37_FN = `bool AllAlive(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] < 0)
        {
            return false;
        }
    }
    return true;
}`;
const Q37_RUN = `bool AllAliveOk(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] <= 0)
        {
            return false;
        }
    }
    return true;
}
void Show(List<int> health)
{
    Console.WriteLine(AllAlive(health) + " " + AllAliveOk(health));
}
Show(new List<int> { 3, 0, 5 });
Show(new List<int> { 3, 4, 5 });
Show(new List<int> { -2, 4, 6 });
Show(new List<int>());

${Q37_FN}`;

const Q38 = `${CLAMP}

int Burn(int turn)
{
    if (turn % 2 == 0) return 2;
    else return 1;
}

int fuel = 8;
for (int turn = 1; turn <= 6; turn++)
{
    fuel = Clamp(fuel - Burn(turn), 0, 10);
}
Console.WriteLine(fuel);`;

const Q39 = `${TILEAT}

List<string> level = new List<string>();
level.Add("#.....#");
level.Add("#@.#");
level.Add("#.....#");
Console.WriteLine(TileAt(level, 5, 1));`;

const Q40_FN = `int WeakestIndex(List<int> health)
{
    if (health.Count == 0)
    {
        return -1;
    }
    int weakest = 0;
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] < health[i - 1])
        {
            weakest = i;
        }
    }
    return weakest;
}`;
const Q40_RUN = `List<int> health = new List<int> { 7, 3, 9, 5 };
Console.WriteLine(WeakestIndex(health));

${Q40_FN}`;

// ---------------------------------------------------------------- the Trophy Wall (41 to 44)
const WALL_REPORT = `string WallReport(List<string> wall, string kind, int most)
{
    if (wall.Count == 0 || most < 1)
    {
        return "The wall is bare.";
    }
    string report = "";
    int shown = 0;
    for (int i = wall.Count - 1; i >= 0; i--)
    {
        if (shown < most && (kind == "" || wall[i] == kind))
        {
            shown = shown + 1;
            report = report + shown + ". " + wall[i] + "\\n";
        }
    }
    return report + "Newest first: " + shown + " of " + wall.Count;
}`;
const TROPHY_FOR = `string TrophyFor(string monster)
{
    if (monster == "Grub") return "tooth";
    else if (monster == "Bat") return "wing";
    else if (monster == "Ogre") return "club";
    else return "bone";
}`;
const WALL_FILE = `// Procedure (i)
${WALL_REPORT}

// Used to fill the list in List (i)
${TROPHY_FOR}

// List (ii): the for loop in WallReport that goes over wall.`;
const WALL_NEW = `List<string> trophies = new List<string>();`;
const WALL_FILL = `if (!IsAlive(mHealth[m]))
{
    trophies.Add(TrophyFor(mNames[m]));
}`;
const WALL_CALL = `Console.WriteLine(WallReport(trophies, SecondWord(command), 4));`;
const WALL_PROGRAM = `// List (i): trophies, made in Program.cs
${WALL_NEW}

// ... and filled in the fight, when a monster's health reaches 0
${WALL_FILL}

// Procedure (ii), where command is what the player typed
${WALL_CALL}`;

const WALL_STANDINS = `string SecondWord(string command)
{
    string[] words = command.Split(' ');
    if (words.Length < 2) return "";
    return words[1];
}
${ISALIVE}`;
// The printed code, in the order the game runs it, after fights with Grub, Bat, Grub and Ogre (and more, if more are given).
const wallRun = (monsters, command, tail = "") => `${WALL_STANDINS}
List<string> mNames = new List<string> { ${monsters.map((m) => `"${m}"`).join(", ")} };
List<int> mHealth = new List<int> { ${monsters.map(() => "0").join(", ")} };
${WALL_NEW}
for (int m = 0; m < mNames.Count; m++)
{
${WALL_FILL}
}
string command = "${command}";
${WALL_CALL}
${tail}
${WALL_REPORT}
${TROPHY_FOR}`;
const FOUR = ["Grub", "Bat", "Grub", "Ogre"];
// wall = tooth, wing, tooth, club
const callRun = (monsters, call) => `${WALL_STANDINS}
List<string> mNames = new List<string> { ${monsters.map((m) => `"${m}"`).join(", ")} };
List<int> mHealth = new List<int> { ${monsters.map(() => "0").join(", ")} };
${WALL_NEW}
for (int m = 0; m < mNames.Count; m++)
{
${WALL_FILL}
}
${call}
${WALL_REPORT}
${TROPHY_FOR}`;

const items = [
  // ================================================================ 1 to 10: Conditionals and Booleans
  {
    id: "pm2-01", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: `This function is in the game.`,
    code: Q01,
    question: `What is printed?`,
    choices: [`[||]`, `[++]`, `[()]`, `[<>]`],
    why: [
      `'+' matches the fifth test, so WideTile returns "||". The line adds the brackets around it.`,
      `"++" is what the last line gives, for a tile that has no test of its own. '+' has one, the fifth.`,
      `"()" is the result for '@', the sixth test. The tile here is '+'.`,
      `"<>" is the result for '$', the fourth test. The tile here is '+'.`,
    ],
    answer: 0,
    verify: { out: "[||]" },
  },
  {
    id: "pm2-02", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: `This function is in the game.`,
    code: Q02,
    question: `What is printed?`,
    choices: [`-2`, `-1`, `-5`, `0`],
    why: [
      `-2 is not below the low end, -5, and it is not above the high end, -1. Neither test is true, so Clamp returns value itself.`,
      `-1 is the high end. It is returned only when value is above -1, and -2 is not.`,
      `-5 is the low end. It is returned only when value is below -5, and -2 is not.`,
      `Nothing in Clamp returns 0 here. A negative number is not changed to 0 unless 0 is the low or high end.`,
    ],
    answer: 0,
    verify: { out: "-2" },
  },
  {
    id: "pm2-03", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: `This function is in the game.`,
    code: Q03,
    question: `What is printed?`,
    choices: [`True False False`, `True True False`, `False False False`, `True False True`],
    why: [
      `The test is hp > 0. 1 is above 0, so the first call gives True. 0 is not above 0, so False. -2 is not above 0, so False.`,
      `True True False counts 0 as alive. The test is hp > 0, not hp >= 0, so 0 gives False.`,
      `False False False has the first call wrong. 1 is above 0, so IsAlive(1) is True.`,
      `True False True has the third call wrong. -2 is below 0, so it is not above 0 and IsAlive gives False.`,
    ],
    answer: 0,
    verify: { out: "True False False" },
  },
  {
    id: "pm2-04", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game.`,
    code: Q04,
    question: `What is printed?`,
    choices: [`True False False`, `True True False`, `False False False`, `True False True`],
    why: [
      `Call 1: none of the three parts is true, so it gets to return true. Call 2: command == "quit" is true, so it returns false. Call 3: escaped is true, so it returns false.`,
      `True True False has the second call wrong. A command of "quit" makes the first part true, so KeepPlaying returns false at once.`,
      `False False False has the first call wrong. "go" is not "quit", anyAlive is true, and escaped is false, so no part is true and the function returns true.`,
      `True False True has the third call wrong. escaped is true, and a single true part of an || is enough to make the whole expression true, so KeepPlaying returns false.`,
    ],
    answer: 0,
    verify: { out: "True False False" },
  },
  {
    id: "pm2-05", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: `The game drinks a potion for the leader when WillDrink returns true. Which call returns true?`,
    code: Q05,
    question: `Which call returns true?`,
    mono: true,
    choices: [`WillDrink(2, 8, false)`, `WillDrink(0, 2, true)`, `WillDrink(3, 12, true)`, `WillDrink(1, 4, true)`],
    why: [
      `potions > 0 is true. hp <= 3 is false, but !inFight is true, so the part in parentheses is true. true && true is true.`,
      `hp <= 3 is true, but potions > 0 is false. Both sides of the && must be true, so the result is false.`,
      `potions > 0 is true, but in the parentheses hp <= 3 is false, since 12 is above 3, and !inFight is false, since inFight is true. The result is false.`,
      `hp is 4, and 4 <= 3 is false. inFight is true, so !inFight is false too. The parentheses are false, and so is the result.`,
    ],
    answer: 0,
    verify: {
      run: `${Q05}

Console.WriteLine(WillDrink(2, 8, false));
Console.WriteLine(WillDrink(0, 2, true));
Console.WriteLine(WillDrink(3, 12, true));
Console.WriteLine(WillDrink(1, 4, true));`,
      out: "True\nFalse\nFalse\nFalse",
    },
  },
  {
    id: "pm2-06", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: `This is part of the chain of commands in Program.cs, where command is what the player typed. FirstWord returns the first word of a text, and CountItem returns how many times an item is in the list. The inventory holds arrow, stone and arrow. The player types drink potion.`,
    code: Q06_CHAIN,
    question: `What is printed?`,
    choices: [`You have no potions.`, `You drink a potion.`, `Inventory`, `I don't know that command.`],
    why: [
      `verb is "drink", so the first test is false and the second is checked. verb == "drink" is true, and CountItem(inventory, "potion") is 0, so the second test is true and its line is printed.`,
      `That line belongs to the third test. The second test is true first, and the chain stops there.`,
      `That line is for the command inv. The player typed drink potion, which is not "inv".`,
      `That line is for the else. The command is not "inv", and the second test is already true, so the else is never reached.`,
    ],
    answer: 0,
    verify: { run: Q06_RUN, out: "You have no potions." },
  },
  {
    id: "pm2-07", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game.`,
    code: Q07,
    question: `What is printed?`,
    choices: [`2`, `3`, `1`, `0`],
    why: [
      `These are three separate if statements, not an else if chain. 7 >= 3 is true, so bonus becomes 1. 7 >= 6 is true, so bonus becomes 2. 7 >= 9 is false. The function returns 2.`,
      `3 adds the bonuses together. Each if sets bonus to a new value, so the last true one wins, and 7 is not at least 9.`,
      `1 stops after the first true test. These are separate ifs, so the second one also runs and sets bonus to 2.`,
      `0 is the value before any test runs. 7 >= 3 is true, so bonus changes.`,
    ],
    answer: 0,
    verify: { out: "2" },
  },
  {
    id: "pm2-08", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game.`,
    code: Q08,
    question: `What is printed?`,
    choices: [`boss fight`, `rest fight`, `boss walk`, `walk fight`],
    why: [
      `12 % 6 is 0, so the first test is true and TurnType returns "boss". 8 % 6 is 2 and 8 % 3 is 2, but 8 % 2 is 0, so it returns "fight".`,
      `rest fight has the first call wrong. 12 % 3 is also 0, but the % 6 test comes first and is true, so the chain stops at "boss".`,
      `boss walk has the second call wrong. 8 is even, so 8 % 2 == 0 is true and the result is "fight".`,
      `walk fight has the first call wrong. "walk" is only for turns that pass every test, and 12 passes the first one.`,
    ],
    answer: 0,
    verify: { out: "boss fight" },
  },
  {
    id: "pm2-09", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: `This function is in the game. Suppose Roll(1, 12) returns 8.`,
    code: Q09_FN,
    question: `What does RandomFoe() return?`,
    choices: [`"Bat"`, `"Grub"`, `"Ogre"`, `"nothing"`],
    why: [
      `roll is 8. roll == 12 is false, and roll >= 8 is true, so RandomFoe returns "Bat".`,
      `"Grub" is for rolls of 4 through 7. A roll of 8 is caught by the earlier test, roll >= 8.`,
      `"Ogre" is only for a roll of exactly 12. The test is roll == 12, and the roll is 8.`,
      `"nothing" is only for rolls below 4. 8 is not below 4.`,
    ],
    answer: 0,
    verify: { run: Q09_RUN, out: "Bat" },
  },
  {
    id: "pm2-10", skill: "byhand", type: "mcq", difficulty: "difficult",
    stem: `This function is in the game. FindCharacter returns the index of the first name that matches, or -1. The monsters are Grub, Bat and Grub, in that order, and mHealth holds 0, 5 and 3.`,
    code: Q10_FN,
    question: `What does PickTarget(mNames, mHealth, "Grub") print, and what does it return?`,
    choices: [
      `It prints Grub is already down. and returns -1.`,
      `It prints You aim at the Grub. and returns index 2.`,
      `It prints You aim at the Grub. and returns index 0.`,
      `It prints Grub is already down. and returns index 0.`,
    ],
    why: [
      `FindCharacter stops at the first Grub, index 0. mHealth[0] is 0, so the second branch runs, even though the other Grub is alive.`,
      `That would need PickTarget to look for a living Grub. FindCharacter returns the first match, index 0, and does not check health.`,
      `Index 0 is the first match, but its health is 0 and the second branch prints the other line. The return would be -1.`,
      `The right line, but the wrong return. The branch that prints it returns -1, not the index of the Grub.`,
    ],
    answer: 0,
    verify: { run: Q10_RUN, out: "Grub is already down.\n-1" },
  },

  // ================================================================ 11 to 20: Lists and loops
  {
    id: "pm2-11", skill: "index", type: "mcq", difficulty: "easy",
    stem: `Consider the following code segment.`,
    code: Q11,
    question: `What is printed?`,
    choices: [`4 6`, `4 3`, `3 6`, `4 9`],
    why: [
      `The loop runs for i = 1, 2, 3 and 4, so it adds 3, 6, 9 and 12. Count is 4, and health[1] is the second item, 6.`,
      `4 3 reads health[1] as the first item. Index 0 is the first item, so index 1 is 6.`,
      `3 6 gets Count wrong. i <= 4 includes 4, so the loop runs four times, not three.`,
      `4 9 reads health[1] as the third item. The third item is at index 2.`,
    ],
    answer: 0,
    verify: { out: "4 6" },
  },
  {
    id: "pm2-12", skill: "index", type: "mcq", difficulty: "moderate",
    stem: `Consider the following code segment.`,
    code: Q12,
    question: `What is printed?`,
    choices: [`8`, `9`, `7`, `2`],
    why: [
      `Count is 5, and 5 / 2 is 2, because whole number division drops the .5. health[2] is the third item, 8.`,
      `9 is health[3]. That would be the answer if 5 / 2 rounded up to 3, and it does not.`,
      `7 is health[1]. The index is Count / 2, which is 2.`,
      `2 is the index, not the item at that index. The line prints health[2].`,
    ],
    answer: 0,
    verify: { out: "8" },
  },
  {
    id: "pm2-13", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: `This function counts the items in a list that pass a test.`,
    code: Q13,
    question: `What is printed?`,
    choices: [`3`, `2`, `5`, `12`],
    why: [
      `The even values are 4, 2 and 6. Each one makes the test true, so count goes up three times.`,
      `2 counts the odd values, 9 and 7. The test counts the items where the remainder is 0, which are the even ones.`,
      `5 counts every item. count goes up only when the test is true.`,
      `12 is the sum of the even values. The function adds 1 for each one, not the value.`,
    ],
    answer: 0,
    verify: { out: "3" },
  },
  {
    id: "pm2-14", skill: "listloop", type: "mcq", difficulty: "easy",
    stem: `This function is in the game. mX and mY hold the x and y of each monster, and the same index is the same monster.`,
    code: Q14,
    question: `What is printed?`,
    choices: [`2`, `0`, `7`, `-1`],
    why: [
      `i = 2 is the first index where mX[i] is 7 and mY[i] is 1. The function returns the index, 2.`,
      `Index 0 has the right y, 1, but its x is 3. Both parts of the && must be true.`,
      `7 is the x of the monster. MonsterAt returns an index, not a position.`,
      `-1 is returned only when no monster is at that spot. The monster at index 2 is there.`,
    ],
    answer: 0,
    verify: { out: "2" },
  },
  {
    id: "pm2-15", skill: "totals", type: "mcq", difficulty: "moderate",
    stem: `Consider the following code segment.`,
    code: Q15,
    question: `What is printed?`,
    choices: [`48`, `11`, `24`, `0`],
    why: [
      `product starts at 1. The loop multiplies it by 2, 3, 4 and 2, which gives 2, 6, 24 and 48.`,
      `11 is the sum of the items. The loop multiplies them.`,
      `24 stops before the last item. The loop visits all four, so the last 2 doubles it to 48.`,
      `0 would be the result if product started at 0. It starts at 1, so the products are not wiped out.`,
    ],
    answer: 0,
    verify: { out: "48" },
  },
  {
    id: "pm2-16", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: `This function is in the game. It gives the index of the weakest character who is still alive.`,
    code: Q16,
    question: `What is printed?`,
    choices: [`2`, `3`, `0`, `-1`],
    why: [
      `The 0 values are skipped, because the first test needs health above 0. weakest becomes 1 for the 7, then 2 for the 3. The 5 is not lower than 3, so the function returns 2.`,
      `3 is the lowest health among the living, not its index. The function returns an index.`,
      `0 is the character with the least health, but that character has no health left and is skipped by the first test.`,
      `-1 is returned only when nobody is alive. Three characters are.`,
    ],
    answer: 0,
    verify: { out: "2" },
  },
  {
    id: "pm2-17", skill: "grid", type: "mcq", difficulty: "easy",
    stem: `These functions are in the game. FindTileX returns the x of the first tile that matches, going row by row, or -1. level is built below.`,
    code: Q17,
    question: `What is printed?`,
    choices: [`5`, `3`, `4`, `6`],
    why: [
      `The + is in row 3, "#...N+.#", at index 5. FindTileX returns the x, which is the index within the row.`,
      `3 is the y, the row the + is in. FindTileX returns the column.`,
      `4 is the x of the N next to the +. The + is one place further right.`,
      `6 counts from 1. Indexes in a row start at 0, so the + is at 5.`,
    ],
    answer: 0,
    verify: { out: "5" },
  },
  {
    id: "pm2-18", skill: "grid", type: "mcq", difficulty: "moderate",
    stem: `Consider the following code segment.`,
    code: Q18,
    question: `What is printed?`,
    choices: [`#M#.`, `#.#.`, `#$..`, `#@.M`],
    why: [
      `The loop reads the character at index 3 of each row, from the top down. The four rows give #, M, # and a dot.`,
      `#.#. is column 2, one to the left. Counting starts at 0, so column 3 is the fourth character of each row.`,
      `#$.. swaps row and column. The code reads level[y][3], so y picks the row and 3 picks the column.`,
      `#@.M is the first four characters of row 1. The loop takes one character from each row.`,
    ],
    answer: 0,
    verify: { out: "#M#." },
  },
  {
    id: "pm2-19", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game.`,
    code: Q19,
    question: `What is printed?`,
    choices: [`arrow gold`, `gold arrow`, `arrow stone`, `gold stone`],
    why: [
      `RemoveItem removes only the first gold, at index 0, and returns. The list is now arrow, gold, stone, so index 0 is arrow and index 1 is gold.`,
      `gold arrow is the list before the call. RemoveItem removed the first gold, so everything moved down one place.`,
      `arrow stone removes both golds. RemoveItem returns right after the first one it removes.`,
      `gold stone removes the arrow. The function removes the first item that matches "gold", not the item next to it.`,
    ],
    answer: 0,
    verify: { out: "arrow gold" },
  },
  {
    id: "pm2-20", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: `This code is meant to remove every stone from the inventory.`,
    code: Q20,
    question: `What is printed?`,
    choices: [`1 arrow`, `2 stone`, `2 arrow`, `4 stone`],
    why: [
      `Each removal moves the next item down, so the loop steps back with i = i - 1 and looks at that place again. All three stones are removed, and the arrow is left.`,
      `2 stone is what the loop gives without the i = i - 1 line, when a stone right after another stone is skipped. This loop looks again at the same place.`,
      `2 arrow removes only two of the three stones. The last stone is removed when i reaches the end of the list.`,
      `4 stone means nothing was removed. The test is true for three items.`,
    ],
    answer: 0,
    verify: { out: "1 arrow" },
  },
  // ================================================================ 21 to 30: Procedures and parameters
  {
    id: "pm2-21", skill: "rewrite", type: "mcq", difficulty: "easy",
    stem: `This function is in the game.`,
    code: Q21,
    question: `What is printed?`,
    choices: [`4 8`, `8 8`, `4 4`, `8 4`],
    why: [
      `Double gets a copy of power. It changes its own n to 8 and returns 8. power stays 4, and result is 8.`,
      `8 8 treats the change to n as a change to power. A number is copied into the parameter, so power stays 4.`,
      `4 4 forgets that result was set to what Double returned. result is 8.`,
      `8 4 swaps the two values. power is still 4, and result is the returned 8.`,
    ],
    answer: 0,
    verify: { out: "4 8" },
  },
  {
    id: "pm2-22", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game.`,
    code: Q22,
    question: `What is printed?`,
    choices: [`1 map`, `3 arrow`, `2 stone`, `1 arrow`],
    why: [
      `A list is shared with the function, so RemoveAt changes the real inventory. Two calls remove arrow and then stone. One item is left, the map.`,
      `3 arrow treats the list as a copy. The function changes the real list, even though nothing is returned.`,
      `2 stone counts only the first call. DropFirst runs twice, and each call removes an item.`,
      `1 arrow has the right Count, but the arrow is the first item that was removed. The item left is the map.`,
    ],
    answer: 0,
    verify: { out: "1 map" },
  },
  {
    id: "pm2-23", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game. The programmer meant Score(3, 12) but wrote Score(12, 3).`,
    code: Q23_FN,
    question: `What does the call Score(12, 3) return?`,
    choices: [`117`, `18`, `-9`, `-117`],
    why: [
      `The arguments go in order, so kills is 12 and turns is 3. 12 * 10 - 3 is 117.`,
      `18 is the answer to the call the programmer meant, Score(3, 12). The call as written puts 12 in kills.`,
      `-9 is 3 - 12. The function multiplies kills by 10 before it subtracts turns.`,
      `-117 takes the product away from turns, 3 - 12 * 10. The function takes turns away from the product.`,
    ],
    answer: 0,
    verify: { run: Q23_RUN, out: "117" },
  },
  {
    id: "pm2-24", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game.`,
    code: Q24,
    question: `What is printed?`,
    choices: [`Rook is hurt`, `healthy, then Rook is hurt`, `Rook is healthy`, `It does not build.`],
    why: [
      `Describe(9) returns "healthy", but nothing prints it. The returned value is thrown away. The last line prints Rook is, then Describe(2), which is "hurt".`,
      `A function that returns a string does not print it. The first call returns "healthy" and the program does nothing with it.`,
      `Rook is healthy uses the first call. The last line calls Describe(2), and 2 is not above 5.`,
      `A call whose returned value is not used still builds. The value is simply ignored.`,
    ],
    answer: 0,
    verify: { out: "Rook is hurt" },
  },
  {
    id: "pm2-25", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game. Program.cs sets its own total to 100 before the call.`,
    code: Q25,
    question: `What is printed?`,
    choices: [`100`, `10`, `0`, `110`],
    why: [
      `The total inside AddUp is a different variable from the total in Program.cs. AddUp returns 10, and the call does nothing with it. The line prints the Program.cs total, 100.`,
      `10 is what AddUp returns. The returned value is not stored, and the line prints the other variable named total.`,
      `0 is where the total inside AddUp starts. That variable exists only inside the function.`,
      `110 adds the two. The function does not change the total in Program.cs.`,
    ],
    answer: 0,
    verify: { out: "100" },
  },
  {
    id: "pm2-26", skill: "rewrite", type: "mcq", difficulty: "easy",
    stem: `This function header is in the game.`,
    code: `string HealthBar(string name, int hp, int maxHp)`,
    question: `Which line prints the bar for Mote, who has 5 health out of 8?`,
    mono: true,
    choices: [
      `Console.WriteLine(HealthBar("Mote", 5, 8));`,
      `Console.WriteLine(HealthBar("Mote", 8, 5));`,
      `Console.WriteLine(HealthBar(Mote, 5, 8));`,
      `Console.WriteLine(HealthBar(5, 8, "Mote"));`,
    ],
    why: [
      `The arguments match the parameters in order: the name as a string, then hp 5, then maxHp 8.`,
      `The two numbers are swapped. hp would be 8 and maxHp 5, so the bar would be wrong.`,
      `Mote without quotes is a variable name, and there is no variable called Mote. The line does not build.`,
      `The arguments are out of order. A number cannot go in the string parameter, so the line does not build.`,
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `Console.WriteLine(HealthBar("Mote", 5, 8));\n\n${HEALTHBAR}`, out: "Mote     [#####---] 5/8" },
        { run: `Console.WriteLine(HealthBar("Mote", 8, 5));\n\n${HEALTHBAR}`, out: "Mote     [#####] 8/5" },
        { run: `Console.WriteLine(HealthBar(Mote, 5, 8));\n\n${HEALTHBAR}`, error: "CS0103" },
        { run: `Console.WriteLine(HealthBar(5, 8, "Mote"));\n\n${HEALTHBAR}`, error: "CS1503" },
      ],
    },
  },
  {
    id: "pm2-27", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `Clamp is in the game. Program.cs uses it like this.`,
    code: Q27,
    question: `Which is the best explanation of how the parameters low and high manage complexity?`,
    choices: [
      `One Clamp works for any range, so the game does not need a separate function for health, for mana, and for speed.`,
      `They make Clamp run faster, because the computer can skip the work whenever low and high are small numbers.`,
      `They let Clamp change the variable that is passed in, so the calling code does not need to store the answer.`,
      `They fix the range of every value in the game at 0 to 10, so Program.cs never has to check a number or call Clamp again.`,
    ],
    why: [
      `low and high let each call say its own range. One procedure serves health, mana and speed, instead of one near copy for each.`,
      `Parameters do not change how fast code runs. They let one procedure be used with different values.`,
      `Clamp gets copies of its arguments and returns an answer. That is why each call is stored, as in health = Clamp(health, 0, 10).`,
      `The ranges are not fixed. The three calls use 0 to 10, 0 to 6 and 1 to 4.`,
    ],
    answer: 0,
    verify: { out: "10 3 1" },
  },
  {
    id: "pm2-28", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game.`,
    code: Q28,
    question: `What is printed?`,
    choices: [`4`, `6`, `8`, `2`],
    why: [
      `The inner call runs first. Damage(10, 4) is 6. The outer call is Damage(6, 2), which is 4.`,
      `6 is only the inner call, Damage(10, 4). The outer call takes the 6 and uses it as the attack power.`,
      `8 is 10 - 2. The outer call does not get the 10, it gets the result of the inner call.`,
      `2 is the defense of the outer call. The function returns what is left of the attack power.`,
    ],
    answer: 0,
    verify: { out: "4" },
  },
  {
    id: "pm2-29", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `These functions are in the game.`,
    code: Q29,
    question: `What is printed?`,
    choices: [`iron sword`, `big iron sword`, `sword`, `iron`],
    why: [
      `The inner RestOfWords gives "big iron sword". The outer one takes the first word off that, which leaves "iron sword".`,
      `big iron sword is the result of only one RestOfWords. Tail calls it twice.`,
      `sword is only the last word. RestOfWords returns every word after the first, not just one.`,
      `iron is only the first word of what is left. RestOfWords returns all of the words after the first.`,
    ],
    answer: 0,
    verify: { out: "iron sword" },
  },
  {
    id: "pm2-30", skill: "rewrite", type: "mcq", difficulty: "easy",
    stem: `This function header is in the game.`,
    code: `int CountInColumn(List<string> level, int x, char tile)

// in Program.cs
int n = CountInColumn(level, 1);`,
    question: `What happens?`,
    choices: [
      `It does not build.`,
      `It prints 0, the default for a missing argument.`,
      `It crashes with an ArgumentOutOfRangeException.`,
      `It counts every tile in column 1.`,
    ],
    why: [
      `CountInColumn has three parameters and the call gives two. A call must give one argument for each parameter, so the program does not build.`,
      `A missing argument is not 0 or a default. The program never runs.`,
      `A crash happens while a program runs. This call is stopped before that, when the program is built.`,
      `A call with a missing argument does not mean any tile. The program does not build, so nothing is counted.`,
    ],
    answer: 0,
    verify: { run: Q30_RUN, error: "CS7036" },
  },

  // ================================================================ 31 to 40: Errors and tracing
  {
    id: "pm2-31", skill: "index", type: "mcq", difficulty: "moderate",
    stem: `Consider the following code segment.`,
    code: Q31,
    question: `What happens?`,
    choices: [
      `It crashes with an ArgumentOutOfRangeException.`,
      `It prints 9, the last item, because a negative index counts from the end.`,
      `It prints 6, because a negative index is treated as index 0.`,
      `It does not build, because the index is a negative number.`,
    ],
    why: [
      `Count is 3, so the index is 3 - 4, which is -1. A list has no item at index -1, so the program crashes while it runs.`,
      `Counting back from the end is not how a C# list works. Index -1 is not the last item, it is an error.`,
      `Nothing in the line gives index 0. The index is Count - 4, which is -1.`,
      `The line is valid code, so it builds. The problem appears when it runs, because the index is -1.`,
    ],
    answer: 0,
    verify: { crash: "ArgumentOutOfRangeException" },
  },
  {
    id: "pm2-32", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: `A programmer changes int i = 0 to int i = 1 in NextAliveIndex. IsAlive(hp) is hp > 0.`,
    code: Q32,
    question: `What is printed?`,
    choices: [`2`, `0`, `-1`, `5`],
    why: [
      `The loop now starts at index 1 and skips health[0], which is alive. health[1] is 0, so it keeps going and returns 2, the next alive index.`,
      `0 is the right answer, the first character that is alive. The loop no longer looks at index 0.`,
      `-1 is returned only when no one at index 1 or later is alive. health[2] is 3.`,
      `5 is the health at index 0. NextAliveIndex returns an index, and the loop never reads index 0 now.`,
    ],
    answer: 0,
    verify: { out: "2" },
  },
  {
    id: "pm2-33", skill: "listloop", type: "mcq", difficulty: "easy",
    stem: `A programmer deletes the last line of TotalAttack, the one that returns total.`,
    code: Q33_FN,
    question: `What happens?`,
    choices: [
      `It does not build.`,
      `It returns 0.`,
      `It returns the total anyway.`,
      `It crashes when the loop ends.`,
    ],
    why: [
      `TotalAttack says it returns an int, but now no line returns one. C# stops the program from building.`,
      `A function does not give 0 when a return is missing. The program is never built, so it never runs.`,
      `total is not returned unless a line says return. The variable alone does not give a value back.`,
      `The crash would be at run time. This error is found when the program is built.`,
    ],
    answer: 0,
    verify: { run: Q33_RUN, error: "CS0161" },
  },
  {
    id: "pm2-34", skill: "draw", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game.`,
    code: Q34_FN,
    question: `In TorchBar(2, 5), what is bar when the loop ends?`,
    choices: [`xxxoo`, `ooxxx`, `xxooo`, `oo`],
    why: [
      `total - lit is 3. For i = 0, 1 and 2 the test i >= 3 is false and an x is added. For i = 3 and 4 it is true and an o is added.`,
      `ooxxx has the letters in the wrong order. The loop adds one letter per pass, and the o letters come at the end.`,
      `xxooo has three o letters. The test is i >= 3, which is true only for i = 3 and 4, so there are two.`,
      `oo leaves out the x letters. The else branch adds an x on every pass where the test is false.`,
    ],
    answer: 0,
    verify: { run: Q34_RUN, out: "xxxoo" },
  },
  {
    id: "pm2-35", skill: "grid", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game. Its inner loop body runs once for every tile.`,
    code: `${Q35_FN}

${Q35_CALL}`,
    question: `How many times does the inner loop body run, and what is n?`,
    choices: [`10 and 5`, `3 and 5`, `10 and 3`, `9 and 5`],
    why: [
      `The rows are 3, 5 and 2 characters long, so the inner loop body runs 3 + 5 + 2, which is 10 times. The tiles are two $ and three M, so n is 5.`,
      `3 and 5 gives the number of rows for the inner count. The inner loop runs once for each character of each row.`,
      `10 and 3 counts only the M tiles. The test is true for a $ or an M, so n is 5.`,
      `9 would be right if every row had 3 characters. The rows have different lengths, and the loop uses level[y].Length for each.`,
    ],
    answer: 0,
    verify: { run: Q35_RUN, out: "10 5 5" },
  },
  {
    id: "pm2-36", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: `This code is meant to remove every Bat from the list.`,
    code: Q36,
    question: `What does mNames hold afterward?`,
    choices: [`Bat, Grub, Bat`, `Grub`, `Bat, Grub, Bat, Bat`, `Bat, Bat, Grub, Bat`],
    why: [
      `i = 0 removes a Bat, and the list becomes Bat, Grub, Bat, Bat. i = 1 is the Grub, so nothing happens. i = 2 removes a Bat, and the list is Bat, Grub, Bat. The loop then stops. The Bat that moved down to index 0 was never checked again.`,
      `Grub is what the code was meant to do. Items move down after a removal, so the loop skips some of the Bat items.`,
      `Bat, Grub, Bat, Bat removes only the first Bat. The loop removes a second one at i = 2.`,
      `Bat, Bat, Grub, Bat removes only the last Bat. The first Bat is removed at i = 0, and then a second one at i = 2.`,
    ],
    answer: 0,
    verify: { run: Q36_RUN, out: "Bat, Grub, Bat" },
  },
  {
    id: "pm2-37", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: `A programmer changes <= to < in AllAlive. A character is alive when health is above 0.`,
    code: Q37_FN,
    question: `Which test shows that AllAlive now gives a wrong answer? Each list shows what health holds.`,
    choices: [`3, 0, 5`, `3, 4, 5`, `-2, 4, 6`, `an empty list`],
    why: [
      `The 0 is a character with no health, so the answer should be false. The changed test is 0 < 0, which is false, so the function returns true. This test shows the bug.`,
      `Every item is above 0, so true is right, and the changed code also returns true. This test passes, so it cannot show the bug.`,
      `-2 is below 0, so both versions return false. The answer is right, so this test does not show the bug.`,
      `With no items the loop does not run, and both versions return true. The answer is right, so this test does not show the bug.`,
    ],
    answer: 0,
    verify: { run: Q37_RUN, out: "True False\nTrue True\nFalse False\nTrue True" },
  },
  {
    id: "pm2-38", skill: "walk", type: "mcq", difficulty: "difficult",
    stem: `These functions are in the game. Clamp keeps a value between low and high.`,
    code: Q38,
    question: `What is printed?`,
    choices: [`0`, `-1`, `1`, `2`],
    why: [
      `fuel goes 8, 7, 5, 4, 2 and 1 after turns 1 to 5. On turn 6, Burn is 2, and 1 - 2 is -1. Clamp raises it to the low end, 0.`,
      `-1 forgets the Clamp. fuel - Burn(turn) gives -1 on turn 6, but Clamp(-1, 0, 10) returns 0.`,
      `1 is the fuel after turn 5. The loop runs one more time, for turn 6.`,
      `2 is the fuel after turn 4. The loop runs through turn 6.`,
    ],
    answer: 0,
    verify: { out: "0" },
  },
  {
    id: "pm2-39", skill: "grid", type: "mcq", difficulty: "easy",
    stem: `This function is in the game. The middle row of this level is shorter than the other two.`,
    code: Q39,
    question: `What happens?`,
    choices: [
      `It prints #.`,
      `It prints a dot.`,
      `It crashes with an IndexOutOfRangeException.`,
      `It does not build.`,
    ],
    why: [
      `Row 1 has only 4 characters, so x = 5 is past its end. TileAt's second test is true and it returns '#' before reading the row.`,
      `A dot is what the other two rows have at x = 5. TileAt reads row 1, which ends at index 3.`,
      `A crash would come from reading level[1][5] directly. TileAt checks x against that row's length first.`,
      `All the arguments match the parameters, so the program builds.`,
    ],
    answer: 0,
    verify: { out: "#" },
  },
  {
    id: "pm2-40", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: `A programmer typed health[i - 1] where health[weakest] was meant. health holds 7, 3, 9 and 5, in that order.`,
    code: `${Q40_FN}

Console.WriteLine(WeakestIndex(health));`,
    question: `What is printed?`,
    choices: [`3`, `1`, `2`, `0`],
    why: [
      `The test now compares each item with the one before it. i = 1: 3 < 7, so weakest is 1. i = 2: 9 < 3 is false. i = 3: 5 < 9 is true, so weakest is 3. The function returns the last place where the list goes down.`,
      `1 is what the correct code returns, the index of the 3. The typed test compares neighbors, so the later drop to 5 moves weakest to 3.`,
      `2 is the index of the 9, which is never lower than the item before it.`,
      `0 is where weakest starts. It changes at i = 1, because 3 < 7.`,
    ],
    answer: 0,
    verify: { run: Q40_RUN, out: "3" },
  },
  // ================================================================ 41 to 44: the Trophy Wall
  {
    id: "pm2-41", skill: "wr-select", type: "wr",
    source: "2025 exam, Set 2, question 2(a)",
    released: "2025s2-2a",
    labels: FILES,
    listI: WALL_FILE,
    listII: WALL_PROGRAM,
    prompt: P_FALSE,
    rows: [
      {
        name: "The Boolean expression and values that make it false",
        levels: [
          "Missing, an expression from further down (shown < most), values that make it true (an empty wall, or most of 0), or no specific values.",
          "Names wall.Count == 0 || most < 1 but gives values for only one half, or no specific values.",
          "wall.Count == 0 || most < 1, with values that make both halves false, such as a wall holding one trophy and most 4, the value in Procedure (ii).",
        ],
      },
      {
        name: "Why those values make it false",
        levels: [
          "Missing, or a reason the code does not give.",
          "Explains one half only, or says \"because the wall is not bare\" with nothing about Count or most.",
          "A wall with one trophy has Count 1, so 1 == 0 is false. most is 4, so 4 < 1 is false. Both halves of the || are false, so the whole expression is false and the if is skipped.",
        ],
      },
    ],
    model: "The first selection statement is if (wall.Count == 0 || most < 1) in WallReport, so the Boolean expression is wall.Count == 0 || most < 1.\n\nIt is false when the wall holds one trophy, so wall.Count is 1, and most is 4. 1 == 0 is false, and 4 < 1 is false. An || is false only when both sides are false, and they are, so the expression is false. WallReport skips the return and goes on to the loop.",
    note: NOTE_FALSE,
    facts: "After fights with a Grub, a Bat, a Grub and an Ogre, the wall holds tooth, wing, tooth and club. With wall typed, the first if is skipped and the report is 1. club, 2. tooth, 3. wing, 4. tooth and Newest first: 4 of 4. With most of 0 the expression is true, and WallReport returns The wall is bare. even though four trophies hang there. On the midterm: copy the Boolean expression from the first if in the procedure, give a specific value for every variable in it, and say why each part is false. With an || both parts must be false, and with an && one false part is enough.",
    verify: {
      cases: [
        { run: wallRun(FOUR, "wall"), out: "1. club\n2. tooth\n3. wing\n4. tooth\nNewest first: 4 of 4" },
        { run: callRun(FOUR, `Console.WriteLine(WallReport(trophies, "", 0));`), out: "The wall is bare." },
        { run: callRun(["Grub"], `Console.WriteLine(WallReport(trophies, "", 4));`), out: "1. tooth\nNewest first: 1 of 1" },
      ],
    },
  },
  {
    id: "pm2-42", skill: "wr-calls", type: "wr",
    source: "2026 exam, question 2(b)",
    released: "2026-2b",
    labels: FILES,
    listI: WALL_FILE,
    listII: WALL_PROGRAM,
    prompt: P_BADCALL,
    rows: [
      {
        name: "A specific call the procedure accepts",
        levels: [
          "Missing, a call with no specific arguments (\"a kind that is not there\"), or a call that does not build (WallReport(trophies), with one argument).",
          "A call that builds, but one that WallReport handles correctly, like WallReport(trophies, \"tooth\", 2).",
          "A call with specific arguments that builds and runs, like WallReport(trophies, \"Tooth\", 4) or WallReport(trophies, \"\", 0).",
        ],
      },
      {
        name: "The incorrect behavior, and why it happens",
        levels: [
          "Missing, or a result the code does not give (\"it crashes\").",
          "Says the report would be wrong, without saying what it shows.",
          "What it shows and why: with teeth on the wall, \"Tooth\" gives Newest first: 0 of 4 and no trophies, because == is exact and no entry is \"Tooth\". (For most 0, it gives The wall is bare. with trophies hanging, because most < 1 is true.)",
        ],
      },
    ],
    model: "A call that WallReport accepts but gets wrong is WallReport(trophies, \"Tooth\", 4), with trophies holding tooth, wing, tooth and club. The arguments are a list, a string and an int, so it builds and runs.\n\nIt returns Newest first: 0 of 4, with no trophies listed, though two teeth hang on the wall. The loop compares wall[i] == kind, and == on strings is exact. \"Tooth\" with a capital T is not the same string as \"tooth\", so shown never goes up.",
    note: NOTE_BADCALL,
    facts: "With the wall holding tooth, wing, tooth and club, WallReport(trophies, \"Tooth\", 4) returns Newest first: 0 of 4, WallReport(trophies, \"tooth\", 4) lists both teeth and returns Newest first: 2 of 4, and WallReport(trophies, \"\", 0) returns The wall is bare. A plural like \"teeth\" gives the same 0 of 4. On the midterm: pick a call the procedure accepts, with the right types, that gives a wrong result. A capital letter, a plural, or a number the first if treats as empty all work. Then say what the call returns and which line causes it.",
    verify: {
      cases: [
        { run: callRun(FOUR, `Console.WriteLine(WallReport(trophies, "Tooth", 4));`), out: "Newest first: 0 of 4" },
        { run: callRun(FOUR, `Console.WriteLine(WallReport(trophies, "tooth", 4));`), out: "1. tooth\n2. tooth\nNewest first: 2 of 4" },
        { run: callRun(FOUR, `Console.WriteLine(WallReport(trophies, "", 0));`), out: "The wall is bare." },
        { run: callRun(FOUR, `Console.WriteLine(WallReport(trophies, "teeth", 4));`), out: "Newest first: 0 of 4" },
      ],
    },
  },
  {
    id: "pm2-43", skill: "wr-grows", type: "wr",
    source: "2025 exam, Set 1, question 2(c)",
    released: "2025s1-2c",
    labels: FILES,
    listI: WALL_FILE,
    listII: WALL_PROGRAM,
    prompt: P_GROWS,
    rows: [
      {
        name: "What List (ii) does with the new elements",
        levels: [
          "Missing, or says the loop must be changed (a new number, or a longer loop).",
          "\"No change is needed,\" with nothing about what happens to the new trophies.",
          "No change is needed: the loop goes over the new trophies too, and they are the first ones reported, since it starts at the end of the list.",
        ],
      },
      {
        name: "Why, from the code",
        levels: [
          "Missing, or a reason that is not about the loop.",
          "Vague: \"the loop goes through the whole list.\"",
          "The loop starts at wall.Count - 1 and counts down to 0. wall.Count is read each time WallReport runs, so with more trophies it starts at the new last one and reaches every trophy. wall.Count also counts them in the last line.",
        ],
      },
    ],
    model: "No change is needed to the for loop in WallReport. It starts at wall.Count - 1 and goes down to 0. wall.Count is the number of trophies in the list at the time WallReport runs, so after more trophies are added to the end, the loop starts at the new last one.\n\nThe new trophies are the first ones the loop reaches, so they are reported first, and the last line counts them in of wall.Count. The number most only limits how many are shown, and it is not part of the loop.",
    note: NOTE_GROWS,
    facts: "With the wall holding tooth, wing, tooth and club, and three more trophies added (wing, club, tooth), typing wall prints 1. tooth, 2. club, 3. wing, 4. club and Newest first: 4 of 7. The new trophies come first and the loop was not touched. On the midterm: find the number or condition that ends the loop. If it is the Count of the list, say that no change is needed because Count grows with the list, and say where the loop starts and ends. If it is a fixed number, say what the new number would be.",
    verify: {
      cases: [
        { run: wallRun(["Grub", "Bat", "Grub", "Ogre", "Bat", "Ogre", "Grub"], "wall"), out: "1. tooth\n2. club\n3. wing\n4. club\nNewest first: 4 of 7" },
        { run: wallRun(FOUR, "wall"), out: "1. club\n2. tooth\n3. wing\n4. tooth\nNewest first: 4 of 4" },
      ],
    },
  },
  {
    id: "pm2-44", skill: "wr-params", type: "wr",
    source: "2024 exam, Set 2, question 2(c)",
    released: "2024s2-2c",
    labels: FILES,
    listI: WALL_FILE,
    listII: WALL_PROGRAM,
    prompt: P_PARAMS,
    rows: [
      {
        name: "The parameters, from the procedure header",
        levels: [
          "Missing, or names the arguments (trophies, 4, SecondWord(command)), or a variable inside the procedure (report, shown, i).",
          "Names one or two of the three, or mixes a parameter with an argument.",
          "wall, kind and most, from the header WallReport(List<string> wall, string kind, int most). Naming one of them with a good explanation is enough for the point.",
        ],
      },
      {
        name: "How they use abstraction to manage complexity",
        levels: [
          "Missing, or only what a parameter is (\"it holds a value\").",
          "Says the parameters make the procedure flexible or reusable, with nothing about this program.",
          "kind lets one procedure show every trophy (\"\") or one kind (\"tooth\"), so there is no separate procedure for each kind. most lets the caller choose how many to show, and wall lets the same code work on whatever list is passed in.",
        ],
      },
    ],
    model: "The parameters of WallReport are wall, kind and most.\n\nkind manages complexity because one procedure can show every trophy, when kind is \"\", or only one kind, such as \"tooth\". Without it, the game would need a separate report procedure for each kind of trophy. most lets the caller choose how many trophies to show, and Procedure (ii) passes 4. wall lets the same code report on any list of trophies, so the loop does not need to name one list.",
    note: NOTE_PARAMS,
    facts: "WallReport(trophies, \"\", 4) lists all four trophies, newest first, and WallReport(trophies, \"tooth\", 4) lists only the two teeth. WallReport(trophies, \"\", 2) lists the two newest, club and tooth. One procedure gives all three reports, and only the arguments change. On the midterm: copy the parameter names from the header of the procedure, not the values from the call. Then pick one parameter and say what different values it lets the caller ask for, and what the program would need without it.",
    verify: {
      cases: [
        { run: callRun(FOUR, `Console.WriteLine(WallReport(trophies, "", 4));`), out: "1. club\n2. tooth\n3. wing\n4. tooth\nNewest first: 4 of 4" },
        { run: callRun(FOUR, `Console.WriteLine(WallReport(trophies, "tooth", 4));`), out: "1. tooth\n2. tooth\nNewest first: 2 of 4" },
        { run: callRun(FOUR, `Console.WriteLine(WallReport(trophies, "", 2));`), out: "1. club\n2. tooth\nNewest first: 2 of 4" },
      ],
    },
  },
];

export default {
  items,
  forms: [
    { id: "pm2", name: "Midterm Practice 2", items },
  ],
};
