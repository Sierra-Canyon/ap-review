// AP CSP · Midterm Practice 1 · a full practice form in the shape of the Midterm
// 40 multiple choice about the crawler game's code, with the same topic at each number as the real Midterm
// (1 to 10 Conditionals and Booleans, 11 to 20 Lists and loops, 21 to 30 Procedures and parameters,
// 31 to 40 Errors and tracing), then 4 written responses on one printed sample feature, the Forge Ledger.
// Every block of code here is checked on .NET 10 by tools/verify.mjs.
// An item's feedback (facts) ends with one sentence on answering the same prompt on the Midterm.
// released: the released prompt, as year, set and part ("2025s2-2a"); the field prompt already holds the prompt's text.

// ---------------------------------------------------------------- the released prompts and notes, word for word
const P_FALSE = "Consider the first selection statement included in the Procedure section of your Personalized Project Reference. Identify the Boolean expression in this selection statement. Identify a specific value or set of values that will cause this expression to evaluate to false. Explain why the specified value(s) will cause the expression to evaluate to false.";
const P_GROWS = "Consider the list included in the List section of your Personalized Project Reference. Suppose another programmer adds several new elements to the end of the list. Explain how the code segment in part (ii) of the List section would need to be modified to account for the additional elements. If no changes to the code segment are necessary, explain why this is the case for your program.";
const P_PARAMS = "Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.";
const P_BADCALL = "Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Another programmer is planning to use your procedure in a different program and wants to write some test cases to check whether it will work. Write a procedure call with specific argument(s) that your procedure will accept but will cause your procedure to behave incorrectly. Describe the incorrect behavior. Explain why the incorrect behavior occurs as a result of this call. If it is not possible for a call with accepted arguments to cause your procedure to behave incorrectly, explain why this is the case for your procedure.";
const NOTE_FALSE = "One point, earned or not, as on the exam: the Boolean expression of the first selection statement, a specific value that makes it false, and why. A value that makes it true, or no specific value, earns nothing.";
const NOTE_GROWS = "One point, earned or not, as on the exam. \"No change is needed\" with no reason earns nothing, and so does a change that is not needed.";
const NOTE_PARAMS = "One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how the list manages complexity instead of the parameters.";
const NOTE_BADCALL = "One point, earned or not, as on the exam. The call needs specific arguments the procedure accepts, and the answer must say what goes wrong and why. A call that does not build earns nothing.";

const PROC = ["Procedure (i)", "Procedure (ii)"];

// ---------------------------------------------------------------- helpers for the checks
// A copy of code with one piece changed, to prove what a wrong choice would give.
const rep = (code, from, to) => {
  if (!code.includes(from)) throw new Error("rep: not found: " + from);
  return code.replace(from, to);
};

// ---------------------------------------------------------------- game functions the items show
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
const HEAL = `int Heal(int hp)
{
    return hp + 3;
}`;
const STEPX = `int StepX(string command)
{
    if (command == "a") return -1;
    else if (command == "d") return 1;
    else return 0;
}`;

// ---------------------------------------------------------------- the code of a few items that checks reuse
const HUNGER = `string Hunger(int food)
{
    if (food >= 8) return "full";
    else if (food >= 4) return "fine";
    else return "hungry";
}

Console.WriteLine(Hunger(4));`;

const COURAGE = `string Courage(int hp, int maxHp)
{
    if (hp * 4 > maxHp * 3) return "fierce";
    else if (hp * 2 > maxHp) return "calm";
    else return "afraid";
}

Console.WriteLine(Courage(6, 8));`;


const CRYPT = `List<string> level = new List<string>();
level.Add("#######");
level.Add("#.M.$.#");
level.Add("#.#M#.#");
level.Add("#@...M#");
level.Add("#######");`;

const BUY = `int BuyItem(List<string> inventory, int gold, string item, int price)
{
    if (gold >= price)
    {
        inventory.Add(item);
        return gold - price;
    }
    return gold;
}

List<string> inventory = new List<string>();
int gold = 10;`;

const MOST_GOLD = `int MostGold(List<int> gold)
{
    int best = 0;
    for (int i = 0; i < gold.Count; i++)
    {
        if (gold[i] > best)
        {
            best = gold[i];
        }
    }
    return best;
}

List<int> gold = new List<int> { 9, 4, 2 };
Console.WriteLine(MostGold(gold));`;


const SHIELD = `int Shield(int incoming, int block)
{
    int left = incoming - block;
    if (left < 0) left = 0;
    return left;
}`;

const COUNT_LONG = `int CountLong(List<string> names)
{
    int count = 0;
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i].Length > 3) count = count + 1;
    }
    return count;
}

List<string> names = new List<string> { "Rook", "Mote", "Hero", "Bat", "Ogre" };
Console.WriteLine(CountLong(names));`;

const FIND_LAST = `int FindLastMonster(List<string> names, string name)
{
    for (int i = names.Count - 1; i >= 0; i--)
    {
        if (names[i] == name) return i;
    }
    return -1;
}

List<string> names = new List<string> { "Grub", "Bat", "Grub", "Ogre" };
Console.WriteLine(FindLastMonster(names, "Grub"));`;

const COMBO = `int ComboDamage(List<int> hits)
{
    int total = 1;
    for (int i = 0; i < hits.Count; i++)
    {
        total = total * hits[i];
    }
    return total;
}

List<int> hits = new List<int> { 2, 3, 4 };
Console.WriteLine(ComboDamage(hits));`;

const RECORDS = `int CountRecords(List<int> scores)
{
    int best = scores[0];
    int records = 1;
    for (int i = 1; i < scores.Count; i++)
    {
        if (scores[i] > best)
        {
            best = scores[i];
            records = records + 1;
        }
    }
    return records;
}

List<int> scores = new List<int> { 4, 2, 6, 3, 6, 8 };
Console.WriteLine(CountRecords(scores));`;

const TOTAL_COINS = `int TotalCoins(List<int> coins)
{
    int total = 0;
    for (int i = 0; i <= coins.Count; i++)
    {
        total = total + coins[i];
    }
    return total;
}

List<int> coins = new List<int> { 3, 5, 2 };
Console.WriteLine(TotalCoins(coins));`;

const LOWEST = `int LowestHealth(List<int> health)
{
    int lowest = health[0];
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] > lowest)
        {
            lowest = health[i];
        }
    }
    return lowest;
}

List<int> health = new List<int> { 6, 3, 8 };
Console.WriteLine(LowestHealth(health));`;

// ---------------------------------------------------------------- the Forge Ledger: word "forge", list ledger
const FORGE_REPORT = `string ForgeReport(List<string> ledger, string item)
{
    if (item == "")
    {
        return "The forge has made " + ledger.Count + " things.";
    }
    int made = 0;
    string spots = "";
    for (int i = 0; i < ledger.Count; i++)
    {
        if (ledger[i] == item)
        {
            made = made + 1;
            spots = spots + " #" + (i + 1);
        }
    }
    if (made == 0)
    {
        return "No " + item + " forged yet.";
    }
    return item + " forged: " + made + spots;
}`;
const FORGE_ADD = `void Forge(List<string> ledger, string item)
{
    if (item != "")
    {
        ledger.Add(item);
    }
}`;
const FORGE_LIST = `List<string> ledger = new List<string>();
Forge(ledger, "sword");
Forge(ledger, "axe");
Forge(ledger, "sword");`;
const FORGE_II = `List<string> ledger = new List<string> { "sword", "axe", "sword" };
Console.WriteLine(ForgeReport(ledger, ""));
Console.WriteLine(ForgeReport(ledger, "sword"));`;
const FORGE_CALL = `Console.WriteLine(ForgeReport(ledger, ""));`;
const forgeRun = (calls) => `List<string> ledger = new List<string> { "sword", "axe", "sword" };\n${calls}\n${FORGE_REPORT}`;

const items = [
  // ================================================================ 1 to 10: Conditionals and Booleans
  {
    id: "pm1-01", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: "This function is in the game.",
    code: `string TileName(char tile)
{
    if (tile == '#') return "wall";
    else if (tile == '+') return "door";
    else if (tile == '$') return "loot";
    else return "floor";
}

Console.WriteLine(TileName('M'));`,
    question: "What is printed?",
    choices: ["floor", "wall", "monster", "It does not build."],
    why: [
      "'M' is not '#', '+' or '$', so all three tests are false and the else runs. TileName returns floor.",
      "wall is for the tile '#'. The tile here is 'M', so the first test is false.",
      "TileName has no test for 'M' and never returns monster. A tile that matches nothing falls to the else.",
      "The function takes one char and is given one char, and every path returns a string, so it builds.",
    ],
    answer: 0,
    verify: { out: "floor" },
  },
  {
    id: "pm1-02", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: "Hunger tells the player how well fed the party is.",
    code: HUNGER,
    question: "What is printed?",
    choices: ["fine", "hungry", "full", "4"],
    why: [
      "food is 4. 4 >= 8 is false, so the first test fails. 4 >= 4 is true, so Hunger returns fine.",
      "hungry would be right only if the second test were food > 4. It is >=, so 4 passes it.",
      "full needs food of 8 or more. 4 is not.",
      "Hunger returns one of three words. It never returns the number it was given.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: HUNGER, out: "fine" },
        { run: rep(HUNGER, "food >= 4", "food > 4"), out: "hungry" },
      ],
    },
  },
  {
    id: "pm1-03", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: "Shield works out how much of a hit gets through a block.",
    code: `int Shield(int incoming, int block)
{
    int left = incoming - block;
    if (left < 0) left = 0;
    return left;
}

Console.WriteLine(Shield(2, 6));`,
    question: "What is printed?",
    choices: ["0", "-4", "4", "2"],
    why: [
      "left starts as 2 - 6, which is -4. -4 < 0 is true, so left is set to 0, and Shield returns 0.",
      "-4 is what the subtraction gives, but the if sets left to 0 before the return.",
      "4 is 6 - 2, with the two arguments swapped. The function takes incoming first, so the sum is 2 - 6.",
      "2 is the first argument. Shield never returns it, because it always returns left.",
    ],
    answer: 0,
    verify: { out: "0" },
  },
  {
    id: "pm1-04", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: "GoesFirst picks who acts first in a fight.",
    code: `string GoesFirst(int rookSpeed, int batSpeed)
{
    if (rookSpeed >= batSpeed) return "Rook";
    else return "Bat";
}

Console.WriteLine(GoesFirst(6, 6));`,
    question: "What is printed?",
    choices: ["Rook", "Bat", "Nobody", "It does not build."],
    why: [
      "6 >= 6 is true, because >= is true when the two sides are equal. So the first return runs and the answer is Rook.",
      "Bat is the else. The else runs only when rookSpeed >= batSpeed is false, and with a tie it is true.",
      "GoesFirst has only two possible answers. Nobody is not one of them, so a tie still gives Rook or Bat.",
      "Both returns give a string and the header says string, so the function builds.",
    ],
    answer: 0,
    verify: { out: "Rook" },
  },
  {
    id: "pm1-05", skill: "rewrite", type: "mcq", difficulty: "moderate", mono: true,
    stem: "Flee decides whether the party runs from a fight.",
    code: `bool Flee(int hp, int monsters, bool cornered)
{
    return hp < 4 || (monsters >= 3 && cornered);
}`,
    question: "Which call returns true?",
    choices: [
      "Flee(5, 3, true)",
      "Flee(5, 3, false)",
      "Flee(10, 2, true)",
      "Flee(9, 1, false)",
    ],
    why: [
      "hp < 4 is false for 5. In the brackets, monsters >= 3 is true and cornered is true, so the && gives true. false || true is true.",
      "hp < 4 is false. cornered is false, so the && in the brackets is false. false || false is false.",
      "hp < 4 is false for 10. There are only 2 monsters, so monsters >= 3 is false, and the brackets are false.",
      "hp is 9 and there is 1 monster. Both sides of the || are false.",
    ],
    answer: 0,
    verify: {
      run: `bool Flee(int hp, int monsters, bool cornered)
{
    return hp < 4 || (monsters >= 3 && cornered);
}
Console.WriteLine(Flee(5, 3, true) + " " + Flee(5, 3, false) + " " + Flee(10, 2, true) + " " + Flee(9, 1, false));`,
      out: "True False False False",
    },
  },
  {
    id: "pm1-06", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: "This is part of Program.cs, where command is what the player typed. The player is at a door and has no key.",
    code: `bool hasKey = false;
string command = "open";
if (command == "open")
{
    if (hasKey)
    {
        Console.WriteLine("The door opens.");
    }
    else
    {
        Console.WriteLine("The door is locked.");
    }
}
else if (command == "look")
{
    Console.WriteLine("A heavy door.");
}
else
{
    Console.WriteLine("I don't know that command.");
}
Console.WriteLine("Turn over.");`,
    question: "What is printed?",
    choices: [
      "The door is locked. then Turn over.",
      "The door opens. then Turn over.",
      "A heavy door. then Turn over.",
      "The door is locked.",
    ],
    why: [
      "command is \"open\", so the first test is true. Inside it, hasKey is false, so the inner else prints The door is locked. The line after the chain runs in every case, so Turn over. is printed too.",
      "The door opens. needs hasKey to be true. The player has no key, so the inner if is false.",
      "A heavy door. is for the command look. The first test is already true for open, so the else if is skipped.",
      "The last line is outside the chain, so it runs whichever branch ran. Turn over. is always printed.",
    ],
    answer: 0,
    verify: { out: "The door is locked.\nTurn over." },
  },
  {
    id: "pm1-07", skill: "byhand", type: "mcq", difficulty: "difficult",
    stem: "Courage tells how the hero feels from the health left.",
    code: COURAGE,
    question: "What is printed?",
    choices: ["calm", "fierce", "afraid", "It does not build."],
    why: [
      "hp * 4 is 24 and maxHp * 3 is 24. 24 > 24 is false, so bold is skipped. hp * 2 is 12 and maxHp is 8, and 12 > 8 is true, so Courage returns calm.",
      "fierce needs hp * 4 to be more than maxHp * 3. The two are equal at 24, and > is false for equal values.",
      "afraid is the else. The second test, 12 > 8, is true, so the else is never reached.",
      "Every path of Courage returns a string, and the header says string, so it builds.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: COURAGE, out: "calm" },
        { run: rep(COURAGE, "hp * 4 > maxHp * 3", "hp * 4 >= maxHp * 3"), out: "fierce" },
      ],
    },
  },
  {
    id: "pm1-08", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: "StaminaAfter gives the stamina left after a step of the walk.",
    code: `int StaminaAfter(int stamina, int step)
{
    if (step % 5 == 0) return stamina + 2;
    else return stamina - 1;
}

Console.WriteLine(StaminaAfter(7, 10));`,
    question: "What is printed?",
    choices: ["9", "6", "7", "12"],
    why: [
      "10 % 5 is 0, because 5 goes into 10 twice with nothing left. So the first test is true and the function returns 7 + 2, which is 9.",
      "6 is the else, 7 - 1. The else runs only when step % 5 is not 0, and for 10 it is 0.",
      "7 would mean stamina is not changed. Both branches change it.",
      "12 adds 2 to the step, not to the stamina. The function adds 2 to stamina.",
    ],
    answer: 0,
    verify: { out: "9" },
  },
  {
    id: "pm1-09", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: "Encounter says what the party meets, from a roll of a die.",
    code: `string Encounter(int roll)
{
    if (roll == 1 || roll == 2) return "snake";
    else if (roll >= 3 && roll <= 5) return "rat";
    else if (roll == 6) return "wolf";
    else return "nothing";
}

Console.WriteLine(Encounter(3));`,
    question: "What is printed?",
    choices: ["rat", "snake", "wolf", "nothing"],
    why: [
      "3 is not 1 and not 2, so the first test is false. 3 >= 3 and 3 <= 5 are both true, so the second test is true and the answer is rat.",
      "snake is only for a roll of 1 or 2. The roll is 3, so roll == 1 and roll == 2 are both false.",
      "wolf is only for a roll of 6.",
      "nothing is the else. The second test is true for 3, so the else is never reached.",
    ],
    answer: 0,
    verify: { out: "rat" },
  },
  {
    id: "pm1-10", skill: "byhand", type: "mcq", difficulty: "difficult",
    stem: "Revive brings a fallen hero back at half of maxHp. The party is Rook, Mote and Hero, and Mote has 0 health.",
    code: `int Revive(List<int> health, int who, int maxHp)
{
    if (who < 0 || who >= health.Count)
    {
        Console.WriteLine("Nobody there.");
        return -1;
    }
    else if (health[who] > 0)
    {
        Console.WriteLine("Still standing.");
        return 0;
    }
    else
    {
        health[who] = maxHp / 2;
        Console.WriteLine("Back on their feet.");
        return 1;
    }
}

List<int> health = new List<int> { 8, 0, 5 };
Console.WriteLine(Revive(health, 1, 10) + " " + health[1]);`,
    question: "What is printed?",
    choices: [
      "Back on their feet. then 1 5",
      "Still standing. then 0 0",
      "Back on their feet. then 1 0",
      "Nobody there. then -1 0",
    ],
    why: [
      "who is 1, which is a real index, so the first test is false. health[1] is 0, so the second test is false and the else runs. It prints Back on their feet., sets health[1] to 5, and returns 1. The call finishes before health[1] is read, so the line prints 1 5.",
      "Still standing. is for a hero whose health is above 0. Mote's health is 0, so health[who] > 0 is false.",
      "The call runs first, and it changes the list. By the time health[1] is read, it is 5, not 0.",
      "Nobody there. is for an index that is below 0 or at least health.Count, which is 3. The index is 1.",
    ],
    answer: 0,
    verify: { out: "Back on their feet.\n1 5" },
  },

  // ================================================================ 11 to 20: Lists and loops
  {
    id: "pm1-11", skill: "index", type: "mcq", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `List<string> quests = new List<string>();
quests.Add("map");
quests.Add("key");
quests.RemoveAt(0);
quests.Add("crown");
Console.WriteLine(quests.Count + " " + quests[1]);`,
    question: "What is printed?",
    choices: ["2 crown", "3 crown", "2 key", "3 key"],
    why: [
      "The list is map, key. RemoveAt(0) takes off map, leaving key, then crown is added at the end. The list is key, crown, so Count is 2 and quests[1] is crown.",
      "3 counts map, which was removed. After RemoveAt(0) the list is shorter by one.",
      "quests[1] is the second item, which is crown. key is at index 0.",
      "3 counts the removed item, and key is at index 0, not index 1.",
    ],
    answer: 0,
    verify: { out: "2 crown" },
  },
  {
    id: "pm1-12", skill: "index", type: "mcq", difficulty: "easy",
    stem: "bag holds map, torch and rope, in that order.",
    code: `List<string> bag = new List<string> { "map", "torch", "rope" };
Console.WriteLine(bag[bag.Count - 3]);`,
    question: "What is printed?",
    choices: ["map", "rope", "torch", "It builds, then crashes when it runs."],
    why: [
      "bag.Count is 3, so the index is 3 - 3, which is 0. bag[0] is map, the first item.",
      "rope is bag[bag.Count - 1], the last item. This line goes back three places from the end, not one.",
      "torch is bag[1]. The index is 3 - 3, which is 0, not 1.",
      "The index 0 is inside the list, which has indexes 0 to 2, so nothing crashes.",
    ],
    answer: 0,
    verify: { out: "map" },
  },
  {
    id: "pm1-13", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: "CountLong counts the names that are longer than 3 letters.",
    code: COUNT_LONG,
    question: "What is printed?",
    choices: ["4", "5", "1", "0"],
    why: [
      "The lengths are Rook 4, Mote 4, Hero 4, Bat 3 and Ogre 4. Four of them are above 3, so count goes up four times.",
      "5 is the number of names in the list. Bat has 3 letters, and 3 > 3 is false, so it is not counted.",
      "1 counts only Bat, the one name the test leaves out. The if counts the names that pass.",
      "0 is what you get if the test is Length > 4. The test is Length > 3, and four names pass it.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: COUNT_LONG, out: "4" },
        { run: rep(COUNT_LONG, "Length > 3", "Length > 4"), out: "0" },
      ],
    },
  },
  {
    id: "pm1-14", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: "FindLastMonster looks for a name from the end of the list.",
    code: FIND_LAST,
    question: "What is printed?",
    choices: ["2", "0", "3", "-1"],
    why: [
      "The loop starts at the last index, 3, where the name is Ogre. Then i = 2 holds Grub, which matches, so the function returns 2.",
      "0 is where the first Grub is. A loop that starts at the front would stop there, but this one starts at the end.",
      "3 is the last index, where Ogre is. The function returns the index of the match, not the end of the list.",
      "-1 is returned only when no name matches. Index 2 holds Grub.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: FIND_LAST, out: "2" },
        { run: rep(FIND_LAST, "for (int i = names.Count - 1; i >= 0; i--)", "for (int i = 0; i < names.Count; i++)"), out: "0" },
      ],
    },
  },
  {
    id: "pm1-15", skill: "totals", type: "mcq", difficulty: "moderate",
    stem: "ComboDamage multiplies the damage of every hit in a combo.",
    code: COMBO,
    question: "What is printed?",
    choices: ["24", "9", "0", "12"],
    why: [
      "total starts at 1. The loop multiplies it by 2, then 3, then 4, and 2 * 3 * 4 is 24.",
      "9 is 2 + 3 + 4. The line in the loop multiplies, it does not add.",
      "0 is what you get if total starts at 0, since 0 times anything is 0. total starts at 1 here.",
      "12 is 3 * 4, which leaves out the first hit. The loop starts at i = 0, so it multiplies all three.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: COMBO, out: "24" },
        { run: rep(COMBO, "int total = 1;", "int total = 0;"), out: "0" },
        { run: rep(COMBO, "int i = 0", "int i = 1"), out: "12" },
      ],
    },
  },
  {
    id: "pm1-16", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: "CountRecords counts how many times a new best score is set in a run of scores.",
    code: RECORDS,
    question: "What is printed?",
    choices: ["3", "4", "2", "6"],
    why: [
      "best starts at 4 and records at 1. 2 is not above 4. 6 is above 4, so records is 2. 3 is not above 6. The second 6 is not above 6. 8 is above 6, so records is 3.",
      "4 counts the second 6 as a new record. The test is >, and 6 > 6 is false, so it is not a record.",
      "2 leaves out the first score. The first score sets the first record, which is why records starts at 1.",
      "6 is the number of scores. records only goes up when a score beats the best so far.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: RECORDS, out: "3" },
        { run: rep(RECORDS, "scores[i] > best", "scores[i] >= best"), out: "4" },
        { run: rep(RECORDS, "int records = 1;", "int records = 0;"), out: "2" },
      ],
    },
  },
  {
    id: "pm1-17", skill: "grid", type: "mcq", difficulty: "moderate",
    stem: "TileAt is in the game. This level is called the Crypt.",
    code: `${TILEAT}

${CRYPT}
Console.WriteLine(TileAt(level, 5, 3));`,
    question: "What is printed?",
    choices: ["M", "#", ".", "@"],
    why: [
      "TileAt(level, 5, 3) is level[3][5]. Row 3 is #@...M#, and the character at index 5 is M.",
      "# is what TileAt(level, 3, 5) gives. That swaps x and y, and row 5 does not exist in a level of 5 rows, so TileAt gives #.",
      ". is level[2][5], the row above, which is what you get by counting rows from 1 instead of 0.",
      "@ is in row 3, but at x = 1. The x value here is 5.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `${TILEAT}\n\n${CRYPT}\nConsole.WriteLine(TileAt(level, 5, 3));`, out: "M" },
        { run: `${TILEAT}\n\n${CRYPT}\nConsole.WriteLine(TileAt(level, 3, 5));`, out: "#" },
        { run: `${TILEAT}\n\n${CRYPT}\nConsole.WriteLine(TileAt(level, 5, 2));`, out: "." },
      ],
    },
  },
  {
    id: "pm1-18", skill: "grid", type: "mcq", difficulty: "easy",
    stem: "Consider the following code segment.",
    code: `List<string> level = new List<string>();
level.Add("########");
level.Add("#..$...#");
level.Add("#.##.#.#");
level.Add("#@...M.#");
level.Add("########");
Console.WriteLine(level[3].Length + " " + level.Count);`,
    question: "What is printed?",
    choices: ["8 5", "5 8", "8 8", "5 5"],
    why: [
      "level[3] is #@...M.#, a row of 8 characters, so Length is 8. level holds 5 rows, so Count is 5.",
      "5 8 has the two numbers swapped. Length is how wide one row is, and Count is how many rows there are.",
      "level.Count counts the rows, not the characters in a row. There are 5 rows.",
      "level[3].Length counts the characters in one row. A row has 8, not 5.",
    ],
    answer: 0,
    verify: { out: "8 5" },
  },
  {
    id: "pm1-19", skill: "index", type: "mcq", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `List<int> gold = new List<int> { 4, 8, 2, 6 };
gold.RemoveAt(1);
Console.WriteLine(gold.Count + " " + gold[1]);`,
    question: "What is printed?",
    choices: ["3 2", "3 8", "4 2", "3 6"],
    why: [
      "RemoveAt(1) takes out the 8, and the items after it move down one place. The list is 4, 2, 6, so Count is 3 and gold[1] is 2.",
      "8 is the item that was removed. After the move down, gold[1] holds the 2.",
      "The list is one item shorter after RemoveAt, so Count is 3, not 4.",
      "6 is the last item, gold[2] after the removal. gold[1] is the 2.",
    ],
    answer: 0,
    verify: { out: "3 2" },
  },
  {
    id: "pm1-20", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: "ReverseOf builds a new list with the items in the opposite order.",
    code: `List<int> ReverseOf(List<int> list)
{
    List<int> result = new List<int>();
    for (int i = list.Count - 1; i >= 0; i--)
    {
        result.Add(list[i]);
    }
    return result;
}

List<int> damage = new List<int> { 4, 7, 9 };
List<int> back = ReverseOf(damage);
Console.WriteLine(back[0] + " " + damage[0]);`,
    question: "What is printed?",
    choices: ["9 4", "4 9", "9 9", "4 4"],
    why: [
      "The loop reads list from the end, so result is 9, 7, 4 and back[0] is 9. The function only reads damage, so damage is still 4, 7, 9 and damage[0] is 4.",
      "4 9 has the two lists the wrong way round. back is the reversed list, and damage is the original.",
      "9 9 would mean ReverseOf also changed damage. It never changes list, it only reads from it.",
      "4 4 would mean back is not reversed. The loop goes from the last index down to 0, so the 9 is added first.",
    ],
    answer: 0,
    verify: { out: "9 4" },
  },

  // ================================================================ 21 to 30: Procedures and parameters
  {
    id: "pm1-21", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: "Sharpen is a function that gives back a better attack.",
    code: `int Sharpen(int attack)
{
    return attack + 2;
}

int attack = 3;
attack = Sharpen(attack);
Sharpen(attack);
Console.WriteLine(attack);`,
    question: "What is printed?",
    choices: ["5", "7", "3", "2"],
    why: [
      "The first call returns 5, and attack = stores it, so attack is 5. The second call returns 7, but nothing keeps it, so attack stays 5.",
      "7 is what the second call returns. Without attack = in front of it, the 7 is thrown away.",
      "3 would be right if neither call were stored. The first one is stored with attack =.",
      "2 is the amount added. Sharpen returns the attack plus 2, not just the 2.",
    ],
    answer: 0,
    verify: { out: "5" },
  },
  {
    id: "pm1-22", skill: "rewrite", type: "mcq", difficulty: "easy",
    stem: "DoubleAll changes every amount in a list of gold.",
    code: `void DoubleAll(List<int> gold)
{
    for (int i = 0; i < gold.Count; i++)
    {
        gold[i] = gold[i] * 2;
    }
}

List<int> gold = new List<int> { 3, 5 };
DoubleAll(gold);
Console.WriteLine(gold[0] + " " + gold[1]);`,
    question: "What is printed?",
    choices: ["6 10", "3 5", "6 5", "It does not build."],
    why: [
      "A list passed to a function is the same list, not a copy. DoubleAll sets gold[0] to 6 and gold[1] to 10, and the caller sees both changes.",
      "3 5 would mean DoubleAll changed a copy. A list is shared with the function, so the changes stay.",
      "6 5 would mean the loop stopped after one item. The loop runs while i < gold.Count, which is for both items.",
      "A void function can change a list it is given, and the call is a line by itself, so it builds.",
    ],
    answer: 0,
    verify: { out: "6 10" },
  },
  {
    id: "pm1-23", skill: "rewrite", type: "mcq", difficulty: "easy",
    stem: "Introduce puts a name and a health number in a sentence. A programmer swapped the two arguments by mistake.",
    code: `string Introduce(string name, int hp)
{
    return name + " has " + hp + " health.";
}

Console.WriteLine(Introduce(7, "Mote"));`,
    question: "What happens?",
    choices: [
      "It does not build.",
      "It prints 7 has Mote health.",
      "It prints Mote has 7 health.",
      "It builds, then crashes when it runs.",
    ],
    why: [
      "The first parameter is a string and the call gives it 7, an int. The second is an int and the call gives it \"Mote\". C# checks the types before it runs, so the build stops (CS1503).",
      "C# does not use the values in the order they fit. It checks each argument against the parameter in the same place, so the build stops first.",
      "That is the output of Introduce(\"Mote\", 7). C# does not swap the arguments to fix the order.",
      "A wrong type is found when the program is built, so the program never runs and cannot crash.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `string Introduce(string name, int hp)\n{\n    return name + " has " + hp + " health.";\n}\n\nConsole.WriteLine(Introduce(7, "Mote"));`, error: "CS1503" },
        { run: `string Introduce(string name, int hp)\n{\n    return name + " has " + hp + " health.";\n}\n\nConsole.WriteLine(Introduce("Mote", 7));`, out: "Mote has 7 health." },
      ],
    },
  },
  {
    id: "pm1-24", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: "Total is meant to give back the sum of two numbers.",
    code: `int Total(int a, int b)
{
    Console.WriteLine(a + b);
}

int t = Total(3, 4);
Console.WriteLine(t);`,
    question: "What happens?",
    choices: [
      "It does not build.",
      "It prints 7, then 7.",
      "It prints 7, then 0.",
      "It prints 7, then it crashes.",
    ],
    why: [
      "The header says Total gives back an int, but the function only prints and has no return. C# stops the build (CS0161), because not every path returns a value.",
      "Printing a number does not give it back. Total returns nothing, so t could never hold the 7.",
      "A function that is declared int must return an int. C# does not fill in a 0 for it. The build stops instead.",
      "The program does not build, so no line runs. Nothing is printed and nothing can crash.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `int Total(int a, int b)\n{\n    Console.WriteLine(a + b);\n}\n\nint t = Total(3, 4);\nConsole.WriteLine(t);`, error: "CS0161" },
        { run: `int Total(int a, int b)\n{\n    Console.WriteLine(a + b);\n    return a + b;\n}\n\nint t = Total(3, 4);\nConsole.WriteLine(t);`, out: "7\n7" },
      ],
    },
  },
  {
    id: "pm1-25", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `int power = 2;
if (power > 1)
{
    int bonus = 5;
    power = power + bonus;
}
Console.WriteLine(power + bonus);`,
    question: "What happens?",
    choices: [
      "It does not build, because bonus only exists inside the if.",
      "It prints 12.",
      "It prints 7.",
      "It prints 2.",
    ],
    why: [
      "bonus is made inside the braces of the if, so it is gone after the closing brace. The last line uses it outside, and C# stops the build (CS0103).",
      "12 is 7 + 5, which would work if bonus were still there. It is not, so the program does not build.",
      "7 is the value power holds after the if. The last line also needs bonus, and C# cannot find it.",
      "2 is power before the if runs. The program does not build, so nothing is printed.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `int power = 2;\nif (power > 1)\n{\n    int bonus = 5;\n    power = power + bonus;\n}\nConsole.WriteLine(power + bonus);`, error: "CS0103" },
        { run: `int power = 2;\nif (power > 1)\n{\n    int bonus = 5;\n    power = power + bonus;\n}\nConsole.WriteLine(power);`, out: "7" },
      ],
    },
  },
  {
    id: "pm1-26", skill: "rewrite", type: "mcq", difficulty: "moderate", mono: true,
    stem: "This function is in the game. It returns the gold left after a purchase, and it adds the item to the inventory when the gold is enough.",
    code: `int BuyItem(List<string> inventory, int gold, string item, int price)
{
    if (gold >= price)
    {
        inventory.Add(item);
        return gold - price;
    }
    return gold;
}`,
    question: "Which line buys a lamp for 6 gold and keeps the gold that is left?",
    choices: [
      "gold = BuyItem(inventory, gold, \"lamp\", 6);",
      "BuyItem(inventory, gold, \"lamp\", 6);",
      "gold = BuyItem(inventory, \"lamp\", gold, 6);",
      "gold = BuyItem(inventory, gold, \"lamp\");",
    ],
    why: [
      "The four arguments are in the order of the parameters, and gold = stores the number that BuyItem returns, so gold is 4 afterward.",
      "The lamp is bought, but the number BuyItem returns is thrown away. gold stays 10.",
      "The second parameter is an int and the third is a string, so \"lamp\" and gold are in the wrong places. The build stops (CS1503).",
      "BuyItem has four parameters and this call gives three. The build stops (CS7036).",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `${BUY}\ngold = BuyItem(inventory, gold, "lamp", 6);\nConsole.WriteLine(gold + " " + inventory.Count);`, out: "4 1" },
        { run: `${BUY}\nBuyItem(inventory, gold, "lamp", 6);\nConsole.WriteLine(gold + " " + inventory.Count);`, out: "10 1" },
        { run: `${BUY}\ngold = BuyItem(inventory, "lamp", gold, 6);\nConsole.WriteLine(gold);`, error: "CS1503" },
        { run: `${BUY}\ngold = BuyItem(inventory, gold, "lamp");\nConsole.WriteLine(gold);`, error: "CS7036" },
      ],
    },
  },
  {
    id: "pm1-27", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: "This code is in the game.",
    code: `void DrawRow(List<string> level, int y)
{
    Console.WriteLine(level[y]);
}

void DrawLevel(List<string> level)
{
    for (int y = 0; y < level.Count; y++)
    {
        DrawRow(level, y);
    }
}

List<string> level = new List<string>();
level.Add("###");
level.Add("#@#");
level.Add("###");
DrawLevel(level);`,
    question: "Which is the best explanation of how the parameter y in DrawRow manages complexity?",
    choices: [
      "One procedure can draw any row of the level. Without y, the game would need a separate procedure for each row.",
      "It makes DrawLevel run its loop fewer times.",
      "It lets DrawRow change how many rows level has.",
      "It holds the whole level, so no loop is needed.",
    ],
    why: [
      "y tells DrawRow which row to print, so the same code draws row 0, row 1 or any other. Without it, there would be one nearly identical procedure for each row.",
      "DrawLevel still loops once for every row. y does not change how many times the loop runs.",
      "y is a row number. DrawRow only prints a row, and it cannot add or take away rows.",
      "level holds the whole level, and y is only one number. DrawLevel still needs its loop to reach every row.",
    ],
    answer: 0,
    verify: { out: "###\n#@#\n###" },
  },
  {
    id: "pm1-28", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: "These functions are in the game.",
    code: `int Armor(int level)
{
    return level * 2;
}
${SHIELD}

Console.WriteLine(Shield(Armor(5), Armor(2) + 3));`,
    question: "What is printed?",
    choices: ["3", "7", "10", "0"],
    why: [
      "The inside calls are worked out first. Armor(5) is 10, and Armor(2) + 3 is 4 + 3, which is 7. Shield(10, 7) is 10 - 7, which is 3.",
      "7 is the block, the second argument. Shield returns what gets through, which is the incoming 10 minus 7.",
      "10 is the incoming amount, the first argument. Shield takes the block away from it.",
      "0 is Shield(7, 10), with the arguments in the other order. The first argument is Armor(5), which is 10.",
    ],
    answer: 0,
    verify: { out: "3" },
  },
  {
    id: "pm1-29", skill: "rewrite", type: "mcq", difficulty: "difficult",
    stem: "These functions are in the game. Initials uses both of them.",
    code: `${WORDS}
string Initials(string text)
{
    return FirstWord(text).Substring(0, 1) + FirstWord(RestOfWords(text)).Substring(0, 1);
}

Console.WriteLine(Initials("hit grub hard"));`,
    question: "What is printed?",
    choices: ["hg", "hgh", "gh", "hh"],
    why: [
      "FirstWord(text) is \"hit\", and its first letter is h. RestOfWords(text) is \"grub hard\", and FirstWord of that is \"grub\", whose first letter is g. The join is hg.",
      "hgh would need the first letter of all three words. Initials takes only two of them, the first and the second.",
      "gh has the letters the wrong way round. The letter from FirstWord(text) is added first.",
      "hh would take both letters from the first word. The second letter comes from FirstWord(RestOfWords(text)), which is grub.",
    ],
    answer: 0,
    verify: { out: "hg" },
  },
  {
    id: "pm1-30", skill: "rewrite", type: "mcq", difficulty: "easy",
    stem: "This function is in the game.",
    code: `${HEAL}

Console.WriteLine(Heal(4, 2));`,
    question: "What happens?",
    choices: [
      "It does not build.",
      "It prints 7.",
      "It prints 9.",
      "It builds, then crashes when it runs.",
    ],
    why: [
      "Heal has one parameter and the call gives it two arguments. C# checks the count before it runs, and the build stops (CS1501).",
      "7 is Heal(4). The call has a second argument, and C# does not ignore it.",
      "9 would add the 2 as well, but Heal has no place for a second value.",
      "A wrong number of arguments is found when the program is built, so it never runs and cannot crash.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `${HEAL}\n\nConsole.WriteLine(Heal(4, 2));`, error: "CS1501" },
        { run: `${HEAL}\n\nConsole.WriteLine(Heal(4));`, out: "7" },
      ],
    },
  },

  // ================================================================ 31 to 40: Errors and tracing
  {
    id: "pm1-31", skill: "index", type: "mcq", difficulty: "moderate",
    stem: "Consider the following code segment.",
    code: `List<string> keys = new List<string>();
keys.Add("iron");
keys.Add("gold");
keys.Add("bone");
keys.RemoveAt(0);
Console.WriteLine(keys[2]);`,
    question: "What happens?",
    choices: [
      "It builds, then crashes when it runs.",
      "It prints bone.",
      "It prints gold.",
      "It does not build.",
    ],
    why: [
      "After RemoveAt(0) the list is gold, bone, so Count is 2 and the last index is 1. keys[2] is past the end, and the program crashes with ArgumentOutOfRangeException.",
      "bone was at index 2 before the removal. After it, bone moved down to index 1.",
      "gold is at index 0 after the removal. keys[2] is not a place in the list.",
      "keys[2] is a good line of C#. A bad index is found when the program runs, not when it builds.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `List<string> keys = new List<string>();\nkeys.Add("iron");\nkeys.Add("gold");\nkeys.Add("bone");\nkeys.RemoveAt(0);\nConsole.WriteLine(keys[2]);`, crash: "ArgumentOutOfRangeException" },
        { run: `List<string> keys = new List<string>();\nkeys.Add("iron");\nkeys.Add("gold");\nkeys.Add("bone");\nkeys.RemoveAt(0);\nConsole.WriteLine(keys[1]);`, out: "bone" },
      ],
    },
  },
  {
    id: "pm1-32", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: "A programmer changed int i = 0 to int i = 1 in MostGold. gold holds 9, 4 and 2, in that order.",
    code: rep(MOST_GOLD, "int i = 0", "int i = 1"),
    question: "What is printed?",
    choices: ["4", "9", "0", "It builds, then crashes when it runs."],
    why: [
      "The loop starts at index 1, so it never looks at the 9 at index 0. best starts at 0. i = 1: 4 > 0, so best is 4. i = 2: 2 > 4 is false. MostGold returns 4.",
      "9 is the answer from before the change. The changed loop skips gold[0], so it never sees the 9.",
      "0 is where best starts. The 4 at index 1 is above 0, so best is updated.",
      "The loop starts at 1 and stops before gold.Count, so it stays inside the list.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: rep(MOST_GOLD, "int i = 0", "int i = 1"), out: "4" },
        { run: MOST_GOLD, out: "9" },
      ],
    },
  },
  {
    id: "pm1-33", skill: "totals", type: "mcq", difficulty: "moderate",
    stem: "TotalCoins adds up the coins in a list. A programmer changes i < coins.Count to i <= coins.Count.",
    code: TOTAL_COINS,
    question: "What kind of error is this?",
    choices: [
      "A run-time error. The program builds, then crashes when i reaches 3.",
      "A syntax error. The program does not build.",
      "A logic error. It runs and gives a total that is too small.",
      "A logic error. It runs and gives a total that is too big.",
    ],
    why: [
      "The change is good C#, so the program builds. When i is 3, coins[3] is past the end of a list of 3, and the program crashes with ArgumentOutOfRangeException.",
      "A syntax error stops the build. Changing < to <= is good C#, so the program builds.",
      "The program does not finish and give a total. It crashes before it can return one.",
      "A <= loop does not add anything extra. It tries to read one more item than the list has, and the program crashes.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: TOTAL_COINS, crash: "ArgumentOutOfRangeException" },
        { run: rep(TOTAL_COINS, "i <= coins.Count", "i < coins.Count"), out: "10" },
      ],
    },
  },
  {
    id: "pm1-34", skill: "draw", type: "mcq", difficulty: "moderate",
    stem: "Stripes builds a pattern of stars and dashes for the edge of a banner.",
    code: `string Stripes(int n)
{
    string row = "";
    for (int i = 1; i <= n; i++)
    {
        if (i % 2 == 0) row = row + "*";
        else row = row + "-";
    }
    return row;
}

Console.WriteLine(Stripes(5));`,
    question: "What is printed?",
    choices: ["-*-*-", "*-*-*", "-*-*", "-----"],
    why: [
      "i runs 1 to 5. It adds a dash for 1, a star for 2, a dash for 3, a star for 4 and a dash for 5, which is -*-*-.",
      "*-*-* starts with a star, which is what a loop from i = 0 would give. This loop starts at 1, and 1 is odd, so the first character is a dash.",
      "-*-* is only four characters. The loop uses <=, so it also runs for i = 5.",
      "Every dash would mean the if is never true. i % 2 == 0 is true for 2 and 4.",
    ],
    answer: 0,
    verify: { out: "-*-*-" },
  },
  {
    id: "pm1-35", skill: "forloop", type: "mcq", difficulty: "difficult",
    stem: "Consider the following code segment.",
    code: `int steps = 0;
for (int row = 0; row < 3; row++)
{
    for (int col = row; col < 3; col++)
    {
        steps = steps + 1;
    }
}
Console.WriteLine(steps);`,
    question: "What is printed?",
    choices: ["6", "9", "5", "3"],
    why: [
      "The inner loop starts at col = row. For row 0 it runs for col 0, 1 and 2, which is 3 times. Row 1 gives 2 times and row 2 gives 1 time. 3 + 2 + 1 is 6.",
      "9 would be right if the inner loop always started at 0. It starts at row, so it gets shorter each time.",
      "5 leaves out the last row. For row = 2, col starts at 2 and 2 < 3 is true, so the inner body runs once.",
      "3 is how many times the outer loop runs. The inner body runs more often than that.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `int steps = 0;\nfor (int row = 0; row < 3; row++)\n{\n    for (int col = row; col < 3; col++)\n    {\n        steps = steps + 1;\n    }\n}\nConsole.WriteLine(steps);`, out: "6" },
        { run: `int steps = 0;\nfor (int row = 0; row < 3; row++)\n{\n    for (int col = 0; col < 3; col++)\n    {\n        steps = steps + 1;\n    }\n}\nConsole.WriteLine(steps);`, out: "9" },
      ],
    },
  },
  {
    id: "pm1-36", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: "This is meant to take every Bat out of the list of foes.",
    code: `List<string> foes = new List<string> { "Bat", "Bat", "Bat", "Grub" };
for (int i = 0; i < foes.Count; i++)
{
    if (foes[i] == "Bat")
    {
        foes.RemoveAt(i);
    }
}
Console.WriteLine(foes.Count + " " + foes[0]);`,
    question: "What is printed?",
    choices: ["2 Bat", "1 Grub", "3 Bat", "4 Bat"],
    why: [
      "i = 0 removes the first Bat, and the other two move down. i = 1 removes the Bat that moved to index 1. Now the list has 2 items, and i = 2 is not below Count, so the loop ends. A Bat is left at index 0, and Grub is at index 1.",
      "1 Grub is what a correct removal gives. Every time an item is removed, the next one moves down and the loop skips it.",
      "3 Bat would mean only one Bat was removed. The loop removes one at i = 0 and another at i = 1.",
      "4 Bat is the list as it started. The if is true for the first item, so something is removed.",
    ],
    answer: 0,
    verify: { out: "2 Bat" },
  },
  {
    id: "pm1-37", skill: "byhand", type: "mcq", difficulty: "difficult", mono: true,
    stem: "InRange is meant to be true only when x is from low to high. A programmer wrote || where && belonged.",
    code: `bool InRange(int x, int low, int high)
{
    return x >= low || x <= high;
}`,
    question: "Which call shows that InRange now gives a wrong answer?",
    choices: [
      "InRange(0, 1, 9)",
      "InRange(5, 1, 9)",
      "InRange(1, 1, 9)",
      "InRange(9, 1, 9)",
    ],
    why: [
      "0 is below low, so the right answer is false. With ||, 0 <= 9 is true, so the changed function gives true. A value outside the range is what tells && and || apart.",
      "5 is inside the range. x >= low and x <= high are both true, so && and || both give true.",
      "1 is equal to low, which is inside the range. Both parts are true, so && and || both give true.",
      "9 is equal to high, which is inside the range. Both parts are true, so && and || both give true.",
    ],
    answer: 0,
    verify: {
      run: `bool InRange(int x, int low, int high)
{
    return x >= low || x <= high;
}
bool Fixed(int x, int low, int high)
{
    return x >= low && x <= high;
}
Console.WriteLine(InRange(0, 1, 9) + " " + Fixed(0, 1, 9));
Console.WriteLine(InRange(5, 1, 9) + " " + Fixed(5, 1, 9));
Console.WriteLine(InRange(1, 1, 9) + " " + Fixed(1, 1, 9));
Console.WriteLine(InRange(9, 1, 9) + " " + Fixed(9, 1, 9));`,
      out: "True False\nTrue True\nTrue True\nTrue True",
    },
  },
  {
    id: "pm1-38", skill: "forloop", type: "mcq", difficulty: "difficult",
    stem: "A hero is poisoned. The poison hurts every turn and gets weaker every second turn.",
    code: `int hp = 12;
int poison = 3;
for (int turn = 1; turn <= 4; turn++)
{
    hp = hp - poison;
    if (turn % 2 == 0)
    {
        poison = poison - 1;
    }
}
Console.WriteLine(hp);`,
    question: "What is printed?",
    choices: ["2", "6", "4", "0"],
    why: [
      "Turn 1: hp is 9. Turn 2: hp is 6, and poison drops to 2. Turn 3: hp is 4. Turn 4: hp is 2, and poison drops to 1. The loop ends with hp at 2.",
      "6 is hp after turn 2. The loop runs while turn <= 4, so it goes on for turns 3 and 4.",
      "4 is hp after turn 3. The loop test is <=, so turn 4 runs too.",
      "0 is 12 - 3 - 3 - 3 - 3, which is what you get if poison never drops. It drops after turns 2 and 4.",
    ],
    answer: 0,
    verify: { out: "2" },
  },
  {
    id: "pm1-39", skill: "grid", type: "mcq", difficulty: "moderate",
    stem: "TileAt is in the game. Every row of the level is 5 characters long, x = 0 to 4.",
    code: `${TILEAT}
bool AheadIsSafe(List<string> level, int x, int y)
{
    return TileAt(level, x + 1, y) != 'M';
}

List<string> level = new List<string>();
level.Add("#####");
level.Add("#@.M.");
level.Add("#####");
Console.WriteLine(AheadIsSafe(level, 4, 1));`,
    question: "What happens?",
    choices: [
      "It prints True.",
      "It prints False.",
      "It builds, then crashes when it runs.",
      "It does not build.",
    ],
    why: [
      "x + 1 is 5, which is past the last index, 4. TileAt checks x >= level[y].Length first and returns '#'. '#' != 'M' is true, so it prints True.",
      "False needs an M at x = 5, and the row has no such place. The only M is at x = 3, and the call looks at x + 1 = 5.",
      "level[1][5] would crash, but TileAt checks the edge first and returns '#'. The level is never read at 5.",
      "AheadIsSafe is given a list and two ints, as its header says, so it builds.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `${TILEAT}\nbool AheadIsSafe(List<string> level, int x, int y)\n{\n    return TileAt(level, x + 1, y) != 'M';\n}\n\nList<string> level = new List<string>();\nlevel.Add("#####");\nlevel.Add("#@.M.");\nlevel.Add("#####");\nConsole.WriteLine(AheadIsSafe(level, 4, 1));`, out: "True" },
        { run: `List<string> level = new List<string>();\nlevel.Add("#####");\nlevel.Add("#@.M.");\nlevel.Add("#####");\nConsole.WriteLine(level[1][5]);`, crash: "IndexOutOfRangeException" },
      ],
    },
  },
  {
    id: "pm1-40", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: "LowestHealth is meant to give the smallest health in the list. A programmer wrote > where < belonged. health holds 6, 3 and 8, in that order.",
    code: LOWEST,
    question: "What is printed?",
    choices: ["8", "3", "6", "1"],
    why: [
      "lowest starts at 6. i = 1: 3 > 6 is false. i = 2: 8 > 6 is true, so lowest is 8. The changed test finds the largest value, so the function returns 8.",
      "3 is what the function gives before the change. With >, the 3 is never picked, because it is not above 6.",
      "6 is where lowest starts. The 8 at index 2 is above 6, so lowest is updated.",
      "1 is the index of the 3. LowestHealth returns a health value, not an index.",
    ],
    answer: 0,
    verify: {
      cases: [
        { run: LOWEST, out: "8" },
        { run: rep(LOWEST, "health[i] > lowest", "health[i] < lowest"), out: "3" },
      ],
    },
  },

  // ================================================================ 41 to 44: the Forge Ledger
  {
    id: "pm1-41", skill: "wr-select", type: "wr",
    source: "2025 exam, Set 2, question 2(a)",
    released: "2025s2-2a",
    labels: PROC,
    listI: FORGE_REPORT,
    listII: FORGE_II,
    prompt: P_FALSE,
    rows: [
      {
        name: "The Boolean expression and a value that makes it false",
        levels: [
          "Missing, the second if (made == 0), a value that makes it true (an empty string, as in the first call), or no specific value.",
          "Names item == \"\" but gives no specific value for item.",
          "item == \"\", the first if in ForgeReport, with a specific value such as \"sword\" or \"axe\" passed in as item.",
        ],
      },
      {
        name: "Why that value makes it false",
        levels: [
          "Missing, or a reason the code does not give.",
          "\"Because it is a different item,\" with nothing about the empty string.",
          "\"sword\" is not the empty string, so item == \"\" gives false. The return is skipped and ForgeReport goes on to the loop.",
        ],
      },
    ],
    model: "The first selection statement is if (item == \"\") in ForgeReport, so the Boolean expression is item == \"\".\n\nThe value \"sword\" makes it false. In the second call in Procedure (ii), \"sword\" is passed in as item. \"sword\" is not the same as the empty string, so item == \"\" is false. The first return is skipped, and ForgeReport goes on to the loop and counts the swords in the ledger.",
    note: NOTE_FALSE,
    facts: "Procedure (ii) prints The forge has made 3 things. and then sword forged: 2 #1 #3. With \"\" as item, the expression is true and the report is only the count. On the midterm, the code is printed with the question: name the expression in the first if of the Procedure, give a specific value that makes it false, such as \"sword\", and say the two strings are not the same, so the if is skipped.",
    verify: {
      cases: [
        { run: forgeRun(`Console.WriteLine(ForgeReport(ledger, ""));\nConsole.WriteLine(ForgeReport(ledger, "sword"));`), out: "The forge has made 3 things.\nsword forged: 2 #1 #3" },
      ],
    },
  },
  {
    id: "pm1-42", skill: "wr-calls", type: "wr",
    source: "2026 exam, question 2(b)",
    released: "2026-2b",
    labels: PROC,
    listI: FORGE_REPORT,
    listII: FORGE_II,
    prompt: P_BADCALL,
    rows: [
      {
        name: "A specific call the procedure accepts",
        levels: [
          "Missing, a call with no specific arguments (\"an item that is not there\"), or a call that does not build (ForgeReport(\"sword\"), with no list).",
          "A call that builds, but one that ForgeReport handles correctly, like ForgeReport(ledger, \"axe\").",
          "A call with specific arguments that builds and runs, like ForgeReport(ledger, \"Sword\") or ForgeReport(ledger, \"swords\").",
        ],
      },
      {
        name: "The incorrect behavior, and why it happens",
        levels: [
          "Missing, or a result the code does not give (\"it crashes\").",
          "Says the report would be wrong, without saying what it shows.",
          "What it shows and why: ForgeReport(ledger, \"Sword\") returns No Sword forged yet., even though the ledger has two swords, because == compares exactly and \"Sword\" is not \"sword\".",
        ],
      },
    ],
    model: "A call that ForgeReport accepts but gets wrong is ForgeReport(ledger, \"Sword\"), with a capital S. Both arguments are the right types, so it builds and runs.\n\nIt returns No Sword forged yet. That is wrong, because the ledger holds two swords. It happens because == compares strings exactly, letter for letter, and \"Sword\" is not the same string as \"sword\". No entry matches, so made stays 0, and the second if returns the No Sword forged yet. line.",
    note: NOTE_BADCALL,
    facts: "ForgeReport(ledger, \"Sword\") returns No Sword forged yet. and ForgeReport(ledger, \"swords\") returns No swords forged yet., while ForgeReport(ledger, \"sword\") returns sword forged: 2 #1 #3. On the midterm, the code is printed with the question: write a call with specific arguments that the procedure accepts but handles badly, such as a word with a capital letter or a plural, and say what it returns and which test makes it happen. \"It is not possible\" does not earn here, because those calls are accepted.",
    verify: {
      cases: [
        { run: forgeRun(`Console.WriteLine(ForgeReport(ledger, "Sword"));\nConsole.WriteLine(ForgeReport(ledger, "swords"));\nConsole.WriteLine(ForgeReport(ledger, "sword"));`), out: "No Sword forged yet.\nNo swords forged yet.\nsword forged: 2 #1 #3" },
      ],
    },
  },
  {
    id: "pm1-43", skill: "wr-grows", type: "wr",
    source: "2025 exam, Set 1, question 2(c)",
    released: "2025s1-2c",
    listI: `${FORGE_ADD}\n\n${FORGE_LIST}`,
    listII: FORGE_REPORT,
    call: FORGE_CALL,
    prompt: P_GROWS,
    rows: [
      {
        name: "What the code segment does with the new elements",
        levels: [
          "Missing, or says ForgeReport must be rewritten for the new items.",
          "\"No change is needed,\" with nothing about what happens to the new items.",
          "No change is needed: ForgeReport counts and numbers the new items too, so The forge has made says the bigger total.",
        ],
      },
      {
        name: "Why, from the code",
        levels: [
          "Missing, or a reason that is not about ForgeReport.",
          "Vague: \"the loop goes through the list.\"",
          "The loop runs while i < ledger.Count, and the first return uses ledger.Count. Count grows when items are added, so the loop gets more passes with no number in the code to change.",
        ],
      },
    ],
    model: "No change to ForgeReport is needed. Its loop runs while i < ledger.Count, and ledger.Count is how many items are in the ledger right now. If another programmer adds two more axes to the end, ledger.Count goes from 3 to 5, so the loop makes 5 passes and sees every axe. The return for item == \"\" also uses ledger.Count, so it says The forge has made 5 things.",
    note: NOTE_GROWS,
    facts: "ForgeReport(ledger, \"\") prints The forge has made 3 things. After Forge(ledger, \"axe\"); Forge(ledger, \"axe\"); the same call prints The forge has made 5 things., and ForgeReport(ledger, \"axe\") prints axe forged: 3 #2 #4 #5, with no change to ForgeReport. On the midterm, the code is printed with the question: point at the loop condition, i < ledger.Count, and say Count grows with the list; if a loop had a number typed in place of Count, say that number must change.",
    verify: {
      cases: [
        { run: `${FORGE_LIST}\n${FORGE_CALL}\n${FORGE_ADD}\n${FORGE_REPORT}`, out: "The forge has made 3 things." },
        { run: `${FORGE_LIST}\nForge(ledger, "axe");\nForge(ledger, "axe");\n${FORGE_CALL}\nConsole.WriteLine(ForgeReport(ledger, "axe"));\n${FORGE_ADD}\n${FORGE_REPORT}`, out: "The forge has made 5 things.\naxe forged: 3 #2 #4 #5" },
      ],
    },
  },
  {
    id: "pm1-44", skill: "wr-params", type: "wr",
    source: "2024 exam, Set 2, question 2(c)",
    released: "2024s2-2c",
    labels: PROC,
    listI: FORGE_REPORT,
    listII: FORGE_II,
    prompt: P_PARAMS,
    rows: [
      {
        name: "The parameters, from the procedure header",
        levels: [
          "Missing, or names the arguments \"sword\" and \"\", or a variable such as made or spots, instead of the parameters.",
          "Names one of ledger and item, but not both, or mixes in an argument.",
          "ledger and item, from the header ForgeReport(List<string> ledger, string item).",
        ],
      },
      {
        name: "How the parameters manage complexity",
        levels: [
          "Missing, or explains how the list manages complexity instead of the parameters.",
          "Vague: \"it makes the code reusable,\" with nothing about what ledger and item change.",
          "item lets one procedure report on everything (\"\") or on one kind of item (\"sword\"), so there is no separate procedure for each kind. ledger lets the same code work on whatever list is passed in.",
        ],
      },
    ],
    model: "The parameters are ledger and item, in the header ForgeReport(List<string> ledger, string item).\n\nitem lets one procedure give a report for the whole forge or for a single kind of item. If item is \"\", the first if returns the total. If item is \"sword\", the loop finds the swords, and the same loop works for \"axe\" with no new code. Without item, I would need a separate procedure for each kind of item. ledger lets ForgeReport work on whichever list it is given, so the same code reports on the real ledger or on a test list.",
    note: NOTE_PARAMS,
    facts: "The two calls print The forge has made 3 things. and sword forged: 2 #1 #3. ForgeReport(ledger, \"axe\") with the same code prints axe forged: 1 #2. On the midterm, the code is printed with the question: name the parameters from the header, ledger and item, not an argument or a variable inside the procedure, and say what one of them lets one procedure do that would otherwise need many.",
    verify: {
      cases: [
        { run: forgeRun(`Console.WriteLine(ForgeReport(ledger, ""));\nConsole.WriteLine(ForgeReport(ledger, "sword"));\nConsole.WriteLine(ForgeReport(ledger, "axe"));`), out: "The forge has made 3 things.\nsword forged: 2 #1 #3\naxe forged: 1 #2" },
      ],
    },
  },
];

export default {
  items,
  forms: [
    { id: "pm1", name: "Midterm Practice 1", items },
  ],
};
