// AP CSA practice midterm 2 practice: two forms, one for Practice Midterm 2 (Wed 12/9).
// Shape of the practice midterm: 2 free responses scored on 7 rows each (14 points).
// FRQ 1: a fight in a loop with the crawler classes. FRQ 2: a String walk.
// Settings: a skeleton crypt, shield guards, an echo in a canyon, a squeezed message.

const GROUP = "Practice Midterm 2";
const DATE = "2026-12-09";
const REF = "Use only `String` methods from the Java Quick Reference: `length`, `substring`, `indexOf`, `equals`, and `compareTo`.";
const TAIL = "Write the code segment as it would appear inside `main`. Do not write any methods, and do not use arrays.";
const API = "The following methods are available. `Combat.damage(int attackPower, int defense)` returns the attack power minus the defense, but never less than 1. For a `Hero` or a `Monster` object: `String getName()`, `int getHealth()`, `int getAttack()`, `boolean isAlive()` (true while the health is above 0), and `void takeDamage(int n)` (lowers the health by n, never below 0). A new monster is made with `new Monster(String name, int health, int attack, int row, int col)`.";

// ---------- crawler classes (verify only, exactly the API the handoff describes) ----------

const CRAWLER = `class Hero
{
    private String name;
    private int health;
    private int maxHealth;
    private int attack;

    public Hero(String n, int h, int a)
    {
        name = n;
        health = h;
        maxHealth = h;
        attack = a;
    }

    public String getName() { return name; }
    public int getHealth() { return health; }
    public int getMaxHealth() { return maxHealth; }
    public int getAttack() { return attack; }
    public boolean isAlive() { return health > 0; }

    public void takeDamage(int n)
    {
        health = Math.max(0, health - n);
    }

    public int heal(int n)
    {
        int before = health;
        health = Math.min(maxHealth, health + n);
        return health - before;
    }
}

class Monster
{
    private String name;
    private int health;
    private int maxHealth;
    private int attack;
    private int row;
    private int col;

    public Monster(String n, int h, int a, int r, int c)
    {
        name = n;
        health = h;
        maxHealth = h;
        attack = a;
        row = r;
        col = c;
    }

    public String getName() { return name; }
    public int getHealth() { return health; }
    public int getMaxHealth() { return maxHealth; }
    public int getAttack() { return attack; }
    public boolean isAlive() { return health > 0; }

    public void takeDamage(int n)
    {
        health = Math.max(0, health - n);
    }
}

class Combat
{
    public static int damage(int attackPower, int defense)
    {
        return Math.max(1, attackPower - defense);
    }
}`;

// ---------- Form A ----------

const A1_SOL = `int beaten = 0;
int hits = 0;
int points = 0;
int fought = 0;
while (fought < skeletons && hero.isAlive())
{
    fought++;
    Monster bones = new Monster("Skeleton", boneHealth, boneAttack, 0, 0);
    while (hero.isAlive() && bones.isAlive())
    {
        bones.takeDamage(Combat.damage(hero.getAttack(), 2));
        if (bones.isAlive())
        {
            hero.takeDamage(Combat.damage(boneAttack, 1));
            hits++;
        }
    }
    if (hero.isAlive())
    {
        beaten++;
        points += hero.getHealth();
    }
}
System.out.println("Skeletons beaten: " + beaten);
System.out.println("Hits taken: " + hits);
System.out.println("Points: " + points);`;
const a1 = (hh, ha, n, mh, ma, out) => ({ run: `Hero hero = new Hero("Tamsin", ${hh}, ${ha});\nint skeletons = ${n};\nint boneHealth = ${mh};\nint boneAttack = ${ma};\n${A1_SOL}`, out });

const A2_SOL = `String echo = word;
for (int i = word.length() - 2; i >= 0; i--)
{
    echo += word.substring(i, i + 1);
}
int mismatches = 0;
int first = -1;
for (int i = 0; i < word.length() / 2; i++)
{
    int j = word.length() - 1 - i;
    if (!word.substring(i, i + 1).equals(word.substring(j, j + 1)))
    {
        mismatches++;
        if (first == -1)
        {
            first = i;
        }
    }
}
System.out.println("Echo: " + echo);
System.out.println("Mismatches: " + mismatches);
System.out.println("First mismatch: " + first);`;
const a2 = (word, out) => ({ run: `String word = "${word}";\n${A2_SOL}`, out });

// ---------- Form B ----------

const B1_SOL = `int beaten = 0;
int rounds = 0;
int gems = 0;
int fought = 0;
while (fought < guards && hero.isAlive())
{
    fought++;
    Monster guard = new Monster("Guard", guardHealth, guardAttack, 0, 0);
    boolean shield = true;
    while (hero.isAlive() && guard.isAlive())
    {
        rounds++;
        if (shield)
        {
            shield = false;
        }
        else
        {
            guard.takeDamage(Combat.damage(hero.getAttack(), 1));
        }
        if (guard.isAlive())
        {
            hero.takeDamage(Combat.damage(guardAttack, 0));
        }
    }
    if (hero.isAlive())
    {
        beaten++;
        gems += 2;
    }
}
System.out.println("Guards beaten: " + beaten);
System.out.println("Rounds: " + rounds);
System.out.println("Gems: " + gems);`;
const b1 = (hh, ha, n, mh, ma, out) => ({ run: `Hero hero = new Hero("Odo", ${hh}, ${ha});\nint guards = ${n};\nint guardHealth = ${mh};\nint guardAttack = ${ma};\n${B1_SOL}`, out });

const B2_SOL = `String squeezed = word.substring(0, 1);
int removed = 0;
int last = -1;
for (int i = 1; i < word.length(); i++)
{
    if (word.substring(i, i + 1).equals(word.substring(i - 1, i)))
    {
        removed++;
        last = i;
    }
    else
    {
        squeezed += word.substring(i, i + 1);
    }
}
System.out.println("Squeezed: " + squeezed);
System.out.println("Removed: " + removed);
System.out.println("Last repeat at: " + last);`;
const b2 = (word, out) => ({ run: `String word = "${word}";\n${B2_SOL}`, out });

const pma = [
  { id: "pm2a-frq1", skill: "frq", type: "code", topic: "2.7", title: "The skeleton crypt",
    prompt: API + "\n\nThe variables `hero` (a `Hero`), `skeletons`, `boneHealth`, and `boneAttack` (each an `int`) have already been declared and given values. The hero is alive at the start. Write a code segment in which the hero fights up to `skeletons` skeletons in a crypt, one after another, and stops early if the hero falls.\n\n- Each skeleton is a new `Monster` named `Skeleton` with health `boneHealth` and attack `boneAttack` (use 0 for its row and column).\n- The hero and the skeleton fight one round at a time while both are alive. In each round the hero hits the skeleton for `Combat.damage(hero.getAttack(), 2)`, then, if the skeleton is still alive, it hits the hero for `Combat.damage(boneAttack, 1)`.\n- Each time the hero beats a skeleton, the hero scores points equal to the hero's health at that moment.\n\nAfter the fighting, print three lines: `Skeletons beaten: ` and the number of skeletons beaten, `Hits taken: ` and the number of times a skeleton hit the hero in all the fights, and `Points: ` and the points scored.\n\n" + TAIL,
    sample: "With a hero of health 20 and attack 6, 3 skeletons, and skeletons of health 8 and attack 4, the code segment prints\n\nSkeletons beaten: 3\nHits taken: 3\nPoints: 42",
    classes: "",
    rows: [
      { name: "Up to skeletons fights, stopping if the hero falls", earns: "An outer loop that runs at most `skeletons` times and also stops once the hero is no longer alive, with both tests joined by `&&`." },
      { name: "A new skeleton each fight", earns: "Creates a new `Monster` with `boneHealth` and `boneAttack` inside the outer loop, so every fight starts with a full-health skeleton." },
      { name: "Fights while both are alive", earns: "An inner loop whose condition requires BOTH the hero and the current skeleton to be alive, joined with `&&`." },
      { name: "The hero hits first", earns: "In each round, hits the skeleton with `Combat.damage(hero.getAttack(), 2)` before the skeleton can hit back." },
      { name: "The skeleton hits only if alive", earns: "The skeleton hits the hero with `Combat.damage(boneAttack, 1)` only if it is still alive, and each such hit adds 1 to the count of hits taken across all the fights." },
      { name: "Points only for a win", earns: "After a fight, adds `hero.getHealth()` to the points only when the hero is still alive, and adds 1 to the number of skeletons beaten for the same fight." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after all the fighting, using the values the code computed." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. An inner loop joined with `||` does not earn Fights while both are alive. A skeleton that hits back after it has fallen does not earn The skeleton hits only if alive. Declaring the counters or the skeleton in the wrong place, so they restart at 0 or never refill, does not earn the row that depends on them. Scoring points after a fight the hero lost does not earn Points only for a win. Subtracting the defense by hand, without `Combat.damage`, does not earn either row that uses it.",
    solution: A1_SOL,
    verify: { classes: CRAWLER, cases: [
      a1(20, 6, 3, 8, 4, "Skeletons beaten: 3\nHits taken: 3\nPoints: 42"),
      a1(9, 5, 4, 10, 5, "Skeletons beaten: 0\nHits taken: 3\nPoints: 0"),
      a1(30, 9, 0, 6, 3, "Skeletons beaten: 0\nHits taken: 0\nPoints: 0"),
      a1(16, 4, 1, 5, 2, "Skeletons beaten: 1\nHits taken: 2\nPoints: 14"),
      a1(12, 4, 4, 6, 5, "Skeletons beaten: 1\nHits taken: 3\nPoints: 4"),
      a1(25, 12, 5, 6, 9, "Skeletons beaten: 5\nHits taken: 0\nPoints: 125"),
      a1(10, 2, 2, 3, 1, "Skeletons beaten: 2\nHits taken: 4\nPoints: 14"),
      a1(1, 5, 2, 4, 2, "Skeletons beaten: 0\nHits taken: 1\nPoints: 0"),
    ] } },

  { id: "pm2a-frq2", skill: "frq", type: "code", topic: "2.10", title: "The canyon echo",
    prompt: "A canyon echoes a shout back to the shouter. The variable `word` has already been declared. It holds one or more lowercase letters.\n\nThe echo of `word` is `word` followed by the same letters in reverse order, but without repeating the last letter of `word`. For example, the echo of `\"cat\"` is `\"catac\"`, and the echo of `\"a\"` is `\"a\"`.\n\nThe first letter of `word` is paired with the last letter, the second letter with the second to last, and so on. Only the first half of `word` is checked, so when the length is odd, the middle letter has no pair and is left out. A pair is a **mismatch** when its two letters are different.\n\nWrite a code segment that prints three lines:\n\n1. `Echo: ` followed by the echo of `word`\n2. `Mismatches: ` followed by the number of mismatched pairs\n3. `First mismatch: ` followed by the index of the first letter of the first mismatched pair, or -1 if there are no mismatches\n\n" + TAIL + " " + REF,
    sample: "If `word` is `\"abcdba\"`, the code segment prints\n\nEcho: abcdbabdcba\nMismatches: 1\nFirst mismatch: 2",
    rows: [
      { name: "Builds the reversed part", earns: "Builds the part after `word` one letter at a time by walking backward through `word`, starting at the second to last letter (index `word.length() - 2`) and ending at index 0." },
      { name: "Adds the letters to the echo", earns: "Starts the echo as `word` and adds each backward letter to the end with `+` or `+=`, using `substring(i, i + 1)`, so a one-letter word has the echo `word`." },
      { name: "Visits the first half", earns: "Uses a loop that visits only the first half of `word`, such as `i < word.length() / 2`, and leaves out the middle letter of an odd length." },
      { name: "Pairs the mirrored positions", earns: "Pairs index `i` with `word.length() - 1 - i` and compares the two one-letter Strings." },
      { name: "Compares with equals", earns: "Tests whether the two letters are different with `equals` (or `compareTo`) and never with `==` or `!=` on Strings." },
      { name: "Counts and remembers the first", earns: "Adds 1 to the mismatch count for each mismatched pair, and sets the first-mismatch index only for the first one, starting from -1." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after the loops." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. A backward loop that starts at `word.length() - 1` repeats the last letter and does not earn Builds the reversed part. A loop over the whole word for the pairs counts every pair twice and does not earn Visits the first half. A first-mismatch index that is overwritten by each later mismatch does not earn Counts and remembers the first. Using `charAt` or `char` does not earn Compares with equals.",
    solution: A2_SOL,
    verify: { cases: [
      a2("abcdba", "Echo: abcdbabdcba\nMismatches: 1\nFirst mismatch: 2"),
      a2("stressed", "Echo: stressedesserts\nMismatches: 4\nFirst mismatch: 0"),
      a2("a", "Echo: a\nMismatches: 0\nFirst mismatch: -1"),
      a2("ab", "Echo: aba\nMismatches: 1\nFirst mismatch: 0"),
      a2("aa", "Echo: aaa\nMismatches: 0\nFirst mismatch: -1"),
      a2("level", "Echo: levelevel\nMismatches: 0\nFirst mismatch: -1"),
      a2("dungeon", "Echo: dungeonoegnud\nMismatches: 3\nFirst mismatch: 0"),
      a2("xyzzy", "Echo: xyzzyzzyx\nMismatches: 2\nFirst mismatch: 0"),
    ] } },
];

const pmb = [
  { id: "pm2b-frq1", skill: "frq", type: "code", topic: "2.7", title: "The shield guards",
    prompt: API + "\n\nThe variables `hero` (a `Hero`), `guards`, `guardHealth`, and `guardAttack` (each an `int`) have already been declared and given values. The hero is alive at the start. Write a code segment in which the hero fights up to `guards` shield guards at a gate, one after another, and stops early if the hero falls.\n\n- Each guard is a new `Monster` named `Guard` with health `guardHealth` and attack `guardAttack` (use 0 for its row and column).\n- A guard's shield blocks the hero's first hit of the fight. In the first round of each fight, the hero's hit does no damage to the guard. In every later round of that fight, the hero hits the guard for `Combat.damage(hero.getAttack(), 1)`.\n- In each round, after the hero's swing, the guard hits the hero for `Combat.damage(guardAttack, 0)` if the guard is still alive.\n- The hero and the guard fight one round at a time while both are alive. Each guard the hero beats earns 2 gems.\n\nAfter the fighting, print three lines: `Guards beaten: ` and the number of guards beaten, `Rounds: ` and the total number of rounds in all the fights, and `Gems: ` and the gems earned.\n\n" + TAIL,
    sample: "With a hero of health 20 and attack 6, 3 guards, and guards of health 9 and attack 4, the code segment prints\n\nGuards beaten: 2\nRounds: 7\nGems: 4",
    classes: "",
    rows: [
      { name: "Up to guards fights, stopping if the hero falls", earns: "An outer loop that runs at most `guards` times and also stops once the hero is no longer alive, with both tests joined by `&&`." },
      { name: "A new guard and shield each fight", earns: "Creates a new `Monster` with `guardHealth` and `guardAttack` inside the outer loop, and has the shield up again at the start of every fight (for example, a `boolean` or round number set inside the outer loop)." },
      { name: "Fights while both are alive", earns: "An inner loop whose condition requires BOTH the hero and the current guard to be alive, joined with `&&`." },
      { name: "The shield blocks the first hit", earns: "In the first round of a fight the hero's hit does no damage, and in every later round the hero hits with `Combat.damage(hero.getAttack(), 1)`." },
      { name: "The guard hits only if alive", earns: "The guard hits the hero with `Combat.damage(guardAttack, 0)` only if it is still alive after the hero's swing." },
      { name: "Rounds and gems only for a win", earns: "Counts every round of every fight exactly once, and adds 1 to the guards beaten and 2 to the gems only when the hero is still alive after a fight." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after all the fighting, using the values the code computed." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. A shield that is set up once before the outer loop, so only the first guard has one, does not earn A new guard and shield each fight. A shield that stays up for the whole fight, or that blocks the first hit of the whole battle only, does not earn The shield blocks the first hit. An inner loop joined with `||` does not earn Fights while both are alive. Gems added after a fight the hero lost do not earn Rounds and gems only for a win. Subtracting the defense by hand, without `Combat.damage`, does not earn either row that uses it.",
    solution: B1_SOL,
    verify: { classes: CRAWLER, cases: [
      b1(20, 6, 3, 9, 4, "Guards beaten: 2\nRounds: 7\nGems: 4"),
      b1(12, 5, 4, 8, 5, "Guards beaten: 1\nRounds: 4\nGems: 2"),
      b1(30, 9, 0, 6, 3, "Guards beaten: 0\nRounds: 0\nGems: 0"),
      b1(16, 4, 1, 5, 2, "Guards beaten: 1\nRounds: 3\nGems: 2"),
      b1(6, 3, 3, 9, 6, "Guards beaten: 0\nRounds: 1\nGems: 0"),
      b1(25, 12, 5, 4, 9, "Guards beaten: 2\nRounds: 5\nGems: 4"),
      b1(10, 2, 2, 3, 1, "Guards beaten: 2\nRounds: 8\nGems: 4"),
      b1(8, 10, 3, 6, 1, "Guards beaten: 3\nRounds: 6\nGems: 6"),
    ] } },

  { id: "pm2b-frq2", skill: "frq", type: "code", topic: "2.10", title: "The squeezed message",
    prompt: "A messaging app squeezes a message by dropping every letter that is the same as the letter just before it. The variable `word` has already been declared. It holds one or more lowercase letters.\n\nFor example, squeezing `\"aabccb\"` gives `\"abcb\"`. The first letter is always kept. A letter is dropped when it is the same as the letter right before it in `word`, even when that earlier letter was itself dropped, so squeezing `\"aaa\"` gives `\"a\"`.\n\nWrite a code segment that prints three lines:\n\n1. `Squeezed: ` followed by the squeezed message\n2. `Removed: ` followed by the number of letters that were dropped\n3. `Last repeat at: ` followed by the index in `word` of the LAST letter that was dropped, or -1 if no letter was dropped\n\n" + TAIL + " " + REF,
    sample: "If `word` is `\"aabccbb\"`, the code segment prints\n\nSqueezed: abcb\nRemoved: 3\nLast repeat at: 6",
    rows: [
      { name: "Traverses the word", earns: "Visits the letters of `word` with a loop that does not go past the end and does not look before index 0." },
      { name: "Keeps the first letter", earns: "Always keeps the first letter, either by starting the squeezed message with it and the loop at index 1, or with a guard such as `i == 0` that keeps `substring(i - 1, i)` from running at index 0." },
      { name: "Compares with the letter before", earns: "Compares each letter with the letter just before it in `word` (not with the last letter kept) using `equals`, never `==` or `!=` on Strings." },
      { name: "Builds the squeezed message", earns: "Adds each kept letter to the end of a `String` with `+` or `+=`, and never adds a dropped letter." },
      { name: "Counts the dropped letters", earns: "Adds 1 to a count exactly once for each dropped letter." },
      { name: "Finds the LAST dropped index", earns: "Starts a variable at -1 and sets it to `i` each time a letter is dropped, so after the loop it holds the last one, or -1 if none was dropped." },
      { name: "Prints the results", earns: "Prints the three labeled lines once, after the loop." },
    ],
    notes: "One point for each row. Award a row for what the code actually does; ignore small typing slips that do not change the logic. A loop that starts at 0 and calls `substring(i - 1, i)` with no guard throws an exception and does not earn Traverses the word or Keeps the first letter. A last-index variable that is set only once, for the first dropped letter, does not earn Finds the LAST dropped index. Comparing each letter with the last letter kept, instead of the letter before it in `word`, gives the wrong message for `\"aaa\"` and does not earn Compares with the letter before. Using `charAt` or `char` does not earn the compare row.",
    solution: B2_SOL,
    verify: { cases: [
      b2("aabccbb", "Squeezed: abcb\nRemoved: 3\nLast repeat at: 6"),
      b2("a", "Squeezed: a\nRemoved: 0\nLast repeat at: -1"),
      b2("aaaa", "Squeezed: a\nRemoved: 3\nLast repeat at: 3"),
      b2("abcd", "Squeezed: abcd\nRemoved: 0\nLast repeat at: -1"),
      b2("mississippi", "Squeezed: misisipi\nRemoved: 3\nLast repeat at: 9"),
      b2("xyyz", "Squeezed: xyz\nRemoved: 1\nLast repeat at: 2"),
      b2("bookkeeper", "Squeezed: bokeper\nRemoved: 3\nLast repeat at: 6"),
    ] } },
];

export default {
  forms: [
    { id: "pm2a", name: "Practice Midterm 2 Practice A", group: GROUP, date: DATE, items: pma },
    { id: "pm2b", name: "Practice Midterm 2 Practice B", group: GROUP, date: DATE, items: pmb },
  ],
};
