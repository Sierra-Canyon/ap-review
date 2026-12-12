// AP CSP · Midterm Practice 3 · 40 multiple choice and 4 written responses, in the shape of the real Midterm
// Numbers 1 to 10 are Conditionals and Booleans, 11 to 20 Lists and loops, 21 to 30 Procedures and parameters,
// 31 to 40 Errors and tracing. The same ideas as the Midterm at each number, in different functions, data, and bugs.
// Numbers 41 to 44 are four written responses, one of each kind, about one printed lookup feature that is in no review item or form: the Song Book.
// The prompts differ from Practice 1 and 2 where they can: 2026 2(a), 2025 Set 1 2(b), 2026 2(c), and 2024 Set 2 2(c).
// Same item shape as decks/csp-q4/midterm-p2.js. Every block of code here is checked on .NET 10 by tools/verify.mjs.
// An item's feedback ends (in facts) with one sentence on answering the same prompt on the Midterm.
// released: the released prompt, as year, set and part ("2024s1-2b", "2026-q1"); the field prompt already holds the prompt's text.

// ---------------------------------------------------------------- the released prompts, word for word
const P_ALGO = "Consider the first iteration statement in the Procedure section of your Personalized Project Reference. Identify the variable(s) that determine when the iteration statement stops iterating. Identify specific values for the variable(s) that will cause the iteration statement to stop. Explain why these value(s) would cause the iteration statement to stop. If there are no such variable(s) or specific value(s), explain how the iteration statement stops.";
const P_PROC = "Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Suppose another programmer modifies the code within this procedure. Describe a modification the other programmer could make that would cause this procedure to have a logic error. Describe how the behavior of this procedure would change because of the error.";
const P_NOLIST = "Consider the list included in part (i) of the List section of your Personalized Project Reference. Explain how the list uses abstraction to manage complexity in your program. Suppose the list was not included in your program. Describe how you would need to adjust the code segment in part (ii) of the List section of your Personalized Project Reference so that it has the same behavior. If it is not possible to have the same behavior without the use of the list, explain why.";
const P_PARAMS = "Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.";

const FILES = ["MyFeature.cs", "Program.cs"];

const NOTE_ALGO = "One point, earned or not, as on the exam, and only when both halves are there: the variables, and values for them with the reason they stop the loop.";
const NOTE_PROC = "One point, earned or not, as on the exam. A crash is a logic error if the response explains when and why it happens. A syntax error is not, and a change outside the procedure earns nothing.";
const NOTE_NOLIST = "One point, earned or not, as on the exam, and only when both halves are there. \"The list is not used in part (ii)\" earns nothing.";
const NOTE_PARAMS = "One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how the list manages complexity instead of the parameters.";

// ---------------------------------------------------------------- the multiple choice, in code the items print
const Q01 = `string TileWord(char tile)
{
    if (tile == '~') return "water";
    else if (tile == '^') return "spikes";
    else if (tile == '=') return "bridge";
    else if (tile == '%') return "moss";
    else if (tile == '&') return "statue";
    return "unknown";
}

Console.WriteLine(TileWord('=') + " " + TileWord('*'));`;

const Q02 = `string Footing(int depth)
{
    if (depth < 2) return "dry";
    else if (depth <= 5) return "wade";
    else return "swim";
}

Console.WriteLine(Footing(2) + " " + Footing(5));`;

const Q03 = `int Soak(int hit, int ward)
{
    if (ward >= hit) return 0;
    return hit - ward;
}

Console.WriteLine(Soak(7, 3) + " " + Soak(4, 4) + " " + Soak(2, 6));`;

const Q04 = `bool CanRest(bool foesNear, int hp, int maxHp)
{
    if (!foesNear && hp < maxHp)
    {
        return true;
    }
    return false;
}

Console.WriteLine(CanRest(true, 2, 8) + " " + CanRest(false, 8, 8) + " " + CanRest(false, 5, 9));`;

const Q05 = `bool ShouldCamp(int torches, bool lost, int day)
{
    return (torches == 0 || lost) && day > 2;
}`;

const Q06_CHAIN = `if (command == "look")
{
    Console.WriteLine("A damp cave.");
}
else if (command.Length > 6)
{
    Console.WriteLine("That is too long.");
}
else if (command == "look up")
{
    Console.WriteLine("You see a crack in the roof.");
}
else
{
    Console.WriteLine("Try again.");
}`;
const Q06_RUN = `string command = "look up";
${Q06_CHAIN}`;

const Q07 = `int Rank(int xp)
{
    int stars = 0;
    if (xp >= 10) stars = stars + 1;
    if (xp >= 25) stars = stars + 2;
    if (xp > 50) stars = stars + 4;
    return stars;
}

Console.WriteLine(Rank(50));`;

const Q08 = `string Weather(int day)
{
    if (day % 4 == 0 && day % 10 == 0) return "storm";
    else if (day % 5 == 0) return "fog";
    else if (day % 4 == 0) return "rain";
    else return "clear";
}

Console.WriteLine(Weather(20) + " " + Weather(30));`;

const Q09_FN = `string Chest()
{
    int roll = Roll(1, 20);
    if (roll > 15) return "jewel";
    else if (roll > 10) return "ore";
    else if (roll == 1) return "snake";
    else return "ashes";
}`;
const Q09_RUN = `int Roll(int low, int high)
{
    return 15;
}

Console.WriteLine(Chest());

${Q09_FN}`;

const INDEXOFNAME = `int IndexOfName(List<string> names, string name)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == name) return i;
    }
    return -1;
}`;
const Q10_FN = `int Hire(List<string> party, List<int> purse, string name, int cost)
{
    int p = IndexOfName(party, name);
    if (p == -1)
    {
        Console.WriteLine(name + " is not here.");
        return 0;
    }
    else if (purse[p] < cost)
    {
        Console.WriteLine(name + " cannot pay.");
        return purse[p];
    }
    else
    {
        Console.WriteLine(name + " pays " + cost + ".");
        return purse[p] - cost;
    }
}`;
const Q10_RUN = `List<string> party = new List<string> { "Pip", "Ivo", "Sabi" };
List<int> purse = new List<int> { 4, 9, 2 };
int left = Hire(party, purse, "Ivo", 9);
Console.WriteLine(left);

${Q10_FN}

${INDEXOFNAME}`;

const Q11 = `List<string> trail = new List<string>();
trail.Add("cave");
trail.Add("bridge");
trail.Add("tower");
trail.Add("bridge");
Console.WriteLine(trail.Count + " " + trail[2]);`;

const Q12 = `List<int> depth = new List<int> { 3, 8, 1, 6, 4, 7 };
Console.WriteLine(depth[depth.Count - 2] + depth[1]);`;

const Q13 = `int CountBetween(List<int> heights, int low, int high)
{
    int count = 0;
    for (int i = 0; i < heights.Count; i++)
    {
        if (heights[i] > low && heights[i] <= high) count = count + 1;
    }
    return count;
}

List<int> heights = new List<int> { 3, 7, 5, 9, 5, 2 };
Console.WriteLine(CountBetween(heights, 3, 5));`;

const Q14 = `int FirstAbove(List<int> heat, int limit)
{
    for (int i = 0; i < heat.Count; i++)
    {
        if (heat[i] > limit) return i;
    }
    return -1;
}

List<int> heat = new List<int> { 4, 9, 6, 12 };
Console.WriteLine(FirstAbove(heat, 8));`;

const Q15 = `List<int> costs = new List<int> { 6, 2, 5, 3 };
int purse = 20;
for (int i = 0; i < costs.Count; i++)
{
    purse = purse - costs[i];
}
Console.WriteLine(purse);`;

const Q16 = `int LongestName(List<string> names)
{
    int best = 0;
    for (int i = 1; i < names.Count; i++)
    {
        if (names[i].Length >= names[best].Length)
        {
            best = i;
        }
    }
    return best;
}

List<string> names = new List<string> { "Pip", "Sabi", "Tull", "Ivo" };
Console.WriteLine(LongestName(names));`;

const LEVEL_17 = `List<string> level = new List<string>();
level.Add("#######");
level.Add("#..~..#");
level.Add("#.&#K.#");
level.Add("#~..K.#");
level.Add("#######");`;
const Q17 = `int RowOf(List<string> level, char tile)
{
    for (int y = 0; y < level.Count; y++)
    {
        if (level[y].IndexOf(tile) != -1) return y;
    }
    return -1;
}

${LEVEL_17}
Console.WriteLine(RowOf(level, 'K'));`;

const Q18 = `List<string> level = new List<string>();
level.Add("#####");
level.Add("#@.K#");
level.Add("#.~.#");
level.Add("#&..#");
string line = "";
for (int i = 0; i < level.Count; i++)
{
    line = line + level[i][i];
}
Console.WriteLine(line);`;

const Q19 = `void DropLast(List<string> pack, string item)
{
    for (int i = pack.Count - 1; i >= 0; i--)
    {
        if (pack[i] == item)
        {
            pack.RemoveAt(i);
            return;
        }
    }
}

List<string> pack = new List<string> { "bread", "flint", "bread", "candle" };
DropLast(pack, "bread");
Console.WriteLine(pack.Count + " " + pack[1]);`;

const Q20 = `List<int> hp = new List<int> { 0, 4, 0, 0, 7 };
for (int i = hp.Count - 1; i >= 0; i--)
{
    if (hp[i] == 0)
    {
        hp.RemoveAt(i);
    }
}
Console.WriteLine(hp.Count + " " + hp[0]);`;

const Q21 = `int Rest(int hp, int bonus)
{
    hp = hp + bonus;
    bonus = 0;
    return hp;
}

int hp = 3;
int bonus = 5;
int after = Rest(hp, bonus);
Console.WriteLine(hp + " " + bonus + " " + after);`;

const Q22 = `int Stock(List<string> shelf, string item, int count)
{
    shelf.Add(item);
    count = count + 1;
    return shelf.Count;
}

List<string> shelf = new List<string> { "bread" };
int count = 1;
Stock(shelf, "flint", count);
Stock(shelf, "candle", count);
Console.WriteLine(shelf.Count + " " + count);`;

const Q23_FN = `int Share(int gold, int people)
{
    return gold / people;
}`;
const Q23_RUN = `${Q23_FN}

Console.WriteLine(Share(3, 20));`;

const Q24 = `int Bonus(int level)
{
    Console.Write(level + " ");
    return level * 2;
}

int b = Bonus(3);
Bonus(5);
Console.WriteLine(b);`;

const Q25 = `int Tally(List<int> coins)
{
    int sum = 0;
    for (int i = 0; i < coins.Count; i++)
    {
        sum = sum + coins[i];
    }
    return sum;
}

List<int> coins = new List<int> { 2, 3 };
int sum = 10;
sum = sum + Tally(coins);
Console.WriteLine(sum);`;

const BANNER = `string Banner(string text, char edge, int width)
{
    string side = "";
    for (int i = 0; i < width; i++)
    {
        side = side + edge;
    }
    return side + "\\n" + text + "\\n" + side;
}`;

const Q27 = `string RunOf(char c, int times)
{
    string s = "";
    for (int i = 0; i < times; i++)
    {
        s = s + c;
    }
    return s;
}

Console.WriteLine(RunOf('#', 6));
Console.WriteLine("#" + RunOf('.', 4) + "#");
Console.WriteLine(RunOf('#', 6));`;

const Q28 = `int Halve(int n)
{
    return n / 2;
}

int Boost(int n)
{
    return n + 3;
}

Console.WriteLine(Halve(Boost(Boost(9))));`;

const Q29 = `string Shorten(string name, int keep)
{
    if (name.Length <= keep) return name;
    return name.Substring(0, keep) + ".";
}

Console.WriteLine(Shorten("Sabi", 4) + " " + Shorten("Tullamore", 3));`;

const STEPS = `int Steps(int fromX, int toX, int speed)
{
    return (toX - fromX) / speed;
}`;
const Q30_RUN = `Console.WriteLine(Steps(2, 9));

${STEPS}`;

const Q31 = `List<string> rooms = new List<string> { "hall", "crypt", "vault", "well", "gate" };
List<int> route = new List<int> { 2, 0, 5 };
Console.WriteLine(rooms[route[1]] + " " + rooms[route[2]]);`;

const Q32 = `string FirstWet(List<string> rooms, List<bool> wet)
{
    for (int i = 1; i < rooms.Count; i++)
    {
        if (wet[i]) return rooms[i];
    }
    return "none";
}

List<string> rooms = new List<string> { "well", "hall", "den" };
List<bool> wet = new List<bool> { true, false, true };
Console.WriteLine(FirstWet(rooms, wet));`;

const Q33_FN = `int Average(List<int> scores)
{
    int total = 0;
    for (int i = 0; i < scores.Count; i++)
    {
        total = total + scores[i];
    }
    return total / scores.Count;
}`;
const Q33_RUN = `List<int> scores = new List<int>();
Console.WriteLine(Average(scores));

${Q33_FN}`;

const Q34_FN = `string Fence(int posts, int gap)
{
    string s = "";
    for (int i = 0; i < posts; i++)
    {
        s = s + "|";
        if (i < posts - 1)
        {
            for (int g = 0; g < gap; g++)
            {
                s = s + "_";
            }
        }
    }
    return s;
}`;
const Q34_RUN = `Console.WriteLine(Fence(3, 2));

${Q34_FN}`;

const Q35 = `int runs = 0;
for (int row = 1; row <= 3; row++)
{
    for (int col = row; col <= 4; col++)
    {
        runs = runs + 1;
    }
}
Console.WriteLine(runs);`;

const Q36 = `List<int> hp = new List<int> { 2, 1, 1, 5, 1 };
for (int i = 0; i < hp.Count; i++)
{
    if (hp[i] < 2)
    {
        hp.RemoveAt(i);
    }
}
Console.WriteLine(string.Join(" ", hp));`;

const Q37_FN = `int MaxOf(List<int> temps)
{
    int best = 0;
    for (int i = 0; i < temps.Count; i++)
    {
        if (temps[i] > best)
        {
            best = temps[i];
        }
    }
    return best;
}`;
const Q37_RUN = `int MaxOfOk(List<int> temps)
{
    int best = temps[0];
    for (int i = 0; i < temps.Count; i++)
    {
        if (temps[i] > best)
        {
            best = temps[i];
        }
    }
    return best;
}
void Show(List<int> temps)
{
    Console.WriteLine(MaxOf(temps) + " " + MaxOfOk(temps));
}
Show(new List<int> { -4, -9, -2 });
Show(new List<int> { 3, 8, 5 });
Show(new List<int> { 0, 7, 2 });
Show(new List<int> { 6, -1, -3 });

${Q37_FN}`;

const Q38 = `int light = 5;
for (int turn = 1; turn <= 7; turn++)
{
    if (turn % 3 == 0)
    {
        light = light + 4;
    }
    else
    {
        light = light - 1;
    }
    if (light > 6)
    {
        light = 6;
    }
}
Console.WriteLine(light);`;

const Q39_FN = `bool IsBlocked(List<string> level, int x, int y)
{
    return level[y][x] == '#' || y >= level.Count;
}`;
const Q39 = `${Q39_FN}

List<string> level = new List<string>();
level.Add("#####");
level.Add("#..&#");
level.Add("#.~.#");
level.Add("#####");
Console.WriteLine(IsBlocked(level, 2, 4));`;

const Q40_FN = `int CountRises(List<int> h)
{
    int rises = 0;
    for (int i = 1; i < h.Count; i++)
    {
        if (h[i] > h[0])
        {
            rises = rises + 1;
        }
    }
    return rises;
}`;
const Q40_RUN = `List<int> h = new List<int> { 4, 6, 5, 7, 2 };
Console.WriteLine(CountRises(h));

${Q40_FN}`;

// ---------------------------------------------------------------- the Song Book (41 to 44)
const FIND_SONG = `string FindSong(List<string> book, string title)
{
    for (int i = 0; i < book.Count; i++)
    {
        if (book[i] == title)
        {
            return title + " is song " + (i + 1) + " of " + book.Count + ".";
        }
    }
    return "You do not know " + title + ".";
}`;
const SONG_IN = `string SongIn(int room)
{
    if (room == 1) return "Ember";
    else if (room == 2) return "Rain";
    else if (room == 3) return "Echo";
    else return "Hum";
}`;
const SONG_FILE = `// Procedure (i)
${FIND_SONG}

// Used to fill the list in List (i)
${SONG_IN}

// List (ii): the for loop in FindSong that goes over book.`;
const SONG_NEW = `List<string> songs = new List<string>();`;
const SONG_FILL = `if (tile == 'S')
{
    songs.Add(SongIn(room));
}`;
const SONG_CALL = `Console.WriteLine(FindSong(songs, title));`;
const SONG_PROGRAM = `// List (i): songs, made in Program.cs
${SONG_NEW}

// ... and added to when the player steps on an S tile, where room is the number of the room
${SONG_FILL}

// Procedure (ii), where title is the word the player typed after song
${SONG_CALL}`;

// The printed code, in the order the game runs it, after the player learns a song in each room given,
// then the call in Procedure (ii) for each title given. proc is FindSong, or a changed copy of it.
const songRun = (rooms, titles, proc = FIND_SONG) => `List<int> visited = new List<int> { ${rooms.join(", ")} };
${SONG_NEW}
for (int k = 0; k < visited.Count; k++)
{
int room = visited[k];
char tile = 'S';
${SONG_FILL}
}
foreach (string title in new List<string> { ${titles.map((t) => `"${t}"`).join(", ")} })
{
${SONG_CALL}
}
${proc}
${SONG_IN}`;
const THREE = [1, 2, 3];
// songs = Ember, Rain, Echo
const rep = (code, from, to) => {
  if (!code.includes(from)) throw new Error("rep: not found: " + from);
  return code.replace(from, to);
};
// Without the list: four variables, a count, and a chain in place of the loop (the model answer for 43).
const NOLIST_RUN = `string song1 = "";
string song2 = "";
string song3 = "";
string song4 = "";
int known = 0;
foreach (int room in new List<int> { 1, 2, 3 })
{
    known = known + 1;
    if (known == 1) song1 = SongIn(room);
    else if (known == 2) song2 = SongIn(room);
    else if (known == 3) song3 = SongIn(room);
    else if (known == 4) song4 = SongIn(room);
}
foreach (string title in new List<string> { "Ember", "Rain", "Echo", "Hum" })
{
    Console.WriteLine(FindSong(song1, song2, song3, song4, known, title));
}
string FindSong(string song1, string song2, string song3, string song4, int known, string title)
{
    if (known >= 1 && song1 == title) return title + " is song 1 of " + known + ".";
    else if (known >= 2 && song2 == title) return title + " is song 2 of " + known + ".";
    else if (known >= 3 && song3 == title) return title + " is song 3 of " + known + ".";
    else if (known >= 4 && song4 == title) return title + " is song 4 of " + known + ".";
    return "You do not know " + title + ".";
}
${SONG_IN}`;
const OUT_THREE = "Ember is song 1 of 3.\nRain is song 2 of 3.\nEcho is song 3 of 3.\nYou do not know Hum.";

const items = [
  // ================================================================ 1 to 10: Conditionals and Booleans
  {
    id: "pm3-01", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: `This function is in the game.`,
    code: Q01,
    question: `What is printed?`,
    choices: [`bridge unknown`, `spikes unknown`, `bridge statue`, `bridge`],
    why: [
      `'=' matches the third test, so the first call returns "bridge". '*' matches none of the five tests, so the second call reaches the last line and returns "unknown".`,
      `spikes unknown is one test too early. "spikes" belongs to '^', the second test, and '=' is the third.`,
      `bridge statue gives '*' the result of the last test. '*' is not '&', so no test is true and the function returns "unknown".`,
      `bridge leaves out the second word. A tile that matches no test still gets a return value, the "unknown" on the last line.`,
    ],
    answer: 0,
    verify: { out: "bridge unknown" },
  },
  {
    id: "pm3-02", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: `This function is in the game.`,
    code: Q02,
    question: `What is printed?`,
    choices: [`wade wade`, `dry wade`, `wade swim`, `dry swim`],
    why: [
      `2 < 2 is false, so Footing(2) goes on to the next test. 2 <= 5 is true, so it returns "wade". For 5, 5 < 2 is false and 5 <= 5 is true, so it returns "wade" too.`,
      `dry wade treats 2 < 2 as true. A number is not less than itself, so 2 is not "dry".`,
      `wade swim treats 5 <= 5 as false. The test is less than or equal, so 5 passes it.`,
      `dry swim gets both edges wrong. 2 < 2 is false and 5 <= 5 is true, so both calls return "wade".`,
    ],
    answer: 0,
    verify: { out: "wade wade" },
  },
  {
    id: "pm3-03", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: `Soak works out how much of a hit gets past a magic ward.`,
    code: Q03,
    question: `What is printed?`,
    choices: [`4 0 0`, `4 0 -4`, `-4 0 4`, `4 4 2`],
    why: [
      `For 7 and 3, the ward is smaller, so Soak returns 7 - 3, which is 4. For 4 and 4, 4 >= 4 is true, so it returns 0. For 2 and 6, 6 >= 2 is true, so it returns 0.`,
      `4 0 -4 skips the first test on the last call. 6 >= 2 is true, so Soak returns 0 before it ever subtracts.`,
      `-4 0 4 subtracts the hit from the ward. The function subtracts the ward from the hit, and only when the ward is smaller.`,
      `4 4 2 returns the hit when the ward is big enough. The line under the test returns 0, not hit.`,
    ],
    answer: 0,
    verify: { out: "4 0 0" },
  },
  {
    id: "pm3-04", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `CanRest decides whether the party can stop to heal.`,
    code: Q04,
    question: `What is printed?`,
    choices: [`False False True`, `True False False`, `True True True`, `False True True`],
    why: [
      `Call 1: foesNear is true, so !foesNear is false and the && is false. Call 2: hp < maxHp is 8 < 8, which is false. Call 3: !foesNear is true and 5 < 9 is true, so CanRest returns true.`,
      `True False False drops the ! in the first part. !foesNear is true only when no foes are near.`,
      `True True True reads && as ||. With &&, both parts must be true, and that happens only in the third call.`,
      `False True True reads hp < maxHp as hp <= maxHp. 8 is not less than 8, so the second call is false.`,
    ],
    answer: 0,
    verify: { out: "False False True" },
  },
  {
    id: "pm3-05", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: `The party makes camp when ShouldCamp returns true.`,
    code: Q05,
    question: `Which call returns true?`,
    mono: true,
    choices: [`ShouldCamp(0, false, 3)`, `ShouldCamp(4, true, 2)`, `ShouldCamp(1, false, 5)`, `ShouldCamp(0, true, 1)`],
    why: [
      `torches == 0 is true, so the part in parentheses is true. day > 2 is 3 > 2, which is true. true && true is true.`,
      `lost is true, so the parentheses are true, but day > 2 is 2 > 2, which is false. The && needs both sides.`,
      `day > 2 is true, but torches is 1 and lost is false, so the parentheses are false. The result is false.`,
      `The parentheses are true, but day > 2 is 1 > 2, which is false. The && makes the whole result false.`,
    ],
    answer: 0,
    verify: {
      run: `${Q05}

Console.WriteLine(ShouldCamp(0, false, 3));
Console.WriteLine(ShouldCamp(4, true, 2));
Console.WriteLine(ShouldCamp(1, false, 5));
Console.WriteLine(ShouldCamp(0, true, 1));`,
      out: "True\nFalse\nFalse\nFalse",
    },
  },
  {
    id: "pm3-06", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: `This is part of the chain of commands in Program.cs, where command is what the player typed. The player types look up.`,
    code: Q06_CHAIN,
    question: `What is printed?`,
    choices: [`That is too long.`, `You see a crack in the roof.`, `A damp cave.`, `Try again.`],
    why: [
      `"look up" is not "look", so the first test is false. "look up" has 7 characters, counting the space, and 7 > 6 is true. The chain stops at the second test.`,
      `That line matches the command exactly, but its test is third. The second test is already true, so the chain never reaches it.`,
      `That line is only for the command look by itself. "look up" is a different string.`,
      `That line is for the else. The second test is true, so the else never runs.`,
    ],
    answer: 0,
    verify: { run: Q06_RUN, out: "That is too long." },
  },
  {
    id: "pm3-07", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: `Rank gives a hero stars for experience points.`,
    code: Q07,
    question: `What is printed?`,
    choices: [`3`, `7`, `1`, `2`],
    why: [
      `These are three separate if statements, so each test is checked. 50 >= 10 adds 1, and 50 >= 25 adds 2. 50 > 50 is false, so nothing more is added. stars is 3.`,
      `7 reads 50 > 50 as true. A number is not greater than itself, so the 4 is not added.`,
      `1 stops after the first true test, as an else if chain would. These are separate ifs, so the second one also adds.`,
      `2 keeps only the last true test. Each if adds to stars, so the 1 and the 2 both count.`,
    ],
    answer: 0,
    verify: { out: "3" },
  },
  {
    id: "pm3-08", skill: "byhand", type: "mcq", difficulty: "moderate",
    stem: `Weather picks the weather for a day of the trip.`,
    code: Q08,
    question: `What is printed?`,
    choices: [`storm fog`, `storm storm`, `rain fog`, `storm clear`],
    why: [
      `20 % 4 is 0 and 20 % 10 is 0, so the first test is true and Weather(20) is "storm". 30 % 4 is 2, so the first test is false. 30 % 5 is 0, so Weather(30) is "fog".`,
      `storm storm reads the && as ||. 30 % 10 is 0, but 30 % 4 is 2, and && needs both parts.`,
      `rain fog takes the last true test for 20. The chain stops at the first true test, and for 20 that is the storm test.`,
      `storm clear misses the fog test for 30. 30 % 5 is 0, so the second test is true.`,
    ],
    answer: 0,
    verify: { out: "storm fog" },
  },
  {
    id: "pm3-09", skill: "byhand", type: "mcq", difficulty: "easy",
    stem: `This function is in the game. Suppose Roll(1, 20) returns 15.`,
    code: Q09_FN,
    question: `What does Chest() return?`,
    choices: [`"ore"`, `"jewel"`, `"ashes"`, `"snake"`],
    why: [
      `roll is 15. 15 > 15 is false, so it is not a jewel. 15 > 10 is true, so Chest returns "ore".`,
      `"jewel" reads > as >=. 15 is not greater than 15.`,
      `"ashes" skips the ore test. 15 > 10 is true, so the chain stops there.`,
      `"snake" is only for a roll of exactly 1. The roll here is 15.`,
    ],
    answer: 0,
    verify: { run: Q09_RUN, out: "ore" },
  },
  {
    id: "pm3-10", skill: "byhand", type: "mcq", difficulty: "difficult",
    stem: `Hire asks a member of the party to pay for a guide. IndexOfName returns the index of the first name that matches, or -1. The party is Pip, Ivo and Sabi, in that order, and purse holds 4, 9 and 2.`,
    code: Q10_FN,
    question: `What does Hire(party, purse, "Ivo", 9) print, and what does it return?`,
    choices: [
      `It prints Ivo pays 9. and returns 0.`,
      `It prints Ivo cannot pay. and returns 9.`,
      `It prints Ivo pays 9. and returns index 1.`,
      `It prints Ivo cannot pay. and returns 0.`,
    ],
    why: [
      `Ivo is at index 1, so p is 1. purse[1] is 9, and 9 < 9 is false, so the else runs. It prints the pay line and returns 9 - 9, which is 0.`,
      `This reads purse[p] < cost as <=. Ivo has exactly 9, which is enough, so the second branch is skipped.`,
      `This returns p, the index of Ivo. The else returns purse[p] - cost, the gold Ivo has left, which is 0.`,
      `The return of 0 is right, but the line is wrong. 9 < 9 is false, so the cannot pay branch does not run.`,
    ],
    answer: 0,
    verify: { run: Q10_RUN, out: "Ivo pays 9.\n0" },
  },

  // ================================================================ 11 to 20: Lists and loops
  {
    id: "pm3-11", skill: "index", type: "mcq", difficulty: "easy",
    stem: `Consider the following code segment.`,
    code: Q11,
    question: `What is printed?`,
    choices: [`4 tower`, `4 bridge`, `3 tower`, `3 bridge`],
    why: [
      `Four items were added, so Count is 4. trail[2] is the third item, tower.`,
      `4 bridge reads trail[2] as the second item. Index 0 is the first, so index 2 is the third.`,
      `3 tower gives the last index, not the Count. There are four items, at indexes 0 to 3.`,
      `3 bridge counts from 1 for both. Count is 4, and trail[2] is tower.`,
    ],
    answer: 0,
    verify: { out: "4 tower" },
  },
  {
    id: "pm3-12", skill: "index", type: "mcq", difficulty: "moderate",
    stem: `Consider the following code segment.`,
    code: Q12,
    question: `What is printed?`,
    choices: [`12`, `14`, `7`, `48`],
    why: [
      `Count is 6, so depth[depth.Count - 2] is depth[4], which is 4. depth[1] is 8. Both are int values, so + adds them: 12.`,
      `14 reads depth[4] as the fourth item, 6. Index 4 is the fifth item, 4.`,
      `7 reads depth[1] as the first item, 3. Index 1 is the second item, 8.`,
      `48 joins the two numbers as text. They are both int values, so + adds them.`,
    ],
    answer: 0,
    verify: { out: "12" },
  },
  {
    id: "pm3-13", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: `CountBetween counts the heights in a range.`,
    code: Q13,
    question: `What is printed?`,
    choices: [`2`, `3`, `10`, `6`],
    why: [
      `The test needs a height above 3 and at most 5. Only the two 5 values pass. 3 is not above 3, and 7 and 9 are above 5.`,
      `3 also counts the 3. The test is heights[i] > low, and 3 is not greater than 3.`,
      `10 adds up the values that pass. The function adds 1 for each, not the value.`,
      `6 counts every item. count goes up only when both parts of the && are true.`,
    ],
    answer: 0,
    verify: { out: "2" },
  },
  {
    id: "pm3-14", skill: "listloop", type: "mcq", difficulty: "easy",
    stem: `FirstAbove looks for the first reading above a limit.`,
    code: Q14,
    question: `What is printed?`,
    choices: [`1`, `9`, `3`, `-1`],
    why: [
      `heat[0] is 4, which is not above 8. heat[1] is 9, which is. The function returns the index, 1, and stops.`,
      `9 is the value at that index. FirstAbove returns i, not heat[i].`,
      `3 is the index of the last reading above 8. The return ends the loop at the first one.`,
      `-1 is only for a list with nothing above the limit. 9 and 12 are both above 8.`,
    ],
    answer: 0,
    verify: { out: "1" },
  },
  {
    id: "pm3-15", skill: "totals", type: "mcq", difficulty: "moderate",
    stem: `The party buys four things, one after another.`,
    code: Q15,
    question: `What is printed?`,
    choices: [`4`, `16`, `7`, `36`],
    why: [
      `purse starts at 20. The loop takes away 6, 2, 5 and 3, which leaves 14, 12, 7 and then 4.`,
      `16 is the total of the costs. The line prints what is left in purse.`,
      `7 stops before the last cost. i < costs.Count lets the loop reach index 3, so the 3 is taken away too.`,
      `36 adds the costs to purse. The line in the loop subtracts.`,
    ],
    answer: 0,
    verify: { out: "4" },
  },
  {
    id: "pm3-16", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: `LongestName gives the index of the longest name.`,
    code: Q16,
    question: `What is printed?`,
    choices: [`2`, `1`, `4`, `3`],
    why: [
      `best starts at 0, Pip. Sabi has 4 letters, more than 3, so best becomes 1. Tull also has 4, and 4 >= 4 is true, so best becomes 2. Ivo has 3, so best stays 2.`,
      `1 is the first of the two longest names. The test is >=, so a tie moves best to the later name.`,
      `4 is the length of the longest name. The function returns an index.`,
      `3 is the last index. Ivo has only 3 letters, so the test is false for it.`,
    ],
    answer: 0,
    verify: { out: "2" },
  },
  {
    id: "pm3-17", skill: "grid", type: "mcq", difficulty: "easy",
    stem: `RowOf returns the y of the first row that holds a tile, or -1. IndexOf gives -1 when the tile is not in the row. level is built below.`,
    code: Q17,
    question: `What is printed?`,
    choices: [`2`, `4`, `3`, `-1`],
    why: [
      `Rows 0 and 1 have no K. Row 2, "#.&#K.#", has one, so RowOf returns 2.`,
      `4 is the x of the K in row 2. RowOf returns y, the number of the row.`,
      `3 is the row of the second K. The return stops the loop at the first row with a K.`,
      `-1 is only for a level with no K. There are two.`,
    ],
    answer: 0,
    verify: { out: "2" },
  },
  {
    id: "pm3-18", skill: "grid", type: "mcq", difficulty: "moderate",
    stem: `Consider the following code segment.`,
    code: Q18,
    question: `What is printed?`,
    choices: [`#@~.`, `#@.K`, `####`, `#..#`],
    why: [
      `level[i][i] takes row i and the character at index i in it. That gives # from row 0, @ from row 1, ~ from row 2, and a dot from row 3.`,
      `#@.K is the first four characters of row 1. The loop takes one character from each row.`,
      `#### is column 0, the left wall. The column changes with i, just as the row does.`,
      `#..# counts the characters in each row from 1. Index 1 in row 1 is the @, not the dot after it.`,
    ],
    answer: 0,
    verify: { out: "#@~." },
  },
  {
    id: "pm3-19", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: `DropLast is in the game.`,
    code: Q19,
    question: `What is printed?`,
    choices: [`3 flint`, `3 bread`, `2 candle`, `4 flint`],
    why: [
      `The loop starts at the end, so the first bread it finds is the one at index 2. It removes that one and returns. The list is bread, flint, candle, so pack[1] is flint.`,
      `3 bread removes the first bread instead. The loop counts down from the end, so it reaches the second bread first.`,
      `2 candle removes both breads. The return ends the function after one removal.`,
      `4 flint treats the list as a copy. DropLast changes the real pack.`,
    ],
    answer: 0,
    verify: { out: "3 flint" },
  },
  {
    id: "pm3-20", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: `This code is meant to remove every 0 from the list.`,
    code: Q20,
    question: `What is printed?`,
    choices: [`2 4`, `3 4`, `2 7`, `5 0`],
    why: [
      `The loop goes from the end to the start. When an item is removed, only the items after it move, and those have already been checked. All three 0 values go, and 4 and 7 are left.`,
      `3 4 is what a loop going forward gives, when a 0 right after a removed 0 is skipped. Going backward, nothing is skipped.`,
      `2 7 reverses the list. The loop reads the items backward, but it does not change their order.`,
      `5 0 means nothing was removed. The test is true for three items.`,
    ],
    answer: 0,
    verify: { out: "2 4" },
  },

  // ================================================================ 21 to 30: Procedures and parameters
  {
    id: "pm3-21", skill: "rewrite", type: "mcq", difficulty: "easy",
    stem: `This function is in the game.`,
    code: Q21,
    question: `What is printed?`,
    choices: [`3 5 8`, `8 0 8`, `8 5 8`, `3 0 8`],
    why: [
      `Rest gets copies of hp and bonus. It changes its own copies and returns 8. The hp and bonus in Program.cs stay 3 and 5, and after is 8.`,
      `8 0 8 treats the parameters as the same variables as Program.cs. A number is copied into a parameter, so both stay the same.`,
      `8 5 8 changes hp but not bonus. Neither one changes, because both are copies.`,
      `3 0 8 changes bonus but not hp. bonus = 0 changes only the copy inside Rest.`,
    ],
    answer: 0,
    verify: { out: "3 5 8" },
  },
  {
    id: "pm3-22", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `This function is in the game. The two calls do nothing with what Stock returns.`,
    code: Q22,
    question: `What is printed?`,
    choices: [`3 1`, `1 1`, `3 3`, `1 3`],
    why: [
      `The list is shared with the function, so both Add calls change the real shelf, and it holds 3 items. count is a number, so Stock changes only its copy. count stays 1.`,
      `1 1 treats the list as a copy. A list passed to a function is the same list, so Add changes it.`,
      `3 3 treats count like the list. An int is copied into the parameter, so the count in Program.cs never changes.`,
      `1 3 has it backward. The list is shared and the number is copied.`,
    ],
    answer: 0,
    verify: { out: "3 1" },
  },
  {
    id: "pm3-23", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `Share divides gold evenly among the party. The programmer meant Share(20, 3) but wrote Share(3, 20).`,
    code: Q23_FN,
    question: `What does the call Share(3, 20) return?`,
    choices: [`0`, `6`, `0.15`, `7`],
    why: [
      `The arguments go in order, so gold is 3 and people is 20. 3 / 20 with two int values drops the fraction, so the result is 0.`,
      `6 is the call the programmer meant, Share(20, 3). The call as written puts 3 in gold.`,
      `0.15 keeps the fraction. Both values are int, so the division gives a whole number.`,
      `7 rounds 20 / 3 up. The call is Share(3, 20), and int division never rounds up.`,
    ],
    answer: 0,
    verify: { run: Q23_RUN, out: "0" },
  },
  {
    id: "pm3-24", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `Bonus prints the level it gets, then returns a value. Console.Write prints without moving to a new line.`,
    code: Q24,
    question: `What is printed?`,
    choices: [`3 5 6`, `3 6`, `6`, `3 5 10`],
    why: [
      `Bonus(3) prints 3 and returns 6, which goes in b. Bonus(5) still runs, so it prints 5, and its 10 is thrown away. The last line prints b, which is 6.`,
      `3 6 skips the second call. A call runs even when its returned value is not stored, so 5 is printed.`,
      `6 leaves out what Bonus prints. Each call runs the Console.Write inside it.`,
      `3 5 10 prints the second returned value. That 10 is not stored, and b still holds 6.`,
    ],
    answer: 0,
    verify: { out: "3 5 6" },
  },
  {
    id: "pm3-25", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `Tally is in the game. Program.cs has its own variable named sum.`,
    code: Q25,
    question: `What is printed?`,
    choices: [`15`, `5`, `10`, `20`],
    why: [
      `The sum inside Tally is a different variable from the sum in Program.cs. Tally returns 5, and Program.cs adds it to its own 10.`,
      `5 is what Tally returns. Program.cs adds that 5 to the 10 it already holds.`,
      `10 ignores the returned value. The line sum = sum + Tally(coins) stores the new total.`,
      `20 adds the coins twice, as if Tally also changed the sum in Program.cs. Tally changes only its own sum.`,
    ],
    answer: 0,
    verify: { out: "15" },
  },
  {
    id: "pm3-26", skill: "rewrite", type: "mcq", difficulty: "easy",
    stem: `This function header is in the game.`,
    code: `string Banner(string text, char edge, int width)`,
    question: `Which line prints a banner that says Victory with a row of 12 * above and below?`,
    mono: true,
    choices: [
      `Console.WriteLine(Banner("Victory", '*', 12));`,
      `Console.WriteLine(Banner("Victory", "*", 12));`,
      `Console.WriteLine(Banner(Victory, '*', 12));`,
      `Console.WriteLine(Banner("Victory", 12, '*'));`,
    ],
    why: [
      `The arguments match the parameters in order: the text as a string, the edge as a char in single quotes, then the width.`,
      `"*" in double quotes is a string. The edge parameter is a char, so the line does not build.`,
      `Victory without quotes is a variable name, and there is no variable called Victory. The line does not build.`,
      `The last two arguments are swapped. 12 cannot go in the char parameter, so the line does not build.`,
    ],
    answer: 0,
    verify: {
      cases: [
        { run: `Console.WriteLine(Banner("Victory", '*', 12));\n\n${BANNER}`, out: "************\nVictory\n************" },
        { run: `Console.WriteLine(Banner("Victory", "*", 12));\n\n${BANNER}`, error: "CS1503" },
        { run: `Console.WriteLine(Banner(Victory, '*', 12));\n\n${BANNER}`, error: "CS0103" },
        { run: `Console.WriteLine(Banner("Victory", 12, '*'));\n\n${BANNER}`, error: "CS1503" },
      ],
    },
  },
  {
    id: "pm3-27", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `RunOf is in the game. Program.cs uses it like this to draw a small room.`,
    code: Q27,
    question: `Which is the best explanation of how the parameter times manages complexity?`,
    choices: [
      `One RunOf builds a run of any length, so the walls and the floor need no separate code.`,
      `It makes RunOf run faster, because the loop can skip its work whenever times is a small number.`,
      `It holds every row of the room, so the game can draw the whole room with a single call to RunOf.`,
      `It fixes every row of the room at 6 characters, so no room in the game can ever come out too wide.`,
    ],
    why: [
      `times lets each call say how long its run is. The same RunOf draws the wall of 6 and the floor of 4.`,
      `Parameters do not change how fast code runs. They let one procedure be used with different values.`,
      `times is one number, not a list of rows. The room takes three calls, one for each row.`,
      `Nothing is fixed at 6. The floor call passes 4, and any call can pass another length.`,
    ],
    answer: 0,
    verify: { out: "######\n#....#\n######" },
  },
  {
    id: "pm3-28", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `These functions are in the game.`,
    code: Q28,
    question: `What is printed?`,
    choices: [`7`, `10`, `7.5`, `15`],
    why: [
      `The innermost call runs first. Boost(9) is 12, Boost(12) is 15, and Halve(15) is 15 / 2, which is 7 with int division.`,
      `10 runs the calls from the outside in: Halve(9) is 4, then 7, then 10. The call inside the parentheses has to run first.`,
      `7.5 keeps the fraction. n / 2 with an int n gives a whole number.`,
      `15 forgets the outer call. Halve takes the 15 and halves it.`,
    ],
    answer: 0,
    verify: { out: "7" },
  },
  {
    id: "pm3-29", skill: "rewrite", type: "mcq", difficulty: "moderate",
    stem: `Shorten cuts a long name down for the status bar. Substring(0, keep) gives the first keep characters.`,
    code: Q29,
    question: `What is printed?`,
    choices: [`Sabi Tul.`, `Sabi. Tul.`, `Sabi Tull.`, `Sabi Tullamore`],
    why: [
      `"Sabi" has 4 characters, and 4 <= 4 is true, so it comes back as it is. "Tullamore" is longer than 3, so it becomes its first 3 characters and a dot.`,
      `Sabi. reads <= as <. A name exactly keep long is returned as it is, with no dot.`,
      `Tull. takes one character too many. Substring(0, 3) gives 3 characters, at indexes 0, 1 and 2.`,
      `Sabi Tullamore reads <= as >=, so every name comes back whole. Only a name of keep characters or fewer is returned as it is.`,
    ],
    answer: 0,
    verify: { out: "Sabi Tul." },
  },
  {
    id: "pm3-30", skill: "rewrite", type: "mcq", difficulty: "easy",
    stem: `This function header is in the game.`,
    code: `int Steps(int fromX, int toX, int speed)

// in Program.cs
Console.WriteLine(Steps(2, 9));`,
    question: `What happens?`,
    choices: [
      `It does not build.`,
      `It prints 7.`,
      `It crashes with a DivideByZeroException.`,
      `It prints 0.`,
    ],
    why: [
      `Steps has three parameters and the call gives two. A call must give one argument for each parameter, so the program does not build.`,
      `7 is the distance from 2 to 9. The call is missing speed, so the program never runs.`,
      `This treats the missing speed as 0. A missing argument is not 0, and the program is stopped before it runs.`,
      `A missing argument does not make the function return 0. The program does not build.`,
    ],
    answer: 0,
    verify: { run: Q30_RUN, error: "CS7036" },
  },

  // ================================================================ 31 to 40: Errors and tracing
  {
    id: "pm3-31", skill: "index", type: "mcq", difficulty: "moderate",
    stem: `route holds the numbers of the rooms the party walks through, in order.`,
    code: Q31,
    question: `What happens?`,
    choices: [
      `It crashes.`,
      `It prints hall gate.`,
      `It prints vault gate.`,
      `It does not build.`,
    ],
    why: [
      `route[1] is 0, so the first part is rooms[0], hall. route[2] is 5, and rooms has 5 items at indexes 0 to 4. rooms[5] is past the end, so the program crashes while it runs, with an ArgumentOutOfRangeException.`,
      `hall gate reads index 5 as the fifth room. The fifth room is at index 4, and there is no index 5.`,
      `vault gate reads route[1] as the first number, 2, and index 5 as the fifth room. Both lists start at index 0.`,
      `A value from one list can be used as an index into another. The line builds, and the problem shows up when it runs.`,
    ],
    answer: 0,
    verify: { crash: "ArgumentOutOfRangeException" },
  },
  {
    id: "pm3-32", skill: "parallel", type: "mcq", difficulty: "moderate",
    stem: `A programmer changes int i = 0 to int i = 1 in FirstWet. rooms and wet are parallel lists.`,
    code: Q32,
    question: `What is printed?`,
    choices: [`den`, `well`, `none`, `hall`],
    why: [
      `The loop now starts at index 1 and skips the well. wet[1] is false, so it goes on. wet[2] is true, so it returns rooms[2], den.`,
      `well is the right answer, the first wet room. The changed loop never looks at index 0.`,
      `none is only for a list with no wet room at index 1 or later. The den is wet.`,
      `hall is the room at index 1, where the loop starts. wet[1] is false, so it is not returned.`,
    ],
    answer: 0,
    verify: { out: "den" },
  },
  {
    id: "pm3-33", skill: "totals", type: "mcq", difficulty: "moderate",
    stem: `Average is in the game. A player who has not finished a level has no scores yet.`,
    code: Q33_FN,
    question: `What happens when Average is called with an empty list?`,
    choices: [
      `It crashes.`,
      `It returns 0.`,
      `It returns 1.`,
      `It does not build.`,
    ],
    why: [
      `The loop does not run, so total is 0. scores.Count is 0 too, and 0 / 0 with int values cannot be done. The program builds, then crashes at the return line with a DivideByZeroException.`,
      `This thinks a loop that does not run makes the function give 0. The division still runs, and it divides by 0.`,
      `This treats 0 / 0 as 1. Division by 0 has no answer, so the program stops.`,
      `The code is valid, so it builds. The error happens only when the list is empty, while the program runs.`,
    ],
    answer: 0,
    verify: { run: Q33_RUN, crash: "DivideByZeroException" },
  },
  {
    id: "pm3-34", skill: "draw", type: "mcq", difficulty: "moderate",
    stem: `Fence draws a fence for the edge of the map.`,
    code: Q34_FN,
    question: `What does Fence(3, 2) return?`,
    choices: [`|__|__|`, `|__|__|__`, `|_|_|`, `|__|__`],
    why: [
      `Each pass adds a post. After the posts at i = 0 and i = 1, the test i < 2 is true and two _ are added. After the last post, i is 2 and the test is false.`,
      `|__|__|__ adds a gap after every post. The test i < posts - 1 leaves out the gap after the last post.`,
      `|_|_| has gaps of one. The inner loop runs while g < gap, so g is 0 and 1, which is two _ per gap.`,
      `|__|__ leaves out the last post. The outer loop runs three times, so there are three |.`,
    ],
    answer: 0,
    verify: { run: Q34_RUN, out: "|__|__|" },
  },
  {
    id: "pm3-35", skill: "forloop", type: "mcq", difficulty: "difficult",
    stem: `Consider the following code segment. The inner loop starts at the value of row.`,
    code: Q35,
    question: `What is printed?`,
    choices: [`9`, `12`, `6`, `3`],
    why: [
      `For row 1, col goes 1 to 4, which is 4 passes. For row 2, col goes 2 to 4, which is 3. For row 3, col goes 3 to 4, which is 2. 4 + 3 + 2 is 9.`,
      `12 runs the inner loop 4 times for every row. It starts at row, so it runs fewer times each time.`,
      `6 reads col <= 4 as col < 4. That gives 3, 2 and 1 passes.`,
      `3 counts only the outer loop. runs goes up inside the inner loop.`,
    ],
    answer: 0,
    verify: { out: "9" },
  },
  {
    id: "pm3-36", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: `This code is meant to remove every health below 2 from the list.`,
    code: Q36,
    question: `What is printed?`,
    choices: [`2 1 5`, `2 5`, `2 1 5 1`, `2 5 1`],
    why: [
      `i = 1 removes a 1, and the list becomes 2, 1, 5, 1. The second 1 moved down to index 1, and i goes on to 2, so it is skipped. i = 3 removes the last 1. The list is 2, 1, 5.`,
      `2 5 is what the code was meant to do. Items move down after a removal, so the 1 right after a removed 1 is skipped.`,
      `2 1 5 1 stops after the first removal. The loop goes on, and at i = 3 it removes the last 1.`,
      `2 5 1 removes both of the 1 values that sit together and misses the last one. The skip happens to the second of the pair.`,
    ],
    answer: 0,
    verify: { out: "2 1 5" },
  },
  {
    id: "pm3-37", skill: "listloop", type: "mcq", difficulty: "moderate",
    stem: `A programmer wrote int best = 0 where int best = temps[0] was meant. MaxOf should return the largest value in the list.`,
    code: Q37_FN,
    question: `Which test shows that MaxOf now gives a wrong answer? Each list shows what temps holds.`,
    choices: [`-4, -9, -2`, `3, 8, 5`, `0, 7, 2`, `6, -1, -3`],
    why: [
      `Every value is below 0, so no test temps[i] > best is ever true. MaxOf returns 0, a value that is not in the list. The right answer is -2.`,
      `8 is above 0, so best becomes 8 and MaxOf returns the right answer. This test cannot show the bug.`,
      `7 is above 0, so MaxOf returns 7, which is right. The 0 in the list does not change that.`,
      `6 is above 0, so MaxOf returns 6, which is right. Some values are below 0, but the largest is not.`,
    ],
    answer: 0,
    verify: { run: Q37_RUN, out: "0 -2\n8 8\n7 7\n6 6" },
  },
  {
    id: "pm3-38", skill: "walk", type: "mcq", difficulty: "difficult",
    stem: `A lantern burns down each turn and is refilled every third turn. It holds at most 6.`,
    code: Q38,
    question: `What is printed?`,
    choices: [`5`, `8`, `6`, `4`],
    why: [
      `light goes 4 and 3 after turns 1 and 2. Turn 3 adds 4 to make 7, and the cap brings it to 6. Then 5 and 4, then 8 capped to 6 on turn 6, and 5 after turn 7.`,
      `8 forgets the cap. light goes above 6 on turns 3 and 6, and the last if sets it back to 6 each time.`,
      `6 is the light after turn 6. The loop runs through turn 7, because the test is turn <= 7.`,
      `4 is the light after turn 5. The loop runs two more turns.`,
    ],
    answer: 0,
    verify: { out: "5" },
  },
  {
    id: "pm3-39", skill: "grid", type: "mcq", difficulty: "moderate",
    stem: `IsBlocked is meant to treat a wall, or anything below the bottom row, as blocked. level has 4 rows, y = 0 to 3.`,
    code: Q39,
    question: `What happens?`,
    choices: [
      `It crashes.`,
      `It prints True.`,
      `It prints False.`,
      `It does not build.`,
    ],
    why: [
      `The left side of the || runs first, and it reads level[4]. There is no row 4, so the program crashes with an ArgumentOutOfRangeException before y >= level.Count is checked.`,
      `True is what IsBlocked would give with the two parts swapped. C# checks the left part first, and that part crashes.`,
      `False would need the left part to run and give false. Reading level[4] crashes instead.`,
      `The types all match, so the program builds. The problem shows up when it runs.`,
    ],
    answer: 0,
    verify: { crash: "ArgumentOutOfRangeException" },
  },
  {
    id: "pm3-40", skill: "listloop", type: "mcq", difficulty: "difficult",
    stem: `CountRises should count how many times a value is higher than the one before it. A programmer typed h[0] where h[i - 1] was meant. h holds 4, 6, 5, 7 and 2, in that order.`,
    code: `${Q40_FN}

Console.WriteLine(CountRises(h));`,
    question: `What is printed?`,
    choices: [`3`, `2`, `4`, `7`],
    why: [
      `The test now compares each value with the first one, 4. 6, 5 and 7 are higher than 4, and 2 is not, so rises is 3.`,
      `2 is what the correct code gives: 6 after 4, and 7 after 5. The typed test compares with h[0] instead.`,
      `4 counts every value after the first. 2 is not higher than 4, so it is not counted.`,
      `7 is the highest value. The function returns a count.`,
    ],
    answer: 0,
    verify: { run: Q40_RUN, out: "3" },
  },

  // ================================================================ 41 to 44: the Song Book
  {
    id: "pm3-41", skill: "wr-algo", type: "wr",
    source: "2026 exam, question 2(a)",
    released: "2026-2a",
    labels: FILES,
    listI: SONG_FILE,
    listII: SONG_PROGRAM,
    prompt: P_ALGO,
    rows: [
      {
        name: "The variables that decide when it stops",
        levels: [
          "Missing, or names something that does not control the loop (songs, the argument, or the room).",
          "Names only one of them: i, or book.Count.",
          "i and book.Count, the two sides of the condition i < book.Count. Naming the return inside the loop, when book[i] == title, as a second way it stops is a plus.",
        ],
      },
      {
        name: "Values that stop it, and why",
        levels: [
          "Missing, or values that would not stop it (like i is 1 in a book of three songs, with title Hum).",
          "Gives values with no reason, or a reason with no values.",
          "With book holding Ember, Rain and Echo, book.Count is 3. For a title that is not there, like Hum, i becomes 3, 3 < 3 is false, and the loop ends. (Or: for Rain, the loop ends at i = 1, when book[1] == title is true and the return runs.)",
        ],
      },
    ],
    model: "The first iteration statement is the for loop in FindSong. The variables that decide when it stops are i and book.Count, because the loop keeps going only while i < book.Count.\n\nSuppose the player has learned Ember, Rain and Echo, so book.Count is 3, and types song Hum. i starts at 0 and goes up by 1 after each pass. None of the three songs is Hum, so the return inside the loop never runs. After the pass for Echo, i becomes 3. Then 3 < 3 is false, so the loop stops and FindSong returns You do not know Hum.\n\nThe loop can also stop early. For the title Rain, book[1] == title is true when i is 1, and the return ends the loop and the procedure.",
    note: NOTE_ALGO,
    facts: "With songs holding Ember, Rain and Echo, typing song Hum prints You do not know Hum. after the loop runs three times and stops at i = 3. Typing song Rain prints Rain is song 2 of 3. and the loop stops at i = 1. On the midterm: copy the condition of the first loop, name each variable in it, give it a specific value that makes the condition false, and say why, along with any return inside the loop that ends it early.",
    verify: {
      cases: [
        { run: songRun(THREE, ["Hum", "Rain"]), out: "You do not know Hum.\nRain is song 2 of 3." },
        { run: `List<string> book = new List<string> { "Ember", "Rain", "Echo" };
string title = "Hum";
int i = 0;
for (i = 0; i < book.Count; i++)
{
    if (book[i] == title) break;
}
Console.WriteLine("stopped with i = " + i + " and book.Count = " + book.Count);
title = "Rain";
for (i = 0; i < book.Count; i++)
{
    if (book[i] == title) break;
}
Console.WriteLine("stopped with i = " + i);`, out: "stopped with i = 3 and book.Count = 3\nstopped with i = 1" },
      ],
    },
  },
  {
    id: "pm3-42", skill: "wr-proc", type: "wr",
    source: "2025 exam, Set 1, question 2(b)",
    released: "2025s1-2b",
    labels: FILES,
    listI: SONG_FILE,
    listII: SONG_PROGRAM,
    prompt: P_PROC,
    rows: [
      {
        name: "A modification inside the procedure that still builds",
        levels: [
          "None, a change that does not build (a missing semicolon or brace), or a change to Program.cs or SongIn instead of FindSong.",
          "A change too vague to try (\"change the loop\").",
          "A specific change inside FindSong that builds and runs, like i < book.Count - 1 in place of i < book.Count, or i in place of (i + 1).",
        ],
      },
      {
        name: "How the behavior changes",
        levels: [
          "Missing, or a result the changed code does not give (\"it crashes\").",
          "Says FindSong would be wrong, without saying what it returns now.",
          "Says what FindSong returns now for a call, and what it should return: with i < book.Count - 1, FindSong(songs, \"Echo\") returns You do not know Echo. instead of Echo is song 3 of 3.",
        ],
      },
    ],
    model: "The other programmer could change the loop condition from i < book.Count to i < book.Count - 1. It still builds and runs, but the loop now stops one song early, so it never checks the last song in the book.\n\nWith songs holding Ember, Rain and Echo, FindSong(songs, \"Echo\") now returns You do not know Echo. when it should return Echo is song 3 of 3. The newest song the player learned can never be found. Ember and Rain are still found, so the error shows only for the last song.",
    note: NOTE_PROC,
    facts: "With songs holding Ember, Rain and Echo: i < book.Count - 1 makes song Echo print You do not know Echo. Writing i in place of (i + 1) makes song Rain print Rain is song 1 of 3. Moving the last return into an else inside the loop makes song Rain print You do not know Rain., because only the first song is ever checked. On the midterm: name one exact change inside the procedure that still builds, then give a specific call and what it returns before and after the change.",
    verify: {
      cases: [
        { run: songRun(THREE, ["Ember", "Rain", "Echo"]), out: "Ember is song 1 of 3.\nRain is song 2 of 3.\nEcho is song 3 of 3." },
        { run: songRun(THREE, ["Ember", "Rain", "Echo"], rep(FIND_SONG, "i < book.Count;", "i < book.Count - 1;")), out: "Ember is song 1 of 3.\nRain is song 2 of 3.\nYou do not know Echo." },
        { run: songRun(THREE, ["Rain"], rep(FIND_SONG, "(i + 1)", "i")), out: "Rain is song 1 of 3." },
        { run: songRun(THREE, ["Ember", "Rain"], `string FindSong(List<string> book, string title)
{
    for (int i = 0; i < book.Count; i++)
    {
        if (book[i] == title)
        {
            return title + " is song " + (i + 1) + " of " + book.Count + ".";
        }
        else
        {
            return "You do not know " + title + ".";
        }
    }
    return "You do not know " + title + ".";
}`), out: "Ember is song 1 of 3.\nYou do not know Rain." },
      ],
    },
  },
  {
    id: "pm3-43", skill: "wr-nolist", type: "wr",
    source: "2026 exam, question 2(c)",
    released: "2026-2c",
    labels: FILES,
    listI: SONG_FILE,
    listII: SONG_PROGRAM,
    prompt: P_NOLIST,
    rows: [
      {
        name: "How the list manages complexity",
        levels: [
          "Missing, or about lists in general with nothing about songs.",
          "Vague: it stores data or keeps things organized, with nothing about songs or FindSong.",
          "One name, songs, holds every song the player has learned, so FindSong has one list parameter and its loop checks any number of songs.",
        ],
      },
      {
        name: "How List (ii) changes without the list",
        levels: [
          "Missing, or only about List (i), not the loop in FindSong.",
          "Says separate variables would be used, but not what happens to FindSong.",
          "A variable for each song (song1, song2, song3, song4) and a count of how many are learned, a parameter for each, and the loop replaced by an if for each variable, with the song number written in. Or: a book with no limit on songs cannot be searched without the list.",
        ],
      },
    ],
    model: "The list songs holds every song the player has learned under one name. FindSong takes that one list as its parameter book, and the loop checks each song in turn, so it works for 3 songs or 30 without changing.\n\nWithout the list, each song needs its own variable, song1, song2, song3 and song4, and a count of how many have been learned. FindSong would need a parameter for each one, and the loop would be replaced by an if for each variable, such as if (song2 == title) return title + \" is song 2 of \" + known + \".\". Every new song the game can teach means another variable, another parameter, another if, and a changed call. The player could never learn more songs than there are variables.",
    note: NOTE_NOLIST,
    facts: "The four-variable version gives the same four lines as FindSong for Ember, Rain, Echo and Hum after three songs: Ember is song 1 of 3., Rain is song 2 of 3., Echo is song 3 of 3., and You do not know Hum. A fifth song would need a fifth variable, parameter and if. On the midterm: say what the list holds and how one name lets the loop handle any number of items, then write out what replaces the loop, with one variable and one if for each item.",
    verify: {
      cases: [
        { run: songRun(THREE, ["Ember", "Rain", "Echo", "Hum"]), out: OUT_THREE },
        { run: NOLIST_RUN, out: OUT_THREE },
      ],
    },
  },
  {
    id: "pm3-44", skill: "wr-params", type: "wr",
    source: "2024 exam, Set 2, question 2(c)",
    released: "2024s2-2c",
    labels: FILES,
    listI: SONG_FILE,
    listII: SONG_PROGRAM,
    prompt: P_PARAMS,
    rows: [
      {
        name: "The parameters, from the procedure header",
        levels: [
          "Missing, or names the arguments (songs, title in the call), or a variable inside the procedure (i).",
          "Names one of the two with no explanation, or mixes a parameter with an argument.",
          "book and title, from the header FindSong(List<string> book, string title). Naming one of them with a good explanation is enough for the point.",
        ],
      },
      {
        name: "How they use abstraction to manage complexity",
        levels: [
          "Missing, or only what a parameter is (\"it holds a value\").",
          "Says the parameters make the procedure flexible or reusable, with nothing about this program.",
          "title lets one procedure look up any song the player types, so there is no FindEmber, FindRain and FindEcho. book lets the same code search whatever list is passed in.",
        ],
      },
    ],
    model: "The parameters of FindSong are book and title.\n\ntitle manages complexity because one procedure can look up any song. The player can type song Ember or song Echo, and the same code answers both. Without it, the game would need a separate procedure for each song, such as FindEmber and FindRain, and a new one every time a song is added. book lets the same code search any list of songs, so the loop does not need to name one list.",
    note: NOTE_PARAMS,
    facts: "FindSong(songs, \"Ember\") returns Ember is song 1 of 3., FindSong(songs, \"Echo\") returns Echo is song 3 of 3., and FindSong(songs, \"Hum\") returns You do not know Hum. One procedure gives all three answers, and only the argument changes. On the midterm: copy the parameter names from the header of the procedure, not the values from the call. Then pick one parameter and say what different values it lets the caller ask for, and what the program would need without it.",
    verify: {
      cases: [
        { run: songRun(THREE, ["Ember", "Echo", "Hum"]), out: "Ember is song 1 of 3.\nEcho is song 3 of 3.\nYou do not know Hum." },
      ],
    },
  },
];

export default {
  items,
  forms: [
    { id: "pm3", name: "Midterm Practice 3", items },
  ],
};
