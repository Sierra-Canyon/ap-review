import"./chunk-4TEAAF43.js";var Es={items:[{id:"q3m1-a1",skill:"index",type:"mcq",stem:"Consider the following code segment.",code:`List<string> loot = new List<string>();
loot.Add("dagger");
loot.Add("helmet");
loot.Add("ruby");
loot.Add("scroll");
int k = loot.Count - 3;
Console.WriteLine(k + " " + loot[k]);`,question:"What is printed?",choices:["1 helmet","1 dagger","2 ruby","3 scroll"],why:["loot.Count is 4, so k is 4 - 3, which is 1. Index 1 is the second item: dagger 0, helmet 1, ruby 2, scroll 3.","dagger is at index 0. Indexes start at 0, so loot[1] is the second item, helmet.","k is 4 - 3, which is 1, not 2. ruby is at index 2.","3 is the number subtracted, not the value of k. scroll is at index 3."],answer:0,verify:{out:"1 helmet"}},{id:"q3m1-a2",skill:"parallel",type:"mcq",stem:"In this shop, each item's price is meant to be at the same index in prices.",code:`List<string> items = new List<string>();
List<int> prices = new List<int>();
items.Add("torch");
prices.Add(3);
items.Add("shield");
prices.Add(12);
items.Add("lockpick");
Console.WriteLine(items[items.Count - 1] + " costs " + prices[items.Count - 1]);`,question:"What happens?",choices:["It builds, then crashes when it runs (ArgumentOutOfRangeException).","It prints lockpick costs 12.","It prints shield costs 12.","It does not build: items and prices have different Counts."],why:["items.Count is 3, so both halves use index 2. items[2] is lockpick, but prices has only two numbers, at indexes 0 and 1. prices[2] is not there.","12 is prices[1]. The line asks prices for index 2, which was never added.","items[items.Count - 1] is items[2], lockpick. shield is at index 1.","The compiler does not check how long a list is. The Counts are only known when the program runs."],answer:0,verify:{crash:"ArgumentOutOfRangeException"}},{id:"q3m1-a3",skill:"byhand",type:"mcq",stem:"PickPotion returns the first potion that heals at least needed.",code:`List<string> potions = new List<string>();
List<int> heal = new List<int>();
potions.Add("red");
heal.Add(4);
potions.Add("blue");
heal.Add(6);
potions.Add("gold");
heal.Add(9);
Console.WriteLine(PickPotion(potions, heal, 6));

string PickPotion(List<string> potions, List<int> heal, int needed)
{
    if (heal[0] >= needed)
    {
        return potions[0];
    }
    else if (heal[1] >= needed)
    {
        return potions[1];
    }
    else if (heal[2] >= needed)
    {
        return potions[2];
    }
    return "none";
}`,question:"What is printed?",choices:["blue","gold","6","none"],why:["4 >= 6 is false. 6 >= 6 is true, so the function returns potions[1], blue, and the test for index 2 is never asked.","gold would be first with > in place of >=. 6 >= 6 is true, so the chain stops at blue.","6 is heal[1]. The function returns from potions, not from heal.","none is returned only when all three tests are false. The test for index 1 is true."],answer:0,verify:{out:"blue"}},{id:"q3m1-a4",skill:"forloop",type:"mcq",stem:"Consider the following code segment.",code:`int total = 0;
for (int i = 2; i < 5; i++)
{
    total = total + i;
}
Console.WriteLine(total);`,question:"What is printed?",choices:["9","14","10","3"],why:["i takes 2, 3, and 4. When i is 5, 5 < 5 is false. 2 + 3 + 4 is 9.","14 adds 5 as well. That would need i <= 5.","10 is 0 + 1 + 2 + 3 + 4. This loop starts at 2.","3 is the number of passes. Each pass adds i to total, not 1."],answer:0,verify:{out:"9"}},{id:"q3m1-a5",skill:"listloop",type:"mcq",stem:"Consider the following code segment.",code:`List<int> gold = new List<int>();
gold.Add(7);
gold.Add(15);
gold.Add(4);
gold.Add(11);
int best = 0;
for (int i = 0; i < gold.Count; i++)
{
    if (gold[i] > best)
    {
        best = gold[i];
    }
}
Console.WriteLine(best);`,question:"What is printed?",choices:["15","11","7","37"],why:["best changes only when gold[i] is bigger than it. It becomes 7, then 15. 4 > 15 and 11 > 15 are false, so it stays 15.","11 is the last item, but 11 > 15 is false, so best is not changed on the last pass.","7 is only the first value best takes. The loop goes on to index 1, where 15 > 7 is true.","37 is the sum. The line inside the if is best = gold[i], not best = best + gold[i]."],answer:0,verify:{out:"15"}},{id:"q3m1-a6",skill:"forloop",type:"mcq",stem:"Consider the following code segment.",code:`int steps = 0;
for (int i = 0; i < 4; i++)
{
    steps = steps + 1;
}
Console.WriteLine(steps + " " + i);`,question:"What happens?",choices:["It does not build: The name 'i' does not exist in the current context.","It prints 4 4.","It prints 4 3.","It builds, then crashes when it runs."],why:["i is declared inside the for, so it exists only inside the loop. The last line is outside the loop, and the build stops with CS0103.","When the loop ends, i is gone, so the last line cannot read it.","3 was the last value i had inside the loop. Outside the loop, i does not exist.","The compiler finds this before the program runs."],answer:0,verify:{error:"CS0103"}},{id:"q3m2-a1",skill:"index",type:"mcq",stem:"Consider the following code segment.",code:`List<int> gold = new List<int>();
gold.Add(4);
gold.Add(9);
string top = gold[1];
Console.WriteLine("Top: " + top);`,question:"What happens?",choices:["It does not build: Cannot implicitly convert type 'int' to 'string'.","It prints Top: 9.","It prints Top: 4.","It builds, then crashes when it runs (ArgumentOutOfRangeException)."],why:["gold is a List<int>, so gold[1] is an int. An int cannot be stored in a string variable, and the build stops with CS0029.","9 is gold[1], but the line that stores it in a string does not build.","4 is gold[0]. Index 1 is the second item.","Index 1 is in range for a list of two. The build error comes first."],answer:0,verify:{error:"CS0029"}},{id:"q3m2-a2",skill:"parallel",type:"mcq",stem:"Each monster is meant to drop the gold added right after its name.",code:`List<string> names = new List<string>();
List<int> gold = new List<int>();
names.Add("Bat");
gold.Add(2);
names.Add("Wolf");
gold.Add(5);
gold.Add(9);
names.Add("Ogre");
gold.Add(12);
Console.WriteLine(names[2] + " drops " + gold[2]);`,question:"What is printed?",choices:["Ogre drops 9","Ogre drops 12","Wolf drops 9","Wolf drops 12"],why:["gold got an extra Add, so it holds 2, 5, 9, and 12. names[2] is Ogre and gold[2] is 9. Nothing in C# ties gold[2] to names[2].","12 is gold[3], the fourth number added. The line asks for gold[2].","Wolf is names[1]. The line asks for names[2].","Both halves are off: names[2] is Ogre and gold[2] is 9."],answer:0,verify:{out:"Ogre drops 9"}},{id:"q3m2-a3",skill:"byhand",type:"mcq",stem:"PickFighter uses three separate ifs, and none of them returns.",code:`List<string> names = new List<string>();
List<int> attack = new List<int>();
names.Add("Goblin");
attack.Add(7);
names.Add("Troll");
attack.Add(9);
names.Add("Imp");
attack.Add(3);
Console.WriteLine(PickFighter(names, attack));

string PickFighter(List<string> names, List<int> attack)
{
    string pick = "none";
    if (attack[0] > 5)
    {
        pick = names[0];
    }
    if (attack[1] > 5)
    {
        pick = names[1];
    }
    if (attack[2] > 5)
    {
        pick = names[2];
    }
    return pick;
}`,question:"What is printed?",choices:["Troll","Goblin","Imp","none"],why:["All three tests are asked. The first two are true, and the second one stores Troll over Goblin. 3 > 5 is false, so pick stays Troll.","Goblin is stored first, but nothing stops the function there. The next if is true and stores Troll.","Imp has attack 3, and 3 > 5 is false, so it is never stored.","none is replaced as soon as the first test is true."],answer:0,verify:{out:"Troll"}},{id:"q3m2-a4",skill:"forloop",type:"mcq",stem:"Consider the following code segment.",code:`string code = "";
for (int i = 1; i < 4; i++)
{
    code = code + i;
}
Console.WriteLine(code);`,question:"What is printed?",choices:["123","1234","0123","6"],why:["i takes 1, 2, and 3. code is a string, so each pass joins the next digit to the end: 1, then 12, then 123.","1234 would need i <= 4. When i is 4, 4 < 4 is false.","The loop starts at 1, so 0 is never joined.","6 is 1 + 2 + 3 as numbers. code is a string, so + joins instead of adding."],answer:0,verify:{out:"123"}},{id:"q3m2-a5",skill:"listloop",type:"mcq",stem:"This loop is meant to add up all the gold.",code:`List<int> gold = new List<int>();
gold.Add(6);
gold.Add(3);
gold.Add(10);
gold.Add(4);
int total = 0;
for (int i = 0; i < gold.Count; i++)
{
    total = gold[i];
}
Console.WriteLine(total);`,question:"What is printed?",choices:["4","23","6","10"],why:["total = gold[i] replaces total on every pass. The last pass stores gold[3], 4. Adding up needs total = total + gold[i].","23 is the sum, and this line never adds total to anything.","6 is stored on the first pass, then replaced three times.","10 is the biggest value, but the last pass stores 4 over it."],answer:0,verify:{out:"4"}},{id:"q3m2-a6",skill:"listloop",type:"mcq",stem:"Consider the following code segment.",code:`List<string> rooms = new List<string>();
rooms.Add("cellar");
rooms.Add("tower");
List<string> loot = new List<string>();
loot.Add("coin");
loot.Add("gem");
loot.Add("key");
for (int i = 0; i < loot.Count; i++)
{
    Console.WriteLine(rooms[i] + ": " + loot[i]);
}`,question:"What happens?",choices:["It prints two lines, then crashes (ArgumentOutOfRangeException).","It prints three lines, then stops.","It crashes before anything is printed.","It prints two lines, then stops."],why:["The test uses loot.Count, which is 3. Passes 0 and 1 print cellar: coin and tower: gem. On the third pass, rooms[2] is not there.","rooms has only two items, so the third line cannot be built.","Indexes 0 and 1 are in range in both lists, so two lines print first.","The loop stops when i < loot.Count is false, and loot.Count is 3, not 2."],answer:0,verify:{out:`cellar: coin
tower: gem`,crash:"ArgumentOutOfRangeException"}},{id:"q3m3-a1",skill:"index",type:"mcq",stem:"Consider the following code segment.",code:`List<string> rooms = new List<string>();
rooms.Add("hall");
rooms.Add("vault");
int last = rooms.Count - 1;
rooms.Add("crypt");
Console.WriteLine(rooms[last] + " " + rooms.Count);`,question:"What is printed?",choices:["vault 3","crypt 3","vault 2","crypt 2"],why:["last is set to 1 while the list has two items. The Add does not change last, so rooms[1] is still vault. rooms.Count is now 3.","crypt is at index 2. last was worked out before crypt was added, so it is still 1.","rooms.Count is read on the last line, after the third Add, so it is 3.","last is 1, not 2, and rooms.Count is 3."],answer:0,verify:{out:"vault 3"}},{id:"q3m3-a2",skill:"parallel",type:"mcq",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
List<int> gold = new List<int>();
names.Add("Imp");
gold.Add(2);
names.Add("Troll");
gold.Add(0);
names.Add("Ghoul");
gold.Add(5);
int i = gold[0];
Console.WriteLine(names[i] + " carries " + gold[i]);`,question:"What is printed?",choices:["Ghoul carries 5","Imp carries 2","Ghoul carries 2","Troll carries 0"],why:["gold[0] is the value 2, so i is 2. names[2] is Ghoul and gold[2] is 5.","Imp is at index 0. i is the value stored at gold[0], which is 2.","2 is i. The line prints gold[i], which is gold[2], 5.","Troll and 0 are at index 1, and i is 2."],answer:0,verify:{out:"Ghoul carries 5"}},{id:"q3m3-a3",skill:"byhand",type:"mcq",stem:"SlotOf is meant to return the index of wanted in a list of three keys.",code:`List<string> keys = new List<string>();
keys.Add("iron");
keys.Add("bone");
keys.Add("glass");
Console.WriteLine(SlotOf(keys, "bone"));

int SlotOf(List<string> keys, string wanted)
{
    if (keys[0] == wanted)
    {
        return 0;
    }
    else if (keys[1] == wanted)
    {
        return 1;
    }
    else if (keys[2] == wanted)
    {
        return 2;
    }
}`,question:"What happens?",choices:["It does not build: not all code paths return a value.","It prints 1.","It prints -1.","It builds, then crashes when it runs."],why:["When all three tests are false, the function reaches its closing brace without a return. The compiler checks every path, so the build stops with CS0161. A return -1; at the end fixes it.","bone is at index 1, but the program never runs, because it does not build.","-1 is never written in this function. Nothing returns it.","The compiler finds this before the program runs."],answer:0,verify:{error:"CS0161"}},{id:"q3m3-a4",skill:"forloop",type:"mcq",stem:"Consider the following code segment.",code:`int torches = 0;
for (int i = 3; i < 8; i++)
{
    torches = torches + 2;
}
Console.WriteLine(torches);`,question:"What is printed?",choices:["10","12","8","16"],why:["i takes 3, 4, 5, 6, and 7. That is five passes, and each adds 2.","12 is six passes. That would need i <= 8.","8 is four passes. 7 < 8 is true, so i of 7 gets a pass.","16 is eight passes, from 0 to 7. This loop starts at 3."],answer:0,verify:{out:"10"}},{id:"q3m3-a5",skill:"listloop",type:"mcq",stem:"Consider the following code segment.",code:`List<string> path = new List<string>();
path.Add("gate");
path.Add("bridge");
path.Add("keep");
for (int i = 0; i < path.Count; i++)
{
    Console.WriteLine(path[i] + " to " + path[i + 1]);
}`,question:"What happens?",choices:["It prints two lines, then crashes (ArgumentOutOfRangeException).","It prints two lines, then stops.","It crashes before anything is printed.","It prints three lines, then stops."],why:["Passes 0 and 1 print gate to bridge and bridge to keep. On the third pass, i is 2, and path[i + 1] is path[3], which is not there.","i < path.Count lets i reach 2, and that pass reads path[3].","Indexes 0, 1, and 2 are all in range, so two lines print first.","The third line needs path[3], and the list has only indexes 0, 1, and 2."],answer:0,verify:{out:`gate to bridge
bridge to keep`,crash:"ArgumentOutOfRangeException"}},{id:"q3m3-a6",skill:"forloop",type:"mcq",stem:"Consider the following code segment.",code:`Console.WriteLine(Passes(1, 4) + Passes(4, 4));

int Passes(int start, int stop)
{
    int count = 0;
    for (int i = start; i <= stop; i++)
    {
        count = count + 1;
    }
    return count;
}`,question:"What is printed?",choices:["5","4","3","41"],why:["Passes(1, 4) runs for 1, 2, 3, and 4, which is 4 passes. Passes(4, 4) runs once, because 4 <= 4 is true. 4 + 1 is 5.","4 leaves out Passes(4, 4). When start and stop are equal, 4 <= 4 is true and the loop runs once.","3 is what i < stop would give: 3 + 0. The test is <=.","Both calls return an int, so + adds them. It would join them only if one side were a string."],answer:0,verify:{out:"5"}}]};var Ye="Consider the list included in part (i) of the List section of your Personalized Project Reference. Explain how the list uses abstraction to manage complexity in your program. Suppose the list was not included in your program. Describe how you would need to adjust the code segment in part (ii) of the List section of your Personalized Project Reference so that it has the same behavior. If it is not possible to have the same behavior without the use of the list, explain why.",Ve="Consider the code segment in part (ii) of the List section of your Personalized Project Reference. Suppose another programmer modifies this code segment. Describe a modification the other programmer could make to this code segment that would result in a logic error. Explain why this modification would result in a logic error.",Ue="The exam gives its one point only when both halves are there.",ze='A crash is a logic error if the response explains it. A syntax error is not, and "the program will not run" with no explanation earns nothing.',Ms=`List<int> chests = new List<int>();
chests.Add(12);
chests.Add(5);
chests.Add(20);
chests.Add(8);`,Ns=`int TotalGold(List<int> chests)
{
    int total = 0;
    for (int i = 0; i < chests.Count; i++)
    {
        total = total + chests[i];
    }
    return total;
}`,Fs="Console.WriteLine(TotalGold(chests));",Q=`List<int> chests = new List<int> { 12, 5, 20, 8 };
Console.WriteLine(TotalGold(chests));`,$s=`List<int> attack = new List<int>();
attack.Add(4);
attack.Add(9);
attack.Add(6);
attack.Add(11);`,Hs=`int Strongest(List<int> attack)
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
}`,Bs="Console.WriteLine(Strongest(attack));",K=`List<int> attack = new List<int> { 4, 9, 6, 11 };
Console.WriteLine(Strongest(attack));`,Ds=`List<string> loot = new List<string>();
loot.Add("coin");
loot.Add("gem");
loot.Add("coin");
loot.Add("rope");`,_s=`int LootValue(List<string> loot)
{
    int value = 0;
    for (int i = 0; i < loot.Count; i++)
    {
        if (loot[i] == "gem")
        {
            value = value + 10;
        }
        else if (loot[i] == "coin")
        {
            value = value + 1;
        }
    }
    return value;
}`,Gs="Console.WriteLine(LootValue(loot));",Z=`List<string> loot = new List<string> { "coin", "gem", "coin", "rope" };
Console.WriteLine(LootValue(loot));`,Ys={items:[{id:"q3m1-b1",skill:"wr-nolist",type:"wr",source:"2026 exam, question 2(c)",listI:Ms,listII:Ns,call:Fs,prompt:Ye,rows:[{name:"How the list manages complexity",levels:["Missing, or about some other program.","Vague: it stores data or keeps things organized, with nothing about chests or TotalGold.","One name, chests, holds the gold from every chest, so TotalGold has one parameter and the same loop adds up any number of chests."]},{name:"How List (ii) changes without the list",levels:["Missing, or only about List (i), not TotalGold.","Says separate variables would be used, but not what happens to TotalGold.","A variable and a parameter for each chest, the loop replaced by one line that adds them (chest1 + chest2 + chest3 + chest4), and a new parameter, term in the sum, and argument for every chest added. Or: chests found while the game runs cannot be added up without the list."]}],model:`The list chests holds the gold from every chest under one name. TotalGold takes that one list as its only parameter, and the loop adds chests[i] to total once for each chest, so the same function adds up 4 chests or 40 without changing.

Without the list, each chest needs its own variable: chest1, chest2, chest3, and chest4. TotalGold would need a parameter for each one, TotalGold(int chest1, int chest2, int chest3, int chest4), and the loop would be replaced by one line, return chest1 + chest2 + chest3 + chest4;. Every new chest means another variable, another parameter, another term in the sum, and a changed call. A chest the hero finds while the game is running would not be added at all until the code is rewritten.`,note:Ue,facts:"TotalGold(chests) is 45. After chests.Add(30); the same call gives 75, with no change to TotalGold. The four-variable version also gives 45, and still gives 45 after a fifth variable, chest5, is declared.",verify:{cases:[{run:`List<int> chests = new List<int> { 12, 5, 20, 8 };
Console.WriteLine(TotalGold(chests));
chests.Add(30);
Console.WriteLine(TotalGold(chests));
int TotalGold(List<int> chests) { int total = 0; for (int i = 0; i < chests.Count; i++) { total = total + chests[i]; } return total; }`,out:`45
75`},{run:`int chest1 = 12; int chest2 = 5; int chest3 = 20; int chest4 = 8;
Console.WriteLine(TotalGold(chest1, chest2, chest3, chest4));
int chest5 = 30;
Console.WriteLine(TotalGold(chest1, chest2, chest3, chest4));
int TotalGold(int chest1, int chest2, int chest3, int chest4)
{
    return chest1 + chest2 + chest3 + chest4;
}`,out:`45
45`}]}},{id:"q3m1-b2",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:Ms,listII:Ns,call:Fs,prompt:Ve,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of TotalGold.",'A change too vague to try ("change the adding").',"A specific change to TotalGold that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does.","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with the total it gives for these chests."]}],model:"The other programmer could change total = total + chests[i]; to total = chests[i];. It still builds and runs, but each pass replaces total instead of adding to it, so only the last chest is left when the loop ends. TotalGold(chests) gives 8 instead of 45, and the gold in the first three chests is lost with no warning.",note:ze,factsTable:[["total = chests[i];","8: each pass replaces total, so only the last chest counts"],["int i = 1","33: the 12 gold at index 0 is skipped"],["total = total + i;","6: it adds the indexes 0, 1, 2, and 3, not the gold"],["i <= chests.Count","nothing prints: a crash (ArgumentOutOfRangeException) when i is 4, before the total is returned"]],verify:{cases:[{run:`${Q}
int TotalGold(List<int> chests) { int total = 0; for (int i = 0; i < chests.Count; i++) { total = total + chests[i]; } return total; }`,out:"45"},{run:`${Q}
int TotalGold(List<int> chests) { int total = 0; for (int i = 0; i < chests.Count; i++) { total = chests[i]; } return total; }`,out:"8"},{run:`${Q}
int TotalGold(List<int> chests) { int total = 0; for (int i = 1; i < chests.Count; i++) { total = total + chests[i]; } return total; }`,out:"33"},{run:`${Q}
int TotalGold(List<int> chests) { int total = 0; for (int i = 0; i < chests.Count; i++) { total = total + i; } return total; }`,out:"6"},{run:`${Q}
int TotalGold(List<int> chests) { int total = 0; for (int i = 0; i <= chests.Count; i++) { total = total + chests[i]; } return total; }`,out:"",crash:"ArgumentOutOfRangeException"}]}},{id:"q3m2-b1",skill:"wr-nolist",type:"wr",source:"2026 exam, question 2(c)",listI:$s,listII:Hs,call:Bs,prompt:Ye,rows:[{name:"How the list manages complexity",levels:["Missing, or about some other program.","Vague: it stores data or keeps things organized, with nothing about attack or Strongest.","One name, attack, holds the attack of every monster, so Strongest has one parameter and the same loop finds the highest attack in a list of any size."]},{name:"How List (ii) changes without the list",levels:["Missing, or only about List (i), not Strongest.","Says separate variables would be used, but not what happens to Strongest.","A variable and a parameter for each monster, the loop replaced by a separate if for each attack after the first (not else if), and a new parameter, if, and argument for every monster added. Or: monsters that appear while the game runs cannot be compared without the list."]}],model:`The list attack keeps the attack of every monster under one name. Strongest takes that one list, starts best at attack[0], and the loop compares every other attack with best, so the same function finds the highest attack among 4 monsters or 40.

Without the list, the attacks would be four variables, attack1 to attack4. Strongest would need a parameter for each one, best would start at attack1, and the loop would become three separate if statements: if attack2 is greater than best, best becomes attack2, then the same test for attack3 and for attack4. They have to be separate ifs, not else if, or the function stops at the first attack that beats best. Every new monster means another variable, another parameter, another if, and a changed call.`,note:Ue,facts:"Strongest(attack) is 11. After attack.Add(15); the same call gives 15, with no change to Strongest. The four-variable version with separate ifs is also 11. With else if it is 9: 9 beats 4, and the chain stops before 11 is checked.",verify:{cases:[{run:`List<int> attack = new List<int> { 4, 9, 6, 11 };
Console.WriteLine(Strongest(attack));
attack.Add(15);
Console.WriteLine(Strongest(attack));
int Strongest(List<int> attack) { int best = attack[0]; for (int i = 1; i < attack.Count; i++) { if (attack[i] > best) { best = attack[i]; } } return best; }`,out:`11
15`},{run:`Console.WriteLine(Strongest(4, 9, 6, 11));
Console.WriteLine(StrongestElse(4, 9, 6, 11));
int Strongest(int attack1, int attack2, int attack3, int attack4)
{
    int best = attack1;
    if (attack2 > best) { best = attack2; }
    if (attack3 > best) { best = attack3; }
    if (attack4 > best) { best = attack4; }
    return best;
}
int StrongestElse(int attack1, int attack2, int attack3, int attack4)
{
    int best = attack1;
    if (attack2 > best) { best = attack2; }
    else if (attack3 > best) { best = attack3; }
    else if (attack4 > best) { best = attack4; }
    return best;
}`,out:`11
9`}]}},{id:"q3m2-b2",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:$s,listII:Hs,call:Bs,prompt:Ve,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of Strongest.",'A change too vague to try ("change the if").',"A specific change to Strongest that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does (int i = 0 still gives 11).","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with the attack it gives for this list."]}],model:"The other programmer could change > to < in the if. It still builds and runs, but now best changes only when an attack is smaller, so the function returns the lowest attack instead of the highest. Strongest(attack) gives 4, the weakest monster, instead of 11.",note:ze,factsTable:[["< in place of >","4: the lowest attack, not the highest"],["i < attack.Count - 1","9: the 11 at index 3 is never checked"],["best = i; in place of best = attack[i];","3: from the first change on, best holds an index, not an attack"],["int i = 0","11, still right: the first pass compares attack[0] with itself and changes nothing, so this is not a logic error"]],verify:{cases:[{run:`${K}
int Strongest(List<int> attack) { int best = attack[0]; for (int i = 1; i < attack.Count; i++) { if (attack[i] > best) { best = attack[i]; } } return best; }`,out:"11"},{run:`${K}
Console.WriteLine(Strongest(new List<int> { 9, 4, 11, 6 }));
int Strongest(List<int> attack) { int best = attack[0]; for (int i = 1; i < attack.Count; i++) { if (attack[i] < best) { best = attack[i]; } } return best; }`,out:`4
4`},{run:`${K}
int Strongest(List<int> attack) { int best = attack[0]; for (int i = 1; i < attack.Count - 1; i++) { if (attack[i] > best) { best = attack[i]; } } return best; }`,out:"9"},{run:`${K}
int Strongest(List<int> attack) { int best = attack[0]; for (int i = 1; i < attack.Count; i++) { if (attack[i] > best) { best = i; } } return best; }`,out:"3"},{run:`${K}
int Strongest(List<int> attack) { int best = attack[0]; for (int i = 0; i < attack.Count; i++) { if (attack[i] > best) { best = attack[i]; } } return best; }`,out:"11"}]}},{id:"q3m3-b1",skill:"wr-nolist",type:"wr",source:"2026 exam, question 2(c)",listI:Ds,listII:_s,call:Gs,prompt:Ye,rows:[{name:"How the list manages complexity",levels:["Missing, or about some other program.","Vague: it stores data or keeps things organized, with nothing about loot or LootValue.","One name, loot, holds every item the hero picked up, so LootValue has one parameter and the same loop prices a pile of any size."]},{name:"How List (ii) changes without the list",levels:["Missing, or only about List (i), not LootValue.","Says separate variables would be used, but not what happens to LootValue.","A variable and a parameter for each item, the loop replaced by an if and else if for each item, each item starting with a new if (not one long else if chain), and a new parameter, pair of tests, and argument for every item picked up. Or: loot that grows while the game runs cannot be priced without the list."]}],model:`The list loot keeps every item the hero picked up under one name. LootValue takes that one list, and the loop runs the same two tests on every item, adding 10 for a gem and 1 for a coin, so the same function prices 4 items or 40.

Without the list, the items would be four variables, loot1 to loot4. LootValue would need a parameter for each one, and the loop would be replaced by four copies of the tests: if loot1 is gem add 10, else if loot1 is coin add 1, then a new if for loot2, and the same for loot3 and loot4. Each item needs its own if. Chained into one long else if, the function stops adding after the first item that matches. Every item picked up means another variable, another parameter, another pair of tests, and a changed call.`,note:Ue,facts:'LootValue(loot) is 12. After loot.Add("gem"); the same call gives 22, with no change to LootValue. The four-variable version with a new if for each item is also 12. With one long else if chain it is 1: loot1 is a coin, and the chain stops there.',verify:{cases:[{run:`List<string> loot = new List<string> { "coin", "gem", "coin", "rope" };
Console.WriteLine(LootValue(loot));
loot.Add("gem");
Console.WriteLine(LootValue(loot));
int LootValue(List<string> loot) { int value = 0; for (int i = 0; i < loot.Count; i++) { if (loot[i] == "gem") { value = value + 10; } else if (loot[i] == "coin") { value = value + 1; } } return value; }`,out:`12
22`},{run:`Console.WriteLine(LootValue("coin", "gem", "coin", "rope"));
Console.WriteLine(LootChain("coin", "gem", "coin", "rope"));
int LootValue(string loot1, string loot2, string loot3, string loot4)
{
    int value = 0;
    if (loot1 == "gem") { value = value + 10; }
    else if (loot1 == "coin") { value = value + 1; }
    if (loot2 == "gem") { value = value + 10; }
    else if (loot2 == "coin") { value = value + 1; }
    if (loot3 == "gem") { value = value + 10; }
    else if (loot3 == "coin") { value = value + 1; }
    if (loot4 == "gem") { value = value + 10; }
    else if (loot4 == "coin") { value = value + 1; }
    return value;
}
int LootChain(string loot1, string loot2, string loot3, string loot4)
{
    int value = 0;
    if (loot1 == "gem") { value = value + 10; }
    else if (loot1 == "coin") { value = value + 1; }
    else if (loot2 == "gem") { value = value + 10; }
    else if (loot2 == "coin") { value = value + 1; }
    else if (loot3 == "gem") { value = value + 10; }
    else if (loot3 == "coin") { value = value + 1; }
    else if (loot4 == "gem") { value = value + 10; }
    else if (loot4 == "coin") { value = value + 1; }
    return value;
}`,out:`12
1`}]}},{id:"q3m3-b2",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:Ds,listII:_s,call:Gs,prompt:Ve,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of LootValue.",'A change too vague to try ("change the tests").',"A specific change to LootValue that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does (if in place of else if still gives 12).","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with the value it gives for this loot."]}],model:'The other programmer could change "gem" to "Gem" in the first test. It still builds and runs, but == compares capitals too, so the gem in the loot never matches "Gem" and adds nothing. LootValue(loot) gives 2 instead of 12: only the two coins are counted.',note:ze,factsTable:[['"Gem" in place of "gem"',"2: the gem never matches, so only the two coins count"],["int i = 1","11: the coin at index 0 is skipped"],["i < loot.Count - 1",'12 for this loot, because the rope it skips is worth 0. After loot.Add("gem"); it gives 12 instead of 22, so the error is there even when this list hides it'],["if in place of else if","12, still right: an item cannot be both a gem and a coin, so this is not a logic error"]],verify:{cases:[{run:`${Z}
loot.Add("gem");
Console.WriteLine(LootValue(loot));
int LootValue(List<string> loot) { int value = 0; for (int i = 0; i < loot.Count; i++) { if (loot[i] == "gem") { value = value + 10; } else if (loot[i] == "coin") { value = value + 1; } } return value; }`,out:`12
22`},{run:`${Z}
int LootValue(List<string> loot) { int value = 0; for (int i = 0; i < loot.Count; i++) { if (loot[i] == "Gem") { value = value + 10; } else if (loot[i] == "coin") { value = value + 1; } } return value; }`,out:"2"},{run:`${Z}
int LootValue(List<string> loot) { int value = 0; for (int i = 1; i < loot.Count; i++) { if (loot[i] == "gem") { value = value + 10; } else if (loot[i] == "coin") { value = value + 1; } } return value; }`,out:"11"},{run:`${Z}
loot.Add("gem");
Console.WriteLine(LootValue(loot));
int LootValue(List<string> loot) { int value = 0; for (int i = 0; i < loot.Count - 1; i++) { if (loot[i] == "gem") { value = value + 10; } else if (loot[i] == "coin") { value = value + 1; } } return value; }`,out:`12
12`},{run:`${Z}
int LootValue(List<string> loot) { int value = 0; for (int i = 0; i < loot.Count; i++) { if (loot[i] == "gem") { value = value + 10; } if (loot[i] == "coin") { value = value + 1; } } return value; }`,out:"12"}]}}]};var Ke={IsAlive:`bool IsAlive(int hp)
{
    return hp > 0;
}`,Heal:`int Heal(int hp)
{
    return hp + 3;
}`,TileAt:`char TileAt(List<string> level, int x, int y)
{
    if (y < 0 || y >= level.Count) return '#';
    if (x < 0 || x >= level[y].Length) return '#';
    return level[y][x];
}`,IsWall:`bool IsWall(List<string> level, int x, int y)
{
    return TileAt(level, x, y) == '#';
}`,CountTiles:`int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) count = count + 1;
        }
    }
    return count;
}`,FindTileX:`int FindTileX(List<string> level, char tile)
{
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) return x;
        }
    }
    return -1;
}`,FindTileY:`int FindTileY(List<string> level, char tile)
{
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) return y;
        }
    }
    return -1;
}`,FindCharacter:`int FindCharacter(List<string> names, string name)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == name) return i;
    }
    return -1;
}`,NextAliveIndex:`int NextAliveIndex(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (IsAlive(health[i])) return i;
    }
    return -1;
}`,Clamp:`int Clamp(int value, int low, int high)
{
    if (value < low) return low;
    else if (value > high) return high;
    else return value;
}`,WinnerName:`string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp > bHp) return a;
    else if (bHp > aHp) return b;
    else return "nobody";
}`,StepX:`int StepX(string command)
{
    if (command == "a") return -1;
    else if (command == "d") return 1;
    else return 0;
}`,StepY:`int StepY(string command)
{
    if (command == "w") return -1;
    else if (command == "s") return 1;
    else return 0;
}`,WalkX:`int WalkX(List<string> commands, int startX)
{
    int x = startX;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
    }
    return x;
}`,WalkY:`int WalkY(List<string> commands, int startY)
{
    int y = startY;
    for (int i = 0; i < commands.Count; i++)
    {
        y = y + StepY(commands[i]);
    }
    return y;
}`,KeepPlaying:`bool KeepPlaying(string command, bool anyAlive, bool escaped)
{
    if (command == "quit" || anyAlive == false || escaped)
    {
        return false;
    }
    return true;
}`},l=(e,...t)=>e+`

`+t.map(s=>Ke[s]).join(`

`),Vs=`bool AllAtLeast(List<int> attack, int min)
{
    for (int i = 0; i < attack.Count; i++)
    {
        if (attack[i] < min)
        {
            return false;
        }
    }
    return true;
}`,Us=`int MostGoldIndex(List<int> gold)
{
    int best = 0;
    for (int i = 1; i < gold.Count; i++)
    {
        if (gold[i] > gold[best])
        {
            best = i;
        }
    }
    return best;
}`,zs=`int CountInColumn(List<string> level, int x, char tile)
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
}`,Xe=`int CountEither(List<string> level, char a, char b)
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
}`,A=e=>`void Draw(List<string> level, int playerX, int playerY)
{
    for (int y = 0; y < level.Count; y++)
    {
        string row = "";
        for (int x = 0; x < level[y].Length; x++)
        {
            if (${e})
            {
                row = row + "@";
            }
            else if (level[y][x] == '@')
            {
                row = row + ".";
            }
            else
            {
                row = row + level[y][x];
            }
        }
        Console.WriteLine(row);
    }
}`,je=`void DrawWide(List<string> level, int playerX, int playerY)
{
    for (int y = 0; y < level.Count; y++)
    {
        string row = "";
        for (int x = 0; x < level[y].Length; x++)
        {
            if (x == playerX && y == playerY)
            {
                row = row + "@@";
            }
            else if (level[y][x] == '@')
            {
                row = row + "..";
            }
            else
            {
                row = row + level[y][x] + level[y][x];
            }
        }
        Console.WriteLine(row);
    }
}`,Qe=Ke.KeepPlaying,Xs=`int MonsterAt(List<int> mX, List<int> mY, int x, int y)
{
    for (int i = 0; i < mX.Count; i++)
    {
        if (mX[i] == x && mY[i] == y) return i;
    }
    return -1;
}`,me=`List<string> level = new List<string> { "#####", "#@..#", "#..$#", "#####" };
Draw(level, 3, 2);`,js={items:[{id:"q4-t01",skill:"totals",type:"mcq",stem:"TotalBelow adds up the health of every character below the limit.",code:`List<int> health = new List<int>();
health.Add(6);
health.Add(2);
health.Add(9);
health.Add(4);
health.Add(5);
Console.WriteLine(TotalBelow(health, 5));

int TotalBelow(List<int> health, int limit)
{
    int total = 0;
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] < limit)
        {
            total = total + health[i];
        }
    }
    return total;
}`,question:"What is printed?",choices:["6","11","2","26"],why:["Only 2 and 4 are less than 5. 5 < 5 is false, so the last 5 is left out. 2 + 4 is 6.","11 adds the 5 as well. That would need health[i] <= limit.","2 is how many values are below 5. The function adds health[i], not 1.","26 is the total of the whole list. The if keeps out every value that is not below 5."],answer:0,verify:{out:"6"}},{id:"q4-t02",skill:"totals",type:"mcq",stem:"A student rewrites WeakestIndex from Quest 13. The party is Rook, Mote, Hero, and Pip.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(7);
names.Add("Mote");
health.Add(3);
names.Add("Hero");
health.Add(8);
names.Add("Pip");
health.Add(5);
Console.WriteLine(names[WeakestIndex(health)]);

int WeakestIndex(List<int> health)
{
    int weakest = health[0];
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] < weakest)
        {
            weakest = health[i];
        }
    }
    return weakest;
}`,question:"What is printed?",choices:["Pip","Mote","3","It builds, then crashes when it runs (ArgumentOutOfRangeException)."],why:["weakest holds a health, not an index. The smallest health is 3, so the function returns 3, and names[3] is Pip. The 3 belongs to Mote, at index 1.","Mote is the weakest, at index 1. To return 1, the record has to be an index: weakest = i, compared with health[weakest].","3 is what WeakestIndex returns, but the line prints names at that index.","The list has four names, so index 3 is in range. The answer is wrong with no crash to warn anyone."],answer:0,verify:{out:"Pip"}},{id:"q4-t03",skill:"totals",type:"mcq",stem:"The list attack holds 4, 3, and 5.",code:Vs,question:"Which call returns true?",choices:["AllAtLeast(attack, 3)","AllAtLeast(attack, 4)","AllAtLeast(attack, 5)","AllAtLeast(attack, 12)"],mono:!0,why:["No value is less than 3, so the test is never true. The loop finishes, and return true runs after it.","attack[0] is 4 and passes, but attack[1] is 3, and 3 < 4 returns false. One value below the line is enough.","attack[0] is 4, and 4 < 5 returns false on the first pass.","12 is the total attack. AllAtLeast checks each value on its own, and 4 < 12 returns false at once."],answer:0,verify:{run:`List<int> attack = new List<int>();
attack.Add(4);
attack.Add(3);
attack.Add(5);
Console.WriteLine(AllAtLeast(attack, 3) + " " + AllAtLeast(attack, 4) + " " + AllAtLeast(attack, 5) + " " + AllAtLeast(attack, 12));

${Vs}`,out:"True False False False"}},{id:"q4-t04",skill:"totals",type:"mcq",stem:"WeakestIndex is the Quest 13 function. It is called once on an empty list and once after two values are added.",code:`List<int> health = new List<int>();
int before = WeakestIndex(health);
health.Add(9);
health.Add(4);
Console.WriteLine(before + " " + WeakestIndex(health));

int WeakestIndex(List<int> health)
{
    if (health.Count == 0)
    {
        return -1;
    }
    int weakest = 0;
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] < health[weakest])
        {
            weakest = i;
        }
    }
    return weakest;
}`,question:"What is printed?",choices:["-1 1","0 1","-1 4","It builds, then crashes when it runs (ArgumentOutOfRangeException)."],why:["On the empty list, health.Count == 0 is true, so the function returns -1 before the loop. With 9 and 4, 4 < 9 moves the record to index 1.","0 is a real index. An empty list has no index 0, so the function returns -1 to mean nobody.","4 is the smallest health. The function returns where it is, index 1.","The if returns -1 first, so nothing is ever read from the empty list."],answer:0,verify:{out:"-1 1"}},{id:"q4-t05",skill:"totals",type:"output",stem:"WeakestAliveIndex is Challenge 13. It skips anyone with 0 health or less.",code:`List<int> health = new List<int>();
health.Add(0);
health.Add(5);
health.Add(-2);
health.Add(3);
health.Add(4);
Console.WriteLine(WeakestAliveIndex(health));
List<int> fallen = new List<int>();
fallen.Add(0);
fallen.Add(-1);
Console.WriteLine(WeakestAliveIndex(fallen));

int WeakestAliveIndex(List<int> health)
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
}`,question:"Type exactly what is printed, one line per line.",answer:`3
-1`,why:"Indexes 0 and 2 are skipped, because 0 > 0 and -2 > 0 are false. Among 5, 3, and 4, the smallest is 3, at index 3. In fallen nobody is alive, so weakest keeps its starting value, -1.",verify:{out:`3
-1`}},{id:"q4-t06",skill:"totals",type:"output",stem:"AnyDown says whether anyone in the party is down. It prints a line each time it checks someone.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(4);
names.Add("Mote");
health.Add(0);
names.Add("Hero");
health.Add(-1);
Console.WriteLine(AnyDown(names, health));

bool AnyDown(List<string> names, List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        Console.WriteLine("checking " + names[i]);
        if (health[i] <= 0)
        {
            return true;
        }
    }
    return false;
}`,question:"Type exactly what is printed, one line per line.",answer:`checking Rook
checking Mote
True`,why:'Mote has 0, and 0 <= 0 is true, so the function returns true on the second pass. Hero is never checked: one is enough to answer "any". C# prints a bool as True or False, with a capital letter.',verify:{out:`checking Rook
checking Mote
True`}},{id:"q4-t07",skill:"totals",type:"trace",stem:"Trace MostGoldIndex(gold) for gold 5, 8, 3, 11, 6, one row per pass.",code:Us,question:"Fill in gold[i], the test, and best after each pass, then what the function returns.",columns:["i","gold[i]","gold[i] > gold[best]","best after the pass"],rows:[["1","8","true","1"],["2","3","false","1"],["3","11","true","3"],["4","6","false","3"],["returns","","","3"]],given:[[0,0],[1,0],[2,0],[3,0],[4,0]],why:"best starts at 0, so the loop starts at 1. best holds an index, and the test compares the values gold[i] and gold[best]. The function returns 3, the index of 11, not 11 itself.",verify:{run:`List<int> gold = new List<int> { 5, 8, 3, 11, 6 };
int best = 0;
for (int i = 1; i < gold.Count; i++)
{
    bool t = gold[i] > gold[best];
    if (t) { best = i; }
    Console.WriteLine(i + "," + gold[i] + "," + (t ? "true" : "false") + "," + best);
}
Console.WriteLine("returns,,," + best);
if (MostGoldIndex(gold) != best) Console.WriteLine("MISMATCH");

${Us}`,out:`1,8,true,1
2,3,false,1
3,11,true,3
4,6,false,3
returns,,,3`}},{id:"q4-g01",skill:"grid",type:"mcq",stem:"TileAt is the Levels.cs function. On the map it returns level[y][x]; off the map it returns #.",code:`List<string> level = new List<string>();
level.Add("######");
level.Add("#.M..#");
level.Add("#$.+@#");
level.Add("######");
Console.WriteLine(TileAt(level, 2, 1));`,question:"What is printed?",choices:["M","$",".","#"],why:["TileAt(level, 2, 1) reads level[1][2]: row 1 is #.M..#, and index 2 in it is M.","$ is level[2][1], with the row and the column swapped. A level is read row first: level[y][x].","Counting from 1, the second tile of row 1 is ., at index 1. Indexes start at 0, so x 2 is the third tile.","TileAt returns # by itself only off the map. x 2 and y 1 are inside it."],answer:0,verify:{run:l(`List<string> level = new List<string>();
level.Add("######");
level.Add("#.M..#");
level.Add("#$.+@#");
level.Add("######");
Console.WriteLine(TileAt(level, 2, 1));`,"TileAt"),out:"M"}},{id:"q4-g02",skill:"grid",type:"mcq",stem:"CountInColumn is the Quest 14 function. The level is below.",code:`List<string> level = new List<string>();
level.Add("#####");
level.Add("#M$$#");
level.Add("#.M.#");
level.Add("#M..#");
level.Add("#####");

${zs}`,question:"Which call returns 2?",choices:["CountInColumn(level, 1, 'M')","CountInColumn(level, 1, '$')","CountInColumn(level, 2, 'M')","CountInColumn(level, 3, '$')"],mono:!0,why:["x stays 1 while y goes down the level. Column 1 reads #, M, ., M, #: two M.","Row 1 has two $, but this function walks down column 1, which has none. It returns 0.","Column 2 reads #, $, M, ., #. It has one M, in row 2.","Column 3 reads #, $, ., ., #. It has one $."],answer:0,verify:{run:`List<string> level = new List<string>();
level.Add("#####");
level.Add("#M$$#");
level.Add("#.M.#");
level.Add("#M..#");
level.Add("#####");
Console.WriteLine(CountInColumn(level, 1, 'M') + " " + CountInColumn(level, 1, '$') + " " + CountInColumn(level, 2, 'M') + " " + CountInColumn(level, 3, '$'));

${zs}`,out:"2 0 1 1"}},{id:"q4-g03",skill:"grid",type:"mcq",stem:"A student rewrites CountEither from Quest 14 to count the monsters and the boss together.",code:`List<string> level = new List<string>();
level.Add("#M..#");
level.Add("#.B.#");
level.Add("#M.M#");
Console.WriteLine(CountEither(level, 'M', 'B'));

int CountEither(List<string> level, char a, char b)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == a && level[y][x] == b)
            {
                count = count + 1;
            }
        }
    }
    return count;
}`,question:"What is printed?",choices:["0","4","3","1"],why:["A tile is one character. It cannot be M and B at the same time, so && is false for every tile and count stays 0. || means either one.","4 is the right count: three M and one B. It needs || in the test.","3 counts the M tiles only. With &&, not even those pass.","1 counts the B only. With &&, the B fails too, because B is not also M."],answer:0,verify:{cases:[{run:`List<string> level = new List<string>();
level.Add("#M..#");
level.Add("#.B.#");
level.Add("#M.M#");
Console.WriteLine(CountEither(level, 'M', 'B'));

int CountEither(List<string> level, char a, char b)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == a && level[y][x] == b)
            {
                count = count + 1;
            }
        }
    }
    return count;
}`,out:"0"},{run:`List<string> level = new List<string> { "#M..#", "#.B.#", "#M.M#" };
Console.WriteLine(CountEither(level, 'M', 'B') + " " + CountEither(level, 'M', 'M') + " " + CountEither(level, 'B', 'B'));

${Xe}`,out:"4 3 1"}]}},{id:"q4-g04",skill:"grid",type:"mcq",stem:"A student rewrites CountTiles for Levels.cs. Look closely at the inner loop.",code:`List<string> level = new List<string>();
level.Add("#$#..$");
level.Add("#.$..#");
level.Add("$...$#");
Console.WriteLine(CountTiles(level, '$'));

int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level.Count; x++)
        {
            if (level[y][x] == tile)
            {
                count = count + 1;
            }
        }
    }
    return count;
}`,question:"What is printed?",choices:["3","5","2","It builds, then crashes when it runs (IndexOutOfRangeException)."],why:["level.Count is the number of rows, 3. So x only reaches 0, 1, and 2 in each row, and only the first three columns are checked: one $ in each row. The inner loop needs level[y].Length, which is 6.","5 is every $ on the map. That needs x < level[y].Length.","2 is the number of $ in row 0. count is not reset, and it adds up across all three rows.","A row is a string, and reading past its end does crash with IndexOutOfRangeException. That happens when a level has more rows than columns. Here each row is 6 long and x stops at 2."],answer:0,verify:{cases:[{run:`List<string> level = new List<string>();
level.Add("#$#..$");
level.Add("#.$..#");
level.Add("$...$#");
Console.WriteLine(CountTiles(level, '$'));
Console.WriteLine(Full(level, '$'));

int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level.Count; x++)
        {
            if (level[y][x] == tile)
            {
                count = count + 1;
            }
        }
    }
    return count;
}
int Full(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++) { for (int x = 0; x < level[y].Length; x++) { if (level[y][x] == tile) count = count + 1; } }
    return count;
}`,out:`3
5`},{run:`List<string> level = new List<string> { "#$", "$#", "#$" };
Console.WriteLine(CountTiles(level, '$'));
int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++) { for (int x = 0; x < level.Count; x++) { if (level[y][x] == tile) { count = count + 1; } } }
    return count;
}`,crash:"IndexOutOfRangeException"}]}},{id:"q4-g05",skill:"grid",type:"output",stem:"TileAt and IsWall are the Levels.cs functions. This level has no walls in its data.",code:`List<string> level = new List<string>();
level.Add(".$..");
level.Add("M..+");
Console.WriteLine(TileAt(level, 3, 1));
Console.WriteLine(TileAt(level, 4, 1));
Console.WriteLine(TileAt(level, 1, -1));
Console.WriteLine(IsWall(level, 0, 0));

char TileAt(List<string> level, int x, int y)
{
    if (y < 0 || y >= level.Count) return '#';
    if (x < 0 || x >= level[y].Length) return '#';
    return level[y][x];
}

bool IsWall(List<string> level, int x, int y)
{
    return TileAt(level, x, y) == '#';
}`,question:"Type exactly what is printed, one line per line.",answer:`+
#
#
False`,why:"level[1][3] is +. x 4 equals level[1].Length, one past the last index, so the second test returns #. y -1 is above the map, so the first test returns #. Neither # is in the data: off the map counts as wall, so a caller never crashes. level[0][0] is ., so IsWall is False.",verify:{out:`+
#
#
False`}},{id:"q4-g06",skill:"grid",type:"output",stem:"FindTileX and FindTileY are the Levels.cs functions. Both have y in the outer loop and x in the inner loop, and both return at the first match, or -1.",code:`List<string> level = new List<string>();
level.Add("#####");
level.Add("#..M#");
level.Add("#M..#");
level.Add("#####");
Console.WriteLine(FindTileX(level, 'M') + "," + FindTileY(level, 'M'));
Console.WriteLine(FindTileX(level, 'B'));`,question:"Type exactly what is printed, one line per line.",answer:`3,1
-1`,why:"The level is read in reading order: all of row 1 before any of row 2. The M at x 3 in row 1 is found first, even though the M in row 2 is farther left. There is no B, so both loops finish and -1 is returned.",verify:{run:l(`List<string> level = new List<string>();
level.Add("#####");
level.Add("#..M#");
level.Add("#M..#");
level.Add("#####");
Console.WriteLine(FindTileX(level, 'M') + "," + FindTileY(level, 'M'));
Console.WriteLine(FindTileX(level, 'B'));`,"TileAt","FindTileX","FindTileY"),out:`3,1
-1`}},{id:"q4-g07",skill:"grid",type:"trace",stem:"Trace CountEither(level, '$', '*') for the level #$*#, #..$, $**$, one row of the table per row of the level.",code:Xe,question:"Fill in how many tiles in each row match, and count after that row, then what the function returns.",columns:["y","level[y]","matches in the row","count after the row"],rows:[["0","#$*#","2","2"],["1","#..$","1","3"],["2","$**$","4","7"],["returns","","","7"]],given:[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0]],why:"The inner loop checks every tile in a row before y moves on. A tile counts when it is $ or when it is *. count is set to 0 once, before both loops, so it keeps adding across rows.",verify:{run:`List<string> level = new List<string> { "#$*#", "#..$", "$**$" };
int count = 0;
for (int y = 0; y < level.Count; y++)
{
    int before = count;
    for (int x = 0; x < level[y].Length; x++)
    {
        if (level[y][x] == '$' || level[y][x] == '*') { count = count + 1; }
    }
    Console.WriteLine(y + "," + level[y] + "," + (count - before) + "," + count);
}
Console.WriteLine("returns,,," + CountEither(level, '$', '*'));

${Xe}`,out:`0,#$*#,2,2
1,#..$,1,3
2,$**$,4,7
returns,,,7`}},{id:"q4-d01",skill:"draw",type:"output",stem:"Draw is Quest 15's DrawWide with one character per tile.",code:`List<string> level = new List<string>();
level.Add("#####");
level.Add("#@.M#");
level.Add("#..$#");
level.Add("#####");
Draw(level, 3, 2);

${A("x == playerX && y == playerY")}`,question:"Type exactly what is printed, one line per line.",answer:`#####
#..M#
#..@#
#####`,why:"Each row is built one tile at a time and printed once. The @ in the data at x 1 of row 1 is only where the player started, so it is drawn as floor. The player is at x 3 of row 2 and is tested first, so the @ covers the $.",verify:{out:`#####
#..M#
#..@#
#####`}},{id:"q4-d02",skill:"draw",type:"mcq",stem:'In this rewrite of Draw, string row = ""; was moved above the outer loop.',code:`List<string> level = new List<string>();
level.Add("#+#");
level.Add("#.#");
level.Add("###");
Draw(level, 1, 1);

void Draw(List<string> level, int playerX, int playerY)
{
    string row = "";
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (x == playerX && y == playerY)
            {
                row = row + "@";
            }
            else if (level[y][x] == '@')
            {
                row = row + ".";
            }
            else
            {
                row = row + level[y][x];
            }
        }
        Console.WriteLine(row);
    }
}`,question:"What is the second line printed?",choices:["#+##@#","#@#","#+##.#","#+#"],mono:!0,why:["row is never emptied, so row 1 is added on the end of row 0. The second line is #+# followed by #@#, with the player at x 1 of row 1.",'#@# is what the second line would be with string row = ""; inside the outer loop, where it starts empty for each row.',"The player is at x 1, y 1, and the player test comes first, so that tile is drawn as @.","#+# is the first line. The second WriteLine prints row after three more tiles were added."],answer:0,verify:{cases:[{run:`List<string> level = new List<string>();
level.Add("#+#");
level.Add("#.#");
level.Add("###");
Draw(level, 1, 1);

void Draw(List<string> level, int playerX, int playerY)
{
    string row = "";
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (x == playerX && y == playerY)
            {
                row = row + "@";
            }
            else if (level[y][x] == '@')
            {
                row = row + ".";
            }
            else
            {
                row = row + level[y][x];
            }
        }
        Console.WriteLine(row);
    }
}`,out:`#+#
#+##@#
#+##@####`},{run:`List<string> level = new List<string> { "#+#", "#.#", "###" };
Draw(level, 1, 1);

${A("x == playerX && y == playerY")}`,out:`#+#
#@#
###`}]}},{id:"q4-d03",skill:"draw",type:"mcq",stem:"This Draw is missing its first test. The level is #####, #@..#, #..$#, #####, and the call is Draw(level, 3, 2).",code:A("________"),question:"What goes in the blank so the player is drawn where the player is?",choices:["x == playerX && y == playerY","x == playerX || y == playerY","level[y][x] == '@'","y == playerX && x == playerY"],mono:!0,why:["Both have to match: the column is playerX and the row is playerY. Only one tile passes, and it prints #..@# for row 2.","|| is true for every tile in column 3 and every tile in row 2. Row 2 prints as @@@@@, and every other row gets an @ in column 3.","That tests the data, not the player. It always draws @ at the start tile, x 1 of row 1, wherever the player is. Row 2 keeps its $.","x and y are swapped. The test becomes y == 3 and x == 2, so the @ lands in row 3 on a wall and prints ##@##."],answer:0,verify:{cases:[{run:`${me}

${A("x == playerX && y == playerY")}`,out:`#####
#...#
#..@#
#####`},{run:`${me}

${A("x == playerX || y == playerY")}`,out:`###@#
#..@#
@@@@@
###@#`},{run:`${me}

${A("level[y][x] == '@'")}`,out:`#####
#@..#
#..$#
#####`},{run:`${me}

${A("y == playerX && x == playerY")}`,out:`#####
#...#
#..$#
##@##`}]}},{id:"q4-d04",skill:"draw",type:"mcq",stem:"ColumnOf is meant to return the tiles of one column, top to bottom, as a string.",code:`List<string> level = new List<string>();
level.Add("#$.#");
level.Add("#M.#");
Console.WriteLine(ColumnOf(level, 1));

string ColumnOf(List<string> level, int x)
{
    string column = "";
    for (int y = 0; y < level.Count; y++)
    {
        column = level[y][x];
    }
    return column;
}`,question:"What happens?",choices:["It does not build: Cannot implicitly convert type 'char' to 'string'.","It prints $M.","It prints M.","It builds, then crashes when it runs (IndexOutOfRangeException)."],why:["level[y][x] is a char, one tile, and column is a string. = cannot put a char into a string (CS0029). column = column + level[y][x]; builds, because a string plus a char is a string.","$M is what column = column + level[y][x]; prints. This line has no column + in it, and it does not build.","If it built, = would keep only the last tile, M. It does not build.","The compiler finds this before the program runs. x 1 is in range in both rows."],answer:0,verify:{cases:[{error:"CS0029",run:`List<string> level = new List<string>();
level.Add("#$.#");
level.Add("#M.#");
Console.WriteLine(ColumnOf(level, 1));

string ColumnOf(List<string> level, int x)
{
    string column = "";
    for (int y = 0; y < level.Count; y++)
    {
        column = level[y][x];
    }
    return column;
}`},{run:`List<string> level = new List<string> { "#$.#", "#M.#" };
Console.WriteLine(ColumnOf(level, 1));
string ColumnOf(List<string> level, int x)
{
    string column = "";
    for (int y = 0; y < level.Count; y++) { column = column + level[y][x]; }
    return column;
}`,out:"$M"}]}},{id:"q4-d05",skill:"draw",type:"mcq",stem:"DrawWide is the Quest 15 function. This level is one row.",code:`List<string> level = new List<string>();
level.Add("#@$.#");
DrawWide(level, 3, 0);

${je}`,question:"What is printed?",choices:["##..$$@@##","##@@$$@@##","##..$$..##","#.$@#"],mono:!0,why:["Every tile is printed twice. The @ in the data at x 1 is only the start, so it prints as two floor tiles. The player is at x 3 and is tested first, so that tile prints @@.","The start tile in the data is drawn as two floor tiles. Only the player's spot prints @@.","x 3 is the player's spot, and the player test comes first, so it prints @@, not two floor tiles.","That is the one character drawing. DrawWide adds two characters for every tile."],answer:0,verify:{out:"##..$$@@##"}},{id:"q4-d06",skill:"draw",type:"output",stem:"In this rewrite of Draw, Console.WriteLine(row); was moved up, inside the inner loop.",code:`List<string> level = new List<string>();
level.Add("#$");
level.Add(".M");
Draw(level, 0, 1);

void Draw(List<string> level, int playerX, int playerY)
{
    for (int y = 0; y < level.Count; y++)
    {
        string row = "";
        for (int x = 0; x < level[y].Length; x++)
        {
            if (x == playerX && y == playerY)
            {
                row = row + "@";
            }
            else if (level[y][x] == '@')
            {
                row = row + ".";
            }
            else
            {
                row = row + level[y][x];
            }
            Console.WriteLine(row);
        }
    }
}`,question:"Type exactly what is printed, one line per line.",answer:`#
#$
@
@M`,why:"Now row is printed after every tile, not once per row, so each half built row shows up. row still starts empty for each y. The player is at x 0 of row 1, so row 1 starts with @.",verify:{out:`#
#$
@
@M`}},{id:"q4-d07",skill:"draw",type:"trace",stem:"Trace DrawWide(level, 3, 1) for the level #####, #@.$#, #####. Follow only row 1, one row of the table per pass of the inner loop.",code:je,question:"Fill in what each pass adds to row and row after the pass.",columns:["x","level[1][x]","added","row after the pass"],rows:[["0","#","##","##"],["1","@","..","##.."],["2",".","..","##...."],["3","$","@@","##....@@"],["4","#","##","##....@@##"]],given:[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1],[4,0],[4,1]],why:"row starts empty for y 1. The start tile @ adds two floor tiles. At x 3 the player test comes first, so the $ under the player is not drawn. The finished row is printed once, after x reaches 5.",verify:{run:`List<string> level = new List<string> { "#####", "#@.$#", "#####" };
int playerX = 3;
int playerY = 1;
int y = 1;
string row = "";
for (int x = 0; x < level[y].Length; x++)
{
    string added;
    if (x == playerX && y == playerY) { added = "@@"; }
    else if (level[y][x] == '@') { added = ".."; }
    else { added = "" + level[y][x] + level[y][x]; }
    row = row + added;
    Console.WriteLine(x + "," + level[y][x] + "," + added + "," + row);
}
var sw = new StringWriter();
var old = Console.Out;
Console.SetOut(sw);
DrawWide(level, 3, 1);
Console.SetOut(old);
if (sw.ToString().Split('\\n')[1].TrimEnd() != row) Console.WriteLine("MISMATCH");

${je}`,out:`0,#,##,##
1,@,..,##..
2,.,..,##....
3,$,@@,##....@@
4,#,##,##....@@##`}},{id:"q4-k01",skill:"walk",type:"mcq",stem:"WalkX is the Quest 16 function. StepX returns -1 for a, 1 for d, and 0 for anything else.",code:`List<string> commands = new List<string>();
commands.Add("d");
commands.Add("d");
commands.Add("w");
commands.Add("a");
commands.Add("d");
commands.Add("s");
Console.WriteLine(WalkX(commands, 2));

int WalkX(List<string> commands, int startX)
{
    int x = startX;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
    }
    return x;
}`,question:"What is printed?",choices:["4","2","6","3"],why:["x starts at 2. The steps are +1, +1, 0, -1, +1, 0, so x ends at 4. w and s move up and down, not across.","2 is how far the walk moves, without the start. x begins at startX, which is 2.","6 treats a as a step right. a is -1, a step left.","3 skips the first d, as a loop starting at i = 1 would. This loop starts at 0."],answer:0,verify:{run:l(`List<string> commands = new List<string>();
commands.Add("d");
commands.Add("d");
commands.Add("w");
commands.Add("a");
commands.Add("d");
commands.Add("s");
Console.WriteLine(WalkX(commands, 2));

int WalkX(List<string> commands, int startX)
{
    int x = startX;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
    }
    return x;
}`,"StepX"),out:"4"}},{id:"q4-k02",skill:"walk",type:"mcq",stem:"KeepPlaying is the Quest 16 function. The game loop keeps going while it returns true.",code:Qe,question:"Which call returns true?",choices:['KeepPlaying("w", true, false)','KeepPlaying("quit", true, false)','KeepPlaying("d", false, false)','KeepPlaying("s", true, true)'],mono:!0,why:["The command is not quit, someone is alive, and the party has not escaped. All three parts of the || test are false, so it returns true.",'command == "quit" is true. With ||, one true part is enough to return false.',"anyAlive == false is true: the whole party is down, so the game stops.","escaped is true. The party got out, so the game stops."],answer:0,verify:{run:`Console.WriteLine(KeepPlaying("w", true, false) + " " + KeepPlaying("quit", true, false) + " " + KeepPlaying("d", false, false) + " " + KeepPlaying("s", true, true));

${Qe}`,out:"True False False False"}},{id:"q4-k03",skill:"walk",type:"mcq",stem:"A student rewrites KeepPlaying with && in place of ||. TurnsUntilStop counts the commands before the game would stop.",code:`List<string> commands = new List<string>();
commands.Add("w");
commands.Add("d");
commands.Add("quit");
commands.Add("s");
Console.WriteLine(TurnsUntilStop(commands));

int TurnsUntilStop(List<string> commands)
{
    int turns = 0;
    for (int i = 0; i < commands.Count; i++)
    {
        if (KeepPlaying(commands[i], true, false) == false)
        {
            return turns;
        }
        turns = turns + 1;
    }
    return turns;
}

bool KeepPlaying(string command, bool anyAlive, bool escaped)
{
    if (command == "quit" && anyAlive == false && escaped)
    {
        return false;
    }
    return true;
}`,question:"What is printed?",choices:["4","2","3","0"],why:["With &&, KeepPlaying returns false only when all three are true at once. anyAlive is true here, so it always returns true. quit is ignored and all 4 commands count.","2 is what the Quest 16 KeepPlaying gives: it stops at quit, after w and d.","3 counts the quit as a turn. Even with ||, the function returns before turns goes up for quit.","0 would need the first call to return false. With && and anyAlive true, no call does."],answer:0,verify:{cases:[{run:`List<string> commands = new List<string>();
commands.Add("w");
commands.Add("d");
commands.Add("quit");
commands.Add("s");
Console.WriteLine(TurnsUntilStop(commands));

int TurnsUntilStop(List<string> commands)
{
    int turns = 0;
    for (int i = 0; i < commands.Count; i++)
    {
        if (KeepPlaying(commands[i], true, false) == false)
        {
            return turns;
        }
        turns = turns + 1;
    }
    return turns;
}

bool KeepPlaying(string command, bool anyAlive, bool escaped)
{
    if (command == "quit" && anyAlive == false && escaped)
    {
        return false;
    }
    return true;
}`,out:"4"},{run:`List<string> commands = new List<string> { "w", "d", "quit", "s" };
Console.WriteLine(TurnsUntilStop(commands));
int TurnsUntilStop(List<string> commands)
{
    int turns = 0;
    for (int i = 0; i < commands.Count; i++) { if (KeepPlaying(commands[i], true, false) == false) { return turns; } turns = turns + 1; }
    return turns;
}

${Qe}`,out:"2"}]}},{id:"q4-k04",skill:"walk",type:"mcq",stem:"TileAt is the Levels.cs function. StepsToWall uses a while loop, because the number of steps is not known before the loop starts.",code:`List<string> level = new List<string>();
level.Add("#######");
level.Add("#@..$.#");
level.Add("#######");
Console.WriteLine(StepsToWall(level, 1, 1));

int StepsToWall(List<string> level, int x, int y)
{
    int steps = 0;
    while (TileAt(level, x + 1, y) != '#')
    {
        x = x + 1;
        steps = steps + 1;
    }
    return steps;
}`,question:"What is printed?",choices:["4","5","6","2"],why:["The test looks one tile ahead. x moves to 2, 3, 4, and 5. At x 5 the tile ahead is #, so the loop stops after 4 steps.","The wall is never stepped onto. The test is asked before each step and is false when the next tile is #.","6 is the x of the wall. The function returns steps, which counts moves from x 1.","$ is not #, so the loop walks right over the loot."],answer:0,verify:{run:l(`List<string> level = new List<string>();
level.Add("#######");
level.Add("#@..$.#");
level.Add("#######");
Console.WriteLine(StepsToWall(level, 1, 1));

int StepsToWall(List<string> level, int x, int y)
{
    int steps = 0;
    while (TileAt(level, x + 1, y) != '#')
    {
        x = x + 1;
        steps = steps + 1;
    }
    return steps;
}`,"TileAt"),out:"4"}},{id:"q4-k05",skill:"walk",type:"output",stem:"WalkX and WalkY are the Quest 16 functions, and TileAt is from Levels.cs. WalkX only uses a and d. WalkY only uses w and s.",code:`List<string> level = new List<string>();
level.Add("#####");
level.Add("#@..#");
level.Add("#.M.#");
level.Add("#.$.#");
level.Add("#####");
List<string> commands = new List<string>();
commands.Add("d");
commands.Add("d");
commands.Add("s");
commands.Add("a");
commands.Add("s");
commands.Add("w");
commands.Add("s");
int x = WalkX(commands, 1);
int y = WalkY(commands, 1);
Console.WriteLine(x + "," + y);
Console.WriteLine(TileAt(level, x, y));`,question:"Type exactly what is printed, one line per line.",answer:`2,3
$`,why:"WalkX adds +1, +1, -1 for d, d, a, so x goes from 1 to 2. WalkY adds +1, +1, -1, +1 for s, s, w, s, so y goes from 1 to 3. level[3][2] is $.",verify:{run:l(`List<string> level = new List<string>();
level.Add("#####");
level.Add("#@..#");
level.Add("#.M.#");
level.Add("#.$.#");
level.Add("#####");
List<string> commands = new List<string>();
commands.Add("d");
commands.Add("d");
commands.Add("s");
commands.Add("a");
commands.Add("s");
commands.Add("w");
commands.Add("s");
int x = WalkX(commands, 1);
int y = WalkY(commands, 1);
Console.WriteLine(x + "," + y);
Console.WriteLine(TileAt(level, x, y));`,"TileAt","StepX","StepY","WalkX","WalkY"),out:`2,3
$`}},{id:"q4-k06",skill:"walk",type:"output",stem:"StepX and StepY are the Screens.cs functions: a is -1 and d is 1 across, w is -1 and s is 1 down, and any other command is 0.",code:`List<string> commands = new List<string>();
commands.Add("w");
commands.Add("a");
commands.Add("e");
commands.Add("a");
Replay(commands, 4, 2);

void Replay(List<string> commands, int x, int y)
{
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
        y = y + StepY(commands[i]);
        Console.WriteLine(commands[i] + " " + x + "," + y);
    }
}`,question:"Type exactly what is printed, one line per line.",answer:`w 4,1
a 3,1
e 3,1
a 2,1`,why:"The for loop knows its count: one pass per command, 4 in all. w moves up, so y goes to 1. Each a moves x left by 1. e is not a move, so both steps are 0 and the position stays 3,1.",verify:{run:l(`List<string> commands = new List<string>();
commands.Add("w");
commands.Add("a");
commands.Add("e");
commands.Add("a");
Replay(commands, 4, 2);

void Replay(List<string> commands, int x, int y)
{
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
        y = y + StepY(commands[i]);
        Console.WriteLine(commands[i] + " " + x + "," + y);
    }
}`,"StepX","StepY"),out:`w 4,1
a 3,1
e 3,1
a 2,1`}},{id:"q4-k07",skill:"walk",type:"trace",stem:"Trace WalkY(commands, 2) for the commands s, d, s, w, s, one row per pass.",code:Ke.WalkY,question:"Fill in what StepY returns and y after each pass, then what the function returns.",columns:["i","commands[i]","StepY(commands[i])","y after the pass"],rows:[["0","s","1","3"],["1","d","0","3"],["2","s","1","4"],["3","w","-1","3"],["4","s","1","4"],["returns","","","4"]],given:[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1],[4,0],[4,1],[5,0]],why:"y starts at startY, 2. s is 1 down and w is 1 up. d moves across, so StepY gives 0 and y does not change. Each step is added to y, so y keeps a running total of the moves.",verify:{run:l(`List<string> commands = new List<string> { "s", "d", "s", "w", "s" };
int y = 2;
for (int i = 0; i < commands.Count; i++)
{
    y = y + StepY(commands[i]);
    Console.WriteLine(i + "," + commands[i] + "," + StepY(commands[i]) + "," + y);
}
Console.WriteLine("returns,,," + WalkY(commands, 2));`,"StepY","WalkY"),out:`0,s,1,3
1,d,0,3
2,s,1,4
3,w,-1,3
4,s,1,4
returns,,,4`}},{id:"q4-r01",skill:"rewrite",type:"mcq",stem:"NextAliveIndex returns the first index with health above 0, or -1. WinnerName returns the name with more health, or nobody on a tie.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(0);
names.Add("Mote");
health.Add(6);
names.Add("Hero");
health.Add(9);
List<string> mNames = new List<string>();
List<int> mHealth = new List<int>();
mNames.Add("Grub");
mHealth.Add(0);
mNames.Add("Bat");
mHealth.Add(-2);
mNames.Add("Ogre");
mHealth.Add(6);
Console.WriteLine(Duel(names, health, mNames, mHealth));

string Duel(List<string> names, List<int> health, List<string> mNames, List<int> mHealth)
{
    int h = NextAliveIndex(health);
    int m = NextAliveIndex(mHealth);
    return WinnerName(names[h], health[h], mNames[m], mHealth[m]);
}`,question:"What is printed?",choices:["nobody","Hero","It builds, then crashes when it runs (ArgumentOutOfRangeException).","Ogre"],why:["Rook has 0, so h is 1: Mote, with 6. Grub has 0 and Bat has -2, so m is 2: Ogre, with 6. 6 against 6 is a tie.","Hero has the most health, but NextAliveIndex returns the first index that is alive, not the strongest.","Rook and Grub have 0 and are skipped, but Mote and Ogre are alive. Neither h nor m is -1, so every index is in range.","WinnerName returns b only when bHp > aHp. 6 > 6 is false."],answer:0,verify:{run:l(`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(0);
names.Add("Mote");
health.Add(6);
names.Add("Hero");
health.Add(9);
List<string> mNames = new List<string>();
List<int> mHealth = new List<int>();
mNames.Add("Grub");
mHealth.Add(0);
mNames.Add("Bat");
mHealth.Add(-2);
mNames.Add("Ogre");
mHealth.Add(6);
Console.WriteLine(Duel(names, health, mNames, mHealth));

string Duel(List<string> names, List<int> health, List<string> mNames, List<int> mHealth)
{
    int h = NextAliveIndex(health);
    int m = NextAliveIndex(mHealth);
    return WinnerName(names[h], health[h], mNames[m], mHealth[m]);
}`,"IsAlive","NextAliveIndex","WinnerName"),out:"nobody"}},{id:"q4-r02",skill:"rewrite",type:"mcq",stem:"A student rewrites Damage for Milestone 2 and moves the line that keeps damage at 1 or more. TotalDamage adds up one hit on each monster.",code:`List<int> defense = new List<int>();
defense.Add(1);
defense.Add(5);
defense.Add(2);
Console.WriteLine(TotalDamage(4, defense));

int TotalDamage(int attackPower, List<int> defense)
{
    int total = 0;
    for (int i = 0; i < defense.Count; i++)
    {
        total = total + Damage(attackPower, defense[i]);
    }
    return total;
}

int Damage(int attackPower, int defense)
{
    int dealt = attackPower;
    if (dealt < 1) dealt = 1;
    dealt = dealt - defense;
    return dealt;
}`,question:"What is printed?",choices:["4","6","-1","12"],why:["The check for less than 1 now runs before the defense is taken off, when dealt is still 4. The hits are 3, -1, and 2, and the -1 is never raised to 1. 3, -1, and 2 add up to 4.","6 is what the Milestone 2 Damage gives: 3, 1, and 2. There the check comes after the subtraction. Order matters.","-1 is only the second hit. TotalDamage adds all three.","12 is 4 attack three times with no defense taken off."],answer:0,verify:{cases:[{run:`List<int> defense = new List<int>();
defense.Add(1);
defense.Add(5);
defense.Add(2);
Console.WriteLine(TotalDamage(4, defense));

int TotalDamage(int attackPower, List<int> defense)
{
    int total = 0;
    for (int i = 0; i < defense.Count; i++)
    {
        total = total + Damage(attackPower, defense[i]);
    }
    return total;
}

int Damage(int attackPower, int defense)
{
    int dealt = attackPower;
    if (dealt < 1) dealt = 1;
    dealt = dealt - defense;
    return dealt;
}`,out:"4"},{run:`List<int> defense = new List<int> { 1, 5, 2 };
Console.WriteLine(TotalDamage(4, defense));
int TotalDamage(int attackPower, List<int> defense)
{
    int total = 0;
    for (int i = 0; i < defense.Count; i++) { total = total + Damage(attackPower, defense[i]); }
    return total;
}
int Damage(int attackPower, int defense)
{
    int dealt = attackPower - defense;
    if (dealt < 1) dealt = 1;
    return dealt;
}`,out:"6"}]}},{id:"q4-r03",skill:"rewrite",type:"mcq",stem:"MonsterAt is the Combat.cs function. Three monsters stand at (2, 3), (5, 1), and (2, 4).",code:`List<int> mX = new List<int>();
List<int> mY = new List<int>();
mX.Add(2);
mY.Add(3);
mX.Add(5);
mY.Add(1);
mX.Add(2);
mY.Add(4);

${Xs}`,question:"Which call returns 2?",choices:["MonsterAt(mX, mY, 2, 4)","MonsterAt(mX, mY, 4, 2)","MonsterAt(mX, mY, 2, 3)","MonsterAt(mX, mY, 5, 1)"],mono:!0,why:["Monster 2 stands at x 2, y 4. Index 0 also has x 2, but its y is 3, so && is false there and the loop goes on.","x and y are swapped. No monster stands at x 4, so it returns -1.","Two monsters have x 2. The one at y 3 is index 0, and the function returns at the first match on both x and y.","That is monster 1. MonsterAt returns an index, and the 2 asked for is an index, not an x."],answer:0,verify:{run:`List<int> mX = new List<int>();
List<int> mY = new List<int>();
mX.Add(2);
mY.Add(3);
mX.Add(5);
mY.Add(1);
mX.Add(2);
mY.Add(4);
Console.WriteLine(MonsterAt(mX, mY, 2, 4) + " " + MonsterAt(mX, mY, 4, 2) + " " + MonsterAt(mX, mY, 2, 3) + " " + MonsterAt(mX, mY, 5, 1));

${Xs}`,out:"2 -1 0 1"}},{id:"q4-r04",skill:"rewrite",type:"mcq",stem:"FindCharacter returns the index of a name, or -1. Heal returns hp + 3. A student writes HealByName.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(5);
names.Add("Mote");
health.Add(2);
names.Add("Hero");
health.Add(8);
HealByName(names, health, "Mote");

void HealByName(List<string> names, List<int> health, string name)
{
    int i = FindCharacter(names, name);
    Heal(health[i]);
    Console.WriteLine(names[i] + " " + health[i]);
}`,question:"What is printed?",choices:["Mote 2","Mote 5","Rook 8","It does not build: the value that Heal returns is not used."],why:["Heal returns 5, but nothing stores it, so health[1] is still 2. The fix is health[i] = Heal(health[i]);.","5 is what Heal returns. A returned value is lost unless it is stored or used.","Rook is index 0. FindCharacter returns 1, the index of Mote.","C# lets a call's returned value be thrown away. It builds, and the bug only shows when it runs."],answer:0,verify:{run:l(`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(5);
names.Add("Mote");
health.Add(2);
names.Add("Hero");
health.Add(8);
HealByName(names, health, "Mote");

void HealByName(List<string> names, List<int> health, string name)
{
    int i = FindCharacter(names, name);
    Heal(health[i]);
    Console.WriteLine(names[i] + " " + health[i]);
}`,"FindCharacter","Heal"),out:"Mote 2"}},{id:"q4-r05",skill:"rewrite",type:"output",stem:"HealthBar is the Milestone 2 function. {name,-8} pads the name with spaces on the right to 8 characters.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(3);
names.Add("Mote");
health.Add(7);
names.Add("Grub");
health.Add(0);
for (int i = 0; i < names.Count; i++)
{
    Console.WriteLine(HealthBar(names[i], health[i], 5));
}

string HealthBar(string name, int hp, int maxHp)
{
    string bar = "";
    for (int i = 0; i < maxHp; i++)
    {
        if (i < hp) bar = bar + "#";
        else bar = bar + "-";
    }
    return $"{name,-8} [{bar}] {hp}/{maxHp}";
}`,question:"Type exactly what is printed, one line per line.",answer:`Rook     [###--] 3/5
Mote     [#####] 7/5
Grub     [-----] 0/5`,why:"The bar's loop runs maxHp times, so every bar is 5 characters. Mote has 7, more than 5, so i < hp is true on every pass and the bar is full, but the number still says 7/5. Each 4 letter name gets 4 spaces of padding, then the space before the bracket.",verify:{out:`Rook     [###--] 3/5
Mote     [#####] 7/5
Grub     [-----] 0/5`}},{id:"q4-r06",skill:"rewrite",type:"output",stem:"CountTiles, IsWall, and TileAt are the Levels.cs functions. OpenSides counts the sides of a tile that are not walls.",code:`List<string> level = new List<string>();
level.Add("#.##");
level.Add("..M#");
level.Add("#.#.");
Console.WriteLine(CountTiles(level, '#'));
Console.WriteLine(OpenSides(level, 1, 1));
Console.WriteLine(OpenSides(level, 0, 1));

int OpenSides(List<string> level, int x, int y)
{
    int open = 0;
    if (IsWall(level, x, y - 1) == false) open = open + 1;
    if (IsWall(level, x, y + 1) == false) open = open + 1;
    if (IsWall(level, x - 1, y) == false) open = open + 1;
    if (IsWall(level, x + 1, y) == false) open = open + 1;
    return open;
}`,question:"Type exactly what is printed, one line per line.",answer:`6
4
1`,why:"The rows have 3, 1, and 2 walls. Around (1, 1) the tiles are ., ., ., and M, and IsWall is only true for #, so all 4 are open. For (0, 1), above and below are #, and the left side is off the map, where TileAt gives #. Only the right side is open.",verify:{run:l(`List<string> level = new List<string>();
level.Add("#.##");
level.Add("..M#");
level.Add("#.#.");
Console.WriteLine(CountTiles(level, '#'));
Console.WriteLine(OpenSides(level, 1, 1));
Console.WriteLine(OpenSides(level, 0, 1));

int OpenSides(List<string> level, int x, int y)
{
    int open = 0;
    if (IsWall(level, x, y - 1) == false) open = open + 1;
    if (IsWall(level, x, y + 1) == false) open = open + 1;
    if (IsWall(level, x - 1, y) == false) open = open + 1;
    if (IsWall(level, x + 1, y) == false) open = open + 1;
    return open;
}`,"TileAt","IsWall","CountTiles"),out:`6
4
1`}},{id:"q4-r07",skill:"rewrite",type:"trace",stem:"Trace HealParty(health, 10) for health 9, 1, 6. Heal returns hp + 3. Clamp(value, low, high) gives low if value is below low, high if it is above high, and value otherwise.",code:`void HealParty(List<int> health, int maxHp)
{
    for (int i = 0; i < health.Count; i++)
    {
        health[i] = Clamp(Heal(health[i]), 0, maxHp);
    }
}`,question:"Fill in what Heal returns and health[i] after each pass.",columns:["i","health[i] before","Heal(health[i])","health[i] after"],rows:[["0","9","12","10"],["1","1","4","4"],["2","6","9","9"]],given:[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1]],why:"Heal's answer is passed straight into Clamp, and Clamp's answer is stored back in health[i]. Only 12 is above maxHp, so it becomes 10. The others are between 0 and 10 and stay as they are.",verify:{run:l(`List<int> health = new List<int> { 9, 1, 6 };
List<int> before = new List<int>(health);
HealParty(health, 10);
for (int i = 0; i < health.Count; i++)
{
    Console.WriteLine(i + "," + before[i] + "," + Heal(before[i]) + "," + health[i]);
}

void HealParty(List<int> health, int maxHp)
{
    for (int i = 0; i < health.Count; i++)
    {
        health[i] = Clamp(Heal(health[i]), 0, maxHp);
    }
}`,"Heal","Clamp"),out:`0,9,12,10
1,1,4,4
2,6,9,9`}}]};var Ze="Consider the procedure and procedure call identified in parts (i) and (ii) of the Procedure section of your Personalized Project Reference. Describe the outcome that your procedure call is intended to produce. Write a new procedure call with at least one different argument value that will produce the same outcome, if possible, and explain why this procedure call produces the same outcome. If it is not possible to write a new procedure call that produces the same outcome, explain why this is not possible.",Je="Consider the list included in the List section of your Personalized Project Reference. Suppose another programmer adds several new elements to the end of the list. Explain how the code segment in part (ii) of the List section would need to be modified to account for the additional elements. If no changes to the code segment are necessary, explain why this is the case for your program.",et="Suppose another programmer provides you with a procedure called checkValidity(value) that returns true if a value passed as an argument is considered valid by the other programmer and returns false otherwise. Using the list identified in the List section of your Personalized Project Reference, explain in detailed steps an algorithm that uses checkValidity to check whether all elements in your list are considered valid by the other programmer. Your explanation must be detailed enough for someone else to write the program code for the algorithm that uses checkValidity.",tt="Consider the first iteration statement in the Procedure section of your Personalized Project Reference. Identify the variable(s) that determine when the iteration statement stops iterating. Identify specific values for the variable(s) that will cause the iteration statement to stop. Explain why these value(s) would cause the iteration statement to stop. If there are no such variable(s) or specific value(s), explain how the iteration statement stops.",st="Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Suppose another programmer modifies the code within this procedure. Describe a modification the other programmer could make that would cause this procedure to have a logic error. Describe how the behavior of this procedure would change because of the error.",ot="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.",Qs="Consider the code segment in part (ii) of the List section of your Personalized Project Reference. Suppose another programmer modifies this code segment. Describe a modification the other programmer could make to this code segment that would result in a logic error. Explain why this modification would result in a logic error.",n=["Procedure (i)","Procedure (ii)"],it="The exam gives its one point only when both halves are there. The new call needs at least one different argument value, and the reason has to come from the code.",nt='"No change is needed" with no reason earns nothing. The exam gives its one point only when both halves are there.',at="The algorithm earns the point only if it visits every element, passes each element (not its index) to checkValidity, returns false as soon as one call is false, and returns true only after the loop.",rt="The exam gives its one point only when both halves are there: the variables, and values for them with the reason they stop the loop.",ht='A crash is a logic error if the response explains when and why it happens. A syntax error is not, and "the program will not run" with no explanation earns nothing.',lt="Naming an argument instead of a parameter earns nothing, and so does a parameter that does not change the result. The exam gives its one point only when both halves are there.",Ks='A crash is a logic error if the response explains it. A syntax error is not, and "the program will not run" with no explanation earns nothing.',Zs=`bool IsAlive(int hp)
{
    return hp > 0;
}`,dt=`int Damage(int attackPower, int defense)
{
    int dealt = attackPower - defense;
    if (dealt < 1) dealt = 1;
    return dealt;
}`,Js=`int dealt = Damage(7, 3);
Console.WriteLine("Rook hits Grub for " + dealt + ".");`,ct=`int StrongestIndex(List<int> attack)
{
    int best = 0;
    for (int i = 1; i < attack.Count; i++)
    {
        if (attack[i] > attack[best]) best = i;
    }
    return best;
}`,eo=`List<string> mNames = new List<string> { "Grub", "Bat", "Ogre", "Bat" };
List<int> mAttack = new List<int> { 2, 3, 6, 4 };
int first = StrongestIndex(mAttack);
Console.WriteLine(mNames[first] + " attacks first.");`,ut=`void Welcome(string name, int floor)
{
    Console.WriteLine(name + " steps onto floor " + floor + ".");
}`,to='Welcome("Mote", 3);',so=`List<int> mHealth = new List<int>();
mHealth.Add(4);
mHealth.Add(0);
mHealth.Add(9);
mHealth.Add(2);`,oo=`int CountAlive(List<int> health)
{
    int alive = 0;
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] > 0)
        {
            alive = alive + 1;
        }
    }
    return alive;
}`,mt='Console.WriteLine(CountAlive(mHealth) + " monsters still stand.");',io=`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");`,no=`int FindCharacter(List<string> names, string name)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == name) return i;
    }
    return -1;
}`,pt='Console.WriteLine(FindCharacter(names, "Mote"));',pe=`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");`,ft=`void ShowParty(List<string> names)
{
    for (int i = 0; i < 3; i++)
    {
        Console.WriteLine((i + 1) + ". " + names[i]);
    }
    Console.WriteLine("Last in line: " + names[2]);
}`,fe="ShowParty(names);",Jn=`void ShowParty(List<string> names)
{
    for (int i = 0; i < names.Count; i++)
    {
        Console.WriteLine((i + 1) + ". " + names[i]);
    }
    Console.WriteLine("Last in line: " + names[names.Count - 1]);
}`,wt=`List<string> spells = new List<string>();
spells.Add("spark");
spells.Add("frost");
spells.Add("mend");`,ao=`void CastAll(List<string> spells)
{
    for (int i = 0; i < spells.Count; i++)
    {
        Console.WriteLine("Mote casts " + spells[i] + ".");
    }
}`,ro="CastAll(spells);",ea=`bool AllValid(List<string> spells)
{
    for (int i = 0; i < spells.Count; i++)
    {
        if (checkValidity(spells[i]) == false)
        {
            return false;
        }
    }
    return true;
}
// A stand-in: this programmer counts a spell as valid if it has 1 to 6 letters.
bool checkValidity(string value)
{
    return value.Length >= 1 && value.Length <= 6;
}`,gt=`List<int> health = new List<int>();
health.Add(10);
health.Add(7);
health.Add(8);`,ho=`int WeakestIndex(List<int> health)
{
    if (health.Count == 0)
    {
        return -1;
    }
    int weakest = 0;
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] < health[weakest])
        {
            weakest = i;
        }
    }
    return weakest;
}`,lo="Console.WriteLine(WeakestIndex(health));",co=`// A stand-in: this programmer counts a health from 0 to 10 as valid.
bool checkValidity(int value)
{
    return value >= 0 && value <= 10;
}`,yt=`List<string> level = new List<string>();
level.Add("#######");
level.Add("#@..$.#");
level.Add("#.##..#");
level.Add("#M..$+#");
level.Add("#######");`,uo=`int CountGold(List<string> level)
{
    int gold = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == '$')
            {
                gold = gold + 1;
            }
        }
    }
    return gold;
}`,mo="Console.WriteLine(CountGold(level));",ta=`bool AllValid(List<string> level)
{
    for (int y = 0; y < level.Count; y++)
    {
        if (checkValidity(level[y]) == false)
        {
            return false;
        }
    }
    return true;
}
// A stand-in: this programmer counts a row as valid if it starts and ends with a wall.
bool checkValidity(string value)
{
    return value.Length > 0 && value[0] == '#' && value[value.Length - 1] == '#';
}`,po=`void PartyReport(List<string> names, List<int> health)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (health[i] > 0)
        {
            Console.WriteLine(names[i] + " is up with " + health[i] + ".");
        }
        else
        {
            Console.WriteLine(names[i] + " is down.");
        }
    }
}`,fo=`List<string> party = new List<string> { "Rook", "Mote", "Hero" };
List<int> partyHealth = new List<int> { 6, 0, 8 };
PartyReport(party, partyHealth);`,bt=`int NextAliveIndex(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (IsAlive(health[i])) return i;
    }
    return -1;
}`,wo=`List<int> mHealth = new List<int> { 0, 0, 5, 8 };
Console.WriteLine(NextAliveIndex(mHealth));`,go=`int TurnsToFall(int hp, int dealt)
{
    int turns = 0;
    while (hp > 0)
    {
        hp = hp - dealt;
        turns = turns + 1;
    }
    return turns;
}`,yo='Console.WriteLine("Grub falls in " + TurnsToFall(10, 3) + " turns.");',bo=`int Clamp(int value, int low, int high)
{
    if (value < low) return low;
    else if (value > high) return high;
    else return value;
}`,q=`Console.WriteLine(Clamp(14, 0, 10));
Console.WriteLine(Clamp(-3, 0, 10));
Console.WriteLine(Clamp(6, 0, 10));`,vo=`string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp > bHp) return a;
    else if (bHp > aHp) return b;
    else return "nobody";
}`,R=`Console.WriteLine(WinnerName("Rook", 6, "Grub", 9));
Console.WriteLine(WinnerName("Mote", 5, "Bat", 5));`,ko=`int MonsterAt(List<int> mX, List<int> mY, int x, int y)
{
    for (int i = 0; i < mX.Count; i++)
    {
        if (mX[i] == x && mY[i] == y) return i;
    }
    return -1;
}`,To=`List<int> mX = new List<int> { 2, 5, 5 };
List<int> mY = new List<int> { 1, 1, 3 };
Console.WriteLine(MonsterAt(mX, mY, 5, 3));
Console.WriteLine(MonsterAt(mX, mY, 4, 4));`,we=`List<int> mX = new List<int> { 2, 5, 5 };
List<int> mY = new List<int> { 1, 1, 3 };
Console.WriteLine(MonsterAt(mX, mY, 5, 3));
Console.WriteLine(MonsterAt(mX, mY, 4, 4));`,vt=`int ShotPower(string weapon)
{
    if (weapon == "bow") return 4;
    else if (weapon == "spear") return 3;
    else if (weapon == "sling") return 2;
    return 1;
}`,Ao=`Console.WriteLine("Rook fires the bow for " + ShotPower("bow") + ".");
Console.WriteLine("Mote throws a stone for " + ShotPower("stone") + ".");`,kt=`string HealthBar(string name, int hp, int maxHp)
{
    string bar = "";
    for (int i = 0; i < maxHp; i++)
    {
        if (i < hp) bar = bar + "#";
        else bar = bar + "-";
    }
    return $"{name,-8} [{bar}] {hp}/{maxHp}";
}`,Lo=`Console.WriteLine(HealthBar("Rook", 7, 10));
Console.WriteLine(HealthBar("Grub", 2, 5));`,Co=`int PartyAttack(List<int> attack, List<int> health)
{
    int total = 0;
    for (int i = 0; i < attack.Count; i++)
    {
        if (health[i] > 0)
        {
            total = total + attack[i];
        }
    }
    return total;
}`,Io=`List<int> heroAttack = new List<int> { 5, 3, 4 };
List<int> heroHealth = new List<int> { 5, 0, 8 };
List<int> mAttack = new List<int> { 2, 6 };
List<int> mHealth = new List<int> { 4, 3 };
Console.WriteLine("Heroes: " + PartyAttack(heroAttack, heroHealth));
Console.WriteLine("Monsters: " + PartyAttack(mAttack, mHealth));`,xo=`List<int> mHealth = new List<int>();
mHealth.Add(2);
mHealth.Add(0);
mHealth.Add(0);`,Wo=`bool AllDefeated(List<int> mHealth)
{
    for (int i = 0; i < mHealth.Count; i++)
    {
        if (mHealth[i] > 0)
        {
            return false;
        }
    }
    return true;
}`,qo="Console.WriteLine(AllDefeated(mHealth));",ge=`List<int> mHealth = new List<int> { 2, 0, 0 };
List<int> fallen = new List<int> { 0, 0, 0 };
List<int> lastStands = new List<int> { 0, 0, 1 };
Console.WriteLine(AllDefeated(mHealth) + " " + AllDefeated(fallen) + " " + AllDefeated(lastStands));`,Ro=`List<int> health = new List<int>();
health.Add(6);
health.Add(0);
health.Add(4);`,So=`void HealAll(List<int> health, int amount)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] > 0)
        {
            health[i] = health[i] + amount;
        }
    }
}`,Po="HealAll(health, 3);",ye=`List<int> health = new List<int> { 6, 0, 4 };
HealAll(health, 3);
Console.WriteLine(health[0] + " " + health[1] + " " + health[2]);`,Oo={items:[{id:"q4-w01",skill:"wr-calls",type:"wr",source:"2024 exam, Set 2, question 2(b)",labels:n,listI:dt,listII:Js,prompt:Ze,rows:[{name:"The outcome of the call in Procedure (ii)",levels:["Missing, or about Damage in general with nothing about the arguments 7 and 3.","Says Damage subtracts the defense, but not what this call gives or prints.","Damage(7, 3) returns 4, so dealt is 4 and the line prints Rook hits Grub for 4."]},{name:"A new call with the same outcome, and why",levels:["Missing, the same arguments again, or a call that gives a different number (like Damage(3, 7), which gives 1).","A call that does give 4, with no reason, or a reason with no call.","A call such as Damage(10, 6), with the reason: dealt is attackPower - defense, 10 - 6 is also 4, and 4 is not below 1, so nothing raises it."]}],model:`The call Damage(7, 3) is meant to find how much damage Rook does to Grub. dealt is 7 - 3, which is 4, and 4 is not less than 1, so Damage returns 4. The program prints Rook hits Grub for 4.

A new call with different arguments is Damage(10, 6). Damage only uses the difference between attackPower and defense, and 10 - 6 is also 4. That is not less than 1, so the if does not change it, and Damage returns 4. The line prints Rook hits Grub for 4. again.`,note:it,facts:"Damage(7, 3) and Damage(10, 6) both give 4, so both print Rook hits Grub for 4. Damage(3, 7) gives 1, not 4: 3 - 7 is -4, and the if raises anything below 1 to 1.",verify:{cases:[{run:`${Js}
${dt}`,out:"Rook hits Grub for 4."},{run:`int dealt = Damage(10, 6);
Console.WriteLine("Rook hits Grub for " + dealt + ".");
Console.WriteLine(Damage(3, 7));
${dt}`,out:`Rook hits Grub for 4.
1`}]}},{id:"q4-w02",skill:"wr-calls",type:"wr",source:"2024 exam, Set 2, question 2(b)",labels:n,listI:ct,listII:eo,prompt:Ze,rows:[{name:"The outcome of the call in Procedure (ii)",levels:["Missing, or about StrongestIndex in general with nothing about mAttack.","Says it finds the strongest monster, but not what this call returns or prints, or gives the value 6 as what it returns.","StrongestIndex(mAttack) returns 2, the index of the highest attack, 6, so the line prints Ogre attacks first."]},{name:"A new call with the same outcome, and why",levels:["Missing, the same list again, or a list whose highest attack is somewhere else (like { 6, 3, 2, 4 }, which gives 0).","A list that does give 2, with no reason, or a reason with no call.","A new list as the argument, such as StrongestIndex(new List<int> { 3, 1, 8, 5 }), with the reason: the function returns where the highest attack is, not what it is, and 8 is at index 2."]}],model:`The call StrongestIndex(mAttack) is meant to find which monster attacks first. It returns the index of the highest attack. The highest attack in mAttack is 6, at index 2, so first is 2 and mNames[2] is Ogre. The program prints Ogre attacks first.

A new call is StrongestIndex(new List<int> { 3, 1, 8, 5 }). StrongestIndex returns the position of the highest attack, not the attack itself. In this list the highest attack is 8, and it is also at index 2, so the call returns 2. first is 2, and the line still prints Ogre attacks first.`,note:it,facts:"StrongestIndex(mAttack) is 2, and the line prints Ogre attacks first. StrongestIndex(new List<int> { 3, 1, 8, 5 }) is also 2. A list with the same highest attack, 6, in a different place, StrongestIndex(new List<int> { 6, 3, 2, 4 }), is 0, and the line would print Grub attacks first.",verify:{cases:[{run:`${eo}
${ct}`,out:"Ogre attacks first."},{run:`List<string> mNames = new List<string> { "Grub", "Bat", "Ogre", "Bat" };
int first = StrongestIndex(new List<int> { 3, 1, 8, 5 });
Console.WriteLine(first + " " + mNames[first] + " attacks first.");
int other = StrongestIndex(new List<int> { 6, 3, 2, 4 });
Console.WriteLine(other + " " + mNames[other] + " attacks first.");
${ct}`,out:`2 Ogre attacks first.
0 Grub attacks first.`}]}},{id:"q4-w03",skill:"wr-calls",type:"wr",source:"2024 exam, Set 2, question 2(b)",labels:n,listI:ut,listII:to,prompt:Ze,rows:[{name:"The outcome of the call in Procedure (ii)",levels:['Missing, or about Welcome in general with nothing about "Mote" and 3.',"Says it prints a welcome, but not the line this call prints.",'Welcome("Mote", 3) prints Mote steps onto floor 3.']},{name:"A new call with the same outcome, or why there is none",levels:['Missing, or a call claimed to work that prints a different line (like Welcome("Rook", 3)).',"Says it is not possible, with no reason from the code.","Not possible: name and floor are both printed exactly as they are passed, so any different value for either one changes the line."]}],model:`The call Welcome("Mote", 3) is meant to tell the player that Mote has reached floor 3. It prints Mote steps onto floor 3.

It is not possible to write a new call with a different argument that prints the same line. Welcome prints name and floor exactly as they are passed, with nothing else done to them. A different name, like "Rook", prints Rook in the line, and a different floor, like 4, prints 4. Any change to either argument shows up in the output.`,note:it,facts:'Welcome("Mote", 3) prints Mote steps onto floor 3. Welcome("Rook", 3) prints Rook steps onto floor 3. Welcome("Mote", 4) prints Mote steps onto floor 4.',verify:{cases:[{run:`${to}
${ut}`,out:"Mote steps onto floor 3."},{run:`Welcome("Rook", 3);
Welcome("Mote", 4);
${ut}`,out:`Rook steps onto floor 3.
Mote steps onto floor 4.`}]}},{id:"q4-w04",skill:"wr-grows",type:"wr",source:"2025 exam, Set 1, question 2(c)",listI:so,listII:oo,call:mt,prompt:Je,rows:[{name:"What List (ii) does with the new elements",levels:["Missing, or says CountAlive must be rewritten.",'"No change is needed," with nothing about what happens to the new monsters.',"No change is needed: CountAlive checks the new monsters too, and counts each one with health above 0."]},{name:"Why, from the code",levels:["Missing, or a reason that is not about CountAlive.",'Vague: "the loop goes through the list."',"The loop runs while i < health.Count. Count grows when monsters are added, so the loop gets one more pass for each new monster, with no number in the code to change."]}],model:"No change to CountAlive is needed. The loop condition is i < health.Count, and health.Count is how many monsters are in the list right now. If another programmer adds three more monsters to the end of mHealth, health.Count goes from 4 to 7, so the loop makes 7 passes and checks every new monster with the same if. Any new monster with health above 0 is counted.",note:nt,facts:"CountAlive(mHealth) is 3. After mHealth.Add(6); mHealth.Add(0); mHealth.Add(5); the same call gives 5, with no change to CountAlive.",verify:{cases:[{run:`${so}
${mt}
mHealth.Add(6);
mHealth.Add(0);
mHealth.Add(5);
${mt}
${oo}`,out:`3 monsters still stand.
5 monsters still stand.`}]}},{id:"q4-w05",skill:"wr-grows",type:"wr",source:"2025 exam, Set 1, question 2(c)",listI:io,listII:no,call:pt,prompt:Je,rows:[{name:"What List (ii) does with the new elements",levels:["Missing, or says FindCharacter needs a new if for each new name.",'"No change is needed," with nothing about whether the new names can be found.',"No change is needed: FindCharacter can find a name added at the end and returns its new index, like 3 for the fourth name."]},{name:"Why, from the code",levels:["Missing, or a reason that is not about FindCharacter.",'Vague: "the loop checks everything."',"The loop runs while i < names.Count, so it reaches every index up to the new last one, and the same if compares each name with the one asked for."]}],model:'No change to FindCharacter is needed. Its loop runs while i < names.Count, and Count is always how many names are in the list. If another programmer adds Hero and Wren to the end, names.Count becomes 4, so the loop also checks index 2 and index 3 with the same if. FindCharacter(names, "Wren") would return 3, and a name that is still missing returns -1 after every index has been checked.',note:nt,facts:'FindCharacter(names, "Mote") is 1. Before anything is added, FindCharacter(names, "Wren") is -1. After names.Add("Hero"); names.Add("Wren"); the same function gives 3 for Wren, and still 1 for Mote.',verify:{cases:[{run:`${io}
${pt}
Console.WriteLine(FindCharacter(names, "Wren"));
names.Add("Hero");
names.Add("Wren");
Console.WriteLine(FindCharacter(names, "Wren"));
${pt}
${no}`,out:`1
-1
3
1`}]}},{id:"q4-w06",skill:"wr-grows",type:"wr",source:"2025 exam, Set 1, question 2(c)",listI:pe,listII:ft,call:fe,prompt:Je,rows:[{name:"What must change in List (ii)",levels:['Missing, or "no change is needed."',"Fixes only one of the two lines, or says the loop must change without saying how.","Both: i < 3 becomes i < names.Count, and names[2] becomes names[names.Count - 1]."]},{name:"Why, from the code",levels:["Missing, or a reason that is not about ShowParty.","Says the new names would be left out, without saying which line leaves them out.","The loop stops when i is 3, so the new names are never printed, and names[2] is always Hero, not the new last name. Count changes with the list, so both lines keep up."]}],model:`ShowParty has to change in two places, because it uses fixed numbers. The loop runs while i < 3, so it always prints three names. If another programmer adds Wren and Bram to the end, they are never printed. The last line uses names[2], which is always Hero, so it would still say Hero is last in line.

I would change i < 3 to i < names.Count, so the loop makes one pass for every name in the list. I would change names[2] to names[names.Count - 1], which is always the last index, so it prints Bram.`,note:nt,facts:"With Wren and Bram added, the code as written still prints 1. Rook, 2. Mote, 3. Hero, and Last in line: Hero. With both changes it prints five numbered names and Last in line: Bram.",verify:{cases:[{run:`${pe}
${fe}
${ft}`,out:`1. Rook
2. Mote
3. Hero
Last in line: Hero`},{run:`${pe}
names.Add("Wren");
names.Add("Bram");
${fe}
${ft}`,out:`1. Rook
2. Mote
3. Hero
Last in line: Hero`},{run:`${pe}
names.Add("Wren");
names.Add("Bram");
${fe}
${Jn}`,out:`1. Rook
2. Mote
3. Hero
4. Wren
5. Bram
Last in line: Bram`}]}},{id:"q4-w07",skill:"wr-validity",type:"wr",source:"2024 exam, Set 1, question 2(c)",listI:wt,listII:ao,call:ro,prompt:et,rows:[{name:"Visits every element and passes each one to checkValidity",levels:["Missing, checks only one spell, or passes the index i (or the whole list) to checkValidity.","Loops over spells, but too vague to code: no start or stop, or it is unclear what is passed.","Starts i at 0 and keeps going while i < spells.Count, calling checkValidity(spells[i]) on each pass."]},{name:"Returns the right answer at the right time",levels:["Missing, or returns true as soon as one spell is valid.","Returns false for an invalid spell, but does not say when true is returned, or returns true inside the loop.","Returns false as soon as one call gives false, and returns true only after the loop has checked every spell."]}],model:`1. Write a procedure AllValid that takes the list spells.
2. Set i to 0.
3. While i is less than spells.Count, call checkValidity(spells[i]). This passes the spell itself, like "frost", not the number i.
4. If that call returns false, stop and return false. One invalid spell is enough.
5. If it returns true, add 1 to i and go back to step 3.
6. When the loop ends, every spell has been checked and none was invalid, so return true.`,note:at,facts:'A C# version of these steps, with a stand-in checkValidity that accepts spells of 1 to 6 letters, gives True for spark, frost, mend. After spells.Add("thunderclap"); it gives False. Calling checkValidity(i) instead of checkValidity(spells[i]) does not build (CS1503): i is an int, and checkValidity here takes a string.',verify:{cases:[{run:`${wt}
${ro}
${ao}`,out:`Mote casts spark.
Mote casts frost.
Mote casts mend.`},{run:`${wt}
Console.WriteLine(AllValid(spells));
spells.Add("thunderclap");
Console.WriteLine(AllValid(spells));
${ea}`,out:`True
False`},{run:`List<string> spells = new List<string> { "spark", "frost", "mend" };
Console.WriteLine(AllValid(spells));
bool AllValid(List<string> spells)
{
    for (int i = 0; i < spells.Count; i++)
    {
        if (checkValidity(i) == false)
        {
            return false;
        }
    }
    return true;
}
bool checkValidity(string value)
{
    return value.Length >= 1 && value.Length <= 6;
}`,error:"CS1503"}]}},{id:"q4-w08",skill:"wr-validity",type:"wr",source:"2024 exam, Set 1, question 2(c)",listI:gt,listII:ho,call:lo,prompt:et,rows:[{name:"Visits every element and passes each one to checkValidity",levels:["Missing, checks only one health, or passes the index i (or the whole list) to checkValidity.","Loops over health, but too vague to code: no start or stop, or it is unclear what is passed.","Starts i at 0 and keeps going while i < health.Count, calling checkValidity(health[i]) on each pass."]},{name:"Returns the right answer at the right time",levels:["Missing, or returns true as soon as one health is valid.","Returns false for an invalid health, but does not say when true is returned, or returns true inside the loop.","Returns false as soon as one call gives false, and returns true only after the loop has checked every health."]}],model:`1. Write a procedure AllValid that takes the list health.
2. Set i to 0.
3. While i is less than health.Count, call checkValidity(health[i]). This passes the health value, like 7, not the index i.
4. If that call returns false, stop and return false right away.
5. If it returns true, add 1 to i and go back to step 3.
6. Only after the loop has finished, return true, because every health was checked and all of them were valid.`,note:at,facts:"A C# version of these steps, with a stand-in checkValidity that accepts a health from 0 to 10, gives True for 10, 7, 8 and False for 10, 25, 8. Passing i instead of health[i] still builds, since both are ints, but it checks 0, 1, and 2 and gives True for 10, 25, 8. Returning true inside the loop as soon as one call is true also gives True for 10, 25, 8: it never looks at the 25.",verify:{cases:[{run:`${gt}
${lo}
${ho}`,out:"1"},{run:`${gt}
Console.WriteLine(AllValid(health));
Console.WriteLine(AllValid(new List<int> { 10, 25, 8 }));
bool AllValid(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (checkValidity(health[i]) == false)
        {
            return false;
        }
    }
    return true;
}
${co}`,out:`True
False`},{run:`Console.WriteLine(ByIndex(new List<int> { 10, 25, 8 }));
Console.WriteLine(TrueTooSoon(new List<int> { 10, 25, 8 }));
bool ByIndex(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (checkValidity(i) == false)
        {
            return false;
        }
    }
    return true;
}
bool TrueTooSoon(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (checkValidity(health[i]) == false)
        {
            return false;
        }
        else
        {
            return true;
        }
    }
    return true;
}
${co}`,out:`True
True`,warning:"CS0162"}]}},{id:"q4-w09",skill:"wr-validity",type:"wr",source:"2024 exam, Set 1, question 2(c)",listI:yt,listII:uo,call:mo,prompt:et,rows:[{name:"Visits every element and passes each one to checkValidity",levels:["Missing, checks only one row, passes the index y, or passes single tiles (level[y][x]) when the elements are whole rows.","Loops over level, but too vague to code: no start or stop, or it is unclear what is passed.","Starts y at 0 and keeps going while y < level.Count, calling checkValidity(level[y]) on each pass, so each call gets one whole row."]},{name:"Returns the right answer at the right time",levels:["Missing, or returns true as soon as one row is valid.","Returns false for an invalid row, but does not say when true is returned, or returns true inside the loop.","Returns false as soon as one call gives false, and returns true only after the loop has checked every row."]}],model:`Each element of level is a whole row, a string like "#@..$.#", so checkValidity is given one row at a time. One loop over the rows is enough.
1. Write a procedure AllValid that takes the list level.
2. Set y to 0.
3. While y is less than level.Count, call checkValidity(level[y]), which passes the whole row at index y, not the number y and not one tile.
4. If that call returns false, stop and return false.
5. If it returns true, add 1 to y and go back to step 3.
6. When the loop ends, all the rows were valid, so return true.`,note:at,facts:'A C# version of these steps, with a stand-in checkValidity that accepts a row starting and ending with #, gives True for this level. After level.Add("#..$.."); it gives False. Passing one tile, checkValidity(level[y][x]), does not build (CS1503): level[y][x] is a char, and each element of the list is a string.',verify:{cases:[{run:`${yt}
${mo}
${uo}`,out:"2"},{run:`${yt}
Console.WriteLine(AllValid(level));
level.Add("#..$..");
Console.WriteLine(AllValid(level));
${ta}`,out:`True
False`},{run:`List<string> level = new List<string> { "#######", "#@..$.#" };
Console.WriteLine(AllValid(level));
bool AllValid(List<string> level)
{
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (checkValidity(level[y][x]) == false)
            {
                return false;
            }
        }
    }
    return true;
}
bool checkValidity(string value)
{
    return value.Length > 0 && value[0] == '#' && value[value.Length - 1] == '#';
}`,error:"CS1503"}]}},{id:"q4-w10",skill:"wr-algo",type:"wr",source:"2026 exam, question 2(a)",labels:n,listI:po,listII:fo,prompt:tt,rows:[{name:"The variables that decide when it stops",levels:["Missing, or names something that does not control the loop (health, or the argument party).","Names only one of the two: i, or names.Count.","i and names.Count, the two sides of the condition i < names.Count."]},{name:"Values that stop it, and why",levels:["Missing, or values that would not stop it (like i is 2).","Gives values with no reason, or a reason with no values.","For this call names.Count is 3, so when i becomes 3, 3 < 3 is false and the loop ends after Hero's line."]}],model:`The first iteration statement is the for loop in PartyReport. The variables that decide when it stops are i and names.Count, because the loop keeps going only while i < names.Count.

In the call in Procedure (ii), names.Count is 3. i starts at 0 and goes up by 1 after each pass. After the pass for Hero, i becomes 3. Then 3 < 3 is false, so the loop stops. Every hero has had exactly one line printed.`,note:rt,facts:"PartyReport(party, partyHealth) prints Rook is up with 6., Mote is down., and Hero is up with 8. A copy that prints i after the loop shows the loop stopped when i was 3 and names.Count was 3.",verify:{cases:[{run:`${fo}
${po}`,out:`Rook is up with 6.
Mote is down.
Hero is up with 8.`},{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" };
int i = 0;
for (i = 0; i < names.Count; i++)
{
}
Console.WriteLine("stopped with i = " + i + " and names.Count = " + names.Count);`,out:"stopped with i = 3 and names.Count = 3"}]}},{id:"q4-w11",skill:"wr-algo",type:"wr",source:"2026 exam, question 2(a)",labels:n,listI:bt,listII:wo,prompt:tt,rows:[{name:"The variables that decide when it stops",levels:["Missing, or names something that does not control the loop (the argument mHealth).","Names i and health.Count, but not health[i], the value the return depends on (or the reverse).","i and health.Count from the condition, and health[i], because the return inside the loop ends it as soon as IsAlive(health[i]) is true."]},{name:"Values that stop it, and why",levels:["Missing, or values that would not stop it.","Gives values with no reason, or a reason with no values.","For this call it stops when i is 2: health[2] is 5, IsAlive(5) is true, and return i leaves the loop and the procedure. With no one alive, it stops when i reaches health.Count, since i < health.Count is false."]}],model:`The first iteration statement is the for loop in NextAliveIndex. It can stop in two ways, so three things decide it: i, health.Count, and health[i].

In the call in Procedure (ii), health is 0, 0, 5, 8. When i is 0 and 1, health[i] is 0, IsAlive gives false, and the loop goes on. When i is 2, health[2] is 5, IsAlive(5) is true, and return i runs. A return leaves the procedure, so the loop stops there and NextAliveIndex returns 2.

If every health were 0, the return would never run. Then the loop stops when i becomes health.Count, 4, because 4 < 4 is false, and the procedure returns -1.`,note:rt,facts:"NextAliveIndex(mHealth) is 2. For 0, 0, 0, 0 it is -1, after the loop has run to i = 4.",verify:{cases:[{run:`${wo}
${bt}
${Zs}`,out:"2"},{run:`Console.WriteLine(NextAliveIndex(new List<int> { 0, 0, 0, 0 }));
${bt}
${Zs}`,out:"-1"}]}},{id:"q4-w12",skill:"wr-algo",type:"wr",source:"2026 exam, question 2(a)",labels:n,listI:go,listII:yo,prompt:tt,rows:[{name:"The variables that decide when it stops",levels:["Missing, or names turns, which never stops the loop.","Names dealt, which only changes how fast hp drops, without hp.","hp, the variable in the condition hp > 0, which goes down by dealt on every pass."]},{name:"Values that stop it, and why",levels:["Missing, or values that would not stop it (like hp is 1).","Gives values with no reason, or a reason with no values.","Any hp of 0 or less. For this call hp goes 10, 7, 4, 1, then -2, and -2 > 0 is false, so the loop stops after 4 passes."]}],model:`The first iteration statement is the while loop in TurnsToFall. The variable that decides when it stops is hp, because the loop runs only while hp > 0.

Any value of hp that is 0 or less stops it. In the call TurnsToFall(10, 3), hp starts at 10 and drops by 3 each pass: 7, then 4, then 1, then -2. When hp is -2, the condition -2 > 0 is false, so the loop stops. It made 4 passes, so turns is 4 and the line prints Grub falls in 4 turns.`,note:rt,facts:"The line prints Grub falls in 4 turns. A copy that prints hp after each pass shows 7, 4, 1, -2.",verify:{cases:[{run:`${yo}
${go}`,out:"Grub falls in 4 turns."},{run:`int hp = 10;
int dealt = 3;
while (hp > 0)
{
    hp = hp - dealt;
    Console.WriteLine(hp);
}`,out:`7
4
1
-2`}]}},{id:"q4-w13",skill:"wr-proc",type:"wr",source:"2025 exam, Set 1, question 2(b)",labels:n,listI:bo,listII:q,prompt:st,rows:[{name:"A modification inside the procedure that still builds",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the calls in Procedure (ii) instead of Clamp.",'A change too vague to try ("change the ifs").',"A specific change inside Clamp that builds and runs."]},{name:"How the behavior changes",levels:["Missing, or the result described is not what the changed code does.","Says Clamp would be wrong, without saying what it returns now.","Says what Clamp returns now for a call, and what it should return."]}],model:"The other programmer could swap the two returns, so the first line says return high and the second says return low. It still builds and runs, but now a value that is too low comes back as the high limit, and a value that is too high comes back as the low limit. Clamp(14, 0, 10) returns 0 instead of 10, and Clamp(-3, 0, 10) returns 10 instead of 0. A value in range, like 6, still comes back as 6, so the error only shows at the edges.",note:ht,factsTable:[["return high; and return low; swapped","0, 10, 6: the two limits come back the wrong way around"],["else return value; changed to else return high;","10, 0, 10: a value in range comes back as 10"],["value < low changed to value < high","10, 0, 0: 6 is below 10, so it comes back as 0"],[">= in place of > in the second test","10, 0, 6, the same as before: a value equal to high returns high either way, so this is not a logic error"]],verify:{cases:[{run:`${q}
${bo}`,out:`10
0
6`},{run:`${q}
int Clamp(int value, int low, int high)
{
    if (value < low) return high;
    else if (value > high) return low;
    else return value;
}`,out:`0
10
6`},{run:`${q}
int Clamp(int value, int low, int high)
{
    if (value < low) return low;
    else if (value > high) return high;
    else return high;
}`,out:`10
0
10`},{run:`${q}
int Clamp(int value, int low, int high)
{
    if (value < high) return low;
    else if (value > high) return high;
    else return value;
}`,out:`10
0
0`},{run:`${q}
Console.WriteLine(Clamp(10, 0, 10));
int Clamp(int value, int low, int high)
{
    if (value < low) return low;
    else if (value >= high) return high;
    else return value;
}`,out:`10
0
6
10`}]}},{id:"q4-w14",skill:"wr-proc",type:"wr",source:"2025 exam, Set 1, question 2(b)",labels:n,listI:vo,listII:R,prompt:st,rows:[{name:"A modification inside the procedure that still builds",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the calls in Procedure (ii) instead of WinnerName.",'A change too vague to try ("change the comparisons").',"A specific change inside WinnerName that builds and runs."]},{name:"How the behavior changes",levels:["Missing, or the result described is not what the changed code does.","Says the wrong winner would show, without saying which call or what it returns.","Says what WinnerName returns now for a call, and what it should return."]}],model:'The other programmer could change aHp > bHp to aHp >= bHp in the first if. It still builds and runs, and most fights come out the same, but a tie now goes to the first fighter. WinnerName("Mote", 5, "Bat", 5) returns Mote instead of nobody, so the game says Mote won a fight that was even. The else at the end can never be reached by any call.',note:ht,factsTable:[["aHp >= bHp in the first if","Grub, then Mote: a tie goes to the first fighter"],["return b; changed to return a;","Rook, then nobody: Rook wins with 6 against 9"],["aHp < bHp in the first if","Rook, then nobody: the lower health wins"],['return "nobody"; changed to return b;',"Grub, then Bat: a tie goes to the second fighter"]],verify:{cases:[{run:`${R}
${vo}`,out:`Grub
nobody`},{run:`${R}
string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp >= bHp) return a;
    else if (bHp > aHp) return b;
    else return "nobody";
}`,out:`Grub
Mote`},{run:`${R}
string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp > bHp) return a;
    else if (bHp > aHp) return a;
    else return "nobody";
}`,out:`Rook
nobody`},{run:`${R}
string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp < bHp) return a;
    else if (bHp > aHp) return b;
    else return "nobody";
}`,out:`Rook
nobody`},{run:`${R}
string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp > bHp) return a;
    else if (bHp > aHp) return b;
    else return b;
}`,out:`Grub
Bat`}]}},{id:"q4-w15",skill:"wr-proc",type:"wr",source:"2025 exam, Set 1, question 2(b)",labels:n,listI:ko,listII:To,prompt:st,rows:[{name:"A modification inside the procedure that still builds",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the lists or calls in Procedure (ii) instead of MonsterAt.",'A change too vague to try ("change the if").',"A specific change inside MonsterAt that builds and runs."]},{name:"How the behavior changes",levels:["Missing, or the result described is not what the changed code does.","Says the wrong monster would be found, without saying which call or what it returns.","Says what MonsterAt returns now for a call, and what it should return."]}],model:"The other programmer could change && to || in the if. It still builds and runs, but now a monster matches if only its x or only its y is right. MonsterAt(mX, mY, 5, 3) returns 1 instead of 2: the monster at index 1 is at x 5 but y 1, and it is checked first. The hero would hit a monster two squares away instead of the one that is really at 5, 3.",note:ht,factsTable:[["|| in place of &&","1, then -1: the monster at 5, 1 is found for the square 5, 3"],["mX[i] == y && mY[i] == x","-1, then -1: x and y are swapped, so the monster at 5, 3 is missed"],["i < mX.Count - 1","-1, then -1: the last monster, at index 2, is never checked"],["return -1; changed to return 0;","2, then 0: an empty square reports the first monster"]],verify:{cases:[{run:`${To}
${ko}`,out:`2
-1`},{run:`${we}
int MonsterAt(List<int> mX, List<int> mY, int x, int y)
{
    for (int i = 0; i < mX.Count; i++)
    {
        if (mX[i] == x || mY[i] == y) return i;
    }
    return -1;
}`,out:`1
-1`},{run:`${we}
int MonsterAt(List<int> mX, List<int> mY, int x, int y)
{
    for (int i = 0; i < mX.Count; i++)
    {
        if (mX[i] == y && mY[i] == x) return i;
    }
    return -1;
}`,out:`-1
-1`},{run:`${we}
int MonsterAt(List<int> mX, List<int> mY, int x, int y)
{
    for (int i = 0; i < mX.Count - 1; i++)
    {
        if (mX[i] == x && mY[i] == y) return i;
    }
    return -1;
}`,out:`-1
-1`},{run:`${we}
int MonsterAt(List<int> mX, List<int> mY, int x, int y)
{
    for (int i = 0; i < mX.Count; i++)
    {
        if (mX[i] == x && mY[i] == y) return i;
    }
    return 0;
}`,out:`2
0`}]}},{id:"q4-w16",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",labels:n,listI:vt,listII:Ao,prompt:ot,rows:[{name:"The parameter, from the procedure header",levels:['Missing, or names the argument "bow" or "stone" instead of the parameter.','Names weapon, but also lists "bow" or "stone" as parameters.',"weapon, the only parameter, in the header ShotPower(string weapon)."]},{name:"How the parameter manages complexity",levels:["Missing, or about procedures in general with nothing about ShotPower.",'Vague: "it makes the code reusable," with nothing about what weapon changes.',"One procedure gives the power of any weapon: the value passed in as weapon decides which if matches, so one ShotPower replaces a separate procedure for each weapon."]}],model:`The parameter is weapon, in the header int ShotPower(string weapon).

weapon lets one procedure work for every weapon in the game. The value passed in as weapon decides which if matches, so ShotPower("bow") returns 4 and ShotPower("stone") returns 1. Without the parameter, I would need a separate procedure for each weapon, like BowPower and StonePower, with the same idea copied into each one. With it, adding a new weapon means adding one test to ShotPower, and every call already works.`,note:lt,facts:'ShotPower("bow") is 4, ShotPower("spear") is 3, ShotPower("sling") is 2, and ShotPower("stone") is 1. The two lines print Rook fires the bow for 4. and Mote throws a stone for 1.',verify:{cases:[{run:`${Ao}
${vt}`,out:`Rook fires the bow for 4.
Mote throws a stone for 1.`},{run:`Console.WriteLine(ShotPower("bow") + " " + ShotPower("spear") + " " + ShotPower("sling") + " " + ShotPower("stone"));
${vt}`,out:"4 3 2 1"}]}},{id:"q4-w17",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",labels:n,listI:kt,listII:Lo,prompt:ot,rows:[{name:"The parameters, from the procedure header",levels:['Missing, or names arguments ("Rook", 7, 10) or the variable bar instead of the parameters.',"Names some of the parameters, but not all three, or mixes in an argument.","name, hp, and maxHp, from the header HealthBar(string name, int hp, int maxHp)."]},{name:"How the parameters manage complexity",levels:["Missing, or about procedures in general with nothing about HealthBar.",'Vague: "it makes the code reusable," with nothing about what each parameter changes.',"One procedure draws the bar for any character: name is the label, hp is how many # are filled in, and maxHp is how long the bar is, so the same loop works for Rook, Grub, or anyone."]}],model:`The parameters are name, hp, and maxHp, in the header string HealthBar(string name, int hp, int maxHp).

They let one procedure draw the health bar for any character. name is the label at the start of the line. maxHp sets how many passes the loop makes, so it is the length of the bar. hp decides how many of those spots are # and how many are -. HealthBar("Rook", 7, 10) and HealthBar("Grub", 2, 5) use the same loop and give two different bars. Without the parameters, every character and every health would need its own code to draw its bar.`,note:lt,facts:'HealthBar("Rook", 7, 10) gives Rook     [#######---] 7/10. HealthBar("Grub", 2, 5) gives Grub     [##---] 2/5. HealthBar("Rook", 3, 10) gives Rook     [###-------] 3/10.',verify:{cases:[{run:`${Lo}
${kt}`,out:`Rook     [#######---] 7/10
Grub     [##---] 2/5`},{run:`Console.WriteLine(HealthBar("Rook", 3, 10));
${kt}`,out:"Rook     [###-------] 3/10"}]}},{id:"q4-w18",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",labels:n,listI:Co,listII:Io,prompt:ot,rows:[{name:"The parameters, from the procedure header",levels:["Missing, or names heroAttack and heroHealth (or mAttack and mHealth). Those are the arguments in Procedure (ii), and naming them earns nothing.","Names one of attack and health, but not both, or mixes in an argument.","attack and health, from the header PartyAttack(List<int> attack, List<int> health)."]},{name:"How the parameters manage complexity",levels:["Missing, or about procedures in general with nothing about PartyAttack.",'Vague: "it makes the code reusable," with nothing about what attack and health change.',"The same procedure adds up the attack of any side: the heroes' lists or the monsters' lists are passed in as attack and health, so one loop gives the heroes' total and the monsters' total."]}],model:`The parameters are attack and health, in the header int PartyAttack(List<int> attack, List<int> health). heroAttack and heroHealth are not parameters. They are the arguments passed in by the first call.

attack and health let one procedure total the attack of any group. When the heroes' lists are passed in, PartyAttack gives 9, because Mote has 0 health and is skipped. When the monsters' lists are passed in, the same loop gives 8. Without the parameters, I would need one procedure written for the heroes' lists and another written for the monsters' lists, with the same loop in both.`,note:lt,facts:"PartyAttack(heroAttack, heroHealth) is 9: 5 + 4, with Mote skipped at 0 health. PartyAttack(mAttack, mHealth) is 8. Same procedure, different arguments, different results.",verify:{cases:[{run:`${Io}
${Co}`,out:`Heroes: 9
Monsters: 8`}]}},{id:"q4-w19",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:xo,listII:Wo,call:qo,prompt:Qs,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of AllDefeated.",'A change too vague to try ("change the loop").',"A specific change to AllDefeated that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does.","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with what it returns for this list."]}],model:"The other programmer could change int i = 0 to int i = 1. It still builds and runs, but the loop never looks at mHealth[0]. In this list that is the only monster still standing, with 2 health. AllDefeated(mHealth) returns True instead of False, so the game would say every monster is defeated while one is still fighting.",note:Ks,factsTable:[["int i = 1","True for 2, 0, 0: the monster at index 0 is never checked"],["mHealth[i] > 1","True for 0, 0, 1: a monster with 1 health counts as defeated"],["i < mHealth.Count - 1","True for 0, 0, 1: the last monster is never checked"],["mHealth[i] >= 0","False for 0, 0, 0: a monster at 0 health still counts as standing, so the fight never ends"]],verify:{cases:[{run:`${xo}
${qo}
${Wo}`,out:"False"},{run:`${ge}
bool AllDefeated(List<int> mHealth)
{
    for (int i = 1; i < mHealth.Count; i++)
    {
        if (mHealth[i] > 0)
        {
            return false;
        }
    }
    return true;
}`,out:"True True False"},{run:`${ge}
bool AllDefeated(List<int> mHealth)
{
    for (int i = 0; i < mHealth.Count; i++)
    {
        if (mHealth[i] > 1)
        {
            return false;
        }
    }
    return true;
}`,out:"False True True"},{run:`${ge}
bool AllDefeated(List<int> mHealth)
{
    for (int i = 0; i < mHealth.Count - 1; i++)
    {
        if (mHealth[i] > 0)
        {
            return false;
        }
    }
    return true;
}`,out:"False True True"},{run:`${ge}
bool AllDefeated(List<int> mHealth)
{
    for (int i = 0; i < mHealth.Count; i++)
    {
        if (mHealth[i] >= 0)
        {
            return false;
        }
    }
    return true;
}`,out:"False False False"}]}},{id:"q4-w20",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:Ro,listII:So,call:Po,prompt:Qs,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of HealAll.",'A change too vague to try ("change the healing").',"A specific change to HealAll that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does.","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with the health values the list holds after the call."]}],model:"The other programmer could change health[i] > 0 to health[i] >= 0. It still builds and runs, but now a hero with 0 health also passes the test. After HealAll(health, 3), the list is 9, 3, 7 instead of 9, 0, 7. The fallen hero at index 1 comes back with 3 health, which the game is not supposed to allow.",note:Ks,factsTable:[["health[i] >= 0","9, 3, 7: the fallen hero is healed back to 3"],["health[i] = amount;","3, 0, 3: health is set to 3 instead of raised by 3"],["health[0] + amount in place of health[i] + amount","9, 0, 12: index 2 gets the new health[0], 9, plus 3"],["int i = 1","6, 0, 7: the hero at index 0 is never healed"]],verify:{cases:[{run:`${Ro}
${Po}
Console.WriteLine(health[0] + " " + health[1] + " " + health[2]);
${So}`,out:"9 0 7"},{run:`${ye}
void HealAll(List<int> health, int amount)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] >= 0)
        {
            health[i] = health[i] + amount;
        }
    }
}`,out:"9 3 7"},{run:`${ye}
void HealAll(List<int> health, int amount)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] > 0)
        {
            health[i] = amount;
        }
    }
}`,out:"3 0 3"},{run:`${ye}
void HealAll(List<int> health, int amount)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] > 0)
        {
            health[i] = health[0] + amount;
        }
    }
}`,out:"9 0 12"},{run:`${ye}
void HealAll(List<int> health, int amount)
{
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] > 0)
        {
            health[i] = health[i] + amount;
        }
    }
}`,out:"6 0 7"}]}}]};var be=`int StepX(string command)
{
    if (command == "a") return -1;
    else if (command == "d") return 1;
    else return 0;
}`,Wt=`int StepY(string command)
{
    if (command == "w") return -1;
    else if (command == "s") return 1;
    else return 0;
}`,Ho=`bool IsAlive(int hp)
{
    return hp > 0;
}`,qt=`char TileAt(List<string> level, int x, int y)
{
    if (y < 0 || y >= level.Count) return '#';
    if (x < 0 || x >= level[y].Length) return '#';
    return level[y][x];
}`,Tt="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.",At="Consider the code segment in part (ii) of the List section of your Personalized Project Reference. Suppose another programmer modifies this code segment. Describe a modification the other programmer could make to this code segment that would result in a logic error. Explain why this modification would result in a logic error.",Lt="The exam gives its one point only when the parameters are named and the explanation is about them. Naming an argument from the call instead of a parameter earns nothing, and so does a parameter that does not change the result.",Ct='A crash is a logic error if the response explains it. A syntax error is not, and "the program will not run" with no explanation earns nothing.',It=["Procedure (i)","Procedure (ii)"],Eo=`int CountInColumn(List<string> level, int x, char tile)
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
}`,Mo=`List<string> level = new List<string>();
level.Add("#####");
level.Add("#M.$#");
level.Add("#.$M#");
level.Add("#$.M#");
level.Add("#####");
int monsters = CountInColumn(level, 3, 'M');
int loot = CountInColumn(level, 3, '$');
Console.WriteLine(monsters + " monsters and " + loot + " loot in column 3");`,No=qt,Fo=`List<string> level = new List<string>();
level.Add("#####");
level.Add("#@.$#");
level.Add("#.M+#");
level.Add("#####");
Console.WriteLine(TileAt(level, 3, 1));
Console.WriteLine(TileAt(level, 2, 2));
Console.WriteLine(TileAt(level, 7, 1));`,xt=`bool KeepPlaying(string command, bool anyAlive, bool escaped)
{
    if (command == "quit" || anyAlive == false || escaped)
    {
        return false;
    }
    return true;
}`,$o=`string typed = "s";
bool partyUp = true;
bool outside = false;
Console.WriteLine(KeepPlaying(typed, partyUp, outside));
outside = true;
Console.WriteLine(KeepPlaying(typed, partyUp, outside));`,sa=`List<int> health = new List<int>();
health.Add(0);
health.Add(-2);
health.Add(6);
health.Add(3);`,oa=`${Ho}

int NextAliveIndex(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (IsAlive(health[i])) return i;
    }
    return -1;
}`,ia="Console.WriteLine(NextAliveIndex(health));",S=`List<int> health = new List<int> { 0, -2, 6, 3 };
Console.WriteLine(NextAliveIndex(health));
${Ho}`,P=(e,t,s="0")=>`int NextAliveIndex(List<int> health)
{
    for (int i = ${s}; i < health.Count; i++)
    {
        if (${e}) return ${t};
    }
    return -1;
}`,na=`List<string> level = new List<string>();
level.Add("######");
level.Add("#$.M.#");
level.Add("#.$$+#");
level.Add("#M..$#");
level.Add("######");`,aa=`${qt}

int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) count = count + 1;
        }
    }
    return count;
}`,ra="Console.WriteLine(CountTiles(level, '$'));",J=`List<string> level = new List<string> { "######", "#$.M.#", "#.$$+#", "#M..$#", "######" };
Console.WriteLine(CountTiles(level, '$'));
${qt}`,ha=`List<string> commands = new List<string>();
commands.Add("w");
commands.Add("w");
commands.Add("d");
commands.Add("s");
commands.Add("w");`,la=`${Wt}

int WalkY(List<string> commands, int startY)
{
    int y = startY;
    for (int i = 0; i < commands.Count; i++)
    {
        y = y + StepY(commands[i]);
    }
    return y;
}`,da="Console.WriteLine(WalkY(commands, 6));",ee=`List<string> commands = new List<string> { "w", "w", "d", "s", "w" };
Console.WriteLine(WalkY(commands, 6));
${be}
${Wt}`,te=(e,t,s)=>`int WalkY(List<string> commands, int startY)
{
    int y = ${e};
    for (int i = ${t}; i < commands.Count; i++)
    {
        ${s}
    }
    return y;
}`,Bo={items:[{id:"q4m1-a1",skill:"totals",type:"mcq",stem:"Consider the following code segment.",code:`List<int> health = new List<int>();
health.Add(8);
health.Add(5);
health.Add(9);
health.Add(2);
health.Add(6);
Console.WriteLine(WeakestIndex(health));

int WeakestIndex(List<int> health)
{
    if (health.Count == 0)
    {
        return -1;
    }
    int weakest = 0;
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] < health[weakest])
        {
            weakest = i;
        }
    }
    return weakest;
}`,question:"What is printed?",choices:["3","2","1","4"],why:["weakest starts at 0, where the health is 8. 5 < 8 makes it 1, 9 < 5 is false, 2 < 5 makes it 3, and 6 < 2 is false. The function returns the index, 3.","2 is the lowest health, health[3]. The function returns weakest, which is an index, not a health.","1 is where weakest is after the first change. Nothing returns there. The loop goes on and finds 2 at index 3.","4 is the last index the loop reaches. weakest changes only when the test is true, and 6 < 2 is false."],answer:0,verify:{out:"3"}},{id:"q4m1-a2",skill:"grid",type:"mcq",stem:"Consider the following code segment.",code:`List<string> level = new List<string>();
level.Add("######");
level.Add("#M..$#");
level.Add("#.B.M#");
level.Add("#M$..#");
level.Add("######");
Console.WriteLine(CountEither(level, 'M', 'B'));

int CountEither(List<string> level, char a, char b)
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
}`,question:"What is printed?",choices:["4","3","1","0"],why:["The loops visit every tile. There are three M tiles and one B, and || counts a tile that matches either one.","3 counts only the M tiles. The test is true for b as well, and b is 'B'.","1 counts only the B. The test is true for a as well, and a is 'M'.","0 is what && would give: no tile is both M and B. The test uses ||."],answer:0,verify:{out:"4"}},{id:"q4m1-a3",skill:"draw",type:"mcq",stem:"Snapshot draws the whole level on one line, with a / after each row.",code:`List<string> level = new List<string>();
level.Add("#@.M");
level.Add("#.$#");
Console.WriteLine(Snapshot(level, 2, 1));

string Snapshot(List<string> level, int playerX, int playerY)
{
    string map = "";
    for (int y = 0; y < level.Count; y++)
    {
        string row = "";
        for (int x = 0; x < level[y].Length; x++)
        {
            if (x == playerX && y == playerY)
            {
                row = row + "@";
            }
            else if (level[y][x] == '@')
            {
                row = row + ".";
            }
            else
            {
                row = row + level[y][x];
            }
        }
        map = map + row + "/";
    }
    return map;
}`,question:"What is printed?",choices:["#..M/#.@#/","#@.M/#.@#/","#..M/#.$#/","#..M/#@$#/"],mono:!0,why:["playerX is 2 and playerY is 1, so the player is drawn in row 1 at x 2, over the $. The start tile in row 0 is drawn as floor.","The else if turns the start tile into a floor tile, because the player is not standing there.","That is what happens with x and y swapped: there is no row 2, so the player is never drawn. The test is x == playerX && y == playerY.","x counts from 0, so x 2 is the third tile in the row, not the second."],answer:0,verify:{out:"#..M/#.@#/"}},{id:"q4m1-a4",skill:"walk",type:"mcq",stem:`StepX is the game's: "a" gives -1, "d" gives 1, and anything else gives 0.`,code:`List<string> commands = new List<string>();
commands.Add("d");
commands.Add("w");
commands.Add("d");
commands.Add("a");
commands.Add("s");
commands.Add("d");
Console.WriteLine(WalkX(commands, 3));

int WalkX(List<string> commands, int startX)
{
    int x = startX;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
    }
    return x;
}`,question:"What is printed?",choices:["5","2","6","7"],why:["x starts at 3. The three d commands add 1 each, the a takes 1 away, and w and s add 0. 3 + 1 + 0 + 1 - 1 + 0 + 1 is 5.","2 is how far the walk moves. x starts at startX, which is 3, not at 0.","6 is the number of commands. w and s give a StepX of 0, so they do not change x.",'7 counts the a as a step right. StepX("a") is -1.'],answer:0,verify:{run:`List<string> commands = new List<string> { "d", "w", "d", "a", "s", "d" };
Console.WriteLine(WalkX(commands, 3));
int WalkX(List<string> commands, int startX)
{
    int x = startX;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
    }
    return x;
}
${be}`,out:"5"}},{id:"q4m1-a5",skill:"rewrite",type:"mcq",stem:"A student rewrote FindCharacter with a variable, found, in place of a return inside the loop.",code:`List<string> names = new List<string>();
List<int> attack = new List<int>();
names.Add("Hero");
attack.Add(6);
names.Add("Rook");
attack.Add(2);
names.Add("Mote");
attack.Add(9);
Console.WriteLine(attack[FindCharacter(names, "Mote")]);

int FindCharacter(List<string> names, string name)
{
    int found = -1;
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == name)
        {
            found = i;
        }
    }
    return found;
}`,question:"What is printed?",choices:["9","2","-1","It builds, then crashes when it runs (ArgumentOutOfRangeException)."],why:["Mote is at index 2, so found becomes 2 and the function returns 2. The line prints attack[2], which is 9.","2 is the index FindCharacter returns. The line uses it in attack[ ], so it prints the attack at that index.","found starts at -1, but it is replaced when names[2] is Mote. And the line prints from attack, not the index.","found stays -1 only when the name is missing. Mote is in the list, so attack[2] is in range."],answer:0,verify:{out:"9"}},{id:"q4m1-a6",skill:"rewrite",type:"mcq",stem:"A student rewrote TotalHealth to count the characters starting from 1.",code:`List<int> health = new List<int>();
health.Add(5);
health.Add(8);
health.Add(0);
health.Add(6);
Console.WriteLine(TotalHealth(health));

int TotalHealth(List<int> health)
{
    int total = 0;
    for (int i = 1; i <= health.Count; i++)
    {
        total = total + health[i];
    }
    return total;
}`,question:"What happens?",choices:["It builds, then crashes when it runs (ArgumentOutOfRangeException).","It prints 19.","It prints 14.","It does not build: a loop over a list has to start at 0."],why:["i takes 1, 2, 3, and then 4, because 4 <= 4 is true. health[4] is not there, so the crash comes before the return, and nothing prints.","19 is the right total. That needs i from 0 with i < health.Count, or health[i - 1] in this loop.","14 skips the 5 at index 0, which is what i < health.Count would give. With <= the loop also reaches i of 4.","A loop can start at any int. The compiler does not check indexes."],answer:0,verify:{crash:"ArgumentOutOfRangeException"}},{id:"q4m1-b1",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",labels:It,listI:Eo,listII:Mo,prompt:Tt,rows:[{name:"Names the parameters",levels:["Missing, or names arguments from the call (3, 'M', '$') or a variable inside the procedure (count, y).","Names one or two of them, or mixes a parameter with an argument.","level, x, and tile, the three parameters of CountInColumn."]},{name:"Explains the abstraction",levels:["Missing, or about a parameter that does not change the result.","Vague: parameters make the code reusable, with nothing about columns or tiles.","x and tile let one loop count any tile in any column of any level, so the program needs one procedure, not a copy for each column and each tile."]}],model:`The parameters are level, x, and tile.

x picks which column to look down, and tile picks what to count. Because of them, the same loop answers every question about a column. The call CountInColumn(level, 3, 'M') counts the monsters in column 3, and CountInColumn(level, 3, '$') counts the loot in the same column without any new code. Without x and tile, I would need a separate procedure, each with its own loop, for every column and every tile, like CountMonstersInColumn3 and CountLootInColumn3. level lets the same procedure work on any room, not just this one.`,note:Lt,facts:"The call prints 2 monsters and 1 loot in column 3. CountInColumn(level, 1, 'M') gives 1 and CountInColumn(level, 2, '$') gives 1, with no change to the procedure. A version with no parameters, written for column 3 and M only, gives 2 and has to be copied to count anything else.",verify:{cases:[{run:`${Mo}
Console.WriteLine(CountInColumn(level, 1, 'M'));
Console.WriteLine(CountInColumn(level, 2, '$'));
${Eo}`,out:`2 monsters and 1 loot in column 3
1
1`},{run:`List<string> level = new List<string> { "#####", "#M.$#", "#.$M#", "#$.M#", "#####" };
Console.WriteLine(CountMonstersInColumn3());
int CountMonstersInColumn3()
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        if (level[y][3] == 'M')
        {
            count = count + 1;
        }
    }
    return count;
}`,out:"2"}]}},{id:"q4m1-b2",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:sa,listII:oa,call:ia,prompt:At,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of NextAliveIndex.",'A change too vague to try ("change the return").',"A specific change to NextAliveIndex that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does (health[i] > 0 in place of IsAlive(health[i]) still gives 2).","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with the value it gives for this list."]}],model:"The other programmer could change return i; to return health[i];. It still builds and runs, because health[i] is an int too. But now the function returns the health of the first living character instead of where that character is. NextAliveIndex(health) gives 6 instead of 2, and the party has only four characters, so 6 is not even an index. Any code that uses the answer to pick the next character to act picks the wrong one or crashes.",note:Ct,factsTable:[["return health[i]; in place of return i;","6: the health of the first living character, not its index"],["IsAlive(health[i]) == false","0: the index of the first character who is down"],["int i = 1","2 for this list, because index 0 is down anyway. With health[0] set to 5 it gives 2 instead of 0, so the error is there even when this list hides it"],["health[i] > 0 in place of IsAlive(health[i])","2, still right: it is the same test IsAlive makes, so this is not a logic error"]],verify:{cases:[{run:`${S}
${P("IsAlive(health[i])","i")}`,out:"2"},{run:`${S}
${P("IsAlive(health[i])","health[i]")}`,out:"6"},{run:`${S}
${P("IsAlive(health[i]) == false","i")}`,out:"0"},{run:`${S}
health[0] = 5;
Console.WriteLine(NextAliveIndex(health));
${P("IsAlive(health[i])","i","1")}`,out:`2
2`},{run:`${S}
health[0] = 5;
Console.WriteLine(NextAliveIndex(health));
${P("IsAlive(health[i])","i")}`,out:`2
0`},{run:`${S}
${P("health[i] > 0","i")}`,out:"2"}]}},{id:"q4m2-a1",skill:"totals",type:"mcq",stem:"Consider the following code segment.",code:`List<int> health = new List<int>();
health.Add(4);
health.Add(1);
health.Add(0);
health.Add(6);
Console.WriteLine(AllAlive(health));

bool AllAlive(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] <= 0)
        {
            return false;
        }
    }
    return true;
}`,question:"What is printed?",choices:["False","True","2","0"],why:["4 and 1 are above 0. At index 2 the health is 0, and 0 <= 0 is true, so the function returns false right there. Console.WriteLine shows a bool as False.","True needs every health above 0. The test is <= 0, so a health of exactly 0 counts as down.","2 is the index where the loop stops. The function returns a bool, not an index.","0 is the health at index 2. The function returns a bool, not a health."],answer:0,verify:{out:"False"}},{id:"q4m2-a2",skill:"grid",type:"mcq",stem:"CountInRow counts one tile across one row of a level.",code:`List<string> level = new List<string>();
level.Add("#######");
level.Add("#$..$.#");
level.Add("#$$.$.#");
level.Add("#.....#");
level.Add("#######");
Console.WriteLine(CountInRow(level, 2, '$'));

int CountInRow(List<string> level, int y, char tile)
{
    int count = 0;
    for (int x = 0; x < level[y].Length; x++)
    {
        if (level[y][x] == tile)
        {
            count = count + 1;
        }
    }
    return count;
}`,question:"What is printed?",choices:["3","2","1","5"],why:["y is 2, so the loop reads level[2], the third row, #$$.$.#. It has three $ tiles.","2 is the count for level[1], the second row. Rows count from 0, so y of 2 is the third row.","1 is the count down column 2. The loop moves x across row y, so it reads one row, not one column.","5 is every $ in the level. The loop reads only row y."],answer:0,verify:{out:"3"}},{id:"q4m2-a3",skill:"draw",type:"mcq",stem:"In this draw function, row is made before the outer loop, and Console.WriteLine comes after both loops.",code:`List<string> level = new List<string>();
level.Add("#M.");
level.Add("$+#");
Draw(level);

void Draw(List<string> level)
{
    string row = "";
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            row = row + level[y][x];
        }
    }
    Console.WriteLine(row);
}`,question:"What is printed?",choices:["#M.$+#","$+#","#M.","#$M+.#"],mono:!0,why:['row is never set back to "", so the second row is joined to the end of the first. The one Console.WriteLine runs after both loops and prints all six tiles on one line.',"Only the last row would print if row were made inside the outer loop. Here it is made once, before the loop.","The outer loop does not stop after row 0. It runs for y of 0 and 1 before anything prints.","That reads down each column first. The outer loop is over y, so a whole row is added before the next row starts."],answer:0,verify:{out:"#M.$+#"}},{id:"q4m2-a4",skill:"walk",type:"mcq",stem:`StepX and StepY are the game's: "a" and "d" give an x step of -1 and 1, "w" and "s" give a y step of -1 and 1, and anything else gives 0.`,code:`List<string> commands = new List<string>();
commands.Add("s");
commands.Add("s");
commands.Add("d");
commands.Add("w");
commands.Add("s");
commands.Add("a");
commands.Add("a");
Console.WriteLine(EndsAt(commands, 4, 2));

string EndsAt(List<string> commands, int startX, int startY)
{
    int x = startX;
    int y = startY;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
        y = y + StepY(commands[i]);
    }
    return x + "," + y;
}`,question:"What is printed?",choices:["3,4","4,3","3,6","-1,2"],why:["x starts at 4: one d and two a give 4 + 1 - 1 - 1, which is 3. y starts at 2: three s and one w give 2 + 1 + 1 - 1 + 1, which is 4.","That swaps the two numbers. The function returns x first, then y.",'6 counts the w as a step down. StepY("w") is -1: up the screen is a smaller y.',"-1,2 is only the moves. x and y start at startX and startY, 4 and 2."],answer:0,verify:{run:`List<string> commands = new List<string> { "s", "s", "d", "w", "s", "a", "a" };
Console.WriteLine(EndsAt(commands, 4, 2));
string EndsAt(List<string> commands, int startX, int startY)
{
    int x = startX;
    int y = startY;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
        y = y + StepY(commands[i]);
    }
    return x + "," + y;
}
${be}
${Wt}`,out:"3,4"}},{id:"q4m2-a5",skill:"rewrite",type:"mcq",stem:"A student rewrote MonsterAt with one if inside another in place of &&. Monster i stands at (mX[i], mY[i]).",code:`List<int> mX = new List<int>();
List<int> mY = new List<int>();
mX.Add(1);
mY.Add(3);
mX.Add(3);
mY.Add(4);
mX.Add(3);
mY.Add(1);
mX.Add(2);
mY.Add(1);
Console.WriteLine(MonsterAt(mX, mY, 3, 1));

int MonsterAt(List<int> mX, List<int> mY, int x, int y)
{
    for (int i = 0; i < mX.Count; i++)
    {
        if (mX[i] == x)
        {
            if (mY[i] == y)
            {
                return i;
            }
        }
    }
    return -1;
}`,question:"What is printed?",choices:["2","1","0","-1"],why:["Monster 1 is at (3, 4): its x matches, but the inner if is false, so the loop goes on. Monster 2 is at (3, 1), and both ifs are true. The inner if does the same job as &&.","1 is what || would give: monster 1 has x of 3, and || is true when either one matches. Here both have to match.","0 is the monster at (1, 3). That is x and y swapped. The call asks for x 3 and y 1.","-1 is returned only when no monster matches both. Monster 2 does."],answer:0,verify:{out:"2"}},{id:"q4m2-a6",skill:"rewrite",type:"mcq",stem:"A student rewrote StrongestIndex. It is meant to return the index of the highest attack.",code:`List<int> attack = new List<int>();
attack.Add(2);
attack.Add(5);
attack.Add(3);
attack.Add(1);
Console.WriteLine(StrongestIndex(attack));

int StrongestIndex(List<int> attack)
{
    int best = 0;
    for (int i = 1; i < attack.Count; i++)
    {
        if (attack[i] > best)
        {
            best = i;
        }
    }
    return best;
}`,question:"What is printed?",choices:["2","1","5","3"],why:["The test compares attack[i] with best, which is an index, not with attack[best]. 5 > 0 makes best 1, 3 > 1 makes it 2, and 1 > 2 is false.","1 is the right answer, the index of 5. It is what attack[i] > attack[best] would give.","5 is the highest attack. The function stores i, an index.","3 is the last index. best changes only when the test is true, and 1 > 2 is false."],answer:0,verify:{out:"2"}},{id:"q4m2-b1",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",labels:It,listI:No,listII:Fo,prompt:Tt,rows:[{name:"Names the parameters",levels:["Missing, or names arguments from a call (3, 1, 7) or the tiles it returns.","Names one or two of them, or mixes a parameter with an argument.","level, x, and y, the three parameters of TileAt."]},{name:"Explains the abstraction",levels:["Missing, or about a parameter that does not change the result.","Vague: parameters make the code reusable, with nothing about squares or the edge of the level.","x and y let one procedure read any square of any level, with the edge checks written once, so code that looks at the map makes one call and never has to check the edges itself."]}],model:`The parameters are level, x, and y.

x and y say which square to look at, and level says which map. The edge checks are written once, inside TileAt, and they work for every square because they use x and y. Code that needs a tile just calls TileAt(level, 3, 1) or TileAt(level, 2, 2) and gets the tile back. Off the map, TileAt(level, 7, 1) gives a wall instead of crashing. Without the parameters, every place in the program that reads a tile would need its own copy of the two edge checks, and one missing check would crash the game.`,note:Lt,facts:"The call prints $, then M, then #. TileAt(level, 1, 1) gives @ and TileAt(level, 2, -1) gives #, with no change to the procedure. Reading level[1][7] directly, with no edge checks, crashes (IndexOutOfRangeException).",verify:{cases:[{run:`${Fo}
Console.WriteLine(TileAt(level, 1, 1));
Console.WriteLine(TileAt(level, 2, -1));
${No}`,out:`$
M
#
@
#`},{run:`List<string> level = new List<string> { "#####", "#@.$#", "#.M+#", "#####" };
Console.WriteLine(level[1][7]);`,out:"",crash:"IndexOutOfRangeException"}]}},{id:"q4m2-b2",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:na,listII:aa,call:ra,prompt:At,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the level instead of CountTiles.",'A change too vague to try ("change the loops").',"A specific change to CountTiles that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does (level[y][x] in place of TileAt(level, x, y) still gives 4).","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with the count it gives for this level."]}],model:"The other programmer could move return count; up one line, so it sits inside the outer loop, right after the inner loop. It still builds and runs, but now the function returns as soon as row 0 is done. Row 0 is all wall, so CountTiles(level, '$') gives 0 instead of 4, and the loot in rows 1 to 3 is never counted.",note:Ct,factsTable:[["return count; inside the outer loop","0: it returns after row 0, which is all wall"],["count = 1; in place of count = count + 1;","1: each match sets count to 1 instead of adding 1"],["int y = 1","4 for '$', because row 0 has no loot. CountTiles(level, '#') gives 12 instead of 18, so the error is there even when this call hides it"],["level[y][x] in place of TileAt(level, x, y)","4, still right: inside the loops x and y are always on the map, so this is not a logic error"]],verify:{cases:[{run:`${J}
Console.WriteLine(CountTiles(level, '#'));
int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) count = count + 1;
        }
    }
    return count;
}`,out:`4
18`},{run:`${J}
int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) count = count + 1;
        }
        return count;
    }
    return count;
}`,out:"0"},{run:`${J}
int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) count = 1;
        }
    }
    return count;
}`,out:"1"},{run:`${J}
Console.WriteLine(CountTiles(level, '#'));
int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 1; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (TileAt(level, x, y) == tile) count = count + 1;
        }
    }
    return count;
}`,out:`4
12`},{run:`${J}
int CountTiles(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == tile) count = count + 1;
        }
    }
    return count;
}`,out:"4"}]}},{id:"q4m3-a1",skill:"totals",type:"mcq",stem:"Consider the following code segment.",code:`List<int> attack = new List<int>();
attack.Add(4);
attack.Add(3);
attack.Add(6);
int total = 2;
TotalAttack(attack);
Console.WriteLine(total);

int TotalAttack(List<int> attack)
{
    int total = 0;
    for (int i = 0; i < attack.Count; i++)
    {
        total = total + attack[i];
    }
    return total;
}`,question:"What is printed?",choices:["2","13","15","0"],why:["TotalAttack returns 13, but the call does not store it anywhere, so the 13 is lost. The total inside the function is its own variable. The total outside is still 2.","13 is what TotalAttack returns. To print it, the call has to be stored: total = TotalAttack(attack);","15 adds the attacks to the outside total. The function has its own total, which starts at 0 and is gone when it returns.","int total = 0; inside the function makes a new variable. It does not change the total outside."],answer:0,verify:{out:"2"}},{id:"q4m3-a2",skill:"grid",type:"mcq",stem:"Consider the following code segment.",code:`List<string> level = new List<string>();
level.Add("#####");
level.Add("#$.$#");
level.Add("#$$$#");
level.Add("#.M.#");
level.Add("#$..#");
level.Add("#####");
Console.WriteLine(RichestRow(level));

int RichestRow(List<string> level)
{
    int richest = -1;
    int most = 0;
    for (int y = 0; y < level.Count; y++)
    {
        int count = 0;
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == '$')
            {
                count = count + 1;
            }
        }
        if (count > most)
        {
            most = count;
            richest = y;
        }
    }
    return richest;
}`,question:"What is printed?",choices:["2","3","4","1"],why:["The rows have 0, 2, 3, 0, 1, and 0 loot. Row 1 sets most to 2, row 2 beats it with 3, and no later row has more than 3. The function returns the row, y, which is 2.","3 is most, the loot in the richest row. The function returns richest, which is a y.","4 is the last row with any loot. richest changes only when count > most, and 1 > 3 is false.","1 is the first row with loot. Nothing returns there, and row 2 has more."],answer:0,verify:{out:"2"}},{id:"q4m3-a3",skill:"draw",type:"mcq",stem:"Inside is meant to draw only the tiles inside the outer wall, with a / after each row.",code:`List<string> level = new List<string>();
level.Add("#####");
level.Add("#M.$#");
level.Add("#.B.#");
level.Add("#####");
Console.WriteLine(Inside(level));

string Inside(List<string> level)
{
    string inner = "";
    for (int y = 1; y < level.Count - 1; y++)
    {
        for (int x = 1; x < level[y].Length - 1; x++)
        {
            inner = inner + level[y][x];
        }
        inner = inner + "/";
    }
    return inner;
}`,question:"What is printed?",choices:["M.$/.B./","#M.$#/#.B.#/","M.$/.B./###/","M./.B/"],mono:!0,why:["y takes 1 and 2, the rows between the top and bottom walls. x takes 1, 2, and 3: 4 < 5 - 1 is false, so x of 4, the wall on the right, is skipped.","Each row starts at x of 1 and stops before level[y].Length - 1, so the walls on the left and right are never added.","That adds the bottom wall too, which would need y < level.Count. The outer loop stops at y < 3.","x of 3 still gets a pass, because 3 < 4 is true. Only x of 4 is skipped."],answer:0,verify:{out:"M.$/.B./"}},{id:"q4m3-a4",skill:"walk",type:"mcq",stem:`StepX is the game's: "a" gives -1, "d" gives 1, and anything else gives 0.`,code:`List<string> commands = new List<string>();
commands.Add("d");
commands.Add("d");
commands.Add("a");
commands.Add("s");
commands.Add("d");
commands.Add("d");
commands.Add("a");
commands.Add("a");
Console.WriteLine(FarthestRight(commands, 1));

int FarthestRight(List<string> commands, int startX)
{
    int x = startX;
    int most = startX;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
        if (x > most)
        {
            most = x;
        }
    }
    return most;
}`,question:"What is printed?",choices:["4","2","5","1"],why:["x goes 2, 3, 2, 2, 3, 4, 3, 2. The largest x along the way is 4, after the sixth command, and most keeps it when x goes back down.","2 is where the walk ends. The function returns most, not x.","5 is startX plus every d. The a commands move x back, so the d after them only gets x back to where it was.","1 is startX. most changes as soon as x is bigger, on the first command."],answer:0,verify:{run:`List<string> commands = new List<string> { "d", "d", "a", "s", "d", "d", "a", "a" };
Console.WriteLine(FarthestRight(commands, 1));
int FarthestRight(List<string> commands, int startX)
{
    int x = startX;
    int most = startX;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
        if (x > most)
        {
            most = x;
        }
    }
    return most;
}
${be}`,out:"4"}},{id:"q4m3-a5",skill:"rewrite",type:"mcq",stem:"A student's rewrite of FindTileX reads the level directly with level[y][x].",code:`List<string> level = new List<string>();
level.Add("######");
level.Add("#.+..#");
level.Add("#...$#");
level.Add("#$...#");
level.Add("######");
Console.WriteLine(FindTileX(level, '$'));

int FindTileX(List<string> level, char tile)
{
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == tile)
            {
                return x;
            }
        }
    }
    return -1;
}`,question:"What is printed?",choices:["4","1","2","-1"],why:["The outer loop goes row by row. The first $ it meets is in row 2 at x 4, and return x ends the function there, before row 3 is read.","1 is the x of the $ in row 3. The search finishes row 2 before it starts row 3, and it returns at the first $.","2 is the y of the first $. The function returns x.","-1 is returned only when there is no $ at all."],answer:0,verify:{out:"4"}},{id:"q4m3-a6",skill:"rewrite",type:"mcq",stem:"A student rewrote AnyAlive without IsAlive. The game counts a character as alive only when its health is above 0.",code:`List<int> health = new List<int>();
health.Add(0);
health.Add(-3);
health.Add(0);
Console.WriteLine(AnyAlive(health));

bool AnyAlive(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] >= 0)
        {
            return true;
        }
    }
    return false;
}`,question:"What is printed?",choices:["True","False","0","It builds, then crashes when it runs (ArgumentOutOfRangeException)."],why:["health[0] is 0, and 0 >= 0 is true, so the function returns true on the first pass. IsAlive uses hp > 0, so the game's AnyAlive gives False for this party.","False is the right answer for a party where nobody is above 0, and it is what hp > 0 gives. The rewrite uses >=.","0 is the index where the function returns. It returns a bool, True or False.","The loop stops at i < health.Count, and the function returns on the first pass anyway."],answer:0,verify:{out:"True"}},{id:"q4m3-b1",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",labels:It,listI:xt,listII:$o,prompt:Tt,rows:[{name:"Names the parameters",levels:["Missing, or names the arguments from the call (typed, partyUp, outside) instead of the parameters.","Names one or two of them, or mixes a parameter with an argument.","command, anyAlive, and escaped, the three parameters of KeepPlaying."]},{name:"Explains the abstraction",levels:["Missing, or about a parameter that does not change the result.","Vague: parameters make the code reusable, with nothing about how the game ends.","The three parameters bring every way the game can end into one procedure, so the game loop makes one call each turn, and a new way to end changes only KeepPlaying."]}],model:`The parameters are command, anyAlive, and escaped.

Each one is a different way the game can end: the player types quit, the whole party is down, or the party gets out. Every one of them changes the answer. KeepPlaying("s", true, false) is true, but making anyAlive false or escaped true makes it false. Because the three facts come in as parameters, the rest of the game does not have to know the rules for ending. Each turn it makes one call, KeepPlaying(typed, partyUp, outside), and gets back true or false. Without the parameters, the same three tests would have to be written out wherever the game checks whether to go on, and adding a fourth way to end would mean finding and changing every copy.`,note:Lt,facts:'The call prints True, then False. KeepPlaying("s", true, false) is True, and changing any one argument makes it False: KeepPlaying("quit", true, false), KeepPlaying("s", false, false), and KeepPlaying("s", true, true) are all False. So all three parameters change the result.',verify:{cases:[{run:`${$o}
${xt}`,out:`True
False`},{run:`Console.WriteLine(KeepPlaying("s", true, false));
Console.WriteLine(KeepPlaying("quit", true, false));
Console.WriteLine(KeepPlaying("s", false, false));
Console.WriteLine(KeepPlaying("s", true, true));
${xt}`,out:`True
False
False
False`}]}},{id:"q4m3-b2",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:ha,listII:la,call:da,prompt:At,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of WalkY.",'A change too vague to try ("change the step").',"A specific change to WalkY that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does (StepY(commands[i]) + y still gives 4).","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with the y it gives for these commands."]}],model:"The other programmer could change StepY(commands[i]) to StepX(commands[i]). StepX is a real function that takes a string and returns an int, so it still builds and runs. But now y moves with a and d instead of w and s. The three w and the one s add nothing, and the d adds 1, so WalkY(commands, 6) gives 7 instead of 4. The player is drawn one row below where they started instead of two rows above it.",note:Ct,factsTable:[["StepX in place of StepY","7: only the d moves y, and the w and s commands count as 0"],["int y = 0; in place of int y = startY;","-2: the moves are added to 0, so the start row is lost"],["int i = 1","5: the first w is skipped"],["y = StepY(commands[i]) + y;","4, still right: adding in the other order gives the same sum, so this is not a logic error"]],verify:{cases:[{run:`${ee}
${te("startY","0","y = y + StepY(commands[i]);")}`,out:"4"},{run:`${ee}
${te("startY","0","y = y + StepX(commands[i]);")}`,out:"7"},{run:`${ee}
${te("0","0","y = y + StepY(commands[i]);")}`,out:"-2"},{run:`${ee}
${te("startY","1","y = y + StepY(commands[i]);")}`,out:"5"},{run:`${ee}
${te("startY","0","y = StepY(commands[i]) + y;")}`,out:"4"}]}}]};var ca="Programs accept input to achieve their intended functionality. Describe at least one valid input to your program and what your program does with that input.",ua="Identify an unexpected or invalid input that a user could provide to your program. Describe the behavior of your program after it receives this input. If it is not possible for your program to accept an unexpected or invalid input, explain why this is the case.",ma="Identify an example output of your program. Explain how this output shows an aspect of your program's functionality.",pa="Describe one piece of documentation that would be appropriate to include with or in your program. Explain how this documentation can be used by another programmer to better understand a particular code segment in your program.",Do="Consider the first selection statement included in the Procedure section of your Personalized Project Reference. Identify the Boolean expression in this selection statement. Identify a specific value or set of values that will cause this expression to evaluate to true. Explain why the specified value(s) will cause the expression to evaluate to true.",fa="Consider the first selection statement included in the Procedure section of your Personalized Project Reference. Identify the Boolean expression in this selection statement. Identify a specific value or set of values that will cause this expression to evaluate to false. Explain why the specified value(s) will cause the expression to evaluate to false.",wa="Consider the list included in part (i) of the List section of your Personalized Project Reference. Explain how the list uses abstraction to manage complexity in your program. Suppose the list was not included in your program. Describe how you would need to adjust the code segment in part (ii) of the List section of your Personalized Project Reference so that it has the same behavior. If it is not possible to have the same behavior without the use of the list, explain why.",ga="Consider the list included in the List section of your Personalized Project Reference. Suppose another programmer adds several new elements to the end of the list. Explain how the code segment in part (ii) of the List section would need to be modified to account for the additional elements. If no changes to the code segment are necessary, explain why this is the case for your program.",ya="Consider the code segment in part (ii) of the List section of your Personalized Project Reference. Suppose another programmer modifies this code segment. Describe a modification the other programmer could make to this code segment that would result in a logic error. Explain why this modification would result in a logic error.",ba="Suppose another programmer provides you with a procedure called checkValidity(value) that returns true if a value passed as an argument is considered valid by the other programmer and returns false otherwise. Using the list identified in the List section of your Personalized Project Reference, explain in detailed steps an algorithm that uses checkValidity to check whether all elements in your list are considered valid by the other programmer. Your explanation must be detailed enough for someone else to write the program code for the algorithm that uses checkValidity.",_o="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.",va="Consider the first iteration statement in the Procedure section of your Personalized Project Reference. Identify the variable(s) that determine when the iteration statement stops iterating. Identify specific values for the variable(s) that will cause the iteration statement to stop. Explain why these value(s) would cause the iteration statement to stop. If there are no such variable(s) or specific value(s), explain how the iteration statement stops.",Go="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Write two calls to your procedure that each cause a different code segment in the procedure to execute. Describe the expected behavior of each call. If it is not possible for two calls to your procedure to cause different code segments to execute, explain why this is the case for your procedure.",ka="Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Suppose another programmer modifies the code within this procedure. Describe a modification the other programmer could make that would cause this procedure to have a logic error. Describe how the behavior of this procedure would change because of the error.",Yo="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Describe the functionality provided by this procedure. Explain how implementing this functionality as a procedure results in your program being easier to maintain than if the functionality were not implemented as a procedure.",Ta="Consider the procedure and procedure call identified in parts (i) and (ii) of the Procedure section of your Personalized Project Reference. Describe the outcome that your procedure call is intended to produce. Write a new procedure call with at least one different argument value that will produce the same outcome, if possible, and explain why this procedure call produces the same outcome. If it is not possible to write a new procedure call that produces the same outcome, explain why this is not possible.",Aa="Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Another programmer is planning to use your procedure in a different program and wants to write some test cases to check whether it will work. Write a procedure call with specific argument(s) that your procedure will accept but will cause your procedure to behave incorrectly. Describe the incorrect behavior. Explain why the incorrect behavior occurs as a result of this call. If it is not possible for a call with accepted arguments to cause your procedure to behave incorrectly, explain why this is the case for your procedure.",o=["Procedure (i)","Procedure (ii)"],ve=["MyFeature.cs","Program.cs"],La='One point, earned or not, as on the exam: a specific valid input and what the program really does with it. "The player types a command and the program answers" names no input and earns nothing.',Ca='One point, earned or not, as on the exam: a specific unexpected or invalid input and what the program really does after it. A valid input earns nothing, and so does "the program crashes" when it does not.',Ia='One point, earned or not, as on the exam: a specific output, close to word for word, and what it shows the program can do. "It prints the list" with no output earns nothing.',xa='One point, earned or not, as on the exam: a particular piece of documentation and a particular code segment it helps another programmer understand. Help for the player, or "comments make code easier to read", earns nothing.',Vo="One point, earned or not, as on the exam: the Boolean expression of the first selection statement, a specific value that makes it true, and why. A value that makes it false, or no specific value, earns nothing.",Wa="One point, earned or not, as on the exam: the Boolean expression of the first selection statement, a specific value that makes it false, and why. A value that makes it true, or no specific value, earns nothing.",qa='One point, earned or not, as on the exam, and only when both halves are there. "The list is not used in part (ii)" earns nothing.',Ra='One point, earned or not, as on the exam. "No change is needed" with no reason earns nothing, and so does a change that is not needed.',Sa='One point, earned or not, as on the exam. A crash is a logic error if the response explains when and why it happens. A syntax error is not, and "the program will not run" with no explanation earns nothing.',Pa="One point, earned or not, as on the exam. The steps earn the point only if they visit every element, pass each element (not its index) to checkValidity, give false when one call is false, and give true only after the loop.",Uo="One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how the list manages complexity instead of the parameters.",Oa="One point, earned or not, as on the exam, and only when both halves are there: the variables, and values for them with the reason they stop the loop.",zo="One point, earned or not, as on the exam. Two calls that run the same code, or calls with no specific arguments, earn nothing.",Ea="One point, earned or not, as on the exam. A crash is a logic error if the response explains when and why it happens. A syntax error is not, and a change outside the procedure earns nothing.",Xo="One point, earned or not, as on the exam, and only when both halves are there. Describing what the procedure does with nothing about maintaining the program earns nothing.",Ma="One point, earned or not, as on the exam, and only when both halves are there. The new call needs at least one different argument value, and the reason has to come from the code.",Na="One point, earned or not, as on the exam. The call needs specific arguments the procedure accepts, and the answer must say what goes wrong and why. A call that does not build earns nothing.",Ft=`string FirstWord(string command)
{
    string[] words = command.Split(' ');
    return words[0];
}
string SecondWord(string command)
{
    string[] words = command.Split(' ');
    if (words.Length < 2) return "";
    return words[1];
}`,$t=e=>`string ReadCommand()
{
    return "${e}";
}`,ai=`string MyFeatureWord()
{
    return "shop";
}

string MyFeatureTitle()
{
    return "THE SHOP LEDGER: everything the party has bought";
}`,a=`int Price(string item)
{
    if (item == "potion") return 5;
    else if (item == "arrow") return 1;
    else if (item == "shield") return 8;
    else return 0;
}`,k=`void Buy(List<string> bought, string item)
{
    if (Price(item) > 0)
    {
        bought.Add(item);
    }
}`,F=`int TimesBought(List<string> bought, string item)
{
    int count = 0;
    for (int i = 0; i < bought.Count; i++)
    {
        if (bought[i] == item)
        {
            count = count + 1;
        }
    }
    return count;
}`,d=`string ShopReport(List<string> bought, string item)
{
    if (bought.Count == 0)
    {
        return "Nothing bought yet.";
    }
    string report = "";
    int spent = 0;
    for (int i = 0; i < bought.Count; i++)
    {
        if (item == "" || bought[i] == item)
        {
            report = report + bought[i] + ", " + Price(bought[i]) + " gold\\n";
            spent = spent + Price(bought[i]);
        }
    }
    return report + "Spent: " + spent + " gold";
}`,Fa=`${ai}
${a}
${k}
${F}
${d}`,ri=`List<string> bought = new List<string>();
string command = ReadCommand();
string verb = FirstWord(command);
if (verb == "buy")
{
    Buy(bought, SecondWord(command));
    Console.WriteLine("Items bought: " + bought.Count);
}
else if (verb == MyFeatureWord())
{
    Console.WriteLine(MyFeatureTitle());
    Console.WriteLine(ShopReport(bought, SecondWord(command)));
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`,Rt=e=>`${ri}
${$t(e)}
${Ft}
${Fa}`,Mt=`string MyFeatureWord()
{
    return "bounties";
}

string MyFeatureTitle()
{
    return "THE BOUNTY BOARD: every monster the party has sworn to hunt";
}`,$=`void Post(List<string> board, string monster)
{
    if (monster != "")
    {
        board.Add(monster);
    }
}`,g=`int BountyGold(List<string> board, string monster, int reward)
{
    int gold = 0;
    for (int i = 0; i < board.Count; i++)
    {
        if (board[i] == monster)
        {
            gold = gold + reward;
        }
    }
    return gold;
}`,c=`string BountyReport(List<string> board, string monster)
{
    if (board.Count == 0)
    {
        return "No bounties taken yet.";
    }
    string report = "";
    int shown = 0;
    for (int i = 0; i < board.Count; i++)
    {
        if (monster == "" || board[i] == monster)
        {
            shown = shown + 1;
            report = report + "Wanted: " + board[i] + "\\n";
        }
    }
    return report + shown + " of " + board.Count + " bounties";
}`,$a=`${Mt}
${$}
${g}
${c}`,Nt=`List<string> board = new List<string> { "Grub", "Bat", "Grub" };
string command = ReadCommand();
string verb = FirstWord(command);
if (verb == "take")
{
    Post(board, SecondWord(command));
    Console.WriteLine("Bounties taken: " + board.Count);
}
else if (verb == MyFeatureWord())
{
    Console.WriteLine(MyFeatureTitle());
    Console.WriteLine(BountyReport(board, SecondWord(command)));
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`,L=e=>`${Nt}
${$t(e)}
${Ft}
${$a}`,O=`List<string> board = new List<string>();
Post(board, "Grub");
Post(board, "Bat");
Post(board, "Grub");`,se='Console.WriteLine(BountyReport(board, ""));',ke=`Wanted: Grub
Wanted: Bat
Wanted: Grub
3 of 3 bounties`,hi=`string MyFeatureWord()
{
    return "relics";
}

string MyFeatureTitle()
{
    return "THE RELIC SHELF: every relic the party has found";
}`,Ae=`void Place(List<string> shelf, string relic)
{
    if (relic != "")
    {
        shelf.Add(relic);
    }
}`,r=`int CountRelic(List<string> shelf, string relic)
{
    int count = 0;
    for (int i = 0; i < shelf.Count; i++)
    {
        if (shelf[i] == relic)
        {
            count = count + 1;
        }
    }
    return count;
}`,jo=`// How many times one relic is on the shelf.
// shelf: every relic found so far. relic: the relic to count, such as crown.
${r}`,u=`string ShelfReport(List<string> shelf, string relic)
{
    if (shelf.Count == 0)
    {
        return "The shelf is empty.";
    }
    if (relic != "" && CountRelic(shelf, relic) == 0)
    {
        return "No " + relic + " on the shelf.";
    }
    string report = "";
    for (int i = 0; i < shelf.Count; i++)
    {
        if (relic == "" || shelf[i] == relic)
        {
            report = report + (i + 1) + ". " + shelf[i] + "\\n";
        }
    }
    return report + "Relics: " + shelf.Count;
}`,Ha=`${hi}
${Ae}
${r}
${u}`,li=`List<string> shelf = new List<string>();
Place(shelf, "crown");
Place(shelf, "idol");
Place(shelf, "crown");
string command = ReadCommand();
if (FirstWord(command) == MyFeatureWord())
{
    Console.WriteLine(MyFeatureTitle());
    Console.WriteLine(ShelfReport(shelf, SecondWord(command)));
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`,St=e=>`${li}
${$t(e)}
${Ft}
${Ha}`,Pt=`List<string> shelf = new List<string>();
Place(shelf, "crown");
Place(shelf, "idol");
Place(shelf, "crown");`,Ot='Console.WriteLine(ShelfReport(shelf, ""));',Et="THE RELIC SHELF: every relic the party has found",Qo=`Console.WriteLine("A potion costs " + Price("potion") + " gold.");
Console.WriteLine("A sword costs " + Price("sword") + " gold.");`,Ko=`List<string> shelf = new List<string>();
Console.WriteLine(ShelfReport(shelf, ""));
Place(shelf, "idol");
Console.WriteLine(ShelfReport(shelf, ""));`,E=`List<string> bought = new List<string>();
Buy(bought, "potion");
Buy(bought, "arrow");
Buy(bought, "potion");`,M='Console.WriteLine(ShopReport(bought, ""));',Ba=`bool AllValid(List<string> board)
{
    for (int i = 0; i < board.Count; i++)
    {
        if (checkValidity(board[i]) == false)
        {
            return false;
        }
    }
    return true;
}
// A stand-in: this programmer counts a name as valid if it starts with a capital letter.
bool checkValidity(string value)
{
    return value.Length > 0 && char.IsUpper(value[0]);
}`,Zo=`List<string> bought = new List<string> { "potion", "arrow", "potion" };
Console.WriteLine("potion: " + TimesBought(bought, "potion"));
Console.WriteLine("shield: " + TimesBought(bought, "shield"));`,Jo=`List<string> board = new List<string> { "Grub", "Bat", "Grub" };
Console.WriteLine("Grub bounties pay " + BountyGold(board, "Grub", 5) + " gold.");`,N=`List<string> board = new List<string> { "Bat", "Grub", "Bat", "Ogre" };
Console.WriteLine(BountyGold(board, "Bat", 4));
Console.WriteLine(BountyGold(board, "Ogre", 10));`,Te=`List<string> shelf = new List<string> { "crown", "idol", "crown" };
Console.WriteLine("crown: " + CountRelic(shelf, "crown"));`,ei=`List<string> shelf = new List<string> { "idol", "crown", "idol", "idol" };
Console.WriteLine("idols: " + CountRelic(shelf, "idol"));
Console.WriteLine("crowns: " + CountRelic(shelf, "crown"));`,ti=`List<string> bought = new List<string> { "potion", "arrow", "potion", "arrow" };
int potions = TimesBought(bought, "potion");
Console.WriteLine("Potions bought: " + potions);`,si=`List<string> board = new List<string> { "Grub", "Bat", "Grub" };
Console.WriteLine(BountyReport(board, ""));
Console.WriteLine(BountyReport(board, "Grub"));`,oi=`List<string> shelf = new List<string> { "crown", "idol", "crown" };
Console.WriteLine(ShelfReport(shelf, "crown"));`,ii=`List<string> board = new List<string> { "Grub", "Bat", "Grub", "Ogre" };
Console.WriteLine(BountyReport(board, "Ogre"));`,ni=`List<string> bought = new List<string>();
Buy(bought, "potion");
Buy(bought, "shield");
Console.WriteLine(ShopReport(bought, ""));`,di={items:[{id:"m2-w01",skill:"wr-io",type:"wr",source:"2024 exam, Set 1, question 1",released:"2024s1-q1",labels:ve,listI:`${ai}

${a}

${k}`,listII:ri,prompt:ca,rows:[{name:"A specific valid input",levels:['Missing, no specific input ("the player types a command"), or an input the program does not accept, like buy sword.',"Names the command, like buy, but not what is typed with it.","A whole input the program accepts, word for word: buy potion, buy arrow, buy shield, or shop."]},{name:"What the program does with it",levels:['Missing, or a behavior the code does not have ("it takes gold from the party").','"It buys the item," with nothing about the list or what is printed.','Follows the input through the code: buy potion makes verb buy, Buy adds potion to bought because Price("potion") is 5, and the program prints Items bought: 1.']}],model:`One valid input is buy potion.

FirstWord(command) is buy, so the first if runs. It calls Buy(bought, "potion"). Inside Buy, Price("potion") is 5, which is more than 0, so potion is added to the end of the list bought. Then the program prints Items bought: 1. The ledger now remembers the potion, so typing shop later shows potion, 5 gold and Spent: 5 gold.`,note:La,facts:`With buy potion typed, the program prints Items bought: 1. With shop typed on an empty ledger, it prints THE SHOP LEDGER: everything the party has bought and then Nothing bought yet. With buy sword typed, Price("sword") is 0, nothing is added, and it prints Items bought: 0. On the quiz, and on the exam about your own code: give an exact input (the feature's word as MyFeatureWord() returns it, or the input that makes MyRecord run) and say what the code does with it, line by line.`,verify:{cases:[{run:Rt("buy potion"),out:"Items bought: 1"},{run:Rt("shop"),out:`THE SHOP LEDGER: everything the party has bought
Nothing bought yet.`},{run:Rt("buy sword"),out:"Items bought: 0"}]}},{id:"m2-w02",skill:"wr-io",type:"wr",source:"2025 exam, Set 2, question 1",released:"2025s2-q1",labels:ve,listI:`${Mt}

${$}`,listII:Nt,prompt:ua,rows:[{name:"A specific unexpected or invalid input",levels:["Missing, no specific input, or a valid input like bounties or take Ogre.",'Describes a kind of input ("a typo") without the exact text.',"An exact input the program does not expect: take with no monster, Bounties with a capital B, or jump."]},{name:"What the program does after it",levels:['Missing, or a behavior the code does not have ("the game crashes").','"It ignores it," with nothing about what is printed or kept.',`What really happens: for take alone, SecondWord gives "", Post adds nothing, and it prints Bounties taken: 3, the same as before. For Bounties, "Bounties" == "bounties" is false, so it prints I don't know that command. Type help.`]}],model:`An unexpected input is take, with no monster after it.

FirstWord(command) is take, so the first if runs. SecondWord(command) is "", because nothing was typed after take. Post checks monster != "", which is false, so nothing is added to board. The program prints Bounties taken: 3, the same number as before, so no empty bounty ends up on the board and nothing crashes.`,note:Ca,facts:"With take typed, it prints Bounties taken: 3. With Bounties typed, it prints I don't know that command. Type help. With bounties Dragon typed, it prints the title and then 0 of 3 bounties. With jump typed, it prints I don't know that command. Type help. On the quiz, and on the exam about your own code: give the feature's word with a capital letter, or with a second word that is not in the list, and say exactly what the program prints.",verify:{cases:[{run:L("take"),out:"Bounties taken: 3"},{run:L("Bounties"),out:"I don't know that command. Type help."},{run:L("bounties Dragon"),out:`THE BOUNTY BOARD: every monster the party has sworn to hunt
0 of 3 bounties`},{run:L("jump"),out:"I don't know that command. Type help."}]}},{id:"m2-w03",skill:"wr-io",type:"wr",source:"2025 exam, Set 1, question 1",released:"2025s1-q1",labels:ve,listI:`${hi}

${u}`,listII:li,prompt:ma,rows:[{name:"A specific output",levels:['Missing, no specific output ("it prints the relics"), or an output the code cannot print.','Part of an output, or one that is close but changed ("Relics found: 3").',"An output close to word for word, like 2. idol and Relics: 3 after relics idol is typed."]},{name:"What it shows the program can do",levels:["Missing, or about the program in general.",'"It shows the relic shelf works," with nothing about what the output proves.',"Ties the output to the feature: the shelf remembers each relic in the order found, and the second word shows only that relic, at its place on the shelf."]}],model:`When the player types relics idol, the program prints the title THE RELIC SHELF: every relic the party has found, then 2. idol, then Relics: 3.

This output shows that the shelf remembers every relic the party has found, in order. The idol was the second relic placed, so it is shown as 2. The second word idol filters the report, so the two crowns are not shown, but Relics: 3 still counts everything on the shelf.`,note:Ia,facts:"With relics typed, the program prints the title, then 1. crown, 2. idol, 3. crown, and Relics: 3. With relics idol it prints the title, 2. idol and Relics: 3. With relics orb it prints the title and No orb on the shelf. On the quiz, and on the exam about your own code: copy one output of the command word for word, after the thing the list remembers has happened, and say what it shows the feature remembers.",verify:{cases:[{run:St("relics idol"),out:`${Et}
2. idol
Relics: 3`},{run:St("relics"),out:`${Et}
1. crown
2. idol
3. crown
Relics: 3`},{run:St("relics orb"),out:`${Et}
No orb on the shelf.`}]}},{id:"m2-w04",skill:"wr-io",type:"wr",source:"2026 exam, question 1",released:"2026-q1",labels:ve,listI:jo,listII:Te,prompt:pa,rows:[{name:"A particular piece of documentation",levels:['Missing, documentation for the player (the help screen), or "comments" with nothing specific.','Names a kind of documentation ("a comment above the procedure") without what it says.',"Names it and what it says: the two comment lines above CountRelic, which say what it returns and what shelf and relic are for."]},{name:"How another programmer uses it on a particular code segment",levels:['Missing, or "it makes the code easier to read" with no code segment.',"Says it helps another programmer, but not with which code or how.","Names the code segment, CountRelic, and how the comments help: they say a call needs the shelf and the relic to count, and gives back how many times that relic is there, so another programmer can call it without reading the loop."]}],model:`One piece of documentation is the two comment lines above CountRelic. The first line says what the procedure does: it gives how many times one relic is on the shelf. The second line says what each parameter is for: shelf is every relic found so far, and relic is the one to count, such as crown.

Another programmer who wants to count relics can read those two lines and write CountRelic(shelf, "crown") without working through the loop. The second line also tells them that relic is one name, like crown, and not a number or a position on the shelf.`,note:xa,facts:'CountRelic(shelf, "crown") is 2 for crown, idol, crown, so the line prints crown: 2. About your own code on the quiz: name the two comment lines above the procedure on your Personalized Project Reference, quote what they say, and say how they help another programmer call or change it.',verify:{cases:[{run:`${Te}
${jo}`,out:"crown: 2"}]}},{id:"m2-w05",skill:"wr-select",type:"wr",source:"2025 exam, Set 1, question 2(a)",released:"2025s1-2a",labels:o,listI:a,listII:Qo,prompt:Do,rows:[{name:"The Boolean expression and a value that makes it true",levels:['Missing, an expression from further down the chain (item == "arrow"), a value that makes it false ("sword", or "Potion" with a capital), or no specific value.','Names item == "potion" but gives no specific value ("when the item is right").','item == "potion", the first if in Price, with the value "potion" passed in as item.']},{name:"Why that value makes it true",levels:["Missing, or a reason the code does not give.",'"Because it matches," with nothing about the two strings.','When item is "potion", the two strings are exactly the same, so == gives true and Price returns 5.']}],model:`The first selection statement is if (item == "potion") in Price. Its Boolean expression is item == "potion".

The value "potion" makes it true, as in the call Price("potion"). The parameter item is then "potion", and == on strings is true only when the two strings are exactly the same, letter for letter. They are, so the expression is true, Price returns 5, and the line prints A potion costs 5 gold.`,note:Vo,facts:'The two lines print A potion costs 5 gold. and A sword costs 0 gold. Price("Potion") is 0: == is exact, so a capital P makes every test false. On the quiz, and on the exam about your own code: name the Boolean expression in the first if of the Procedure section (for the command, verb == MyFeatureWord() or command == MyFeatureWord()), give a value that makes it true, such as the word exactly as MyFeatureWord() returns it, and say the two strings are equal.',verify:{cases:[{run:`${Qo}
${a}`,out:`A potion costs 5 gold.
A sword costs 0 gold.`},{run:`Console.WriteLine(Price("Potion"));
${a}`,out:"0"}]}},{id:"m2-w06",skill:"wr-select",type:"wr",source:"2025 exam, Set 2, question 2(a)",released:"2025s2-2a",labels:o,listI:Mt,listII:Nt,prompt:fa,rows:[{name:"The Boolean expression and a value that makes it false",levels:["Missing, the else if instead of the first if, a value that makes it true (take Grub, since verb is only the first word), or no specific value.",'Names verb == "take" but gives no specific input.','verb == "take", with an input that makes it false, like bounties, help, or Take Grub with a capital T.']},{name:"Why that value makes it false",levels:["Missing, or a reason the code does not give.",'"Because it is a different command," with nothing about verb.','verb is the first word typed. For bounties, verb is "bounties", which is not exactly "take", so == gives false and the program goes on to the else if.']}],model:`The first selection statement is if (verb == "take"), so its Boolean expression is verb == "take".

If the player types bounties, then verb is FirstWord("bounties"), which is "bounties". "bounties" and "take" are not the same string, so the expression is false. The first if is skipped, and the else if runs and prints the board.`,note:Wa,facts:`With bounties typed, the program prints the title and then Wanted: Grub, Wanted: Bat, Wanted: Grub and 3 of 3 bounties. With Take Grub typed, verb is "Take", the expression is false, and it prints I don't know that command. Type help. With take Grub typed, the expression is true and it prints Bounties taken: 4. On the quiz, and on the exam about your own code: name the expression in the first if of the Procedure section, give an input that makes it false, such as another command or the word with a capital letter, and say the strings are not equal.`,verify:{cases:[{run:L("bounties"),out:`THE BOUNTY BOARD: every monster the party has sworn to hunt
${ke}`},{run:L("Take Grub"),out:"I don't know that command. Type help."},{run:L("take Grub"),out:"Bounties taken: 4"}]}},{id:"m2-w07",skill:"wr-select",type:"wr",source:"2025 exam, Set 1, question 2(a)",released:"2025s1-2a",labels:o,listI:u,listII:Ko,prompt:Do,rows:[{name:"The Boolean expression and a value that makes it true",levels:['Missing, the second if (relic != "" && ...), a value that makes it false (a shelf with the idol on it), or no specific value.',"Names shelf.Count == 0 but gives no specific value.","shelf.Count == 0, with an empty shelf, so shelf.Count is 0, as in the first call in Procedure (ii)."]},{name:"Why that value makes it true",levels:["Missing, or a reason the code does not give.",'"Because the shelf is empty," with nothing about Count.',"Count is how many relics the list holds. With nothing placed, Count is 0, and 0 == 0 is true, so ShelfReport returns The shelf is empty. before the loop."]}],model:`The first selection statement in ShelfReport is if (shelf.Count == 0), so the Boolean expression is shelf.Count == 0.

It is true when shelf has no relics, so shelf.Count is 0. That happens in the first call in Procedure (ii), because nothing has been placed yet. 0 == 0 is true, so ShelfReport returns The shelf is empty. After Place(shelf, "idol"), Count is 1, the expression is false, and the second call shows 1. idol.`,note:Vo,facts:"Procedure (ii) prints The shelf is empty., then 1. idol and Relics: 1. On the quiz, and on the exam about your own code: find the first if in the Procedure section; in a MyReport it is often entries.Count == 0, which an empty list makes true.",verify:{cases:[{run:`${Ko}
${Ae}
${r}
${u}`,out:`The shelf is empty.
1. idol
Relics: 1`}]}},{id:"m2-w08",skill:"wr-listuse",type:"wr",source:"2026 exam, question 2(c)",released:"2026-2c",listI:O,listII:c,call:se,prompt:wa,rows:[{name:"How the list manages complexity",levels:["Missing, or about lists in general with nothing about board.",'"It stores the bounties," with nothing about why one list makes the code simpler.',"One name, board, holds every bounty taken, however many, and one loop in BountyReport goes over all of them by index up to board.Count."]},{name:"How List (ii) would change without it, or why it cannot",levels:['Missing, "the list is not used in part (ii)," or a change that does not fit the code.',"Says it would be harder without the list, with nothing about BountyReport.","Not possible: the player can take any number of bounties, and that number is not known before the game runs. Separate variables (bounty1, bounty2, bounty3) would hold only a fixed number, and BountyReport would need its own if and line for each one in place of the loop."]}],model:`The list board manages complexity because one name holds every bounty the party takes, however many there are. BountyReport needs only one loop, from i = 0 while i < board.Count, to show every one of them, with the same if for each.

Without the list, it is not possible to get the same behavior. The player can type take as many times as they like, so the number of bounties is not known before the game runs. I would need separate variables like bounty1, bounty2 and bounty3, and BountyReport would need a separate if and a separate line for each variable instead of the loop. That only works up to the number of variables I wrote, so the fourth bounty would be lost.`,note:qa,facts:'BountyReport(board, "") prints Wanted: Grub, Wanted: Bat, Wanted: Grub, then 3 of 3 bounties. After Post(board, "Ogre"); the same call prints four Wanted lines and 4 of 4 bounties, with no change to BountyReport. On the quiz, and on the exam about your own code: say the list holds every entry under one name and one loop shows them all, then say that without it the code would need a variable and a line per entry, which cannot hold a number of entries the game does not know ahead of time.',verify:{cases:[{run:`${O}
${se}
${$}
${c}`,out:ke},{run:`${O}
Post(board, "Ogre");
${se}
${$}
${c}`,out:`Wanted: Grub
Wanted: Bat
Wanted: Grub
Wanted: Ogre
4 of 4 bounties`}]}},{id:"m2-w09",skill:"wr-listuse",type:"wr",source:"2025 exam, Set 1, question 2(c)",released:"2025s1-2c",listI:Pt,listII:u,call:Ot,prompt:ga,rows:[{name:"What List (ii) does with the new elements",levels:["Missing, or says ShelfReport must be rewritten for the new relics.",'"No change is needed," with nothing about what happens to the new relics.',"No change is needed: ShelfReport shows the new relics too, numbered after the old ones, and Relics: counts them."]},{name:"Why, from the code",levels:["Missing, or a reason that is not about ShelfReport.",'Vague: "the loop goes through the list."',"The loop runs while i < shelf.Count, and the last line uses shelf.Count. Count grows when relics are added, so the loop gets one more pass for each new relic, with no number in the code to change."]}],model:"No change to ShelfReport is needed. Its loop runs while i < shelf.Count, and shelf.Count is how many relics are on the shelf right now. If another programmer adds an orb and another crown to the end, shelf.Count goes from 3 to 5, so the loop makes 5 passes and shows them as 4. orb and 5. crown. The last line also uses shelf.Count, so it says Relics: 5.",note:Ra,facts:'ShelfReport(shelf, "") prints 1. crown, 2. idol, 3. crown and Relics: 3. After Place(shelf, "orb"); Place(shelf, "crown"); the same call prints five numbered relics and Relics: 5. On the quiz, and on the exam about your own code: point at the loop condition in List (ii), i < entries.Count, and say Count grows with the list; if the loop has a number typed in place of Count, say that number must change.',verify:{cases:[{run:`${Pt}
${Ot}
${Ae}
${r}
${u}`,out:`1. crown
2. idol
3. crown
Relics: 3`},{run:`${Pt}
Place(shelf, "orb");
Place(shelf, "crown");
${Ot}
${Ae}
${r}
${u}`,out:`1. crown
2. idol
3. crown
4. orb
5. crown
Relics: 5`}]}},{id:"m2-w10",skill:"wr-listuse",type:"wr",source:"2025 exam, Set 2, question 2(b)",released:"2025s2-2b",listI:E,listII:d,call:M,prompt:ya,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the Buy calls in List (i) instead of ShopReport.",'A change too vague to try ("change the loop").',"A specific change inside ShopReport that builds and runs, like int i = 1."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does.","Says the report would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with what it prints for this ledger."]}],model:'The other programmer could change int i = 0 to int i = 1. It still builds and runs, but the loop starts at the second item, so bought[0], the first potion, is never shown or added to spent. ShopReport(bought, "") prints arrow, 1 gold and potion, 5 gold, then Spent: 6 gold, when the party really spent 11 gold on three items.',note:Sa,facts:"As written, the call prints potion, 5 gold, arrow, 1 gold, potion, 5 gold and Spent: 11 gold. With int i = 1 it prints two lines and Spent: 6 gold. With && in place of ||, an empty item matches nothing and it prints only Spent: 0 gold. With Price(bought[0]) in place of Price(bought[i]) in the spent line, it says Spent: 15 gold. With i <= bought.Count it crashes with an ArgumentOutOfRangeException on the last pass, when i is 3. On the quiz, and on the exam about your own code: change one thing in the List (ii) loop (the start, the condition, or [i]) and say exactly what would come out wrong for a list you name.",verify:{cases:[{run:`${E}
${M}
${a}
${k}
${d}`,out:`potion, 5 gold
arrow, 1 gold
potion, 5 gold
Spent: 11 gold`},{run:`${E}
${M}
${a}
${k}
${d.replace("int i = 0","int i = 1")}`,out:`arrow, 1 gold
potion, 5 gold
Spent: 6 gold`},{run:`${E}
${M}
${a}
${k}
${d.replace("||","&&")}`,out:"Spent: 0 gold"},{run:`${E}
${M}
${a}
${k}
${d.replace("spent + Price(bought[i])","spent + Price(bought[0])")}`,out:`potion, 5 gold
arrow, 1 gold
potion, 5 gold
Spent: 15 gold`},{run:`${E}
${M}
${a}
${k}
${d.replace("i < bought.Count","i <= bought.Count")}`,crash:"ArgumentOutOfRangeException"}]}},{id:"m2-w11",skill:"wr-listuse",type:"wr",source:"2024 exam, Set 1, question 2(c)",released:"2024s1-2c",listI:O,listII:c,call:se,prompt:ba,rows:[{name:"Visits every element and passes each one to checkValidity",levels:["Missing, checks only one bounty, or passes the index i (or the whole list board) to checkValidity.","Loops over board, but too vague to code: no start or stop, or it is unclear what is passed.","Starts i at 0 and keeps going while i < board.Count, calling checkValidity(board[i]) on each pass, so each call gets one monster name."]},{name:"Returns the right answer at the right time",levels:["Missing, or returns true as soon as one name is valid.","Returns false for an invalid name, but does not say when true is returned, or returns true inside the loop.","Returns false as soon as one call gives false, and returns true only after the loop has checked every bounty."]}],model:`1. Write a procedure AllValid that takes the list board.
2. Set i to 0.
3. While i is less than board.Count, call checkValidity(board[i]). This passes one monster name, like "Bat", not the number i.
4. If that call returns false, stop and return false. One invalid bounty is enough.
5. If it returns true, add 1 to i and go back to step 3.
6. When the loop ends, every bounty has been checked and none was invalid, so return true.`,note:Pa,facts:`A C# version of these steps, with a stand-in checkValidity that accepts a name starting with a capital letter, gives True for Grub, Bat, Grub. After Post(board, "grub"); it gives False. Calling checkValidity(board) does not build (CS1503): board is a whole list, and checkValidity takes one string. On the quiz, and on the exam about your own code: write the same steps with the list's own name, a loop to its Count, and checkValidity on each entry, list[i].`,verify:{cases:[{run:`${O}
${se}
${$}
${c}`,out:ke},{run:`${O}
Console.WriteLine(AllValid(board));
Post(board, "grub");
Console.WriteLine(AllValid(board));
${$}
${Ba}`,out:`True
False`},{run:`List<string> board = new List<string> { "Grub", "Bat" };
Console.WriteLine(AllValid(board));
bool AllValid(List<string> board)
{
    if (checkValidity(board) == false)
    {
        return false;
    }
    return true;
}
bool checkValidity(string value)
{
    return value.Length > 0 && char.IsUpper(value[0]);
}`,error:"CS1503"}]}},{id:"m2-w12",skill:"wr-count",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:o,listI:F,listII:Zo,prompt:_o,rows:[{name:"The parameters, from the procedure header",levels:['Missing, or names the arguments "potion" and "shield", or the variable count, instead of the parameters.',"Names one of bought and item, but not both, or mixes in an argument.","bought and item, from the header TimesBought(List<string> bought, string item)."]},{name:"How the parameters manage complexity",levels:["Missing, or explains how the list manages complexity instead of the parameters.",'Vague: "it makes the code reusable," with nothing about what bought and item change.','One procedure counts any item in any ledger: the value passed in as item decides what the if compares with, so TimesBought(bought, "potion") and TimesBought(bought, "shield") use the same loop. Without item, there would be one procedure per item.']}],model:`The parameters are bought and item, in the header int TimesBought(List<string> bought, string item).

item lets one procedure count any item. The value passed in as item is what the if compares each entry with, so TimesBought(bought, "potion") gives 2 and TimesBought(bought, "shield") gives 0 with the same code. Without item, I would need CountPotions, CountArrows and CountShields, each with its own copy of the loop. bought lets the procedure count in whatever list is passed in, so it works on the party's ledger or on a test list.`,note:Uo,facts:"The two lines print potion: 2 and shield: 0. On the quiz, and on the exam about your own code: name the two parameters of MyCount, entries and word, from its header, and say word lets one procedure count anything in the list.",verify:{cases:[{run:`${Zo}
${F}`,out:`potion: 2
shield: 0`}]}},{id:"m2-w13",skill:"wr-count",type:"wr",source:"2026 exam, question 2(a)",released:"2026-2a",labels:o,listI:g,listII:Jo,prompt:va,rows:[{name:"The variables that decide when it stops",levels:["Missing, or names something that does not stop the loop: monster, reward, or gold.","Names only one of the two: i, or board.Count.","i and board.Count, the two sides of the condition i < board.Count."]},{name:"Values that stop it, and why",levels:['Missing, values that would not stop it (i is 2), or "it stops when it finds Grub" (it checks them all).',"Gives values with no reason, or a reason with no values.","For this call board.Count is 3, so when i becomes 3, 3 < 3 is false and the loop ends after the last Grub is checked."]}],model:`The first iteration statement is the for loop in BountyGold. The variables that decide when it stops are i and board.Count, because the loop keeps going only while i < board.Count.

In the call in Procedure (ii), board holds Grub, Bat, Grub, so board.Count is 3. i starts at 0 and goes up by 1 after each pass. After the pass for the second Grub, i becomes 3. Then 3 < 3 is false, so the loop stops, and BountyGold returns 10.`,note:Oa,facts:"The line prints Grub bounties pay 10 gold. A copy that prints i after the loop shows it stopped with i = 3 and board.Count = 3. About your own code on the quiz: name the variables in the condition of the first loop in your Procedure section (in a MyCount, i and entries.Count), give their values for a real call, and say why the condition is then false.",verify:{cases:[{run:`${Jo}
${g}`,out:"Grub bounties pay 10 gold."},{run:`List<string> board = new List<string> { "Grub", "Bat", "Grub" };
int i = 0;
for (i = 0; i < board.Count; i++)
{
}
Console.WriteLine("stopped with i = " + i + " and board.Count = " + board.Count);`,out:"stopped with i = 3 and board.Count = 3"}]}},{id:"m2-w14",skill:"wr-count",type:"wr",source:"2024 exam, Set 1, question 2(b)",released:"2024s1-2b",labels:o,listI:r,listII:Te,prompt:Go,rows:[{name:"Two calls with specific arguments that run different code",levels:['Missing, calls with no specific arguments, or two calls that run the same code (CountRelic(shelf, "crown") and CountRelic(shelf, "idol") both run count = count + 1).',"Two calls that do run different code, but without saying which code each one runs.",'Two calls such as CountRelic(shelf, "idol"), which runs count = count + 1 once, and CountRelic(shelf, "orb"), which never runs it.']},{name:"The expected behavior of each call",levels:["Missing, or results the code does not give.","Gives what one call returns, but not the other.",'CountRelic(shelf, "idol") returns 1, because the if is true once. CountRelic(shelf, "orb") returns 0, because the if is false on every pass.']}],model:`First call: CountRelic(shelf, "idol"), with shelf holding crown, idol, crown. The loop checks all three relics. The if is true once, when i is 1, so count = count + 1 runs once, and the call returns 1.

Second call: CountRelic(shelf, "orb"). The loop still checks all three relics, but the if is false every time, so count = count + 1 never runs, and the call returns 0.

The first call runs the code inside the if and the second never does.`,note:zo,facts:'CountRelic(shelf, "idol") is 1, CountRelic(shelf, "orb") is 0, and CountRelic(new List<string>(), "crown") is 0, since the loop body never runs. On the quiz, and on the exam about your own code: write one call to MyCount with a word that is in the list and one with a word that is not, and say which one runs the line that adds 1.',verify:{cases:[{run:`${Te}
${r}`,out:"crown: 2"},{run:`List<string> shelf = new List<string> { "crown", "idol", "crown" };
Console.WriteLine(CountRelic(shelf, "idol"));
Console.WriteLine(CountRelic(shelf, "orb"));
Console.WriteLine(CountRelic(new List<string>(), "crown"));
${r}`,out:`1
0
0`}]}},{id:"m2-w15",skill:"wr-count",type:"wr",source:"2025 exam, Set 1, question 2(b)",released:"2025s1-2b",labels:o,listI:g,listII:N,prompt:ka,rows:[{name:"A modification inside the procedure that still builds",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the calls in Procedure (ii) instead of BountyGold.",'A change too vague to try ("change the if").',"A specific change inside BountyGold that builds and runs, like gold = reward; in place of gold = gold + reward;."]},{name:"How the behavior changes",levels:["Missing, or the result described is not what the changed code does.","Says BountyGold would be wrong, without saying what it returns now.","Says what BountyGold returns now for a call, and what it should return."]}],model:'The other programmer could change gold = gold + reward; to gold = reward;. It still builds and runs, but now gold is set to one reward each time a match is found, instead of growing. BountyGold(board, "Bat", 4) returns 4 instead of 8, even though two Bats are on the board, so the party would be paid for only one of them. A monster that is on the board once, like the Ogre, still gives the right gold, 10, so the error only shows when a bounty is taken twice.',note:Ea,facts:'As written, the calls print 8 and 10. With gold = reward; they print 4 and 10. With gold = gold + 1; they print 2 and 1. With board[i] == "monster" in quotation marks they print 0 and 0. With int i = 1 they print 4 and 10, since the first Bat is skipped. On the quiz, and on the exam about your own code: describe one change inside MyCount, such as count = 1; or a return inside the loop, and say what a call you name would return then instead of now.',verify:{cases:[{run:`${N}
${g}`,out:`8
10`},{run:`${N}
${g.replace("gold = gold + reward;","gold = reward;")}`,out:`4
10`},{run:`${N}
${g.replace("gold = gold + reward;","gold = gold + 1;")}`,out:`2
1`},{run:`${N}
${g.replace("board[i] == monster",'board[i] == "monster"')}`,out:`0
0`},{run:`${N}
${g.replace("int i = 0","int i = 1")}`,out:`4
10`}]}},{id:"m2-w16",skill:"wr-count",type:"wr",source:"2025 exam, Set 2, question 2(c)",released:"2025s2-2c",labels:o,listI:r,listII:ei,prompt:Yo,rows:[{name:"The functionality the procedure provides",levels:['Missing, or a description that does not fit the code ("it adds a relic to the shelf").','"It counts relics," with nothing about which ones.',"CountRelic gives how many entries on the shelf are exactly the relic passed in."]},{name:"How a procedure makes the program easier to maintain",levels:["Missing, or about what the procedure does with nothing about changing the program later.",'"It is easier to change," with no example of a change.',"The counting is written once and called in more than one place (the count line, and the second if in ShelfReport), so one change to CountRelic, such as ignoring capital letters, fixes every call at once."]}],model:`CountRelic gives how many relics on the shelf are exactly the relic passed in. For the shelf idol, crown, idol, idol, CountRelic(shelf, "idol") is 3 and CountRelic(shelf, "crown") is 1.

Because the counting is a procedure, the loop is written in one place and called wherever a count is needed: by the two lines in Procedure (ii), and by the second if in ShelfReport. If I wanted the count to ignore capital letters, so that Idol counts as idol, I would change the one if inside CountRelic, and every call would count the new way. Without the procedure, the same loop would be copied into each place, and I would have to find and fix every copy.`,note:Xo,facts:"The two lines print idols: 3 and crowns: 1. On the quiz, and on the exam about your own code: say what MyCount returns, then name the places that call it (the command's line, and the first lines of MyReport) and say one change to MyCount fixes them all.",verify:{cases:[{run:`${ei}
${r}`,out:`idols: 3
crowns: 1`}]}},{id:"m2-w17",skill:"wr-count",type:"wr",source:"2024 exam, Set 2, question 2(b)",released:"2024s2-2b",labels:o,listI:F,listII:ti,prompt:Ta,rows:[{name:"The outcome of the call in Procedure (ii)",levels:['Missing, or about TimesBought in general with nothing about this list and "potion".',"Says it counts potions, but not what this call gives or prints.",'TimesBought(bought, "potion") returns 2, so potions is 2 and the line prints Potions bought: 2.']},{name:"A new call with the same outcome, and why",levels:['Missing, the same arguments again, or a call that gives a different number (like TimesBought(bought, "shield"), which gives 0).',"A call that does give 2, with no reason, or a reason with no call.",'A call such as TimesBought(bought, "arrow"), with the reason: arrow is also in the list exactly twice, so the if is true twice and count ends at 2.']}],model:`The call TimesBought(bought, "potion") is meant to find how many potions the party has bought. potion is in the list twice, at index 0 and index 2, so the if is true twice and the call returns 2. The program prints Potions bought: 2.

A new call with a different argument is TimesBought(bought, "arrow"). arrow is also in the list exactly twice, at index 1 and index 3, so count goes up twice and the call returns 2. potions would be 2, and the line would still print Potions bought: 2.`,note:Ma,facts:'TimesBought(bought, "potion") and TimesBought(bought, "arrow") are both 2, so both print Potions bought: 2. TimesBought(bought, "shield") is 0. On the quiz, and on the exam about your own code: give the outcome of the MyCount call shown, then a call with a different word or list that gives the same number, and say why from the list.',verify:{cases:[{run:`${ti}
${F}`,out:"Potions bought: 2"},{run:`List<string> bought = new List<string> { "potion", "arrow", "potion", "arrow" };
Console.WriteLine(TimesBought(bought, "arrow"));
Console.WriteLine(TimesBought(bought, "shield"));
${F}`,out:`2
0`}]}},{id:"m2-w18",skill:"wr-report",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:o,listI:c,listII:si,prompt:_o,rows:[{name:"The parameters, from the procedure header",levels:['Missing, or names the arguments ("" or "Grub") or the variables report and shown instead of the parameters.',"Names one of board and monster, but not both, or mixes in an argument.","board and monster, from the header BountyReport(List<string> board, string monster)."]},{name:"How the parameters manage complexity",levels:["Missing, or explains how the list manages complexity instead of the parameters.",'Vague: "it makes the code reusable," with nothing about what monster changes.','One procedure makes every report: monster is "" for the whole board or a name for just that monster, so the same loop and if give both, with no separate procedure for each monster.']}],model:`The parameters are board and monster, in the header string BountyReport(List<string> board, string monster).

monster lets one procedure make every report. When monster is "", the if inside the loop is true for every bounty, so BountyReport(board, "") shows all three. When monster is "Grub", the same if is true only for Grubs, so BountyReport(board, "Grub") shows two. Without monster, I would need one procedure for the whole board and another for each kind of monster, each with its own copy of the loop. board lets the same procedure report on whatever list is passed in.`,note:Uo,facts:'BountyReport(board, "") prints three Wanted lines and 3 of 3 bounties. BountyReport(board, "Grub") prints two and 2 of 3 bounties. On the quiz, and on the exam about your own code: name entries and filter from the MyReport header and say filter lets one procedure show the whole list or only one word.',verify:{cases:[{run:`${si}
${c}`,out:`${ke}
Wanted: Grub
Wanted: Grub
2 of 3 bounties`}]}},{id:"m2-w19",skill:"wr-report",type:"wr",source:"2024 exam, Set 1, question 2(b)",released:"2024s1-2b",labels:o,listI:u,listII:oi,prompt:Go,rows:[{name:"Two calls with specific arguments that run different code",levels:['Missing, calls with no specific arguments, or two calls that run the same code (ShelfReport(shelf, "crown") and ShelfReport(shelf, "idol") both reach the loop).',"Two calls that do run different code, but without saying which code each one runs.",'Two calls that end in different places, such as ShelfReport(shelf, ""), which reaches the loop, and ShelfReport(shelf, "orb"), which returns from the second if. An empty list, which returns from the first if, also works.']},{name:"The expected behavior of each call",levels:["Missing, or results the code does not give.","Gives what one call returns, but not the other.",'ShelfReport(shelf, "") gives all three relics, numbered, and Relics: 3. ShelfReport(shelf, "orb") gives No orb on the shelf.']}],model:`First call: ShelfReport(shelf, ""), with shelf holding crown, idol, crown. The shelf is not empty and relic is "", so both ifs at the top are false and the loop runs. relic == "" is true on every pass, so the report is 1. crown, 2. idol, 3. crown and Relics: 3.

Second call: ShelfReport(shelf, "orb"). The shelf is not empty, but relic is not "" and CountRelic(shelf, "orb") is 0, so the second if is true. It returns No orb on the shelf. right away, and the loop never runs.`,note:zo,facts:'ShelfReport(shelf, "crown") gives 1. crown, 3. crown and Relics: 3. ShelfReport(shelf, "") gives all three and Relics: 3. ShelfReport(shelf, "orb") gives No orb on the shelf. ShelfReport(new List<string>(), "") gives The shelf is empty. On the quiz, and on the exam about your own code: write two calls to MyReport, such as an empty filter and a filter that is not in the list (or an empty list), and say which return each one reaches and what it gives.',verify:{cases:[{run:`${oi}
${r}
${u}`,out:`1. crown
3. crown
Relics: 3`},{run:`List<string> shelf = new List<string> { "crown", "idol", "crown" };
Console.WriteLine(ShelfReport(shelf, ""));
Console.WriteLine(ShelfReport(shelf, "orb"));
Console.WriteLine(ShelfReport(new List<string>(), ""));
${r}
${u}`,out:`1. crown
2. idol
3. crown
Relics: 3
No orb on the shelf.
The shelf is empty.`}]}},{id:"m2-w20",skill:"wr-report",type:"wr",source:"2025 exam, Set 2, question 2(c)",released:"2025s2-2c",labels:o,listI:c,listII:ii,prompt:Yo,rows:[{name:"The functionality the procedure provides",levels:['Missing, or a description that does not fit the code ("it adds a bounty").','"It shows the bounties," with nothing about the filter or the count line.',"BountyReport gives the board as one string: a Wanted line for every bounty, or only the ones that are exactly monster, then how many were shown out of the whole board."]},{name:"How a procedure makes the program easier to maintain",levels:["Missing, or about what the procedure does with nothing about changing the program later.",'"It is easier to change," with no example of a change.',"The report is built in one place, so a change to how it looks, such as Hunt: in place of Wanted:, is made once inside BountyReport and every call shows it, whole board or one monster."]}],model:`BountyReport gives the bounty board as one string. If monster is "", it has a Wanted line for every bounty. If monster is a name, it has a line only for the bounties that are exactly that name. It ends with how many lines were shown out of the whole board, so BountyReport(board, "Ogre") gives Wanted: Ogre and 1 of 4 bounties.

Because the report is a procedure, the loop that builds it is written once. If I want every line to say Hunt: instead of Wanted:, I change one line inside BountyReport, and the full board and every one-monster report change together. Without the procedure, the loop would be copied for each way the board is shown, and I would have to change each copy and could miss one.`,note:Xo,facts:'BountyReport(board, "Ogre") prints Wanted: Ogre and 1 of 4 bounties. On the quiz, and on the exam about your own code: say what MyReport gives back, with and without a filter, and name one change to how the report looks that is made once, inside MyReport, for every call.',verify:{cases:[{run:`${ii}
${c}`,out:`Wanted: Ogre
1 of 4 bounties`}]}},{id:"m2-w21",skill:"wr-report",type:"wr",source:"2026 exam, question 2(b)",released:"2026-2b",labels:o,listI:d,listII:ni,prompt:Aa,rows:[{name:"A specific call the procedure accepts",levels:['Missing, a call with no specific arguments ("a list with a bad item"), or a call that does not build (ShopReport("potion"), with no list).','A call that builds, but one that ShopReport handles correctly, like ShopReport(bought, "arrow").','A call with specific arguments that builds and runs, like ShopReport(new List<string> { "potion", "sword" }, "") or ShopReport(bought, "Potion").']},{name:"The incorrect behavior, and why it happens",levels:['Missing, or a result the code does not give ("it crashes").',"Says the report would be wrong, without saying what it shows.",'What it shows and why: the sword is listed as sword, 0 gold, because Price("sword") falls to the else and returns 0, and ShopReport never checks that an item was sold. (For "Potion", == is exact, so no line matches and it says Spent: 0 gold.)']}],model:`A call that ShopReport accepts but gets wrong is ShopReport(new List<string> { "potion", "sword" }, ""). Both arguments are the right types, so it builds and runs.

It returns potion, 5 gold, then sword, 0 gold, then Spent: 5 gold. That is wrong: the shop does not sell swords, so a sword should not be in the ledger at all, and nothing costs 0 gold. It happens because ShopReport trusts the list it is given. In my game only Buy adds to bought, and Buy skips anything with a price of 0, but another program could pass in any list. Price("sword") reaches the else and returns 0, and ShopReport prints that line anyway.`,note:Na,facts:'Procedure (ii) prints potion, 5 gold, shield, 8 gold and Spent: 13 gold. ShopReport(new List<string> { "potion", "sword" }, "") prints potion, 5 gold, sword, 0 gold and Spent: 5 gold. ShopReport(bought, "Potion") prints only Spent: 0 gold. About your own code on the quiz: write a call to the procedure on your Personalized Project Reference with exact arguments it accepts but handles badly (a word with a capital letter, an empty string, a list built some other way), and say what goes wrong and which line causes it; if every accepted call works, say why.',verify:{cases:[{run:`${ni}
${a}
${k}
${d}`,out:`potion, 5 gold
shield, 8 gold
Spent: 13 gold`},{run:`Console.WriteLine(ShopReport(new List<string> { "potion", "sword" }, ""));
List<string> bought = new List<string> { "potion", "shield" };
Console.WriteLine(ShopReport(bought, "Potion"));
${a}
${d}`,out:`potion, 5 gold
sword, 0 gold
Spent: 5 gold
Spent: 0 gold`}]}}]};var Da="Describe one piece of documentation that would be appropriate to include with or in your program. Explain how this documentation can be used by another programmer to better understand a particular code segment in your program.",Ht="Consider the first selection statement included in the Procedure section of your Personalized Project Reference. Identify the Boolean expression in this selection statement. Identify a specific value or set of values that will cause this expression to evaluate to true. Explain why the specified value(s) will cause the expression to evaluate to true.",Bt="Consider the list included in part (i) of the List section of your Personalized Project Reference. Explain how the list uses abstraction to manage complexity in your program. Suppose the list was not included in your program. Describe how you would need to adjust the code segment in part (ii) of the List section of your Personalized Project Reference so that it has the same behavior. If it is not possible to have the same behavior without the use of the list, explain why.",_a="Consider the first iteration statement in the Procedure section of your Personalized Project Reference. Identify the variable(s) that determine when the iteration statement stops iterating. Identify specific values for the variable(s) that will cause the iteration statement to stop. Explain why these value(s) would cause the iteration statement to stop. If there are no such variable(s) or specific value(s), explain how the iteration statement stops.",ci="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Write two calls to your procedure that each cause a different code segment in the procedure to execute. Describe the expected behavior of each call. If it is not possible for two calls to your procedure to cause different code segments to execute, explain why this is the case for your procedure.",ui="Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Suppose another programmer modifies the code within this procedure. Describe a modification the other programmer could make that would cause this procedure to have a logic error. Describe how the behavior of this procedure would change because of the error.",Ga="Consider the code segment in part (ii) of the List section of your Personalized Project Reference. Suppose another programmer modifies this code segment. Describe a modification the other programmer could make to this code segment that would result in a logic error. Explain why this modification would result in a logic error.",Ya="Suppose another programmer provides you with a procedure called checkValidity(value) that returns true if a value passed as an argument is considered valid by the other programmer and returns false otherwise. Using the list identified in the List section of your Personalized Project Reference, explain in detailed steps an algorithm that uses checkValidity to check whether all elements in your list are considered valid by the other programmer. Your explanation must be detailed enough for someone else to write the program code for the algorithm that uses checkValidity.",Va="Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Another programmer is planning to use your procedure in a different program and wants to write some test cases to check whether it will work. Write a procedure call with specific argument(s) that your procedure will accept but will cause your procedure to behave incorrectly. Describe the incorrect behavior. Explain why the incorrect behavior occurs as a result of this call. If it is not possible for a call with accepted arguments to cause your procedure to behave incorrectly, explain why this is the case for your procedure.",y=["Procedure (i)","Procedure (ii)"],Ua=["MyFeature.cs","Program.cs"],za='One point, earned or not, as on the exam: a particular piece of documentation and a particular code segment it helps another programmer understand. Help for the player, or "comments make code easier to read", earns nothing.',Dt="One point, earned or not, as on the exam: the Boolean expression of the first selection statement, a specific value that makes it true, and why. A value that makes it false, or no specific value, earns nothing.",_t='One point, earned or not, as on the exam, and only when both halves are there. "The list is not used in part (ii)" earns nothing.',Xa="One point, earned or not, as on the exam, and only when both halves are there: the variables, and values for them with the reason they stop the loop.",mi="One point, earned or not, as on the exam. Two calls that run the same code, or calls with no specific arguments, earn nothing.",pi="One point, earned or not, as on the exam. A crash is a logic error if the response explains when and why it happens. A syntax error is not, and a change outside the procedure earns nothing.",ja='One point, earned or not, as on the exam. A crash is a logic error if the response explains when and why it happens. A syntax error is not, and "the program will not run" with no explanation earns nothing.',Qa="One point, earned or not, as on the exam. The steps earn the point only if they visit every element, pass each element (not its index) to checkValidity, give false when one call is false, and give true only after the loop.",Ka="One point, earned or not, as on the exam. The call needs specific arguments the procedure accepts, and the answer must say what goes wrong and why. A call that does not build earns nothing.",Ti=`string FirstWord(string command)
{
    string[] words = command.Split(' ');
    return words[0];
}
string SecondWord(string command)
{
    string[] words = command.Split(' ');
    if (words.Length < 2) return "";
    return words[1];
}`,G=e=>`string ReadCommand()
{
    return "${e}";
}`,ne=`int HerbHeal(string herb)
{
    if (herb == "mint") return 2;
    else if (herb == "sage") return 3;
    else if (herb == "moss") return 1;
    else return 0;
}`,Qt=`string command = ReadCommand();
if (FirstWord(command) == "eat")
{
    int healed = HerbHeal(SecondWord(command));
    Console.WriteLine("Rook eats the " + SecondWord(command) + " and heals " + healed + ".");
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`,Gt=e=>`${Qt}
${G(e)}
${Ti}
${ne}`,D=`string MyFeatureWord()
{
    return "herbs";
}

string MyFeatureTitle()
{
    return "THE HERB POUCH: every herb the party has picked";
}`,Yt="THE HERB POUCH: every herb the party has picked",_=`string command = ReadCommand();
if (command == MyFeatureWord())
{
    Console.WriteLine(MyFeatureTitle());
}
else if (command == "help")
{
    Console.WriteLine("Commands: w a s d, eat, herbs, help");
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`,Vt=e=>`${_}
${G(e)}
${D}`,m=`void Gather(List<string> pouch, string herb)
{
    if (herb != "")
    {
        pouch.Add(herb);
    }
}`,i=`List<string> pouch = new List<string>();
Gather(pouch, "mint");
Gather(pouch, "sage");
Gather(pouch, "mint");`,b=`for (int i = 0; i < pouch.Count; i++)
{
    Console.WriteLine(pouch[i]);
}`,oe=`int HerbCount(List<string> pouch, string herb)
{
    int count = 0;
    for (int i = 0; i < pouch.Count; i++)
    {
        if (pouch[i] == herb)
        {
            count = count + 1;
        }
    }
    return count;
}`,fi=`List<string> pouch = new List<string> { "mint", "sage", "mint", "moss" };
Console.WriteLine("mint: " + HerbCount(pouch, "mint"));`,wi='Console.WriteLine("mint: " + HerbCount(pouch, "mint"));',gi=`bool AllValid(List<string> pouch)
{
    for (int i = 0; i < pouch.Count; i++)
    {
        if (checkValidity(pouch[i]) == false)
        {
            return false;
        }
    }
    return true;
}
// A stand-in: this programmer counts only mint, sage and moss as valid herbs.
bool checkValidity(string value)
{
    return value == "mint" || value == "sage" || value == "moss";
}`,Za=`string MyFeatureWord()
{
    return "fish";
}

string MyFeatureTitle()
{
    return "THE FISHING LOG: every fish the party has caught";
}`,ie="THE FISHING LOG: every fish the party has caught",yi=`void Hook(List<string> catches, string fish)
{
    if (fish != "")
    {
        catches.Add(fish);
    }
}`,p=`string FishReport(List<string> catches, string fish)
{
    if (catches.Count == 0)
    {
        return "No fish caught yet. Try the water.";
    }
    string report = "";
    int shown = 0;
    for (int i = 0; i < catches.Count; i++)
    {
        if (fish == "" || catches[i] == fish)
        {
            report = report + "~ " + catches[i] + "\\n";
            shown = shown + 1;
        }
    }
    if (shown == 0)
    {
        return "No " + fish + " caught yet.";
    }
    return report + "Caught: " + shown;
}`,Kt=`List<string> catches = new List<string> { "trout", "eel", "trout" };
string command = ReadCommand();
if (FirstWord(command) == MyFeatureWord())
{
    Console.WriteLine(MyFeatureTitle());
    Console.WriteLine(FishReport(catches, SecondWord(command)));
}
else
{
    Console.WriteLine("I don't know that command. Type help.");
}`,Ce=(e,t)=>`${Kt}
${G(e)}
${Ti}
${Za}
${t}`,bi=e=>Ce(e,p),Ut=`List<string> catches = new List<string>();
Hook(catches, "trout");
Hook(catches, "eel");
Hook(catches, "trout");`,zt='Console.WriteLine(FishReport(catches, ""));',f=`string LastWishes(List<string> wishes, int howMany)
{
    string report = "";
    for (int i = wishes.Count - howMany; i < wishes.Count; i++)
    {
        report = report + "* " + wishes[i] + "\\n";
    }
    return report + "Wishes made: " + wishes.Count;
}`,vi=`// Shows the newest wishes made at the well, oldest of them first.
// wishes: every wish made so far. howMany: how many of the newest wishes to show.
${f}`,H=`List<string> wishes = new List<string> { "gold", "luck", "health", "gold" };
Console.WriteLine(LastWishes(wishes, 2));`,ki=`void Wish(List<string> wishes, string wish)
{
    if (wish != "")
    {
        wishes.Add(wish);
    }
}`,Xt=`List<string> wishes = new List<string>();
Wish(wishes, "gold");
Wish(wishes, "luck");
Wish(wishes, "health");
Wish(wishes, "gold");`,jt="Console.WriteLine(LastWishes(wishes, 2));",Le=`* health
* gold
Wishes made: 4`,Ai=[{id:"m2wr7-01",skill:"wr-count",type:"wr",source:"2024 exam, Set 1, question 2(b)",released:"2024s1-2b",labels:y,listI:ne,listII:Qt,prompt:ci,rows:[{name:"Two calls with specific arguments that run different code",levels:['Missing, calls with no specific arguments, or two calls that end in the same place (HerbHeal("rock") and HerbHeal("stone") both reach the else).',"Two calls that do run different code, but without saying which code each one runs.",'Two calls such as HerbHeal("mint"), which returns from the first if, and HerbHeal("rock"), which passes every test and reaches the else.']},{name:"The expected behavior of each call",levels:["Missing, or results the code does not give.","Gives what one call returns, but not the other.",'HerbHeal("mint") returns 2, because herb == "mint" is true. HerbHeal("rock") returns 0, because all three tests are false.']}],model:`First call: HerbHeal("mint"). The first test, herb == "mint", is true, so return 2 runs and none of the other tests is checked. The call returns 2, and eat mint prints Rook eats the mint and heals 2.

Second call: HerbHeal("rock"). herb == "mint", herb == "sage" and herb == "moss" are all false, so the else runs and the call returns 0. eat rock prints Rook eats the rock and heals 0.

The first call runs the code in the first if, and the second runs the code in the else.`,note:mi,facts:'HerbHeal("mint") is 2, HerbHeal("sage") is 3, HerbHeal("moss") is 1 and HerbHeal("rock") is 0. On the quiz, and on the exam about your own code: pick two arguments that end in different branches of the chain, one that makes the first if true and one that reaches the else, and say what each call returns.',verify:{cases:[{run:Gt("eat mint"),out:"Rook eats the mint and heals 2."},{run:`Console.WriteLine(HerbHeal("mint") + " " + HerbHeal("sage") + " " + HerbHeal("moss") + " " + HerbHeal("rock"));
${ne}`,out:"2 3 1 0"},{run:Gt("eat rock"),out:"Rook eats the rock and heals 0."}]}},{id:"m2wr7-02",skill:"wr-select",type:"wr",source:"2025 exam, Set 1, question 2(a)",released:"2025s1-2a",labels:y,listI:ne,listII:Qt,prompt:Ht,rows:[{name:"The Boolean expression and a value that makes it true",levels:['Missing, an expression from further down the chain (herb == "sage"), a value that makes it false ("sage", or "Mint" with a capital), or no specific value.','Names herb == "mint" but gives no specific value.','herb == "mint", the first if in HerbHeal, with the value "mint" passed in as herb (the player types eat mint).']},{name:"Why that value makes it true",levels:["Missing, or a reason the code does not give.",'"Because it matches," with nothing about the two strings.','When herb is "mint", the two strings are exactly the same, so == gives true and HerbHeal returns 2.']}],model:`The first selection statement is if (herb == "mint") in HerbHeal, so the Boolean expression is herb == "mint".

The value "mint" makes it true. If the player types eat mint, SecondWord(command) is "mint", and that is passed in as herb. == on strings is true only when the two strings are exactly the same, and they are, so the expression is true and HerbHeal returns 2. The program prints Rook eats the mint and heals 2.`,note:Dt,facts:'With eat mint typed, the program prints Rook eats the mint and heals 2. HerbHeal("Mint") is 0, since == is exact. On the quiz, and on the exam about your own code: the first selection statement is the first if in the procedure, not an else if below it, so name its expression and the exact value that makes it true.',verify:{cases:[{run:Gt("eat mint"),out:"Rook eats the mint and heals 2."},{run:`Console.WriteLine(HerbHeal("Mint"));
${ne}`,out:"0"}]}},{id:"m2wr8-01",skill:"wr-select",type:"wr",source:"2025 exam, Set 1, question 2(a)",released:"2025s1-2a",labels:y,listI:D,listII:_,prompt:Ht,rows:[{name:"The Boolean expression and a value that makes it true",levels:['Missing, the else if (command == "help"), a value that makes it false (Herbs, or herbs mint), or no specific value ("typing the command").',"Names command == MyFeatureWord() but gives no specific input.","command == MyFeatureWord(), with the input herbs, all lowercase."]},{name:"Why that value makes it true",levels:["Missing, or a reason the code does not give.",'"Because it is the right command," with nothing about MyFeatureWord().','MyFeatureWord() returns "herbs". When the player types herbs, command is "herbs", the two strings are exactly the same, so == gives true and the title is printed.']}],model:`The first selection statement is if (command == MyFeatureWord()), so the Boolean expression is command == MyFeatureWord().

The input herbs makes it true. MyFeatureWord() returns "herbs", and when the player types herbs, command is also "herbs". == on strings is true when the two strings are exactly the same, letter for letter, so the expression is true and the program prints THE HERB POUCH: every herb the party has picked.`,note:Dt,facts:"With herbs typed, the program prints THE HERB POUCH: every herb the party has picked. With Herbs typed, it prints I don't know that command. Type help. On the quiz, and on the exam about your own code: name the expression in the command's if or else if, give the word exactly as MyFeatureWord() returns it, and say the two strings are equal.",verify:{cases:[{run:Vt("herbs"),out:Yt},{run:Vt("Herbs"),out:"I don't know that command. Type help."}]}},{id:"m2wr8-02",skill:"wr-select",type:"wr",source:"2025 exam, Set 1, question 2(b)",released:"2025s1-2b",labels:y,listI:D,listII:_,prompt:ui,rows:[{name:"A modification inside the procedure that still builds",levels:["None, a change that does not build (a missing quotation mark or semicolon), or a change to the chain in Procedure (ii) instead of MyFeatureWord or MyFeatureTitle.",'A change too vague to try ("change the word").','A specific change inside MyFeatureWord or MyFeatureTitle that builds and runs, like return "help"; in place of return "herbs";.']},{name:"How the behavior changes",levels:["Missing, or the result described is not what the changed code does.","Says the command would not work, without saying what typing it does now.","Says what the program does now for an input, and what it should do: help prints the herb title instead of the list of commands, and herbs prints I don't know that command. Type help."]}],model:`The other programmer could change return "herbs"; to return "help"; in MyFeatureWord. It still builds and runs, because "help" is a string.

Now the first test in the chain is command == "help". When the player types help, that test is true, so the program prints THE HERB POUCH: every herb the party has picked instead of the list of commands, and the else if for help can never be reached. When the player types herbs, no test is true, so it prints I don't know that command. Type help. The pouch can no longer be shown at all.`,note:pi,facts:`As written, help prints Commands: w a s d, eat, herbs, help. With return "help"; in MyFeatureWord, help prints the herb title and herbs prints I don't know that command. Type help. With return "Herbs"; only Herbs with a capital shows the title. On the quiz, and on the exam about your own code: describe one change inside the procedure in Procedure (i) that still builds, such as a different word in MyFeatureWord, and say what typing a command you name does then instead of now.`,verify:{cases:[{run:Vt("help"),out:"Commands: w a s d, eat, herbs, help"},{run:`${_}
${G("help")}
${D.replace('return "herbs";','return "help";')}`,out:Yt},{run:`${_}
${G("herbs")}
${D.replace('return "herbs";','return "help";')}`,out:"I don't know that command. Type help."},{run:`${_}
${G("Herbs")}
${D.replace('return "herbs";','return "Herbs";')}`,out:Yt}]}},{id:"m2wr9-01",skill:"wr-listuse",type:"wr",source:"2026 exam, question 2(c)",released:"2026-2c",listI:i,listII:b,prompt:Bt,rows:[{name:"How the list manages complexity",levels:["Missing, or about lists in general with nothing about pouch.",'"It stores the herbs," with nothing about why one list makes the code simpler.',"One name, pouch, holds every herb picked, however many, and one loop prints all of them, one per pass, up to pouch.Count."]},{name:"How List (ii) would change without it, or why it cannot",levels:['Missing, "the list is not used in part (ii)," or a change that does not fit the code.',"Says it would be harder without the list, with nothing about the loop.","Not possible: the number of herbs picked is not known before the game runs. Separate variables (herb1, herb2, herb3) would need a Console.WriteLine each in place of the loop, and could hold only a fixed number."]}],model:`The list pouch manages complexity because one name holds every herb the party picks, however many. The loop in List (ii) runs from i = 0 while i < pouch.Count, so the same Console.WriteLine prints every herb.

Without the list, it is not possible to keep the same behavior. The party can pick any number of herbs, and that number is not known before the game runs. I would need separate variables like herb1, herb2 and herb3, and List (ii) would become one Console.WriteLine for each variable instead of the loop. The fourth herb would have nowhere to go.`,note:_t,facts:'The loop prints mint, sage, mint. After Gather(pouch, "moss"); it prints four lines with no change to the loop. On the quiz, and on the exam about your own code: say the list holds every entry under one name and one loop shows them all, then say that without it the code would need a variable and a line per entry, which cannot hold a number the game does not know ahead of time.',verify:{cases:[{run:`${i}
${b}
${m}`,out:`mint
sage
mint`},{run:`${i}
Gather(pouch, "moss");
${b}
${m}`,out:`mint
sage
mint
moss`}]}},{id:"m2wr9-02",skill:"wr-listuse",type:"wr",source:"2025 exam, Set 2, question 2(b)",released:"2025s2-2b",listI:i,listII:b,prompt:Ga,rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the Gather calls in List (i) instead of the loop.",'A change too vague to try ("change the loop").',"A specific change to the loop that builds and runs, like int i = 1."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does.","Says the list would print wrong, without saying what comes out.","Says what comes out wrong and why, with what it prints for this pouch."]}],model:"The other programmer could change int i = 0 to int i = 1. It still builds and runs, but the loop starts at the second herb, so pouch[0], the first mint, is never printed. The loop prints sage and mint, so the player sees two herbs when the party has picked three.",note:ja,facts:"As written, the loop prints mint, sage, mint. With int i = 1 it prints sage, mint. With pouch[0] in place of pouch[i] it prints mint three times. With i < pouch.Count - 1 it prints mint, sage, and the last herb is lost. With i <= pouch.Count it prints all three, then crashes with an ArgumentOutOfRangeException when i is 3. On the quiz, and on the exam about your own code: change one thing in the List (ii) loop (the start, the condition, or [i]) and say exactly what would print wrong for a list you name.",verify:{cases:[{run:`${i}
${b}
${m}`,out:`mint
sage
mint`},{run:`${i}
${b.replace("int i = 0","int i = 1")}
${m}`,out:`sage
mint`},{run:`${i}
${b.replace("pouch[i]","pouch[0]")}
${m}`,out:`mint
mint
mint`},{run:`${i}
${b.replace("i < pouch.Count","i < pouch.Count - 1")}
${m}`,out:`mint
sage`},{run:`${i}
${b.replace("i < pouch.Count","i <= pouch.Count")}
${m}`,out:`mint
sage
mint`,crash:"ArgumentOutOfRangeException"}]}},{id:"m2wr10-01",skill:"wr-count",type:"wr",source:"2024 exam, Set 1, question 2(b)",released:"2024s1-2b",labels:y,listI:oe,listII:fi,prompt:ci,rows:[{name:"Two calls with specific arguments that run different code",levels:['Missing, calls with no specific arguments, or two calls that run the same code (HerbCount(pouch, "mint") and HerbCount(pouch, "moss") both run count = count + 1).',"Two calls that do run different code, but without saying which code each one runs.",'Two calls such as HerbCount(pouch, "moss"), which runs count = count + 1 once, and HerbCount(pouch, "thyme"), which never runs it.']},{name:"The expected behavior of each call",levels:["Missing, or results the code does not give.","Gives what one call returns, but not the other.",'HerbCount(pouch, "moss") returns 1, because the if is true once. HerbCount(pouch, "thyme") returns 0, because the if is false on every pass.']}],model:`First call: HerbCount(pouch, "moss"), with pouch holding mint, sage, mint, moss. The loop checks all four herbs. The if is true once, when i is 3, so count = count + 1 runs once and the call returns 1.

Second call: HerbCount(pouch, "thyme"). The loop still checks all four herbs, but the if is false every time, so count = count + 1 never runs and the call returns 0.

The first call runs the code inside the if, and the second never does.`,note:mi,facts:'HerbCount(pouch, "mint") is 2, HerbCount(pouch, "moss") is 1, HerbCount(pouch, "thyme") is 0, and HerbCount(new List<string>(), "mint") is 0, since the loop body never runs. On the quiz, and on the exam about your own code: write one call to MyCount with a word that is in the list and one with a word that is not, and say which one runs the line that adds 1.',verify:{cases:[{run:`${fi}
${oe}`,out:"mint: 2"},{run:`List<string> pouch = new List<string> { "mint", "sage", "mint", "moss" };
Console.WriteLine(HerbCount(pouch, "moss"));
Console.WriteLine(HerbCount(pouch, "thyme"));
Console.WriteLine(HerbCount(new List<string>(), "mint"));
${oe}`,out:`1
0
0`}]}},{id:"m2wr10-02",skill:"wr-listuse",type:"wr",source:"2024 exam, Set 1, question 2(c)",released:"2024s1-2c",listI:i,listII:oe,call:wi,prompt:Ya,rows:[{name:"Visits every element and passes each one to checkValidity",levels:["Missing, checks only one herb, or passes the index i (or the whole list pouch) to checkValidity.","Loops over pouch, but too vague to code: no start or stop, or it is unclear what is passed.","Starts i at 0 and keeps going while i < pouch.Count, calling checkValidity(pouch[i]) on each pass, so each call gets one herb."]},{name:"Returns the right answer at the right time",levels:["Missing, or returns true as soon as one herb is valid.","Returns false for an invalid herb, but does not say when true is returned, or returns true inside the loop.","Returns false as soon as one call gives false, and returns true only after the loop has checked every herb."]}],model:`1. Write a procedure AllValid that takes the list pouch.
2. Set i to 0.
3. While i is less than pouch.Count, call checkValidity(pouch[i]). This passes one herb, like "sage", not the number i.
4. If that call returns false, stop and return false. One invalid herb is enough.
5. If it returns true, add 1 to i and go back to step 3.
6. When the loop ends, every herb has been checked and none was invalid, so return true.`,note:Qa,facts:`A C# version of these steps, with a stand-in checkValidity that accepts only mint, sage and moss, gives True for mint, sage, mint. After Gather(pouch, "rock"); it gives False. Calling checkValidity(i) instead of checkValidity(pouch[i]) does not build (CS1503): i is an int, and checkValidity here takes a string. On the quiz, and on the exam about your own code: write the steps with the list's own name, a loop to its Count, and checkValidity on each entry, list[i].`,verify:{cases:[{run:`${i}
${wi}
${m}
${oe}`,out:"mint: 2"},{run:`${i}
Console.WriteLine(AllValid(pouch));
Gather(pouch, "rock");
Console.WriteLine(AllValid(pouch));
${m}
${gi}`,out:`True
False`},{run:`${i}
Console.WriteLine(AllValid(pouch));
${m}
${gi.replace("checkValidity(pouch[i])","checkValidity(i)")}`,error:"CS1503"}]}},{id:"m2wr11-01",skill:"wr-listuse",type:"wr",source:"2026 exam, question 2(c)",released:"2026-2c",listI:Ut,listII:p,call:zt,prompt:Bt,rows:[{name:"How the list manages complexity",levels:["Missing, or about lists in general with nothing about catches.",'"It stores the fish," with nothing about why one list makes the code simpler.',"One name, catches, holds every fish caught, however many, and one loop in FishReport goes over all of them by index up to catches.Count."]},{name:"How List (ii) would change without it, or why it cannot",levels:['Missing, "the list is not used in part (ii)," or a change that does not fit the code.',"Says it would be harder without the list, with nothing about FishReport.","Not possible: the number of fish caught is not known before the game runs. Separate variables (fish1, fish2, fish3) would hold only a fixed number, and FishReport would need its own if and line for each in place of the loop."]}],model:`The list catches manages complexity because one name holds every fish the party catches, however many. FishReport needs only one loop, from i = 0 while i < catches.Count, with the same if for every catch, to show all of them or only one kind.

Without the list, it is not possible to keep the same behavior. The party can fish as often as it likes, so the number of catches is not known before the game runs. I would need variables like fish1, fish2 and fish3, and FishReport would need a separate if and a separate line for each one instead of the loop, so it could only ever show as many fish as I wrote variables for.`,note:_t,facts:'FishReport(catches, "") prints ~ trout, ~ eel, ~ trout and Caught: 3. After Hook(catches, "pike"); it prints four lines and Caught: 4 with no change to FishReport. On the quiz, and on the exam about your own code: say the list holds every entry under one name and the loop in MyReport goes over all of them, then say why a variable per entry cannot do the same.',verify:{cases:[{run:`${Ut}
${zt}
${yi}
${p}`,out:`~ trout
~ eel
~ trout
Caught: 3`},{run:`${Ut}
Hook(catches, "pike");
${zt}
${yi}
${p}`,out:`~ trout
~ eel
~ trout
~ pike
Caught: 4`}]}},{id:"m2wr11-02",skill:"wr-report",type:"wr",source:"2025 exam, Set 1, question 2(b)",released:"2025s1-2b",labels:y,listI:p,listII:Kt,prompt:ui,rows:[{name:"A modification inside the procedure that still builds",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the call in Procedure (ii) instead of FishReport.",'A change too vague to try ("change the if").',"A specific change inside FishReport that builds and runs, like shown = 1; in place of shown = shown + 1;."]},{name:"How the behavior changes",levels:["Missing, or the result described is not what the changed code does.","Says the report would be wrong, without saying what it shows now.","Says what FishReport gives now for a call, and what it should give."]}],model:"The other programmer could change shown = shown + 1; to shown = 1;. It still builds and runs, and every catch is still listed, but shown never goes past 1. When the player types fish, the report lists trout, eel and trout but ends with Caught: 1 instead of Caught: 3. Any report with more than one fish gives the wrong total.",note:pi,facts:"As written, fish shows three lines and Caught: 3. With shown = 1; it shows the same three lines and Caught: 1. With && in place of ||, fish gives No  caught yet. with an empty name, and fish trout gives No trout caught yet. On the quiz, and on the exam about your own code: describe one change inside MyReport that still builds, and say what a call you name would show then instead of now.",verify:{cases:[{run:bi("fish"),out:`${ie}
~ trout
~ eel
~ trout
Caught: 3`},{run:Ce("fish",p.replace("shown = shown + 1;","shown = 1;")),out:`${ie}
~ trout
~ eel
~ trout
Caught: 1`},{run:Ce("fish",p.replace("||","&&")),out:`${ie}
No  caught yet.`},{run:Ce("fish trout",p.replace("||","&&")),out:`${ie}
No trout caught yet.`}]}},{id:"m2wr11-03",skill:"wr-select",type:"wr",source:"2025 exam, Set 1, question 2(a)",released:"2025s1-2a",labels:y,listI:p,listII:Kt,prompt:Ht,rows:[{name:"The Boolean expression and a value that makes it true",levels:["Missing, the if in Procedure (ii) or a later if in FishReport, a value that makes it false (the three catches in Procedure (ii)), or no specific value.","Names catches.Count == 0 but gives no specific value.","catches.Count == 0, with an empty list as catches, so catches.Count is 0."]},{name:"Why that value makes it true",levels:["Missing, or a reason the code does not give.",'"Because no fish were caught," with nothing about Count.',"Count is how many fish the list holds. With nothing caught, Count is 0, and 0 == 0 is true, so FishReport returns No fish caught yet. Try the water. before the loop."]}],model:`The first selection statement in FishReport is if (catches.Count == 0), so the Boolean expression is catches.Count == 0.

It is true when catches is an empty list, as at the start of the game before the party catches anything. Then catches.Count is 0, and 0 == 0 is true, so FishReport returns No fish caught yet. Try the water. without running the loop. In Procedure (ii) the list holds three fish, so Count is 3 and the expression is false there.`,note:Dt,facts:'FishReport(new List<string>(), "") gives No fish caught yet. Try the water. With the three catches in Procedure (ii), fish shows the three lines and Caught: 3. On the quiz, and on the exam about your own code: name the expression in the first if of MyReport (often entries.Count == 0), give a value that makes it true, such as an empty list, and say why.',verify:{cases:[{run:bi("fish"),out:`${ie}
~ trout
~ eel
~ trout
Caught: 3`},{run:`Console.WriteLine(FishReport(new List<string>(), ""));
${p}`,out:"No fish caught yet. Try the water."}]}},{id:"m2wr12-01",skill:"wr-io",type:"wr",source:"2026 exam, question 1",released:"2026-q1",labels:Ua,listI:vi,listII:H,prompt:Da,rows:[{name:"A particular piece of documentation",levels:['Missing, documentation for the player (the help screen), or "comments" with nothing specific.','Names a kind of documentation ("a comment above the procedure") without what it says.',"Names it and what it says: the two comment lines above LastWishes, which say what it shows and what wishes and howMany are for."]},{name:"How another programmer uses it on a particular code segment",levels:['Missing, or "it makes the code easier to read" with no code segment.',"Says it helps another programmer, but not with which code or how.","Names the code segment, LastWishes, and how the comments help: howMany is how many of the newest wishes to show, not an index, so another programmer can write LastWishes(wishes, 2) without working through the loop's start."]}],model:`One piece of documentation is the two comment lines above LastWishes. The first line says what it does: it shows the newest wishes, oldest of them first. The second line says what each parameter is for: wishes is every wish made so far, and howMany is how many of the newest wishes to show.

The loop starts at wishes.Count - howMany, which is hard to read at a glance. Another programmer who reads the comment knows that LastWishes(wishes, 2) shows the last two wishes, without working out where the loop starts. It also tells them howMany is a number of wishes, not an index in the list.`,note:za,facts:"LastWishes(wishes, 2) prints * health, * gold and Wishes made: 4. About your own code on the quiz: name the two comment lines above the procedure on your Personalized Project Reference, quote what they say, and say how they help someone call or change that procedure.",verify:{cases:[{run:`${H}
${vi}`,out:Le}]}},{id:"m2wr12-02",skill:"wr-report",type:"wr",source:"2026 exam, question 2(a)",released:"2026-2a",labels:y,listI:f,listII:H,prompt:_a,rows:[{name:"The variables that decide when it stops",levels:["Missing, or names only howMany or report, which do not stop the loop.","Names only one of the two: i, or wishes.Count.","i and wishes.Count, the two sides of the condition i < wishes.Count. (howMany only decides where i starts.)"]},{name:"Values that stop it, and why",levels:["Missing, or values that would not stop it (i is 3).","Gives values with no reason, or a reason with no values.","For this call wishes.Count is 4 and i starts at 4 - 2, which is 2. After two passes i becomes 4, 4 < 4 is false, and the loop stops."]}],model:`The first iteration statement is the for loop in LastWishes. The variables that decide when it stops are i and wishes.Count, because the loop runs only while i < wishes.Count.

In the call LastWishes(wishes, 2), wishes.Count is 4, so i starts at 4 - 2, which is 2. The loop adds health when i is 2 and gold when i is 3. Then i becomes 4, and 4 < 4 is false, so the loop stops after exactly two passes.`,note:Xa,facts:"LastWishes(wishes, 2) prints * health, * gold and Wishes made: 4. A copy that prints i after the loop shows it stopped with i = 4 and wishes.Count = 4. About your own code on the quiz: name the variables in the condition of the first loop in your Procedure section, give their values for a real call, and say why the condition is then false.",verify:{cases:[{run:`${H}
${f}`,out:Le},{run:`List<string> wishes = new List<string> { "gold", "luck", "health", "gold" };
int howMany = 2;
int i = 0;
for (i = wishes.Count - howMany; i < wishes.Count; i++)
{
}
Console.WriteLine("stopped with i = " + i + " and wishes.Count = " + wishes.Count);`,out:"stopped with i = 4 and wishes.Count = 4"}]}},{id:"m2wr12-03",skill:"wr-report",type:"wr",source:"2026 exam, question 2(b)",released:"2026-2b",labels:y,listI:f,listII:H,prompt:Va,rows:[{name:"A specific call the procedure accepts",levels:['Missing, a call with no specific arguments ("a big number"), or a call that does not build (LastWishes(wishes, "two")).',"A call that builds, but one that LastWishes handles correctly, like LastWishes(wishes, 3).","A call with specific arguments that builds and runs, like LastWishes(wishes, 6) with four wishes in the list."]},{name:"The incorrect behavior, and why it happens",levels:["Missing, or a result the code does not give.",'"It crashes," with nothing about when or why.',"It crashes with an ArgumentOutOfRangeException: i starts at 4 - 6, which is -2, and wishes[-2] is not in the list. Nothing checks that howMany is no more than wishes.Count."]}],model:`A call that LastWishes accepts but handles badly is LastWishes(wishes, 6), when wishes holds four wishes. 6 is an int, so the call builds.

The program crashes with an ArgumentOutOfRangeException instead of showing the four wishes there are. The loop starts i at wishes.Count - howMany, which is 4 - 6, or -2. -2 < 4 is true, so the loop runs and reads wishes[-2], and there is no index -2 in a list. LastWishes never checks that howMany is at most wishes.Count.`,note:Ka,facts:"LastWishes(wishes, 2) prints * health, * gold and Wishes made: 4. LastWishes(wishes, 6) crashes with an ArgumentOutOfRangeException. LastWishes(wishes, -1) starts i at 5, never runs the loop, and prints only Wishes made: 4. About your own code on the quiz: write a call to the procedure on your Personalized Project Reference with exact arguments it accepts but handles badly, and say what goes wrong and which line causes it; if every accepted call works, say why.",verify:{cases:[{run:`${H}
${f}`,out:Le},{run:`List<string> wishes = new List<string> { "gold", "luck", "health", "gold" };
Console.WriteLine(LastWishes(wishes, -1));
${f}`,out:"Wishes made: 4"},{run:`List<string> wishes = new List<string> { "gold", "luck", "health", "gold" };
Console.WriteLine(LastWishes(wishes, 6));
${f}`,crash:"ArgumentOutOfRangeException"}]}},{id:"m2wr12-04",skill:"wr-listuse",type:"wr",source:"2026 exam, question 2(c)",released:"2026-2c",listI:Xt,listII:f,call:jt,prompt:Bt,rows:[{name:"How the list manages complexity",levels:["Missing, or about lists in general with nothing about wishes.",'"It stores the wishes," with nothing about why one list makes the code simpler.',"One name, wishes, holds every wish in the order made, however many, so LastWishes can find the newest ones by index from wishes.Count."]},{name:"How List (ii) would change without it, or why it cannot",levels:['Missing, "the list is not used in part (ii)," or a change that does not fit the code.',"Says it would be harder without the list, with nothing about LastWishes.","Not possible: the number of wishes is not known before the game runs, and LastWishes needs the newest ones by position. Separate variables (wish1, wish2, wish3) would hold only a fixed number, and LastWishes would need an if for every possible howMany."]}],model:`The list wishes manages complexity because one name holds every wish, in the order made, however many there are. LastWishes uses wishes.Count to find where the newest wishes start, and one loop adds each of them to the report.

Without the list, it is not possible to keep the same behavior. The number of wishes is not known before the game runs. With separate variables like wish1, wish2 and wish3, LastWishes would need to know which variable was filled last and would need a separate if for each value of howMany. It could also only remember as many wishes as I wrote variables for.`,note:_t,facts:'LastWishes(wishes, 2) prints * health, * gold and Wishes made: 4. After Wish(wishes, "luck"); the same call prints * gold, * luck and Wishes made: 5. About your own code on the quiz: say how your list holds every entry under one name for the code in your List (ii), then how that code would change without it, or why it could not.',verify:{cases:[{run:`${Xt}
${jt}
${ki}
${f}`,out:Le},{run:`${Xt}
Wish(wishes, "luck");
${jt}
${ki}
${f}`,out:`* gold
* luck
Wishes made: 5`}]}}],B=e=>Ai.filter(t=>t.id.startsWith(`m2wr${e}-`)),Li={items:Ai,forms:[{id:"m2wr7",name:"WR7 Practice: The Command Chain",items:B(7)},{id:"m2wr8",name:"WR8 Practice: The Command",items:B(8)},{id:"m2wr9",name:"WR9 Practice: The List",items:B(9)},{id:"m2wr10",name:"WR10 Practice: MyCount",items:B(10)},{id:"m2wr11",name:"WR11 Practice: The Finished Feature",items:B(11)},{id:"m2wr12",name:"WR12 Practice: Practice Written Response",items:B(12)}]};var Ja="Programs accept input to achieve their intended functionality. Describe at least one valid input to your program and what your program does with that input.",er="Identify an unexpected or invalid input that a user could provide to your program. Describe the behavior of your program after it receives this input. If it is not possible for your program to accept an unexpected or invalid input, explain why this is the case.",tr="Identify an example output of your program. Explain how this output shows an aspect of your program's functionality.",sr="Describe one piece of documentation that would be appropriate to include with or in your program. Explain how this documentation can be used by another programmer to better understand a particular code segment in your program.",Ie="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.",Ci="Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Another programmer is planning to use your procedure in a different program and wants to write some test cases to check whether it will work. Write a procedure call with specific argument(s) that your procedure will accept but will cause your procedure to behave incorrectly. Describe the incorrect behavior. Explain why the incorrect behavior occurs as a result of this call. If it is not possible for a call with accepted arguments to cause your procedure to behave incorrectly, explain why this is the case for your procedure.",Y=["Procedure (i)","Procedure (ii)"],xe=["MyFeature.cs","Program.cs"],or='One point, earned or not, as on the exam: a specific valid input and what the program really does with it. "The player types a command and the program answers" names no input and earns nothing.',ir='One point, earned or not, as on the exam: a specific unexpected or invalid input and what the program really does after it. A valid input earns nothing, and so does "the program crashes" when it does not.',nr='One point, earned or not, as on the exam: a specific output, close to word for word, and what it shows the program can do. "It prints the roster" with no output earns nothing.',ar='One point, earned or not, as on the exam: a particular piece of documentation and a particular code segment it helps another programmer understand. Help for the player, or "comments make code easier to read", earns nothing.',Zt="One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how the list manages complexity instead of the parameters.",rr="One point, earned or not, as on the exam. A parameter that does not change the result earns nothing, so an explanation built on keeper earns nothing even though keeper is a parameter. Naming an argument from a call instead of a parameter earns nothing too.",Ii="One point, earned or not, as on the exam. The call needs specific arguments the procedure accepts, and the answer must say what goes wrong and why. A call that does not build earns nothing.",os=`string FirstWord(string command)
{
    string[] words = command.Split(' ');
    return words[0];
}
string SecondWord(string command)
{
    string[] words = command.Split(' ');
    if (words.Length < 2) return "";
    return words[1];
}`,is=e=>`string ReadCommand()
{
    return "${e}";
}`,Ni=`string MyFeatureWord()
{
    return "herbs";
}

string MyFeatureTitle()
{
    return "THE HERB SATCHEL: everything the party has gathered";
}`,ae=`int Potency(string herb)
{
    if (herb == "moss") return 2;
    else if (herb == "root") return 4;
    else if (herb == "bloom") return 7;
    else return 0;
}`,Fi=`void Gather(List<string> satchel, string herb)
{
    if (satchel.Count < 4 && Potency(herb) > 0)
    {
        satchel.Add(herb);
    }
}`,hr=`string SatchelReport(List<string> satchel)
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
}`,lr=`${Ni}
${ae}
${Fi}
${hr}`,$i=`List<string> satchel = new List<string> { "moss", "root" };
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
}`,Jt=e=>`${$i}
${is(e)}
${os}
${lr}`,xi=`List<string> satchel = new List<string> { "moss", "bloom", "root" };
int total = 0;
for (int i = 0; i < satchel.Count; i++)
{
    total = total + Potency(satchel[i]);
}
Console.WriteLine("Satchel potency: " + total);`,Hi=`string MyFeatureWord()
{
    return "guards";
}

string MyFeatureTitle()
{
    return "THE GUARD ROSTER: who stands watch tonight";
}`,Bi=`void Assign(List<string> roster, string guard)
{
    if (guard != "")
    {
        roster.Add(guard);
    }
}`,re=`string RosterReport(List<string> roster, int hoursEach)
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
}`,dr=`${Hi}
${Bi}
${re}`,Di=`List<string> roster = new List<string>();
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
}`,Wi=e=>`${Di}
${is(e)}
${os}
${dr}`,cr="THE GUARD ROSTER: who stands watch tonight",qi=`List<string> roster = new List<string> { "Rook", "Mote", "Hero" };
Console.WriteLine(RosterReport(roster, 2));
Console.WriteLine(RosterReport(roster, 4));`,_i=`string MyFeatureWord()
{
    return "forge";
}

string MyFeatureTitle()
{
    return "THE FORGE QUEUE: every order waiting at the anvil";
}`,he=`int Hours(string item)
{
    if (item == "sword") return 3;
    else if (item == "shield") return 2;
    else if (item == "arrow") return 1;
    else return 0;
}`,Gi=`void Order(List<string> queue, string item)
{
    if (Hours(item) > 0)
    {
        queue.Add(item);
    }
}`,ur=`string ForgeReport(List<string> queue)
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
}`,mr=`${_i}
${he}
${Gi}
${ur}`,Yi=`List<string> queue = new List<string> { "sword", "arrow" };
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
}`,We=e=>`${Yi}
${is(e)}
${os}
${mr}`,es=`int ForgeCost(string metal, int pounds, bool rush)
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
}`,Ri=`Console.WriteLine("Iron, 4 pounds: " + ForgeCost("iron", 4, false) + " gold");
Console.WriteLine("Steel, 2 pounds, rush: " + ForgeCost("steel", 2, true) + " gold");`,ts=`int WaitFor(List<string> queue, string item)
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
}`,Si=`List<string> queue = new List<string> { "sword", "arrow", "shield" };
Console.WriteLine("Wait for the arrow: " + WaitFor(queue, "arrow") + " hours");
Console.WriteLine("Wait for the shield: " + WaitFor(queue, "shield") + " hours");`,V=`int CountLit(List<string> line)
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
}`,Pi=`// How many lanterns in the line are lit right now.
// line: one entry per lantern, first to last, each either "lit" or "dark".
${V}`,Oi=`List<string> line = new List<string> { "lit", "dark", "lit", "lit", "dark" };
Console.WriteLine("Lit lanterns: " + CountLit(line));`,ss=`string LineStatus(List<string> line, string keeper)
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
}`,Ei=`List<string> line = new List<string> { "lit", "dark", "lit", "lit", "dark" };
Console.WriteLine(LineStatus(line, "Rook"));
Console.WriteLine(LineStatus(line, "Mote"));`,qe=`string LanternPlan(List<string> line, int oil)
{
    int lit = CountLit(line);
    int each = oil / lit;
    return "Each lit lantern gets " + each + " oil.";
}`,Mi=`List<string> line = new List<string> { "lit", "dark", "lit", "lit", "dark" };
Console.WriteLine(LanternPlan(line, 12));`,Vi={items:[{id:"rmid-io1",skill:"wr-io",type:"wr",source:"2024 exam, Set 1, question 1",released:"2024s1-q1",labels:xe,listI:`${Ni}

${ae}

${Fi}`,listII:$i,prompt:Ja,rows:[{name:"A specific valid input",levels:['Missing, no specific input ("the player types a command"), or an input the program does not accept, like gather thistle.',"Names the command, like gather, but not what is typed with it.","A whole input the program accepts, word for word: gather moss, gather root, gather bloom, or herbs."]},{name:"What the program does with it",levels:['Missing, or a behavior the code does not have ("it heals the party").','"It gathers the herb," with nothing about the list or what is printed.','Follows the input through the code: gather bloom makes verb gather, Gather adds bloom to satchel because there are fewer than 4 herbs and Potency("bloom") is 7, and the program prints Satchel: 3 of 4.']}],model:`One valid input is gather bloom.

FirstWord(command) is gather, so the first if runs. It calls Gather(satchel, "bloom"). Inside Gather, satchel.Count is 2, which is less than 4, and Potency("bloom") is 7, which is more than 0. Both parts are true, so bloom is added to the end of satchel. Then the program prints Satchel: 3 of 4. The satchel now remembers the bloom, so typing herbs later shows it with its potency of 7.`,note:or,facts:'With gather bloom typed, the program prints Satchel: 3 of 4. With herbs typed, it prints THE HERB SATCHEL: everything the party has gathered, then moss (2), root (4) and Total potency: 6. With gather thistle typed, Potency("thistle") is 0, nothing is added, and it prints Satchel: 2 of 4. On a quiz about printed code, give one whole input exactly as the code would accept it, such as the command word and the item after it, and say what each line of the code does with it.',verify:{cases:[{run:Jt("gather bloom"),out:"Satchel: 3 of 4"},{run:Jt("herbs"),out:`THE HERB SATCHEL: everything the party has gathered
moss (2)
root (4)
Total potency: 6`},{run:Jt("gather thistle"),out:"Satchel: 2 of 4"}]}},{id:"rmid-io2",skill:"wr-io",type:"wr",source:"2025 exam, Set 1, question 1",released:"2025s1-q1",labels:xe,listI:`${Hi}

${Bi}

${re}`,listII:Di,prompt:tr,rows:[{name:"A specific output",levels:['Missing, no specific output ("it prints the guards"), or an output the code cannot print.','Part of an output, or one that is close but changed ("Mote stands at hour 2").',"An output close to word for word, like Mote stands from hour 2 to 3 and Night length: 6 hours after guards is typed."]},{name:"What it shows the program can do",levels:["Missing, or about the program in general.",'"It shows the roster works," with nothing about what the output proves.',"Ties the output to the feature: the roster remembers each guard in the order posted, gives each one a watch of 2 hours, and adds up the length of the night."]}],model:`When the player types guards, the program prints THE GUARD ROSTER: who stands watch tonight, then Rook stands from hour 0 to 1, Mote stands from hour 2 to 3, Hero stands from hour 4 to 5, and finally Night length: 6 hours.

This output shows that the roster remembers every guard that was posted, in order, and gives each one a watch of 2 hours. Mote was posted second, so his watch starts at hour 2, after Rook's two hours. The last line shows the program adds up the whole night, 3 guards times 2 hours.`,note:nr,facts:"With guards typed, the program prints the title, then Rook stands from hour 0 to 1, Mote stands from hour 2 to 3, Hero stands from hour 4 to 5, and Night length: 6 hours. With jump typed, it prints I don't know that command. Type help. With an empty roster, RosterReport gives No guards posted. On a quiz about printed code, copy one output of the command word for word, after the thing the list remembers has happened, and say what that output shows the feature remembers or works out.",verify:{cases:[{run:Wi("guards"),out:`${cr}
Rook stands from hour 0 to 1
Mote stands from hour 2 to 3
Hero stands from hour 4 to 5
Night length: 6 hours`},{run:Wi("jump"),out:"I don't know that command. Type help."},{run:`Console.WriteLine(RosterReport(new List<string>(), 2));
${re}`,out:"No guards posted."}]}},{id:"rmid-io3",skill:"wr-io",type:"wr",source:"2025 exam, Set 2, question 1",released:"2025s2-q1",labels:xe,listI:`${_i}

${he}

${Gi}`,listII:Yi,prompt:er,rows:[{name:"A specific unexpected or invalid input",levels:["Missing, no specific input, or a valid input like forge or order shield.",'Describes a kind of input ("a wrong item") without the exact text.',"An exact input the program does not expect: order dagger, order with no item, or Order shield with a capital O."]},{name:"What the program does after it",levels:['Missing, or a behavior the code does not have ("the game crashes").','"It does not add it," with nothing about what is printed.',`What really happens: for order dagger, Hours("dagger") is 0, so Order adds nothing, queue.Count is still equal to before, and it prints The smith can't make that. For Order shield, "Order" is not exactly "order", so it prints I don't know that command. Type help.`]}],model:`An unexpected input is order dagger.

FirstWord(command) is order, so the first if runs. It saves queue.Count, which is 2, in before, then calls Order(queue, "dagger"). Inside Order, Hours("dagger") is 0, which is not more than 0, so nothing is added. Back in the program, queue.Count is still 2, which equals before, so it prints The smith can't make that. The queue is not changed and nothing crashes.`,note:ir,facts:`With order dagger typed, the program prints The smith can't make that. With order alone typed, SecondWord gives "", Hours("") is 0, and it prints the same line. With Order shield typed, it prints I don't know that command. Type help. With order shield typed, it prints Orders waiting: 3. On a quiz about printed code, give an exact input the code does not expect, such as the command with a missing or unknown second word or a capital letter, and say exactly which line prints and why.`,verify:{cases:[{run:We("order dagger"),out:"The smith can't make that."},{run:We("order"),out:"The smith can't make that."},{run:We("Order shield"),out:"I don't know that command. Type help."},{run:We("order shield"),out:"Orders waiting: 3"}]}},{id:"rmid-io4",skill:"wr-io",type:"wr",source:"2026 exam, question 1",released:"2026-q1",labels:xe,listI:Pi,listII:Oi,prompt:sr,rows:[{name:"A particular piece of documentation",levels:['Missing, documentation for the player (the help screen), or "comments" with nothing specific.','Names a kind of documentation ("a comment above the procedure") without what it says.','Names it and what it says: the two comment lines above CountLit, which say what it returns and that each entry of line is "lit" or "dark".']},{name:"How another programmer uses it on a particular code segment",levels:['Missing, or "it makes the code easier to read" with no code segment.',"Says it helps another programmer, but not with which code or how.",'Names the code segment, CountLit, and how the comments help: they say the entries must be exactly "lit" or "dark", so another programmer knows an entry like "Lit" would not be counted, without reading the if inside the loop.']}],model:`One piece of documentation is the two comment lines above CountLit. The first line says what the procedure does: it gives how many lanterns in the line are lit right now. The second line says what line holds: one entry per lantern, from first to last, each either "lit" or "dark".

Another programmer who wants to count lit lanterns can read those two lines and call CountLit(line) without working through the loop. The second line also tells them that the entries must be exactly "lit", because the if checks line[i] == "lit". If they store "Lit" or "on" instead, CountLit would not count it.`,note:ar,facts:'CountLit(line) is 3 for lit, dark, lit, lit, dark, so the call prints Lit lanterns: 3. For a line holding "Lit", "dark" and "lit", CountLit gives 1, because == is exact and the capital L does not match. On a quiz about printed code, name the comment lines above the procedure, quote what they say, and say how they help another programmer call or change that procedure.',verify:{cases:[{run:`${Oi}
${Pi}`,out:"Lit lanterns: 3"},{run:`List<string> line = new List<string> { "Lit", "dark", "lit" };
Console.WriteLine(CountLit(line));
${V}`,out:"1"}]}},{id:"rmid-p1",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:Y,listI:ae,listII:xi,prompt:Ie,rows:[{name:"The parameter, from the procedure header",levels:['Missing, or names an argument (satchel[i] or "bloom") or the variable total instead of the parameter.',"Names herb, but also names satchel or satchel[i] as if it were a parameter.","herb, from the header int Potency(string herb)."]},{name:"How the parameter manages complexity",levels:["Missing, or explains how the list manages complexity instead of the parameter.",'Vague: "it makes the code reusable," with nothing about what herb changes.',"One procedure gives the potency of any herb: the value passed in as herb decides which comparison is true, so Potency(satchel[i]) gives 2, 7 or 4 on different passes of the same loop. Without herb, there would be one procedure for each herb."]}],model:`The parameter is herb, in the header int Potency(string herb).

herb lets one procedure give the potency of any herb. The value passed in as herb is what the if and else if chain compares with "moss", "root" and "bloom". In Procedure (ii), the loop calls Potency(satchel[i]), so herb is "moss" on the first pass, "bloom" on the second and "root" on the third, and the same code returns 2, 7 and 4. Without herb, I would need PotencyOfMoss, PotencyOfRoot and PotencyOfBloom, and the loop could not use one call for every herb in the satchel.`,note:Zt,facts:'The program prints Satchel potency: 13, because 2 + 7 + 4 is 13. Potency("root") is 4, and Potency("thistle") is 0. On a quiz about printed code, name the parameter from the header line of the procedure, not a value from the call, and say what changes in the result when a different value is passed in.',verify:{cases:[{run:`${xi}
${ae}`,out:"Satchel potency: 13"},{run:`Console.WriteLine(Potency("root"));
Console.WriteLine(Potency("thistle"));
${ae}`,out:`4
0`}]}},{id:"rmid-p2",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:Y,listI:re,listII:qi,prompt:Ie,rows:[{name:"The parameters, from the procedure header",levels:["Missing, or names the arguments (roster, 2, 4) or the variables report and start instead of the parameters.","Names one of roster and hoursEach, but not both, or mixes in an argument.","roster and hoursEach, from the header RosterReport(List<string> roster, int hoursEach)."]},{name:"How the parameters manage complexity",levels:["Missing, or explains how the list manages complexity instead of the parameters.",'Vague: "it makes the code reusable," with nothing about what roster and hoursEach change.',"One procedure makes any roster for any length of watch: hoursEach sets where each watch starts and ends, so the same loop gives 6 hours with 2 and 12 hours with 4. Without it, the length would be typed into the code, and each length would need its own copy."]}],model:`The parameters are roster and hoursEach, in the header string RosterReport(List<string> roster, int hoursEach).

hoursEach lets one procedure make a roster for any length of watch. It sets start as i * hoursEach and end as one less than start + hoursEach, so RosterReport(roster, 2) gives Rook from hour 0 to 1 and a night of 6 hours, and RosterReport(roster, 4) gives Rook from hour 0 to 3 and a night of 12 hours, with the same loop. roster lets the procedure report on whatever guards are passed in. Without these parameters, I would need a separate copy of the loop for every length of watch and every list of guards.`,note:Zt,facts:"The first call prints Rook stands from hour 0 to 1, Mote stands from hour 2 to 3, Hero stands from hour 4 to 5 and Night length: 6 hours. The second call prints Rook stands from hour 0 to 3, Mote stands from hour 4 to 7, Hero stands from hour 8 to 11 and Night length: 12 hours. On a quiz about printed code, name every parameter from the header, then pick one and say what changes in the result when its value changes.",verify:{cases:[{run:`${qi}
${re}`,out:`Rook stands from hour 0 to 1
Mote stands from hour 2 to 3
Hero stands from hour 4 to 5
Night length: 6 hours
Rook stands from hour 0 to 3
Mote stands from hour 4 to 7
Hero stands from hour 8 to 11
Night length: 12 hours`}]}},{id:"rmid-p3",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:Y,listI:es,listII:Ri,prompt:Ie,rows:[{name:"The parameters, from the procedure header",levels:['Missing, or names the arguments ("iron", 4, false) or the variables rate and cost instead of the parameters.',"Names one or two of metal, pounds and rush, or mixes in an argument.","metal, pounds and rush, from the header ForgeCost(string metal, int pounds, bool rush)."]},{name:"How the parameters manage complexity",levels:["Missing, or explains how a list manages complexity instead of the parameters.",'Vague: "it makes the code reusable," with nothing about what the parameters change.',"One procedure prices every order: metal picks the rate, pounds sets how many times it is paid, and rush adds 10. Without them, there would be a procedure for every metal, weight and rush choice."]}],model:`The parameters are metal, pounds and rush, in the header int ForgeCost(string metal, int pounds, bool rush).

Each one changes the result. metal picks the rate: 3 for "iron", 6 for "steel" and 2 for anything else. pounds is how many pounds are paid for at that rate. rush is true or false and adds 10 gold when it is true. So ForgeCost("iron", 4, false) is 12 and ForgeCost("steel", 2, true) is 22 with the same code. Without these parameters, I would need a separate procedure for iron, for steel, for every weight, and for rush and not rush, which could never cover every order a player makes.`,note:Zt,facts:'The two lines print Iron, 4 pounds: 12 gold and Steel, 2 pounds, rush: 22 gold. ForgeCost("bronze", 4, false) is 8, because any other metal pays the rate of 2. ForgeCost("iron", 4, true) is 22. On a quiz about printed code, name all the parameters from the header line, not the values in the calls, and say what each one changes in the result.',verify:{cases:[{run:`${Ri}
${es}`,out:`Iron, 4 pounds: 12 gold
Steel, 2 pounds, rush: 22 gold`},{run:`Console.WriteLine(ForgeCost("bronze", 4, false));
Console.WriteLine(ForgeCost("iron", 4, true));
${es}`,out:`8
22`}]}},{id:"rmid-p4",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:Y,listI:ss,listII:Ei,prompt:Ie,rows:[{name:"The parameters, from the procedure header",levels:['Missing, or names the arguments ("Rook", "Mote") or the variable lit instead of the parameters.',"Names one of line and keeper, but not both, or mixes in an argument.","line and keeper, from the header LineStatus(List<string> line, string keeper)."]},{name:"A parameter that changes the result, and how it manages complexity",levels:["Missing, or built on keeper, which earns nothing because the result is the same for any keeper, or explains how a list manages complexity instead of a parameter.",'Names line, but vague: "it makes the code reusable," with nothing about what line changes.',"line decides what is counted: the loop checks each entry of whatever list is passed in, so one procedure reports on a line of any length. It says keeper is never used, so it does not change the result."]}],model:`The parameters are line and keeper, in the header string LineStatus(List<string> line, string keeper).

Only line manages complexity. The loop checks every entry of line, counts the ones that are "lit", and the last line uses line.Count, so one procedure reports on a line of any length. With 5 lanterns it gives Lit: 3 of 5, and with 8 lanterns the same code gives the right answer for 8.

keeper is a parameter, but it does not change the result. It is never used inside LineStatus, so LineStatus(line, "Rook") and LineStatus(line, "Mote") give exactly the same string. Because it changes nothing, it does not help manage complexity.`,note:rr,facts:'Both lines print Lit: 3 of 5, so the keeper that is passed in does not change the result. With a line of lit, lit, dark, the call LineStatus(line, "Rook") prints Lit: 2 of 3, so line does. On a quiz about printed code, check each parameter against the body of the procedure, explain a parameter that is really used in the result, and do not explain one the code never uses.',verify:{cases:[{run:`${Ei}
${ss}`,out:`Lit: 3 of 5
Lit: 3 of 5`},{run:`List<string> line = new List<string> { "lit", "lit", "dark" };
Console.WriteLine(LineStatus(line, "Rook"));
${ss}`,out:"Lit: 2 of 3"}]}},{id:"rmid-c1",skill:"wr-calls",type:"wr",source:"2026 exam, question 2(b)",released:"2026-2b",labels:Y,listI:`${he}

${ts}`,listII:Si,prompt:Ci,rows:[{name:"A specific call the procedure accepts",levels:['Missing, a call with no specific arguments ("an item that is not there"), or a call that does not build (WaitFor("arrow"), with no list).','A call that builds, but one that WaitFor handles correctly, like WaitFor(queue, "arrow").','A call with specific arguments that builds and runs, like WaitFor(queue, "dagger") or WaitFor(queue, "Sword").']},{name:"The incorrect behavior, and why it happens",levels:['Missing, or a result the code does not give ("it crashes").',"Says the answer would be wrong, without saying what it gives.",`What it gives and why: WaitFor(queue, "dagger") returns 6, a wait for an order that is not in the queue. The loop never finds a match, so the return inside the if never runs, and the last return gives the whole queue's wait.`]}],model:`A call that WaitFor accepts but gets wrong is WaitFor(queue, "dagger"), with queue holding sword, arrow, shield. Both arguments are the right types, so it builds and runs.

It returns 6, which is the hours for the sword, the arrow and the shield added up. That is wrong, because no dagger is in the queue, so there is no wait to report. It happens because the only way out of the loop with a good answer is the return inside the if, which needs queue[i] == item. For "dagger" that is never true, so the loop adds every order and the last line, return wait, hands back the total as if the dagger were at the very end.`,note:Ii,facts:'Procedure (ii) prints Wait for the arrow: 3 hours and Wait for the shield: 4 hours. WaitFor(queue, "dagger") returns 6, and so does WaitFor(queue, "Sword"), because == is exact and no entry is Sword with a capital S. WaitFor(queue, "sword") returns 0, since nothing is ahead of the first order. On a quiz about printed code, write a call with exact arguments the procedure accepts, like a word that is not in the list, and say which return runs and what it gives.',verify:{cases:[{run:`${Si}
${he}
${ts}`,out:`Wait for the arrow: 3 hours
Wait for the shield: 4 hours`},{run:`List<string> queue = new List<string> { "sword", "arrow", "shield" };
Console.WriteLine(WaitFor(queue, "dagger"));
Console.WriteLine(WaitFor(queue, "Sword"));
Console.WriteLine(WaitFor(queue, "sword"));
${he}
${ts}`,out:`6
6
0`}]}},{id:"rmid-c2",skill:"wr-calls",type:"wr",source:"2026 exam, question 2(b)",released:"2026-2b",labels:Y,listI:`${V}

${qe}`,listII:Mi,prompt:Ci,rows:[{name:"A specific call the procedure accepts",levels:['Missing, a call with no specific arguments ("too little oil"), or a call that does not build (LanternPlan(12)).',"A call that builds, but one that LanternPlan handles correctly, like LanternPlan(line, 9).",'A call with specific arguments that builds and runs, like LanternPlan(new List<string> { "dark", "dark" }, 12), a line with no lit lantern.']},{name:"The incorrect behavior, and why it happens",levels:['Missing, or a result the code does not give ("it prints a wrong number").',"Says it crashes, without saying when or why.","A crash, with when and why: with no lit lantern, CountLit returns 0, so oil / lit divides by 0 and the program stops with a DivideByZeroException."]}],model:`A call that LanternPlan accepts but cannot handle is LanternPlan(new List<string> { "dark", "dark" }, 12). A list of strings and an int are the right types, so it builds.

It crashes with a DivideByZeroException. Both lanterns are dark, so CountLit(line) returns 0 and lit is 0. The next line works out oil / lit, which is 12 / 0, and dividing a whole number by 0 stops the program. It happens because LanternPlan never checks that at least one lantern is lit before it divides.`,note:Ii,facts:"Procedure (ii) prints Each lit lantern gets 4 oil. LanternPlan(line, 10) prints Each lit lantern gets 3 oil, because whole number division drops the remainder and 1 oil is not shared. A line with no lit lantern crashes with a DivideByZeroException. On a quiz about printed code, pick arguments the header accepts that reach a line the code does not guard against, then say which line fails and what the values are at that point.",verify:{cases:[{run:`${Mi}
${V}
${qe}`,out:"Each lit lantern gets 4 oil."},{run:`List<string> line = new List<string> { "lit", "dark", "lit", "lit", "dark" };
Console.WriteLine(LanternPlan(line, 10));
${V}
${qe}`,out:"Each lit lantern gets 3 oil."},{run:`Console.WriteLine(LanternPlan(new List<string> { "dark", "dark" }, 12));
${V}
${qe}`,crash:"DivideByZeroException"}]}}]};var pr="Consider the first iteration statement in the Procedure section of your Personalized Project Reference. Identify the variable(s) that determine when the iteration statement stops iterating. Identify specific values for the variable(s) that will cause the iteration statement to stop. Explain why these value(s) would cause the iteration statement to stop. If there are no such variable(s) or specific value(s), explain how the iteration statement stops.",fr="Consider the procedure and procedure call identified in parts (i) and (ii) of the Procedure section of your Personalized Project Reference. Describe the outcome that your procedure call is intended to produce. Write a new procedure call with at least one different argument value that will produce the same outcome, if possible, and explain why this procedure call produces the same outcome. If it is not possible to write a new procedure call that produces the same outcome, explain why this is not possible.",wr="Suppose another programmer provides you with a procedure called checkValidity(value) that returns true if a value passed as an argument is considered valid by the other programmer and returns false otherwise. Using the list identified in the List section of your Personalized Project Reference, explain in detailed steps an algorithm that uses checkValidity to check whether all elements in your list are considered valid by the other programmer. Your explanation must be detailed enough for someone else to write the program code for the algorithm that uses checkValidity.",gr="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.",yr="Identify an unexpected or invalid input that a user could provide to your program. Describe the behavior of your program after it receives this input. If it is not possible for your program to accept an unexpected or invalid input, explain why this is the case.",ns=["Procedure (i)","Procedure (ii)"],br=["MyFeature.cs","Program.cs"],vr="One point, earned or not, as on the exam, and only when both halves are there: the variables, and values for them with the reason they stop the loop.",kr="One point, earned or not, as on the exam, and only when both halves are there. The new call needs at least one different argument value, and the reason has to come from the code.",Tr="One point, earned or not, as on the exam. The steps earn the point only if they visit every element, pass each element (not its index) to checkValidity, give false when one call is false, and give true only after the loop.",Ar="One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how a list manages complexity instead of the parameters.",Lr='One point, earned or not, as on the exam: a specific unexpected or invalid input and what the program really does after it. A valid input earns nothing, and so does "the program crashes" when it does not.',Cr=`string FirstWord(string command)
{
    string[] words = command.Split(' ');
    return words[0];
}
string SecondWord(string command)
{
    string[] words = command.Split(' ');
    if (words.Length < 2) return "";
    return words[1];
}`,Ir=e=>`string ReadCommand()
{
    return "${e}";
}`,as=`int BurnDown(List<int> rack, int slot, int turns)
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
}`,Ui=`List<int> rack = new List<int> { 5, 2, 0 };
Console.WriteLine("THE TORCH RACK");
int burned = BurnDown(rack, 1, 4);
Console.WriteLine("Slot 1 burned " + burned + " turns.");
Console.WriteLine("Fuel left: " + rack[1]);`,xr=`THE TORCH RACK
Slot 1 burned 2 turns.
Fuel left: 0`,U=`void Carve(List<string> board, int slot, string rune)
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
}`,Wr='List<string> board = new List<string> { "-", "-", "-", "-" };',ce=e=>`${Wr}
${e}
Console.WriteLine("THE RUNE BOARD: " + string.Join(" ", board));`,zi=ce('Carve(board, 9, "fire");'),rs="THE RUNE BOARD: - - - fire",Xi=`void Admit(List<string> kennel, string pet)
{
    if (pet != "")
    {
        kennel.Add(pet);
    }
}`,hs=`List<string> kennel = new List<string>();
Admit(kennel, "Biscuit");
Admit(kennel, "Pepper");
Admit(kennel, "Mochi");`,ji=`string KennelReport(List<string> kennel)
{
    string report = "";
    for (int i = 0; i < kennel.Count; i++)
    {
        report = report + (i + 1) + ". " + kennel[i] + "\\n";
    }
    return report + "Pets: " + kennel.Count;
}`,Qi=`Console.WriteLine("THE PET KENNEL");
Console.WriteLine(KennelReport(kennel));`,qr=`THE PET KENNEL
1. Biscuit
2. Pepper
3. Mochi
Pets: 3`,Rr=`bool AllValid(List<string> kennel)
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
}`,ls=`List<string> MakeRoom(int width, int height, char floor)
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
}`,Zi=`for (int y = 0; y < room.Count; y++)
{
    Console.WriteLine(room[y]);
}`,Ki=`Console.WriteLine("THE MAP ROOM");
List<string> room = MakeRoom(6, 4, '.');
${Zi}`,Sr=`THE MAP ROOM
######
#....#
#....#
######`,Ji=`string MyFeatureWord()
{
    return "quests";
}

void MyRecord(List<string> log, string quest)
{
    if (quest != "")
    {
        log.Add(quest);
    }
}`,en=`List<string> log = new List<string> { "ogre", "key" };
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
}`,le=e=>`${en}
${Ir(e)}
${Cr}
${Ji}`,tn=[{id:"mid14-m1",skill:"forloop",type:"mcq",stem:"Consider the following code segment.",code:`int fuel = 7;
int turns = 0;
while (fuel > 2)
{
    fuel = fuel - 3;
    turns = turns + 1;
}
Console.WriteLine(turns + " " + fuel);`,question:"What is printed?",choices:["2 1","3 -2","1 4","2 4"],why:["fuel is 7, and 7 > 2 is true, so fuel becomes 4 and turns 1. 4 > 2 is true, so fuel becomes 1 and turns 2. 1 > 2 is false, so the loop stops with turns at 2 and fuel at 1.","3 -2 is what the loop would give if it ran while fuel > 0. The test is fuel > 2, so it stops as soon as fuel is 2 or less.","1 4 stops after one pass. 4 > 2 is still true, so the loop runs again.","2 4 prints the fuel from before the second pass. The loop takes 3 from fuel on every pass, so fuel ends at 1."],answer:0,verify:{out:"2 1"}},{id:"mid14-m2",skill:"listloop",type:"mcq",stem:"Strongest is meant to give the largest attack in the list.",code:`List<int> attack = new List<int>();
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
}`,question:"What happens?",choices:["It does not build.","It prints 9, the largest attack.","It prints 1, the index of the largest.","It crashes when it runs."],why:["The header says Strongest gives back a string, and best is an int. C# will not turn an int into a string for return, so the build stops (CS0029). The header needs int.","9 is what the loop finds, but the program never runs. The header promises a string and the return gives an int.","The loop keeps the value in best, not the index. The program does not build, so nothing prints.","The loop never goes past the end of the list, and the program does not build, so it cannot run."],answer:0,verify:{cases:[{run:`List<int> attack = new List<int>();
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
}`,error:"CS0029"},{run:`List<int> attack = new List<int>();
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
}`,out:"9"}]}},{id:"mid14-m3",skill:"rewrite",type:"mcq",stem:"Light names how well a torch burns for the fuel it has left.",code:`string Light(int fuel)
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

Console.WriteLine(Light(8));`,question:"What is printed?",choices:["bright","blazing","dim","dark"],why:["fuel is 8. The first if sets label to dim, and the second if sets it to bright. The else if belongs to the second if, and it is skipped because fuel > 3 was true.","blazing is what 8 should give, but the else if is only checked when fuel > 3 is false. A fuel that is above 6 is always above 3, so blazing can never be reached.","dim is the label after the first if. The second if is a separate test that also runs, and it is true for 8.","dark is the label before any test runs. fuel > 0 is true, so label changes."],answer:0,verify:{out:"bright"}},{id:"mid14-w1",skill:"wr-algo",type:"wr",source:"2026 exam, question 2(a)",released:"2026-2a",labels:ns,listI:as,listII:Ui,prompt:pr,rows:[{name:"The variables that decide when it stops",levels:["Missing, or names something that does not stop the loop: rack, slot, or the list rack.","Names only one of them, such as fuel, or names the three but does not say how the loop test uses them.","fuel and burned, with turns, the three names in the condition fuel > 0 && burned < turns."]},{name:"Values that stop it, and why",levels:['Missing, values that would not stop it (fuel is 2 and burned is 0), or "it stops when the torch is gone" with no values.',"Gives values with no reason, or a reason with no values.","For this call fuel starts at 2 and turns is 4. When fuel becomes 0, fuel > 0 is false, so the && is false and the loop stops with burned at 2. Reaching burned of 4 would also stop it."]}],model:`The variables that decide when the loop stops are fuel, burned, and turns. The loop runs while fuel > 0 && burned < turns.

In this call fuel starts as 2 and turns is 4. Each pass takes 1 from fuel and adds 1 to burned. After two passes fuel is 0 and burned is 2. Now fuel > 0 is false, so the whole && is false and the loop stops. The call returns 2. If the torch had more fuel, the loop would stop when burned reached 4, because burned < turns would be false.`,note:vr,facts:"The call prints Slot 1 burned 2 turns. and Fuel left: 0. BurnDown(rack, 0, 4) on the same rack stops because burned reaches turns, so it returns 4 and leaves 1 in slot 0. On the quiz, and on the exam about your own code: copy the loop's condition, name each variable in it, give values for those variables that make the condition false, and say why the loop stops then.",verify:{cases:[{run:`${Ui}
${as}`,out:xr},{run:`List<int> rack = new List<int> { 5, 2, 0 };
int burned = BurnDown(rack, 0, 4);
Console.WriteLine(burned + " " + rack[0]);
${as}`,out:"4 1"}]}},{id:"mid15-m1",skill:"index",type:"mcq",stem:"FindCharacter gives the index of a name, or -1 when the name is not there.",code:`List<string> names = new List<string>();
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
}`,question:"What happens?",choices:["It crashes when it runs.","It prints 10, the health of Rook.","It prints -1, the value of found.","It does not build: found could be -1."],why:["Bat is not in names, so FindCharacter returns -1. health[-1] is not an element, so the program builds and then crashes on that line (ArgumentOutOfRangeException).","10 is health[0]. -1 does not wrap around to the start of a list.","-1 is what found holds, but the line prints health[found], and that line cannot run.","The compiler does not know what FindCharacter will return. The program builds, and the crash comes when it runs."],answer:0,verify:{crash:"ArgumentOutOfRangeException"}},{id:"mid15-m2",skill:"rewrite",type:"mcq",stem:"Drink adds 3 to one hero's health.",code:`List<int> health = new List<int>();
health.Add(5);
health.Add(9);
void Drink(List<int> health, int i)
{
    health[i] = health[i] + 3;
}

int after = Drink(health, 0);
Console.WriteLine(after);`,question:"What happens?",choices:["It does not build: Drink gives back nothing, so after has no number to hold.","It prints 8, the new health of the first hero in the list.","It builds, then crashes when it runs (ArgumentOutOfRangeException).","It prints 0, because Drink does not return anything to after."],why:["Drink is void, so a call to it is not a number. int after = Drink(health, 0); cannot build (CS0029). The call has to stand alone, and the new health is read from health[0].","8 is what health[0] holds after the call, but the program does not build. A void procedure gives back nothing to store.","Index 0 is in the list, and the program never runs. The error is in the types, which the compiler checks.","C# does not store a default number when a procedure gives back nothing. It stops the build instead."],answer:0,verify:{cases:[{run:`List<int> health = new List<int>();
health.Add(5);
health.Add(9);
void Drink(List<int> health, int i)
{
    health[i] = health[i] + 3;
}

int after = Drink(health, 0);
Console.WriteLine(after);`,error:"CS0029"},{run:`List<int> health = new List<int>();
health.Add(5);
health.Add(9);
void Drink(List<int> health, int i)
{
    health[i] = health[i] + 3;
}

Drink(health, 0);
Console.WriteLine(health[0]);`,out:"8"}]}},{id:"mid15-m3",skill:"rewrite",type:"mcq",stem:"Heal is from the game. The code should heal the hero at index i.",code:`int Heal(int hp)
{
    return hp + 3;
}

List<int> health = new List<int>();
health.Add(6);
health.Add(9);
int i = 1;
health[i] = Heal(i);
Console.WriteLine(health[i]);`,question:"What is printed?",choices:["4","12","9","6"],why:["The call passes i, not health[i]. i is 1, so Heal(1) is 4, and that is stored in health[1].","12 is what the hero should get: Heal(health[i]) is Heal(9). The call passes the index instead of the health.","9 would stay if the result were never stored. It is stored, in health[i].","6 is health[0]. The line changes health[1], and the answer is its new value."],answer:0,verify:{cases:[{run:`int Heal(int hp)
{
    return hp + 3;
}

List<int> health = new List<int>();
health.Add(6);
health.Add(9);
int i = 1;
health[i] = Heal(i);
Console.WriteLine(health[i]);`,out:"4"},{run:`int Heal(int hp)
{
    return hp + 3;
}

List<int> health = new List<int>();
health.Add(6);
health.Add(9);
int i = 1;
health[i] = Heal(health[i]);
Console.WriteLine(health[i]);`,out:"12"}]}},{id:"mid15-w1",skill:"wr-calls",type:"wr",source:"2024 exam, Set 2, question 2(b)",released:"2024s2-2b",labels:ns,listI:U,listII:zi,prompt:fr,rows:[{name:"The outcome of the call in Procedure (ii)",levels:['Missing, or about Carve in general with nothing about this board and "fire".',"Says it carves a rune, but not where, or what the board shows afterward.",'Carve(board, 9, "fire") puts fire in the last slot, slot 3, because 9 is too big and is cut back to board.Count - 1. The line prints THE RUNE BOARD: - - - fire.']},{name:"A new call with the same outcome, and why",levels:['Missing, the same arguments again, or a call that gives a different board (like Carve(board, 0, "fire"), which puts fire in the first slot).',"A call that does give the same board, with no reason, or a reason with no call.",'A call such as Carve(board, 3, "fire") or Carve(board, 20, "fire"), with the reason: slot 3 is the last slot, and a slot above 3 is set to 3, so fire ends up in the same place.']}],model:`The call Carve(board, 9, "fire") is meant to carve the rune fire into the board. 9 is bigger than board.Count - 1, which is 3, so the second if sets slot to 3. Then board[3] becomes "fire". The board shows - - - fire, and the program prints THE RUNE BOARD: - - - fire.

A new call with a different argument is Carve(board, 3, "fire"). Slot 3 is already the last slot, so neither if changes it, and board[3] becomes "fire". The board is the same as before.`,note:kr,facts:'Carve(board, 9, "fire"), Carve(board, 3, "fire") and Carve(board, 20, "fire") each print THE RUNE BOARD: - - - fire. Carve(board, -4, "fire") prints THE RUNE BOARD: fire - - - and Carve(board, 1, "fire") prints THE RUNE BOARD: - fire - -, so those are different outcomes. On the quiz, and on the exam about your own code: say what the shown call does, then pick a different argument that reaches the same result through the same code, and say why from the procedure.',verify:{cases:[{run:`${zi}
${U}`,out:rs},{run:`${ce('Carve(board, 3, "fire");')}
${U}`,out:rs},{run:`${ce('Carve(board, 20, "fire");')}
${U}`,out:rs},{run:`${ce('Carve(board, -4, "fire");')}
${U}`,out:"THE RUNE BOARD: fire - - -"},{run:`${ce('Carve(board, 1, "fire");')}
${U}`,out:"THE RUNE BOARD: - fire - -"}]}},{id:"mid16-m1",skill:"index",type:"mcq",stem:"Consider the following code segment.",code:`List<string> line = new List<string>();
line.Add("Rook");
line.Add("Mote");
line.Add("Hero");
line.RemoveAt(0);
line.Add("Grub");
Console.WriteLine(line[0] + " " + line[2] + " " + line.Count);`,question:"What is printed?",choices:["Mote Grub 3","Rook Grub 4","Mote Hero 3","Rook Hero 3"],why:["RemoveAt(0) takes Rook out and the others move up, so the list is Mote, Hero. Add puts Grub at the end: Mote, Hero, Grub. line[0] is Mote, line[2] is Grub, and Count is 3.","Rook is gone, and so the list never holds four items. RemoveAt makes the list one shorter.","Hero is at index 1 after the move. Grub is added at the end, and it is line[2].","Rook was removed from the front, so it is not at index 0, and Hero is not at index 2."],answer:0,verify:{out:"Mote Grub 3"}},{id:"mid16-m2",skill:"listloop",type:"mcq",stem:"Each hero has a name and a health in two lists. The health list is missing one entry.",code:`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");
List<int> health = new List<int>();
health.Add(10);
health.Add(7);
for (int i = 0; i < names.Count; i++)
{
    Console.WriteLine(names[i] + " " + health[i]);
}`,question:"What happens?",choices:["It prints two lines, then crashes when it runs.","It prints three lines, with Hero 0 last.","It crashes before anything is printed.","It does not build: the two lists have different lengths."],why:["The loop follows names, which has 3 entries. i is 0 and 1, and Rook 10 and Mote 7 are printed. At i = 2 the line reads health[2], and health has only two entries, so it crashes (ArgumentOutOfRangeException).","A list does not fill in a missing entry with 0. health[2] is not there to read.","The first two passes run fine. The line is printed before the crash on the third pass.","C# does not compare the lengths of two lists when it builds. The crash comes when the loop reaches index 2."],answer:0,verify:{cases:[{run:`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");
List<int> health = new List<int>();
health.Add(10);
health.Add(7);
for (int i = 0; i < names.Count; i++)
{
    Console.WriteLine(names[i] + " " + health[i]);
}`,crash:"ArgumentOutOfRangeException"},{run:`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");
List<int> health = new List<int>();
health.Add(10);
health.Add(7);
for (int i = 0; i < health.Count; i++)
{
    Console.WriteLine(names[i] + " " + health[i]);
}`,out:`Rook 10
Mote 7`}]}},{id:"mid16-m3",skill:"totals",type:"mcq",stem:"TotalLoot should add up every coin amount in the list.",code:`List<int> coins = new List<int>();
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
}`,question:"What is printed?",choices:["15","18","10","13"],why:["The loop stops when i < 3 is false, so it adds the entries at 0, 1 and 2: 5 + 2 + 8 = 15. The last entry, 3, is never added.","18 is the right total, 5 + 2 + 8 + 3. It needs i < coins.Count, without the - 1.","10 is 8 + 2, two of the entries. The loop adds the first three.","13 is the total without the first entry, 2 + 8 + 3. The loop starts at 0, so it counts the 5."],answer:0,verify:{out:"15"}},{id:"mid16-w1",skill:"wr-validity",type:"wr",source:"2024 exam, Set 1, question 2(c)",released:"2024s1-2c",listI:hs,listII:ji,call:Qi,prompt:wr,rows:[{name:"Visits every element and passes each one to checkValidity",levels:["Missing, checks only one pet, or passes the index i (or the whole list kennel) to checkValidity.","Loops over kennel, but too vague to code: no start or stop, or it is unclear what is passed.","Starts i at 0 and keeps going while i < kennel.Count, calling checkValidity(kennel[i]) on each pass, so each call gets one pet name."]},{name:"Returns the right answer at the right time",levels:["Missing, or returns true as soon as one name is valid.","Returns false for an invalid name, but does not say when true is returned, or returns true inside the loop.","Returns false as soon as one call gives false, and returns true only after the loop has checked every pet."]}],model:`1. Write a procedure AllValid that takes the list kennel.
2. Set i to 0.
3. While i is less than kennel.Count, call checkValidity(kennel[i]). This passes one pet name, like "Mochi", not the number i.
4. If that call returns false, stop and return false. One invalid pet is enough.
5. If it returns true, add 1 to i and go back to step 3.
6. When the loop ends, every pet has been checked and none was invalid, so return true.`,note:Tr,facts:`A C# version of these steps, with a stand-in checkValidity that accepts a name starting with a capital letter, gives True for Biscuit, Pepper, Mochi. After Admit(kennel, "rex"); it gives False. Calling checkValidity(kennel) does not build (CS1503): kennel is a whole list, and checkValidity takes one string. On the quiz, and on the exam about your own code: write the same steps with the list's own name, a loop to its Count, and checkValidity on each entry, list[i].`,verify:{cases:[{run:`${hs}
${Qi}
${Xi}
${ji}`,out:qr},{run:`${hs}
Console.WriteLine(AllValid(kennel));
Admit(kennel, "rex");
Console.WriteLine(AllValid(kennel));
${Xi}
${Rr}`,out:`True
False`},{run:`List<string> kennel = new List<string> { "Biscuit", "Pepper" };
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
}`,error:"CS1503"}]}},{id:"mid17-m1",skill:"byhand",type:"mcq",stem:"Weaken is meant to lower a hero's health by 3.",code:`void Weaken(int hp)
{
    hp = hp - 3;
}

int hp = 9;
Weaken(hp);
Console.WriteLine(hp);`,question:"What is printed?",choices:["9","6","0","-3"],why:["The parameter hp is a copy of the 9 that was passed in. Weaken changes the copy, and the variable hp in the main program stays 9.","6 is the value of the copy inside Weaken, after 3 is taken away. The main program never sees it.","0 is not a value in this code. Nothing in the program sets hp to 0.","-3 would come from a variable that started at 0. hp starts at 9."],answer:0,verify:{out:"9"}},{id:"mid17-m2",skill:"rewrite",type:"mcq",stem:"Repeat should give a piece of text a number of times.",code:`string Repeat(string piece, int times)
{
    string line = "";
    for (int i = 0; i < times; i++)
    {
        line = line + piece;
    }
    return line;
}

Console.WriteLine(Repeat(3, "ab"));`,question:"What happens?",choices:["It does not build.","It prints ababab, three copies of ab.","It prints 3ab, the arguments in order.","It crashes when it runs."],why:['The first parameter is a string and the second is an int, but the call passes 3 first and "ab" second. The arguments are in the wrong order, and an int cannot be passed as a string, so the build stops (CS1503).','ababab is what Repeat("ab", 3) gives. The call here has its arguments in the other order.',"Repeat never prints its arguments. It does not get as far as running, because the call does not build.","A crash needs a program that builds. The wrong types are found when the program is built."],answer:0,verify:{cases:[{run:`string Repeat(string piece, int times)
{
    string line = "";
    for (int i = 0; i < times; i++)
    {
        line = line + piece;
    }
    return line;
}

Console.WriteLine(Repeat(3, "ab"));`,error:"CS1503"},{run:`string Repeat(string piece, int times)
{
    string line = "";
    for (int i = 0; i < times; i++)
    {
        line = line + piece;
    }
    return line;
}

Console.WriteLine(Repeat("ab", 3));`,out:"ababab"}]}},{id:"mid17-m3",skill:"rewrite",type:"mcq",stem:"Damage and Clamp are from the game.",code:`int Damage(int attackPower, int defense)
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

Console.WriteLine(Damage(Clamp(9, 0, 6), 2) + Damage(1, 4));`,question:"What is printed?",choices:["5","8","1","4"],why:["The innermost call goes first: Clamp(9, 0, 6) is 6. Damage(6, 2) is 4. Damage(1, 4) is 1 - 4 = -3, which is below 1, so it gives 1. The sum is 5.","8 skips the Clamp, so Damage(9, 2) is 7 and the second call adds 1. Clamp(9, 0, 6) cuts the 9 back to 6.","1 is only the second call, Damage(1, 4). The line adds the two calls.","4 is only the first call, Damage(Clamp(9, 0, 6), 2). The line adds the two calls."],answer:0,verify:{out:"5"}},{id:"mid17-w1",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:ns,listI:ls,listII:Ki,prompt:gr,rows:[{name:"The parameters, from the procedure header",levels:["Missing, or names the arguments 6, 4 and '.', or a variable inside the procedure (row, x, y).","Names one or two of them, or mixes a parameter with an argument.","width, height, and floor, from the header MakeRoom(int width, int height, char floor)."]},{name:"How the parameters manage complexity",levels:["Missing, or explains how a list manages complexity instead of the parameters.",'Vague: "it makes the code reusable," with nothing about what width, height and floor change.',"One procedure builds a room of any size and floor: width and height decide how many tiles each row and the room have, and floor decides the tile inside the walls, so the same loops make a 6 by 4 room or a 4 by 3 room. Without them there would be one procedure per room."]}],model:`The parameters are width, height, and floor, in the header List<string> MakeRoom(int width, int height, char floor).

width and height let one procedure build a room of any size. The inner loop runs while x < width and the outer loop runs while y < height, so MakeRoom(6, 4, '.') gives a room 6 wide and 4 tall, and MakeRoom(4, 3, '~') gives a smaller one with the same code. floor is the tile inside the walls, so the same procedure can build a room of dots or a room of water. Without the parameters I would need a different procedure for every size and every floor.`,note:Ar,facts:"MakeRoom(6, 4, '.') gives the four rows ######, #....#, #....#, ######. MakeRoom(4, 3, '~') gives ####, #~~#, ####. On the quiz, and on the exam about your own code: name every parameter from the header of the procedure on your Personalized Project Reference, not the values in the call, and say what each one lets a single procedure change.",verify:{cases:[{run:`${Ki}
${ls}`,out:Sr},{run:`List<string> room = MakeRoom(4, 3, '~');
${Zi}
${ls}`,out:`####
#~~#
####`}]}},{id:"mid18-m1",skill:"grid",type:"mcq",stem:"This loop goes down each column instead of across each row.",code:`List<string> level = new List<string>();
level.Add("#.@");
level.Add("#$.");
for (int x = 0; x < level[0].Length; x++)
{
    for (int y = 0; y < level.Count; y++)
    {
        Console.Write(level[y][x]);
    }
    Console.WriteLine();
}`,question:"What is the second line printed?",choices:[".$","#.","$.","@."],why:["The outer loop is x, so each line is one column. For x = 1 the inner loop reads level[0][1], which is ., and then level[1][1], which is $. The line is .$","#. is the start of the first row, level[0]. The loop reads the column, with y changing fastest.","$. is the second row, from index 1 on. It reads across the row, and the loop reads down the column.","@. is the last column, x = 2, so it is the third line."],answer:0,verify:{out:`##
.$
@.`}},{id:"mid18-m2",skill:"grid",type:"mcq",stem:"This code finds the first $ in the level, reading row by row.",code:`List<string> level = new List<string>();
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
}`,question:"What is printed?",choices:["3 1","1 2","3 2","1 1"],why:["Both functions stop at the first $ they meet, and the rows are read from the top. The first $ is in row 1 at column 3, so FindTileX gives 3 and FindTileY gives 1.","1 2 is the place of the second $, in row 2 at column 1. The functions return at the first match and never look at row 2.","3 2 mixes the two: the column of the first $ and the row of the second. Both functions find the same $.","1 1 mixes the other way: the column of the second $ and the row of the first."],answer:0,verify:{out:"3 1"}},{id:"mid18-m3",skill:"draw",type:"mcq",stem:"This code is meant to copy the second row of the level into row.",code:`List<string> level = new List<string>();
level.Add("#..#");
level.Add("#$.#");
string row = "";
for (int x = 0; x < level[1].Length; x++)
{
    row = level[1][x];
}
Console.WriteLine(row);`,question:"What happens?",choices:["It does not build: level[1][x] is a char, and row holds a string.","It prints #, the last tile of the row.","It prints #$.#, the whole second row.","It crashes when it runs."],why:["level[1][x] is one tile, a char. row is a string, and C# does not turn a char into a string on its own, so the build stops (CS0029). The line needs row = row + level[1][x];","# is what row would hold if each pass replaced it, but the program never runs. The assignment does not build.","#$.# is what row = row + level[1][x] would give. Without the row + the program does not build.","x never goes past the end of the row. The program does not build, so it never runs."],answer:0,verify:{cases:[{run:`List<string> level = new List<string>();
level.Add("#..#");
level.Add("#$.#");
string row = "";
for (int x = 0; x < level[1].Length; x++)
{
    row = level[1][x];
}
Console.WriteLine(row);`,error:"CS0029"},{run:`List<string> level = new List<string>();
level.Add("#..#");
level.Add("#$.#");
string row = "";
for (int x = 0; x < level[1].Length; x++)
{
    row = row + level[1][x];
}
Console.WriteLine(row);`,out:"#$.#"}]}},{id:"mid18-w1",skill:"wr-io",type:"wr",source:"2025 exam, Set 2, question 1",released:"2025s2-q1",labels:br,listI:Ji,listII:en,prompt:yr,rows:[{name:"A specific unexpected or invalid input",levels:["Missing, no specific input, or a valid input like quests or accept ogre.",'Describes a kind of input ("a typo") without the exact text.',"An exact input the program does not expect: accept with no quest, Quests with a capital Q, or jump."]},{name:"What the program does after it",levels:['Missing, or a behavior the code does not have ("the game crashes").','"It ignores it," with nothing about what is printed or kept.',`What really happens: for accept alone, SecondWord gives "", MyRecord adds nothing, and it prints Quests accepted: 2, the same as before. For Quests, "Quests" == "quests" is false, so it prints I don't know that command. Type help.`]}],model:`An unexpected input is accept, with no quest after it.

FirstWord(command) is accept, so the first if runs. SecondWord(command) is "", because nothing was typed after accept. MyRecord checks quest != "", which is false, so nothing is added to log. The program prints Quests accepted: 2, the same number as before, so no empty quest ends up in the log and nothing crashes.`,note:Lr,facts:"With accept typed, it prints Quests accepted: 2. With Quests typed, it prints I don't know that command. Type help. With accept dragon typed, it prints Quests accepted: 3, so a quest the program has never heard of is still added. With jump typed, it prints I don't know that command. Type help. On the quiz, and on the exam about your own code: give the feature's word with a capital letter, or a command with its second word left out, and say exactly what the program prints.",verify:{cases:[{run:le("accept"),out:"Quests accepted: 2"},{run:le("Quests"),out:"I don't know that command. Type help."},{run:le("accept dragon"),out:"Quests accepted: 3"},{run:le("jump"),out:"I don't know that command. Type help."},{run:le("quests"),out:`THE QUEST LOG: every quest the party has accepted
1. ogre
2. key`}]}}],de=e=>tn.filter(t=>t.id.startsWith(`mid${e}-`)),sn={items:tn,forms:[{id:"mid14",name:"WR14 practice: Algorithm",items:de(14)},{id:"mid15",name:"WR15 practice: Calls and errors",items:de(15)},{id:"mid16",name:"WR16 practice: Lists",items:de(16)},{id:"mid17",name:"WR17 practice: Procedures and parameters",items:de(17)},{id:"mid18",name:"WR18 practice: Program design",items:de(18)}]};var Pr="Consider the first selection statement included in the Procedure section of your Personalized Project Reference. Identify the Boolean expression in this selection statement. Identify a specific value or set of values that will cause this expression to evaluate to false. Explain why the specified value(s) will cause the expression to evaluate to false.",Or="Consider the list included in the List section of your Personalized Project Reference. Suppose another programmer adds several new elements to the end of the list. Explain how the code segment in part (ii) of the List section would need to be modified to account for the additional elements. If no changes to the code segment are necessary, explain why this is the case for your program.",Er="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.",Mr="Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Another programmer is planning to use your procedure in a different program and wants to write some test cases to check whether it will work. Write a procedure call with specific argument(s) that your procedure will accept but will cause your procedure to behave incorrectly. Describe the incorrect behavior. Explain why the incorrect behavior occurs as a result of this call. If it is not possible for a call with accepted arguments to cause your procedure to behave incorrectly, explain why this is the case for your procedure.",Nr="One point, earned or not, as on the exam: the Boolean expression of the first selection statement, a specific value that makes it false, and why. A value that makes it true, or no specific value, earns nothing.",Fr='One point, earned or not, as on the exam. "No change is needed" with no reason earns nothing, and so does a change that is not needed.',$r="One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how the list manages complexity instead of the parameters.",Hr="One point, earned or not, as on the exam. The call needs specific arguments the procedure accepts, and the answer must say what goes wrong and why. A call that does not build earns nothing.",ds=["Procedure (i)","Procedure (ii)"],h=(e,t,s)=>{if(!e.includes(t))throw new Error("rep: not found: "+t);return e.replace(t,s)},z=`char TileAt(List<string> level, int x, int y)
{
    if (y < 0 || y >= level.Count) return '#';
    if (x < 0 || x >= level[y].Length) return '#';
    return level[y][x];
}`,Br=`string FirstWord(string text)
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
}`,cs=`int Heal(int hp)
{
    return hp + 3;
}`;var us=`string Hunger(int food)
{
    if (food >= 8) return "full";
    else if (food >= 4) return "fine";
    else return "hungry";
}

Console.WriteLine(Hunger(4));`,ms=`string Courage(int hp, int maxHp)
{
    if (hp * 4 > maxHp * 3) return "fierce";
    else if (hp * 2 > maxHp) return "calm";
    else return "afraid";
}

Console.WriteLine(Courage(6, 8));`,Re=`List<string> level = new List<string>();
level.Add("#######");
level.Add("#.M.$.#");
level.Add("#.#M#.#");
level.Add("#@...M#");
level.Add("#######");`,Se=`int BuyItem(List<string> inventory, int gold, string item, int price)
{
    if (gold >= price)
    {
        inventory.Add(item);
        return gold - price;
    }
    return gold;
}

List<string> inventory = new List<string>();
int gold = 10;`,ps=`int MostGold(List<int> gold)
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
Console.WriteLine(MostGold(gold));`,Dr=`int Shield(int incoming, int block)
{
    int left = incoming - block;
    if (left < 0) left = 0;
    return left;
}`,fs=`int CountLong(List<string> names)
{
    int count = 0;
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i].Length > 3) count = count + 1;
    }
    return count;
}

List<string> names = new List<string> { "Rook", "Mote", "Hero", "Bat", "Ogre" };
Console.WriteLine(CountLong(names));`,ws=`int FindLastMonster(List<string> names, string name)
{
    for (int i = names.Count - 1; i >= 0; i--)
    {
        if (names[i] == name) return i;
    }
    return -1;
}

List<string> names = new List<string> { "Grub", "Bat", "Grub", "Ogre" };
Console.WriteLine(FindLastMonster(names, "Grub"));`,Pe=`int ComboDamage(List<int> hits)
{
    int total = 1;
    for (int i = 0; i < hits.Count; i++)
    {
        total = total * hits[i];
    }
    return total;
}

List<int> hits = new List<int> { 2, 3, 4 };
Console.WriteLine(ComboDamage(hits));`,Oe=`int CountRecords(List<int> scores)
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
Console.WriteLine(CountRecords(scores));`,gs=`int TotalCoins(List<int> coins)
{
    int total = 0;
    for (int i = 0; i <= coins.Count; i++)
    {
        total = total + coins[i];
    }
    return total;
}

List<int> coins = new List<int> { 3, 5, 2 };
Console.WriteLine(TotalCoins(coins));`,ys=`int LowestHealth(List<int> health)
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
Console.WriteLine(LowestHealth(health));`,C=`string ForgeReport(List<string> ledger, string item)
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
}`,bs=`void Forge(List<string> ledger, string item)
{
    if (item != "")
    {
        ledger.Add(item);
    }
}`,vs=`List<string> ledger = new List<string>();
Forge(ledger, "sword");
Forge(ledger, "axe");
Forge(ledger, "sword");`,ks=`List<string> ledger = new List<string> { "sword", "axe", "sword" };
Console.WriteLine(ForgeReport(ledger, ""));
Console.WriteLine(ForgeReport(ledger, "sword"));`,Ts='Console.WriteLine(ForgeReport(ledger, ""));',As=e=>`List<string> ledger = new List<string> { "sword", "axe", "sword" };
${e}
${C}`,on=[{id:"pm1-01",skill:"byhand",type:"mcq",difficulty:"easy",stem:"This function is in the game.",code:`string TileName(char tile)
{
    if (tile == '#') return "wall";
    else if (tile == '+') return "door";
    else if (tile == '$') return "loot";
    else return "floor";
}

Console.WriteLine(TileName('M'));`,question:"What is printed?",choices:["floor","wall","monster","It does not build."],why:["'M' is not '#', '+' or '$', so all three tests are false and the else runs. TileName returns floor.","wall is for the tile '#'. The tile here is 'M', so the first test is false.","TileName has no test for 'M' and never returns monster. A tile that matches nothing falls to the else.","The function takes one char and is given one char, and every path returns a string, so it builds."],answer:0,verify:{out:"floor"}},{id:"pm1-02",skill:"byhand",type:"mcq",difficulty:"easy",stem:"Hunger tells the player how well fed the party is.",code:us,question:"What is printed?",choices:["fine","hungry","full","4"],why:["food is 4. 4 >= 8 is false, so the first test fails. 4 >= 4 is true, so Hunger returns fine.","hungry would be right only if the second test were food > 4. It is >=, so 4 passes it.","full needs food of 8 or more. 4 is not.","Hunger returns one of three words. It never returns the number it was given."],answer:0,verify:{cases:[{run:us,out:"fine"},{run:h(us,"food >= 4","food > 4"),out:"hungry"}]}},{id:"pm1-03",skill:"byhand",type:"mcq",difficulty:"easy",stem:"Shield works out how much of a hit gets through a block.",code:`int Shield(int incoming, int block)
{
    int left = incoming - block;
    if (left < 0) left = 0;
    return left;
}

Console.WriteLine(Shield(2, 6));`,question:"What is printed?",choices:["0","-4","4","2"],why:["left starts as 2 - 6, which is -4. -4 < 0 is true, so left is set to 0, and Shield returns 0.","-4 is what the subtraction gives, but the if sets left to 0 before the return.","4 is 6 - 2, with the two arguments swapped. The function takes incoming first, so the sum is 2 - 6.","2 is the first argument. Shield never returns it, because it always returns left."],answer:0,verify:{out:"0"}},{id:"pm1-04",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"GoesFirst picks who acts first in a fight.",code:`string GoesFirst(int rookSpeed, int batSpeed)
{
    if (rookSpeed >= batSpeed) return "Rook";
    else return "Bat";
}

Console.WriteLine(GoesFirst(6, 6));`,question:"What is printed?",choices:["Rook","Bat","Nobody","It does not build."],why:["6 >= 6 is true, because >= is true when the two sides are equal. So the first return runs and the answer is Rook.","Bat is the else. The else runs only when rookSpeed >= batSpeed is false, and with a tie it is true.","GoesFirst has only two possible answers. Nobody is not one of them, so a tie still gives Rook or Bat.","Both returns give a string and the header says string, so the function builds."],answer:0,verify:{out:"Rook"}},{id:"pm1-05",skill:"rewrite",type:"mcq",difficulty:"moderate",mono:!0,stem:"Flee decides whether the party runs from a fight.",code:`bool Flee(int hp, int monsters, bool cornered)
{
    return hp < 4 || (monsters >= 3 && cornered);
}`,question:"Which call returns true?",choices:["Flee(5, 3, true)","Flee(5, 3, false)","Flee(10, 2, true)","Flee(9, 1, false)"],why:["hp < 4 is false for 5. In the brackets, monsters >= 3 is true and cornered is true, so the && gives true. false || true is true.","hp < 4 is false. cornered is false, so the && in the brackets is false. false || false is false.","hp < 4 is false for 10. There are only 2 monsters, so monsters >= 3 is false, and the brackets are false.","hp is 9 and there is 1 monster. Both sides of the || are false."],answer:0,verify:{run:`bool Flee(int hp, int monsters, bool cornered)
{
    return hp < 4 || (monsters >= 3 && cornered);
}
Console.WriteLine(Flee(5, 3, true) + " " + Flee(5, 3, false) + " " + Flee(10, 2, true) + " " + Flee(9, 1, false));`,out:"True False False False"}},{id:"pm1-06",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"This is part of Program.cs, where command is what the player typed. The player is at a door and has no key.",code:`bool hasKey = false;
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
Console.WriteLine("Turn over.");`,question:"What is printed?",choices:["The door is locked. then Turn over.","The door opens. then Turn over.","A heavy door. then Turn over.","The door is locked."],why:['command is "open", so the first test is true. Inside it, hasKey is false, so the inner else prints The door is locked. The line after the chain runs in every case, so Turn over. is printed too.',"The door opens. needs hasKey to be true. The player has no key, so the inner if is false.","A heavy door. is for the command look. The first test is already true for open, so the else if is skipped.","The last line is outside the chain, so it runs whichever branch ran. Turn over. is always printed."],answer:0,verify:{out:`The door is locked.
Turn over.`}},{id:"pm1-07",skill:"byhand",type:"mcq",difficulty:"difficult",stem:"Courage tells how the hero feels from the health left.",code:ms,question:"What is printed?",choices:["calm","fierce","afraid","It does not build."],why:["hp * 4 is 24 and maxHp * 3 is 24. 24 > 24 is false, so bold is skipped. hp * 2 is 12 and maxHp is 8, and 12 > 8 is true, so Courage returns calm.","fierce needs hp * 4 to be more than maxHp * 3. The two are equal at 24, and > is false for equal values.","afraid is the else. The second test, 12 > 8, is true, so the else is never reached.","Every path of Courage returns a string, and the header says string, so it builds."],answer:0,verify:{cases:[{run:ms,out:"calm"},{run:h(ms,"hp * 4 > maxHp * 3","hp * 4 >= maxHp * 3"),out:"fierce"}]}},{id:"pm1-08",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"StaminaAfter gives the stamina left after a step of the walk.",code:`int StaminaAfter(int stamina, int step)
{
    if (step % 5 == 0) return stamina + 2;
    else return stamina - 1;
}

Console.WriteLine(StaminaAfter(7, 10));`,question:"What is printed?",choices:["9","6","7","12"],why:["10 % 5 is 0, because 5 goes into 10 twice with nothing left. So the first test is true and the function returns 7 + 2, which is 9.","6 is the else, 7 - 1. The else runs only when step % 5 is not 0, and for 10 it is 0.","7 would mean stamina is not changed. Both branches change it.","12 adds 2 to the step, not to the stamina. The function adds 2 to stamina."],answer:0,verify:{out:"9"}},{id:"pm1-09",skill:"byhand",type:"mcq",difficulty:"easy",stem:"Encounter says what the party meets, from a roll of a die.",code:`string Encounter(int roll)
{
    if (roll == 1 || roll == 2) return "snake";
    else if (roll >= 3 && roll <= 5) return "rat";
    else if (roll == 6) return "wolf";
    else return "nothing";
}

Console.WriteLine(Encounter(3));`,question:"What is printed?",choices:["rat","snake","wolf","nothing"],why:["3 is not 1 and not 2, so the first test is false. 3 >= 3 and 3 <= 5 are both true, so the second test is true and the answer is rat.","snake is only for a roll of 1 or 2. The roll is 3, so roll == 1 and roll == 2 are both false.","wolf is only for a roll of 6.","nothing is the else. The second test is true for 3, so the else is never reached."],answer:0,verify:{out:"rat"}},{id:"pm1-10",skill:"byhand",type:"mcq",difficulty:"difficult",stem:"Revive brings a fallen hero back at half of maxHp. The party is Rook, Mote and Hero, and Mote has 0 health.",code:`int Revive(List<int> health, int who, int maxHp)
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
Console.WriteLine(Revive(health, 1, 10) + " " + health[1]);`,question:"What is printed?",choices:["Back on their feet. then 1 5","Still standing. then 0 0","Back on their feet. then 1 0","Nobody there. then -1 0"],why:["who is 1, which is a real index, so the first test is false. health[1] is 0, so the second test is false and the else runs. It prints Back on their feet., sets health[1] to 5, and returns 1. The call finishes before health[1] is read, so the line prints 1 5.","Still standing. is for a hero whose health is above 0. Mote's health is 0, so health[who] > 0 is false.","The call runs first, and it changes the list. By the time health[1] is read, it is 5, not 0.","Nobody there. is for an index that is below 0 or at least health.Count, which is 3. The index is 1."],answer:0,verify:{out:`Back on their feet.
1 5`}},{id:"pm1-11",skill:"index",type:"mcq",difficulty:"easy",stem:"Consider the following code segment.",code:`List<string> quests = new List<string>();
quests.Add("map");
quests.Add("key");
quests.RemoveAt(0);
quests.Add("crown");
Console.WriteLine(quests.Count + " " + quests[1]);`,question:"What is printed?",choices:["2 crown","3 crown","2 key","3 key"],why:["The list is map, key. RemoveAt(0) takes off map, leaving key, then crown is added at the end. The list is key, crown, so Count is 2 and quests[1] is crown.","3 counts map, which was removed. After RemoveAt(0) the list is shorter by one.","quests[1] is the second item, which is crown. key is at index 0.","3 counts the removed item, and key is at index 0, not index 1."],answer:0,verify:{out:"2 crown"}},{id:"pm1-12",skill:"index",type:"mcq",difficulty:"easy",stem:"bag holds map, torch and rope, in that order.",code:`List<string> bag = new List<string> { "map", "torch", "rope" };
Console.WriteLine(bag[bag.Count - 3]);`,question:"What is printed?",choices:["map","rope","torch","It builds, then crashes when it runs."],why:["bag.Count is 3, so the index is 3 - 3, which is 0. bag[0] is map, the first item.","rope is bag[bag.Count - 1], the last item. This line goes back three places from the end, not one.","torch is bag[1]. The index is 3 - 3, which is 0, not 1.","The index 0 is inside the list, which has indexes 0 to 2, so nothing crashes."],answer:0,verify:{out:"map"}},{id:"pm1-13",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"CountLong counts the names that are longer than 3 letters.",code:fs,question:"What is printed?",choices:["4","5","1","0"],why:["The lengths are Rook 4, Mote 4, Hero 4, Bat 3 and Ogre 4. Four of them are above 3, so count goes up four times.","5 is the number of names in the list. Bat has 3 letters, and 3 > 3 is false, so it is not counted.","1 counts only Bat, the one name the test leaves out. The if counts the names that pass.","0 is what you get if the test is Length > 4. The test is Length > 3, and four names pass it."],answer:0,verify:{cases:[{run:fs,out:"4"},{run:h(fs,"Length > 3","Length > 4"),out:"0"}]}},{id:"pm1-14",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"FindLastMonster looks for a name from the end of the list.",code:ws,question:"What is printed?",choices:["2","0","3","-1"],why:["The loop starts at the last index, 3, where the name is Ogre. Then i = 2 holds Grub, which matches, so the function returns 2.","0 is where the first Grub is. A loop that starts at the front would stop there, but this one starts at the end.","3 is the last index, where Ogre is. The function returns the index of the match, not the end of the list.","-1 is returned only when no name matches. Index 2 holds Grub."],answer:0,verify:{cases:[{run:ws,out:"2"},{run:h(ws,"for (int i = names.Count - 1; i >= 0; i--)","for (int i = 0; i < names.Count; i++)"),out:"0"}]}},{id:"pm1-15",skill:"totals",type:"mcq",difficulty:"moderate",stem:"ComboDamage multiplies the damage of every hit in a combo.",code:Pe,question:"What is printed?",choices:["24","9","0","12"],why:["total starts at 1. The loop multiplies it by 2, then 3, then 4, and 2 * 3 * 4 is 24.","9 is 2 + 3 + 4. The line in the loop multiplies, it does not add.","0 is what you get if total starts at 0, since 0 times anything is 0. total starts at 1 here.","12 is 3 * 4, which leaves out the first hit. The loop starts at i = 0, so it multiplies all three."],answer:0,verify:{cases:[{run:Pe,out:"24"},{run:h(Pe,"int total = 1;","int total = 0;"),out:"0"},{run:h(Pe,"int i = 0","int i = 1"),out:"12"}]}},{id:"pm1-16",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"CountRecords counts how many times a new best score is set in a run of scores.",code:Oe,question:"What is printed?",choices:["3","4","2","6"],why:["best starts at 4 and records at 1. 2 is not above 4. 6 is above 4, so records is 2. 3 is not above 6. The second 6 is not above 6. 8 is above 6, so records is 3.","4 counts the second 6 as a new record. The test is >, and 6 > 6 is false, so it is not a record.","2 leaves out the first score. The first score sets the first record, which is why records starts at 1.","6 is the number of scores. records only goes up when a score beats the best so far."],answer:0,verify:{cases:[{run:Oe,out:"3"},{run:h(Oe,"scores[i] > best","scores[i] >= best"),out:"4"},{run:h(Oe,"int records = 1;","int records = 0;"),out:"2"}]}},{id:"pm1-17",skill:"grid",type:"mcq",difficulty:"moderate",stem:"TileAt is in the game. This level is called the Crypt.",code:`${z}

${Re}
Console.WriteLine(TileAt(level, 5, 3));`,question:"What is printed?",choices:["M","#",".","@"],why:["TileAt(level, 5, 3) is level[3][5]. Row 3 is #@...M#, and the character at index 5 is M.","# is what TileAt(level, 3, 5) gives. That swaps x and y, and row 5 does not exist in a level of 5 rows, so TileAt gives #.",". is level[2][5], the row above, which is what you get by counting rows from 1 instead of 0.","@ is in row 3, but at x = 1. The x value here is 5."],answer:0,verify:{cases:[{run:`${z}

${Re}
Console.WriteLine(TileAt(level, 5, 3));`,out:"M"},{run:`${z}

${Re}
Console.WriteLine(TileAt(level, 3, 5));`,out:"#"},{run:`${z}

${Re}
Console.WriteLine(TileAt(level, 5, 2));`,out:"."}]}},{id:"pm1-18",skill:"grid",type:"mcq",difficulty:"easy",stem:"Consider the following code segment.",code:`List<string> level = new List<string>();
level.Add("########");
level.Add("#..$...#");
level.Add("#.##.#.#");
level.Add("#@...M.#");
level.Add("########");
Console.WriteLine(level[3].Length + " " + level.Count);`,question:"What is printed?",choices:["8 5","5 8","8 8","5 5"],why:["level[3] is #@...M.#, a row of 8 characters, so Length is 8. level holds 5 rows, so Count is 5.","5 8 has the two numbers swapped. Length is how wide one row is, and Count is how many rows there are.","level.Count counts the rows, not the characters in a row. There are 5 rows.","level[3].Length counts the characters in one row. A row has 8, not 5."],answer:0,verify:{out:"8 5"}},{id:"pm1-19",skill:"index",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`List<int> gold = new List<int> { 4, 8, 2, 6 };
gold.RemoveAt(1);
Console.WriteLine(gold.Count + " " + gold[1]);`,question:"What is printed?",choices:["3 2","3 8","4 2","3 6"],why:["RemoveAt(1) takes out the 8, and the items after it move down one place. The list is 4, 2, 6, so Count is 3 and gold[1] is 2.","8 is the item that was removed. After the move down, gold[1] holds the 2.","The list is one item shorter after RemoveAt, so Count is 3, not 4.","6 is the last item, gold[2] after the removal. gold[1] is the 2."],answer:0,verify:{out:"3 2"}},{id:"pm1-20",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"ReverseOf builds a new list with the items in the opposite order.",code:`List<int> ReverseOf(List<int> list)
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
Console.WriteLine(back[0] + " " + damage[0]);`,question:"What is printed?",choices:["9 4","4 9","9 9","4 4"],why:["The loop reads list from the end, so result is 9, 7, 4 and back[0] is 9. The function only reads damage, so damage is still 4, 7, 9 and damage[0] is 4.","4 9 has the two lists the wrong way round. back is the reversed list, and damage is the original.","9 9 would mean ReverseOf also changed damage. It never changes list, it only reads from it.","4 4 would mean back is not reversed. The loop goes from the last index down to 0, so the 9 is added first."],answer:0,verify:{out:"9 4"}},{id:"pm1-21",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"Sharpen is a function that gives back a better attack.",code:`int Sharpen(int attack)
{
    return attack + 2;
}

int attack = 3;
attack = Sharpen(attack);
Sharpen(attack);
Console.WriteLine(attack);`,question:"What is printed?",choices:["5","7","3","2"],why:["The first call returns 5, and attack = stores it, so attack is 5. The second call returns 7, but nothing keeps it, so attack stays 5.","7 is what the second call returns. Without attack = in front of it, the 7 is thrown away.","3 would be right if neither call were stored. The first one is stored with attack =.","2 is the amount added. Sharpen returns the attack plus 2, not just the 2."],answer:0,verify:{out:"5"}},{id:"pm1-22",skill:"rewrite",type:"mcq",difficulty:"easy",stem:"DoubleAll changes every amount in a list of gold.",code:`void DoubleAll(List<int> gold)
{
    for (int i = 0; i < gold.Count; i++)
    {
        gold[i] = gold[i] * 2;
    }
}

List<int> gold = new List<int> { 3, 5 };
DoubleAll(gold);
Console.WriteLine(gold[0] + " " + gold[1]);`,question:"What is printed?",choices:["6 10","3 5","6 5","It does not build."],why:["A list passed to a function is the same list, not a copy. DoubleAll sets gold[0] to 6 and gold[1] to 10, and the caller sees both changes.","3 5 would mean DoubleAll changed a copy. A list is shared with the function, so the changes stay.","6 5 would mean the loop stopped after one item. The loop runs while i < gold.Count, which is for both items.","A void function can change a list it is given, and the call is a line by itself, so it builds."],answer:0,verify:{out:"6 10"}},{id:"pm1-23",skill:"rewrite",type:"mcq",difficulty:"easy",stem:"Introduce puts a name and a health number in a sentence. A programmer swapped the two arguments by mistake.",code:`string Introduce(string name, int hp)
{
    return name + " has " + hp + " health.";
}

Console.WriteLine(Introduce(7, "Mote"));`,question:"What happens?",choices:["It does not build.","It prints 7 has Mote health.","It prints Mote has 7 health.","It builds, then crashes when it runs."],why:['The first parameter is a string and the call gives it 7, an int. The second is an int and the call gives it "Mote". C# checks the types before it runs, so the build stops (CS1503).',"C# does not use the values in the order they fit. It checks each argument against the parameter in the same place, so the build stops first.",'That is the output of Introduce("Mote", 7). C# does not swap the arguments to fix the order.',"A wrong type is found when the program is built, so the program never runs and cannot crash."],answer:0,verify:{cases:[{run:`string Introduce(string name, int hp)
{
    return name + " has " + hp + " health.";
}

Console.WriteLine(Introduce(7, "Mote"));`,error:"CS1503"},{run:`string Introduce(string name, int hp)
{
    return name + " has " + hp + " health.";
}

Console.WriteLine(Introduce("Mote", 7));`,out:"Mote has 7 health."}]}},{id:"pm1-24",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"Total is meant to give back the sum of two numbers.",code:`int Total(int a, int b)
{
    Console.WriteLine(a + b);
}

int t = Total(3, 4);
Console.WriteLine(t);`,question:"What happens?",choices:["It does not build.","It prints 7, then 7.","It prints 7, then 0.","It prints 7, then it crashes."],why:["The header says Total gives back an int, but the function only prints and has no return. C# stops the build (CS0161), because not every path returns a value.","Printing a number does not give it back. Total returns nothing, so t could never hold the 7.","A function that is declared int must return an int. C# does not fill in a 0 for it. The build stops instead.","The program does not build, so no line runs. Nothing is printed and nothing can crash."],answer:0,verify:{cases:[{run:`int Total(int a, int b)
{
    Console.WriteLine(a + b);
}

int t = Total(3, 4);
Console.WriteLine(t);`,error:"CS0161"},{run:`int Total(int a, int b)
{
    Console.WriteLine(a + b);
    return a + b;
}

int t = Total(3, 4);
Console.WriteLine(t);`,out:`7
7`}]}},{id:"pm1-25",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`int power = 2;
if (power > 1)
{
    int bonus = 5;
    power = power + bonus;
}
Console.WriteLine(power + bonus);`,question:"What happens?",choices:["It does not build, because bonus only exists inside the if.","It prints 12.","It prints 7.","It prints 2."],why:["bonus is made inside the braces of the if, so it is gone after the closing brace. The last line uses it outside, and C# stops the build (CS0103).","12 is 7 + 5, which would work if bonus were still there. It is not, so the program does not build.","7 is the value power holds after the if. The last line also needs bonus, and C# cannot find it.","2 is power before the if runs. The program does not build, so nothing is printed."],answer:0,verify:{cases:[{run:`int power = 2;
if (power > 1)
{
    int bonus = 5;
    power = power + bonus;
}
Console.WriteLine(power + bonus);`,error:"CS0103"},{run:`int power = 2;
if (power > 1)
{
    int bonus = 5;
    power = power + bonus;
}
Console.WriteLine(power);`,out:"7"}]}},{id:"pm1-26",skill:"rewrite",type:"mcq",difficulty:"moderate",mono:!0,stem:"This function is in the game. It returns the gold left after a purchase, and it adds the item to the inventory when the gold is enough.",code:`int BuyItem(List<string> inventory, int gold, string item, int price)
{
    if (gold >= price)
    {
        inventory.Add(item);
        return gold - price;
    }
    return gold;
}`,question:"Which line buys a lamp for 6 gold and keeps the gold that is left?",choices:['gold = BuyItem(inventory, gold, "lamp", 6);','BuyItem(inventory, gold, "lamp", 6);','gold = BuyItem(inventory, "lamp", gold, 6);','gold = BuyItem(inventory, gold, "lamp");'],why:["The four arguments are in the order of the parameters, and gold = stores the number that BuyItem returns, so gold is 4 afterward.","The lamp is bought, but the number BuyItem returns is thrown away. gold stays 10.",'The second parameter is an int and the third is a string, so "lamp" and gold are in the wrong places. The build stops (CS1503).',"BuyItem has four parameters and this call gives three. The build stops (CS7036)."],answer:0,verify:{cases:[{run:`${Se}
gold = BuyItem(inventory, gold, "lamp", 6);
Console.WriteLine(gold + " " + inventory.Count);`,out:"4 1"},{run:`${Se}
BuyItem(inventory, gold, "lamp", 6);
Console.WriteLine(gold + " " + inventory.Count);`,out:"10 1"},{run:`${Se}
gold = BuyItem(inventory, "lamp", gold, 6);
Console.WriteLine(gold);`,error:"CS1503"},{run:`${Se}
gold = BuyItem(inventory, gold, "lamp");
Console.WriteLine(gold);`,error:"CS7036"}]}},{id:"pm1-27",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"This code is in the game.",code:`void DrawRow(List<string> level, int y)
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
DrawLevel(level);`,question:"Which is the best explanation of how the parameter y in DrawRow manages complexity?",choices:["One procedure can draw any row of the level. Without y, the game would need a separate procedure for each row.","It makes DrawLevel run its loop fewer times.","It lets DrawRow change how many rows level has.","It holds the whole level, so no loop is needed."],why:["y tells DrawRow which row to print, so the same code draws row 0, row 1 or any other. Without it, there would be one nearly identical procedure for each row.","DrawLevel still loops once for every row. y does not change how many times the loop runs.","y is a row number. DrawRow only prints a row, and it cannot add or take away rows.","level holds the whole level, and y is only one number. DrawLevel still needs its loop to reach every row."],answer:0,verify:{out:`###
#@#
###`}},{id:"pm1-28",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"These functions are in the game.",code:`int Armor(int level)
{
    return level * 2;
}
${Dr}

Console.WriteLine(Shield(Armor(5), Armor(2) + 3));`,question:"What is printed?",choices:["3","7","10","0"],why:["The inside calls are worked out first. Armor(5) is 10, and Armor(2) + 3 is 4 + 3, which is 7. Shield(10, 7) is 10 - 7, which is 3.","7 is the block, the second argument. Shield returns what gets through, which is the incoming 10 minus 7.","10 is the incoming amount, the first argument. Shield takes the block away from it.","0 is Shield(7, 10), with the arguments in the other order. The first argument is Armor(5), which is 10."],answer:0,verify:{out:"3"}},{id:"pm1-29",skill:"rewrite",type:"mcq",difficulty:"difficult",stem:"These functions are in the game. Initials uses both of them.",code:`${Br}
string Initials(string text)
{
    return FirstWord(text).Substring(0, 1) + FirstWord(RestOfWords(text)).Substring(0, 1);
}

Console.WriteLine(Initials("hit grub hard"));`,question:"What is printed?",choices:["hg","hgh","gh","hh"],why:['FirstWord(text) is "hit", and its first letter is h. RestOfWords(text) is "grub hard", and FirstWord of that is "grub", whose first letter is g. The join is hg.',"hgh would need the first letter of all three words. Initials takes only two of them, the first and the second.","gh has the letters the wrong way round. The letter from FirstWord(text) is added first.","hh would take both letters from the first word. The second letter comes from FirstWord(RestOfWords(text)), which is grub."],answer:0,verify:{out:"hg"}},{id:"pm1-30",skill:"rewrite",type:"mcq",difficulty:"easy",stem:"This function is in the game.",code:`${cs}

Console.WriteLine(Heal(4, 2));`,question:"What happens?",choices:["It does not build.","It prints 7.","It prints 9.","It builds, then crashes when it runs."],why:["Heal has one parameter and the call gives it two arguments. C# checks the count before it runs, and the build stops (CS1501).","7 is Heal(4). The call has a second argument, and C# does not ignore it.","9 would add the 2 as well, but Heal has no place for a second value.","A wrong number of arguments is found when the program is built, so it never runs and cannot crash."],answer:0,verify:{cases:[{run:`${cs}

Console.WriteLine(Heal(4, 2));`,error:"CS1501"},{run:`${cs}

Console.WriteLine(Heal(4));`,out:"7"}]}},{id:"pm1-31",skill:"index",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`List<string> keys = new List<string>();
keys.Add("iron");
keys.Add("gold");
keys.Add("bone");
keys.RemoveAt(0);
Console.WriteLine(keys[2]);`,question:"What happens?",choices:["It builds, then crashes when it runs.","It prints bone.","It prints gold.","It does not build."],why:["After RemoveAt(0) the list is gold, bone, so Count is 2 and the last index is 1. keys[2] is past the end, and the program crashes with ArgumentOutOfRangeException.","bone was at index 2 before the removal. After it, bone moved down to index 1.","gold is at index 0 after the removal. keys[2] is not a place in the list.","keys[2] is a good line of C#. A bad index is found when the program runs, not when it builds."],answer:0,verify:{cases:[{run:`List<string> keys = new List<string>();
keys.Add("iron");
keys.Add("gold");
keys.Add("bone");
keys.RemoveAt(0);
Console.WriteLine(keys[2]);`,crash:"ArgumentOutOfRangeException"},{run:`List<string> keys = new List<string>();
keys.Add("iron");
keys.Add("gold");
keys.Add("bone");
keys.RemoveAt(0);
Console.WriteLine(keys[1]);`,out:"bone"}]}},{id:"pm1-32",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"A programmer changed int i = 0 to int i = 1 in MostGold. gold holds 9, 4 and 2, in that order.",code:h(ps,"int i = 0","int i = 1"),question:"What is printed?",choices:["4","9","0","It builds, then crashes when it runs."],why:["The loop starts at index 1, so it never looks at the 9 at index 0. best starts at 0. i = 1: 4 > 0, so best is 4. i = 2: 2 > 4 is false. MostGold returns 4.","9 is the answer from before the change. The changed loop skips gold[0], so it never sees the 9.","0 is where best starts. The 4 at index 1 is above 0, so best is updated.","The loop starts at 1 and stops before gold.Count, so it stays inside the list."],answer:0,verify:{cases:[{run:h(ps,"int i = 0","int i = 1"),out:"4"},{run:ps,out:"9"}]}},{id:"pm1-33",skill:"totals",type:"mcq",difficulty:"moderate",stem:"TotalCoins adds up the coins in a list. A programmer changes i < coins.Count to i <= coins.Count.",code:gs,question:"What kind of error is this?",choices:["A run-time error. The program builds, then crashes when i reaches 3.","A syntax error. The program does not build.","A logic error. It runs and gives a total that is too small.","A logic error. It runs and gives a total that is too big."],why:["The change is good C#, so the program builds. When i is 3, coins[3] is past the end of a list of 3, and the program crashes with ArgumentOutOfRangeException.","A syntax error stops the build. Changing < to <= is good C#, so the program builds.","The program does not finish and give a total. It crashes before it can return one.","A <= loop does not add anything extra. It tries to read one more item than the list has, and the program crashes."],answer:0,verify:{cases:[{run:gs,crash:"ArgumentOutOfRangeException"},{run:h(gs,"i <= coins.Count","i < coins.Count"),out:"10"}]}},{id:"pm1-34",skill:"draw",type:"mcq",difficulty:"moderate",stem:"Stripes builds a pattern of stars and dashes for the edge of a banner.",code:`string Stripes(int n)
{
    string row = "";
    for (int i = 1; i <= n; i++)
    {
        if (i % 2 == 0) row = row + "*";
        else row = row + "-";
    }
    return row;
}

Console.WriteLine(Stripes(5));`,question:"What is printed?",choices:["-*-*-","*-*-*","-*-*","-----"],why:["i runs 1 to 5. It adds a dash for 1, a star for 2, a dash for 3, a star for 4 and a dash for 5, which is -*-*-.","*-*-* starts with a star, which is what a loop from i = 0 would give. This loop starts at 1, and 1 is odd, so the first character is a dash.","-*-* is only four characters. The loop uses <=, so it also runs for i = 5.","Every dash would mean the if is never true. i % 2 == 0 is true for 2 and 4."],answer:0,verify:{out:"-*-*-"}},{id:"pm1-35",skill:"forloop",type:"mcq",difficulty:"difficult",stem:"Consider the following code segment.",code:`int steps = 0;
for (int row = 0; row < 3; row++)
{
    for (int col = row; col < 3; col++)
    {
        steps = steps + 1;
    }
}
Console.WriteLine(steps);`,question:"What is printed?",choices:["6","9","5","3"],why:["The inner loop starts at col = row. For row 0 it runs for col 0, 1 and 2, which is 3 times. Row 1 gives 2 times and row 2 gives 1 time. 3 + 2 + 1 is 6.","9 would be right if the inner loop always started at 0. It starts at row, so it gets shorter each time.","5 leaves out the last row. For row = 2, col starts at 2 and 2 < 3 is true, so the inner body runs once.","3 is how many times the outer loop runs. The inner body runs more often than that."],answer:0,verify:{cases:[{run:`int steps = 0;
for (int row = 0; row < 3; row++)
{
    for (int col = row; col < 3; col++)
    {
        steps = steps + 1;
    }
}
Console.WriteLine(steps);`,out:"6"},{run:`int steps = 0;
for (int row = 0; row < 3; row++)
{
    for (int col = 0; col < 3; col++)
    {
        steps = steps + 1;
    }
}
Console.WriteLine(steps);`,out:"9"}]}},{id:"pm1-36",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"This is meant to take every Bat out of the list of foes.",code:`List<string> foes = new List<string> { "Bat", "Bat", "Bat", "Grub" };
for (int i = 0; i < foes.Count; i++)
{
    if (foes[i] == "Bat")
    {
        foes.RemoveAt(i);
    }
}
Console.WriteLine(foes.Count + " " + foes[0]);`,question:"What is printed?",choices:["2 Bat","1 Grub","3 Bat","4 Bat"],why:["i = 0 removes the first Bat, and the other two move down. i = 1 removes the Bat that moved to index 1. Now the list has 2 items, and i = 2 is not below Count, so the loop ends. A Bat is left at index 0, and Grub is at index 1.","1 Grub is what a correct removal gives. Every time an item is removed, the next one moves down and the loop skips it.","3 Bat would mean only one Bat was removed. The loop removes one at i = 0 and another at i = 1.","4 Bat is the list as it started. The if is true for the first item, so something is removed."],answer:0,verify:{out:"2 Bat"}},{id:"pm1-37",skill:"byhand",type:"mcq",difficulty:"difficult",mono:!0,stem:"InRange is meant to be true only when x is from low to high. A programmer wrote || where && belonged.",code:`bool InRange(int x, int low, int high)
{
    return x >= low || x <= high;
}`,question:"Which call shows that InRange now gives a wrong answer?",choices:["InRange(0, 1, 9)","InRange(5, 1, 9)","InRange(1, 1, 9)","InRange(9, 1, 9)"],why:["0 is below low, so the right answer is false. With ||, 0 <= 9 is true, so the changed function gives true. A value outside the range is what tells && and || apart.","5 is inside the range. x >= low and x <= high are both true, so && and || both give true.","1 is equal to low, which is inside the range. Both parts are true, so && and || both give true.","9 is equal to high, which is inside the range. Both parts are true, so && and || both give true."],answer:0,verify:{run:`bool InRange(int x, int low, int high)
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
Console.WriteLine(InRange(9, 1, 9) + " " + Fixed(9, 1, 9));`,out:`True False
True True
True True
True True`}},{id:"pm1-38",skill:"forloop",type:"mcq",difficulty:"difficult",stem:"A hero is poisoned. The poison hurts every turn and gets weaker every second turn.",code:`int hp = 12;
int poison = 3;
for (int turn = 1; turn <= 4; turn++)
{
    hp = hp - poison;
    if (turn % 2 == 0)
    {
        poison = poison - 1;
    }
}
Console.WriteLine(hp);`,question:"What is printed?",choices:["2","6","4","0"],why:["Turn 1: hp is 9. Turn 2: hp is 6, and poison drops to 2. Turn 3: hp is 4. Turn 4: hp is 2, and poison drops to 1. The loop ends with hp at 2.","6 is hp after turn 2. The loop runs while turn <= 4, so it goes on for turns 3 and 4.","4 is hp after turn 3. The loop test is <=, so turn 4 runs too.","0 is 12 - 3 - 3 - 3 - 3, which is what you get if poison never drops. It drops after turns 2 and 4."],answer:0,verify:{out:"2"}},{id:"pm1-39",skill:"grid",type:"mcq",difficulty:"moderate",stem:"TileAt is in the game. Every row of the level is 5 characters long, x = 0 to 4.",code:`${z}
bool AheadIsSafe(List<string> level, int x, int y)
{
    return TileAt(level, x + 1, y) != 'M';
}

List<string> level = new List<string>();
level.Add("#####");
level.Add("#@.M.");
level.Add("#####");
Console.WriteLine(AheadIsSafe(level, 4, 1));`,question:"What happens?",choices:["It prints True.","It prints False.","It builds, then crashes when it runs.","It does not build."],why:["x + 1 is 5, which is past the last index, 4. TileAt checks x >= level[y].Length first and returns '#'. '#' != 'M' is true, so it prints True.","False needs an M at x = 5, and the row has no such place. The only M is at x = 3, and the call looks at x + 1 = 5.","level[1][5] would crash, but TileAt checks the edge first and returns '#'. The level is never read at 5.","AheadIsSafe is given a list and two ints, as its header says, so it builds."],answer:0,verify:{cases:[{run:`${z}
bool AheadIsSafe(List<string> level, int x, int y)
{
    return TileAt(level, x + 1, y) != 'M';
}

List<string> level = new List<string>();
level.Add("#####");
level.Add("#@.M.");
level.Add("#####");
Console.WriteLine(AheadIsSafe(level, 4, 1));`,out:"True"},{run:`List<string> level = new List<string>();
level.Add("#####");
level.Add("#@.M.");
level.Add("#####");
Console.WriteLine(level[1][5]);`,crash:"IndexOutOfRangeException"}]}},{id:"pm1-40",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"LowestHealth is meant to give the smallest health in the list. A programmer wrote > where < belonged. health holds 6, 3 and 8, in that order.",code:ys,question:"What is printed?",choices:["8","3","6","1"],why:["lowest starts at 6. i = 1: 3 > 6 is false. i = 2: 8 > 6 is true, so lowest is 8. The changed test finds the largest value, so the function returns 8.","3 is what the function gives before the change. With >, the 3 is never picked, because it is not above 6.","6 is where lowest starts. The 8 at index 2 is above 6, so lowest is updated.","1 is the index of the 3. LowestHealth returns a health value, not an index."],answer:0,verify:{cases:[{run:ys,out:"8"},{run:h(ys,"health[i] > lowest","health[i] < lowest"),out:"3"}]}},{id:"pm1-41",skill:"wr-select",type:"wr",source:"2025 exam, Set 2, question 2(a)",released:"2025s2-2a",labels:ds,listI:C,listII:ks,prompt:Pr,rows:[{name:"The Boolean expression and a value that makes it false",levels:["Missing, the second if (made == 0), a value that makes it true (an empty string, as in the first call), or no specific value.",'Names item == "" but gives no specific value for item.','item == "", the first if in ForgeReport, with a specific value such as "sword" or "axe" passed in as item.']},{name:"Why that value makes it false",levels:["Missing, or a reason the code does not give.",'"Because it is a different item," with nothing about the empty string.','"sword" is not the empty string, so item == "" gives false. The return is skipped and ForgeReport goes on to the loop.']}],model:`The first selection statement is if (item == "") in ForgeReport, so the Boolean expression is item == "".

The value "sword" makes it false. In the second call in Procedure (ii), "sword" is passed in as item. "sword" is not the same as the empty string, so item == "" is false. The first return is skipped, and ForgeReport goes on to the loop and counts the swords in the ledger.`,note:Nr,facts:'Procedure (ii) prints The forge has made 3 things. and then sword forged: 2 #1 #3. With "" as item, the expression is true and the report is only the count. On the midterm, the code is printed with the question: name the expression in the first if of the Procedure, give a specific value that makes it false, such as "sword", and say the two strings are not the same, so the if is skipped.',verify:{cases:[{run:As(`Console.WriteLine(ForgeReport(ledger, ""));
Console.WriteLine(ForgeReport(ledger, "sword"));`),out:`The forge has made 3 things.
sword forged: 2 #1 #3`}]}},{id:"pm1-42",skill:"wr-calls",type:"wr",source:"2026 exam, question 2(b)",released:"2026-2b",labels:ds,listI:C,listII:ks,prompt:Mr,rows:[{name:"A specific call the procedure accepts",levels:['Missing, a call with no specific arguments ("an item that is not there"), or a call that does not build (ForgeReport("sword"), with no list).','A call that builds, but one that ForgeReport handles correctly, like ForgeReport(ledger, "axe").','A call with specific arguments that builds and runs, like ForgeReport(ledger, "Sword") or ForgeReport(ledger, "swords").']},{name:"The incorrect behavior, and why it happens",levels:['Missing, or a result the code does not give ("it crashes").',"Says the report would be wrong, without saying what it shows.",'What it shows and why: ForgeReport(ledger, "Sword") returns No Sword forged yet., even though the ledger has two swords, because == compares exactly and "Sword" is not "sword".']}],model:`A call that ForgeReport accepts but gets wrong is ForgeReport(ledger, "Sword"), with a capital S. Both arguments are the right types, so it builds and runs.

It returns No Sword forged yet. That is wrong, because the ledger holds two swords. It happens because == compares strings exactly, letter for letter, and "Sword" is not the same string as "sword". No entry matches, so made stays 0, and the second if returns the No Sword forged yet. line.`,note:Hr,facts:'ForgeReport(ledger, "Sword") returns No Sword forged yet. and ForgeReport(ledger, "swords") returns No swords forged yet., while ForgeReport(ledger, "sword") returns sword forged: 2 #1 #3. On the midterm, the code is printed with the question: write a call with specific arguments that the procedure accepts but handles badly, such as a word with a capital letter or a plural, and say what it returns and which test makes it happen. "It is not possible" does not earn here, because those calls are accepted.',verify:{cases:[{run:As(`Console.WriteLine(ForgeReport(ledger, "Sword"));
Console.WriteLine(ForgeReport(ledger, "swords"));
Console.WriteLine(ForgeReport(ledger, "sword"));`),out:`No Sword forged yet.
No swords forged yet.
sword forged: 2 #1 #3`}]}},{id:"pm1-43",skill:"wr-grows",type:"wr",source:"2025 exam, Set 1, question 2(c)",released:"2025s1-2c",listI:`${bs}

${vs}`,listII:C,call:Ts,prompt:Or,rows:[{name:"What the code segment does with the new elements",levels:["Missing, or says ForgeReport must be rewritten for the new items.",'"No change is needed," with nothing about what happens to the new items.',"No change is needed: ForgeReport counts and numbers the new items too, so The forge has made says the bigger total."]},{name:"Why, from the code",levels:["Missing, or a reason that is not about ForgeReport.",'Vague: "the loop goes through the list."',"The loop runs while i < ledger.Count, and the first return uses ledger.Count. Count grows when items are added, so the loop gets more passes with no number in the code to change."]}],model:'No change to ForgeReport is needed. Its loop runs while i < ledger.Count, and ledger.Count is how many items are in the ledger right now. If another programmer adds two more axes to the end, ledger.Count goes from 3 to 5, so the loop makes 5 passes and sees every axe. The return for item == "" also uses ledger.Count, so it says The forge has made 5 things.',note:Fr,facts:'ForgeReport(ledger, "") prints The forge has made 3 things. After Forge(ledger, "axe"); Forge(ledger, "axe"); the same call prints The forge has made 5 things., and ForgeReport(ledger, "axe") prints axe forged: 3 #2 #4 #5, with no change to ForgeReport. On the midterm, the code is printed with the question: point at the loop condition, i < ledger.Count, and say Count grows with the list; if a loop had a number typed in place of Count, say that number must change.',verify:{cases:[{run:`${vs}
${Ts}
${bs}
${C}`,out:"The forge has made 3 things."},{run:`${vs}
Forge(ledger, "axe");
Forge(ledger, "axe");
${Ts}
Console.WriteLine(ForgeReport(ledger, "axe"));
${bs}
${C}`,out:`The forge has made 5 things.
axe forged: 3 #2 #4 #5`}]}},{id:"pm1-44",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:ds,listI:C,listII:ks,prompt:Er,rows:[{name:"The parameters, from the procedure header",levels:['Missing, or names the arguments "sword" and "", or a variable such as made or spots, instead of the parameters.',"Names one of ledger and item, but not both, or mixes in an argument.","ledger and item, from the header ForgeReport(List<string> ledger, string item)."]},{name:"How the parameters manage complexity",levels:["Missing, or explains how the list manages complexity instead of the parameters.",'Vague: "it makes the code reusable," with nothing about what ledger and item change.','item lets one procedure report on everything ("") or on one kind of item ("sword"), so there is no separate procedure for each kind. ledger lets the same code work on whatever list is passed in.']}],model:`The parameters are ledger and item, in the header ForgeReport(List<string> ledger, string item).

item lets one procedure give a report for the whole forge or for a single kind of item. If item is "", the first if returns the total. If item is "sword", the loop finds the swords, and the same loop works for "axe" with no new code. Without item, I would need a separate procedure for each kind of item. ledger lets ForgeReport work on whichever list it is given, so the same code reports on the real ledger or on a test list.`,note:$r,facts:'The two calls print The forge has made 3 things. and sword forged: 2 #1 #3. ForgeReport(ledger, "axe") with the same code prints axe forged: 1 #2. On the midterm, the code is printed with the question: name the parameters from the header, ledger and item, not an argument or a variable inside the procedure, and say what one of them lets one procedure do that would otherwise need many.',verify:{cases:[{run:As(`Console.WriteLine(ForgeReport(ledger, ""));
Console.WriteLine(ForgeReport(ledger, "sword"));
Console.WriteLine(ForgeReport(ledger, "axe"));`),out:`The forge has made 3 things.
sword forged: 2 #1 #3
axe forged: 1 #2`}]}}],nn={items:on,forms:[{id:"pm1",name:"Midterm Practice 1",items:on}]};var _r="Consider the first selection statement included in the Procedure section of your Personalized Project Reference. Identify the Boolean expression in this selection statement. Identify a specific value or set of values that will cause this expression to evaluate to false. Explain why the specified value(s) will cause the expression to evaluate to false.",Gr="Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Another programmer is planning to use your procedure in a different program and wants to write some test cases to check whether it will work. Write a procedure call with specific argument(s) that your procedure will accept but will cause your procedure to behave incorrectly. Describe the incorrect behavior. Explain why the incorrect behavior occurs as a result of this call. If it is not possible for a call with accepted arguments to cause your procedure to behave incorrectly, explain why this is the case for your procedure.",Yr="Consider the list included in the List section of your Personalized Project Reference. Suppose another programmer adds several new elements to the end of the list. Explain how the code segment in part (ii) of the List section would need to be modified to account for the additional elements. If no changes to the code segment are necessary, explain why this is the case for your program.",Vr="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.",Ee=["MyFeature.cs","Program.cs"],Ur="One point, earned or not, as on the exam: the Boolean expression of the first selection statement, a specific value or values that make it false, and why. Values that make it true, or no specific values, earn nothing.",zr="One point, earned or not, as on the exam. The call needs specific arguments the procedure accepts, and the answer must say what goes wrong and why. A call that does not build earns nothing.",Xr='One point, earned or not, as on the exam. "No change is needed" with no reason earns nothing, and so does a change that is not needed.',jr="One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how the list manages complexity instead of the parameters.",Cs=`int Clamp(int value, int low, int high)
{
    if (value < low) return low;
    else if (value > high) return high;
    else return value;
}`,Is=`bool IsAlive(int hp)
{
    return hp > 0;
}`,hn=`char TileAt(List<string> level, int x, int y)
{
    if (y < 0 || y >= level.Count) return '#';
    if (x < 0 || x >= level[y].Length) return '#';
    return level[y][x];
}`,Qr=`string FirstWord(string text)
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
}`,Kr=`int FindCharacter(List<string> names, string name)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == name) return i;
    }
    return -1;
}`,Zr=`string WideTile(char tile)
{
    if (tile == '#') return "[]";
    else if (tile == '.') return "  ";
    else if (tile == 'M') return "}{";
    else if (tile == '$') return "<>";
    else if (tile == '+') return "||";
    else if (tile == '@') return "()";
    return "" + tile + tile;
}

Console.WriteLine("[" + WideTile('+') + "]");`,Jr=`${Cs}

Console.WriteLine(Clamp(-2, -5, -1));`,eh=`${Is}

Console.WriteLine(IsAlive(1) + " " + IsAlive(0) + " " + IsAlive(-2));`,th=`bool KeepPlaying(string command, bool anyAlive, bool escaped)
{
    if (command == "quit" || anyAlive == false || escaped)
    {
        return false;
    }
    return true;
}

Console.WriteLine(KeepPlaying("go", true, false) + " " + KeepPlaying("quit", true, false) + " " + KeepPlaying("go", true, true));`,an=`bool WillDrink(int potions, int hp, bool inFight)
{
    return potions > 0 && (hp <= 3 || !inFight);
}`,ln=`string verb = FirstWord(command);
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
}`,sh=`string FirstWord(string text)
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
${ln}`,oh=`int PowerBonus(int level)
{
    int bonus = 0;
    if (level >= 3) bonus = 1;
    if (level >= 6) bonus = 2;
    if (level >= 9) bonus = 3;
    return bonus;
}

Console.WriteLine(PowerBonus(7));`,ih=`string TurnType(int turn)
{
    if (turn % 6 == 0) return "boss";
    else if (turn % 3 == 0) return "rest";
    else if (turn % 2 == 0) return "fight";
    else return "walk";
}`,nh=`${ih}

Console.WriteLine(TurnType(12) + " " + TurnType(8));`,dn=`string RandomFoe()
{
    int roll = Roll(1, 12);
    if (roll == 12) return "Ogre";
    else if (roll >= 8) return "Bat";
    else if (roll >= 4) return "Grub";
    else return "nothing";
}`,ah=`int Roll(int low, int high)
{
    return 8;
}

Console.WriteLine(RandomFoe());

${dn}`,cn=`int PickTarget(List<string> mNames, List<int> mHealth, string name)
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
}`,rh=`List<string> mNames = new List<string> { "Grub", "Bat", "Grub" };
List<int> mHealth = new List<int> { 0, 5, 3 };
int target = PickTarget(mNames, mHealth, "Grub");
Console.WriteLine(target);

${cn}

${Kr}`,hh=`List<int> health = new List<int>();
for (int i = 1; i <= 4; i++)
{
    health.Add(i * 3);
}
Console.WriteLine(health.Count + " " + health[1]);`,lh=`List<int> health = new List<int> { 4, 7, 8, 9, 5 };
Console.WriteLine(health[health.Count / 2]);`,dh=`int CountEven(List<int> attack)
{
    int count = 0;
    for (int i = 0; i < attack.Count; i++)
    {
        if (attack[i] % 2 == 0) count = count + 1;
    }
    return count;
}

List<int> attack = new List<int> { 4, 9, 2, 7, 6 };
Console.WriteLine(CountEven(attack));`,ch=`int MonsterAt(List<int> mX, List<int> mY, int x, int y)
{
    for (int i = 0; i < mX.Count; i++)
    {
        if (mX[i] == x && mY[i] == y) return i;
    }
    return -1;
}

List<int> mX = new List<int> { 3, 5, 7 };
List<int> mY = new List<int> { 1, 4, 1 };
Console.WriteLine(MonsterAt(mX, mY, 7, 1));`,uh=`List<int> power = new List<int> { 2, 3, 4, 2 };
int product = 1;
for (int i = 0; i < power.Count; i++)
{
    product = product * power[i];
}
Console.WriteLine(product);`,mh=`int WeakestAliveIndex(List<int> health)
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
Console.WriteLine(WeakestAliveIndex(health));`,ph=`List<string> level = new List<string>();
level.Add("########");
level.Add("#@..M..#");
level.Add("#.$##..#");
level.Add("#...N+.#");
level.Add("########");`,fh=`${hn}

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

${ph}
Console.WriteLine(FindTileX(level, '+'));`,wh=`List<string> level = new List<string>();
level.Add("######");
level.Add("#@.M.#");
level.Add("#.##.#");
level.Add("#$..+#");
string column = "";
for (int y = 0; y < level.Count; y++)
{
    column = column + level[y][3];
}
Console.WriteLine(column);`,gh=`bool RemoveItem(List<string> inventory, string item)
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
Console.WriteLine(inventory[0] + " " + inventory[1]);`,yh=`List<string> inventory = new List<string> { "stone", "stone", "arrow", "stone" };
for (int i = 0; i < inventory.Count; i++)
{
    if (inventory[i] == "stone")
    {
        inventory.RemoveAt(i);
        i = i - 1;
    }
}
Console.WriteLine(inventory.Count + " " + inventory[0]);`,bh=`int Double(int n)
{
    n = n * 2;
    return n;
}

int power = 4;
int result = Double(power);
Console.WriteLine(power + " " + result);`,vh=`void DropFirst(List<string> items)
{
    items.RemoveAt(0);
}

List<string> inventory = new List<string> { "arrow", "stone", "map" };
DropFirst(inventory);
DropFirst(inventory);
Console.WriteLine(inventory.Count + " " + inventory[0]);`,un=`int Score(int kills, int turns)
{
    return kills * 10 - turns;
}`,kh=`${un}

Console.WriteLine(Score(12, 3));`,Th=`string Describe(int hp)
{
    if (hp > 5) return "healthy";
    return "hurt";
}

Describe(9);
Console.WriteLine("Rook is " + Describe(2));`,Ah=`int AddUp(List<int> gold)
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
Console.WriteLine(total);`,Me=`string HealthBar(string name, int hp, int maxHp)
{
    string bar = "";
    for (int i = 0; i < maxHp; i++)
    {
        if (i < hp) bar = bar + "#";
        else bar = bar + "-";
    }
    return $"{name,-8} [{bar}] {hp}/{maxHp}";
}`,Lh=`${Cs}

int health = 14;
int mana = 3;
int speed = 0;
health = Clamp(health, 0, 10);
mana = Clamp(mana, 0, 6);
speed = Clamp(speed, 1, 4);
Console.WriteLine(health + " " + mana + " " + speed);`,Ch=`int Damage(int attackPower, int defense)
{
    int dealt = attackPower - defense;
    if (dealt < 1) dealt = 1;
    return dealt;
}

Console.WriteLine(Damage(Damage(10, 4), 2));`,Ih=`${Qr}

string Tail(string text)
{
    return RestOfWords(RestOfWords(text));
}

Console.WriteLine(Tail("take big iron sword"));`,xh=`int CountInColumn(List<string> level, int x, char tile)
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
}`,Wh=`List<string> level = new List<string> { "#M#", "#.#", "#M#" };
Console.WriteLine(CountInColumn(level, 1));

${xh}`,qh=`List<int> health = new List<int> { 6, 4, 9 };
Console.WriteLine(health[health.Count - 4]);`,Rh=`${Is}

int NextAliveIndex(List<int> health)
{
    for (int i = 1; i < health.Count; i++)
    {
        if (IsAlive(health[i])) return i;
    }
    return -1;
}

List<int> health = new List<int> { 5, 0, 3 };
Console.WriteLine(NextAliveIndex(health));`,mn=`int TotalAttack(List<int> attack)
{
    int total = 0;
    for (int i = 0; i < attack.Count; i++)
    {
        total = total + attack[i];
    }
}`,Sh=`List<int> attack = new List<int> { 4, 3, 5 };
Console.WriteLine(TotalAttack(attack));

${mn}`,pn=`string TorchBar(int lit, int total)
{
    string bar = "";
    for (int i = 0; i < total; i++)
    {
        if (i >= total - lit) bar = bar + "o";
        else bar = bar + "x";
    }
    return bar;
}`,Ph=`Console.WriteLine(TorchBar(2, 5));

${pn}`,fn=`int CountEither(List<string> level, char a, char b)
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
}`,Oh=`List<string> level = new List<string>();
level.Add("M.$");
level.Add("#$..M");
level.Add(".M");
int n = CountEither(level, '$', 'M');`,Eh=`int runs = 0;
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

${fn}`,wn=`List<string> mNames = new List<string> { "Bat", "Bat", "Grub", "Bat", "Bat" };
for (int i = 0; i < mNames.Count; i++)
{
    if (mNames[i] == "Bat")
    {
        mNames.RemoveAt(i);
    }
}`,Mh=`${wn}
Console.WriteLine(string.Join(", ", mNames));`,gn=`bool AllAlive(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] < 0)
        {
            return false;
        }
    }
    return true;
}`,Nh=`bool AllAliveOk(List<int> health)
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

${gn}`,Fh=`${Cs}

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
Console.WriteLine(fuel);`,$h=`${hn}

List<string> level = new List<string>();
level.Add("#.....#");
level.Add("#@.#");
level.Add("#.....#");
Console.WriteLine(TileAt(level, 5, 1));`,yn=`int WeakestIndex(List<int> health)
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
}`,Hh=`List<int> health = new List<int> { 7, 3, 9, 5 };
Console.WriteLine(WeakestIndex(health));

${yn}`,xs=`string WallReport(List<string> wall, string kind, int most)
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
}`,Ws=`string TrophyFor(string monster)
{
    if (monster == "Grub") return "tooth";
    else if (monster == "Bat") return "wing";
    else if (monster == "Ogre") return "club";
    else return "bone";
}`,Ne=`// Procedure (i)
${xs}

// Used to fill the list in List (i)
${Ws}

// List (ii): the for loop in WallReport that goes over wall.`,qs="List<string> trophies = new List<string>();",Rs=`if (!IsAlive(mHealth[m]))
{
    trophies.Add(TrophyFor(mNames[m]));
}`,bn="Console.WriteLine(WallReport(trophies, SecondWord(command), 4));",Fe=`// List (i): trophies, made in Program.cs
${qs}

// ... and filled in the fight, when a monster's health reaches 0
${Rs}

// Procedure (ii), where command is what the player typed
${bn}`,vn=`string SecondWord(string command)
{
    string[] words = command.Split(' ');
    if (words.Length < 2) return "";
    return words[1];
}
${Is}`,Ls=(e,t,s="")=>`${vn}
List<string> mNames = new List<string> { ${e.map(j=>`"${j}"`).join(", ")} };
List<int> mHealth = new List<int> { ${e.map(()=>"0").join(", ")} };
${qs}
for (int m = 0; m < mNames.Count; m++)
{
${Rs}
}
string command = "${t}";
${bn}
${s}
${xs}
${Ws}`,w=["Grub","Bat","Grub","Ogre"],v=(e,t)=>`${vn}
List<string> mNames = new List<string> { ${e.map(s=>`"${s}"`).join(", ")} };
List<int> mHealth = new List<int> { ${e.map(()=>"0").join(", ")} };
${qs}
for (int m = 0; m < mNames.Count; m++)
{
${Rs}
}
${t}
${xs}
${Ws}`,rn=[{id:"pm2-01",skill:"byhand",type:"mcq",difficulty:"easy",stem:"This function is in the game.",code:Zr,question:"What is printed?",choices:["[||]","[++]","[()]","[<>]"],why:[`'+' matches the fifth test, so WideTile returns "||". The line adds the brackets around it.`,`"++" is what the last line gives, for a tile that has no test of its own. '+' has one, the fifth.`,`"()" is the result for '@', the sixth test. The tile here is '+'.`,`"<>" is the result for '$', the fourth test. The tile here is '+'.`],answer:0,verify:{out:"[||]"}},{id:"pm2-02",skill:"byhand",type:"mcq",difficulty:"easy",stem:"This function is in the game.",code:Jr,question:"What is printed?",choices:["-2","-1","-5","0"],why:["-2 is not below the low end, -5, and it is not above the high end, -1. Neither test is true, so Clamp returns value itself.","-1 is the high end. It is returned only when value is above -1, and -2 is not.","-5 is the low end. It is returned only when value is below -5, and -2 is not.","Nothing in Clamp returns 0 here. A negative number is not changed to 0 unless 0 is the low or high end."],answer:0,verify:{out:"-2"}},{id:"pm2-03",skill:"byhand",type:"mcq",difficulty:"easy",stem:"This function is in the game.",code:eh,question:"What is printed?",choices:["True False False","True True False","False False False","True False True"],why:["The test is hp > 0. 1 is above 0, so the first call gives True. 0 is not above 0, so False. -2 is not above 0, so False.","True True False counts 0 as alive. The test is hp > 0, not hp >= 0, so 0 gives False.","False False False has the first call wrong. 1 is above 0, so IsAlive(1) is True.","True False True has the third call wrong. -2 is below 0, so it is not above 0 and IsAlive gives False."],answer:0,verify:{out:"True False False"}},{id:"pm2-04",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"This function is in the game.",code:th,question:"What is printed?",choices:["True False False","True True False","False False False","True False True"],why:['Call 1: none of the three parts is true, so it gets to return true. Call 2: command == "quit" is true, so it returns false. Call 3: escaped is true, so it returns false.','True True False has the second call wrong. A command of "quit" makes the first part true, so KeepPlaying returns false at once.','False False False has the first call wrong. "go" is not "quit", anyAlive is true, and escaped is false, so no part is true and the function returns true.',"True False True has the third call wrong. escaped is true, and a single true part of an || is enough to make the whole expression true, so KeepPlaying returns false."],answer:0,verify:{out:"True False False"}},{id:"pm2-05",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"The game drinks a potion for the leader when WillDrink returns true. Which call returns true?",code:an,question:"Which call returns true?",mono:!0,choices:["WillDrink(2, 8, false)","WillDrink(0, 2, true)","WillDrink(3, 12, true)","WillDrink(1, 4, true)"],why:["potions > 0 is true. hp <= 3 is false, but !inFight is true, so the part in parentheses is true. true && true is true.","hp <= 3 is true, but potions > 0 is false. Both sides of the && must be true, so the result is false.","potions > 0 is true, but in the parentheses hp <= 3 is false, since 12 is above 3, and !inFight is false, since inFight is true. The result is false.","hp is 4, and 4 <= 3 is false. inFight is true, so !inFight is false too. The parentheses are false, and so is the result."],answer:0,verify:{run:`${an}

Console.WriteLine(WillDrink(2, 8, false));
Console.WriteLine(WillDrink(0, 2, true));
Console.WriteLine(WillDrink(3, 12, true));
Console.WriteLine(WillDrink(1, 4, true));`,out:`True
False
False
False`}},{id:"pm2-06",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"This is part of the chain of commands in Program.cs, where command is what the player typed. FirstWord returns the first word of a text, and CountItem returns how many times an item is in the list. The inventory holds arrow, stone and arrow. The player types drink potion.",code:ln,question:"What is printed?",choices:["You have no potions.","You drink a potion.","Inventory","I don't know that command."],why:['verb is "drink", so the first test is false and the second is checked. verb == "drink" is true, and CountItem(inventory, "potion") is 0, so the second test is true and its line is printed.',"That line belongs to the third test. The second test is true first, and the chain stops there.",'That line is for the command inv. The player typed drink potion, which is not "inv".','That line is for the else. The command is not "inv", and the second test is already true, so the else is never reached.'],answer:0,verify:{run:sh,out:"You have no potions."}},{id:"pm2-07",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"This function is in the game.",code:oh,question:"What is printed?",choices:["2","3","1","0"],why:["These are three separate if statements, not an else if chain. 7 >= 3 is true, so bonus becomes 1. 7 >= 6 is true, so bonus becomes 2. 7 >= 9 is false. The function returns 2.","3 adds the bonuses together. Each if sets bonus to a new value, so the last true one wins, and 7 is not at least 9.","1 stops after the first true test. These are separate ifs, so the second one also runs and sets bonus to 2.","0 is the value before any test runs. 7 >= 3 is true, so bonus changes."],answer:0,verify:{out:"2"}},{id:"pm2-08",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"This function is in the game.",code:nh,question:"What is printed?",choices:["boss fight","rest fight","boss walk","walk fight"],why:['12 % 6 is 0, so the first test is true and TurnType returns "boss". 8 % 6 is 2 and 8 % 3 is 2, but 8 % 2 is 0, so it returns "fight".','rest fight has the first call wrong. 12 % 3 is also 0, but the % 6 test comes first and is true, so the chain stops at "boss".','boss walk has the second call wrong. 8 is even, so 8 % 2 == 0 is true and the result is "fight".','walk fight has the first call wrong. "walk" is only for turns that pass every test, and 12 passes the first one.'],answer:0,verify:{out:"boss fight"}},{id:"pm2-09",skill:"byhand",type:"mcq",difficulty:"easy",stem:"This function is in the game. Suppose Roll(1, 12) returns 8.",code:dn,question:"What does RandomFoe() return?",choices:['"Bat"','"Grub"','"Ogre"','"nothing"'],why:['roll is 8. roll == 12 is false, and roll >= 8 is true, so RandomFoe returns "Bat".','"Grub" is for rolls of 4 through 7. A roll of 8 is caught by the earlier test, roll >= 8.','"Ogre" is only for a roll of exactly 12. The test is roll == 12, and the roll is 8.','"nothing" is only for rolls below 4. 8 is not below 4.'],answer:0,verify:{run:ah,out:"Bat"}},{id:"pm2-10",skill:"byhand",type:"mcq",difficulty:"difficult",stem:"This function is in the game. FindCharacter returns the index of the first name that matches, or -1. The monsters are Grub, Bat and Grub, in that order, and mHealth holds 0, 5 and 3.",code:cn,question:'What does PickTarget(mNames, mHealth, "Grub") print, and what does it return?',choices:["It prints Grub is already down. and returns -1.","It prints You aim at the Grub. and returns index 2.","It prints You aim at the Grub. and returns index 0.","It prints Grub is already down. and returns index 0."],why:["FindCharacter stops at the first Grub, index 0. mHealth[0] is 0, so the second branch runs, even though the other Grub is alive.","That would need PickTarget to look for a living Grub. FindCharacter returns the first match, index 0, and does not check health.","Index 0 is the first match, but its health is 0 and the second branch prints the other line. The return would be -1.","The right line, but the wrong return. The branch that prints it returns -1, not the index of the Grub."],answer:0,verify:{run:rh,out:`Grub is already down.
-1`}},{id:"pm2-11",skill:"index",type:"mcq",difficulty:"easy",stem:"Consider the following code segment.",code:hh,question:"What is printed?",choices:["4 6","4 3","3 6","4 9"],why:["The loop runs for i = 1, 2, 3 and 4, so it adds 3, 6, 9 and 12. Count is 4, and health[1] is the second item, 6.","4 3 reads health[1] as the first item. Index 0 is the first item, so index 1 is 6.","3 6 gets Count wrong. i <= 4 includes 4, so the loop runs four times, not three.","4 9 reads health[1] as the third item. The third item is at index 2."],answer:0,verify:{out:"4 6"}},{id:"pm2-12",skill:"index",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:lh,question:"What is printed?",choices:["8","9","7","2"],why:["Count is 5, and 5 / 2 is 2, because whole number division drops the .5. health[2] is the third item, 8.","9 is health[3]. That would be the answer if 5 / 2 rounded up to 3, and it does not.","7 is health[1]. The index is Count / 2, which is 2.","2 is the index, not the item at that index. The line prints health[2]."],answer:0,verify:{out:"8"}},{id:"pm2-13",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"This function counts the items in a list that pass a test.",code:dh,question:"What is printed?",choices:["3","2","5","12"],why:["The even values are 4, 2 and 6. Each one makes the test true, so count goes up three times.","2 counts the odd values, 9 and 7. The test counts the items where the remainder is 0, which are the even ones.","5 counts every item. count goes up only when the test is true.","12 is the sum of the even values. The function adds 1 for each one, not the value."],answer:0,verify:{out:"3"}},{id:"pm2-14",skill:"listloop",type:"mcq",difficulty:"easy",stem:"This function is in the game. mX and mY hold the x and y of each monster, and the same index is the same monster.",code:ch,question:"What is printed?",choices:["2","0","7","-1"],why:["i = 2 is the first index where mX[i] is 7 and mY[i] is 1. The function returns the index, 2.","Index 0 has the right y, 1, but its x is 3. Both parts of the && must be true.","7 is the x of the monster. MonsterAt returns an index, not a position.","-1 is returned only when no monster is at that spot. The monster at index 2 is there."],answer:0,verify:{out:"2"}},{id:"pm2-15",skill:"totals",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:uh,question:"What is printed?",choices:["48","11","24","0"],why:["product starts at 1. The loop multiplies it by 2, 3, 4 and 2, which gives 2, 6, 24 and 48.","11 is the sum of the items. The loop multiplies them.","24 stops before the last item. The loop visits all four, so the last 2 doubles it to 48.","0 would be the result if product started at 0. It starts at 1, so the products are not wiped out."],answer:0,verify:{out:"48"}},{id:"pm2-16",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"This function is in the game. It gives the index of the weakest character who is still alive.",code:mh,question:"What is printed?",choices:["2","3","0","-1"],why:["The 0 values are skipped, because the first test needs health above 0. weakest becomes 1 for the 7, then 2 for the 3. The 5 is not lower than 3, so the function returns 2.","3 is the lowest health among the living, not its index. The function returns an index.","0 is the character with the least health, but that character has no health left and is skipped by the first test.","-1 is returned only when nobody is alive. Three characters are."],answer:0,verify:{out:"2"}},{id:"pm2-17",skill:"grid",type:"mcq",difficulty:"easy",stem:"These functions are in the game. FindTileX returns the x of the first tile that matches, going row by row, or -1. level is built below.",code:fh,question:"What is printed?",choices:["5","3","4","6"],why:['The + is in row 3, "#...N+.#", at index 5. FindTileX returns the x, which is the index within the row.',"3 is the y, the row the + is in. FindTileX returns the column.","4 is the x of the N next to the +. The + is one place further right.","6 counts from 1. Indexes in a row start at 0, so the + is at 5."],answer:0,verify:{out:"5"}},{id:"pm2-18",skill:"grid",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:wh,question:"What is printed?",choices:["#M#.","#.#.","#$..","#@.M"],why:["The loop reads the character at index 3 of each row, from the top down. The four rows give #, M, # and a dot.","#.#. is column 2, one to the left. Counting starts at 0, so column 3 is the fourth character of each row.","#$.. swaps row and column. The code reads level[y][3], so y picks the row and 3 picks the column.","#@.M is the first four characters of row 1. The loop takes one character from each row."],answer:0,verify:{out:"#M#."}},{id:"pm2-19",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"This function is in the game.",code:gh,question:"What is printed?",choices:["arrow gold","gold arrow","arrow stone","gold stone"],why:["RemoveItem removes only the first gold, at index 0, and returns. The list is now arrow, gold, stone, so index 0 is arrow and index 1 is gold.","gold arrow is the list before the call. RemoveItem removed the first gold, so everything moved down one place.","arrow stone removes both golds. RemoveItem returns right after the first one it removes.",'gold stone removes the arrow. The function removes the first item that matches "gold", not the item next to it.'],answer:0,verify:{out:"arrow gold"}},{id:"pm2-20",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"This code is meant to remove every stone from the inventory.",code:yh,question:"What is printed?",choices:["1 arrow","2 stone","2 arrow","4 stone"],why:["Each removal moves the next item down, so the loop steps back with i = i - 1 and looks at that place again. All three stones are removed, and the arrow is left.","2 stone is what the loop gives without the i = i - 1 line, when a stone right after another stone is skipped. This loop looks again at the same place.","2 arrow removes only two of the three stones. The last stone is removed when i reaches the end of the list.","4 stone means nothing was removed. The test is true for three items."],answer:0,verify:{out:"1 arrow"}},{id:"pm2-21",skill:"rewrite",type:"mcq",difficulty:"easy",stem:"This function is in the game.",code:bh,question:"What is printed?",choices:["4 8","8 8","4 4","8 4"],why:["Double gets a copy of power. It changes its own n to 8 and returns 8. power stays 4, and result is 8.","8 8 treats the change to n as a change to power. A number is copied into the parameter, so power stays 4.","4 4 forgets that result was set to what Double returned. result is 8.","8 4 swaps the two values. power is still 4, and result is the returned 8."],answer:0,verify:{out:"4 8"}},{id:"pm2-22",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"This function is in the game.",code:vh,question:"What is printed?",choices:["1 map","3 arrow","2 stone","1 arrow"],why:["A list is shared with the function, so RemoveAt changes the real inventory. Two calls remove arrow and then stone. One item is left, the map.","3 arrow treats the list as a copy. The function changes the real list, even though nothing is returned.","2 stone counts only the first call. DropFirst runs twice, and each call removes an item.","1 arrow has the right Count, but the arrow is the first item that was removed. The item left is the map."],answer:0,verify:{out:"1 map"}},{id:"pm2-23",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"This function is in the game. The programmer meant Score(3, 12) but wrote Score(12, 3).",code:un,question:"What does the call Score(12, 3) return?",choices:["117","18","-9","-117"],why:["The arguments go in order, so kills is 12 and turns is 3. 12 * 10 - 3 is 117.","18 is the answer to the call the programmer meant, Score(3, 12). The call as written puts 12 in kills.","-9 is 3 - 12. The function multiplies kills by 10 before it subtracts turns.","-117 takes the product away from turns, 3 - 12 * 10. The function takes turns away from the product."],answer:0,verify:{run:kh,out:"117"}},{id:"pm2-24",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"This function is in the game.",code:Th,question:"What is printed?",choices:["Rook is hurt","healthy, then Rook is hurt","Rook is healthy","It does not build."],why:['Describe(9) returns "healthy", but nothing prints it. The returned value is thrown away. The last line prints Rook is, then Describe(2), which is "hurt".','A function that returns a string does not print it. The first call returns "healthy" and the program does nothing with it.',"Rook is healthy uses the first call. The last line calls Describe(2), and 2 is not above 5.","A call whose returned value is not used still builds. The value is simply ignored."],answer:0,verify:{out:"Rook is hurt"}},{id:"pm2-25",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"This function is in the game. Program.cs sets its own total to 100 before the call.",code:Ah,question:"What is printed?",choices:["100","10","0","110"],why:["The total inside AddUp is a different variable from the total in Program.cs. AddUp returns 10, and the call does nothing with it. The line prints the Program.cs total, 100.","10 is what AddUp returns. The returned value is not stored, and the line prints the other variable named total.","0 is where the total inside AddUp starts. That variable exists only inside the function.","110 adds the two. The function does not change the total in Program.cs."],answer:0,verify:{out:"100"}},{id:"pm2-26",skill:"rewrite",type:"mcq",difficulty:"easy",stem:"This function header is in the game.",code:"string HealthBar(string name, int hp, int maxHp)",question:"Which line prints the bar for Mote, who has 5 health out of 8?",mono:!0,choices:['Console.WriteLine(HealthBar("Mote", 5, 8));','Console.WriteLine(HealthBar("Mote", 8, 5));',"Console.WriteLine(HealthBar(Mote, 5, 8));",'Console.WriteLine(HealthBar(5, 8, "Mote"));'],why:["The arguments match the parameters in order: the name as a string, then hp 5, then maxHp 8.","The two numbers are swapped. hp would be 8 and maxHp 5, so the bar would be wrong.","Mote without quotes is a variable name, and there is no variable called Mote. The line does not build.","The arguments are out of order. A number cannot go in the string parameter, so the line does not build."],answer:0,verify:{cases:[{run:`Console.WriteLine(HealthBar("Mote", 5, 8));

${Me}`,out:"Mote     [#####---] 5/8"},{run:`Console.WriteLine(HealthBar("Mote", 8, 5));

${Me}`,out:"Mote     [#####] 8/5"},{run:`Console.WriteLine(HealthBar(Mote, 5, 8));

${Me}`,error:"CS0103"},{run:`Console.WriteLine(HealthBar(5, 8, "Mote"));

${Me}`,error:"CS1503"}]}},{id:"pm2-27",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"Clamp is in the game. Program.cs uses it like this.",code:Lh,question:"Which is the best explanation of how the parameters low and high manage complexity?",choices:["One Clamp works for any range, so the game does not need a separate function for health, for mana, and for speed.","They make Clamp run faster, because the computer can skip the work whenever low and high are small numbers.","They let Clamp change the variable that is passed in, so the calling code does not need to store the answer.","They fix the range of every value in the game at 0 to 10, so Program.cs never has to check a number or call Clamp again."],why:["low and high let each call say its own range. One procedure serves health, mana and speed, instead of one near copy for each.","Parameters do not change how fast code runs. They let one procedure be used with different values.","Clamp gets copies of its arguments and returns an answer. That is why each call is stored, as in health = Clamp(health, 0, 10).","The ranges are not fixed. The three calls use 0 to 10, 0 to 6 and 1 to 4."],answer:0,verify:{out:"10 3 1"}},{id:"pm2-28",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"This function is in the game.",code:Ch,question:"What is printed?",choices:["4","6","8","2"],why:["The inner call runs first. Damage(10, 4) is 6. The outer call is Damage(6, 2), which is 4.","6 is only the inner call, Damage(10, 4). The outer call takes the 6 and uses it as the attack power.","8 is 10 - 2. The outer call does not get the 10, it gets the result of the inner call.","2 is the defense of the outer call. The function returns what is left of the attack power."],answer:0,verify:{out:"4"}},{id:"pm2-29",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"These functions are in the game.",code:Ih,question:"What is printed?",choices:["iron sword","big iron sword","sword","iron"],why:['The inner RestOfWords gives "big iron sword". The outer one takes the first word off that, which leaves "iron sword".',"big iron sword is the result of only one RestOfWords. Tail calls it twice.","sword is only the last word. RestOfWords returns every word after the first, not just one.","iron is only the first word of what is left. RestOfWords returns all of the words after the first."],answer:0,verify:{out:"iron sword"}},{id:"pm2-30",skill:"rewrite",type:"mcq",difficulty:"easy",stem:"This function header is in the game.",code:`int CountInColumn(List<string> level, int x, char tile)

// in Program.cs
int n = CountInColumn(level, 1);`,question:"What happens?",choices:["It does not build.","It prints 0, the default for a missing argument.","It crashes with an ArgumentOutOfRangeException.","It counts every tile in column 1."],why:["CountInColumn has three parameters and the call gives two. A call must give one argument for each parameter, so the program does not build.","A missing argument is not 0 or a default. The program never runs.","A crash happens while a program runs. This call is stopped before that, when the program is built.","A call with a missing argument does not mean any tile. The program does not build, so nothing is counted."],answer:0,verify:{run:Wh,error:"CS7036"}},{id:"pm2-31",skill:"index",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:qh,question:"What happens?",choices:["It crashes with an ArgumentOutOfRangeException.","It prints 9, the last item, because a negative index counts from the end.","It prints 6, because a negative index is treated as index 0.","It does not build, because the index is a negative number."],why:["Count is 3, so the index is 3 - 4, which is -1. A list has no item at index -1, so the program crashes while it runs.","Counting back from the end is not how a C# list works. Index -1 is not the last item, it is an error.","Nothing in the line gives index 0. The index is Count - 4, which is -1.","The line is valid code, so it builds. The problem appears when it runs, because the index is -1."],answer:0,verify:{crash:"ArgumentOutOfRangeException"}},{id:"pm2-32",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"A programmer changes int i = 0 to int i = 1 in NextAliveIndex. IsAlive(hp) is hp > 0.",code:Rh,question:"What is printed?",choices:["2","0","-1","5"],why:["The loop now starts at index 1 and skips health[0], which is alive. health[1] is 0, so it keeps going and returns 2, the next alive index.","0 is the right answer, the first character that is alive. The loop no longer looks at index 0.","-1 is returned only when no one at index 1 or later is alive. health[2] is 3.","5 is the health at index 0. NextAliveIndex returns an index, and the loop never reads index 0 now."],answer:0,verify:{out:"2"}},{id:"pm2-33",skill:"listloop",type:"mcq",difficulty:"easy",stem:"A programmer deletes the last line of TotalAttack, the one that returns total.",code:mn,question:"What happens?",choices:["It does not build.","It returns 0.","It returns the total anyway.","It crashes when the loop ends."],why:["TotalAttack says it returns an int, but now no line returns one. C# stops the program from building.","A function does not give 0 when a return is missing. The program is never built, so it never runs.","total is not returned unless a line says return. The variable alone does not give a value back.","The crash would be at run time. This error is found when the program is built."],answer:0,verify:{run:Sh,error:"CS0161"}},{id:"pm2-34",skill:"draw",type:"mcq",difficulty:"moderate",stem:"This function is in the game.",code:pn,question:"In TorchBar(2, 5), what is bar when the loop ends?",choices:["xxxoo","ooxxx","xxooo","oo"],why:["total - lit is 3. For i = 0, 1 and 2 the test i >= 3 is false and an x is added. For i = 3 and 4 it is true and an o is added.","ooxxx has the letters in the wrong order. The loop adds one letter per pass, and the o letters come at the end.","xxooo has three o letters. The test is i >= 3, which is true only for i = 3 and 4, so there are two.","oo leaves out the x letters. The else branch adds an x on every pass where the test is false."],answer:0,verify:{run:Ph,out:"xxxoo"}},{id:"pm2-35",skill:"grid",type:"mcq",difficulty:"moderate",stem:"This function is in the game. Its inner loop body runs once for every tile.",code:`${fn}

${Oh}`,question:"How many times does the inner loop body run, and what is n?",choices:["10 and 5","3 and 5","10 and 3","9 and 5"],why:["The rows are 3, 5 and 2 characters long, so the inner loop body runs 3 + 5 + 2, which is 10 times. The tiles are two $ and three M, so n is 5.","3 and 5 gives the number of rows for the inner count. The inner loop runs once for each character of each row.","10 and 3 counts only the M tiles. The test is true for a $ or an M, so n is 5.","9 would be right if every row had 3 characters. The rows have different lengths, and the loop uses level[y].Length for each."],answer:0,verify:{run:Eh,out:"10 5 5"}},{id:"pm2-36",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"This code is meant to remove every Bat from the list.",code:wn,question:"What does mNames hold afterward?",choices:["Bat, Grub, Bat","Grub","Bat, Grub, Bat, Bat","Bat, Bat, Grub, Bat"],why:["i = 0 removes a Bat, and the list becomes Bat, Grub, Bat, Bat. i = 1 is the Grub, so nothing happens. i = 2 removes a Bat, and the list is Bat, Grub, Bat. The loop then stops. The Bat that moved down to index 0 was never checked again.","Grub is what the code was meant to do. Items move down after a removal, so the loop skips some of the Bat items.","Bat, Grub, Bat, Bat removes only the first Bat. The loop removes a second one at i = 2.","Bat, Bat, Grub, Bat removes only the last Bat. The first Bat is removed at i = 0, and then a second one at i = 2."],answer:0,verify:{run:Mh,out:"Bat, Grub, Bat"}},{id:"pm2-37",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"A programmer changes <= to < in AllAlive. A character is alive when health is above 0.",code:gn,question:"Which test shows that AllAlive now gives a wrong answer? Each list shows what health holds.",choices:["3, 0, 5","3, 4, 5","-2, 4, 6","an empty list"],why:["The 0 is a character with no health, so the answer should be false. The changed test is 0 < 0, which is false, so the function returns true. This test shows the bug.","Every item is above 0, so true is right, and the changed code also returns true. This test passes, so it cannot show the bug.","-2 is below 0, so both versions return false. The answer is right, so this test does not show the bug.","With no items the loop does not run, and both versions return true. The answer is right, so this test does not show the bug."],answer:0,verify:{run:Nh,out:`True False
True True
False False
True True`}},{id:"pm2-38",skill:"walk",type:"mcq",difficulty:"difficult",stem:"These functions are in the game. Clamp keeps a value between low and high.",code:Fh,question:"What is printed?",choices:["0","-1","1","2"],why:["fuel goes 8, 7, 5, 4, 2 and 1 after turns 1 to 5. On turn 6, Burn is 2, and 1 - 2 is -1. Clamp raises it to the low end, 0.","-1 forgets the Clamp. fuel - Burn(turn) gives -1 on turn 6, but Clamp(-1, 0, 10) returns 0.","1 is the fuel after turn 5. The loop runs one more time, for turn 6.","2 is the fuel after turn 4. The loop runs through turn 6."],answer:0,verify:{out:"0"}},{id:"pm2-39",skill:"grid",type:"mcq",difficulty:"easy",stem:"This function is in the game. The middle row of this level is shorter than the other two.",code:$h,question:"What happens?",choices:["It prints #.","It prints a dot.","It crashes with an IndexOutOfRangeException.","It does not build."],why:["Row 1 has only 4 characters, so x = 5 is past its end. TileAt's second test is true and it returns '#' before reading the row.","A dot is what the other two rows have at x = 5. TileAt reads row 1, which ends at index 3.","A crash would come from reading level[1][5] directly. TileAt checks x against that row's length first.","All the arguments match the parameters, so the program builds."],answer:0,verify:{out:"#"}},{id:"pm2-40",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"A programmer typed health[i - 1] where health[weakest] was meant. health holds 7, 3, 9 and 5, in that order.",code:`${yn}

Console.WriteLine(WeakestIndex(health));`,question:"What is printed?",choices:["3","1","2","0"],why:["The test now compares each item with the one before it. i = 1: 3 < 7, so weakest is 1. i = 2: 9 < 3 is false. i = 3: 5 < 9 is true, so weakest is 3. The function returns the last place where the list goes down.","1 is what the correct code returns, the index of the 3. The typed test compares neighbors, so the later drop to 5 moves weakest to 3.","2 is the index of the 9, which is never lower than the item before it.","0 is where weakest starts. It changes at i = 1, because 3 < 7."],answer:0,verify:{run:Hh,out:"3"}},{id:"pm2-41",skill:"wr-select",type:"wr",source:"2025 exam, Set 2, question 2(a)",released:"2025s2-2a",labels:Ee,listI:Ne,listII:Fe,prompt:_r,rows:[{name:"The Boolean expression and values that make it false",levels:["Missing, an expression from further down (shown < most), values that make it true (an empty wall, or most of 0), or no specific values.","Names wall.Count == 0 || most < 1 but gives values for only one half, or no specific values.","wall.Count == 0 || most < 1, with values that make both halves false, such as a wall holding one trophy and most 4, the value in Procedure (ii)."]},{name:"Why those values make it false",levels:["Missing, or a reason the code does not give.",'Explains one half only, or says "because the wall is not bare" with nothing about Count or most.',"A wall with one trophy has Count 1, so 1 == 0 is false. most is 4, so 4 < 1 is false. Both halves of the || are false, so the whole expression is false and the if is skipped."]}],model:`The first selection statement is if (wall.Count == 0 || most < 1) in WallReport, so the Boolean expression is wall.Count == 0 || most < 1.

It is false when the wall holds one trophy, so wall.Count is 1, and most is 4. 1 == 0 is false, and 4 < 1 is false. An || is false only when both sides are false, and they are, so the expression is false. WallReport skips the return and goes on to the loop.`,note:Ur,facts:"After fights with a Grub, a Bat, a Grub and an Ogre, the wall holds tooth, wing, tooth and club. With wall typed, the first if is skipped and the report is 1. club, 2. tooth, 3. wing, 4. tooth and Newest first: 4 of 4. With most of 0 the expression is true, and WallReport returns The wall is bare. even though four trophies hang there. On the midterm: copy the Boolean expression from the first if in the procedure, give a specific value for every variable in it, and say why each part is false. With an || both parts must be false, and with an && one false part is enough.",verify:{cases:[{run:Ls(w,"wall"),out:`1. club
2. tooth
3. wing
4. tooth
Newest first: 4 of 4`},{run:v(w,'Console.WriteLine(WallReport(trophies, "", 0));'),out:"The wall is bare."},{run:v(["Grub"],'Console.WriteLine(WallReport(trophies, "", 4));'),out:`1. tooth
Newest first: 1 of 1`}]}},{id:"pm2-42",skill:"wr-calls",type:"wr",source:"2026 exam, question 2(b)",released:"2026-2b",labels:Ee,listI:Ne,listII:Fe,prompt:Gr,rows:[{name:"A specific call the procedure accepts",levels:['Missing, a call with no specific arguments ("a kind that is not there"), or a call that does not build (WallReport(trophies), with one argument).','A call that builds, but one that WallReport handles correctly, like WallReport(trophies, "tooth", 2).','A call with specific arguments that builds and runs, like WallReport(trophies, "Tooth", 4) or WallReport(trophies, "", 0).']},{name:"The incorrect behavior, and why it happens",levels:['Missing, or a result the code does not give ("it crashes").',"Says the report would be wrong, without saying what it shows.",'What it shows and why: with teeth on the wall, "Tooth" gives Newest first: 0 of 4 and no trophies, because == is exact and no entry is "Tooth". (For most 0, it gives The wall is bare. with trophies hanging, because most < 1 is true.)']}],model:`A call that WallReport accepts but gets wrong is WallReport(trophies, "Tooth", 4), with trophies holding tooth, wing, tooth and club. The arguments are a list, a string and an int, so it builds and runs.

It returns Newest first: 0 of 4, with no trophies listed, though two teeth hang on the wall. The loop compares wall[i] == kind, and == on strings is exact. "Tooth" with a capital T is not the same string as "tooth", so shown never goes up.`,note:zr,facts:'With the wall holding tooth, wing, tooth and club, WallReport(trophies, "Tooth", 4) returns Newest first: 0 of 4, WallReport(trophies, "tooth", 4) lists both teeth and returns Newest first: 2 of 4, and WallReport(trophies, "", 0) returns The wall is bare. A plural like "teeth" gives the same 0 of 4. On the midterm: pick a call the procedure accepts, with the right types, that gives a wrong result. A capital letter, a plural, or a number the first if treats as empty all work. Then say what the call returns and which line causes it.',verify:{cases:[{run:v(w,'Console.WriteLine(WallReport(trophies, "Tooth", 4));'),out:"Newest first: 0 of 4"},{run:v(w,'Console.WriteLine(WallReport(trophies, "tooth", 4));'),out:`1. tooth
2. tooth
Newest first: 2 of 4`},{run:v(w,'Console.WriteLine(WallReport(trophies, "", 0));'),out:"The wall is bare."},{run:v(w,'Console.WriteLine(WallReport(trophies, "teeth", 4));'),out:"Newest first: 0 of 4"}]}},{id:"pm2-43",skill:"wr-grows",type:"wr",source:"2025 exam, Set 1, question 2(c)",released:"2025s1-2c",labels:Ee,listI:Ne,listII:Fe,prompt:Yr,rows:[{name:"What List (ii) does with the new elements",levels:["Missing, or says the loop must be changed (a new number, or a longer loop).",'"No change is needed," with nothing about what happens to the new trophies.',"No change is needed: the loop goes over the new trophies too, and they are the first ones reported, since it starts at the end of the list."]},{name:"Why, from the code",levels:["Missing, or a reason that is not about the loop.",'Vague: "the loop goes through the whole list."',"The loop starts at wall.Count - 1 and counts down to 0. wall.Count is read each time WallReport runs, so with more trophies it starts at the new last one and reaches every trophy. wall.Count also counts them in the last line."]}],model:`No change is needed to the for loop in WallReport. It starts at wall.Count - 1 and goes down to 0. wall.Count is the number of trophies in the list at the time WallReport runs, so after more trophies are added to the end, the loop starts at the new last one.

The new trophies are the first ones the loop reaches, so they are reported first, and the last line counts them in of wall.Count. The number most only limits how many are shown, and it is not part of the loop.`,note:Xr,facts:"With the wall holding tooth, wing, tooth and club, and three more trophies added (wing, club, tooth), typing wall prints 1. tooth, 2. club, 3. wing, 4. club and Newest first: 4 of 7. The new trophies come first and the loop was not touched. On the midterm: find the number or condition that ends the loop. If it is the Count of the list, say that no change is needed because Count grows with the list, and say where the loop starts and ends. If it is a fixed number, say what the new number would be.",verify:{cases:[{run:Ls(["Grub","Bat","Grub","Ogre","Bat","Ogre","Grub"],"wall"),out:`1. tooth
2. club
3. wing
4. club
Newest first: 4 of 7`},{run:Ls(w,"wall"),out:`1. club
2. tooth
3. wing
4. tooth
Newest first: 4 of 4`}]}},{id:"pm2-44",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:Ee,listI:Ne,listII:Fe,prompt:Vr,rows:[{name:"The parameters, from the procedure header",levels:["Missing, or names the arguments (trophies, 4, SecondWord(command)), or a variable inside the procedure (report, shown, i).","Names one or two of the three, or mixes a parameter with an argument.","wall, kind and most, from the header WallReport(List<string> wall, string kind, int most). Naming one of them with a good explanation is enough for the point."]},{name:"How they use abstraction to manage complexity",levels:['Missing, or only what a parameter is ("it holds a value").',"Says the parameters make the procedure flexible or reusable, with nothing about this program.",'kind lets one procedure show every trophy ("") or one kind ("tooth"), so there is no separate procedure for each kind. most lets the caller choose how many to show, and wall lets the same code work on whatever list is passed in.']}],model:`The parameters of WallReport are wall, kind and most.

kind manages complexity because one procedure can show every trophy, when kind is "", or only one kind, such as "tooth". Without it, the game would need a separate report procedure for each kind of trophy. most lets the caller choose how many trophies to show, and Procedure (ii) passes 4. wall lets the same code report on any list of trophies, so the loop does not need to name one list.`,note:jr,facts:'WallReport(trophies, "", 4) lists all four trophies, newest first, and WallReport(trophies, "tooth", 4) lists only the two teeth. WallReport(trophies, "", 2) lists the two newest, club and tooth. One procedure gives all three reports, and only the arguments change. On the midterm: copy the parameter names from the header of the procedure, not the values from the call. Then pick one parameter and say what different values it lets the caller ask for, and what the program would need without it.',verify:{cases:[{run:v(w,'Console.WriteLine(WallReport(trophies, "", 4));'),out:`1. club
2. tooth
3. wing
4. tooth
Newest first: 4 of 4`},{run:v(w,'Console.WriteLine(WallReport(trophies, "tooth", 4));'),out:`1. tooth
2. tooth
Newest first: 2 of 4`},{run:v(w,'Console.WriteLine(WallReport(trophies, "", 2));'),out:`1. club
2. tooth
Newest first: 2 of 4`}]}}],kn={items:rn,forms:[{id:"pm2",name:"Midterm Practice 2",items:rn}]};var Bh="Consider the first iteration statement in the Procedure section of your Personalized Project Reference. Identify the variable(s) that determine when the iteration statement stops iterating. Identify specific values for the variable(s) that will cause the iteration statement to stop. Explain why these value(s) would cause the iteration statement to stop. If there are no such variable(s) or specific value(s), explain how the iteration statement stops.",Dh="Consider the procedure included in part (i) of the Procedure section of your Personalized Project Reference. Suppose another programmer modifies the code within this procedure. Describe a modification the other programmer could make that would cause this procedure to have a logic error. Describe how the behavior of this procedure would change because of the error.",_h="Consider the list included in part (i) of the List section of your Personalized Project Reference. Explain how the list uses abstraction to manage complexity in your program. Suppose the list was not included in your program. Describe how you would need to adjust the code segment in part (ii) of the List section of your Personalized Project Reference so that it has the same behavior. If it is not possible to have the same behavior without the use of the list, explain why.",Gh="Consider the procedure identified in part (i) of the Procedure section of your Personalized Project Reference. Identify the parameter(s) used in this procedure. Explain how your identified parameter(s) use abstraction to manage complexity in your program.",$e=["MyFeature.cs","Program.cs"],Yh="One point, earned or not, as on the exam, and only when both halves are there: the variables, and values for them with the reason they stop the loop.",Vh="One point, earned or not, as on the exam. A crash is a logic error if the response explains when and why it happens. A syntax error is not, and a change outside the procedure earns nothing.",Uh='One point, earned or not, as on the exam, and only when both halves are there. "The list is not used in part (ii)" earns nothing.',zh="One point, earned or not, as on the exam. Naming an argument from a call instead of a parameter earns nothing, and so does explaining how the list manages complexity instead of the parameters.",Xh=`string TileWord(char tile)
{
    if (tile == '~') return "water";
    else if (tile == '^') return "spikes";
    else if (tile == '=') return "bridge";
    else if (tile == '%') return "moss";
    else if (tile == '&') return "statue";
    return "unknown";
}

Console.WriteLine(TileWord('=') + " " + TileWord('*'));`,jh=`string Footing(int depth)
{
    if (depth < 2) return "dry";
    else if (depth <= 5) return "wade";
    else return "swim";
}

Console.WriteLine(Footing(2) + " " + Footing(5));`,Qh=`int Soak(int hit, int ward)
{
    if (ward >= hit) return 0;
    return hit - ward;
}

Console.WriteLine(Soak(7, 3) + " " + Soak(4, 4) + " " + Soak(2, 6));`,Kh=`bool CanRest(bool foesNear, int hp, int maxHp)
{
    if (!foesNear && hp < maxHp)
    {
        return true;
    }
    return false;
}

Console.WriteLine(CanRest(true, 2, 8) + " " + CanRest(false, 8, 8) + " " + CanRest(false, 5, 9));`,Tn=`bool ShouldCamp(int torches, bool lost, int day)
{
    return (torches == 0 || lost) && day > 2;
}`,In=`if (command == "look")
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
}`,Zh=`string command = "look up";
${In}`,Jh=`int Rank(int xp)
{
    int stars = 0;
    if (xp >= 10) stars = stars + 1;
    if (xp >= 25) stars = stars + 2;
    if (xp > 50) stars = stars + 4;
    return stars;
}

Console.WriteLine(Rank(50));`,el=`string Weather(int day)
{
    if (day % 4 == 0 && day % 10 == 0) return "storm";
    else if (day % 5 == 0) return "fog";
    else if (day % 4 == 0) return "rain";
    else return "clear";
}

Console.WriteLine(Weather(20) + " " + Weather(30));`,xn=`string Chest()
{
    int roll = Roll(1, 20);
    if (roll > 15) return "jewel";
    else if (roll > 10) return "ore";
    else if (roll == 1) return "snake";
    else return "ashes";
}`,tl=`int Roll(int low, int high)
{
    return 15;
}

Console.WriteLine(Chest());

${xn}`,sl=`int IndexOfName(List<string> names, string name)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == name) return i;
    }
    return -1;
}`,Wn=`int Hire(List<string> party, List<int> purse, string name, int cost)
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
}`,ol=`List<string> party = new List<string> { "Pip", "Ivo", "Sabi" };
List<int> purse = new List<int> { 4, 9, 2 };
int left = Hire(party, purse, "Ivo", 9);
Console.WriteLine(left);

${Wn}

${sl}`,il=`List<string> trail = new List<string>();
trail.Add("cave");
trail.Add("bridge");
trail.Add("tower");
trail.Add("bridge");
Console.WriteLine(trail.Count + " " + trail[2]);`,nl=`List<int> depth = new List<int> { 3, 8, 1, 6, 4, 7 };
Console.WriteLine(depth[depth.Count - 2] + depth[1]);`,al=`int CountBetween(List<int> heights, int low, int high)
{
    int count = 0;
    for (int i = 0; i < heights.Count; i++)
    {
        if (heights[i] > low && heights[i] <= high) count = count + 1;
    }
    return count;
}

List<int> heights = new List<int> { 3, 7, 5, 9, 5, 2 };
Console.WriteLine(CountBetween(heights, 3, 5));`,rl=`int FirstAbove(List<int> heat, int limit)
{
    for (int i = 0; i < heat.Count; i++)
    {
        if (heat[i] > limit) return i;
    }
    return -1;
}

List<int> heat = new List<int> { 4, 9, 6, 12 };
Console.WriteLine(FirstAbove(heat, 8));`,hl=`List<int> costs = new List<int> { 6, 2, 5, 3 };
int purse = 20;
for (int i = 0; i < costs.Count; i++)
{
    purse = purse - costs[i];
}
Console.WriteLine(purse);`,ll=`int LongestName(List<string> names)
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
Console.WriteLine(LongestName(names));`,dl=`List<string> level = new List<string>();
level.Add("#######");
level.Add("#..~..#");
level.Add("#.&#K.#");
level.Add("#~..K.#");
level.Add("#######");`,cl=`int RowOf(List<string> level, char tile)
{
    for (int y = 0; y < level.Count; y++)
    {
        if (level[y].IndexOf(tile) != -1) return y;
    }
    return -1;
}

${dl}
Console.WriteLine(RowOf(level, 'K'));`,ul=`List<string> level = new List<string>();
level.Add("#####");
level.Add("#@.K#");
level.Add("#.~.#");
level.Add("#&..#");
string line = "";
for (int i = 0; i < level.Count; i++)
{
    line = line + level[i][i];
}
Console.WriteLine(line);`,ml=`void DropLast(List<string> pack, string item)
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
Console.WriteLine(pack.Count + " " + pack[1]);`,pl=`List<int> hp = new List<int> { 0, 4, 0, 0, 7 };
for (int i = hp.Count - 1; i >= 0; i--)
{
    if (hp[i] == 0)
    {
        hp.RemoveAt(i);
    }
}
Console.WriteLine(hp.Count + " " + hp[0]);`,fl=`int Rest(int hp, int bonus)
{
    hp = hp + bonus;
    bonus = 0;
    return hp;
}

int hp = 3;
int bonus = 5;
int after = Rest(hp, bonus);
Console.WriteLine(hp + " " + bonus + " " + after);`,wl=`int Stock(List<string> shelf, string item, int count)
{
    shelf.Add(item);
    count = count + 1;
    return shelf.Count;
}

List<string> shelf = new List<string> { "bread" };
int count = 1;
Stock(shelf, "flint", count);
Stock(shelf, "candle", count);
Console.WriteLine(shelf.Count + " " + count);`,qn=`int Share(int gold, int people)
{
    return gold / people;
}`,gl=`${qn}

Console.WriteLine(Share(3, 20));`,yl=`int Bonus(int level)
{
    Console.Write(level + " ");
    return level * 2;
}

int b = Bonus(3);
Bonus(5);
Console.WriteLine(b);`,bl=`int Tally(List<int> coins)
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
Console.WriteLine(sum);`,He=`string Banner(string text, char edge, int width)
{
    string side = "";
    for (int i = 0; i < width; i++)
    {
        side = side + edge;
    }
    return side + "\\n" + text + "\\n" + side;
}`,vl=`string RunOf(char c, int times)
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
Console.WriteLine(RunOf('#', 6));`,kl=`int Halve(int n)
{
    return n / 2;
}

int Boost(int n)
{
    return n + 3;
}

Console.WriteLine(Halve(Boost(Boost(9))));`,Tl=`string Shorten(string name, int keep)
{
    if (name.Length <= keep) return name;
    return name.Substring(0, keep) + ".";
}

Console.WriteLine(Shorten("Sabi", 4) + " " + Shorten("Tullamore", 3));`,Al=`int Steps(int fromX, int toX, int speed)
{
    return (toX - fromX) / speed;
}`,Ll=`Console.WriteLine(Steps(2, 9));

${Al}`,Cl=`List<string> rooms = new List<string> { "hall", "crypt", "vault", "well", "gate" };
List<int> route = new List<int> { 2, 0, 5 };
Console.WriteLine(rooms[route[1]] + " " + rooms[route[2]]);`,Il=`string FirstWet(List<string> rooms, List<bool> wet)
{
    for (int i = 1; i < rooms.Count; i++)
    {
        if (wet[i]) return rooms[i];
    }
    return "none";
}

List<string> rooms = new List<string> { "well", "hall", "den" };
List<bool> wet = new List<bool> { true, false, true };
Console.WriteLine(FirstWet(rooms, wet));`,Rn=`int Average(List<int> scores)
{
    int total = 0;
    for (int i = 0; i < scores.Count; i++)
    {
        total = total + scores[i];
    }
    return total / scores.Count;
}`,xl=`List<int> scores = new List<int>();
Console.WriteLine(Average(scores));

${Rn}`,Sn=`string Fence(int posts, int gap)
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
}`,Wl=`Console.WriteLine(Fence(3, 2));

${Sn}`,ql=`int runs = 0;
for (int row = 1; row <= 3; row++)
{
    for (int col = row; col <= 4; col++)
    {
        runs = runs + 1;
    }
}
Console.WriteLine(runs);`,Rl=`List<int> hp = new List<int> { 2, 1, 1, 5, 1 };
for (int i = 0; i < hp.Count; i++)
{
    if (hp[i] < 2)
    {
        hp.RemoveAt(i);
    }
}
Console.WriteLine(string.Join(" ", hp));`,Pn=`int MaxOf(List<int> temps)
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
}`,Sl=`int MaxOfOk(List<int> temps)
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

${Pn}`,Pl=`int light = 5;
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
Console.WriteLine(light);`,Ol=`bool IsBlocked(List<string> level, int x, int y)
{
    return level[y][x] == '#' || y >= level.Count;
}`,El=`${Ol}

List<string> level = new List<string>();
level.Add("#####");
level.Add("#..&#");
level.Add("#.~.#");
level.Add("#####");
Console.WriteLine(IsBlocked(level, 2, 4));`,On=`int CountRises(List<int> h)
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
}`,Ml=`List<int> h = new List<int> { 4, 6, 5, 7, 2 };
Console.WriteLine(CountRises(h));

${On}`,_e=`string FindSong(List<string> book, string title)
{
    for (int i = 0; i < book.Count; i++)
    {
        if (book[i] == title)
        {
            return title + " is song " + (i + 1) + " of " + book.Count + ".";
        }
    }
    return "You do not know " + title + ".";
}`,Ss=`string SongIn(int room)
{
    if (room == 1) return "Ember";
    else if (room == 2) return "Rain";
    else if (room == 3) return "Echo";
    else return "Hum";
}`,Be=`// Procedure (i)
${_e}

// Used to fill the list in List (i)
${Ss}

// List (ii): the for loop in FindSong that goes over book.`,En="List<string> songs = new List<string>();",Mn=`if (tile == 'S')
{
    songs.Add(SongIn(room));
}`,Nn="Console.WriteLine(FindSong(songs, title));",De=`// List (i): songs, made in Program.cs
${En}

// ... and added to when the player steps on an S tile, where room is the number of the room
${Mn}

// Procedure (ii), where title is the word the player typed after song
${Nn}`,I=(e,t,s=_e)=>`List<int> visited = new List<int> { ${e.join(", ")} };
${En}
for (int k = 0; k < visited.Count; k++)
{
int room = visited[k];
char tile = 'S';
${Mn}
}
foreach (string title in new List<string> { ${t.map(j=>`"${j}"`).join(", ")} })
{
${Nn}
}
${s}
${Ss}`,x=[1,2,3],An=(e,t,s)=>{if(!e.includes(t))throw new Error("rep: not found: "+t);return e.replace(t,s)},Nl=`string song1 = "";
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
${Ss}`,Ln=`Ember is song 1 of 3.
Rain is song 2 of 3.
Echo is song 3 of 3.
You do not know Hum.`,Cn=[{id:"pm3-01",skill:"byhand",type:"mcq",difficulty:"easy",stem:"This function is in the game.",code:Xh,question:"What is printed?",choices:["bridge unknown","spikes unknown","bridge statue","bridge"],why:[`'=' matches the third test, so the first call returns "bridge". '*' matches none of the five tests, so the second call reaches the last line and returns "unknown".`,`spikes unknown is one test too early. "spikes" belongs to '^', the second test, and '=' is the third.`,`bridge statue gives '*' the result of the last test. '*' is not '&', so no test is true and the function returns "unknown".`,'bridge leaves out the second word. A tile that matches no test still gets a return value, the "unknown" on the last line.'],answer:0,verify:{out:"bridge unknown"}},{id:"pm3-02",skill:"byhand",type:"mcq",difficulty:"easy",stem:"This function is in the game.",code:jh,question:"What is printed?",choices:["wade wade","dry wade","wade swim","dry swim"],why:['2 < 2 is false, so Footing(2) goes on to the next test. 2 <= 5 is true, so it returns "wade". For 5, 5 < 2 is false and 5 <= 5 is true, so it returns "wade" too.','dry wade treats 2 < 2 as true. A number is not less than itself, so 2 is not "dry".',"wade swim treats 5 <= 5 as false. The test is less than or equal, so 5 passes it.",'dry swim gets both edges wrong. 2 < 2 is false and 5 <= 5 is true, so both calls return "wade".'],answer:0,verify:{out:"wade wade"}},{id:"pm3-03",skill:"byhand",type:"mcq",difficulty:"easy",stem:"Soak works out how much of a hit gets past a magic ward.",code:Qh,question:"What is printed?",choices:["4 0 0","4 0 -4","-4 0 4","4 4 2"],why:["For 7 and 3, the ward is smaller, so Soak returns 7 - 3, which is 4. For 4 and 4, 4 >= 4 is true, so it returns 0. For 2 and 6, 6 >= 2 is true, so it returns 0.","4 0 -4 skips the first test on the last call. 6 >= 2 is true, so Soak returns 0 before it ever subtracts.","-4 0 4 subtracts the hit from the ward. The function subtracts the ward from the hit, and only when the ward is smaller.","4 4 2 returns the hit when the ward is big enough. The line under the test returns 0, not hit."],answer:0,verify:{out:"4 0 0"}},{id:"pm3-04",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"CanRest decides whether the party can stop to heal.",code:Kh,question:"What is printed?",choices:["False False True","True False False","True True True","False True True"],why:["Call 1: foesNear is true, so !foesNear is false and the && is false. Call 2: hp < maxHp is 8 < 8, which is false. Call 3: !foesNear is true and 5 < 9 is true, so CanRest returns true.","True False False drops the ! in the first part. !foesNear is true only when no foes are near.","True True True reads && as ||. With &&, both parts must be true, and that happens only in the third call.","False True True reads hp < maxHp as hp <= maxHp. 8 is not less than 8, so the second call is false."],answer:0,verify:{out:"False False True"}},{id:"pm3-05",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"The party makes camp when ShouldCamp returns true.",code:Tn,question:"Which call returns true?",mono:!0,choices:["ShouldCamp(0, false, 3)","ShouldCamp(4, true, 2)","ShouldCamp(1, false, 5)","ShouldCamp(0, true, 1)"],why:["torches == 0 is true, so the part in parentheses is true. day > 2 is 3 > 2, which is true. true && true is true.","lost is true, so the parentheses are true, but day > 2 is 2 > 2, which is false. The && needs both sides.","day > 2 is true, but torches is 1 and lost is false, so the parentheses are false. The result is false.","The parentheses are true, but day > 2 is 1 > 2, which is false. The && makes the whole result false."],answer:0,verify:{run:`${Tn}

Console.WriteLine(ShouldCamp(0, false, 3));
Console.WriteLine(ShouldCamp(4, true, 2));
Console.WriteLine(ShouldCamp(1, false, 5));
Console.WriteLine(ShouldCamp(0, true, 1));`,out:`True
False
False
False`}},{id:"pm3-06",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"This is part of the chain of commands in Program.cs, where command is what the player typed. The player types look up.",code:In,question:"What is printed?",choices:["That is too long.","You see a crack in the roof.","A damp cave.","Try again."],why:['"look up" is not "look", so the first test is false. "look up" has 7 characters, counting the space, and 7 > 6 is true. The chain stops at the second test.',"That line matches the command exactly, but its test is third. The second test is already true, so the chain never reaches it.",'That line is only for the command look by itself. "look up" is a different string.',"That line is for the else. The second test is true, so the else never runs."],answer:0,verify:{run:Zh,out:"That is too long."}},{id:"pm3-07",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"Rank gives a hero stars for experience points.",code:Jh,question:"What is printed?",choices:["3","7","1","2"],why:["These are three separate if statements, so each test is checked. 50 >= 10 adds 1, and 50 >= 25 adds 2. 50 > 50 is false, so nothing more is added. stars is 3.","7 reads 50 > 50 as true. A number is not greater than itself, so the 4 is not added.","1 stops after the first true test, as an else if chain would. These are separate ifs, so the second one also adds.","2 keeps only the last true test. Each if adds to stars, so the 1 and the 2 both count."],answer:0,verify:{out:"3"}},{id:"pm3-08",skill:"byhand",type:"mcq",difficulty:"moderate",stem:"Weather picks the weather for a day of the trip.",code:el,question:"What is printed?",choices:["storm fog","storm storm","rain fog","storm clear"],why:['20 % 4 is 0 and 20 % 10 is 0, so the first test is true and Weather(20) is "storm". 30 % 4 is 2, so the first test is false. 30 % 5 is 0, so Weather(30) is "fog".',"storm storm reads the && as ||. 30 % 10 is 0, but 30 % 4 is 2, and && needs both parts.","rain fog takes the last true test for 20. The chain stops at the first true test, and for 20 that is the storm test.","storm clear misses the fog test for 30. 30 % 5 is 0, so the second test is true."],answer:0,verify:{out:"storm fog"}},{id:"pm3-09",skill:"byhand",type:"mcq",difficulty:"easy",stem:"This function is in the game. Suppose Roll(1, 20) returns 15.",code:xn,question:"What does Chest() return?",choices:['"ore"','"jewel"','"ashes"','"snake"'],why:['roll is 15. 15 > 15 is false, so it is not a jewel. 15 > 10 is true, so Chest returns "ore".','"jewel" reads > as >=. 15 is not greater than 15.','"ashes" skips the ore test. 15 > 10 is true, so the chain stops there.','"snake" is only for a roll of exactly 1. The roll here is 15.'],answer:0,verify:{run:tl,out:"ore"}},{id:"pm3-10",skill:"byhand",type:"mcq",difficulty:"difficult",stem:"Hire asks a member of the party to pay for a guide. IndexOfName returns the index of the first name that matches, or -1. The party is Pip, Ivo and Sabi, in that order, and purse holds 4, 9 and 2.",code:Wn,question:'What does Hire(party, purse, "Ivo", 9) print, and what does it return?',choices:["It prints Ivo pays 9. and returns 0.","It prints Ivo cannot pay. and returns 9.","It prints Ivo pays 9. and returns index 1.","It prints Ivo cannot pay. and returns 0."],why:["Ivo is at index 1, so p is 1. purse[1] is 9, and 9 < 9 is false, so the else runs. It prints the pay line and returns 9 - 9, which is 0.","This reads purse[p] < cost as <=. Ivo has exactly 9, which is enough, so the second branch is skipped.","This returns p, the index of Ivo. The else returns purse[p] - cost, the gold Ivo has left, which is 0.","The return of 0 is right, but the line is wrong. 9 < 9 is false, so the cannot pay branch does not run."],answer:0,verify:{run:ol,out:`Ivo pays 9.
0`}},{id:"pm3-11",skill:"index",type:"mcq",difficulty:"easy",stem:"Consider the following code segment.",code:il,question:"What is printed?",choices:["4 tower","4 bridge","3 tower","3 bridge"],why:["Four items were added, so Count is 4. trail[2] is the third item, tower.","4 bridge reads trail[2] as the second item. Index 0 is the first, so index 2 is the third.","3 tower gives the last index, not the Count. There are four items, at indexes 0 to 3.","3 bridge counts from 1 for both. Count is 4, and trail[2] is tower."],answer:0,verify:{out:"4 tower"}},{id:"pm3-12",skill:"index",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:nl,question:"What is printed?",choices:["12","14","7","48"],why:["Count is 6, so depth[depth.Count - 2] is depth[4], which is 4. depth[1] is 8. Both are int values, so + adds them: 12.","14 reads depth[4] as the fourth item, 6. Index 4 is the fifth item, 4.","7 reads depth[1] as the first item, 3. Index 1 is the second item, 8.","48 joins the two numbers as text. They are both int values, so + adds them."],answer:0,verify:{out:"12"}},{id:"pm3-13",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"CountBetween counts the heights in a range.",code:al,question:"What is printed?",choices:["2","3","10","6"],why:["The test needs a height above 3 and at most 5. Only the two 5 values pass. 3 is not above 3, and 7 and 9 are above 5.","3 also counts the 3. The test is heights[i] > low, and 3 is not greater than 3.","10 adds up the values that pass. The function adds 1 for each, not the value.","6 counts every item. count goes up only when both parts of the && are true."],answer:0,verify:{out:"2"}},{id:"pm3-14",skill:"listloop",type:"mcq",difficulty:"easy",stem:"FirstAbove looks for the first reading above a limit.",code:rl,question:"What is printed?",choices:["1","9","3","-1"],why:["heat[0] is 4, which is not above 8. heat[1] is 9, which is. The function returns the index, 1, and stops.","9 is the value at that index. FirstAbove returns i, not heat[i].","3 is the index of the last reading above 8. The return ends the loop at the first one.","-1 is only for a list with nothing above the limit. 9 and 12 are both above 8."],answer:0,verify:{out:"1"}},{id:"pm3-15",skill:"totals",type:"mcq",difficulty:"moderate",stem:"The party buys four things, one after another.",code:hl,question:"What is printed?",choices:["4","16","7","36"],why:["purse starts at 20. The loop takes away 6, 2, 5 and 3, which leaves 14, 12, 7 and then 4.","16 is the total of the costs. The line prints what is left in purse.","7 stops before the last cost. i < costs.Count lets the loop reach index 3, so the 3 is taken away too.","36 adds the costs to purse. The line in the loop subtracts."],answer:0,verify:{out:"4"}},{id:"pm3-16",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"LongestName gives the index of the longest name.",code:ll,question:"What is printed?",choices:["2","1","4","3"],why:["best starts at 0, Pip. Sabi has 4 letters, more than 3, so best becomes 1. Tull also has 4, and 4 >= 4 is true, so best becomes 2. Ivo has 3, so best stays 2.","1 is the first of the two longest names. The test is >=, so a tie moves best to the later name.","4 is the length of the longest name. The function returns an index.","3 is the last index. Ivo has only 3 letters, so the test is false for it."],answer:0,verify:{out:"2"}},{id:"pm3-17",skill:"grid",type:"mcq",difficulty:"easy",stem:"RowOf returns the y of the first row that holds a tile, or -1. IndexOf gives -1 when the tile is not in the row. level is built below.",code:cl,question:"What is printed?",choices:["2","4","3","-1"],why:['Rows 0 and 1 have no K. Row 2, "#.&#K.#", has one, so RowOf returns 2.',"4 is the x of the K in row 2. RowOf returns y, the number of the row.","3 is the row of the second K. The return stops the loop at the first row with a K.","-1 is only for a level with no K. There are two."],answer:0,verify:{out:"2"}},{id:"pm3-18",skill:"grid",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:ul,question:"What is printed?",choices:["#@~.","#@.K","####","#..#"],why:["level[i][i] takes row i and the character at index i in it. That gives # from row 0, @ from row 1, ~ from row 2, and a dot from row 3.","#@.K is the first four characters of row 1. The loop takes one character from each row.","#### is column 0, the left wall. The column changes with i, just as the row does.","#..# counts the characters in each row from 1. Index 1 in row 1 is the @, not the dot after it."],answer:0,verify:{out:"#@~."}},{id:"pm3-19",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"DropLast is in the game.",code:ml,question:"What is printed?",choices:["3 flint","3 bread","2 candle","4 flint"],why:["The loop starts at the end, so the first bread it finds is the one at index 2. It removes that one and returns. The list is bread, flint, candle, so pack[1] is flint.","3 bread removes the first bread instead. The loop counts down from the end, so it reaches the second bread first.","2 candle removes both breads. The return ends the function after one removal.","4 flint treats the list as a copy. DropLast changes the real pack."],answer:0,verify:{out:"3 flint"}},{id:"pm3-20",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"This code is meant to remove every 0 from the list.",code:pl,question:"What is printed?",choices:["2 4","3 4","2 7","5 0"],why:["The loop goes from the end to the start. When an item is removed, only the items after it move, and those have already been checked. All three 0 values go, and 4 and 7 are left.","3 4 is what a loop going forward gives, when a 0 right after a removed 0 is skipped. Going backward, nothing is skipped.","2 7 reverses the list. The loop reads the items backward, but it does not change their order.","5 0 means nothing was removed. The test is true for three items."],answer:0,verify:{out:"2 4"}},{id:"pm3-21",skill:"rewrite",type:"mcq",difficulty:"easy",stem:"This function is in the game.",code:fl,question:"What is printed?",choices:["3 5 8","8 0 8","8 5 8","3 0 8"],why:["Rest gets copies of hp and bonus. It changes its own copies and returns 8. The hp and bonus in Program.cs stay 3 and 5, and after is 8.","8 0 8 treats the parameters as the same variables as Program.cs. A number is copied into a parameter, so both stay the same.","8 5 8 changes hp but not bonus. Neither one changes, because both are copies.","3 0 8 changes bonus but not hp. bonus = 0 changes only the copy inside Rest."],answer:0,verify:{out:"3 5 8"}},{id:"pm3-22",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"This function is in the game. The two calls do nothing with what Stock returns.",code:wl,question:"What is printed?",choices:["3 1","1 1","3 3","1 3"],why:["The list is shared with the function, so both Add calls change the real shelf, and it holds 3 items. count is a number, so Stock changes only its copy. count stays 1.","1 1 treats the list as a copy. A list passed to a function is the same list, so Add changes it.","3 3 treats count like the list. An int is copied into the parameter, so the count in Program.cs never changes.","1 3 has it backward. The list is shared and the number is copied."],answer:0,verify:{out:"3 1"}},{id:"pm3-23",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"Share divides gold evenly among the party. The programmer meant Share(20, 3) but wrote Share(3, 20).",code:qn,question:"What does the call Share(3, 20) return?",choices:["0","6","0.15","7"],why:["The arguments go in order, so gold is 3 and people is 20. 3 / 20 with two int values drops the fraction, so the result is 0.","6 is the call the programmer meant, Share(20, 3). The call as written puts 3 in gold.","0.15 keeps the fraction. Both values are int, so the division gives a whole number.","7 rounds 20 / 3 up. The call is Share(3, 20), and int division never rounds up."],answer:0,verify:{run:gl,out:"0"}},{id:"pm3-24",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"Bonus prints the level it gets, then returns a value. Console.Write prints without moving to a new line.",code:yl,question:"What is printed?",choices:["3 5 6","3 6","6","3 5 10"],why:["Bonus(3) prints 3 and returns 6, which goes in b. Bonus(5) still runs, so it prints 5, and its 10 is thrown away. The last line prints b, which is 6.","3 6 skips the second call. A call runs even when its returned value is not stored, so 5 is printed.","6 leaves out what Bonus prints. Each call runs the Console.Write inside it.","3 5 10 prints the second returned value. That 10 is not stored, and b still holds 6."],answer:0,verify:{out:"3 5 6"}},{id:"pm3-25",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"Tally is in the game. Program.cs has its own variable named sum.",code:bl,question:"What is printed?",choices:["15","5","10","20"],why:["The sum inside Tally is a different variable from the sum in Program.cs. Tally returns 5, and Program.cs adds it to its own 10.","5 is what Tally returns. Program.cs adds that 5 to the 10 it already holds.","10 ignores the returned value. The line sum = sum + Tally(coins) stores the new total.","20 adds the coins twice, as if Tally also changed the sum in Program.cs. Tally changes only its own sum."],answer:0,verify:{out:"15"}},{id:"pm3-26",skill:"rewrite",type:"mcq",difficulty:"easy",stem:"This function header is in the game.",code:"string Banner(string text, char edge, int width)",question:"Which line prints a banner that says Victory with a row of 12 * above and below?",mono:!0,choices:[`Console.WriteLine(Banner("Victory", '*', 12));`,'Console.WriteLine(Banner("Victory", "*", 12));',"Console.WriteLine(Banner(Victory, '*', 12));",`Console.WriteLine(Banner("Victory", 12, '*'));`],why:["The arguments match the parameters in order: the text as a string, the edge as a char in single quotes, then the width.",'"*" in double quotes is a string. The edge parameter is a char, so the line does not build.',"Victory without quotes is a variable name, and there is no variable called Victory. The line does not build.","The last two arguments are swapped. 12 cannot go in the char parameter, so the line does not build."],answer:0,verify:{cases:[{run:`Console.WriteLine(Banner("Victory", '*', 12));

${He}`,out:`************
Victory
************`},{run:`Console.WriteLine(Banner("Victory", "*", 12));

${He}`,error:"CS1503"},{run:`Console.WriteLine(Banner(Victory, '*', 12));

${He}`,error:"CS0103"},{run:`Console.WriteLine(Banner("Victory", 12, '*'));

${He}`,error:"CS1503"}]}},{id:"pm3-27",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"RunOf is in the game. Program.cs uses it like this to draw a small room.",code:vl,question:"Which is the best explanation of how the parameter times manages complexity?",choices:["One RunOf builds a run of any length, so the walls and the floor need no separate code.","It makes RunOf run faster, because the loop can skip its work whenever times is a small number.","It holds every row of the room, so the game can draw the whole room with a single call to RunOf.","It fixes every row of the room at 6 characters, so no room in the game can ever come out too wide."],why:["times lets each call say how long its run is. The same RunOf draws the wall of 6 and the floor of 4.","Parameters do not change how fast code runs. They let one procedure be used with different values.","times is one number, not a list of rows. The room takes three calls, one for each row.","Nothing is fixed at 6. The floor call passes 4, and any call can pass another length."],answer:0,verify:{out:`######
#....#
######`}},{id:"pm3-28",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"These functions are in the game.",code:kl,question:"What is printed?",choices:["7","10","7.5","15"],why:["The innermost call runs first. Boost(9) is 12, Boost(12) is 15, and Halve(15) is 15 / 2, which is 7 with int division.","10 runs the calls from the outside in: Halve(9) is 4, then 7, then 10. The call inside the parentheses has to run first.","7.5 keeps the fraction. n / 2 with an int n gives a whole number.","15 forgets the outer call. Halve takes the 15 and halves it."],answer:0,verify:{out:"7"}},{id:"pm3-29",skill:"rewrite",type:"mcq",difficulty:"moderate",stem:"Shorten cuts a long name down for the status bar. Substring(0, keep) gives the first keep characters.",code:Tl,question:"What is printed?",choices:["Sabi Tul.","Sabi. Tul.","Sabi Tull.","Sabi Tullamore"],why:['"Sabi" has 4 characters, and 4 <= 4 is true, so it comes back as it is. "Tullamore" is longer than 3, so it becomes its first 3 characters and a dot.',"Sabi. reads <= as <. A name exactly keep long is returned as it is, with no dot.","Tull. takes one character too many. Substring(0, 3) gives 3 characters, at indexes 0, 1 and 2.","Sabi Tullamore reads <= as >=, so every name comes back whole. Only a name of keep characters or fewer is returned as it is."],answer:0,verify:{out:"Sabi Tul."}},{id:"pm3-30",skill:"rewrite",type:"mcq",difficulty:"easy",stem:"This function header is in the game.",code:`int Steps(int fromX, int toX, int speed)

// in Program.cs
Console.WriteLine(Steps(2, 9));`,question:"What happens?",choices:["It does not build.","It prints 7.","It crashes with a DivideByZeroException.","It prints 0."],why:["Steps has three parameters and the call gives two. A call must give one argument for each parameter, so the program does not build.","7 is the distance from 2 to 9. The call is missing speed, so the program never runs.","This treats the missing speed as 0. A missing argument is not 0, and the program is stopped before it runs.","A missing argument does not make the function return 0. The program does not build."],answer:0,verify:{run:Ll,error:"CS7036"}},{id:"pm3-31",skill:"index",type:"mcq",difficulty:"moderate",stem:"route holds the numbers of the rooms the party walks through, in order.",code:Cl,question:"What happens?",choices:["It crashes.","It prints hall gate.","It prints vault gate.","It does not build."],why:["route[1] is 0, so the first part is rooms[0], hall. route[2] is 5, and rooms has 5 items at indexes 0 to 4. rooms[5] is past the end, so the program crashes while it runs, with an ArgumentOutOfRangeException.","hall gate reads index 5 as the fifth room. The fifth room is at index 4, and there is no index 5.","vault gate reads route[1] as the first number, 2, and index 5 as the fifth room. Both lists start at index 0.","A value from one list can be used as an index into another. The line builds, and the problem shows up when it runs."],answer:0,verify:{crash:"ArgumentOutOfRangeException"}},{id:"pm3-32",skill:"parallel",type:"mcq",difficulty:"moderate",stem:"A programmer changes int i = 0 to int i = 1 in FirstWet. rooms and wet are parallel lists.",code:Il,question:"What is printed?",choices:["den","well","none","hall"],why:["The loop now starts at index 1 and skips the well. wet[1] is false, so it goes on. wet[2] is true, so it returns rooms[2], den.","well is the right answer, the first wet room. The changed loop never looks at index 0.","none is only for a list with no wet room at index 1 or later. The den is wet.","hall is the room at index 1, where the loop starts. wet[1] is false, so it is not returned."],answer:0,verify:{out:"den"}},{id:"pm3-33",skill:"totals",type:"mcq",difficulty:"moderate",stem:"Average is in the game. A player who has not finished a level has no scores yet.",code:Rn,question:"What happens when Average is called with an empty list?",choices:["It crashes.","It returns 0.","It returns 1.","It does not build."],why:["The loop does not run, so total is 0. scores.Count is 0 too, and 0 / 0 with int values cannot be done. The program builds, then crashes at the return line with a DivideByZeroException.","This thinks a loop that does not run makes the function give 0. The division still runs, and it divides by 0.","This treats 0 / 0 as 1. Division by 0 has no answer, so the program stops.","The code is valid, so it builds. The error happens only when the list is empty, while the program runs."],answer:0,verify:{run:xl,crash:"DivideByZeroException"}},{id:"pm3-34",skill:"draw",type:"mcq",difficulty:"moderate",stem:"Fence draws a fence for the edge of the map.",code:Sn,question:"What does Fence(3, 2) return?",choices:["|__|__|","|__|__|__","|_|_|","|__|__"],why:["Each pass adds a post. After the posts at i = 0 and i = 1, the test i < 2 is true and two _ are added. After the last post, i is 2 and the test is false.","|__|__|__ adds a gap after every post. The test i < posts - 1 leaves out the gap after the last post.","|_|_| has gaps of one. The inner loop runs while g < gap, so g is 0 and 1, which is two _ per gap.","|__|__ leaves out the last post. The outer loop runs three times, so there are three |."],answer:0,verify:{run:Wl,out:"|__|__|"}},{id:"pm3-35",skill:"forloop",type:"mcq",difficulty:"difficult",stem:"Consider the following code segment. The inner loop starts at the value of row.",code:ql,question:"What is printed?",choices:["9","12","6","3"],why:["For row 1, col goes 1 to 4, which is 4 passes. For row 2, col goes 2 to 4, which is 3. For row 3, col goes 3 to 4, which is 2. 4 + 3 + 2 is 9.","12 runs the inner loop 4 times for every row. It starts at row, so it runs fewer times each time.","6 reads col <= 4 as col < 4. That gives 3, 2 and 1 passes.","3 counts only the outer loop. runs goes up inside the inner loop."],answer:0,verify:{out:"9"}},{id:"pm3-36",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"This code is meant to remove every health below 2 from the list.",code:Rl,question:"What is printed?",choices:["2 1 5","2 5","2 1 5 1","2 5 1"],why:["i = 1 removes a 1, and the list becomes 2, 1, 5, 1. The second 1 moved down to index 1, and i goes on to 2, so it is skipped. i = 3 removes the last 1. The list is 2, 1, 5.","2 5 is what the code was meant to do. Items move down after a removal, so the 1 right after a removed 1 is skipped.","2 1 5 1 stops after the first removal. The loop goes on, and at i = 3 it removes the last 1.","2 5 1 removes both of the 1 values that sit together and misses the last one. The skip happens to the second of the pair."],answer:0,verify:{out:"2 1 5"}},{id:"pm3-37",skill:"listloop",type:"mcq",difficulty:"moderate",stem:"A programmer wrote int best = 0 where int best = temps[0] was meant. MaxOf should return the largest value in the list.",code:Pn,question:"Which test shows that MaxOf now gives a wrong answer? Each list shows what temps holds.",choices:["-4, -9, -2","3, 8, 5","0, 7, 2","6, -1, -3"],why:["Every value is below 0, so no test temps[i] > best is ever true. MaxOf returns 0, a value that is not in the list. The right answer is -2.","8 is above 0, so best becomes 8 and MaxOf returns the right answer. This test cannot show the bug.","7 is above 0, so MaxOf returns 7, which is right. The 0 in the list does not change that.","6 is above 0, so MaxOf returns 6, which is right. Some values are below 0, but the largest is not."],answer:0,verify:{run:Sl,out:`0 -2
8 8
7 7
6 6`}},{id:"pm3-38",skill:"walk",type:"mcq",difficulty:"difficult",stem:"A lantern burns down each turn and is refilled every third turn. It holds at most 6.",code:Pl,question:"What is printed?",choices:["5","8","6","4"],why:["light goes 4 and 3 after turns 1 and 2. Turn 3 adds 4 to make 7, and the cap brings it to 6. Then 5 and 4, then 8 capped to 6 on turn 6, and 5 after turn 7.","8 forgets the cap. light goes above 6 on turns 3 and 6, and the last if sets it back to 6 each time.","6 is the light after turn 6. The loop runs through turn 7, because the test is turn <= 7.","4 is the light after turn 5. The loop runs two more turns."],answer:0,verify:{out:"5"}},{id:"pm3-39",skill:"grid",type:"mcq",difficulty:"moderate",stem:"IsBlocked is meant to treat a wall, or anything below the bottom row, as blocked. level has 4 rows, y = 0 to 3.",code:El,question:"What happens?",choices:["It crashes.","It prints True.","It prints False.","It does not build."],why:["The left side of the || runs first, and it reads level[4]. There is no row 4, so the program crashes with an ArgumentOutOfRangeException before y >= level.Count is checked.","True is what IsBlocked would give with the two parts swapped. C# checks the left part first, and that part crashes.","False would need the left part to run and give false. Reading level[4] crashes instead.","The types all match, so the program builds. The problem shows up when it runs."],answer:0,verify:{crash:"ArgumentOutOfRangeException"}},{id:"pm3-40",skill:"listloop",type:"mcq",difficulty:"difficult",stem:"CountRises should count how many times a value is higher than the one before it. A programmer typed h[0] where h[i - 1] was meant. h holds 4, 6, 5, 7 and 2, in that order.",code:`${On}

Console.WriteLine(CountRises(h));`,question:"What is printed?",choices:["3","2","4","7"],why:["The test now compares each value with the first one, 4. 6, 5 and 7 are higher than 4, and 2 is not, so rises is 3.","2 is what the correct code gives: 6 after 4, and 7 after 5. The typed test compares with h[0] instead.","4 counts every value after the first. 2 is not higher than 4, so it is not counted.","7 is the highest value. The function returns a count."],answer:0,verify:{run:Ml,out:"3"}},{id:"pm3-41",skill:"wr-algo",type:"wr",source:"2026 exam, question 2(a)",released:"2026-2a",labels:$e,listI:Be,listII:De,prompt:Bh,rows:[{name:"The variables that decide when it stops",levels:["Missing, or names something that does not control the loop (songs, the argument, or the room).","Names only one of them: i, or book.Count.","i and book.Count, the two sides of the condition i < book.Count. Naming the return inside the loop, when book[i] == title, as a second way it stops is a plus."]},{name:"Values that stop it, and why",levels:["Missing, or values that would not stop it (like i is 1 in a book of three songs, with title Hum).","Gives values with no reason, or a reason with no values.","With book holding Ember, Rain and Echo, book.Count is 3. For a title that is not there, like Hum, i becomes 3, 3 < 3 is false, and the loop ends. (Or: for Rain, the loop ends at i = 1, when book[1] == title is true and the return runs.)"]}],model:`The first iteration statement is the for loop in FindSong. The variables that decide when it stops are i and book.Count, because the loop keeps going only while i < book.Count.

Suppose the player has learned Ember, Rain and Echo, so book.Count is 3, and types song Hum. i starts at 0 and goes up by 1 after each pass. None of the three songs is Hum, so the return inside the loop never runs. After the pass for Echo, i becomes 3. Then 3 < 3 is false, so the loop stops and FindSong returns You do not know Hum.

The loop can also stop early. For the title Rain, book[1] == title is true when i is 1, and the return ends the loop and the procedure.`,note:Yh,facts:"With songs holding Ember, Rain and Echo, typing song Hum prints You do not know Hum. after the loop runs three times and stops at i = 3. Typing song Rain prints Rain is song 2 of 3. and the loop stops at i = 1. On the midterm: copy the condition of the first loop, name each variable in it, give it a specific value that makes the condition false, and say why, along with any return inside the loop that ends it early.",verify:{cases:[{run:I(x,["Hum","Rain"]),out:`You do not know Hum.
Rain is song 2 of 3.`},{run:`List<string> book = new List<string> { "Ember", "Rain", "Echo" };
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
Console.WriteLine("stopped with i = " + i);`,out:`stopped with i = 3 and book.Count = 3
stopped with i = 1`}]}},{id:"pm3-42",skill:"wr-proc",type:"wr",source:"2025 exam, Set 1, question 2(b)",released:"2025s1-2b",labels:$e,listI:Be,listII:De,prompt:Dh,rows:[{name:"A modification inside the procedure that still builds",levels:["None, a change that does not build (a missing semicolon or brace), or a change to Program.cs or SongIn instead of FindSong.",'A change too vague to try ("change the loop").',"A specific change inside FindSong that builds and runs, like i < book.Count - 1 in place of i < book.Count, or i in place of (i + 1)."]},{name:"How the behavior changes",levels:['Missing, or a result the changed code does not give ("it crashes").',"Says FindSong would be wrong, without saying what it returns now.",'Says what FindSong returns now for a call, and what it should return: with i < book.Count - 1, FindSong(songs, "Echo") returns You do not know Echo. instead of Echo is song 3 of 3.']}],model:`The other programmer could change the loop condition from i < book.Count to i < book.Count - 1. It still builds and runs, but the loop now stops one song early, so it never checks the last song in the book.

With songs holding Ember, Rain and Echo, FindSong(songs, "Echo") now returns You do not know Echo. when it should return Echo is song 3 of 3. The newest song the player learned can never be found. Ember and Rain are still found, so the error shows only for the last song.`,note:Vh,facts:"With songs holding Ember, Rain and Echo: i < book.Count - 1 makes song Echo print You do not know Echo. Writing i in place of (i + 1) makes song Rain print Rain is song 1 of 3. Moving the last return into an else inside the loop makes song Rain print You do not know Rain., because only the first song is ever checked. On the midterm: name one exact change inside the procedure that still builds, then give a specific call and what it returns before and after the change.",verify:{cases:[{run:I(x,["Ember","Rain","Echo"]),out:`Ember is song 1 of 3.
Rain is song 2 of 3.
Echo is song 3 of 3.`},{run:I(x,["Ember","Rain","Echo"],An(_e,"i < book.Count;","i < book.Count - 1;")),out:`Ember is song 1 of 3.
Rain is song 2 of 3.
You do not know Echo.`},{run:I(x,["Rain"],An(_e,"(i + 1)","i")),out:"Rain is song 1 of 3."},{run:I(x,["Ember","Rain"],`string FindSong(List<string> book, string title)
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
}`),out:`Ember is song 1 of 3.
You do not know Rain.`}]}},{id:"pm3-43",skill:"wr-nolist",type:"wr",source:"2026 exam, question 2(c)",released:"2026-2c",labels:$e,listI:Be,listII:De,prompt:_h,rows:[{name:"How the list manages complexity",levels:["Missing, or about lists in general with nothing about songs.","Vague: it stores data or keeps things organized, with nothing about songs or FindSong.","One name, songs, holds every song the player has learned, so FindSong has one list parameter and its loop checks any number of songs."]},{name:"How List (ii) changes without the list",levels:["Missing, or only about List (i), not the loop in FindSong.","Says separate variables would be used, but not what happens to FindSong.","A variable for each song (song1, song2, song3, song4) and a count of how many are learned, a parameter for each, and the loop replaced by an if for each variable, with the song number written in. Or: a book with no limit on songs cannot be searched without the list."]}],model:`The list songs holds every song the player has learned under one name. FindSong takes that one list as its parameter book, and the loop checks each song in turn, so it works for 3 songs or 30 without changing.

Without the list, each song needs its own variable, song1, song2, song3 and song4, and a count of how many have been learned. FindSong would need a parameter for each one, and the loop would be replaced by an if for each variable, such as if (song2 == title) return title + " is song 2 of " + known + ".". Every new song the game can teach means another variable, another parameter, another if, and a changed call. The player could never learn more songs than there are variables.`,note:Uh,facts:"The four-variable version gives the same four lines as FindSong for Ember, Rain, Echo and Hum after three songs: Ember is song 1 of 3., Rain is song 2 of 3., Echo is song 3 of 3., and You do not know Hum. A fifth song would need a fifth variable, parameter and if. On the midterm: say what the list holds and how one name lets the loop handle any number of items, then write out what replaces the loop, with one variable and one if for each item.",verify:{cases:[{run:I(x,["Ember","Rain","Echo","Hum"]),out:Ln},{run:Nl,out:Ln}]}},{id:"pm3-44",skill:"wr-params",type:"wr",source:"2024 exam, Set 2, question 2(c)",released:"2024s2-2c",labels:$e,listI:Be,listII:De,prompt:Gh,rows:[{name:"The parameters, from the procedure header",levels:["Missing, or names the arguments (songs, title in the call), or a variable inside the procedure (i).","Names one of the two with no explanation, or mixes a parameter with an argument.","book and title, from the header FindSong(List<string> book, string title). Naming one of them with a good explanation is enough for the point."]},{name:"How they use abstraction to manage complexity",levels:['Missing, or only what a parameter is ("it holds a value").',"Says the parameters make the procedure flexible or reusable, with nothing about this program.","title lets one procedure look up any song the player types, so there is no FindEmber, FindRain and FindEcho. book lets the same code search whatever list is passed in."]}],model:`The parameters of FindSong are book and title.

title manages complexity because one procedure can look up any song. The player can type song Ember or song Echo, and the same code answers both. Without it, the game would need a separate procedure for each song, such as FindEmber and FindRain, and a new one every time a song is added. book lets the same code search any list of songs, so the loop does not need to name one list.`,note:zh,facts:'FindSong(songs, "Ember") returns Ember is song 1 of 3., FindSong(songs, "Echo") returns Echo is song 3 of 3., and FindSong(songs, "Hum") returns You do not know Hum. One procedure gives all three answers, and only the argument changes. On the midterm: copy the parameter names from the header of the procedure, not the values from the call. Then pick one parameter and say what different values it lets the caller ask for, and what the program would need without it.',verify:{cases:[{run:I(x,["Ember","Echo","Hum"]),out:`Ember is song 1 of 3.
Echo is song 3 of 3.
You do not know Hum.`}]}}],Fn={items:Cn,forms:[{id:"pm3",name:"Midterm Practice 3",items:Cn}]};var $n={items:[{id:"bi1-01",skill:"crd-collab",type:"mcq",difficulty:"easy",opens:"2027-02-24",stem:"Two students use pair programming to write the combat code for their dungeon crawler.",question:"What is the navigator's job while the driver types?",choices:["Review each line and plan the next steps","Write a separate procedure on a second computer","Test the finished program after the driver is done","Type the code whenever the driver gets stuck"],why:["The navigator watches the code as it is written, catches mistakes, and thinks ahead about what comes next.","Pair programming means two people on one piece of code. Working on separate code is dividing the work, not pairing.","The navigator works during the coding, not after it. Catching errors as they are typed is the point of the role.","The roles switch on a plan, not only when someone is stuck. While one is driving, the other reviews and plans."],answer:0},{id:"bi1-02",skill:"crd-collab",type:"mcq",difficulty:"moderate",opens:"2027-02-24",stem:"A team is building a bus schedule app for a city where many riders are over 70.",question:"Which action best brings in a perspective the team is missing?",choices:["Have older riders try a draft and give feedback","Add a second programmer who is the same age as the team","Read online reviews of popular apps for young adults","Ask each team member to rate the design from 1 to 10"],why:["Older riders are the users the team knows least about. Their feedback shows problems the team would not think of, such as small text.","Someone like the current team adds hands, not a new point of view on what older riders need.","Reviews from a different group of users say little about what riders over 70 need from this app.","Ratings from the team repeat the team's own views. A missing perspective has to come from outside the team."],answer:0},{id:"bi1-03",skill:"crd-collab",type:"mcq",difficulty:"moderate",opens:"2027-02-24",question:"Which of the following is NOT a benefit of developing a program in a team?",choices:["The program is sure to be free of errors","Members catch mistakes in each other's code","The program can reflect a wider range of ideas","Large tasks can be divided among the members"],why:["No team can promise an error free program. Collaboration lowers the number of errors but does not remove them all.","This is a benefit. A second reader often spots a bug the author missed.","This is a benefit. People with different backgrounds suggest features and fixes one person would not.","This is a benefit. Splitting the work lets the team finish more in the same time."],answer:0},{id:"bi1-04",skill:"crd-collab",type:"mcq",difficulty:"moderate",opens:"2027-02-24",stem:"Three students split their dungeon crawler: one writes the map, one writes the monsters, and one writes the inventory. Before anyone codes, they agree on each procedure's name, its parameters, and what it returns.",question:"What is the main reason for agreeing on these first?",choices:["The separate parts will fit together when combined","Each student can skip testing their own procedures","The finished game will run faster on every computer","No student will need to read another student's code"],why:["When everyone knows how each procedure is called and what it returns, code written apart can call each other's procedures without changes.","Each part still needs testing. An agreement about names and parameters does not show the code inside is correct.","Agreeing on names and parameters is about how the parts connect. It does not change how fast the game runs.","Teammates still read each other's code to review it. The agreement makes combining easier, not reading unnecessary."],answer:0},{id:"bi1-05",skill:"crd-collab",type:"mcq",difficulty:"difficult",opens:"2027-02-24",stem:"A developer builds a recipe app and tests it only with five close friends who all cook the same kinds of food and use the same type of phone.",question:"What is the most likely problem with this testing plan?",choices:["The app may not work well for people unlike the testers","Five testers are too many for a small app to handle","Friends cannot find errors because they know the developer","The friends will make the app store reject the program"],why:["A narrow group of testers shares the same habits and devices, so problems that other users would hit stay hidden.","Five testers is a small number. The trouble is that they are all alike, not that there are too many.","Knowing the developer does not stop someone from finding errors. The issue is how similar the testers are.","Who tests an app has nothing to do with whether a store accepts it. The risk is a design that fits only a few users."],answer:0},{id:"bi1-06",skill:"crd-collab",type:"mcq",difficulty:"easy",opens:"2027-02-24",question:"Which skill is most needed when two team members disagree about how a feature should work?",choices:["Negotiating a solution","Typing code more quickly","Memorizing the program's procedures","Choosing a faster programming language"],why:["Disagreements are settled by talking them through and reaching a choice both can accept. Collaboration depends on that kind of skill.","Typing speed does not settle a disagreement about what a feature should do.","Knowing the procedures by heart does not help two people agree on a design.","The language a team uses does not resolve a difference of opinion about how a feature behaves."],answer:0},{id:"bi1-07",skill:"crd-purpose",type:"mcq",difficulty:"easy",opens:"2027-02-24",stem:"A student writes a program that reminds people when their library books are due.",question:"Which statement describes the program's purpose?",choices:["To help people return their books on time","To store each due date as a string in a list","To display a message box when a date is reached","To read the due dates from a file at startup"],why:["A program's purpose is the problem it solves or the reason it exists. This program exists to stop late returns.","Storing dates in a list is how the program works inside, not why it exists.","Showing a message box is part of what the program does when it runs, its function, not its purpose.","Reading a file at startup is a step the program takes, not the problem it solves."],answer:0},{id:"bi1-08",skill:"crd-purpose",type:"mcq",difficulty:"moderate",opens:"2027-02-24",stem:"In a dungeon crawler, nothing happens until the player presses a key. Pressing an arrow key moves the hero, and pressing the space bar swings the sword.",question:"Which statement best describes how this program runs?",choices:["Key presses are events that trigger specific code","The program runs every line in order and then stops","The program runs the same steps no matter which key is pressed","The key presses are outputs that the program sends to the player"],why:["This is event driven programming: each key press is an event, and the code for that event runs when it happens.","A program that runs top to bottom and stops would not wait for the player. This one responds to each key as it is pressed.","Different keys run different code here. An arrow moves the hero and the space bar swings the sword.","A key press comes from the player into the program, so it is an input, not an output."],answer:0},{id:"bi1-09",skill:"crd-purpose",type:"mcq",difficulty:"easy",opens:"2027-02-24",question:"A smart watch program tracks a runner's workouts. Which of the following is an input to the program?",choices:["The heart rate read by a sensor","A buzz on the wrist at each mile","A chart of the week's distances","A spoken message saying the pace"],why:["Data that comes into a program is input. A sensor reading of the heart rate is data the program receives.","A buzz is something the program produces for the runner to feel, so it is a tactile output.","A chart on the screen is something the program produces, a visual output.","A spoken message is produced by the program, an audio output."],answer:0},{id:"bi1-10",skill:"crd-purpose",type:"mcq",difficulty:"moderate",opens:"2027-02-24",stem:"A weather app shows the current temperature. It gets that number by asking a weather service's program over the Internet.",question:"Which of the following is true about the temperature the app receives?",choices:["It is an input, even though no person typed it","It is an output, because it arrives over the Internet","It is not an input, because inputs only come from users","It is neither an input nor an output of the app"],why:["Input is any data sent to a program. It can come from a user, a sensor, a file, or another program, like this weather service.","The temperature comes into the app, so it is input. It becomes output only when the app displays it.","Inputs can come from other programs and devices, not only from people.","The temperature is data sent to the app, which makes it an input."],answer:0},{id:"bi1-11",skill:"crd-purpose",type:"mcq",difficulty:"moderate",opens:"2027-02-24",question:"Which of the following is NOT an output of a program?",choices:["A user tapping a button on the screen","A phone vibrating when a timer ends","A sound playing when a level is cleared","A score shown on the screen after a game"],why:["A tap is something the user gives the program. That makes it an input, not an output.","A vibration is produced by the program for the user to feel, so it is a tactile output.","A sound produced by the program is an audio output.","Text or numbers shown on a screen are visual output."],answer:0},{id:"bi1-12",skill:"crd-purpose",type:"mcq",difficulty:"difficult",opens:"2027-02-24",stem:"A parking app is described in four ways.",question:"Which description is about the program's behavior while it runs rather than its purpose?",choices:["When a driver enters a zone number, it shows the open spots","It helps drivers spend less time looking for parking","It was made to lower traffic near a crowded stadium","It aims to cut how far drivers travel to park"],why:["Behavior is what the program does during execution, often told as how it responds to a user. This describes an input and the output it produces.","Saving drivers time is the reason the app exists, its purpose.","Lowering traffic is the problem the app was made to solve, which is purpose.","Cutting travel distance is a goal of the app, so it describes purpose, not how the program runs."],answer:0},{id:"bi1-13",skill:"crd-design",type:"mcq",difficulty:"easy",opens:"2027-02-24",stem:"A student first writes and tests the code that moves the hero. Once it works, the student adds and tests the code for picking up items, and after that the code for combat.",question:"Which development process is this?",choices:["Incremental development","Writing all the code at once","Testing only the finished program","Collecting user feedback before coding"],why:["Incremental development builds a program in small pieces, testing each one and adding it to a working whole.","The student builds one part at a time, not the whole program in one pass.","Each piece is tested as it is added, not only at the end.","No feedback from users is described. The student is adding and testing one feature at a time."],answer:0},{id:"bi1-14",skill:"crd-design",type:"mcq",difficulty:"moderate",opens:"2027-02-24",stem:"A team releases a first version of a study app. Users say the flash cards are hard to read, so the team changes the layout, tests again with users, and makes more changes from the new feedback.",question:"Which statement best describes this process?",choices:["It is iterative: the team repeats cycles of testing and refining","It is incremental: the team adds one new feature at a time","It is sequential: the team finishes each step exactly once","It is complete: the program needs no further changes"],why:["Iterative development goes back through design, testing, and revision again and again, using feedback each time.","The team is revising an existing feature based on feedback, not adding new features one at a time.","The team goes back to earlier steps more than once, so it does not do each step only once.","The team keeps changing the app after each round of feedback, so the work is not finished."],answer:0},{id:"bi1-15",skill:"crd-design",type:"mcq",difficulty:"easy",opens:"2027-02-24",question:"Which of the following is true about comments in a program?",choices:["They explain the code but do not change how it runs","They make the program run faster on most computers","They are checked by the computer for logic errors","They are shown to the user as output while it runs"],why:["Comments are notes for people who read the code. The computer skips them when the program runs.","The computer ignores comments, so they have no effect on speed.","The computer does not read comments at all, so it cannot check them for errors.","Comments stay in the source code. The user never sees them while the program runs."],answer:0},{id:"bi1-16",skill:"crd-design",type:"mcq",difficulty:"moderate",opens:"2027-02-24",stem:"For a class project, a student uses a sorting procedure written by a classmate and a sound effect from a free website.",question:"What should the student do?",choices:["Credit the classmate and the website in the program's documentation","Rename the procedure and the sound so they look like new work","Credit only the classmate, since the website made the sound free","Credit no one, since both pieces are a small part of the program"],why:["Code and media made by someone else are acknowledged with their source, even when they are free to use.","Renaming someone else's work to make it look original is plagiarism.","Free to use is not the same as free of credit. The website's sound needs an acknowledgment too.","Size does not matter. Any code or media from another source is acknowledged."],answer:0},{id:"bi1-17",skill:"crd-design",type:"mcq",difficulty:"difficult",opens:"2027-02-24",stem:"A team is about to design an app that lets students sign up for tutoring.",question:"Which of the following is NOT a way to investigate the program's requirements?",choices:["Choosing the colors of the final buttons","Surveying students about when they need help","Watching how tutors now keep their schedules","Interviewing teachers about which subjects fill up"],why:["Button colors are a design detail decided later. They do not tell the team what the program has to do.","A survey of the people who will use the app tells the team what it needs. That is investigation.","Observing how the work is done now shows what the program must support, which is investigation.","Interviews with people affected by the program reveal its requirements."],answer:0},{id:"bi1-18",skill:"crd-design",type:"mcq",difficulty:"moderate",opens:"2027-02-24",question:"When is program documentation most useful to write?",choices:["Throughout development, as the code is written","Only after the program is complete and released","Only if someone else will change the program later","Only before any code has been written at all"],why:["Writing documentation as the program grows keeps it accurate and helps the programmer and teammates while they work.","Waiting until the end means details are forgotten, and the documentation does not help during development.","Documentation also helps the original programmer, who may forget how the code works.","Plans change as code is written, so documentation written only at the start goes out of date."],answer:0},{id:"bi1-19",skill:"crd-errors",type:"mcq",difficulty:"easy",opens:"2027-02-24",stem:"A program that should find the average of five quiz scores runs without stopping, but it divides the total by 4 instead of 5.",question:"What kind of error is this?",choices:["A logic error","A syntax error","A run-time error","An overflow error"],why:["A logic error makes the program run but behave in a way that was not intended, such as giving a wrong average.","A syntax error breaks the rules of the language, so the program would not run at all.","A run-time error stops the program while it runs. This program finishes, just with a wrong answer.","Overflow happens when a number is too large for the space set aside for it. Dividing by the wrong number is not that."],answer:0},{id:"bi1-20",skill:"crd-errors",type:"mcq",difficulty:"moderate",opens:"2027-02-24",stem:"Consider the following code segment.",code:`scores \u2190 [8, 6, 9, 7]
i \u2190 1
REPEAT LENGTH(scores) TIMES
{
  i \u2190 i + 1
  DISPLAY(scores[i])
}`,question:"What happens when the code segment runs?",choices:["It displays 6 9 7 and then stops with a run-time error","It displays 8 6 9 7 and then ends with no error","It displays 6 9 7 and then ends with no error","It does not run because it has a syntax error"],why:["i is raised before each display, so it shows indexes 2, 3, and 4. On the fourth pass i is 5, past the end of the list, which stops the program.","Index 1 is never displayed, because i becomes 2 before the first DISPLAY.","The loop runs four times, not three. The fourth pass asks for scores[5], which does not exist.","Every statement follows the pseudocode rules. The problem shows up only while the code runs."],answer:0},{id:"bi1-21",skill:"crd-errors",type:"mcq",difficulty:"difficult",opens:"2027-02-24",stem:"The procedure countInRange is meant to return how many values in nums are from low to high, including low and high themselves.",code:`PROCEDURE countInRange(nums, low, high)
{
  count \u2190 0
  FOR EACH n IN nums
  {
    IF (n > low AND n < high)
    {
      count \u2190 count + 1
    }
  }
  RETURN(count)
}`,question:"Which test would reveal the error in the procedure?",choices:["countInRange([4, 10, 7], 4, 9)","countInRange([5, 6, 12], 4, 9)","countInRange([1, 2, 3], 4, 9)","countInRange([8, 15, 6], 4, 9)"],why:["The 4 equals low, so it should count. The procedure returns 1 instead of the expected 2, which shows the error.","No value equals 4 or 9, so the procedure returns the expected 2 and the error stays hidden.","No value is in the range or on its edges, so the procedure returns the expected 0.","8 and 6 are inside the range and no value sits on an edge, so the result, 2, is correct."],answer:0},{id:"bi1-22",skill:"crd-errors",type:"mcq",difficulty:"difficult",opens:"2027-02-24",stem:"The procedure totalGold is meant to return the sum of the gold in every chest. The call totalGold([5, 12, 3]) returns 3 instead of 20.",code:`PROCEDURE totalGold(chests)
{
  FOR EACH c IN chests
  {
    total \u2190 0
    total \u2190 total + c
  }
  RETURN(total)
}`,question:"Which change fixes the procedure?",choices:["Move total \u2190 0 above the loop","Change total + c to total + 1","Move RETURN(total) inside the loop","Change total \u2190 0 to total \u2190 c"],why:["Setting total to 0 inside the loop erases the running sum on every pass. Set once before the loop, it adds 5, 12, and 3 to reach 20.","Adding 1 counts the chests instead of adding their gold, and total still resets each pass.","Returning inside the loop ends the procedure after the first chest, giving 5.","total still resets on every pass, now to c, and then c is added. The call would return 6."],answer:0},{id:"bi1-23",skill:"crd-errors",type:"mcq",difficulty:"moderate",opens:"2027-02-24",stem:"A loop that should add up prices gives the wrong total, and the programmer cannot tell which pass goes wrong.",question:"Which debugging step shows the value of the total after each pass?",choices:["Add a DISPLAY(total) statement inside the loop","Add a comment that explains what the loop should do","Run the program again with the same prices","Rename total to a clearer variable name"],why:["Extra output statements show intermediate values, so the programmer can see the first pass where the total goes wrong.","A comment helps a reader but is skipped when the program runs, so it shows no values.","Running the same test again gives the same wrong total without showing where it goes wrong.","A new name can make code clearer but does not show any values while it runs."],answer:0},{id:"bi1-24",skill:"crd-errors",type:"mcq",difficulty:"moderate",opens:"2027-02-24",stem:'A procedure is meant to return "pass" for any score of 60 or more and "fail" otherwise.',question:"Which set of test scores best checks the procedure?",choices:["59, 60, and 95","70, 80, and 90","10, 20, and 30","61, 75, and 100"],why:["Testing just below, exactly at, and well above 60 checks both results and the boundary, where errors such as > instead of \u2265 show up.","Every score is a pass, so the test never checks that a fail is returned or that 60 itself passes.","Every score is a fail, so the test never checks that a pass is returned.","None of these scores is 60 or 59, so an error at the boundary would go unnoticed."],answer:0}]};var Ge=`Player   Class    Level   Minutes   Wins
Kai      Mage       7       42        3
Rosa     Rogue      4       18        1
Theo     Knight     9       55        6
Lena     Rogue      6       50        4
Omar     Mage       3       12        0
Iris     Rogue      8       47        5
Ben      Knight     5       29        2
Nadia    Mage       5       38        4`,Hn={items:[{id:"bi2-01",skill:"bits",type:"mcq",difficulty:"easy",opens:"2027-02-26",question:"What is the decimal value of the binary number 101101?",choices:["45","54","41","90"],why:["The 1s sit in the 32, 8, 4, and 1 places. 32 + 8 + 4 + 1 = 45.","54 is 110110, the same digits in a different order. Each place has a fixed value, so order matters.","41 is 101001. It leaves out the 4 that the fourth digit from the left adds.","90 is 1011010. That is 101101 shifted one place left, which doubles the value."],answer:0},{id:"bi2-02",skill:"bits",type:"mcq",difficulty:"moderate",opens:"2027-02-26",question:"Which binary number is equal to the decimal number 77?",choices:["1001101","1001011","1100101","1011001"],why:["77 = 64 + 8 + 4 + 1. Those are the 64, 8, 4, and 1 places, which gives 1001101.","1001011 is 64 + 8 + 2 + 1 = 75. It uses the 2 place where 77 needs the 4 place.","1100101 is 64 + 32 + 4 + 1 = 101. The 32 place is too much once 64 is used.","1011001 is 64 + 16 + 8 + 1 = 89. After 64, only 13 is left, and 16 is more than 13."],answer:0},{id:"bi2-03",skill:"bits",type:"mcq",difficulty:"easy",opens:"2027-02-26",question:"How many different values can be represented with 6 bits?",choices:["64","6","12","63"],why:["Each bit doubles the count, so 6 bits give 2 \xD7 2 \xD7 2 \xD7 2 \xD7 2 \xD7 2 = 64 values.","6 is the number of bits, not the number of patterns they can make.","12 is 6 \xD7 2. The count doubles with each bit, so it grows by multiplying, not by adding.","63 is the largest value, 111111. With 0 included there are 64 values in all."],answer:0},{id:"bi2-04",skill:"bits",type:"mcq",difficulty:"easy",opens:"2027-02-26",stem:"A program stores a whole number that cannot be negative in 7 bits.",question:"What is the largest number it can store?",choices:["127","128","64","255"],why:["All seven bits set to 1, 1111111, is 64 + 32 + 16 + 8 + 4 + 2 + 1 = 127.","7 bits hold 128 values, but they start at 0, so the largest is 127.","64 is the value of the leftmost place alone. The other six places add 63 more.","255 is the largest value in 8 bits, not 7."],answer:0},{id:"bi2-05",skill:"bits",type:"mcq",difficulty:"moderate",opens:"2027-02-26",stem:"A school gives every one of its 300 students a different ID number stored in binary.",question:"What is the fewest bits that can give each student a different ID?",choices:["9","8","300","150"],why:["8 bits give 256 patterns, which is fewer than 300. 9 bits give 512, which is enough.","8 bits give only 256 patterns, so 44 students would have no ID left.","300 bits would work, but each bit doubles the patterns, so far fewer are needed.","Half the count is not how bits work. The number of patterns is 2 raised to the number of bits."],answer:0},{id:"bi2-06",skill:"bits",type:"mcq",difficulty:"difficult",opens:"2027-02-26",stem:"A dungeon crawler stores each map tile's type (wall, floor, door, and so on) in 4 bits. The designers want 40 different tile types.",question:"What is the fewest bits they must add to each tile?",choices:["2","1","36","4"],why:["4 bits give 16 types and 5 bits give 32, both too few. 6 bits give 64, so 2 more bits are needed.","One more bit makes 5 bits and 32 types, which is still short of 40.","36 is 40 minus the 4 bits already used. Bits multiply the count of patterns, so subtracting them does not apply.","4 more bits makes 8 bits and 256 types. That works, but 2 more bits already give 64."],answer:0},{id:"bi2-07",skill:"bits",type:"mcq",difficulty:"moderate",opens:"2027-02-26",stem:"A file holds the byte 01000001.",question:"Which statement about this byte is true?",choices:["It could mean 65 or the letter A, depending on the program reading it.","It can only stand for the number 65, because every byte is stored as a number.","It can only stand for the letter A, because a byte with a leading 0 is always text.","It cannot stand for anything until it is converted from binary into decimal digits."],why:["Bits are an abstraction. The same pattern can be a number, a character, or part of a color, and the program decides which.","The pattern does equal 65 as a number, but a program can also read it as a character or as part of an image.","A leading 0 says nothing about the kind of data. Small numbers also start with 0 in 8 bits.","Computers work with the bits directly. Decimal is only how people choose to write the value."],answer:0},{id:"bi2-08",skill:"bits",type:"mcq",difficulty:"difficult",opens:"2027-02-26",question:"Which list is in order from least to greatest?",choices:["binary 1011111, decimal 99, binary 1100100, binary 1101000","decimal 99, binary 1011111, binary 1100100, binary 1101000","binary 1011111, binary 1100100, decimal 99, binary 1101000","binary 1011111, decimal 99, binary 1101000, binary 1100100"],why:["The binary numbers are 95, 100, and 104, so the order is 95, 99, 100, 104.","Binary 1011111 is 95, which is less than 99, so it must come first.","Binary 1100100 is 100, which is greater than 99, so 99 must come before it.","Binary 1101000 is 104 and 1100100 is 100, so these two are swapped."],answer:0},{id:"bi2-09",skill:"limits",type:"mcq",difficulty:"moderate",opens:"2027-03-02",stem:"A program stores a whole number that cannot be negative in 4 bits. It holds 14, then adds 3.",question:"What happens?",choices:["An overflow error, since 17 needs 5 bits","A roundoff error, because 17 is rounded down to 15","A syntax error, because 4 bits cannot hold a sum","No error, because the result is stored as 17"],why:["4 bits hold 0 to 15. The result 17 is outside that range, which is an overflow error.","Roundoff errors come from real numbers like 0.1 that have no exact binary form. 17 is a whole number that is out of range.","A syntax error is a mistake in how the code is written. Adding is legal code, and the problem only appears when it runs.","17 needs 5 bits (10001). A 4-bit space cannot hold it."],answer:0},{id:"bi2-10",skill:"limits",type:"mcq",difficulty:"difficult",opens:"2027-03-02",stem:"A device adds whole numbers that cannot be negative and stores each sum in 8 bits.",question:"Which sum causes an overflow error?",choices:["200 + 60","120 + 135","250 + 5","100 + 99"],why:["8 bits hold 0 to 255. 200 + 60 = 260, which is more than 255.","120 + 135 = 255, the largest value 8 bits can hold, so it fits.","250 + 5 = 255, which fits exactly in 8 bits.","100 + 99 = 199, well inside the range of 0 to 255."],answer:0},{id:"bi2-11",skill:"limits",type:"mcq",difficulty:"moderate",opens:"2027-03-02",stem:"In many programming languages, adding 0.1 and 0.2 gives 0.30000000000000004 instead of 0.3.",question:"What best explains this result?",choices:["0.1 and 0.2 have no exact binary form, so they are stored as close approximations.","The sum is larger than the biggest number the language can store, so it overflows.","The language rounds every decimal number to a whole number before it adds.","The programmer typed the numbers in a way the language reads as a syntax error."],why:["Real numbers are stored in a fixed number of bits. Values like 0.1 repeat forever in binary, so a tiny roundoff error appears.","0.3 is a very small number. Overflow happens when a value is too large for its bits, which is not the case here.","If the numbers were rounded to whole numbers, the sum would be 0, not a value close to 0.3.","A syntax error stops the program from running at all. This code runs and gives a slightly wrong answer."],answer:0},{id:"bi2-12",skill:"limits",type:"mcq",difficulty:"easy",opens:"2027-03-02",stem:"A game stores a player's score as a whole number that cannot be negative, in 16 bits.",question:"What is the highest score the game can store?",choices:["65,535","65,536","32,768","16"],why:["16 bits give 65,536 values. Starting at 0, the largest is 65,536 \u2212 1 = 65,535.","65,536 is the count of values. Since 0 is one of them, the largest is one less.","32,768 is the value of the leftmost bit alone. The other fifteen bits add 32,767 more.","16 is the number of bits, not the largest value they can hold."],answer:0},{id:"bi2-13",skill:"limits",type:"mcq",difficulty:"difficult",opens:"2027-03-02",question:"Which statement about the language on the AP CSP Exam Reference Sheet is true?",choices:["Its integers are limited only by the computer's memory, not by a fixed bit count.","Its integers are stored in exactly 32 bits, so sums above about 2 billion overflow.","Its integers are stored in exactly 8 bits, so any value above 255 overflows.","Its real numbers are stored exactly, so roundoff errors cannot happen in it."],why:["The exam's language gives an abstraction where integer size is limited only by memory. Many real languages use a fixed number of bits instead.","Many real languages such as C# use 32 bits for an int, but the exam's language does not set a bit count for integers.","8 bits is far too small for most programs, and the exam's language sets no such limit on integers.","The unlimited size applies only to integers. Real numbers are still approximated, so roundoff can occur."],answer:0},{id:"bi2-14",skill:"limits",type:"mcq",difficulty:"difficult",opens:"2027-03-02",stem:"A program finds total by adding several decimal prices, then checks IF (total = 4.35). The prices really do add to 4.35, but the check comes out false.",question:"Which change is the most reliable fix?",choices:["Check whether total is within 0.001 of 4.35.","Store total in fewer bits so the number has less room to change.","Add the prices in a different order so the sum comes out exact.","Replace = with \u2265 so totals above 4.35 also make the check true."],why:["Roundoff makes total slightly off from 4.35. Checking for a tiny difference accepts the value the program meant.","Fewer bits make real numbers less precise, so the roundoff error gets worse, not better.","The order can change the error a little, but 4.35 has no exact binary form, so no order makes it exact.","\u2265 fails when roundoff makes total slightly less than 4.35, and it also accepts totals that are much too large."],answer:0},{id:"bi2-15",skill:"limits",type:"mcq",difficulty:"easy",opens:"2027-03-02",stem:"A sensor stores each temperature reading as a whole number that cannot be negative, in 5 bits.",question:"Which reading can the sensor NOT store?",choices:["32","31","16","0"],why:["5 bits hold 0 to 31. 32 needs 6 bits (100000).","31 is 11111, the largest value 5 bits can hold.","16 is 10000, which fits in 5 bits.","0 is 00000, the smallest value in the range."],answer:0},{id:"bi2-16",skill:"limits",type:"mcq",difficulty:"easy",opens:"2027-03-02",question:"Why does a computer store the value 1/3 as an approximation?",choices:["Its digits never end, and the bits are limited.","Fractions are always turned into whole numbers before they are stored.","Only numbers greater than 1 can be stored in binary.","The value is too large to fit in the bits that are available."],why:["1/3 never ends in decimal or in binary. A fixed number of bits can hold only part of it, so it is rounded.","Fractions are stored as real numbers, not whole numbers. They keep a fractional part, just not an exact one.","Binary has places for fractions too, such as 1/2 and 1/4, so values below 1 can be stored.","1/3 is small. The issue is the endless digits, not the size of the value."],answer:0},{id:"bi2-17",skill:"text-analog",type:"mcq",difficulty:"easy",opens:"2027-03-03",stem:"In ASCII, the capital letters A to Z have the codes 65 to 90 in alphabet order.",question:"What is the ASCII code for E?",choices:["69","70","68","5"],why:["A is 65 and E is four letters later, so its code is 65 + 4 = 69.","70 is F. E is the fifth letter, but A already uses 65, so add 4, not 5.","68 is D, one letter before E.","5 is E's place in the alphabet, not its ASCII code."],answer:0},{id:"bi2-18",skill:"text-analog",type:"mcq",difficulty:"moderate",opens:"2027-03-03",stem:"In ASCII, the lowercase letters a to z have the codes 97 to 122 in alphabet order. A word is stored as the codes 98 97 100.",question:"What is the word?",choices:["bad","cab","dab","bed"],why:["97 is a, so 98 is b and 100 is d. The codes spell b, a, d.","cab would be 99 97 98. The first code here is 98, which is b.","dab would be 100 97 98. The order of the codes is the order of the letters.","bed would be 98 101 100. The middle code is 97, which is a, not e."],answer:0},{id:"bi2-19",skill:"text-analog",type:"mcq",difficulty:"easy",opens:"2027-03-03",question:"Why do most programs today use Unicode instead of ASCII to store text?",choices:["Unicode covers characters from many languages, plus emoji.","Unicode stores every character in fewer bits than ASCII does.","Unicode stores letters as pictures, so no conversion to numbers is needed.","Unicode is the only code that can tell capital and lowercase letters apart."],why:["ASCII has only 128 characters, mostly English. Unicode gives a number to well over 100,000 characters.","Unicode often uses more bits per character than ASCII, because it has far more characters to tell apart.","Unicode still gives each character a number, and the number is stored in binary.","ASCII already has separate codes for A (65) and a (97)."],answer:0},{id:"bi2-20",skill:"text-analog",type:"mcq",difficulty:"difficult",opens:"2027-03-03",stem:"A voice recorder takes 8,000 samples per second and stores each sample in 16 bits. It records for 5 seconds. Assume no compression and 8 bits in a byte.",question:"How many bytes does the recording use?",choices:["80,000","640,000","40,000","128,000"],why:["8,000 \xD7 5 = 40,000 samples. 40,000 \xD7 16 = 640,000 bits, and 640,000 \xF7 8 = 80,000 bytes.","640,000 is the number of bits. The question asks for bytes, so divide by 8.","40,000 is the number of samples. Each sample takes 16 bits, which is 2 bytes.","128,000 is the bits for one second (8,000 \xD7 16). The recording lasts 5 seconds and is measured in bytes."],answer:0},{id:"bi2-21",skill:"text-analog",type:"mcq",difficulty:"easy",opens:"2027-03-03",question:"What does sampling do when an analog sound is turned into digital data?",choices:["It measures the sound at regular, separate moments.","It records every value of the sound over the whole time it plays.","It removes the parts of the sound that people cannot hear.","It turns the sound into ASCII codes so a computer can read it."],why:["An analog signal changes smoothly. Sampling measures it at set intervals and stores each measurement in bits.","An analog signal has endless values in any span of time. A digital file can only hold a limited number of them.","Removing parts people cannot hear is a kind of lossy compression, which is a separate step.","ASCII is a code for text characters. Sound samples are stored as numbers, not as letters."],answer:0},{id:"bi2-22",skill:"text-analog",type:"mcq",difficulty:"moderate",opens:"2027-03-03",stem:"A music app raises the sampling rate it uses to record songs.",question:"What is the most likely result?",choices:["The recording matches the original sound more closely, and the file is larger.","The recording matches the original sound more closely, and the file is smaller.","The recording matches the original sound less closely, and the file is larger.","The recording sounds the same as before, and the file is the same size."],why:["More samples per second capture more detail of the analog wave, and each extra sample needs more bits.","Each extra sample needs its own bits, so more samples make the file larger, not smaller.","More samples give a closer match to the analog sound, not a worse one.","Both the detail and the number of stored samples go up when the rate goes up."],answer:0},{id:"bi2-23",skill:"text-analog",type:"mcq",difficulty:"moderate",opens:"2027-03-03",question:"Which of the following is analog data before it is measured?",choices:["The air temperature in a room through one afternoon","The number of students in each class at a school","The text of a message typed on a phone","The scores shown on a game's scoreboard"],why:["Temperature changes smoothly through every moment, with no gaps between values. That makes it analog.","A count of students is a whole number that jumps from one value to the next, so it is already discrete.","Typed text is made of separate characters, each with its own code, so it is digital.","A scoreboard shows whole numbers that change in steps, so the data is discrete."],answer:0},{id:"bi2-24",skill:"text-analog",type:"mcq",difficulty:"moderate",opens:"2027-03-03",stem:"Standard ASCII stores each character in 7 bits.",question:"How many different characters can standard ASCII represent?",choices:["128","127","256","7"],why:["7 bits make 2 \xD7 2 \xD7 2 \xD7 2 \xD7 2 \xD7 2 \xD7 2 = 128 different patterns, one for each character.","127 is the largest code. Codes start at 0, so there are 128 of them.","256 is the count for 8 bits. Standard ASCII uses 7.","7 is the number of bits, not the number of patterns they make."],answer:0},{id:"bi2-25",skill:"compression",type:"mcq",difficulty:"moderate",opens:"2027-03-03",stem:"A run-length encoding writes each run as a count followed by the character, so WWWB becomes 3W1B.",question:"How many characters long is the encoding of AAAABBBCCDAA?",choices:["10","12","8","5"],why:["The runs are 4A, 3B, 2C, 1D, and 2A. Five runs at two characters each make 10.","12 is the length of the original string. The encoding 4A3B2C1D2A is shorter.","8 counts only four runs. The two A's at the end are a separate run from the four at the start.","5 is the number of runs. Each run takes two characters: the count and the letter."],answer:0},{id:"bi2-26",skill:"compression",type:"mcq",difficulty:"difficult",opens:"2027-03-03",stem:"A run-length encoding writes each run as a count followed by the character, so WWWB becomes 3W1B.",question:"For which string is the encoding LONGER than the original?",choices:["ABCD","AAAAAAAA","AAAABBBB","AABBAABB"],why:["Every run is one character long, so ABCD becomes 1A1B1C1D, which is 8 characters instead of 4.","AAAAAAAA is one run, 8A, which is 2 characters instead of 8.","AAAABBBB becomes 4A4B, which is 4 characters instead of 8.","AABBAABB becomes 2A2B2A2B. That is 8 characters, the same length, not longer."],answer:0},{id:"bi2-27",skill:"compression",type:"mcq",difficulty:"easy",opens:"2027-03-03",stem:"A bank compresses its customer account records before storing them.",question:"Which kind of compression should it use?",choices:["Lossless, because every digit must be restored exactly","Lossy, because it makes the files as small as possible","Lossy, because the records are mostly numbers","Lossless, because it always makes the files smaller"],why:["Lossless compression lets the original data be rebuilt exactly. A single wrong digit in a balance would be a serious error.","Lossy compression often saves more space, but it throws away data, and account records cannot lose any.","Numbers are not a reason to lose data. Losing a digit from an account number would break it.","Lossless is the right choice, but it does not always make a file smaller. The reason to use it is exact recovery."],answer:0},{id:"bi2-28",skill:"compression",type:"mcq",difficulty:"moderate",opens:"2027-03-03",stem:"A video site compresses its videos with lossy compression before streaming them.",question:"What does the site gain, and what does it give up?",choices:["It gains smaller files and gives up some detail that cannot be restored.","It gains smaller files and gives up the ability to play the video at all.","It gains exact copies of the videos and gives up some storage space.","It gains faster cameras and gives up the sound from each video."],why:["Lossy compression removes some data to shrink the file. The video still plays, but the removed detail is gone for good.","The compressed video still plays. Only some fine detail is lost.","Exact copies come from lossless compression. Lossy compression gives up exactness to save space.","Compression changes the stored file, not the cameras, and lossy video compression keeps the sound."],answer:0},{id:"bi2-29",skill:"compression",type:"mcq",difficulty:"moderate",opens:"2027-03-03",question:"Which statement about lossless and lossy compression is true?",choices:["Lossy compression usually makes a file smaller than lossless compression does.","Lossless compression usually makes a file smaller than lossy compression does.","Lossy compression lets the original file be rebuilt exactly from the smaller one.","Lossless compression works only on text, and lossy works only on images."],why:["Lossy compression can throw data away, which leaves less to store. That usually gives a greater size reduction.","Lossless must keep every bit of information, so it usually cannot shrink a file as much as lossy can.","Lossy compression removes data for good. Only lossless compression allows an exact rebuild.","Both kinds work on many types of data. Lossless is used for images (PNG), and lossy is used for sound (MP3)."],answer:0},{id:"bi2-30",skill:"compression",type:"mcq",difficulty:"difficult",opens:"2027-03-03",stem:"A story file uses the 7-letter word dungeon 50 times. A compression scheme replaces each dungeon with the single symbol # and adds an 8-character dictionary entry that says what # means.",question:"How many characters does this save?",choices:["292","300","342","350"],why:["Each swap saves 7 \u2212 1 = 6 characters, so 50 swaps save 300. The 8-character entry costs back 8, leaving 292.","300 is the saving from the swaps alone. The dictionary entry adds 8 characters back.","342 is 350 minus the 8-character entry. It forgets that each # still takes one character.","350 is all the characters in the 50 copies of dungeon. The # symbols and the entry still take space."],answer:0},{id:"bi2-31",skill:"compression",type:"mcq",difficulty:"moderate",opens:"2027-03-03",stem:"A photographer saves a photo with lossy compression, then deletes the original. Later the photographer wants the full original detail back.",question:"Which statement is true?",choices:["The lost detail cannot be recovered from the compressed file.","Opening the file with a lossless program restores the detail.","Saving the file again with lossy compression restores the detail.","The detail returns when the file is moved to a larger drive."],why:["Lossy compression discards data. Once the original is deleted, nothing holds that data anymore.","A lossless program can only keep what is in the file. It cannot add back data that was thrown away.","A second lossy save removes more data, not less.","Storage space does not change what the file holds. The discarded detail is still gone."],answer:0},{id:"bi2-32",skill:"compression",type:"mcq",difficulty:"easy",opens:"2027-03-03",stem:"One row of a black and white image is stored with run-length encoding as 3W2B4W, where each count is followed by a color.",question:"What is the original row?",choices:["WWWBBWWWW","WWWBBBBWW","WWBBBWWWW","WBWBWWWWW"],why:["3W is three white pixels, 2B is two black, and 4W is four white: WWWBBWWWW.","This row has four black pixels. 2B means only two.","This row starts with two white pixels. 3W means three.","Run-length encoding keeps each run together. WBWB has runs of one, not 3 and 2."],answer:0},{id:"bi2-33",skill:"data-use",type:"mcq",difficulty:"moderate",opens:"2027-03-09",stem:"The table shows data from one week of a dungeon crawler game.",code:Ge,question:"How many rows have Class equal to Rogue AND Minutes greater than 30?",choices:["2","3","5","6"],why:["The Rogues are Rosa (18), Lena (50), and Iris (47). Only Lena and Iris played more than 30 minutes.","3 counts every Rogue. Rosa played only 18 minutes, so she fails the second condition.","5 counts every player over 30 minutes. AND also requires the class to be Rogue.","6 counts rows that meet either condition. That is OR, not AND."],answer:0},{id:"bi2-34",skill:"data-use",type:"mcq",difficulty:"moderate",opens:"2027-03-09",stem:"The table shows data from one week of a dungeon crawler game.",code:Ge,question:"Which question can be answered using only this table?",choices:["Which class has the highest average number of wins?","Which class do players say is the most fun to play?","At what time of day do most players log in?","Why did Omar play for only 12 minutes?"],why:["The table has Class and Wins for every player, so wins can be averaged by class.","The table has no opinions or survey answers about which class is fun.","The table records how many minutes each player played, not when the play happened.","The table shows how long Omar played but nothing about his reasons."],answer:0},{id:"bi2-35",skill:"data-use",type:"mcq",difficulty:"moderate",opens:"2027-03-09",stem:"The table shows data from one week of a dungeon crawler game.",code:Ge,question:"What is the average Level of the players whose Class is Mage?",choices:["5","5.875","7","15"],why:["The Mages are Kai (7), Omar (3), and Nadia (5). (7 + 3 + 5) \xF7 3 = 5.","5.875 is the average Level of all eight players. The question filters to Mages first.","7 is Kai's Level, the highest among the Mages, not their average.","15 is the sum of the Mages' Levels. An average divides the sum by the count, 3."],answer:0},{id:"bi2-36",skill:"data-use",type:"mcq",difficulty:"difficult",opens:"2027-03-09",stem:"The table shows data from one week of a dungeon crawler game.",code:Ge,question:"Which steps find the name of the Rogue with the most wins?",choices:["Keep only Rogue rows, sort them by Wins from most to least, and read the first Player.","Sort all rows by Wins from most to least, read the first Player, then check it is a Rogue.","Keep only rows with Wins above 4, sort them by Level, and read the first Player.","Keep only Rogue rows, sort them by Minutes from most to least, and read the first Player."],why:["Filtering to Rogues first, then sorting by Wins, puts Iris (5 wins) at the top.","The first row after sorting all rows is Theo, a Knight. Checking his class finds no Rogue answer.","Wins above 4 leaves Iris and Theo, and sorting by Level puts Theo first. The class is never filtered.","Minutes is the wrong column. It puts Lena (50 minutes) first, but she has 4 wins, not the most."],answer:0},{id:"bi2-37",skill:"data-use",type:"mcq",difficulty:"easy",opens:"2027-03-09",stem:"A phone saves a photo of a sunset.",question:"Which of the following is metadata about the photo?",choices:["The date and time the photo was taken","The colors of the pixels in the sky","The shape of the clouds in the photo","The brightness of the sun in the photo"],why:["Metadata is data about data. The date and time describe the photo without being part of the picture.","The pixel colors are the photo itself, the primary data.","The clouds are part of the picture, so they are in the image data.","The sun's brightness is stored in the pixel values, which are the image data."],answer:0},{id:"bi2-38",skill:"data-use",type:"mcq",difficulty:"easy",opens:"2027-03-09",stem:"A survey lets students type their grade level. The answers include 10, 10th, tenth, and Grade 10.",question:"What should happen before the data is counted by grade?",choices:["Clean the data so each grade is written one way.","Delete every answer that is not written as a number.","Combine the data with a second survey from another school.","Count each spelling as its own grade level in the results."],why:["Cleaning makes the data uniform. Once every tenth grader is listed as 10, the count is correct.","Deleting those answers throws away real responses and makes the counts too low.","Combining with another data set does not fix the mixed spellings in this one.","Counting each spelling as its own grade splits tenth graders into four groups, so the counts are wrong."],answer:0},{id:"bi2-39",skill:"data-use",type:"mcq",difficulty:"moderate",opens:"2027-03-09",stem:"A study finds that students who sleep more hours tend to have higher grades.",question:"Which conclusion is supported by this finding alone?",choices:["Sleep and grades are correlated in this group.","Sleeping more causes students to earn higher grades.","Earning higher grades causes students to sleep more.","Every student who sleeps more has higher grades."],why:["The data shows the two move together. That is a correlation, which the finding supports.","A correlation does not prove cause. Another factor, such as a lighter schedule, could affect both.","This also claims cause, just in the other direction. The data shows neither direction.",'"Tend to" describes a pattern, not a rule. Some students may not fit it.'],answer:0},{id:"bi2-40",skill:"data-use",type:"mcq",difficulty:"moderate",opens:"2027-03-09",stem:"A library has one table of books (book ID, title, author) and another of checkouts (book ID, student ID, date). The librarian wants a list of titles that were checked out in March.",question:"Why can these two tables be combined to make that list?",choices:["Both tables have a book ID, which links each checkout to its title.","Both tables are stored on the same computer in the library.","Both tables have the same number of rows.","Both tables were created by the same librarian."],why:["Combining data needs a shared field. The book ID matches each checkout row to a row in the books table.","Where the files are stored does not let rows from one table be matched to rows in the other.","The tables can have different row counts. One book can be checked out many times.","Who made the tables does not matter. A common field is what lets them be joined."],answer:0},{id:"bi2-41",skill:"bigdata",type:"mcq",difficulty:"moderate",opens:"2027-03-10",stem:"A weather service collects billions of readings each day from sensors around the world.",question:"Why does it most likely process the data on many computers at once?",choices:["The data is too large for one computer to handle quickly.","Data from sensors can only be read by computers in the same country.","Processing on many computers removes all errors from the readings.","Each reading must be checked by a person at a separate computer."],why:["Big data can be too large for a single machine. Splitting the work across many computers finishes it in reasonable time.","Sensor data can be sent over the Internet to computers anywhere.","More computers make processing faster, but they do not fix wrong readings.","Billions of readings are far too many for people to check. Computers process them automatically."],answer:0},{id:"bi2-42",skill:"bigdata",type:"mcq",difficulty:"easy",opens:"2027-03-10",question:"Which data set is most likely to be considered big data?",choices:["Every tap of every transit card in a large city for one year","The names and grades of the students in one class","The scores from one season of a high school soccer team","A list of the books on one family's shelves"],why:["Millions of taps a day for a year make a huge, fast-growing data set, which is what big data means.","One class has a few dozen rows at most. A spreadsheet handles it easily.","One team's season has only a few dozen games.","One family's books fit on a single page."],answer:0},{id:"bi2-43",skill:"bigdata",type:"mcq",difficulty:"moderate",opens:"2027-03-10",stem:"A city asks residents to report broken streetlights using a smartphone app, then plans repairs from those reports.",question:"Which is the most likely source of bias in the collected data?",choices:["Areas where fewer residents own smartphones will report fewer broken lights.","Each report includes a photo, which makes the files large.","The app stores the reports on a server instead of on paper.","Some streetlights break more often than others do."],why:["The data reflects who uses the app, not only where lights are broken. Areas with fewer phone owners are undercounted.","Large files are a storage issue. They do not make the data favor one area over another.","Where the reports are stored does not change which areas send them.","Lights breaking at different rates is a real pattern in the data, not a flaw in how it was collected."],answer:0},{id:"bi2-44",skill:"bigdata",type:"mcq",difficulty:"difficult",opens:"2027-03-10",stem:"An online survey about school lunches was answered only by students who use the school app. The school then collects ten times more answers the same way.",question:"What effect does the larger data set have on the bias?",choices:["The bias remains, because the new answers come from the same group.","The bias goes away, because more answers always give a fairer picture.","The bias goes away, because ten times the data balances the results.","The bias becomes a roundoff error, because the numbers are now larger."],why:["Students without the app are still left out. Collecting more of the same kind of data does not remove bias.","More answers from the same group only repeat the same slant with more confidence.","The size of the data set does not change who is missing from it.","Roundoff error comes from storing real numbers in bits. It has nothing to do with who answered a survey."],answer:0},{id:"bi2-45",skill:"bigdata",type:"mcq",difficulty:"difficult",opens:"2027-03-10",stem:"An online store records 2,000 purchases every minute, and each record takes 500 bytes. It runs for a full day (1,440 minutes).",question:"About how much data does it record in one day?",choices:["1.44 billion bytes","1 million bytes","2.88 million bytes","720 million bytes"],why:["2,000 \xD7 500 = 1,000,000 bytes a minute. 1,000,000 \xD7 1,440 = 1,440,000,000 bytes.","1 million bytes is only one minute of records. A day has 1,440 minutes.","2.88 million is 2,000 \xD7 1,440, the number of purchases in a day. Each purchase takes 500 bytes.","720 million is 500 \xD7 1,440,000. It uses 1,000 purchases a minute instead of 2,000."],answer:0},{id:"bi2-46",skill:"bigdata",type:"mcq",difficulty:"moderate",opens:"2027-03-10",stem:"A researcher combines hospital records from twelve hospitals. Each hospital wrote dates in its own format.",question:"Which challenge must be handled before the data can be analyzed?",choices:["Cleaning the data so dates follow one format","Compressing the data with a lossy method","Converting the dates into ASCII codes","Deleting the records from all but one hospital"],why:["Data from many sources often disagrees in format. Cleaning makes it uniform so dates can be compared.","Lossy compression could destroy parts of medical records and does nothing to fix mixed formats.","The dates are already stored as characters. ASCII codes do not make 3/4/27 and 2027-03-04 match.","Deleting records shrinks the data set and adds bias, and it gives up the reason for combining the records."],answer:0},{id:"bi2-47",skill:"bigdata",type:"mcq",difficulty:"easy",opens:"2027-03-10",stem:"A navigation app collects location data from millions of phones.",question:"What can the app most likely learn from this large data set?",choices:["Which roads are crowded at each hour","Why each driver chose the route they took","Which drivers will buy a new car next year","How each driver feels about the traffic"],why:["Many location points over time show where traffic slows and when. Big data reveals patterns like this.","Locations show where a phone went, not the driver's reasons.","Location data has nothing about plans to buy a car.","Feelings are not in location data. Only position and time are."],answer:0},{id:"bi2-48",skill:"bigdata",type:"mcq",difficulty:"moderate",opens:"2027-03-10",question:"Which statement about big data is NOT true?",choices:["A data set large enough will contain no bias.","Big data often needs parallel systems to process.","Big data can come from sensors, logs, and sales.","Big data can reveal patterns too large to see by hand."],why:["This is false, so it is the answer. Bias comes from how data is collected, and size does not remove it.","This is true. Many large data sets are too big for one computer to handle in reasonable time.","This is true. Sensors, website logs, and store sales all produce large amounts of data.","This is true. Finding patterns across millions of records is a main use of big data."],answer:0}]};var T="In the grid, . is an open square, # is a blocked square, and G is the goal square. The robot is drawn as ^, >, v, or <, pointing the way it faces. Rows are numbered from the top and columns from the left. If the robot is told to move onto a blocked square or off the grid, it stays where it is and the program ends.",Bn={items:[{id:"bi3-01",skill:"pc-vars",type:"mcq",difficulty:"easy",opens:"2027-01-26",stem:"Consider the following code segment.",code:`a \u2190 4
b \u2190 a + 3
a \u2190 b * 2
b \u2190 a - b
DISPLAY(a)
DISPLAY(b)`,question:"What is displayed?",choices:["14 7","8 1","4 7","14 21"],why:["b becomes 7, then a becomes 7 * 2, which is 14. Then b becomes 14 minus 7, which is 7.","This doubles the old a (4 * 2 is 8). The third line multiplies b, which is 7, so a becomes 14.","The third line changes a. After a \u2190 b * 2, a holds 14, not its first value of 4.","21 is 14 plus 7. The last assignment subtracts: b becomes a minus b, which is 14 minus 7."],answer:0},{id:"bi3-02",skill:"pc-vars",type:"mcq",difficulty:"easy",opens:"2027-01-26",stem:"In the dungeon crawler, every 6 coins buy one potion, and the coins left over stay in the player's purse. A player has 47 coins.",code:`coins \u2190 47
left \u2190 coins MOD 6`,question:"What value does left hold?",choices:["5","7","42","7.8"],why:["47 divided by 6 is 7 with a remainder of 5, and MOD gives the remainder.","7 is the number of potions, the whole-number quotient. MOD gives the remainder, 5.","42 is the 7 times 6 coins spent on potions. MOD gives what is left after them, 5.","7.8 is about 47 / 6, a division. MOD gives the whole-number remainder, 5."],answer:0},{id:"bi3-03",skill:"pc-vars",type:"mcq",difficulty:"moderate",opens:"2027-01-26",stem:"A programmer tries to swap the values of two variables.",code:`first \u2190 "ruby"
second \u2190 "dagger"
first \u2190 second
second \u2190 first
DISPLAY(first)
DISPLAY(second)`,question:"What is displayed?",choices:["dagger dagger","dagger ruby","ruby ruby","ruby dagger"],why:['first \u2190 second copies "dagger" into first, so "ruby" is gone. Then second \u2190 first copies "dagger" back into second.','This is the swap the programmer wanted. Once first gets "dagger", no variable holds "ruby" anymore.','The third line runs first, so first becomes "dagger" before anything is copied into second.',"These are the starting values. The third and fourth lines both change a variable."],answer:0},{id:"bi3-04",skill:"pc-vars",type:"mcq",difficulty:"difficult",opens:"2027-01-26",stem:"x and y hold numbers. Each segment below is meant to swap the values of x and y.",code:`Segment I
temp \u2190 x
x \u2190 y
y \u2190 temp

Segment II
x \u2190 y
y \u2190 x

Segment III
x \u2190 x + y
y \u2190 x - y
x \u2190 x - y`,question:"Which segments swap x and y for all numbers?",choices:["I and III only","I only","I and II only","I, II, and III"],why:["I saves x in temp before it is lost. III works too: with x = 2 and y = 5, x becomes 7, y becomes 7 minus 5 = 2, and x becomes 7 minus 2 = 5.","III also swaps. It stores the sum in x, and each subtraction then recovers one of the old values.","II loses the old x on its first line, so both variables end up with the old y.","II fails: after x \u2190 y, both variables hold the old y, and y \u2190 x copies that same value."],answer:0},{id:"bi3-05",skill:"pc-vars",type:"mcq",difficulty:"moderate",opens:"2027-01-26",stem:"Consider the following code segment.",code:`n \u2190 2753
ones \u2190 n MOD 10
n \u2190 (n - ones) / 10
tens \u2190 n MOD 10
DISPLAY(tens + ones)`,question:"What is displayed?",choices:["8","53","10","5"],why:["ones is 3. n becomes (2753 minus 3) / 10, which is 275, so tens is 5. The sum 5 + 3 is 8.","tens and ones are numbers, so + adds them. It does not join the digits 5 and 3.","10 is 7 + 3. After the division n is 275, and 275 MOD 10 is 5, not 7.","5 is tens alone. The DISPLAY adds ones, which is 3."],answer:0},{id:"bi3-06",skill:"pc-vars",type:"mcq",difficulty:"difficult",opens:"2027-01-26",stem:"In AP pseudocode, MOD has the same precedence as * and /, and these are evaluated before + and from left to right.",code:`result \u2190 17 + 9 MOD 3 * 4
DISPLAY(result)`,question:"What is displayed?",choices:["17","26","8","29"],why:["9 MOD 3 is 0 and 0 * 4 is 0, so result is 17 + 0, which is 17.","26 is 17 + 9, from doing 3 * 4 first. MOD and * go left to right, so 9 MOD 3 is done first.","8 comes from doing 17 + 9 first. Addition comes after MOD and *.","29 treats MOD as division: 9 / 3 * 4 is 12. MOD gives the remainder, which is 0."],answer:0},{id:"bi3-07",skill:"pc-vars",type:"mcq",difficulty:"moderate",opens:"2027-01-26",stem:"In the dungeon crawler, a hero takes damage and then gains armor bonus health.",code:`health \u2190 30
health \u2190 health - 12
armor \u2190 health MOD 4
health \u2190 health + armor * 2
DISPLAY(health)`,question:"What is displayed?",choices:["22","40","18","20"],why:["health is 18, and 18 MOD 4 is 2. Then health is 18 + 2 * 2, which is 22.","40 adds before multiplying. * comes first, so 18 + 4 is 22.","18 is health before the last line, which adds armor * 2 to it.","20 adds armor once. The last line adds armor * 2, which is 4."],answer:0},{id:"bi3-08",skill:"pc-vars",type:"mcq",difficulty:"easy",opens:"2027-01-26",stem:"Consider the following code segment.",code:`x \u2190 5
y \u2190 x
x \u2190 x + 1`,question:"Which is true after the code runs?",choices:["x is 6 and y is 5","x is 6 and y is 6","x is 5 and y is 5","x is 5 and y is 6"],why:["y \u2190 x copies the value 5 into y. Changing x later does not change y.","y got a copy of 5. It is not linked to x, so it stays 5 when x changes.","The third line adds 1 to x, so x is 6.","Only x is changed by the third line. y keeps the 5 it was given."],answer:0},{id:"bi3-09",skill:"pc-cond",type:"mcq",difficulty:"easy",opens:"2027-02-01",stem:"The variable a holds 7 and the variable b holds 12.",question:"Which expression evaluates to true?",choices:["(a < b) AND (b MOD 2 = 0)","(a > b) OR (a = 12)","NOT (a < b) OR (b = 7)","(a + b > 20) AND (b < 15)"],why:["7 < 12 is true and 12 MOD 2 is 0, so both sides are true and AND gives true.","7 > 12 is false and 7 = 12 is false. OR needs at least one true side.","a < b is true, so NOT makes it false, and b = 7 is false. Both sides are false.","a + b is 19, which is not greater than 20. AND needs both sides true."],answer:0},{id:"bi3-10",skill:"pc-cond",type:"mcq",difficulty:"moderate",opens:"2027-02-01",stem:"Consider the following code segment.",code:`x \u2190 14
IF (x > 10)
{
  x \u2190 x - 10
}
IF (x < 10)
{
  x \u2190 x * 3
}
DISPLAY(x)`,question:"What is displayed?",choices:["12","4","42","14"],why:["14 > 10, so x becomes 4. The second IF is separate, and 4 < 10, so x becomes 12.","The second IF is not an ELSE. It still runs its test, and 4 < 10 is true.","The second test uses the new x, 4. It does not go back to 14.","14 > 10 is true, so the first IF changes x to 4."],answer:0},{id:"bi3-11",skill:"pc-cond",type:"mcq",difficulty:"moderate",opens:"2027-02-01",stem:"a and b hold numbers.",code:"NOT (a > 5 AND b < 3)",question:"Which expression always has the same value as the one shown?",choices:["a \u2264 5 OR b \u2265 3","a \u2264 5 AND b \u2265 3","a < 5 OR b > 3","a > 5 OR b < 3"],why:["NOT flips each comparison and changes AND to OR. The original is true unless both a > 5 and b < 3.","AND is wrong here. With a = 2 and b = 1, the original is true but this is false.","The opposite of a > 5 is a \u2264 5. With a = 5 and b = 1, the original is true but this is false.","This keeps both comparisons the same. With a = 9 and b = 1, the original is false but this is true."],answer:0},{id:"bi3-12",skill:"pc-cond",type:"mcq",difficulty:"moderate",opens:"2027-02-01",stem:"In the dungeon crawler, the boss door opens when the player has the key or at least 50 coins, but never when the player's health is 0. The variable hasKey holds true or false.",question:"Which expression is true exactly when the door opens?",choices:["(hasKey OR coins \u2265 50) AND health > 0","hasKey OR (coins \u2265 50 AND health > 0)","(hasKey AND coins \u2265 50) AND health > 0","(hasKey OR coins \u2265 50) OR health > 0"],why:["The parentheses make either way in count, and AND health > 0 then blocks the door at 0 health.","A player with the key and 0 health makes this true, since the health test is only joined to coins.","This needs both the key and 50 coins. Either one is enough.","With OR at the end, any player with health above 0 opens the door, key or not."],answer:0},{id:"bi3-13",skill:"pc-cond",type:"mcq",difficulty:"difficult",opens:"2027-02-01",stem:"This code is meant to display the largest of the three numbers a, b, and c.",code:`max \u2190 a
IF (b > a)
{
  max \u2190 b
}
IF (c > a)
{
  max \u2190 c
}
DISPLAY(max)`,question:"For which values does the code NOT display the largest number?",choices:["a = 2, b = 9, c = 6","a = 2, b = 6, c = 9","a = 9, b = 2, c = 6","a = 6, b = 2, c = 9"],why:["max becomes 9, but the second test compares c to a, not to max. 6 > 2, so max becomes 6.","c is the largest, and c > a makes max 9, which is right.","Neither test is true, so max stays 9, which is the largest.","Only c > a is true, so max becomes 9, which is the largest."],answer:0},{id:"bi3-14",skill:"pc-cond",type:"mcq",difficulty:"moderate",opens:"2027-02-01",stem:"A shop in the dungeon crawler picks a sword for the player.",code:`IF (gold > 100)
{
  IF (level \u2265 5)
  {
    DISPLAY("Epic sword")
  }
  ELSE
  {
    DISPLAY("Iron sword")
  }
}
ELSE
{
  DISPLAY("Wooden sword")
}`,question:"Which values display Iron sword?",choices:["gold = 150, level = 3","gold = 100, level = 3","gold = 150, level = 5","gold = 80, level = 7"],why:["150 > 100 enters the outer IF, and 3 \u2265 5 is false, so the inner ELSE displays Iron sword.","100 > 100 is false, so the outer ELSE runs and displays Wooden sword.","5 \u2265 5 is true, so this displays Epic sword.","80 > 100 is false, so level is never checked and Wooden sword is displayed."],answer:0},{id:"bi3-15",skill:"pc-cond",type:"mcq",difficulty:"easy",opens:"2027-02-01",stem:"Consider the following code segment.",code:`x \u2190 8
DISPLAY(x MOD 2 = 0)`,question:"What is displayed?",choices:["true","false","0","4"],why:["8 MOD 2 is 0, so the comparison 0 = 0 is true, and a comparison evaluates to true or false.","8 MOD 2 is 0, and 0 = 0 is true.","0 is the value of 8 MOD 2. The = then compares it to 0, which gives a Boolean.","4 is 8 / 2. MOD gives a remainder, and the = turns the result into true or false."],answer:0},{id:"bi3-16",skill:"pc-cond",type:"mcq",difficulty:"difficult",opens:"2027-02-01",stem:"Consider the original code and three other segments.",code:`Original
IF (temp > 80) { DISPLAY("hot") }
ELSE
{
  IF (temp > 60) { DISPLAY("mild") }
  ELSE { DISPLAY("cold") }
}

Segment I
IF (temp > 80) { DISPLAY("hot") }
IF (temp > 60) { DISPLAY("mild") }
IF (temp \u2264 60) { DISPLAY("cold") }

Segment II
IF (temp > 60) { DISPLAY("mild") }
ELSE { DISPLAY("cold") }

Segment III
IF (temp \u2264 60) { DISPLAY("cold") }
ELSE
{
  IF (temp \u2264 80) { DISPLAY("mild") }
  ELSE { DISPLAY("hot") }
}`,question:"Which segments display the same thing as the original for every number temp?",choices:["III only","I only","I and III only","I, II, and III"],why:["III tests from the bottom up and sends 60 or less to cold, 61 to 80 to mild, and above 80 to hot, as the original does.","For temp = 90, I displays both hot and mild, because its IFs are separate and both tests are true.","I displays two words for temp = 90, since 90 > 80 and 90 > 60 are both tested.","II never displays hot. For temp = 90 it displays mild."],answer:0},{id:"bi3-17",skill:"pc-proc",type:"mcq",difficulty:"easy",opens:"2027-02-12",stem:"Consider the following code segment.",code:`PROCEDURE triple(n)
{
  RETURN(n * 3)
}
a \u2190 triple(4)
b \u2190 triple(a - 2)
DISPLAY(b)`,question:"What is displayed?",choices:["30","10","36","12"],why:["a is triple(4), which is 12. Then b is triple(10), which is 30.","10 is the argument a minus 2. The procedure returns three times it.","36 is triple(12). The second call passes a minus 2, which is 10.","12 is a. b is the result of the second call."],answer:0},{id:"bi3-18",skill:"pc-proc",type:"mcq",difficulty:"moderate",opens:"2027-02-12",stem:"Consider the following code segment.",code:`PROCEDURE bonus(x)
{
  DISPLAY(x)
  RETURN(x + 5)
}
y \u2190 bonus(2)
DISPLAY(bonus(y))`,question:"What is displayed?",choices:["2 7 12","7 12","2 12","12"],why:["The first call displays 2 and returns 7. The second call displays 7 and returns 12, which the last line displays.","The first call also displays its x, 2, even though its result is only stored in y.","bonus(y) displays its own x, 7, before it returns 12.","Each call runs DISPLAY(x) inside the procedure, so 2 and 7 come out first."],answer:0},{id:"bi3-19",skill:"pc-proc",type:"mcq",difficulty:"moderate",opens:"2027-02-12",stem:"The dungeon crawler calls a procedure attack(hero, monster) in twelve places. The team rewrites the body of attack to use a new damage formula. Its name, parameters, and the kind of value it returns stay the same.",question:"Which is true?",choices:["None of the twelve calls has to change.","Each of the twelve calls must be rewritten.","The procedure now needs a new name.","Each call must now pass in the formula."],why:["This is procedural abstraction: the calls depend only on the name, parameters, and result, and those did not change.","A call only uses the procedure's name and parameters, which stayed the same.","Changing a procedure's body does not require a new name.","The formula lives inside the procedure, and the parameters are still hero and monster."],answer:0},{id:"bi3-20",skill:"pc-proc",type:"mcq",difficulty:"easy",opens:"2027-02-12",stem:"The procedure larger is meant to return the larger of its two numbers.",code:`PROCEDURE larger(a, b)
{
  IF (<MISSING CONDITION>)
  {
    RETURN(a)
  }
  RETURN(b)
}`,question:"What can replace <MISSING CONDITION>?",choices:["a > b","a < b","b > a","a = b"],why:["When a is larger, RETURN(a) runs. Otherwise the procedure skips to RETURN(b).","This returns a when a is smaller, which gives the smaller number.","b > a is the same as a < b, so it returns the smaller number.","When the numbers differ, this skips to RETURN(b) even if a is larger."],answer:0},{id:"bi3-21",skill:"pc-proc",type:"mcq",difficulty:"difficult",opens:"2027-02-12",stem:"Consider the following code segment.",code:`PROCEDURE countAbove(nums, limit)
{
  count \u2190 0
  FOR EACH n IN nums
  {
    IF (n > limit)
    {
      count \u2190 count + 1
    }
  }
  RETURN(count)
}
DISPLAY(countAbove([4, 9, 2, 9, 3], countAbove([1, 8, 6], 2)))`,question:"What is displayed?",choices:["4","2","5","3"],why:["The inner call counts 8 and 6, so it returns 2. The outer call counts 4, 9, 9, and 3, which are above 2.","2 is the inner call's result. It becomes the limit for the outer call, which is what gets displayed.","The 2 in the outer list is not above the limit of 2, because > does not include equal values.","3 would be the limit if the inner call returned the length of [1, 8, 6]. It returns 2, so 3 is counted too."],answer:0},{id:"bi3-22",skill:"pc-proc",type:"mcq",difficulty:"moderate",opens:"2027-02-12",stem:"Consider the following code segment.",code:`PROCEDURE square(x)
{
  RETURN(x * x)
}
PROCEDURE sumSquares(a, b)
{
  RETURN(square(a) + square(b))
}
DISPLAY(sumSquares(2, 3) - square(2))`,question:"What is displayed?",choices:["9","13","21","17"],why:["sumSquares(2, 3) is 4 + 9, which is 13. Subtracting square(2), which is 4, leaves 9.","13 is sumSquares(2, 3) alone. The line also subtracts square(2).","21 is 25 minus 4. sumSquares squares each number and then adds, so it returns 13, not 25.","17 is 13 plus 4. The line subtracts square(2), so the result is 13 minus 4."],answer:0},{id:"bi3-23",skill:"pc-proc",type:"mcq",difficulty:"moderate",opens:"2027-02-12",stem:"Consider the following procedure.",code:`PROCEDURE lastMinusFirst(aList)
{
  RETURN(aList[LENGTH(aList)] - aList[1])
}`,question:"Which call makes the program end with an error?",choices:["lastMinusFirst([])","lastMinusFirst([5])","lastMinusFirst([3, 3])","lastMinusFirst([9, 1, 4])"],why:["An empty list has length 0, and there is no index 0 or 1, so the index is out of range.","For one item, LENGTH is 1, so both indexes are 1 and the result is 0.","Indexes 2 and 1 both exist, so the result is 3 minus 3, which is 0.","Indexes 3 and 1 exist, so the result is 4 minus 9, which is negative 5."],answer:0},{id:"bi3-24",skill:"pc-proc",type:"mcq",difficulty:"difficult",opens:"2027-02-12",stem:"Consider the following code segment.",code:`PROCEDURE firstOver(nums, target)
{
  FOR EACH n IN nums
  {
    IF (n > target)
    {
      RETURN(n)
    }
  }
  RETURN(-1)
}
DISPLAY(firstOver([3, 8, 5, 12], 4))
DISPLAY(firstOver([3, 8, 5, 12], 12))`,question:"What is displayed?",choices:["8 -1","12 -1","8 12","8 5 12 -1"],why:["RETURN ends the procedure at once, so the first call returns 8. No item is greater than 12, so the second returns -1.","The loop does not keep going after RETURN. The first value above 4 is 8.","12 is not greater than 12, so the second call reaches RETURN(-1).","RETURN stops the procedure, so the first call gives back only 8 and displays nothing itself."],answer:0},{id:"bi3-25",skill:"pc-loops",type:"mcq",difficulty:"easy",opens:"2027-02-02",stem:"Consider the following code segment.",code:`x \u2190 1
REPEAT 4 TIMES
{
  x \u2190 x * 2
}
DISPLAY(x)`,question:"What is displayed?",choices:["16","8","32","9"],why:["x doubles four times: 2, 4, 8, 16.","8 is three doublings. The loop runs 4 times.","32 is five doublings. The loop runs 4 times.","9 adds 2 four times. The loop multiplies by 2 each time."],answer:0},{id:"bi3-26",skill:"pc-loops",type:"mcq",difficulty:"moderate",opens:"2027-02-02",stem:"Consider the following code segment.",code:`n \u2190 80
steps \u2190 0
REPEAT UNTIL (n < 10)
{
  n \u2190 n / 2
  steps \u2190 steps + 1
}
DISPLAY(steps)
DISPLAY(n)`,question:"What is displayed?",choices:["4 5","3 10","5 2.5","4 10"],why:["n goes 40, 20, 10, 5. The test 10 < 10 is false, so the loop runs a fourth time, and then 5 < 10 stops it.","The loop does not stop at 10, because 10 < 10 is false.","The test is checked before each pass. Once n is 5, the loop stops, so it never reaches 2.5.","n is displayed after the fourth halving, so it is 5, not 10."],answer:0},{id:"bi3-27",skill:"pc-loops",type:"mcq",difficulty:"moderate",opens:"2027-02-02",stem:"Consider the following code segment, where start is set before the loop.",code:`k \u2190 start
REPEAT UNTIL (k = 10)
{
  k \u2190 k + 2
}`,question:"Which value of start makes the loop run forever?",choices:["1","0","4","10"],why:["From 1, k is always odd: 3, 5, 7, 9, 11, and so on. It skips 10, so the test is never true.","From 0, k goes 2, 4, 6, 8, 10, and the loop stops.","From 4, k goes 6, 8, 10, and the loop stops.","k = 10 is already true, so the loop body never runs."],answer:0},{id:"bi3-28",skill:"pc-loops",type:"mcq",difficulty:"moderate",opens:"2027-02-02",stem:"Consider the following code segment.",code:`count \u2190 0
n \u2190 1
REPEAT 10 TIMES
{
  IF (n MOD 3 = 0)
  {
    count \u2190 count + n
  }
  n \u2190 n + 1
}
DISPLAY(count)`,question:"What is displayed?",choices:["18","3","30","55"],why:["n runs from 1 to 10, and the multiples of 3 are 3, 6, and 9. The loop adds n, so count is 18.","3 is how many multiples there are. The loop adds n itself, not 1.","30 includes 12, but n only reaches 10 in ten passes.","55 is the sum of 1 to 10. The IF adds only multiples of 3."],answer:0},{id:"bi3-29",skill:"pc-loops",type:"mcq",difficulty:"moderate",opens:"2027-02-02",stem:"The code should display 1 2 3 4 5.",code:`i \u2190 0
REPEAT UNTIL (<MISSING CONDITION>)
{
  i \u2190 i + 1
  DISPLAY(i)
}`,question:"What can replace <MISSING CONDITION>?",choices:["i = 5","i > 5","i = 4","i < 5"],why:["The loop displays 1 through 5. After 5 is displayed, i = 5 is true and the loop stops.","i > 5 is false when i is 5, so the loop runs again and displays 6.","This stops after 4 is displayed, so 5 never appears.","0 < 5 is true before the first pass, so nothing is displayed."],answer:0},{id:"bi3-30",skill:"pc-loops",type:"mcq",difficulty:"difficult",opens:"2027-02-02",stem:"Consider the following code segment.",code:`count \u2190 0
REPEAT 3 TIMES
{
  REPEAT 4 TIMES
  {
    count \u2190 count + 1
  }
  count \u2190 count * 2
}
DISPLAY(count)`,question:"What is displayed?",choices:["56","24","12","96"],why:["Each outer pass adds 4 and then doubles: 0 to 8, 8 to 24, 24 to 56.","24 doubles only once, at the end. The doubling is inside the outer loop, so it runs three times.","12 counts the inner passes only. Each outer pass also doubles count.","96 is 12 times 8. The additions and doublings take turns, so the order matters."],answer:0},{id:"bi3-31",skill:"pc-loops",type:"mcq",difficulty:"difficult",opens:"2027-02-02",stem:"Consider the following code segment.",code:`n \u2190 4096
digits \u2190 0
REPEAT UNTIL (n < 1)
{
  n \u2190 (n - n MOD 10) / 10
  digits \u2190 digits + 1
}
DISPLAY(digits)`,question:"What is displayed?",choices:["4","3","5","19"],why:["Each pass drops the last digit: 409, 40, 4, 0. After four passes n < 1 is true.","After three passes n is 4, which is not less than 1, so one more pass runs.","Once n is 0 the loop stops, so there is no fifth pass.","19 is the sum of the digits. The loop adds 1 per digit, so it counts them."],answer:0},{id:"bi3-32",skill:"pc-loops",type:"mcq",difficulty:"easy",opens:"2027-02-02",stem:"Consider the following code segment.",code:`x \u2190 10
REPEAT UNTIL (x \u2264 0)
{
  DISPLAY(x)
  x \u2190 x - 3
}`,question:"What is displayed?",choices:["10 7 4 1","10 7 4 1 -2","7 4 1 -2","10 7 4"],why:["x is displayed before each subtraction. After 1 is displayed, x is negative 2, and the loop stops.","When x is negative 2, the test x \u2264 0 is true, so the loop stops before it is displayed.","DISPLAY comes before the subtraction, so 10 is shown first.","1 > 0, so the loop runs once more and displays 1."],answer:0},{id:"bi3-33",skill:"pc-lists",type:"mcq",difficulty:"easy",opens:"2027-02-03",stem:"Consider the following code segment.",code:`items \u2190 ["torch", "rope", "map", "key"]
DISPLAY(items[2])
DISPLAY(LENGTH(items))`,question:"What is displayed?",choices:["rope 4","map 4","rope 3","torch 4"],why:["Indexes start at 1, so items[2] is rope. The list has 4 items.","map is at index 3. AP lists start at index 1, not 0.","LENGTH counts the items, and there are 4.","torch is at index 1."],answer:0},{id:"bi3-34",skill:"pc-lists",type:"mcq",difficulty:"moderate",opens:"2027-02-03",stem:"Consider the following code segment.",code:`nums \u2190 [5, 8, 2]
APPEND(nums, 7)
INSERT(nums, 2, 4)
REMOVE(nums, 4)`,question:"What does nums contain after the code runs?",choices:["[5, 4, 8, 7]","[5, 8, 4, 7]","[5, 8, 2, 7]","[5, 8, 4, 2]"],why:["APPEND gives [5, 8, 2, 7]. INSERT puts 4 at index 2: [5, 4, 8, 2, 7]. REMOVE takes out index 4, which is 2.","INSERT places 4 at index 2, so it goes before 8, not after it.","REMOVE(nums, 4) removes the item at index 4. It does not look for the value 4.","This counts indexes from 0. AP lists start at index 1."],answer:0},{id:"bi3-35",skill:"pc-lists",type:"mcq",difficulty:"moderate",opens:"2027-02-03",stem:"Consider the following code segment.",code:`scores \u2190 [12, 7, 19, 4, 19]
best \u2190 scores[1]
where \u2190 1
i \u2190 1
FOR EACH s IN scores
{
  IF (s > best)
  {
    best \u2190 s
    where \u2190 i
  }
  i \u2190 i + 1
}
DISPLAY(where)`,question:"What is displayed?",choices:["3","5","19","2"],why:["The first 19 is at index 3. The second 19 is not greater than best, so where stays 3.","The test is s > best, so a tie does not replace the first 19.","19 is the value in best. The code displays where, the index.","This counts from 0. The first 19 is the third item, index 3."],answer:0},{id:"bi3-36",skill:"pc-lists",type:"mcq",difficulty:"difficult",opens:"2027-02-03",stem:"Consider the following code segment.",code:`vals \u2190 [3, 6, 9, 12]
i \u2190 LENGTH(vals)
REPEAT 4 TIMES
{
  DISPLAY(vals[i])
  i \u2190 i - 2
}`,question:"What happens when the code runs?",choices:["It displays 12 6, then an error ends it.","It displays 12 6 12 6 and then ends.","It displays 12 9 6 3 and then ends.","An error ends it before anything is displayed."],why:["i is 4, then 2, then 0. vals[0] is out of range, so the program ends after 12 and 6.","Indexes do not wrap around. Index 0 does not exist, so the program ends.","i goes down by 2 each pass, so index 3 and index 1 are skipped.","LENGTH(vals) is 4, and index 4 exists because indexes run from 1 to 4."],answer:0},{id:"bi3-37",skill:"pc-lists",type:"mcq",difficulty:"easy",opens:"2027-02-03",stem:"The code should add up only the even numbers in the list nums.",code:`total \u2190 0
FOR EACH n IN nums
{
  IF (<MISSING CONDITION>)
  {
    total \u2190 total + n
  }
}`,question:"What can replace <MISSING CONDITION>?",choices:["n MOD 2 = 0","nums MOD 2 = 0","n / 2 = 0","n MOD 2 = 1"],why:["An even number has a remainder of 0 when divided by 2, and n is the current item.","nums is the whole list. The test must use n, the item the loop is on.","n / 2 is 0 only when n is 0, so this misses every other even number.","A remainder of 1 means n is odd, so this adds the odd numbers."],answer:0},{id:"bi3-38",skill:"pc-lists",type:"mcq",difficulty:"difficult",opens:"2027-02-03",stem:"The code is meant to remove every 4 from the list.",code:`nums \u2190 [4, 4, 7, 4, 9]
i \u2190 1
REPEAT UNTIL (i > LENGTH(nums))
{
  IF (nums[i] = 4)
  {
    REMOVE(nums, i)
  }
  i \u2190 i + 1
}
DISPLAY(nums)`,question:"What is displayed?",choices:["[4, 7, 9]","[7, 9]","[4, 7, 4, 9]","[7, 4, 9]"],why:["Removing index 1 slides the second 4 into index 1, but i moves on to 2 and skips it. The third 4 is removed.","This is the goal, but after each REMOVE the next item slides back and i still goes up by 1.","The loop keeps going after the first removal, and the 4 at the old index 4 is removed.","The first 4 is removed and the third 4 is removed. The second 4 is the one that is skipped."],answer:0},{id:"bi3-39",skill:"pc-lists",type:"mcq",difficulty:"easy",opens:"2027-02-03",stem:"A game stores the names of its 30 monsters in one list, monsters, instead of in 30 separate variables.",question:"Which is a benefit of using the list?",choices:["One loop can process all the monsters, however many there are.","The names no longer take up any memory on the computer.","Each monster's name can be changed only once.","The program no longer needs any variables at all."],why:["A list is a data abstraction: the code works with one name, and a loop handles any number of items.","The names still use memory. The list only groups them under one name.","Items in a list can be changed as often as needed.","monsters is itself a variable, and loops still use variables."],answer:0},{id:"bi3-40",skill:"pc-lists",type:"mcq",difficulty:"moderate",opens:"2027-02-03",stem:"Consider the following code segment.",code:`temps \u2190 [72, 65, 80, 91, 68]
hot \u2190 []
FOR EACH t IN temps
{
  IF (t \u2265 80)
  {
    APPEND(hot, t)
  }
}
DISPLAY(LENGTH(hot))
DISPLAY(hot[1])`,question:"What is displayed?",choices:["2 80","1 91","2 91","2 72"],why:["80 and 91 pass the test, so hot is [80, 91]. Its length is 2 and its first item is 80.","\u2265 includes 80, so two temperatures are added.","APPEND adds to the end, so 80 goes in first and stays at index 1.","hot[1] is the first item of hot, not of temps."],answer:0},{id:"bi3-41",skill:"robot",type:"mcq",difficulty:"easy",opens:"2027-02-16",stem:T,code:`. . . G
. # . .
> . . .

MOVE_FORWARD()
MOVE_FORWARD()
ROTATE_LEFT()
MOVE_FORWARD()
MOVE_FORWARD()`,question:"Where does the robot end?",choices:["Row 1, column 3, facing up","Row 1, column 4, facing up","Row 1, column 3, facing right","Row 1, column 2, facing up"],why:["Two moves take the robot to row 3, column 3. ROTATE_LEFT turns it from right to up, and two moves reach row 1.","That is G. The robot moves right only twice, so it is in column 3.","ROTATE_LEFT turned the robot to face up, and nothing turns it back.","The starting square is column 1, and each MOVE_FORWARD adds one, so two moves reach column 3."],answer:0},{id:"bi3-42",skill:"robot",type:"mcq",difficulty:"moderate",opens:"2027-02-16",stem:T+" The grid is shown first, then three code segments.",code:`G . . . .
# # # # .
> . . . .

Segment I
REPEAT 4 TIMES { MOVE_FORWARD() }
ROTATE_LEFT()
REPEAT 2 TIMES { MOVE_FORWARD() }
ROTATE_LEFT()
REPEAT 4 TIMES { MOVE_FORWARD() }

Segment II
REPEAT 2 TIMES
{
  REPEAT UNTIL (NOT CAN_MOVE(forward)) { MOVE_FORWARD() }
  ROTATE_LEFT()
}
REPEAT 4 TIMES { MOVE_FORWARD() }

Segment III
REPEAT 4 TIMES { MOVE_FORWARD() }
ROTATE_RIGHT()
REPEAT 2 TIMES { MOVE_FORWARD() }
ROTATE_RIGHT()
REPEAT 4 TIMES { MOVE_FORWARD() }`,question:"Which segments move the robot to G?",choices:["I and II only","I only","II and III only","I, II, and III"],why:["I counts the moves along the bottom, up the right side, and across the top. II moves until blocked twice, which reaches the same corner, then moves 4 left.","II also works: the first inner loop stops at the right edge, and the second stops at the top edge.","III turns right at the corner, which faces down, so its next move goes off the grid.","III fails. After turning right at row 3, column 5, the robot faces off the bottom edge."],answer:0},{id:"bi3-43",skill:"robot",type:"mcq",difficulty:"moderate",opens:"2027-02-16",stem:T,code:`. . . # G
. # . . .
^ . . # .

REPEAT UNTIL (NOT CAN_MOVE(forward))
{
  MOVE_FORWARD()
}
ROTATE_RIGHT()
REPEAT UNTIL (NOT CAN_MOVE(forward))
{
  MOVE_FORWARD()
}`,question:"Where does the robot end?",choices:["Row 1, column 3, facing right","Row 1, column 5, facing right","Row 1, column 1, facing right","Row 1, column 4, facing right"],why:["The robot goes up to row 1, turns right, and moves until the blocked square in column 4 is ahead of it.","The blocked square in column 4 stops the second loop, so the robot never reaches G.","The second loop runs because the square to the right of row 1, column 1 is open.","Column 4 is blocked. CAN_MOVE(forward) is false there, so the robot stops before it."],answer:0},{id:"bi3-44",skill:"robot",type:"mcq",difficulty:"difficult",opens:"2027-02-16",stem:T,code:`# # # . G
# # . . #
# . . # #
> . # # #

REPEAT 3 TIMES
{
  MOVE_FORWARD()
  ROTATE_LEFT()
  MOVE_FORWARD()
  ROTATE_RIGHT()
}`,question:"The robot ends at row 1, column 4. Which change makes it end on G?",choices:["Add MOVE_FORWARD() after the loop.","Add MOVE_FORWARD() before the loop.","Swap ROTATE_LEFT() and ROTATE_RIGHT().","Remove ROTATE_RIGHT() from the loop."],why:["The loop leaves the robot one square left of G, facing right, so one more move lands on G.","The extra move puts the robot in column 2, so the loop's first move hits the blocked square in row 4, column 3, and the program ends.","The robot would turn right from facing right, which faces down, and the next move goes off the grid.","Without the right turn, the robot keeps facing up after the first pass and moves into a blocked square."],answer:0},{id:"bi3-45",skill:"robot",type:"mcq",difficulty:"easy",opens:"2027-02-16",stem:T,code:`. G .
. > .
. . .

REPEAT 3 TIMES
{
  ROTATE_LEFT()
}
MOVE_FORWARD()`,question:"Where does the robot end?",choices:["Below its start","On the square marked G","Left of its start","Right of its start"],why:["Three left turns from facing right go up, left, then down, so the move goes down one square.","One left turn would face up toward G. Three left turns face down.","Two left turns would face left. The third turn faces down.","Four left turns would bring the robot back to facing right."],answer:0},{id:"bi3-46",skill:"robot",type:"mcq",difficulty:"moderate",opens:"2027-02-16",stem:T,code:`. # .
. ^ #
. . .`,question:"Which expression is true?",choices:["CAN_MOVE(left) AND CAN_MOVE(backward)","CAN_MOVE(forward) OR CAN_MOVE(right)","NOT CAN_MOVE(backward)","CAN_MOVE(left) AND CAN_MOVE(right)"],why:["The robot faces up. Its left is row 2, column 1 and its back is row 3, column 2, and both are open.","Ahead (row 1, column 2) and to the right (row 2, column 3) are both blocked.","The square behind the robot is open, so CAN_MOVE(backward) is true and NOT makes it false.","The square to the robot's right is blocked, so the AND is false."],answer:0},{id:"bi3-47",skill:"robot",type:"mcq",difficulty:"moderate",opens:"2027-02-16",stem:T,code:`. . . . .
. # # # .
> . . . G

REPEAT UNTIL (<MISSING CONDITION>)
{
  MOVE_FORWARD()
}`,question:"What can replace <MISSING CONDITION> so that the robot stops on G?",choices:["NOT CAN_MOVE(forward)","CAN_MOVE(left)","NOT CAN_MOVE(left)","CAN_MOVE(forward)"],why:["The robot moves right until the edge of the grid is ahead, and that happens on G.","The square to the robot's left (above it) is open at the start, so the loop never runs.","After one move, the square above the robot is blocked, so it stops in column 2.","The robot can move forward at the start, so the loop stops before any move."],answer:0},{id:"bi3-48",skill:"robot",type:"mcq",difficulty:"difficult",opens:"2027-02-16",stem:T,code:`. . # . .
. # . . .
> . . # .

steps \u2190 0
REPEAT UNTIL (NOT CAN_MOVE(forward))
{
  MOVE_FORWARD()
  steps \u2190 steps + 1
  IF (CAN_MOVE(left))
  {
    ROTATE_LEFT()
  }
}
DISPLAY(steps)`,question:"What is displayed?",choices:["3","2","4","5"],why:["The robot moves to column 2, then column 3, where it turns up. It moves to row 2, column 3, and the blocked square above stops the loop.","At row 3, column 3 the robot turns up and can still move, so the loop runs a third time.","After the third move the square ahead, row 1, column 3, is blocked, so the loop ends.","The robot turns up at column 3 and never reaches the right side of the grid."],answer:0},{id:"bi3-49",skill:"algo-build",type:"mcq",difficulty:"easy",opens:"2027-02-08",stem:"A recipe app lists steps for a cook to follow.",question:"Which step is an example of selection?",choices:["If it sticks, add flour.","Knead the dough, then let it rest.","Stir until no lumps are left.","Set the oven timer to 25 minutes."],why:["Selection chooses whether to do a step based on a condition, here whether the dough sticks.","This is sequencing: two steps done in order.","This is iteration: stirring repeats until a condition is met.","This is a single step with no condition, part of sequencing."],answer:0},{id:"bi3-50",skill:"algo-build",type:"mcq",difficulty:"difficult",opens:"2027-02-08",stem:"n is a positive whole number. Consider the original code and three other segments.",code:`Original
total \u2190 0
i \u2190 1
REPEAT n TIMES
{
  total \u2190 total + i
  i \u2190 i + 1
}
DISPLAY(total)

Segment I
DISPLAY(n * (n + 1) / 2)

Segment II
total \u2190 0
i \u2190 n
REPEAT UNTIL (i = 0)
{
  total \u2190 total + i
  i \u2190 i - 1
}
DISPLAY(total)

Segment III
total \u2190 0
i \u2190 0
REPEAT n TIMES
{
  total \u2190 total + i
  i \u2190 i + 1
}
DISPLAY(total)`,question:"Which segments display the same value as the original for every positive n?",choices:["I and II only","I only","II and III only","I, II, and III"],why:["The original adds 1 through n. I uses the formula for that sum, and II adds the same numbers from n down to 1.","II adds n, n minus 1, and so on down to 1, which is the same sum in the other order.","III starts i at 0, so it adds 0 through n minus 1 and leaves out n.","III is not equivalent. For n = 3 it displays 3, while the original displays 6."],answer:0},{id:"bi3-51",skill:"algo-build",type:"mcq",difficulty:"moderate",opens:"2027-02-08",stem:"The procedure inRange should return true when n is from 10 to 20, including both 10 and 20.",code:`PROCEDURE inRange(n)
{
  RETURN(n > 10 AND n \u2264 20)
}`,question:"Which test shows that the procedure is wrong?",choices:["inRange(10)","inRange(20)","inRange(15)","inRange(21)"],why:["10 should give true, but 10 > 10 is false, so the procedure returns false.","20 > 10 and 20 \u2264 20 are both true, so it correctly returns true.","15 is inside the range, and the procedure correctly returns true.","21 \u2264 20 is false, so it correctly returns false."],answer:0},{id:"bi3-52",skill:"algo-build",type:"mcq",difficulty:"moderate",opens:"2027-02-08",stem:"A procedure sortUp(aList) returns a copy of aList in increasing order. A programmer combines it with indexing to find the second largest number in a list of different numbers.",code:`sorted \u2190 sortUp(nums)
DISPLAY(sorted[<MISSING INDEX>])`,question:"What can replace <MISSING INDEX>?",choices:["LENGTH(sorted) - 1","2","LENGTH(sorted)","LENGTH(sorted) - 2"],why:["In increasing order, the largest is last, at index LENGTH(sorted), so the second largest is one before it.","Index 2 holds the second smallest in an increasing list.","The last index holds the largest number, not the second largest.","This is two places before the end, the third largest."],answer:0},{id:"bi3-53",skill:"algo-build",type:"mcq",difficulty:"moderate",opens:"2027-02-08",stem:"The code is meant to display the largest number in the list nums.",code:`result \u2190 0
FOR EACH n IN nums
{
  IF (n > result)
  {
    result \u2190 n
  }
}
DISPLAY(result)`,question:"For which list does the code NOT display the largest number?",choices:["[-4, -9, -2]","[0, 3, 1]","[5, 5, 5]","[2, 9, 7]"],why:["No item is greater than 0, so result stays 0, which is not in the list. The largest is negative 2.","3 > 0, so result becomes 3, which is correct.","5 > 0, so result becomes 5. The later 5s are not greater, and 5 is correct.","result becomes 2, then 9, and 7 does not replace it. 9 is correct."],answer:0},{id:"bi3-54",skill:"algo-build",type:"mcq",difficulty:"easy",opens:"2027-02-08",stem:"Consider the following code segment.",code:`x \u2190 3
x \u2190 x * 4
x \u2190 x + 2`,question:"If the second and third lines trade places, what value does x end with?",choices:["20","14","5","12"],why:["In the new order, x becomes 3 + 2, which is 5, and then 5 * 4, which is 20.","14 is the result of the original order. Changing the order of steps can change the result.","5 is x after the first new step, but x is then multiplied by 4.","12 is x after the original second line. In the new order, adding comes first."],answer:0},{id:"bi3-55",skill:"algo-build",type:"mcq",difficulty:"difficult",opens:"2027-02-08",stem:"The code is meant to display the index of the first negative number in nums.",code:`i \u2190 1
REPEAT UNTIL (nums[i] < 0)
{
  i \u2190 i + 1
}
DISPLAY(i)`,question:"For which list does the program end with an error?",choices:["[3, 0, 8]","[-1, 2, 3]","[4, 5, -6]","[0, -2, -3]"],why:["No item is negative, so i reaches 4, and nums[4] is out of range.","nums[1] is negative, so the loop never runs and 1 is displayed.","The loop stops at index 3, so 3 is displayed.","The loop stops at index 2, the first negative, so 2 is displayed."],answer:0},{id:"bi3-56",skill:"algo-build",type:"mcq",difficulty:"moderate",opens:"2027-02-08",stem:"nums is a list of positive whole numbers.",code:`count \u2190 0
FOR EACH n IN nums
{
  IF (n MOD 2 = 1)
  {
    count \u2190 count + 1
  }
}
DISPLAY(LENGTH(nums) - count)`,question:"What does the code display?",choices:["How many even numbers are in nums","How many odd numbers are in nums","The sum of the even numbers in nums","How many numbers are in nums"],why:["count is the number of odd items, and subtracting it from the length leaves the number of even items.","count holds the odd count, but the code displays the length minus count.","The loop adds 1 for each match, not the number itself, so nothing is summed.","The length is reduced by count before it is displayed."],answer:0},{id:"bi3-57",skill:"algo-search",type:"mcq",difficulty:"easy",opens:"2027-02-12",question:"Binary search can be used on which list?",choices:["[3, 8, 11, 15, 22]","[3, 11, 8, 15, 22]","[22, 3, 15, 8, 11]","[8, 3, 11, 22, 15]"],why:["Binary search needs a sorted list, and this is the only one in order.","8 comes after 11, so the list is not sorted.","These numbers are in no order, so binary search could rule out the wrong half.","3 comes after 8, so the list is not sorted."],answer:0},{id:"bi3-58",skill:"algo-search",type:"mcq",difficulty:"moderate",opens:"2027-02-12",stem:"A sorted list holds 1,000 player names.",question:"At most how many names does a binary search look at to find a name or decide it is missing?",choices:["10","500","1,000","100"],why:["Each look cuts the remaining names about in half. Ten halvings take 1,000 down to 1.","500 is one halving. Binary search keeps halving after the first look.","1,000 is the worst case for a linear search, which checks every name.","100 is a tenth of the list. Halving shrinks the list much faster than that."],answer:0},{id:"bi3-59",skill:"algo-search",type:"mcq",difficulty:"moderate",opens:"2027-02-12",stem:"The procedure below does a linear search.",code:`PROCEDURE find(aList, target)
{
  i \u2190 1
  REPEAT UNTIL (i > LENGTH(aList))
  {
    IF (aList[i] = target)
    {
      RETURN(i)
    }
    i \u2190 i + 1
  }
  RETURN(-1)
}
L \u2190 [7, 3, 9, 3, 5]
a \u2190 find(L, 9)
b \u2190 find(L, 6)`,question:"In all, how many times is aList[i] = target tested during the two calls?",choices:["8","3","10","5"],why:["find(L, 9) tests 7, 3, and 9 and returns. find(L, 6) tests all 5 items and returns -1. 3 + 5 is 8.","3 counts only the first call. The second call also runs.","The first call stops at 9, the third item, so it does not test all 5.","5 counts only the second call, which finds nothing."],answer:0},{id:"bi3-60",skill:"algo-search",type:"mcq",difficulty:"moderate",opens:"2027-02-12",stem:"A binary search looks for 24 in the list below. Each step looks at the middle item of the part still being searched, using index (low + high) / 2 rounded down.",code:"[3, 6, 9, 12, 15, 18, 21, 24, 27]",question:"Which items does it look at, in order?",choices:["15, 21, 24","15, 24","15, 18, 21, 24","12, 21, 24"],why:["Index 5 holds 15. Then the upper half, indexes 6 to 9, has middle index 7, which is 21. Then index 8 holds 24.","After 15, the middle of indexes 6 to 9 is index 7, which is 21, not 24.","Binary search jumps to middles. It does not step through 18.","The middle of nine items is the fifth, 15, not 12."],answer:0},{id:"bi3-61",skill:"algo-search",type:"mcq",difficulty:"easy",opens:"2027-02-12",stem:"Four algorithms each take the number of steps shown for an input of size n.",question:"Which one runs in unreasonable time?",choices:["2\u207F steps","n\xB2 steps","n\xB3 steps","100n steps"],why:["2\u207F is exponential. Each added item doubles the steps, which is unreasonable time.","n\xB2 is a polynomial, which counts as reasonable time.","n\xB3 is a polynomial, which counts as reasonable time, even though it grows fast.","100n grows in a straight line, which is reasonable time."],answer:0},{id:"bi3-62",skill:"algo-search",type:"mcq",difficulty:"difficult",opens:"2027-02-12",stem:"A binary search on a sorted list of 4,000 names looks at no more than 12 names.",question:"If the list grows to 8,000 names, at most how many does it look at?",choices:["13","24","12","16"],why:["Doubling the list adds one halving step, so the most is 13.","24 doubles the steps. Binary search adds one step when the list doubles.","8,000 is more than 2\xB9\xB2 minus 1, which is 4,095, so 12 looks are not always enough.","16 adds four steps. One extra halving covers twice as many names."],answer:0},{id:"bi3-63",skill:"algo-search",type:"mcq",difficulty:"moderate",opens:"2027-02-12",question:"Which statement about searching is NOT true?",choices:["Binary search always checks fewer items.","Linear search works on a list that is not sorted.","Binary search only works on a sorted list.","Doubling a sorted list adds about one binary search step."],why:["This is false. If the target is first in the list, linear search finds it in one look, while binary search starts in the middle.","This is true. Linear search checks items one at a time, so order does not matter.","This is true. Binary search throws away half the list based on order.","This is true. One extra halving handles twice as many items."],answer:0},{id:"bi3-64",skill:"algo-search",type:"mcq",difficulty:"difficult",opens:"2027-02-12",stem:"Consider the following code segment, where n is a positive whole number.",code:`count \u2190 0
REPEAT n TIMES
{
  REPEAT n TIMES
  {
    count \u2190 count + 1
  }
}`,question:"When n is 20, what is count, and how does the run time grow?",choices:["400, which is reasonable time","400, which is unreasonable time","40, which is reasonable time","1,048,576, which is unreasonable"],why:["The inner loop runs 20 times for each of 20 outer passes, which is 400. n\xB2 steps is a polynomial, so it is reasonable.","400 is right, but n\xB2 is a polynomial. Only growth like 2\u207F or n! is unreasonable.","40 adds the loops. A loop inside a loop multiplies them.","1,048,576 is 2\xB2\u2070. These loops run n times n, not 2\u207F times."],answer:0},{id:"bi3-65",skill:"algo-hard",type:"mcq",difficulty:"easy",opens:"2027-02-18",stem:"A delivery app picks the nearest stop it has not visited yet, again and again, instead of comparing every possible route.",question:"This approach is an example of",choices:["a heuristic","an undecidable problem","a binary search","a decision problem"],why:["A heuristic is a shortcut that finds a good answer fast, though not always the best one.","The route problem can be solved by checking every route. It is slow, not undecidable.","Binary search finds a value in a sorted list. It does not plan routes.","The app finds a route. A decision problem asks for a yes or no answer."],answer:0},{id:"bi3-66",skill:"algo-hard",type:"mcq",difficulty:"moderate",opens:"2027-02-18",question:"Which of the following is a decision problem?",choices:["Can all 8 towns be toured in under 300 miles?","What is the shortest route through all 8 towns?","Which 3 items give the most value under 10 pounds?","What is the fewest number of coins that makes 87 cents?"],why:["A decision problem has a yes or no answer, and this question does.","This asks for the best route, so it is an optimization problem.","This asks for the best choice of items, so it is an optimization problem.","This asks for the smallest count, so it is an optimization problem."],answer:0},{id:"bi3-67",skill:"algo-hard",type:"mcq",difficulty:"moderate",opens:"2027-02-18",question:"Which is true of an undecidable problem?",choices:["No algorithm is correct on every input.","It takes a computer more than a year to solve.","It can be solved only by using a heuristic.","No input of the problem can ever be answered."],why:["Undecidable means no algorithm can always give a correct yes or no answer. Some inputs may still be answered.","Slow problems are a separate idea. Undecidable problems cannot be solved for all inputs at any speed.","A heuristic gives a good guess. It does not make an undecidable problem solvable.","Some inputs of an undecidable problem can be answered. The trouble is that no algorithm works for all of them."],answer:0},{id:"bi3-68",skill:"algo-hard",type:"mcq",difficulty:"moderate",opens:"2027-02-18",stem:"A brute-force algorithm finds the best route by checking every order in which a van can visit 10 shops after leaving the warehouse.",question:"How many orders does it check?",choices:["3,628,800","100","1,024","55"],why:["There are 10 choices for the first shop, 9 for the next, and so on: 10! is 3,628,800.","100 is 10 times 10. Each later shop has one fewer choice, and the choices multiply.","1,024 is 2\xB9\u2070, which counts yes or no choices, not orders.","55 is 1 + 2 + ... + 10. The choices multiply, they do not add."],answer:0},{id:"bi3-69",skill:"algo-hard",type:"mcq",difficulty:"easy",opens:"2027-02-18",question:"In which situation is a heuristic the best choice?",choices:["Finding the best schedule exactly would take years, and one is needed by morning.","A list of 20 names must be searched once for one name.","A program must add up 500 test scores exactly.","A sorted list of prices must be checked for one price."],why:["A heuristic trades the guaranteed best answer for a good answer in reasonable time.","A linear search of 20 names is fast and exact, so no shortcut is needed.","Adding 500 numbers is fast, and the exact total is required.","Binary search on a sorted list is already fast and exact."],answer:0},{id:"bi3-70",skill:"algo-hard",type:"mcq",difficulty:"difficult",opens:"2027-02-18",stem:"A student plans a program that reads any program and its input and reports whether that program will eventually stop.",question:"Which is true?",choices:["No program can do this correctly for every program and input.","It can be written, but it needs a very fast computer.","It works for every program as long as the input is small.","A heuristic version would be correct for every program."],why:["This is the halting problem, which is undecidable: no algorithm answers it correctly in every case.","Speed is not the issue. It has been proved that no algorithm can answer it in every case.","Small inputs do not help. A program can run forever even on a tiny input.","A heuristic may guess well, but it cannot be right in every case."],answer:0},{id:"bi3-71",skill:"algo-hard",type:"mcq",difficulty:"difficult",opens:"2027-02-18",stem:"The dungeon shop gives change in coins worth 1, 3, and 4 gold. Its algorithm always takes the largest coin that still fits.",question:"For 6 gold, how many coins does it give, and what is the fewest possible?",choices:["3 coins, and the fewest is 2","2 coins, and the fewest is 2","3 coins, and the fewest is 3","4 coins, and the fewest is 2"],why:["The shop takes 4, then 1, then 1, which is 3 coins. Two 3s also make 6, so taking the largest coin first is not always best.","Taking the largest coin first gives 4 + 1 + 1. The 2-coin answer, 3 + 3, starts with a smaller coin.","3 + 3 makes 6 with 2 coins, so 3 is not the fewest.","After the 4, only 2 gold is left, and two 1s finish it, so 3 coins are used."],answer:0},{id:"bi3-72",skill:"algo-hard",type:"mcq",difficulty:"moderate",opens:"2027-02-18",stem:"A school is making a seating chart. Problem A asks: can all 30 students be seated so that no two friends sit together? Problem B asks: which seating chart puts the fewest pairs of friends together?",question:"Which is true?",choices:["A is a decision problem and B is an optimization problem.","A is an optimization problem and B is a decision problem.","A and B are both decision problems.","A and B are both optimization problems."],why:["A has a yes or no answer. B asks for the best chart by some measure.","These are reversed. A yes or no question is a decision problem.","B asks for the best chart, not for yes or no.","A asks for yes or no, not for the best chart."],answer:0},{id:"bi3-73",skill:"sim",type:"mcq",difficulty:"easy",opens:"2027-02-18",code:"x \u2190 RANDOM(3, 8)",question:"Which values can x hold?",choices:["3, 4, 5, 6, 7, or 8","4, 5, 6, or 7","3, 4, 5, 6, or 7","Any number from 3 to 8, decimals too"],why:["RANDOM(a, b) gives a whole number from a to b, and both ends are included.","Both ends are included, so 3 and 8 are possible too.","The upper end is included, so 8 is possible.","RANDOM gives only whole numbers."],answer:0},{id:"bi3-74",skill:"sim",type:"mcq",difficulty:"difficult",opens:"2027-02-18",stem:"A board game rolls two six-sided dice and adds them.",question:"Which expression simulates the total?",choices:["RANDOM(1, 6) + RANDOM(1, 6)","RANDOM(2, 12)","2 * RANDOM(1, 6)","RANDOM(1, 12)"],why:["Each RANDOM(1, 6) is one die, so 7 comes up most often, as with real dice.","This makes every total from 2 to 12 equally likely, but with real dice 7 is six times as likely as 2.","This doubles one die, so only even totals appear.","Two dice can never total 1, and this makes all totals equally likely."],answer:0},{id:"bi3-75",skill:"sim",type:"mcq",difficulty:"easy",opens:"2027-02-18",stem:"In the dungeon crawler, a defeated monster drops a gem when the code below displays true.",code:"DISPLAY(RANDOM(1, 10) \u2264 3)",question:"What is the chance that a monster drops a gem?",choices:["30%","20%","33%","3%"],why:["3 of the 10 equally likely values (1, 2, and 3) make the test true, which is 30%.","\u2264 includes 3, so three values count, not two.","There are 10 values, not 9. 3 out of 10 is 30%.","3 is the number of winning values. Out of 10, that is 30%."],answer:0},{id:"bi3-76",skill:"sim",type:"mcq",difficulty:"moderate",opens:"2027-02-18",stem:"A city simulates traffic at one intersection. The model uses the average number of cars that arrive each minute and the timing of the light.",question:"Which is a reason the results might differ from real life?",choices:["The model leaves out events like crashes and road work.","A simulation can be run as many times as needed.","The model can change the light timing for free.","Computers can run the model faster than real time."],why:["A model simplifies the world, and what it leaves out can make its results differ from what really happens.","Running many times is a benefit of simulation. It does not explain a difference from real life.","Testing changes cheaply is a benefit. It does not make results less accurate.","Speed is a benefit. It does not change how well the model matches reality."],answer:0},{id:"bi3-77",skill:"sim",type:"mcq",difficulty:"difficult",opens:"2027-02-18",stem:"Consider the following code segment.",code:`a \u2190 RANDOM(1, 3)
b \u2190 RANDOM(1, 3)
IF (a = b)
{
  DISPLAY(a * 10)
}
ELSE
{
  DISPLAY(a + b)
}`,question:"Which value can NOT be displayed?",choices:["2","10","20","30"],why:["A sum of 2 needs a and b both to be 1, but equal values take the IF branch and display 10.","a = 1 and b = 1 are equal, so the IF displays 1 * 10, which is 10.","a = 2 and b = 2 are equal, so the IF displays 20.","a = 3 and b = 3 are equal, so the IF displays 30."],answer:0},{id:"bi3-78",skill:"sim",type:"mcq",difficulty:"easy",opens:"2027-02-18",stem:"Engineers want to know how a new bridge design holds up in a strong earthquake.",question:"Why would they use a computer simulation first?",choices:["It tests dangerous events safely.","It always gives the exact real-world result.","It removes the need for any real data.","It shows every detail of the real bridge."],why:["A simulation lets people study events that would be unsafe, slow, or expensive to create for real.","A simulation is a simplified model, so its results can differ from reality.","A good simulation is built and checked with real data.","A model leaves out details to stay simple, which is part of why it can be wrong."],answer:0},{id:"bi3-79",skill:"sim",type:"mcq",difficulty:"moderate",opens:"2027-02-18",stem:"A programmer finds a library procedure shuffle(aList). Its documentation says it returns a new list with the same items in a random order.",question:"Which is true?",choices:["The programmer can use it from the documentation alone.","The programmer must read its code before calling it.","The programmer must rewrite it to use it.","The library can only be used for simulations."],why:["A library is procedural abstraction: the documentation says what the procedure does, and that is enough to use it.","Documentation exists so that users do not need to read the code.","A library procedure is called as it is, without being rewritten.","Libraries hold procedures for many purposes, not only simulations."],answer:0},{id:"bi3-80",skill:"sim",type:"mcq",difficulty:"moderate",opens:"2027-02-18",stem:"The code simulates 100 coin flips.",code:`heads \u2190 0
REPEAT 100 TIMES
{
  IF (RANDOM(1, 2) = 1)
  {
    heads \u2190 heads + 1
  }
}
DISPLAY(heads)`,question:"Which is true about what is displayed?",choices:["It varies from run to run, and values near 50 are most common.","It is always 50, because heads and tails are equally likely.","It is always 0 or 100, because RANDOM is called once.","It is always 1 or 2, because RANDOM returns 1 or 2."],why:["RANDOM is called on each of the 100 passes, so the count changes between runs and clusters around 50.","Equal chances make 50 the most likely count, but each run is random, so other counts happen.","RANDOM is inside the loop, so it is called 100 times.","The code displays heads, a count of passes, not one RANDOM result."],answer:0}]};var Dn={items:[{id:"bi4-01",skill:"internet",type:"mcq",difficulty:"easy",opens:"2027-04-05",question:"Which statement best describes the relationship between the Internet and the World Wide Web?",choices:["The web is a service that uses the Internet","The Internet is one part of the World Wide Web","They are two names for the same network of computers","The web connects computers, and the Internet stores pages"],why:["The web is a system of linked pages, programs, and files. It is one of many services that run on the Internet.","It is the other way around. The Internet is the network, and the web is one service that uses it.","The Internet also carries email, video calls, and games that are not part of the web, so they are not the same thing.","The Internet is what connects the devices. The web is the pages and files reached across those connections."],answer:0},{id:"bi4-02",skill:"internet",type:"mcq",difficulty:"easy",opens:"2027-04-05",question:"Which of the following best describes a computer network?",choices:["Linked devices that can send and receive data","A single computer that runs more than one program at once","A program that stores web pages for many people to read","A group of computers that all share one power supply"],why:["A network is a group of computing devices linked so they can send data to and receive data from each other.","One computer running several programs is not a network. A network needs connected devices.","A program that stores pages is a server's software. The network is the connected devices themselves.","Sharing power does not make a network. The devices must be able to exchange data."],answer:0},{id:"bi4-03",skill:"internet",type:"mcq",difficulty:"moderate",opens:"2027-04-05",question:"Which of the following is true about bandwidth?",choices:["It is the most data that can be sent in a fixed amount of time","It is the time a single bit takes to travel to its destination","It is the total amount of data a device is able to store","It is the number of devices connected to the same network"],why:["Bandwidth is the maximum amount of data a connection can carry in a set time, usually measured in bits per second.","The time for a bit to travel from sender to receiver is latency, not bandwidth.","Storage is how much data a device can hold. Bandwidth is about how fast data can move.","The number of devices is the size of the network. Bandwidth is a rate of data."],answer:0},{id:"bi4-04",skill:"internet",type:"mcq",difficulty:"easy",opens:"2027-04-05",stem:"A student uploads a 600 megabit video over a connection with a bit rate of 40 megabits per second.",question:"About how long does the upload take?",choices:["15 seconds","120 seconds","640 seconds","24,000 seconds"],why:["Time is size divided by rate: 600 megabits \xF7 40 megabits per second = 15 seconds.","120 seconds multiplies by 8 as if the size were in bytes. Both numbers are already in megabits, so no conversion is needed.","Adding 600 and 40 does not give a time. Divide the size by the rate.","Multiplying 600 by 40 gives a much larger number than the time. Divide instead."],answer:0},{id:"bi4-05",skill:"internet",type:"mcq",difficulty:"difficult",opens:"2027-04-05",stem:"A game update is 2 gigabytes. A player's connection has a bit rate of 100 megabits per second. Use 1 gigabyte = 1,000 megabytes and 1 byte = 8 bits.",question:"About how long does the download take?",choices:["160 seconds","20 seconds","2.5 seconds","1,600 seconds"],why:["2 gigabytes is 2,000 megabytes, which is 16,000 megabits. 16,000 \xF7 100 = 160 seconds.","20 seconds treats 2,000 megabytes as 2,000 megabits. The size must be changed from bytes to bits first.","2.5 seconds divides 2,000 by 8 instead of multiplying. A byte holds 8 bits, so the bit count is larger.","1,600 seconds is ten times too large. 16,000 megabits \xF7 100 megabits per second is 160."],answer:0},{id:"bi4-06",skill:"internet",type:"mcq",difficulty:"moderate",opens:"2027-04-05",stem:"During a video call, each sentence a friend says reaches a student about two seconds after it is spoken, but the picture and sound are clear.",question:"Which measure of the connection best explains the delay?",choices:["High latency","High bandwidth","A large file size","A low number of devices"],why:["Latency is the time data takes to get from sender to receiver. A long delay with clear quality points to high latency.","High bandwidth means more data per second, which helps quality. It does not cause a delay.","A live call sends a stream of data, not one large file, and the clear quality shows the amount of data is not the problem.","Fewer devices on a network would not add a delay. The delay is the travel time of the data."],answer:0},{id:"bi4-07",skill:"internet",type:"mcq",difficulty:"difficult",opens:"2027-04-05",stem:"A 300 megabyte file is sent over two connections. Connection A has a bit rate of 50 megabits per second, and connection B has a bit rate of 20 megabits per second. Use 1 byte = 8 bits.",question:"How many more seconds does the transfer take on connection B than on connection A?",choices:["72 seconds","9 seconds","30 seconds","120 seconds"],why:["300 megabytes is 2,400 megabits. B takes 2,400 \xF7 20 = 120 seconds, A takes 2,400 \xF7 50 = 48 seconds, and 120 \u2212 48 = 72.","9 seconds leaves the size in megabytes: 15 \u2212 6. The size must be changed to megabits first.","30 is the difference between the two bit rates, not a time.","120 seconds is how long B takes. The question asks how much longer B is than A."],answer:0},{id:"bi4-08",skill:"ip-routing",type:"mcq",difficulty:"easy",opens:"2027-04-06",question:"What is the main purpose of an IP address?",choices:["To identify a device so data can be routed to it","To store the passwords a device uses to log in","To make the data on a device private and secure","To set how fast a device can send and receive"],why:["Each device on the Internet has an IP address, and routers use it to send data to the right place.","An IP address is a location label, not a place to keep passwords.","An IP address does not hide or protect data. Encryption does that.","Speed depends on bandwidth, not on the address."],answer:0},{id:"bi4-09",skill:"ip-routing",type:"mcq",difficulty:"moderate",opens:"2027-04-06",question:"Why is the Internet moving from IPv4 to IPv6?",choices:["IPv6 has enough addresses for many more devices","IPv6 sends each packet along a single fixed path","IPv6 addresses are shorter and easier to remember","IPv6 encrypts every message sent between devices"],why:["IPv4 uses 32 bits per address, about 4.3 billion addresses, which is not enough. IPv6 uses 128 bits, enough for far more devices.","Routing stays dynamic in IPv6. Packets can still take different paths.","IPv6 addresses are longer, 128 bits instead of 32.","The main change is the size of the address space, not encryption of every message."],answer:0},{id:"bi4-10",skill:"ip-routing",type:"mcq",difficulty:"difficult",opens:"2027-04-06",stem:"An IPv4 address is 32 bits long, and an IPv6 address is 128 bits long.",question:"How many times as many addresses does IPv6 allow as IPv4?",choices:["2\u2079\u2076 times as many","4 times as many","96 times as many","2\u2074 times as many"],why:["n bits give 2\u207F addresses. 2\xB9\xB2\u2078 \xF7 2\xB3\xB2 = 2\u2079\u2076, because each added bit doubles the count.","128 is 4 times 32, but each extra bit doubles the number of addresses, so the count grows far more than 4 times.","96 is the number of extra bits. Each one doubles the count, so the factor is 2\u2079\u2076, not 96.","2\u2074 is 16, which is far too small. The 96 extra bits multiply the count by 2\u2079\u2076."],answer:0},{id:"bi4-11",skill:"ip-routing",type:"mcq",difficulty:"moderate",opens:"2027-04-06",question:"Which of the following is true about routing on the Internet?",choices:["Packets of one message may travel different paths","Every path is chosen before the message is sent","All data travels through one central router","A message stops if its first path is busy"],why:["Routing is dynamic. Routers choose a path for each packet as it travels, so packets from one message can take different routes.","Paths are not fixed in advance. Routers decide as packets move, based on current conditions.","The Internet has no single central router. Data passes through many routers along many possible paths.","When a path is busy or down, routers send the data another way."],answer:0},{id:"bi4-12",skill:"ip-routing",type:"mcq",difficulty:"difficult",opens:"2027-04-06",stem:"A small network has these direct connections between devices A through F.",code:`A-B   A-C   A-D
B-E   C-E   C-F
D-F   E-F`,question:"What is the fewest number of connections that must fail before A can no longer reach F?",choices:["3","1","2","4"],why:["The paths A-B-E-F, A-C-F, and A-D-F share no connection, so one failure is needed on each. Cutting A-B, A-C, and A-D does it.","No single connection is on every path from A to F. For example, if C-F fails, A-D-F still works.","Any two failures leave one of A's links and a path from it to F. For example, if A-B and A-C fail, A-D-F still works.","Three failures are enough: cutting A-B, A-C, and A-D leaves A with no connections at all."],answer:0},{id:"bi4-13",skill:"ip-routing",type:"mcq",difficulty:"moderate",opens:"2027-04-06",stem:"A network has these direct connections between devices P through U.",code:`P-Q   P-R   Q-R
R-S   S-T   S-U
T-U`,question:"Which single connection, if it failed, would stop P from reaching U?",choices:["R-S","P-Q","S-T","Q-R"],why:["Every path from P to U passes through R-S. Without it, P, Q, and R are cut off from S, T, and U.","If P-Q fails, P can still go P-R-S-U.","If S-T fails, the path P-R-S-U still works.","If Q-R fails, P still reaches R directly and goes on through S to U."],answer:0},{id:"bi4-14",skill:"ip-routing",type:"mcq",difficulty:"moderate",opens:"2027-04-06",question:"A school adds extra connections between its routers. Which statement about this change is true?",choices:["It costs more but lets the network keep working if one link fails","It costs nothing extra and makes the network immune to all failures","It slows the network because data must use every connection at once","It has no effect, since data can only ever use the shortest path"],why:["Redundancy adds cost but makes the network fault tolerant: when one connection fails, data can go another way.","Extra connections cost money to add and maintain, and no network is safe from every failure.","Data uses one path at a time. Extra connections give more options, not more required stops.","Routing is dynamic, so data can take a longer path when the shortest one is down."],answer:0},{id:"bi4-15",skill:"packets-web",type:"mcq",difficulty:"easy",opens:"2027-04-06",question:"Besides part of the data, what does a packet carry?",choices:["Metadata, such as where it is going","A full copy of the whole message","The password of the person sending it","The path it must follow to arrive"],why:["A packet holds a chunk of data plus metadata such as the source, the destination, and its place in the order, so it can be routed and reassembled.","Each packet carries only part of the message. That is why a message is split into many packets.","Packets do not carry the sender's password. The metadata is about routing and order.","The path is not fixed in the packet. Routers choose it along the way."],answer:0},{id:"bi4-16",skill:"packets-web",type:"mcq",difficulty:"moderate",opens:"2027-04-06",stem:"The packets of an email arrive at the receiver in the order 3, 1, 4, 2.",question:"Which of the following is true?",choices:["The receiver reorders them using their metadata","The email is lost and the sender must write it again","The packets must have all taken the same path to arrive","The receiver displays the email in the order 3, 1, 4, 2"],why:["Packets can arrive out of order. Each one carries its position, so TCP on the receiving end reassembles the message.","Arriving out of order is normal and does not lose the message.","Out of order arrival suggests the packets took different paths, some faster than others.","The packets are reassembled in the right order before the email is shown."],answer:0},{id:"bi4-17",skill:"packets-web",type:"mcq",difficulty:"moderate",opens:"2027-04-06",stem:"An online version of the dungeon crawler sends each player's position many times a second. A late position is useless because a newer one arrives right after it.",question:"Which protocol fits this data best, and why?",choices:["UDP, since it is faster and does not resend lost packets","TCP, since it resends any lost packet until it arrives","DNS, since it turns each position into an IP address","HTTP, since it stores each position as a web page"],why:["UDP sends packets without checking that they arrive, so it is faster. A lost position is fine because a newer one follows.","Resending an old position wastes time when a newer one is already on the way. TCP's reliability adds delay here.","DNS looks up the IP address for a domain name. It does not carry game data.","HTTP is for requesting web pages and files, not for fast streams of game updates."],answer:0},{id:"bi4-18",skill:"packets-web",type:"mcq",difficulty:"easy",opens:"2027-04-06",question:"What does the Domain Name System (DNS) do?",choices:["It finds the IP address for a name like example.com","It splits a web page into packets before sending it","It encrypts the data a browser sends to a website","It decides which websites a person is allowed to visit"],why:["DNS translates domain names, which are easy for people to remember, into the IP addresses computers use.","Splitting data into packets is done by protocols such as TCP, not DNS.","Encryption is done by other protocols. DNS only looks up addresses.","DNS does not grant or block permission. It answers which IP address goes with a name."],answer:0},{id:"bi4-19",skill:"packets-web",type:"mcq",difficulty:"moderate",opens:"2027-04-06",question:"Which of the following is true about HTTP?",choices:["Browsers use it to request and receive web pages","It finds the IP address that matches a domain name","It moves packets between routers on the Internet","It is the network of cables that links all devices"],why:["HTTP is the protocol of the World Wide Web. A browser sends an HTTP request, and the server sends the page back.","Looking up the IP address for a name is the job of DNS.","Addressing and routing packets is the job of IP.","HTTP is a set of rules, not physical cables."],answer:0},{id:"bi4-20",skill:"packets-web",type:"mcq",difficulty:"difficult",opens:"2027-04-06",stem:"A photo is sent as 8 packets, and packet 5 is lost along the way.",question:"What happens if the photo is sent with TCP rather than UDP?",choices:["The receiver notices the gap and packet 5 is sent again","Packet 5 is skipped and the photo arrives with a gap","All 8 packets are sent again from the very beginning","The receiver rebuilds packet 5 from the other packets"],why:["TCP numbers the packets and checks that all arrive. When packet 5 is missing, it is requested and resent.","Skipping a lost packet is what UDP does. TCP makes sure every packet arrives.","TCP resends only what was lost, not every packet.","Other packets do not hold the data in packet 5. TCP gets a new copy from the sender."],answer:0},{id:"bi4-21",skill:"packets-web",type:"mcq",difficulty:"difficult",opens:"2027-04-06",stem:"A student types a web address into a browser that has never visited that site.",question:"Which order of steps is correct?",choices:["DNS lookup, HTTP request, page sent back in packets","HTTP request, DNS lookup, page sent back in packets","Page sent back in packets, DNS lookup, HTTP request","DNS lookup, page sent back in packets, HTTP request"],why:["The browser needs the server's IP address before it can send a request, so DNS comes first. The server then answers the HTTP request with packets.","An HTTP request cannot be sent until the browser knows the server's IP address, which DNS provides.","The server cannot send the page before anyone has asked for it.","The server sends the page only after it receives the HTTP request."],answer:0},{id:"bi4-22",skill:"protocols",type:"mcq",difficulty:"easy",opens:"2027-04-06",question:"What is a protocol?",choices:["An agreed set of rules for how devices communicate","A physical cable that joins two routers together","A program that blocks viruses from reaching a device","A list of the IP addresses of every device online"],why:["A protocol is a set of rules that all sides follow so that data sent by one device is understood by another.","Cables carry signals, but the rules about what the signals mean are the protocol.","Blocking viruses is the job of security software, not the definition of a protocol.","A list of addresses is data. A protocol is a set of rules."],answer:0},{id:"bi4-23",skill:"protocols",type:"mcq",difficulty:"moderate",opens:"2027-04-06",question:"Why does the Internet use open protocols?",choices:["Any maker can build devices that work with all others","Only one company can sell devices that connect online","Each device maker can keep its own private set of rules","Data sent with open protocols cannot be read by anyone"],why:["Open protocols are published and free to use, so devices from any company can talk to each other. This helped the Internet grow.","Open protocols do the opposite. Anyone can build a device that follows them.","Private rules would stop devices from different makers from understanding each other.","Open means the rules are public. It says nothing about hiding the data, which is what encryption does."],answer:0},{id:"bi4-24",skill:"protocols",type:"mcq",difficulty:"moderate",opens:"2027-04-06",question:"Which statement about how Internet protocols work together is true?",choices:["HTTP relies on TCP and IP to carry its messages","IP relies on HTTP to send packets between routers","TCP and HTTP are two names for one protocol","Each protocol works alone without the others"],why:["Protocols are layered. HTTP handles the web request, TCP makes the delivery reliable, and IP addresses and routes the packets.","IP sits below HTTP. It carries packets for HTTP and many other protocols, not the other way around.","TCP handles reliable delivery of packets, and HTTP handles web requests. They are separate protocols.","Each protocol depends on the ones below it. HTTP alone could not get a message across the network."],answer:0},{id:"bi4-25",skill:"protocols",type:"mcq",difficulty:"difficult",opens:"2027-04-06",question:"The Internet was designed to be scalable. Which feature of its design best supports this?",choices:["New networks join by following the same open protocols","Every new device must be approved by one central computer","Each packet must travel through every router on the network","The number of IP addresses is fixed when a network is built"],why:["Scalability is the ability to grow to meet demand. Because anyone can connect by following public protocols, the Internet grows without a central bottleneck.","A single approving computer would limit growth and be a point of failure.","Sending every packet through every router would slow the network as it grew, the opposite of scalable.","A fixed number of addresses limits growth. That limit is why IPv6 was introduced."],answer:0},{id:"bi4-26",skill:"protocols",type:"mcq",difficulty:"moderate",opens:"2027-04-06",question:"Which of the following is NOT true about the Internet?",choices:["One company owns and controls it","It is a network of many networks","Its protocols are open to anyone","Devices of many types connect to it"],why:["No single company owns the Internet. It is made of many networks run by many groups that follow shared protocols.","This is true. The Internet links many separate networks together.","This is true. Its protocols are public, so anyone can use them.","This is true. Phones, laptops, sensors, and servers all connect through the same protocols."],answer:0},{id:"bi4-27",skill:"protocols",type:"mcq",difficulty:"difficult",opens:"2027-04-06",stem:"A company sells smart lights that talk to their app using a secret protocol that only the company knows.",question:"What is the most likely result?",choices:["Other makers' devices cannot work with the lights","The lights will reach Internet sites more quickly","Any other app can control the lights with no changes","The lights will no longer need an IP address to work"],why:["A closed protocol is not shared, so other companies cannot build devices or apps that follow it.","Keeping a protocol secret does not make data travel faster.","Other apps do not know the secret rules, so they cannot talk to the lights.","The lights still need IP addresses to send data over a network. The secret protocol is about their own messages."],answer:0},{id:"bi4-28",skill:"protocols",type:"mcq",difficulty:"moderate",opens:"2027-04-06",question:"Which protocol is responsible for addressing packets and sending them toward their destination?",choices:["IP","DNS","HTTP","TCP"],why:["The Internet Protocol gives each packet a source and destination address and moves it from router to router.","DNS finds the IP address for a domain name, but it does not move packets.","HTTP requests and sends web pages. It relies on IP to move the packets.","TCP makes sure all packets arrive and puts them in order. IP handles addressing and routing."],answer:0},{id:"bi4-29",skill:"parallel",type:"mcq",difficulty:"easy",opens:"2027-04-08",question:"Which statement describes parallel computing?",choices:["A program is split into parts that run at the same time","A program runs its steps one at a time, in order","A program runs on one computer with one processor","A program is run twice to check that both results match"],why:["In parallel computing, parts of a program run at the same time, often on several processors.","Running one step at a time in order is sequential computing.","One processor working alone runs steps sequentially.","Running a program twice is a way to test it, not parallel computing."],answer:0},{id:"bi4-30",skill:"parallel",type:"mcq",difficulty:"moderate",opens:"2027-04-08",stem:"Four independent tasks take 30, 40, 50, and 20 seconds. Two processors run them, and each task runs on one processor from start to finish.",question:"What is the shortest time in which all four tasks can finish?",choices:["70 seconds","50 seconds","35 seconds","140 seconds"],why:["The best split is 50 + 20 on one processor and 40 + 30 on the other. Both finish at 70 seconds.","50 seconds is the longest single task, but the other three tasks cannot all fit on the second processor in 50 seconds.","35 seconds is 140 \xF7 4. With two processors, the best possible is half of 140, which is 70.","140 seconds is the time if one processor runs all four tasks in order."],answer:0},{id:"bi4-31",skill:"parallel",type:"mcq",difficulty:"difficult",opens:"2027-04-08",stem:"Five independent tasks are split between two processors. Processor 1 runs tasks of 45 and 25 seconds. Processor 2 runs tasks of 30, 20, and 10 seconds.",question:"What is the speedup compared with running all five tasks on one processor?",choices:["About 1.86","About 2.17","Exactly 2.00","About 0.54"],why:["Sequential time is 130 seconds. The parallel time is set by the slower processor, 70 seconds. 130 \xF7 70 \u2248 1.86.","2.17 is 130 \xF7 60, which uses the faster processor. All work is done only when the slower one, at 70 seconds, finishes.","A speedup of 2 needs both processors to finish at the same time. Here one finishes at 70 seconds and the other at 60.","0.54 is 70 \xF7 130, the ratio upside down. Speedup is sequential time divided by parallel time."],answer:0},{id:"bi4-32",skill:"parallel",type:"mcq",difficulty:"moderate",opens:"2027-04-08",question:"Which of the following is true about adding processors to a parallel solution?",choices:["The speedup is limited by any part that must run in order","Each new processor cuts the total time in half again","The speedup always equals the number of processors","Adding processors never changes how long a program takes"],why:["Steps that must run one after another cannot be shared out, so they set a limit on how much more processors help.","Time does not keep halving. Sequential parts and the slowest task limit the gains.","Speedup equal to the number of processors happens only when all work can be split evenly, which is rare.","Adding processors often helps, until the parts that cannot be split are what is left."],answer:0},{id:"bi4-33",skill:"parallel",type:"mcq",difficulty:"moderate",opens:"2027-04-08",stem:"A research project needs to analyze more data than any one computer can store, so it splits the data across thousands of volunteers' computers.",question:"Which kind of computing is this?",choices:["Distributed computing","Sequential computing","Single processor computing","Offline computing"],why:["Distributed computing uses many separate computers to run a program. It handles problems too large in storage or time for one machine.","Sequential computing runs steps one at a time on one machine, which could not hold this much data.","A single processor could not store or process data that is too big for one computer.","The volunteers' computers share work over a network, so the project depends on being connected."],answer:0},{id:"bi4-34",skill:"parallel",type:"mcq",difficulty:"difficult",opens:"2027-04-08",stem:"A program first runs a 20 second setup step that must finish before anything else starts. It then runs three independent tasks of 30, 40, and 25 seconds, each on its own processor.",question:"How long does the parallel solution take?",choices:["60 seconds","40 seconds","115 seconds","95 seconds"],why:["The setup takes 20 seconds, then the three tasks run together and finish when the longest, 40 seconds, is done. 20 + 40 = 60.","40 seconds leaves out the setup, which must run before the tasks begin.","115 seconds is the sequential time, with every step run one after another.","95 seconds is the three tasks run in order. They run at the same time, so only the longest counts."],answer:0},{id:"bi4-35",skill:"parallel",type:"mcq",difficulty:"easy",opens:"2027-04-08",stem:"A photo filter takes 120 seconds on one processor and 48 seconds with a parallel solution.",question:"What is the speedup?",choices:["2.5","72","0.4","168"],why:["Speedup is sequential time divided by parallel time: 120 \xF7 48 = 2.5.","72 is the number of seconds saved, 120 \u2212 48, not the speedup.","0.4 is 48 \xF7 120, the ratio upside down.","168 is the two times added together, which does not measure speedup."],answer:0}]};var _n={items:[{id:"bi5-01",skill:"innovations",type:"mcq",difficulty:"easy",opens:"2027-04-14",stem:"A fitness app awards badges for long daily step streaks. Months after launch, some users report walking alone late at night in unsafe areas so they do not lose a streak.",question:"This outcome is best described as which of the following?",choices:["An unintended harmful effect","A planned feature of the app's design","An intended benefit of the badges","A security flaw that exposes user data"],why:["The badges were meant to encourage exercise. Pushing people into unsafe walks was not the goal, and it causes harm.","Nothing in the design asks users to walk at night in unsafe places. The behavior came from how users reacted to the streaks.","The intended benefit is more exercise. Risky night walks are a cost, not a benefit.","No data was stolen or exposed. The harm is to users' physical safety, not their data."],answer:0},{id:"bi5-02",skill:"innovations",type:"mcq",difficulty:"moderate",opens:"2027-04-14",question:"Which of the following is true about the effects of a computing innovation?",choices:["One effect can help one group and harm another","Its effects are fixed by the purpose it was built for","Harmful effects appear only when people misuse it on purpose","Developers can always predict its effects before release"],why:["An effect is often beneficial for some people and harmful for others. Online shopping helps buyers and can hurt local stores.","People use innovations in ways the creators never planned, so the purpose does not limit the effects.","Harm can come from ordinary, intended use. Many harmful effects are unintended, not deliberate misuse.","Developers should consider likely effects, but many effects show up only after many people use the innovation."],answer:0},{id:"bi5-03",skill:"innovations",type:"mcq",difficulty:"moderate",opens:"2027-04-14",stem:"A student team publishes its C# dungeon crawler with a level editor, and players share their levels online. Some players start giving their levels offensive names.",question:"Which action best reduces this harmful effect while keeping the benefit of shared levels?",choices:["Let players report and hide offensive levels","Remove the level editor from the game entirely","Let only the student team create any new levels","Charge players a fee each time they share a level"],why:["Reporting targets the offensive levels and leaves sharing open for everyone else, so the benefit stays.","This stops the harm but also removes the benefit of player-made levels.","This also ends player sharing, which is the benefit the team wants to keep.","A fee does not stop offensive names, and it shuts out players who cannot pay."],answer:0},{id:"bi5-04",skill:"innovations",type:"mcq",difficulty:"easy",opens:"2027-04-14",stem:"Fourteen students write one shared lab report in an online document editor that saves every change.",question:"Which benefit does this collaboration tool give the students?",choices:["Everyone edits one copy at once from anywhere","No one outside the class can ever see the report","The editor checks that every fact in it is true","Students can edit it with no Internet connection"],why:["An online editor keeps one shared copy, so students in different places can work on it at the same time.","Sharing settings control who sees a document. Being online does not by itself make it private.","An editor stores and shows text. It does not check whether facts are correct.","An online editor needs a connection to sync changes among the students."],answer:0},{id:"bi5-05",skill:"innovations",type:"mcq",difficulty:"moderate",opens:"2027-04-14",stem:"A clinic moves its patient records from paper folders to an online records system.",question:"Which of the following is NOT a likely effect of this change?",choices:["Records can no longer be lost or exposed","Doctors in other buildings can read a chart at once","A network outage can delay access to records","One data breach could expose many records at a time"],why:["Digital records can still be deleted by mistake or stolen in an attack, so this claim is false.","This is a likely benefit: an online chart can be opened from any connected building.","This is a likely harm: staff depend on the network to reach the records.","This is a likely harm: stored together, many records can be taken in one attack."],answer:0},{id:"bi5-06",skill:"innovations",type:"mcq",difficulty:"difficult",opens:"2027-04-14",stem:"Engineers build a homework-planner app for teens but test it only with adult volunteers. After release, its late-night reminders keep many teens awake past midnight.",question:"Which statement best describes the engineers' responsibility?",choices:["They should have tested how teens would use it","They answer only for effects in their design goals","They have no role once users choose how to use it","They need to fix only effects that break a law"],why:["Responsible developers consider how their actual users may be affected. Testing with teens could have revealed the problem.","Effects outside the design goals still matter. Developers are expected to consider unintended effects too.","The reminders come from the app's design, so the engineers share responsibility for the effect.","Harmful effects matter even when no law is broken. Losing sleep is a real harm."],answer:0},{id:"bi5-07",skill:"innovations",type:"mcq",difficulty:"difficult",opens:"2027-04-14",stem:"A navigation app routes drivers around traffic jams. Soon, quiet residential streets near a highway fill with cut-through traffic every rush hour.",question:"Which statement best explains why this effect was hard to foresee?",choices:["It came from many users following the same advice","The app had a bug that sent drivers the wrong way","Residents asked the app to send traffic down their street","The app's map was missing the highway near the streets"],why:["Each single route was reasonable. The effect appeared only when thousands of drivers got the same shortcut at once.","The app worked as designed: the side streets really were faster for each driver.","Residents were harmed by the traffic, so they had no reason to ask for it.","The app knew the highway was jammed. That is why it chose the side streets."],answer:0},{id:"bi5-08",skill:"crowd",type:"mcq",difficulty:"easy",opens:"2027-04-14",stem:"A bird-watching group asks thousands of volunteers to log the birds they see in their yards through an app. Scientists use the logs to track migration.",question:"This is an example of which of the following?",choices:["Citizen science","Crowdfunding","Pair programming","Open access publishing"],why:["Citizen science is research in which members of the public collect data, often with their own devices.","Crowdfunding collects money from many people. The volunteers here give observations, not money.","Pair programming is two programmers sharing one task. No code is being written here.","Open access is a way of publishing research so anyone can read it free. Collecting data is a different step."],answer:0},{id:"bi5-09",skill:"crowd",type:"mcq",difficulty:"easy",opens:"2027-04-14",stem:"A student team wants to bring its dungeon crawler to a game console but cannot pay for the developer kit. The team posts a video and asks many people online for small pledges.",question:"Which term describes this?",choices:["Crowdfunding","Citizen science","Open source licensing","Distributed computing"],why:["Crowdfunding raises money through small contributions from many people over the Internet.","Citizen science asks the public to collect data for research, not to give money.","An open source license shares code. It does not raise money.","Distributed computing splits a computation across many computers. The team needs money, not processing power."],answer:0},{id:"bi5-10",skill:"crowd",type:"mcq",difficulty:"moderate",opens:"2027-04-14",stem:"A research lab lets volunteers install a program that runs protein-folding simulations on their home computers while the computers are idle.",question:"Which is the main benefit to the lab?",choices:["Computing power it could not afford alone","Each volunteer's computer runs the whole job faster","Volunteers' data stays more private than on a server","The lab no longer needs to check returned results"],why:["Thousands of idle home computers add up to more processing than the lab could buy, at almost no cost.","Each computer runs only a small piece. The speed comes from many computers working at once.","Privacy is not the purpose here. The program uses the volunteers' processors, not their personal data.","Results from unknown computers can be wrong, so labs still check them, often by sending the same piece to two volunteers."],answer:0},{id:"bi5-11",skill:"crowd",type:"mcq",difficulty:"moderate",opens:"2027-04-14",stem:"A city places noise sensors on streetlights. Each sensor reports the sound level every minute to a public online map.",question:"Which of the following is a possible harmful effect of this sensor network?",choices:["Residents may worry their talks are recorded","Planners get data on the loudest corners","Walkers can choose quieter routes at night","Researchers can study noise and sleep"],why:["Sensors in public places can make people feel watched, even when they record only sound levels.","This is a benefit: the city can act on where noise is worst.","This is a benefit: the public map helps residents plan.","This is a benefit: the data supports research on health."],answer:0},{id:"bi5-12",skill:"crowd",type:"mcq",difficulty:"difficult",opens:"2027-04-14",stem:"A traffic app shows road hazards that drivers report while they drive.",question:"Which is the biggest risk in relying on these crowdsourced reports?",choices:["Some reports may be false or mistaken","There will be too few reports to use","Drivers cannot send reports from phones","The reports cannot be shown on a map"],why:["Anyone can submit a report, so some are wrong or even made up on purpose. Apps often wait for several matching reports.","A popular app gets many reports. Large numbers are the strength of crowdsourcing.","The scenario says drivers report from the app, which runs on phones.","Reports with locations are easy to place on a map. That is how the app shows them."],answer:0},{id:"bi5-13",skill:"crowd",type:"mcq",difficulty:"moderate",opens:"2027-04-14",question:"Which of the following is true about crowdsourcing?",choices:["It gathers input from many people online","It needs every contributor to be an expert","It works only for money, not for data","It requires contributors in one place"],why:["Crowdsourcing gets information, ideas, or work from a large number of people over the Internet.","Most crowdsourcing relies on ordinary people. Many small, simple contributions add up.","Crowdfunding is the money form. Crowdsourcing also collects data, ideas, and labor.","The Internet lets contributors take part from anywhere in the world."],answer:0},{id:"bi5-14",skill:"crowd",type:"mcq",difficulty:"difficult",opens:"2027-04-14",stem:"A science project asks students at schools across the country to measure daily rainfall and upload it for a climate study.",question:"Which design choice most improves the quality of the combined data?",choices:["The same gauge and steps at every site","Each student picks a tool and a time","Data only from the school with most rain","Weekly estimates of rainfall from memory"],why:["When every site measures the same way, differences in the data reflect the weather, not the method.","Different tools and times make the readings hard to compare, so the combined data is less reliable.","One school cannot represent the country. The value of the project is its many locations.","Memory is less accurate than a daily reading, so the data would be less reliable."],answer:0},{id:"bi5-15",skill:"divide",type:"mcq",difficulty:"easy",opens:"2027-04-14",question:"The digital divide refers to which of the following?",choices:["Unequal access to computers and the Internet","The split between hardware and software jobs","The gap between old and new versions of an app","The difference between analog and digital data"],why:["The digital divide is the gap between people who have access to computing devices and the Internet and people who do not.","Hardware and software are both parts of computing. The divide is about who has access, not job types.","App versions are not the issue. The divide is about people's access to technology.","Analog and digital data is a Big Idea 2 topic. The divide is about unequal access."],answer:0},{id:"bi5-16",skill:"divide",type:"mcq",difficulty:"moderate",opens:"2027-04-14",stem:"A rural county has fiber Internet only in its main town. Farms 20 miles away have no broadband provider at all, though most families there can afford service.",question:"Which cause of the digital divide fits this situation best?",choices:["Geographic: wiring distant farms costs too much","Socioeconomic: farm families cannot afford computers","Demographic: older residents choose not to go online","Technical: rural homes cannot run modern browsers"],why:["Where people live decides whether a provider builds service there. Long lines to few homes earn a provider little.","The scenario says most families could pay. The barrier is that no service exists.","Nothing in the scenario is about age or personal choice. Service is unavailable to everyone on the farms.","Browsers run on any modern computer. The missing piece is the network connection."],answer:0},{id:"bi5-17",skill:"divide",type:"mcq",difficulty:"moderate",opens:"2027-04-14",stem:"A school district gives every student a laptop to take home. Many families still have no home Internet service.",question:"Which additional step would most help those students do online homework?",choices:["Lend mobile hotspots to families without service","Install a faster processor in every laptop","Give each laptop a larger and brighter screen","Require homework to be typed, not handwritten"],why:["A hotspot gives the laptop a connection at home, which is the missing piece for online work.","A faster processor does not help a laptop that cannot reach the Internet.","A better screen does not provide the connection the students lack.","Typing can be done offline. It does not give students access to online assignments."],answer:0},{id:"bi5-18",skill:"divide",type:"mcq",difficulty:"easy",opens:"2027-04-14",question:"Which of the following is NOT a factor that contributes to the digital divide?",choices:["The number of bits in an IP address","Household income","Distance from network infrastructure","Age and comfort with technology"],why:["IP address size is a technical detail of the Internet. It does not decide which people have access.","Income is a socioeconomic factor: some families cannot pay for devices or service.","Distance is a geographic factor: remote areas often lack service.","Age and comfort are demographic factors that affect who uses technology."],answer:0},{id:"bi5-19",skill:"divide",type:"mcq",difficulty:"moderate",opens:"2027-04-14",stem:"A city moves all parking permit applications online and closes its in-person permit office.",question:"Which group is most likely to be harmed by this change?",choices:["Residents with no home Internet or computer","Residents who drive electric cars","Residents who already use online banking","Residents who live far from the old office"],why:["Without a device or connection, these residents now have no easy way to apply. The change widens the divide for them.","The kind of car a resident drives has nothing to do with applying online.","People comfortable with online services are likely to find the change easy.","These residents no longer need to travel, so the change likely helps them."],answer:0},{id:"bi5-20",skill:"divide",type:"mcq",difficulty:"difficult",opens:"2027-04-14",stem:"Two students both have home Internet. One shares a single phone with three siblings for all schoolwork. The other has a laptop of her own.",question:"Which statement is best supported by this situation?",choices:["Access to devices matters as well as a connection","The divide is closed once a home has Internet service","The divide affects only students in rural areas","The divide depends only on Internet speed"],why:["Both homes are connected, yet one student has far less time on a suitable device. The divide includes device access.","Both homes have service, but the students do not have equal access, so the divide is not closed.","Nothing here says the students live in rural areas. The gap is in devices at home.","The difference here is the device, not the speed of the connection."],answer:0},{id:"bi5-21",skill:"divide",type:"mcq",difficulty:"moderate",opens:"2027-04-14",stem:"A university offers a free online course with video lectures to anyone in the world.",question:"Which barrier still keeps the course from reaching everyone equally?",choices:["Some regions have slow or costly data service","The videos play on many kinds of devices","Anyone can sign up without paying a fee","The course posts captions in several languages"],why:["Streaming video needs a fast, affordable connection, which many regions lack.","Playing on many devices widens access. It is not a barrier.","A free sign-up removes a cost barrier rather than creating one.","Captions in several languages make the course reach more people."],answer:0},{id:"bi5-22",skill:"mlbias",type:"mcq",difficulty:"easy",opens:"2027-04-16",stem:"A company trains a hiring model on ten years of its past hiring decisions. During those years it hired mostly men. The model now scores resumes from women lower.",question:"Where did the bias most likely come from?",choices:["The past decisions used as training data","The speed of the computer running the model","The programming language used to write it","The number of resumes it reads per minute"],why:["A model learns patterns from its training data. Biased past decisions teach it the same bias.","Speed changes how fast the model runs, not which resumes it favors.","Any language can produce the same model. The bias comes from what it learned.","Reading faster does not change the scores the model gives."],answer:0},{id:"bi5-23",skill:"mlbias",type:"mcq",difficulty:"moderate",opens:"2027-04-16",question:"Which of the following is true about bias in algorithms?",choices:["Bias can enter even if no programmer intends it","Bias exists only when a programmer adds it on purpose","An algorithm run by a computer cannot be biased","Bias disappears once the data set is large enough"],why:["Bias often comes from the data collected or from choices that seemed neutral. No one has to intend it.","Most bias in computing is unintended. It comes from data and design choices.","Algorithms are written by people and trained on data people collected, so they can carry human bias.","A larger data set with the same skew keeps the same bias. Size does not fix who is missing."],answer:0},{id:"bi5-24",skill:"mlbias",type:"mcq",difficulty:"moderate",opens:"2027-04-16",stem:"A school's yearbook photo-tagging tool names light-skinned students correctly far more often than dark-skinned students.",question:"Which step would most directly reduce this bias?",choices:["Retrain it on photos that represent all students","Run it on a faster server so it has more time","Raise the score it needs before naming anyone","Hide the error rates from the yearbook staff"],why:["The gap likely comes from training photos that underrepresent darker skin. Balanced data targets that cause.","More time does not change what the model learned, so the gap stays.","A higher cutoff makes the tool name fewer students overall. The gap between groups can remain.","Hiding the errors keeps the staff from noticing and fixing the problem."],answer:0},{id:"bi5-25",skill:"mlbias",type:"mcq",difficulty:"difficult",opens:"2027-04-16",stem:"A bank removes race from the inputs of its loan-approval model. The model still approves loans at very different rates for different races.",question:"Which is the most likely reason?",choices:["Other inputs such as ZIP code stand in for race","The model guesses race from random numbers","Removing an input has no effect on any model","Banks are required to include race in models"],why:["Where people live is often tied to race. The model can learn the same pattern through ZIP code.","Random numbers carry no information about applicants, so they cannot produce a steady pattern.","Removing an input does change a model. Here, other inputs carry the same information.","Lending laws forbid using race in these decisions. The bias enters through other inputs."],answer:0},{id:"bi5-26",skill:"mlbias",type:"mcq",difficulty:"difficult",opens:"2027-04-16",stem:"A city's crime-prediction tool sends more police to neighborhoods with more past arrests. More police in a neighborhood lead to more arrests recorded there.",question:"Which best describes the problem with this tool?",choices:["Its predictions feed back into its own data","It is too slow to use for daily planning","It uses too little data to predict anything","It ignores the time of day of each arrest"],why:["Sending police creates more arrests, which the tool then reads as proof it was right. The bias grows each cycle.","Nothing in the scenario says the tool is slow. The issue is what it learns.","The tool has plenty of data. The problem is that the data reflects where police were sent.","Time of day might add detail, but it does not break the loop between patrols and arrests."],answer:0},{id:"bi5-27",skill:"mlbias",type:"mcq",difficulty:"easy",opens:"2027-04-16",stem:"A voice assistant was trained mostly on recordings of people from one region of the country.",question:"Which group of users is most likely to see the most errors?",choices:["Speakers with accents from other regions","Speakers from the region it trained on","Speakers who talk at a normal pace","Speakers who use the assistant daily"],why:["Accents missing from the training data are the hardest for the model to recognize.","The model learned from these voices, so it should handle them best.","A normal pace is typical of the training recordings, so it causes few errors.","Daily use does not change what the model was trained on."],answer:0},{id:"bi5-28",skill:"mlbias",type:"mcq",difficulty:"moderate",opens:"2027-04-16",question:"Which practice best helps a team find bias in a model before release?",choices:["Test its accuracy for each group of users","Test it only on the data it was trained on","Measure only its overall average accuracy","Check that the code has no syntax errors"],why:["Comparing accuracy group by group shows whether some users get worse results.","A model often does well on its own training data. That hides how it treats new users.","A high average can hide a group with poor results.","Code with no syntax errors can still treat groups unfairly."],answer:0},{id:"bi5-29",skill:"copyright",type:"mcq",difficulty:"easy",opens:"2027-04-16",stem:"A student finds a song with a Creative Commons Attribution (CC BY) license and wants to use it as background music in a dungeon crawler.",question:"What must the student do?",choices:["Credit the creator as the license asks","Pay the creator a fee for each download","Keep the game private and never share it","Nothing, since online music is free to use"],why:["CC BY lets anyone use and share the work as long as they give credit to the creator.","CC BY does not require payment. The creator has already given permission.","CC BY allows sharing, so the game can be published.","Being online does not make music free. The license is what grants permission."],answer:0},{id:"bi5-30",skill:"copyright",type:"mcq",difficulty:"moderate",opens:"2027-04-16",stem:"A photographer posts a photo under a CC BY-NC license (Attribution, NonCommercial). A caf\xE9 wants to use it in a paid newspaper ad.",question:"Which of the following is true?",choices:["The caf\xE9 needs separate permission","The caf\xE9 may use it freely with credit","The caf\xE9 may use it if it edits the photo","The caf\xE9 may use it since it was posted"],why:["NC limits use to noncommercial purposes. An ad is commercial, so the caf\xE9 must ask the photographer.","Credit is required, but NC still rules out the caf\xE9's commercial use.","Editing the photo does not remove the NonCommercial condition.","Posting a work online does not give up its copyright. The license sets the terms."],answer:0},{id:"bi5-31",skill:"copyright",type:"mcq",difficulty:"moderate",opens:"2027-04-16",stem:"A team wants other programmers to read, fix, and improve the code of its game engine.",question:"Which approach fits this goal?",choices:["Release the code under an open source license","Keep the code private and share only the program","Post the program with an all rights reserved notice","Post screenshots of the code with no license"],why:["Open source licenses make code available and give others permission to use and change it.","Sharing only the program hides the code, so no one can fix or improve it.","All rights reserved keeps every right with the team, so others may not change the work.","Without a license, others have no permission to reuse the code, and screenshots are hard to build on."],answer:0},{id:"bi5-32",skill:"copyright",type:"mcq",difficulty:"easy",opens:"2027-04-16",stem:"A researcher wants anyone in the world to read her new study for free.",question:"Which approach fits this goal?",choices:["Publish it in an open access journal","Publish it in a subscription journal","File a patent on the study's methods","Send it only to paid conference members"],why:["Open access research is free online for anyone to read.","Subscription journals charge readers, so many people could not read it.","A patent protects an invention. It does not spread the study to readers.","Only paying members would see it, which is the opposite of the goal."],answer:0},{id:"bi5-33",skill:"copyright",type:"mcq",difficulty:"difficult",opens:"2027-04-16",stem:"A student copies a paragraph from a CC BY article into a history report and gives no credit.",question:"Which of the following is true?",choices:["It breaks the license and is plagiarism","It is fine because the license allows copying","It is fine because the article was free to read","It is plagiarism but allowed by the license"],why:["CC BY requires credit, so leaving it out breaks the license. Presenting another's words as one's own is also plagiarism.","CC BY allows copying only with credit. Without credit, the copying is not permitted.","Free to read does not mean free to copy without credit.","The license allows copying only with attribution, so this copying is not allowed."],answer:0},{id:"bi5-34",skill:"copyright",type:"mcq",difficulty:"moderate",opens:"2027-04-16",question:"Which use of material is NOT allowed without the owner's permission?",choices:["Selling copies of a movie bought on DVD","Using a public domain photo on a school poster","Changing open source code as its license allows","Reposting a CC BY song with credit to its artist"],why:["Buying a copy does not transfer the copyright. Making and selling copies needs the owner's permission.","Public domain works have no copyright, so anyone may use them.","The open source license already grants permission to change the code.","CC BY permits sharing with credit, which this reposting gives."],answer:0},{id:"bi5-35",skill:"copyright",type:"mcq",difficulty:"moderate",opens:"2027-04-16",stem:"A student draws original monster art for a game and posts it online with no copyright notice and no license.",question:"Which of the following is true?",choices:["The student holds copyright in it already","The art enters the public domain once posted","The student must register it to own any rights","Anyone may reuse it because it has no license"],why:["Copyright applies automatically when an original work is created. No notice or registration is needed.","Posting a work does not give up copyright. Works enter the public domain when copyright expires or the owner releases them.","Registration is optional. The student owns the copyright without it.","With no license, others have no permission to reuse it. All rights stay with the student."],answer:0},{id:"bi5-36",skill:"privacy",type:"mcq",difficulty:"easy",opens:"2027-04-20",stem:"A school club's sign-up form collects several pieces of information.",question:"Which item is personally identifiable information (PII)?",choices:["A student's address","The club's meeting room","The total members signed up","The name of the club's sport"],why:["A home address can identify a specific person, so it is PII.","A room number describes the club, not a person.","A total count does not identify any one student.","The sport describes the club, not a person."],answer:0},{id:"bi5-37",skill:"privacy",type:"mcq",difficulty:"moderate",opens:"2027-04-20",stem:"A running app publishes users' routes with names removed. Many routes start and end at the same house every morning.",question:"Which privacy risk does this create?",choices:["The routes can reveal where each runner lives","The routes take too much storage to share","The routes show only distance, not location","The routes cannot be linked to any one person"],why:["A route that starts and ends at one house points to the runner's home, even without a name.","Storage size is not a privacy issue. The risk is what the routes reveal.","Routes are drawn on a map, so they include location.","A repeated start point is enough to link a route to the person who lives there."],answer:0},{id:"bi5-38",skill:"privacy",type:"mcq",difficulty:"moderate",opens:"2027-04-20",stem:"A shopper looks at hiking boots on a store's website. Later, ads for the same boots appear on a news site the shopper visits.",question:"Which best explains this?",choices:["Tracking cookies recorded the visit for an ad network","The news site read files on the shopper's hard drive","The shopper's router sent the history to the advertiser","The store emailed the shopper's name to the news site"],why:["Ad networks place cookies on many sites, so a visit to one site can shape the ads on another.","Websites cannot read files on a visitor's drive. The cookie holds an ID the ad network recognizes.","Routers forward packets. They do not send browsing history to advertisers.","No email is needed. The ad network's cookie links the two visits on its own."],answer:0},{id:"bi5-39",skill:"privacy",type:"mcq",difficulty:"difficult",opens:"2027-04-20",stem:"A data broker owns a public voter list (name, address, birth date). It also buys a health data set with names removed (ZIP code, birth date, gender, diagnosis).",question:"Which is the main privacy risk of combining the two data sets?",choices:["Matching shared fields can name the patients","The combined file is too large to store safely","Voter lists contain no personal information","Health data loses accuracy when it is copied"],why:["Few people share a ZIP code, birth date, and gender, so matching those fields can attach names to diagnoses.","Size is not the risk. Combining the sets reveals who has each diagnosis.","Names and addresses are PII, so this statement is false.","Copying digital data does not change it. The risk is what the combined data reveals."],answer:0},{id:"bi5-40",skill:"privacy",type:"mcq",difficulty:"easy",opens:"2027-04-20",stem:"A student posts a photo taken at home. The photo file keeps the GPS coordinates where it was taken in its metadata.",question:"Which risk does this create?",choices:["Viewers could find the student's home","The photo will lose quality once posted","The student cannot delete the post later","Viewers could read the student's messages"],why:["Geolocation metadata gives the exact place the photo was taken, which here is the student's home.","Metadata does not change the image's quality.","Metadata does not control whether a post can be deleted.","Photo metadata holds data about the photo, not the student's messages."],answer:0},{id:"bi5-41",skill:"privacy",type:"mcq",difficulty:"moderate",opens:"2027-04-20",question:"Which of the following is true about information a person posts online?",choices:["It can be hard to remove once others copy it","It is gone for good once the poster deletes it","Only the poster's friends can ever view it","It cannot be used to identify the person"],why:["Others can save, share, or archive a post, so deleting the original does not remove every copy.","Deleting removes only the original. Copies, screenshots, and archives can remain.","Settings change and friends can share posts, so others may see it.","Posts often hold names, photos, and places, which can identify a person."],answer:0},{id:"bi5-42",skill:"privacy",type:"mcq",difficulty:"difficult",opens:"2027-04-20",stem:"A city wants to use phone location data to plan new bus routes while protecting riders' privacy.",question:"Which approach best serves both goals?",choices:["Keep only trip totals between areas","Publish each rider's trips with names removed","Store each rider's full path with a phone number","Ask riders to post their routes on social media"],why:["Totals show where demand is without keeping any one rider's movements.","Single trips can still reveal homes and workplaces, so names alone do not protect riders.","A phone number ties each path to a person, which defeats the privacy goal.","Public posts expose riders' movements to everyone."],answer:0},{id:"bi5-43",skill:"attacks",type:"mcq",difficulty:"easy",opens:"2027-04-20",stem:"An email that looks like it comes from the school's IT office says a student's account will close unless the student enters a password on a linked site.",question:"Which kind of attack is this?",choices:["Phishing","Keylogging","A rogue access point","A computer virus"],why:["Phishing tricks people into giving personal information by pretending to be a trusted source.","Keylogging records keystrokes with hidden software. Here the student is asked to type the password willingly.","A rogue access point is a fake wireless network. This attack comes by email.","A virus is code that copies itself. This email relies on tricking the student, not on code."],answer:0},{id:"bi5-44",skill:"attacks",type:"mcq",difficulty:"easy",opens:"2027-04-20",stem:"A library computer has hidden software that records every key pressed and sends the log to a stranger.",question:"Which risk does this create for a patron who logs in to email there?",choices:["The stranger can learn the patron's password","The computer will refuse to open any email","The patron's emails will be deleted at once","The library's network will slow to a stop"],why:["A keylogger records the password as it is typed, so the stranger can use it later.","A keylogger works in secret and does not block the email program.","A keylogger records typing. It does not delete messages.","The log is small, so the network is not noticeably affected."],answer:0},{id:"bi5-45",skill:"attacks",type:"mcq",difficulty:"moderate",opens:"2027-04-20",stem:"At an airport, a student joins a free Wi-Fi network named Airport_Free_WiFi. An attacker created that network on a laptop nearby.",question:"What can the attacker most likely do?",choices:["Watch unencrypted traffic the student sends","Unplug the airport's real network from afar","Read files stored only on the student's laptop","Lock the student's phone with a new passcode"],why:["A rogue access point passes all of the student's traffic through the attacker, who can read anything not encrypted.","Running a fake network does not give control of the airport's equipment.","The attacker sees data the student sends over the network, not files that stay on the laptop.","Carrying the student's traffic does not let the attacker change the phone's settings."],answer:0},{id:"bi5-46",skill:"attacks",type:"mcq",difficulty:"moderate",opens:"2027-04-20",stem:"A student downloads a free level pack for a dungeon crawler and runs it. Soon other programs act strangely, and the same code turns up on a USB drive the student plugs in.",question:"Which best describes the level pack?",choices:["A virus: it copied itself into other files","Phishing: it tricked the student by email","A rogue access point: it faked a network","Keylogging: it recorded the student's typing"],why:["A virus attaches copies of itself to other programs and files, which is how it reached the USB drive.","Phishing is a message that tricks people into giving information. This was a program that spread itself.","A rogue access point is a fake wireless network, not a downloaded file.","Nothing here records keystrokes. The sign is code spreading to other files."],answer:0},{id:"bi5-47",skill:"attacks",type:"mcq",difficulty:"difficult",opens:"2027-04-20",stem:"A student must sometimes log in to a school account on shared computers that might contain a keylogger.",question:"Which step best protects the account?",choices:["Turn on multifactor authentication","Choose a longer password for the account","Visit only sites that use HTTPS","Clear the browser's cookies after use"],why:["Even if the keylogger captures the password, the attacker still lacks the second factor, such as a code on the student's phone.","A keylogger records a long password as easily as a short one.","HTTPS encrypts data on the network, but the keylogger records keys before encryption happens.","Clearing cookies does not erase the keystrokes the keylogger already sent."],answer:0},{id:"bi5-48",skill:"attacks",type:"mcq",difficulty:"moderate",opens:"2027-04-20",question:"Which of the following is NOT a common way malware reaches a computer?",choices:["Viewing a website's digital certificate","Opening an infected email attachment","Installing a program from an unknown site","Plugging in a USB drive found in a parking lot"],why:["A certificate is a signed record confirming a site's public key. Viewing it runs no code.","Attachments are a common way to deliver malware.","Programs from unknown sources may contain malware.","Found drives can carry malware that runs when they are plugged in."],answer:0},{id:"bi5-49",skill:"attacks",type:"mcq",difficulty:"easy",opens:"2027-04-20",stem:"A company learns that attackers got into its server through a security flaw that a software update had fixed months earlier.",question:"Which practice would most likely have prevented the attack?",choices:["Installing updates soon after release","Backing up files to a second drive","Compressing files before storing them","Moving the servers to a new building"],why:["Updates often patch known flaws. Installing the update would have closed the way in.","Backups help recovery after an attack but do not close the flaw.","Compression saves space. It does not fix security flaws.","The flaw was in the software, so a new building leaves it open."],answer:0},{id:"bi5-50",skill:"crypto",type:"mcq",difficulty:"moderate",opens:"2027-04-20",stem:"A Caesar cipher replaces each letter with the letter 3 places later in the alphabet, wrapping from Z back to A. So A becomes D, and X becomes A.",question:"What does LOOT become?",choices:["ORRW","ILLQ","PSSX","MPPU"],why:["L moves to O, O to R, O to R, and T to W.","ILLQ moves each letter 3 places back. That is how to decrypt, not encrypt.","PSSX shifts each letter 4 places, one too many.","MPPU shifts each letter only 1 place."],answer:0},{id:"bi5-51",skill:"crypto",type:"mcq",difficulty:"difficult",opens:"2027-04-20",stem:"A message was encrypted with a Caesar cipher that shifts each letter 7 places later in the alphabet, wrapping from Z back to A. The ciphertext is ZDVYK.",question:"What was the original message?",choices:["SWORD","GKCFR","TXPSE","RVNQC"],why:["Decrypting shifts each letter 7 places back: Z to S, D to W (wrapping past A), V to O, Y to R, K to D.","GKCFR shifts 7 places forward again. That encrypts a second time instead of decrypting.","TXPSE shifts back only 6 places.","RVNQC shifts back 8 places, one too many."],answer:0},{id:"bi5-52",skill:"crypto",type:"mcq",difficulty:"moderate",opens:"2027-04-20",question:"Why is a Caesar cipher easy to break without knowing the key?",choices:["There are only 25 useful shifts to try","Its key is longer than the message itself","It changes each letter into binary numbers","It uses a different key for every letter"],why:["An attacker can try every shift in seconds and see which one gives readable text.","The key is one small number, which is why it is weak.","The cipher swaps letters for letters. Binary is not involved.","One shift applies to every letter. A key per letter would be much harder to break."],answer:0},{id:"bi5-53",skill:"crypto",type:"mcq",difficulty:"difficult",opens:"2027-04-20",stem:"A system's encryption keys grow from 40 bits to 42 bits. An attacker tries every possible key.",question:"How many times as many keys must the attacker try?",choices:["4 times as many","2 times as many","42 times as many","80 times as many"],why:["Each added bit doubles the number of keys: 2^42 / 2^40 = 2^2 = 4.","One added bit doubles the keys. Two added bits double it twice.","The count of keys is 2 raised to the number of bits, not the number of bits itself.","Adding bits multiplies by 2 per bit. It does not add the key lengths together."],answer:0},{id:"bi5-54",skill:"crypto",type:"mcq",difficulty:"moderate",opens:"2027-04-20",stem:"Ana wants anyone to be able to send her messages that only she can read, without first meeting each sender to share a secret.",question:"Which approach fits?",choices:["Public key: senders use her public key","Symmetric: senders use her private key","Symmetric: she posts one shared key online","Public key: senders use her private key"],why:["Anyone can encrypt with Ana's public key, and only her private key can decrypt the message.","Symmetric encryption uses one shared key, and a private key must never be given to senders.","A posted symmetric key lets anyone decrypt every message, not just Ana.","Her private key must stay secret. Senders use the public key to encrypt."],answer:0},{id:"bi5-55",skill:"crypto",type:"mcq",difficulty:"moderate",opens:"2027-04-20",stem:"When a browser connects to a bank's site over HTTPS, it checks a digital certificate issued by a certificate authority.",question:"What does this check confirm?",choices:["The site's public key belongs to the bank","The bank's site holds no viruses or other malware","The connection is fast enough for banking","The user's password meets the bank's rules"],why:["A certificate authority verifies who owns a public key, so the browser knows it is talking to the real bank.","A certificate confirms identity. It does not scan the site for malware.","Certificates have nothing to do with speed.","The certificate is about the site's identity, not the user's password."],answer:0},{id:"bi5-56",skill:"crypto",type:"mcq",difficulty:"difficult",opens:"2027-04-20",question:"Which login combination counts as multifactor authentication?",choices:["A password and a code sent to the user's phone","A password and a security question's answer","Two different passwords typed one after the other","A PIN and the user's birth date"],why:["The password is something the user knows, and the phone is something the user has: two different kinds of factor.","Both are things the user knows, so this is one kind of factor used twice.","Two passwords are both knowledge, so an attacker who steals knowledge gets both.","A PIN and a birth date are both things the user knows, and a birth date is often easy to find."],answer:0}]};var Gn={form:!0,items:[{id:"bi1m-01",skill:"crd-collab",type:"mcq",difficulty:"moderate",stem:"A team is building an app that helps new students learn Spanish. A student who grew up speaking Spanish at home joins the team.",question:"What is the most likely benefit of adding this student?",choices:["The student can point out needs the others would miss","The app will need fewer tests before it is released","The other members no longer have to share their ideas","The app will work on more kinds of phones and tablets"],why:["A different background brings knowledge the team lacks, such as phrases learners mix up, which leads to a better app.","A new perspective improves the design, but the app still needs the same testing.","Collaboration depends on every member sharing ideas, not on one person replacing the others.","Knowing a language does not change which devices the app runs on."],answer:0},{id:"bi1m-02",skill:"crd-collab",type:"mcq",difficulty:"easy",stem:"Four students in different homes are writing one program together.",question:"Which tool best lets them all edit the same code and see each other's changes?",choices:["A shared online code repository","A printed copy of the code for each student","Separate copies saved on each student's laptop","A weekly email with a summary of the program"],why:["An online repository keeps one copy of the code that everyone can change, with a record of who changed what.","Printed copies cannot be edited together and go out of date after the first change.","Separate copies drift apart, and nobody sees the others' changes until they are combined by hand.","A summary describes the code but does not let anyone edit it or see each change."],answer:0},{id:"bi1m-03",skill:"crd-purpose",type:"mcq",difficulty:"moderate",stem:"A kitchen timer app lets the user set a number of minutes and press Start. When the countdown reaches zero, an alarm plays.",question:"Which of the following is true?",choices:["The countdown reaching zero is an event that runs the alarm code","Only the user's button press counts as an event in this program","The alarm is an input because it happens at the end of the timer","The number of minutes is an output because the user can see it"],why:["An event is any defined action that changes what the program does next. Reaching zero is one, and it starts the alarm.","Events are not only user actions. A timer finishing is also an event the program responds to.","The alarm is produced by the program for the user to hear, so it is an output.","The minutes are typed in by the user, so they are an input to the program."],answer:0},{id:"bi1m-04",skill:"crd-purpose",type:"mcq",difficulty:"easy",question:"Which question best helps a programmer understand a program's purpose?",choices:["What problem does it solve?","Which language is it written in?","How many lines of code does it have?","How many variables does it use?"],why:["A program's purpose is the problem it solves or the reason it was made.","The language is a detail of how it was built, not why it exists.","The length of the code says nothing about the problem the program addresses.","The number of variables describes how the code is written, not what it is for."],answer:0},{id:"bi1m-05",skill:"crd-design",type:"mcq",difficulty:"moderate",stem:"A store's checkout program has this line.",code:"total \u2190 total + (price * 1.08)",question:"Which comment would be most useful above this line?",choices:["Add the price plus 8% sales tax to the total","Set total to total plus price times 1.08","This line changes the value of total","Important line, do not delete this one"],why:["A good comment explains why the code does what it does. This one tells the reader that 1.08 adds the 8% tax.","This repeats the code in words and does not say what 1.08 means.","Any assignment changes a variable. The comment gives the reader no new information.","The comment gives no reason the line matters or what it does."],answer:0},{id:"bi1m-06",skill:"crd-design",type:"mcq",difficulty:"difficult",stem:"A student wrote a whole quiz app, with scoring, a timer, and a high score list, before running it for the first time. It now has many bugs, and the student cannot tell which part causes each one.",question:"Which approach would have prevented this problem best?",choices:["Write and test one feature before starting the next","Write more of the code before running the program","Add the high score list first, since users want it","Test the app only on the day it is turned in"],why:["Incremental development adds one tested piece at a time, so a new bug almost always comes from the piece just added.","Writing even more code before running it makes bugs harder to trace, not easier.","The order of features is not the issue. Testing all of them together at the end is.","Testing once at the end is what caused the trouble. Bugs pile up and hide each other."],answer:0},{id:"bi1m-07",skill:"crd-design",type:"mcq",difficulty:"easy",stem:"A team has surveyed users and listed what a club sign-up app must do.",question:"Which step is part of designing the program next?",choices:["Sketching the screens and planning the procedures","Releasing the app to every student at the school","Deleting the survey results to protect privacy","Writing the final user manual for the app"],why:["Design turns the requirements into a plan, such as screen layouts and a list of the procedures the program needs.","Releasing comes after the program is designed, built, and tested.","The survey results guide the design. Throwing them away is not a design step.","A final manual describes a finished program, which does not exist yet."],answer:0},{id:"bi1m-08",skill:"crd-errors",type:"mcq",difficulty:"difficult",stem:"The procedure allPositive is meant to return true only if every number in nums is greater than 0.",code:`PROCEDURE allPositive(nums)
{
  FOR EACH n IN nums
  {
    IF (n > 0)
    {
      RETURN(true)
    }
    ELSE
    {
      RETURN(false)
    }
  }
}`,question:"Which call would reveal the error in the procedure?",choices:["allPositive([3, -1, 2])","allPositive([-3, 1, 2])","allPositive([4, 5, 6])","allPositive([-2, -5, -1])"],why:["The procedure returns after checking only the first number. 3 is positive, so it returns true, but the expected result is false because of the -1.","The first number is negative, so the procedure returns false, which is the expected result.","Every number is positive, so returning true after the first one happens to be correct.","The first number is negative, so it returns false, which is correct for this list."],answer:0},{id:"bi1m-09",skill:"crd-errors",type:"mcq",difficulty:"difficult",stem:"The procedure maxOf is meant to return the largest value in any nonempty list of numbers.",code:`PROCEDURE maxOf(nums)
{
  biggest \u2190 0
  FOR EACH n IN nums
  {
    IF (n > biggest)
    {
      biggest \u2190 n
    }
  }
  RETURN(biggest)
}`,question:"Which call returns the correct result even though the procedure has an error?",choices:["maxOf([3, 8, 5])","maxOf([-4, -1, -6])","maxOf([-7])","maxOf([-10, -3, -5])"],why:["biggest starts at 0, which is wrong only when every value is below 0. Here 8 replaces the 0, so the call returns the true largest value, 8.","No value is greater than 0, so biggest stays 0. The largest value is really -1.","-7 is not greater than 0, so the procedure returns 0 instead of -7.","No value beats the starting 0, so the procedure returns 0. The largest value is really -3."],answer:0},{id:"bi1m-10",skill:"crd-errors",type:"mcq",difficulty:"moderate",stem:"A game stores each player's coins in a fixed number of bits. After a player collects a very large number of coins, the count suddenly shows a negative number.",question:"What kind of error is this?",choices:["An overflow error","A syntax error","A logic error in the display","A run-time error from a bad index"],why:["Overflow happens when a value is too large for the bits set aside for it, and the stored number wraps around to a wrong value.","A syntax error would keep the program from running at all. This game runs until the count gets too large.","The display shows the stored value correctly. The stored value itself is wrong because it no longer fits.","No list is being indexed here, and the program keeps running instead of stopping."],answer:0}]};var Yn={form:!0,items:[{id:"bi2m-01",skill:"bits",type:"mcq",difficulty:"easy",question:"What is the decimal value of the binary number 110011?",choices:["51","49","25","102"],why:["The 1s sit in the 32, 16, 2, and 1 places. 32 + 16 + 2 + 1 = 51.","49 is 110001. It leaves out the 2 place, which is also a 1 here.","25 is 11001, only five digits. 110011 has six, so its leftmost 1 is worth 32.","102 is 1100110, which is 110011 with a 0 added on the right. That doubles the value."],answer:0},{id:"bi2m-02",skill:"bits",type:"mcq",difficulty:"moderate",stem:"A museum wants to give each of its 1,000 artworks a different code stored in binary.",question:"What is the fewest bits each code can use?",choices:["10","9","500","1,000"],why:["9 bits give 512 codes, which is too few. 10 bits give 1,024, which is enough.","9 bits give only 512 different codes, so 488 artworks would have none.","500 is half of 1,000. The number of codes is 2 raised to the number of bits, not double the bits.","1,000 bits would work, but each bit doubles the codes, so only 10 are needed."],answer:0},{id:"bi2m-03",skill:"bits",type:"mcq",difficulty:"difficult",stem:"A system that used 5 bits for each value switches to 8 bits for each value.",question:"How does the number of values it can represent change?",choices:["It becomes 8 times as many.","It becomes 3 times as many.","It goes up by exactly 3 values.","It goes up by 60 percent."],why:["5 bits give 32 values and 8 bits give 256. Three more bits double the count three times: 2 \xD7 2 \xD7 2 = 8.","Each added bit doubles the count. Three bits multiply it by 8, not 3.","Each added bit doubles the count, so the change is far more than 3. It goes from 32 to 256.","60 percent is 8 \xF7 5 as a growth in bits. The count of values grows much faster than the count of bits."],answer:0},{id:"bi2m-04",skill:"limits",type:"mcq",difficulty:"moderate",stem:"A game stores the number of lives as a whole number that cannot be negative, in 6 bits. A player has 60 lives and earns one more life at a time.",question:"Which extra life causes an overflow error?",choices:["The fourth","The third","The first","The sixty-fourth"],why:["6 bits hold 0 to 63. Three extra lives reach 63, and the fourth would make 64, which does not fit.","The third extra life makes 63, which is 111111, the largest value 6 bits hold.","61 fits in 6 bits. Overflow only happens after the count passes 63.","64 is the number of values 6 bits hold. The player starts at 60, so overflow comes much sooner."],answer:0},{id:"bi2m-05",skill:"limits",type:"mcq",difficulty:"moderate",question:"Which of these values can a computer store exactly in binary, with no roundoff?",choices:["0.5","0.1","0.2","0.3"],why:["0.5 is 1/2, the value of the first place after the binary point, so it is stored exactly.","0.1 is 1/10. Its binary digits repeat forever, so it must be rounded to fit.","0.2 is 1/5. It has no exact binary form, so it is stored as an approximation.","0.3 is 3/10. Like 0.1, its binary digits never end, so it is rounded."],answer:0},{id:"bi2m-06",skill:"text-analog",type:"mcq",difficulty:"easy",stem:"In ASCII, the digit characters 0 to 9 have the codes 48 to 57 in order.",question:"What is the ASCII code for the character 7?",choices:["55","7","54","56"],why:["0 is 48, and 7 is seven characters later, so its code is 48 + 7 = 55.","7 is the number the character shows. The character itself is stored with the code 55.","54 is the code for the character 6.","56 is the code for the character 8."],answer:0},{id:"bi2m-07",skill:"text-analog",type:"mcq",difficulty:"difficult",stem:"A heart monitor samples a patient's heartbeat signal 500 times per second and stores each sample in 12 bits. It records for 60 seconds. Assume no compression and 8 bits in a byte.",question:"How many bytes does the recording use?",choices:["45,000","360,000","30,000","6,000"],why:["500 \xD7 60 = 30,000 samples. 30,000 \xD7 12 = 360,000 bits, and 360,000 \xF7 8 = 45,000 bytes.","360,000 is the number of bits. Dividing by 8 converts it to bytes.","30,000 is the number of samples. Each sample takes 12 bits, which is 1.5 bytes.","6,000 is the bits for one second (500 \xD7 12). The recording lasts 60 seconds, and the answer is in bytes."],answer:0},{id:"bi2m-08",skill:"text-analog",type:"mcq",difficulty:"easy",stem:"A program stores text using standard 7-bit ASCII only.",question:"Which character can this program NOT store?",choices:["\xF1","?","Z","7"],why:["Standard ASCII has 128 characters, mostly English letters, digits, and symbols. \xF1 is not one of them, so it needs Unicode.","The question mark is in ASCII, with code 63.","Capital Z is in ASCII, with code 90.","The digit 7 is in ASCII, with code 55."],answer:0},{id:"bi2m-09",skill:"compression",type:"mcq",difficulty:"moderate",stem:"A genetics lab stores DNA letters with a run-length encoding that writes each run as a count followed by the letter. It encodes the 14-letter sequence GGGGGGGTTCCCCC.",question:"How many characters shorter is the encoding than the original?",choices:["8","3","11","0"],why:["The encoding is 7G2T5C, which is 6 characters. 14 \u2212 6 = 8.","3 is the number of runs. Each run takes 2 characters, so the encoding is 6 long.","11 would mean the encoding is 3 characters. Each run needs a count and a letter.","The long runs of G and C make the encoding shorter, so the saving is not 0."],answer:0},{id:"bi2m-10",skill:"compression",type:"mcq",difficulty:"moderate",stem:"A hospital stores X-ray images that doctors zoom into to look for very small fractures.",question:"Which compression choice fits best?",choices:["Lossless, so no image detail is lost","Lossy, so the images load as fast as possible","Lossy, since the images are only black and white","No compression, since images cannot be compressed"],why:["A tiny fracture could be the detail that lossy compression removes. Lossless keeps every pixel exact.","Faster loading is not worth losing detail a doctor needs to see.","Black and white images can still lose important detail when lossy compression is used.","Images can be compressed with both lossless and lossy methods."],answer:0},{id:"bi2m-11",skill:"compression",type:"mcq",difficulty:"difficult",question:"Which statement about lossless compression is true?",choices:["Some files cannot be made any smaller by it.","It always cuts a file to half its size or less.","It works by removing details people do not notice.","It can be used on text files but not on images."],why:["Lossless compression needs patterns or repeats to remove. A file with few repeats may not shrink at all.","How much a file shrinks depends on its content. No lossless method guarantees half.","Removing details people do not notice is lossy compression. Lossless keeps all the data.","Lossless methods work on images too, such as the PNG format."],answer:0},{id:"bi2m-12",skill:"data-use",type:"mcq",difficulty:"moderate",stem:"A bike rental company records rentals at three stations on two days.",code:`Station   Day   Rentals   Rain
North     Mon     34      No
North     Tue     12      Yes
South     Mon     41      No
South     Tue     19      Yes
East      Mon     27      No
East      Tue      8      Yes`,question:"What is the average number of rentals per station on the days with rain?",choices:["13","34","23.5","39"],why:["The rainy rows have 12, 19, and 8 rentals. (12 + 19 + 8) \xF7 3 = 13.","34 is the average of the rows without rain. The question asks about the rows with rain.","23.5 is the average of all six rows. The data must be filtered to rainy rows first.","39 is the total for the rainy rows. An average divides that total by 3."],answer:0},{id:"bi2m-13",skill:"data-use",type:"mcq",difficulty:"moderate",stem:"A city finds that neighborhoods with more coffee shops tend to have higher rents.",question:"Which conclusion is NOT justified by this finding alone?",choices:["Opening a coffee shop raises the rent in a neighborhood.","Coffee shops and higher rents tend to appear together.","Some neighborhoods with few coffee shops may still have high rents.","Another factor may affect both coffee shops and rents."],why:["This claims cause. The data shows only a correlation, so it is not justified and is the answer.","This restates the correlation the city found, so it is justified.",'"Tend to" describes a pattern with exceptions, so this is consistent with the finding.',"A correlation leaves room for a third factor, such as busy streets, so this is reasonable."],answer:0},{id:"bi2m-14",skill:"bigdata",type:"mcq",difficulty:"moderate",stem:"A city has 500 buses. Each bus sends a 200-byte location message every 10 seconds.",question:"How many bytes do the buses send in one hour?",choices:["36,000,000","100,000","180,000","360,000,000"],why:["An hour has 3,600 \xF7 10 = 360 messages per bus. 500 \xD7 360 \xD7 200 = 36,000,000 bytes.","100,000 is one round of messages, 500 \xD7 200. Each bus sends 360 rounds in an hour.","180,000 is the number of messages, 500 \xD7 360. Each message is 200 bytes.","360,000,000 assumes a message every second. The buses send one every 10 seconds."],answer:0},{id:"bi2m-15",skill:"bigdata",type:"mcq",difficulty:"easy",stem:"A city uses step counts from a fitness app to estimate how active all of its residents are.",question:"What is the most likely problem with this data?",choices:["App users may be more active than other residents.","Step counts are numbers, so they cannot be stored in binary.","The data is too small to show any pattern about the city.","Step counts cannot be combined with any other data set."],why:["The data comes only from app users, who may exercise more. That bias makes the estimate too high.","Numbers are stored in binary all the time. That is not a problem.","An app with many users produces a large data set. The issue is who is missing from it.","Step data can be combined with other data, such as weather, when the sets share a field like the date."],answer:0}]};var Fl="In the grid, . is an open square, # is a blocked square, and G is the goal square. The robot is drawn as ^, >, v, or <, pointing the way it faces. Rows are numbered from the top and columns from the left. If the robot is told to move onto a blocked square or off the grid, it stays where it is and the program ends.",Vn={form:!0,items:[{id:"bi3m-01",skill:"pc-vars",type:"mcq",difficulty:"easy",stem:"Consider the following code segment.",code:`p \u2190 9
q \u2190 p MOD 5
p \u2190 p + q
q \u2190 p * q
DISPLAY(q)`,question:"What is displayed?",choices:["52","36","4","13"],why:["q is 9 MOD 5, which is 4. p becomes 13, and q becomes 13 * 4, which is 52.","36 uses the old p, 9. The third line already changed p to 13.","4 is q before the last line, which multiplies p by q.","13 is the new p. The code displays q, which is p * q."],answer:0},{id:"bi3m-02",skill:"pc-vars",type:"mcq",difficulty:"easy",stem:"Consider the following code segment.",code:`m \u2190 6
n \u2190 m
m \u2190 m + n
n \u2190 m - 1
m \u2190 n * 2`,question:"What are the values of m and n after the code runs?",choices:["m is 22 and n is 11","m is 12 and n is 11","m is 22 and n is 6","m is 12 and n is 6"],why:["n is 6 and m becomes 12. Then n is 12 minus 1, which is 11, and m is 11 * 2, which is 22.","The last line changes m again, to n * 2, which is 22.","n \u2190 m - 1 changes n to 11. n is not tied to its first value.","These are the values after the third line. Two more lines run after it."],answer:0},{id:"bi3m-03",skill:"pc-cond",type:"mcq",difficulty:"easy",stem:"The variable a holds 4, b holds 9, and c holds 4.",question:"Which expression evaluates to false?",choices:["(a = c) AND (b < a)","(a = c) OR (b < a)","NOT (b < c)","(a + c > b) OR (b MOD 3 = 0)"],why:["a = c is true, but 9 < 4 is false, and AND needs both sides true.","a = c is true, and OR needs only one true side.","9 < 4 is false, and NOT makes it true.","8 > 9 is false, but 9 MOD 3 is 0, so the OR is true."],answer:0},{id:"bi3m-04",skill:"pc-cond",type:"mcq",difficulty:"moderate",stem:"A theater charges 5 dollars for children under 12, 6 dollars for seniors age 65 and over, and 10 dollars for everyone else.",code:`IF (age < 12)
{
  price \u2190 5
}
ELSE
{
  IF (age > 65)
  {
    price \u2190 6
  }
  ELSE
  {
    price \u2190 10
  }
}`,question:"Which age shows that the code is wrong?",choices:["65","12","11","66"],why:["A 65-year-old should pay 6, but 65 > 65 is false, so the code sets price to 10.","12 is not under 12 and not over 65, so the price is 10, which is correct.","11 < 12, so the price is 5, which is correct.","66 > 65, so the price is 6, which is correct."],answer:0},{id:"bi3m-05",skill:"pc-proc",type:"mcq",difficulty:"difficult",stem:"Consider the following code segment.",code:`PROCEDURE adjust(x, y)
{
  IF (x > y)
  {
    RETURN(x - y)
  }
  RETURN(y - x + 1)
}
DISPLAY(adjust(adjust(2, 7), 5))`,question:"What is displayed?",choices:["1","6","2","-1"],why:["The inner call returns 7 minus 2 plus 1, which is 6. Then adjust(6, 5) has 6 > 5, so it returns 1.","6 is the inner call's result. It becomes x for the outer call.","2 comes from swapping the arguments to adjust(5, 6). The inner result is the first argument, x.","-1 is 5 minus 6. Since x is 6 and y is 5, the procedure returns x minus y."],answer:0},{id:"bi3m-06",skill:"pc-loops",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`a \u2190 1
b \u2190 1
REPEAT 5 TIMES
{
  c \u2190 a + b
  a \u2190 b
  b \u2190 c
}
DISPLAY(b)`,question:"What is displayed?",choices:["13","8","21","6"],why:["b takes the values 2, 3, 5, 8, and 13 over the five passes.","8 is b after four passes. The loop runs five times.","21 is b after six passes. The loop runs five times.","6 adds 1 per pass. Each pass adds the two previous values, so b grows faster."],answer:0},{id:"bi3m-07",skill:"pc-loops",type:"mcq",difficulty:"difficult",stem:"Consider the following code segment.",code:`x \u2190 1
y \u2190 40
REPEAT UNTIL (x \u2265 y)
{
  x \u2190 x * 3
  y \u2190 y - 5
}
DISPLAY(x)
DISPLAY(y)`,question:"What is displayed?",choices:["27 25","9 30","81 20","27 20"],why:["After each pass (x, y) is (3, 35), (9, 30), and (27, 25). Then 27 \u2265 25 is true and the loop stops.","9 \u2265 30 is false, so the loop runs another pass.","The loop stops as soon as x \u2265 y is true, at 27 and 25, before a fourth pass.","x and y change in the same pass, so y is 25 when the loop stops."],answer:0},{id:"bi3m-08",skill:"pc-lists",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`bag \u2190 ["gem", "coin", "bone"]
INSERT(bag, 1, "map")
APPEND(bag, "gem")
REMOVE(bag, 3)
DISPLAY(bag[3])
DISPLAY(LENGTH(bag))`,question:"What is displayed?",choices:["bone 4","coin 4","gem 4","bone 5"],why:["bag becomes [map, gem, coin, bone], then [map, gem, coin, bone, gem]. REMOVE takes out coin, so bag[3] is bone and there are 4 items.","coin was at index 3 when REMOVE ran, so it is gone.","gem is at indexes 2 and 4. Index 3 holds bone.","REMOVE takes one item out of five, which leaves 4."],answer:0},{id:"bi3m-09",skill:"pc-lists",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`vals \u2190 [2, 5, 1, 4]
out \u2190 []
sum \u2190 0
FOR EACH v IN vals
{
  sum \u2190 sum + v
  APPEND(out, sum)
}
DISPLAY(out[LENGTH(out) - 1])`,question:"What is displayed?",choices:["8","12","7","1"],why:["out holds running totals, [2, 7, 8, 12]. LENGTH(out) minus 1 is 3, and out[3] is 8.","12 is the last item, at index 4. The code asks for index 3.","7 is at index 2. The index used is 4 minus 1, which is 3.","1 is vals[3]. The code reads from out, which holds running totals."],answer:0},{id:"bi3m-10",skill:"robot",type:"mcq",difficulty:"moderate",stem:Fl,code:`. # . .
. . . #
. # . G
^ . . .

MOVE_FORWARD()
MOVE_FORWARD()
ROTATE_RIGHT()
REPEAT UNTIL (NOT CAN_MOVE(forward))
{
  MOVE_FORWARD()
}
ROTATE_RIGHT()
MOVE_FORWARD()`,question:"Where does the robot end?",choices:["Row 3, column 3, facing down","Row 3, column 4, facing right","Row 2, column 3, facing right","Row 2, column 4, facing right"],why:["The robot moves up to row 2, turns right, and stops at column 3 because column 4 is blocked. It turns to face down and moves one square.","That is G. The loop stops in column 3, and the second ROTATE_RIGHT turns the robot to face down.","This is where the loop stops. Then the robot turns to face down and moves to row 3.","Row 2, column 4 is blocked, so the loop stops before it."],answer:0},{id:"bi3m-11",skill:"algo-build",type:"mcq",difficulty:"difficult",stem:"a and b hold numbers. Consider the original code and three other segments.",code:`Original
IF (a > b) { DISPLAY(a - b) }
ELSE { DISPLAY(b - a) }

Segment I
d \u2190 a - b
IF (d < 0) { d \u2190 0 - d }
DISPLAY(d)

Segment II
IF (a < b) { DISPLAY(b - a) }
ELSE { DISPLAY(a - b) }

Segment III
IF (a > b) { DISPLAY(a - b) }
IF (b > a) { DISPLAY(b - a) }`,question:"Which segments display the same thing as the original for all values of a and b?",choices:["I and II only","II only","II and III only","I, II, and III"],why:["Each displays how far apart a and b are. When they are equal, I and II display 0, just as the original does.","I also works: d starts as a minus b, and when that is negative, 0 minus d makes it positive.","When a = b, III displays nothing, while the original displays 0.","III fails when a and b are equal, because neither test is true."],answer:0},{id:"bi3m-12",skill:"algo-search",type:"mcq",difficulty:"moderate",stem:"A binary search looks for 5 in the sorted list below. Each step looks at the middle item of the part still being searched, using index (low + high) / 2 rounded down.",code:"[4, 10, 15, 23, 31, 38, 42]",question:"Which items does it look at before it reports that 5 is not in the list?",choices:["23, 10, 4","23, 4","4, 10","23, 15, 10, 4"],why:["The middle of 7 items is 23. 5 is smaller, so the middle of indexes 1 to 3 is 10, then index 1 holds 4. Nothing is left after that.","After 23, the middle of indexes 1 to 3 is index 2, which holds 10.","Binary search starts in the middle, not at the front.","Binary search jumps to the middle of what is left. It does not step through 15."],answer:0},{id:"bi3m-13",skill:"algo-search",type:"mcq",difficulty:"easy",stem:"A class has n students.",question:"Which task takes unreasonable time as n grows?",choices:["Trying every group of students","Comparing every pair of students","Reading each student's name once","Finding one name in a sorted roster"],why:["There are 2\u207F possible groups, so each added student doubles the work. That is exponential.","The number of pairs grows like n\xB2, a polynomial, which is reasonable.","This takes n steps, which is reasonable.","Binary search takes about log n steps, which is reasonable."],answer:0},{id:"bi3m-14",skill:"algo-hard",type:"mcq",difficulty:"difficult",stem:"A robot starts at position 0 on a straight track and must visit stops at positions 3, 6, and -4. It always drives to the nearest stop it has not visited yet.",question:"How far does it drive, and is that the shortest possible total?",choices:["16, and 14 is possible","14, which is the shortest","16, which is the shortest","13, and a 10 route exists"],why:["It drives 3 to stop 3, 3 more to stop 6, then 10 to stop -4, for 16. Going to -4 first gives 4 + 7 + 3, which is 14.","14 is the best route, but the nearest stop first is 3, not -4, so the heuristic drives 16.","Visiting -4 first, then 3, then 6 totals 14, which is shorter than 16.","Any route covers the 10 from -4 to 6, plus at least 4 to reach one end first, so no route is shorter than 14."],answer:0},{id:"bi3m-15",skill:"sim",type:"mcq",difficulty:"moderate",stem:"A bus stop simulation adds a rider each minute when RANDOM(1, 4) = 1 is true.",question:"Which test makes riders arrive about twice as often?",choices:["RANDOM(1, 4) \u2264 2","RANDOM(1, 8) = 1","RANDOM(2, 4) = 1","RANDOM(1, 4) = 2"],why:["2 of the 4 values pass, a 1 in 2 chance, which is twice the 1 in 4 chance.","This is a 1 in 8 chance, half as often.","RANDOM(2, 4) never gives 1, so no riders arrive.","This is still 1 value out of 4, the same rate."],answer:0}]};var Un={form:!0,items:[{id:"bi4m-01",skill:"internet",type:"mcq",difficulty:"moderate",stem:"A 36 megabyte audio file is sent over a connection with a bit rate of 12 megabits per second. Use 1 byte = 8 bits.",question:"How long does the transfer take?",choices:["24 seconds","3 seconds","0.375 seconds","432 seconds"],why:["36 megabytes is 288 megabits, and 288 \xF7 12 = 24 seconds.","3 seconds divides megabytes by megabits per second. The size must be changed to bits first.","0.375 seconds divides by 8 instead of multiplying. Each byte is 8 bits, so the bit count is larger.","432 multiplies the size by the rate. Time is size divided by rate."],answer:0},{id:"bi4m-02",skill:"internet",type:"mcq",difficulty:"moderate",stem:"A family's movies play smoothly when one person streams, but they pause to load when four people stream at the same time.",question:"What is the most likely cause?",choices:["The bandwidth is not enough for four streams","The movies are stored on the family's own devices","The latency goes down when more people stream","The Internet is closed to more than one device"],why:["Each stream needs a share of the connection. Four streams together ask for more data per second than the bandwidth allows.","Streamed movies come from a server over the Internet, which is why the connection matters.","Lower latency would make delays shorter, not cause pauses.","Many devices in one home can use the Internet at once. The limit is how much data the connection carries."],answer:0},{id:"bi4m-03",skill:"internet",type:"mcq",difficulty:"easy",question:"Which of the following uses the Internet but is not part of the World Wide Web?",choices:["An email sent from a mail app","A news article read in a browser","A video page opened from a link","A school website's home page"],why:["A mail app sends email over the Internet with email protocols, not as linked web pages.","An article opened in a browser is a web page, so it is part of the web.","A page reached by a link is a web page, which is the web.","A website's home page is part of the web."],answer:0},{id:"bi4m-04",skill:"ip-routing",type:"mcq",difficulty:"difficult",stem:"A network has these direct connections between devices G through N.",code:`G-H   G-I   G-J   H-I
I-J   H-K   J-L   K-L
K-M   L-M   L-N   K-N
M-N`,question:"What is the fewest number of connections that must fail before G can no longer reach N?",choices:["2","1","3","4"],why:["Every path from G to N crosses either H-K or J-L. If both fail, G, H, I, and J are cut off from the rest.","No single connection is on every path. If H-K fails, the path G-J-L-N still works.","G and N each have three connections, but cutting the two links H-K and J-L in the middle is enough.","Two failures already cut every path, so four are more than the fewest needed."],answer:0},{id:"bi4m-05",skill:"ip-routing",type:"mcq",difficulty:"moderate",stem:"A router in the middle of a busy network stops working, but messages keep reaching their destinations by other routes.",question:"Which property of the network does this show?",choices:["Fault tolerance","Bandwidth","Latency","Data compression"],why:["A fault tolerant network keeps working when a part fails, because redundant paths let data go around the failure.","Bandwidth is how much data a connection can carry per second. It says nothing about surviving a failure.","Latency is the time data takes to arrive, not the ability to keep working after a failure.","Compression makes data smaller. It does not create other routes."],answer:0},{id:"bi4m-06",skill:"ip-routing",type:"mcq",difficulty:"moderate",stem:"A network has these direct connections between devices V, W, X, and Y.",code:`V-W   V-X   W-X
W-Y   X-Y`,question:"How many different paths from V to Y visit no device more than once?",choices:["4","2","3","5"],why:["The paths are V-W-Y, V-X-Y, V-W-X-Y, and V-X-W-Y.","Two counts only the short paths. V-W-X-Y and V-X-W-Y also reach Y without repeating a device.","Three misses one of the longer paths. Both V-W-X-Y and V-X-W-Y count.","There is no fifth path. Any other route would visit a device twice."],answer:0},{id:"bi4m-07",skill:"packets-web",type:"mcq",difficulty:"moderate",stem:"A student downloads a program installer. If any part of the file is missing, the installer will not run.",question:"Which protocol fits this download best, and why?",choices:["TCP, since it makes sure every packet arrives","UDP, since it is faster and skips lost packets","DNS, since it checks that the file is complete","IP, since it puts the packets back in order"],why:["TCP checks that all packets arrive and resends any that are lost, so the file is complete.","Skipping lost packets would leave holes in the installer, and it would not run.","DNS only finds IP addresses for domain names. It does not check files.","IP addresses and routes packets. Putting them in order and resending lost ones is TCP's job."],answer:0},{id:"bi4m-08",skill:"packets-web",type:"mcq",difficulty:"difficult",stem:"A student can open a website by typing its IP address into the browser, but not by typing its domain name.",question:"Which part of the system is most likely failing?",choices:["DNS","HTTP","The website's server","The student's connection"],why:["DNS turns a domain name into an IP address. Since the IP address works, the name lookup is what fails.","HTTP works, since the page loads when the IP address is typed.","The server is running, since the page loads by its IP address.","The connection works, since the page loads by its IP address."],answer:0},{id:"bi4m-09",skill:"packets-web",type:"mcq",difficulty:"easy",question:"Why is data on the Internet sent in packets instead of as one large block?",choices:["Packets can take different routes and be resent alone","Packets cannot be read by anyone except the receiver","A single block would be too large to store on a server","Packets always arrive in the same order they were sent"],why:["Small packets share the network well, can each take an open route, and only a lost packet has to be sent again.","Packets are not hidden by being packets. Encryption is what keeps data private.","Servers store large files all the time. Packets are about sending data, not storing it.","Packets often arrive out of order and are put back in order at the receiver."],answer:0},{id:"bi4m-10",skill:"protocols",type:"mcq",difficulty:"difficult",stem:"A small company builds a new web browser. Its programmers write code for HTTP but none for routing or delivering packets, and the browser works on networks around the world.",question:"Why does this work?",choices:["HTTP relies on TCP and IP to deliver its messages","HTTP sends each message over its own private cable","The browser's company owns the routers it connects to","Web pages are stored inside the browser in advance"],why:["Protocols are layered. HTTP passes its messages to TCP and IP, which already handle delivery and routing on any network.","HTTP is a set of rules, not a cable. Messages share the same networks as all other traffic.","No browser maker owns the Internet's routers. Open protocols let the browser use networks run by others.","Pages come from servers over the network each time they are requested."],answer:0},{id:"bi4m-11",skill:"protocols",type:"mcq",difficulty:"easy",question:"Which of the following is an open protocol used on the Internet?",choices:["TCP","A router","A web browser","A domain name"],why:["TCP is a published set of rules for delivering packets reliably, open for anyone to use.","A router is a device that follows protocols, not a protocol itself.","A browser is a program that uses protocols such as HTTP.","A domain name is a label for a site, not a set of rules."],answer:0},{id:"bi4m-12",skill:"protocols",type:"mcq",difficulty:"moderate",stem:"Over ten years, billions of phones, watches, and home sensors joined the Internet without a redesign of how it works.",question:"Which property of the Internet does this show?",choices:["Scalability","Low latency","Data privacy","Sequential computing"],why:["Scalability is the ability to grow to meet new demand. The Internet's open protocols let new devices join without changing its design.","Latency is how long data takes to arrive. It says nothing about adding devices.","Privacy is about who can see data, not about how many devices can connect.","Sequential computing runs steps one at a time. It is not a property of how a network grows."],answer:0},{id:"bi4m-13",skill:"parallel",type:"mcq",difficulty:"moderate",stem:"Five independent tasks run on two processors. Processor 1 runs tasks of 16, 28, and 14 seconds. Processor 2 runs tasks of 36 and 18 seconds.",question:"How long does it take for all five tasks to finish?",choices:["58 seconds","54 seconds","36 seconds","112 seconds"],why:["The processors work at the same time, so the work is done when the slower one finishes. Processor 1 needs 16 + 28 + 14 = 58 seconds.","54 seconds is when processor 2 finishes, but processor 1 is still working until 58.","36 seconds is the longest single task. Each processor runs its tasks one after another.","112 seconds is the time on one processor. Two processors running at once take less time."],answer:0},{id:"bi4m-14",skill:"parallel",type:"mcq",difficulty:"difficult",stem:"Five independent tasks run on three processors. Processor 1 runs a 54 second task, processor 2 runs tasks of 32 and 26 seconds, and processor 3 runs tasks of 38 and 17 seconds.",question:"What is the speedup compared with running all five tasks on one processor?",choices:["About 2.88","About 3.09","Exactly 3.00","About 0.35"],why:["Sequential time is 167 seconds. The slowest processor, number 2, takes 58 seconds. 167 \xF7 58 \u2248 2.88.","3.09 is 167 \xF7 54, which uses the fastest processor. All work is done only when the slowest one finishes.","A speedup of 3 needs all three processors to finish at the same time, and here they do not.","0.35 is 58 \xF7 167, the ratio upside down. Speedup is sequential time divided by parallel time."],answer:0},{id:"bi4m-15",skill:"parallel",type:"mcq",difficulty:"easy",question:"Which is the main advantage of a parallel solution over a sequential one?",choices:["It can finish large jobs in less time","It always uses less electricity in total","It removes every error from the program","It needs only one processor to run"],why:["Running parts of a job at the same time lets the whole job finish sooner.","Several processors running at once often use as much power or more. The gain is in time.","Splitting work across processors does not fix errors in the code.","Parallel computing needs more than one processor, or the parts could not run at the same time."],answer:0}]};var zn={form:!0,items:[{id:"bi5m-01",skill:"innovations",type:"mcq",difficulty:"easy",stem:"A translation app lets tourists read menus and signs in any language with a phone camera. Within a year, a city's paid tour interpreters lose many of their regular clients.",question:"Which statement best describes the app's effects?",choices:["It helps one group, harms another","It is harmful to everyone it reaches","It is beneficial to everyone it reaches","Its effects are neutral for both groups"],why:["Tourists gain easy translation, while interpreters lose business. One innovation has two different effects.","Tourists clearly benefit, so the app is not harmful to everyone.","The interpreters are harmed, so the app is not beneficial to everyone.","Both groups are clearly affected, one for better and one for worse."],answer:0},{id:"bi5m-02",skill:"innovations",type:"mcq",difficulty:"difficult",stem:"A social media feed ranks posts by how often each user clicks on similar posts. Over time, many users see mostly posts that agree with views they already hold.",question:"Which best describes this outcome?",choices:["An unintended effect of ranking by clicks","A planned goal to show only one viewpoint","A bug that hides posts from new accounts","A network delay that slows older posts"],why:["The ranking aimed to show interesting posts. Narrowing what users see was a side effect, not the goal.","The feed rewards clicks, not a viewpoint. Each user's narrow feed reflects that user's own clicks.","The ranking works as written, and the scenario says nothing about new accounts.","Delay affects how fast posts load, not which views appear in the feed."],answer:0},{id:"bi5m-03",skill:"crowd",type:"mcq",difficulty:"difficult",stem:"An astronomy project posts telescope photos online and asks volunteers to label each galaxy's shape. Every photo is shown to at least 20 different volunteers.",question:"Which is the best reason to show each photo to many volunteers?",choices:["Many answers per photo catch one person's mistakes","Each photo needs many tries before it fully loads","Volunteers are paid more for each repeated answer","Repeating photos makes the data set take less space"],why:["Volunteers are not experts, so the project trusts the label most of them agree on.","Loading a photo has nothing to do with how many people label it.","Citizen science volunteers are usually unpaid. Repetition is about accuracy.","Collecting more labels makes the data set larger, not smaller."],answer:0},{id:"bi5m-04",skill:"divide",type:"mcq",difficulty:"moderate",question:"Which town policy would most reduce the digital divide among its residents?",choices:["Fund free library Wi-Fi and computers","Move all town services to a phone app only","Raise the price of home broadband plans","Require residents to buy their own laptops"],why:["Public computers and free Wi-Fi give access to residents who lack devices or service at home.","An app-only policy shuts out residents without smartphones, which widens the divide.","Higher prices push more families offline, which widens the divide.","Requiring a purchase does nothing for residents who cannot afford one."],answer:0},{id:"bi5m-05",skill:"divide",type:"mcq",difficulty:"difficult",stem:"A survey in a suburb where every household has broadband finds that adults over 75 use online banking far less than adults under 40.",question:"Which factor of the digital divide does this most likely show?",choices:["Demographic: comfort with technology","Geographic: distance from network lines","Socioeconomic: cost of a home connection","Technical: banks block older devices"],why:["Every home has the same service, so the difference likely comes from age and experience with technology.","All the households are in the same suburb with broadband, so distance is not the cause.","Every household already has a connection, so its cost is not what separates the groups.","Banks do not block devices by the owner's age. The difference is in who chooses or knows how to use the service."],answer:0},{id:"bi5m-06",skill:"mlbias",type:"mcq",difficulty:"moderate",stem:"An email spam filter was trained almost entirely on English emails. It marks many ordinary Spanish emails as spam.",question:"Which best explains this?",choices:["Its training data had few Spanish emails","Spanish emails take more bits to store","Spanish speakers turned the filter on","The filter counts words, not letters"],why:["A model handles poorly the kinds of input missing from its training data.","Storage size does not decide whether an email looks like spam.","Who turns a filter on does not change what it learned.","How the filter counts text does not explain why one language is treated worse."],answer:0},{id:"bi5m-07",skill:"mlbias",type:"mcq",difficulty:"moderate",stem:'A team member says, "The program only follows the data, so its decisions cannot be biased."',question:"Which response is most accurate?",choices:["The data can carry human bias into it","Programs are biased only in older languages","The claim holds for any data set over 1,000 rows","Bias can enter only through the user interface"],why:["Data records past human choices. A program that learns from it can repeat any bias in those choices.","The language does not create or remove bias. The data and design choices do.","A large data set with a skew keeps the skew. Size alone does not remove bias.","Bias usually enters through the data and the design of the algorithm, not the screen."],answer:0},{id:"bi5m-08",skill:"copyright",type:"mcq",difficulty:"difficult",stem:"A band releases a song under a CC BY-SA license (Attribution, ShareAlike). A student remixes the song for a video to post online.",question:"Which must be true of the remix?",choices:["It credits the band and uses the same license","It stays private and is never posted","It may use any license the student picks","It may skip credit since a remix is new work"],why:["BY requires credit, and SA requires the new work to be shared under the same license.","CC BY-SA allows sharing, so the remix can be posted.","ShareAlike requires the same license, not any license.","BY requires credit for any use, including a remix."],answer:0},{id:"bi5m-09",skill:"copyright",type:"mcq",difficulty:"easy",stem:"A teacher finds an old novel whose copyright has expired, so it is now in the public domain.",question:"Which of the following is true?",choices:["Anyone may copy and share it","Only the publisher may print copies","Copies need a paid license from the author","It may be read but never quoted in print"],why:["Public domain works have no copyright, so anyone may use them without permission.","No one holds exclusive rights to a public domain work.","No license is needed once copyright has expired.","Public domain works may be quoted, copied, and reused."],answer:0},{id:"bi5m-10",skill:"privacy",type:"mcq",difficulty:"easy",stem:"A free weather app asks for access to the phone's location at all times, even when the app is closed.",question:"Which privacy risk does this create?",choices:["It can log everywhere the user goes","It will use up the user's data plan","It can read the user's saved passwords","It will stop showing other cities"],why:["Constant location access lets the app record a history of the user's movements, which can be sold or leaked.","Location updates use very little data. The risk is the record they create.","Location permission does not grant access to stored passwords.","Location access does not limit which forecasts the app can show."],answer:0},{id:"bi5m-11",skill:"privacy",type:"mcq",difficulty:"moderate",stem:"A search engine saves every search a user makes and ties the searches to the user's signed-in account.",question:"Which of the following is true about this saved history?",choices:["It can reveal health or money worries","It is deleted once the browser closes","It cannot be linked to the account","It is visible only to the user"],why:["Searches show what a person wonders about, including illnesses and debts, so the history is sensitive.","The scenario says the engine saves the searches. Closing the browser does not delete them.","The searches are tied to the account, so they are linked to the user.","The company that stores the history can read it and may use it, for example for ads."],answer:0},{id:"bi5m-12",skill:"attacks",type:"mcq",difficulty:"moderate",stem:"A text message says a package could not be delivered. It links to a page asking for a credit card number to pay a small fee and reschedule.",question:"Which is the safest response?",choices:["Visit the carrier's real website to check","Enter the card since the fee is small","Reply to ask whether the text is real","Tap the link but leave the card blank"],why:["This looks like phishing. Going to the carrier's site directly avoids the attacker's page.","Any card number entered goes to the attacker, whatever the fee.","Replying tells the attacker the number is active, and the attacker will claim the text is real.","Opening the link can still expose the phone to the attacker's site."],answer:0},{id:"bi5m-13",skill:"attacks",type:"mcq",difficulty:"moderate",stem:"A coffee shop's staff set up one wireless network, BeanCafe. A customer sees two networks: BeanCafe and BeanCafe_Guest_Free.",question:"What is BeanCafe_Guest_Free most likely?",choices:["A rogue access point","A certificate authority","A keylogging program","A DNS lookup server"],why:["A wireless network the owners did not set up, named to look official, is a classic rogue access point.","A certificate authority verifies websites' keys. It does not appear as a Wi-Fi network.","A keylogger is software on a device, not a wireless network.","A DNS server turns domain names into IP addresses. It does not appear in a Wi-Fi list."],answer:0},{id:"bi5m-14",skill:"crypto",type:"mcq",difficulty:"moderate",stem:"A Caesar cipher replaces each letter with the letter 2 places later in the alphabet, wrapping from Z back to A.",question:"What does MAZE become?",choices:["OCBG","KYXC","NBAF","OCAG"],why:["M moves to O, A to C, Z wraps to B, and E to G.","KYXC shifts each letter 2 places back, which is how to decrypt.","NBAF shifts each letter only 1 place.","OCAG shifts Z only 1 place. Z wraps to A and then on to B."],answer:0},{id:"bi5m-15",skill:"crypto",type:"mcq",difficulty:"easy",stem:"Two friends agree in person on one secret key. They use that same key both to encrypt and to decrypt their messages.",question:"Which kind of encryption is this?",choices:["Symmetric encryption","Public key encryption","A certificate authority","Multifactor authentication"],why:["Symmetric encryption uses one shared key for both encrypting and decrypting.","Public key encryption uses a pair of keys: a public one to encrypt and a private one to decrypt.","A certificate authority vouches for public keys. It is not a way to encrypt.","Multifactor authentication is a way to log in, not a way to encrypt messages."],answer:0}]};var Xn={form:!0,items:[{id:"pe3a-01",skill:"bits",type:"mcq",difficulty:"easy",stem:"A seed library gives each of its 1,500 seed varieties its own binary code. Every code uses the same number of bits.",question:"What is the fewest bits each code can use?",choices:["11","10","12","750"],why:["10 bits give 2^10 = 1,024 codes, which is too few. 11 bits give 2,048, which covers 1,500.","10 bits give only 1,024 different codes, so 476 varieties would have no code.","12 bits work, but 11 bits already give 2,048 codes, so 12 is not the fewest.","Each added bit doubles the number of codes. 750 is half of 1,500, which mixes up bits with values."],answer:0},{id:"pe3a-02",skill:"pc-vars",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`a \u2190 17
b \u2190 a MOD 5
a \u2190 a - b * 3
b \u2190 b + a MOD 4
DISPLAY(a)
DISPLAY(b)`,question:"What is displayed?",choices:["11 5","11 2","45 3","11 1"],why:["17 MOD 5 is 2. Then a is 17 minus 6, which is 11. 11 MOD 4 is 3, so b becomes 2 plus 3, which is 5.","b is assigned again on line 4, so it does not stay 2. It becomes 2 plus (11 MOD 4), which is 5.","45 comes from (17 minus 2) times 3. Multiplication happens before subtraction, so a is 17 minus 6.","1 comes from (2 plus 11) MOD 4. MOD happens before addition, so b is 2 plus 3."],answer:0},{id:"pe3a-03",skill:"crd-collab",type:"mcq",difficulty:"easy",stem:"Before writing any code, a student team building a bike-share app for its town talks with commuters, tourists, and parents who ride with small children about what they need.",question:"What is the main benefit of talking with these groups?",choices:["The team learns needs it might miss","The app will run faster on older phones","The team will not need to test the app later","The code will be free of syntax errors"],why:["People who use the app in different ways bring perspectives the team lacks, so their needs shape the design from the start.","Talking with riders shapes what the app does. It does not change how fast the code runs.","Early input does not replace testing. The finished app still has to be tested with users.","Syntax errors come from breaking the language's rules. Talking with riders cannot prevent them."],answer:0},{id:"pe3a-04",skill:"internet",type:"mcq",difficulty:"moderate",stem:"A farm drone uploads 900 megabytes (MB) of field photos over a connection with a bandwidth of 60 megabits per second. One byte is 8 bits.",question:"About how long does the upload take, ignoring latency?",choices:["120 seconds","15 seconds","1.9 seconds","7,200 seconds"],why:["900 megabytes is 900 times 8, which is 7,200 megabits. 7,200 divided by 60 megabits per second is 120 seconds.","15 is 900 divided by 60. Bandwidth is in megabits, so the file's megabytes must be turned into megabits first.","1.9 comes from dividing by 8 instead of multiplying by 8. A byte holds 8 bits, so there are more megabits than megabytes.","7,200 is the file's size in megabits, not a time. It still has to be divided by 60 megabits per second."],answer:0},{id:"pe3a-05",skill:"robot",type:"mcq",difficulty:"easy",stem:"The robot (\u25B6) starts in row 5, column 1, facing right. Each . is an open square, and every square is open.",code:`    1 2 3 4 5
1   . . . . .
2   . . . . .
3   . . . . .
4   . . . . .
5   \u25B6 . . . .

REPEAT 2 TIMES
{
  MOVE_FORWARD()
  MOVE_FORWARD()
  ROTATE_LEFT()
  MOVE_FORWARD()
}`,question:"Where does the robot end, and which way does it face?",choices:["Row 2, column 2, facing left","Row 2, column 3, facing left","Row 4, column 3, facing up","Row 2, column 2, facing up"],why:["Pass 1 moves right to column 3, turns to face up, and moves to row 4. Pass 2 moves up to row 2, turns to face left, and moves to column 2.","The last command in each pass is a move, so after turning left in row 2 the robot moves on to column 2.","Row 4, column 3 is where the robot is after one pass. The loop runs twice.","The second ROTATE_LEFT turns the robot from facing up to facing left before its last move."],answer:0},{id:"pe3a-06",skill:"copyright",type:"mcq",difficulty:"moderate",stem:"A student remixes a drawing licensed CC BY-SA (Creative Commons Attribution, ShareAlike) into a new poster and wants to post the poster online.",question:"What does the license require?",choices:["Credit the artist and share the poster under CC BY-SA","Credit the artist, and any license may be used","Nothing, since remixing makes the poster a new work","Pay the artist before the poster can be posted"],why:["BY requires credit to the creator, and SA (ShareAlike) requires the new work to carry the same license.","BY is met by the credit, but SA limits the poster to the same CC BY-SA license.","A remix is built on the drawing, so the drawing's license terms still apply to it.","Creative Commons licenses grant use for free as long as the terms are followed."],answer:0},{id:"pe3a-07",skill:"pc-cond",type:"mcq",difficulty:"difficult",stem:"A harbor app sets safe with the following statement.",code:"safe \u2190 NOT (wind > 40 OR waves \u2265 3)",question:"Which statement always gives safe the same value?",choices:["safe \u2190 (wind \u2264 40) AND (waves < 3)","safe \u2190 (wind \u2264 40) OR (waves < 3)","safe \u2190 (wind < 40) AND (waves \u2264 3)","safe \u2190 (wind \u2264 40) AND (waves \u2264 3)"],why:["NOT (A OR B) is the same as (NOT A) AND (NOT B). The opposite of wind > 40 is wind \u2264 40, and the opposite of waves \u2265 3 is waves < 3.","With OR, wind 50 and waves 1 gives true, but the original gives false because the wind is over 40. NOT turns the OR into AND.","wind 30 and waves 3 gives true here, but the original gives false because waves \u2265 3. The opposite of > is \u2264, and the opposite of \u2265 is <.","waves 3 gives true here, but in the original waves \u2265 3 makes safe false. The opposite of waves \u2265 3 is waves < 3."],answer:0},{id:"pe3a-08",skill:"compression",type:"mcq",difficulty:"moderate",stem:"A sprite editor stores each row of pixels with run-length encoding: each run of one color becomes its length and then its letter. For example, GGGRR becomes 3G2R.",question:"For which row is the encoded version LONGER than the row itself?",choices:["GBGBGRRG","GGGBBBRRR","GGGGGGGGBB","RRGGGGBBBB"],why:["The row has 7 runs, most of length 1, so it encodes as 1G1B1G1B1G2R1G. That is 14 characters for an 8 pixel row.","Three runs of 3 encode as 3G3B3R, which is 6 characters for 9 pixels.","Two long runs encode as 8G2B, which is 4 characters for 10 pixels.","Three runs encode as 2R4G4B, which is 6 characters for 10 pixels."],answer:0},{id:"pe3a-09",skill:"crd-errors",type:"mcq",difficulty:"moderate",stem:"skipFirst is meant to return the sum of every value in nums except the first one. nums always has at least two values.",code:`PROCEDURE skipFirst(nums)
{
  sum \u2190 0
  i \u2190 2
  REPEAT LENGTH(nums) - 2 TIMES
  {
    sum \u2190 sum + nums[i]
    i \u2190 i + 1
  }
  RETURN(sum)
}`,question:"Which call shows that the procedure has an error?",choices:["skipFirst([2, 4, 6])","skipFirst([4, 6, 0])","skipFirst([7, 0])","skipFirst([3, 5, 2, 0])"],why:["The loop runs one time too few, so it never adds the last value. The call should return 10 but returns 4.","The skipped last value is 0, so the call still returns the right sum, 6.","The loop runs 0 times and returns 0, which is right because the only value after the first is 0.","The loop adds 5 and 2 and skips the last value, 0, so it returns 7, which is right."],answer:0},{id:"pe3a-10",skill:"attacks",type:"mcq",difficulty:"moderate",stem:"A student installs a free flashlight app. It works as a flashlight, but it also quietly sends the phone's contact list to an unknown server. It does not copy itself into other apps or files.",question:"Which best describes the flashlight app?",choices:["Malware hidden inside a useful app","A virus that spreads to other files","A phishing email asking for data","A rogue Wi-Fi access point"],why:["Malware is software meant to harm a device or its user. This app hides a harmful action behind a useful feature.","A virus copies itself into other programs or files, and this app does not.","Phishing tricks a person into giving up information, often by email. This app takes the data without asking.","A rogue access point is a fake wireless network. The flashlight app is a program on the phone."],answer:0},{id:"pe3a-11",skill:"pc-loops",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`n \u2190 1
count \u2190 0
REPEAT UNTIL (n > 50)
{
  n \u2190 n * 3 - 1
  count \u2190 count + 1
}
DISPLAY(count)
DISPLAY(n)`,question:"What is displayed?",choices:["5 122","4 41","5 41","6 365"],why:["n goes 1, 2, 5, 14, 41, 122. The loop stops once n is 122, after 5 passes.","After 4 passes n is 41, but 41 > 50 is false, so the loop runs once more.","count is 5, but n is updated on the fifth pass too, from 41 to 122.","The condition is checked before each pass. Once n is 122 the loop stops, so 365 is never reached."],answer:0},{id:"pe3a-12",skill:"limits",type:"mcq",difficulty:"moderate",stem:"A scoreboard stores each team's score as a 6-bit unsigned whole number. A team has 58 points and scores 9 more.",question:"Which best describes what happens?",choices:["An overflow error, since 6 bits hold at most 63","A roundoff error, since 67 is not exact in binary","No error, since 6 bits hold values up to 64","No error, since 67 is less than 2 to the 7th power"],why:["6 bits give 2^6 = 64 values, 0 to 63. A sum of 67 needs 7 bits, which causes an overflow error.","Whole numbers are stored exactly in binary. Roundoff errors happen with real numbers such as 0.1.","6 bits give 64 different values, but they start at 0, so the largest is 63.","2^7 would matter for 7 bits. This scoreboard uses 6 bits, so the limit is 63."],answer:0},{id:"pe3a-13",skill:"ip-routing",type:"mcq",difficulty:"difficult",stem:"In a small network, each line below is a direct connection between two devices.",code:`A \u2194 B     A \u2194 C
B \u2194 D     C \u2194 D
C \u2194 E     D \u2194 F
E \u2194 F`,question:"Which pair of failed connections would leave A with no path to F?",choices:["C to E and D to F","A to B and C to D","B to D and C to E","C to D and E to F"],why:["Every path into F uses D to F or E to F. With D to F gone, F is reached only through E, and E connects only to C and F, so losing C to E cuts F off.","A still reaches F along A, C, E, F.","A still reaches F along A, C, D, F.","A still reaches F along A, B, D, F."],answer:0},{id:"pe3a-14",skill:"pc-proc",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`PROCEDURE shift(code, k)
{
  RETURN((code + k) MOD 26)
}

x \u2190 shift(23, 5)
y \u2190 shift(x, shift(4, 24))
DISPLAY(y)`,question:"What is displayed?",choices:["4","2","56","0"],why:["shift(23, 5) is 28 MOD 26, which is 2. shift(4, 24) is also 2. Then shift(2, 2) is 4.","2 is the value of x, and also of shift(4, 24). y is shift(2, 2), which is 4.","56 is 23 plus 5 plus 4 plus 24 with no MOD. Each call applies MOD 26 to its sum.","0 is shift(2, 24), which uses 24 as k. The second argument is the result of shift(4, 24), which is 2."],answer:0},{id:"pe3a-15",skill:"innovations",type:"mcq",difficulty:"easy",stem:"Read the passage. A ferry line launched TideTap, a phone app that replaces paper tickets. Riders show a QR code on their phone at the dock. The app stores each rider's name, payment card, and every trip, and it uses the phone's GPS during crossings to show arrival times. The ferry line will stop selling paper tickets next year.",question:"Which is a harmful effect of TideTap that its designers most likely did not intend?",choices:["A rider whose phone dies at the dock cannot board","Riders see arrival times while they cross","The ferry line prints far fewer paper tickets","The ferry line learns which crossings are busiest"],why:["The ticket lives only on the phone, so a dead battery means no ticket. The designers built the app to help riders, so this harm is unintended.","Showing arrival times is a benefit the app was built to give.","Printing fewer tickets is a benefit and a planned result of replacing them.","Trip records were meant to give the ferry line this information. It is an intended effect."],answer:0},{id:"pe3a-16",skill:"privacy",type:"mcq",difficulty:"moderate",stem:"TideTap is a ferry ticket app that stores each rider's name, payment card, every trip, and GPS location during crossings. The ferry line sells trip records with names and card numbers removed.",question:"Why could a buyer still identify some riders?",choices:["Trip times and docks can be matched with other data sets","Removing names also removes any data about trips","QR codes contain each rider's home address","GPS works only when a rider's name is attached"],why:["A rider who leaves the same dock at 7:10 every weekday leaves a pattern. Combining that pattern with other data, such as photos or posts, can point to one person.","The trips are what the buyer pays for. Removing names leaves the trip data in place.","The passage does not say the QR code holds an address. It is a ticket shown at the dock.","GPS records location whether or not a name is attached to the data."],answer:0},{id:"pe3a-17",skill:"divide",type:"mcq",difficulty:"moderate",stem:"TideTap is a ferry ticket app that replaces paper tickets. Next year the ferry line will stop selling paper tickets.",question:"How could ending paper tickets widen the digital divide?",choices:["Riders without a smartphone lose an easy way to ride","Riders with new phones get faster GPS readings","The app's servers need more electricity","Paper tickets cost the ferry line more to print"],why:["The digital divide is the gap between people who have access to computing devices and the Internet and people who do not. Requiring a smartphone shuts out riders on the wrong side of that gap.","A small speed difference between phones does not keep anyone from using the service.","Electricity use is an environmental effect, not a gap in who can get access to technology.","Printing costs affect the ferry line's budget, not riders' access to technology."],answer:0},{id:"pe3a-18",skill:"data-use",type:"mcq",difficulty:"moderate",stem:"A birding club's data set has 2,000 rows. Each row is one sighting, with these columns: date, species, county, count of birds, and observer ID.",question:"Which question can NOT be answered using only this data set?",choices:["Why did heron sightings drop in one county?","Which county reported the most herons in May?","How many observers reported at least one heron?","On which date was the largest single count logged?"],why:["The data shows that sightings dropped, but nothing in the columns records a cause, such as weather or new buildings.","Filter to herons in May, then total the count column for each county.","Filter to herons, then count the different observer IDs.","Find the largest value in the count column and read its date."],answer:0},{id:"pe3a-19",skill:"algo-search",type:"mcq",difficulty:"difficult",stem:"A sorted list of ferry ticket numbers grows from 600 numbers to 1,200 numbers.",question:"In the worst case, how does the number of items examined change for each search method?",choices:["Binary search: 1 more. Linear search: 600 more.","Binary search: 600 more. Linear search: 1 more.","Binary search: 2 times as many. Linear search: 1 more.","Both methods examine exactly twice as many."],why:["Binary search halves the list each step, so doubling the list adds one step (10 to 11). Linear search may check every item, so it goes from 600 to 1,200.","This switches the two methods. Linear search grows with the list's length, and binary search grows very slowly.","Binary search does not double when the list doubles. One extra halving step handles twice as many items.","Only linear search doubles. Binary search goes from 10 items examined to 11."],answer:0},{id:"pe3a-20",skill:"crypto",type:"mcq",difficulty:"moderate",stem:"A clinic sends lab results to a patient's phone app using public key encryption. The app made a key pair and gave the clinic its public key.",question:"Which key should the clinic use to encrypt the results so that only the app can read them?",choices:["The app's public key","The app's private key","The clinic's private key","The clinic's public key"],why:["A message encrypted with the app's public key can be decrypted only with the app's private key, which never leaves the app.","The private key stays secret on the app. The clinic never has it, so it cannot use it.","Anyone with the clinic's public key could decrypt this, so the results would not be private.","Only the clinic's private key could decrypt this, so the app could not read the results."],answer:0},{id:"pe3a-21",skill:"pc-lists",type:"mcq",difficulty:"difficult",stem:"Consider the following code segment.",code:`vals \u2190 [10, 20, 30, 40, 50]
j \u2190 2
REPEAT 2 TIMES
{
  REMOVE(vals, j)
  APPEND(vals, vals[j])
  j \u2190 j + 1
}
DISPLAY(vals)`,question:"What is displayed?",choices:["[10, 30, 50, 30, 50]","[10, 30, 40, 50, 30]","[10, 30, 50, 20, 40]","[10, 40, 50, 30, 40]"],why:["Pass 1 removes 20, so 30 slides to index 2 and is appended: [10, 30, 40, 50, 30]. Pass 2 removes 40 at index 3, so 50 slides there and is appended.","This is the list after one pass. The loop runs twice, so j becomes 3 and a second item is removed and copied.","This appends the removed values, 20 and 40. APPEND runs after REMOVE, so it copies the item that slid into index j.","This removes at index 2 both times. j goes up by 1 after the first pass, so the second REMOVE uses index 3."],answer:0},{id:"pe3a-22",skill:"bigdata",type:"mcq",difficulty:"moderate",stem:"A music service picks which new songs to promote to all of its listeners using data on what its users stream. Most of its users are 15 to 25 years old.",question:"Which is the most likely problem with this approach?",choices:["Songs older listeners like may be overlooked","Too many streams will overflow its storage","Song choices cannot be stored as digital data","Streaming data is always less accurate than surveys"],why:["The data reflects who uses the service, not all listeners. Older listeners stream little on it, so their tastes barely show up in the data.","Stream records are small, and the service's storage can easily hold them. The problem is who is missing from the data.","Each stream is recorded as data, such as the song, the user, and the time.","Nothing suggests surveys are more accurate. The issue is which listeners are underrepresented."],answer:0},{id:"pe3a-23",skill:"parallel",type:"mcq",difficulty:"difficult",stem:"Five independent tasks take 48, 36, 30, 22, and 14 seconds. They run in parallel on two processors. Each task runs on one processor from start to finish, and a processor runs one task at a time.",question:"What is the least total time needed to finish all five tasks?",choices:["78 seconds","75 seconds","48 seconds","150 seconds"],why:["The best split is 48 and 30 on one processor (78 seconds) and 36, 22, and 14 on the other (72 seconds). The run ends when the slower processor finishes.","75 is half of 150, but no group of these tasks adds to exactly 75. The closest split leaves one processor at 78.","48 seconds would need the other four tasks, 102 seconds of work, to finish in 48 seconds on one processor.","150 seconds is the time on one processor. Two processors share the work."],answer:0},{id:"pe3a-24",skill:"algo-hard",type:"mcq",difficulty:"moderate",stem:"A coach splits 40 players into two teams whose total skill ratings should be as close as possible. Checking every possible split would take far too long, so a program gives each player, strongest first, to the team with the lower total so far.",question:"Which statement about the program's approach is true?",choices:["It is a heuristic that may not find the closest split","It always finds the closest split, one player at a time","It is needed because the problem is undecidable","Checking every split of 40 players is reasonable time"],why:["This shortcut is a heuristic: it finds a good split quickly, but an early choice can leave a gap that later players cannot close.","Making the best choice for each player does not guarantee the best overall split.","An algorithm can find the closest split by checking every split. The problem is decidable but takes unreasonable time.","The number of possible splits grows exponentially with the number of players, so 40 players give far more splits than any computer can check."],answer:0},{id:"pe3a-25",skill:"sim",type:"mcq",difficulty:"difficult",stem:"A weather simulation should make each day rainy 15% of the time.",question:"Which statement sets rain to true with a probability of exactly 15%?",choices:["rain \u2190 RANDOM(1, 20) \u2264 3","rain \u2190 RANDOM(1, 20) < 3","rain \u2190 RANDOM(1, 100) < 15","rain \u2190 RANDOM(0, 20) \u2264 3"],why:["RANDOM(1, 20) gives 20 equally likely values. 1, 2, and 3 are 3 of them, and 3 out of 20 is 15%.","< 3 allows only 1 and 2, which is 2 out of 20, or 10%.","< 15 allows 1 to 14, which is 14 out of 100, or 14%.","RANDOM(0, 20) gives 21 values. 0 to 3 are 4 of them, and 4 out of 21 is about 19%."],answer:0}]};var jn={form:!0,items:[{id:"pe3b-01",skill:"crd-purpose",type:"mcq",difficulty:"easy",stem:"A museum kiosk draws a floor map on its screen. When a visitor taps a room on the map, the kiosk looks up that room's exhibits and lists them below the map.",question:"Which of these is an event?",choices:["A visitor tapping a room on the map","The exhibit list shown below the map","Looking up the room's exhibits","Drawing the map on the screen"],why:["An event is an action that starts part of a program running. The tap triggers the lookup.","The list on screen is an output, which the program produces.","The lookup is code that runs in response to the tap, not the event itself.","Drawing the map is output the program produces before any tap."],answer:0},{id:"pe3b-02",skill:"pc-cond",type:"mcq",difficulty:"difficult",stem:"A science museum computes ticket prices with this procedure.",code:`PROCEDURE price(age, isMember)
{
  IF (age < 12)
  {
    cost \u2190 2
  }
  ELSE
  {
    IF (isMember AND age \u2265 65)
    {
      cost \u2190 3
    }
    ELSE
    {
      IF (isMember)
      {
        cost \u2190 5
      }
      ELSE
      {
        cost \u2190 8
      }
    }
  }
  RETURN(cost)
}

DISPLAY(price(70, false) + price(11, true) + price(40, true))`,question:"What is displayed?",choices:["15","10","18","8"],why:["price(70, false) is 8 because a visitor who is not a member pays full price at any age. price(11, true) is 2, and price(40, true) is 5. 8 plus 2 plus 5 is 15.","10 gives the 70 year old the 3 dollar price, but that needs isMember to be true as well.","18 gives the 11 year old the member price of 5. The age < 12 test comes first, so the cost is 2.","8 treats AND as OR, which gives both the 70 year old and the 40 year old member the 3 dollar price."],answer:0},{id:"pe3b-03",skill:"bits",type:"mcq",difficulty:"difficult",stem:"Three values are written in different number bases: binary 10011100, decimal 150, and binary 10010111.",question:"Which list puts them in order from least to greatest?",choices:["decimal 150, binary 10010111, binary 10011100","binary 10010111, decimal 150, binary 10011100","binary 10010111, binary 10011100, decimal 150","decimal 150, binary 10011100, binary 10010111"],why:["10010111 is 128 plus 16 plus 4 plus 2 plus 1, which is 151. 10011100 is 128 plus 16 plus 8 plus 4, which is 156. So 150, then 151, then 156.","10010111 is 151, which is greater than 150.","Both binary values are over 150: they are 151 and 156.","10011100 is 156 and 10010111 is 151, so this list has the binary values in the wrong order."],answer:0},{id:"pe3b-04",skill:"pc-loops",type:"mcq",difficulty:"moderate",stem:"Consider the following code segment.",code:`x \u2190 0
y \u2190 0
REPEAT UNTIL (x > 12)
{
  y \u2190 y + 1
  x \u2190 x + y
}
DISPLAY(y)
DISPLAY(x)`,question:"What is displayed?",choices:["5 15","4 10","15 5","6 21"],why:["y counts 1, 2, 3, 4, 5, and x adds each one: 1, 3, 6, 10, 15. Then 15 > 12 is true and the loop stops.","After four passes x is 10, and 10 > 12 is false, so the loop runs a fifth time.","These are the right values in the wrong order. The code displays y first, then x.","The test is checked before each pass. Once x is 15, the loop stops before a sixth pass."],answer:0},{id:"pe3b-05",skill:"packets-web",type:"mcq",difficulty:"moderate",stem:"A video call app sends its audio and video using UDP instead of TCP.",question:"Which is the most likely reason?",choices:["Resent packets would come too late","UDP checks that every packet arrives in order","TCP cannot send audio or video data","UDP packets do not need IP addresses"],why:["TCP resends lost packets and puts them in order, which adds delay. In a live call, a missing slice of sound is better than a late one, so UDP's speed is worth an occasional loss.","Checking order and delivery is what TCP does. UDP sends packets without those checks.","TCP can carry any kind of data, including audio and video files.","UDP packets still use IP addresses to be routed to the right device."],answer:0},{id:"pe3b-06",skill:"pc-lists",type:"mcq",difficulty:"difficult",stem:"Consider the following code segment.",code:`src \u2190 [3, 8, 5, 10, 6]
out \u2190 []
FOR EACH n IN src
{
  IF (n MOD 2 = 0)
  {
    INSERT(out, 1, n)
  }
  ELSE
  {
    APPEND(out, n)
  }
}
DISPLAY(out)`,question:"What is displayed?",choices:["[6, 10, 8, 3, 5]","[8, 10, 6, 3, 5]","[3, 5, 6, 10, 8]","[6, 10, 8, 5, 3]"],why:["Even values go to the front and odd values go to the end. out becomes [3], [8, 3], [8, 3, 5], [10, 8, 3, 5], then [6, 10, 8, 3, 5].","Each even value is inserted at index 1, ahead of the even values already there, so the evens end up in reverse order.","APPEND puts the odd values at the end, and INSERT at index 1 puts the even values at the front.","The odd values are appended, so they keep their order: 3, then 5."],answer:0},{id:"pe3b-07",skill:"text-analog",type:"mcq",difficulty:"moderate",stem:"A wearable heart monitor records sound by taking 4,000 samples per second. Each sample is stored with 12 bits. One byte is 8 bits.",question:"How many bytes does one minute of recording take?",choices:["360,000","2,880,000","6,000","48,000"],why:["4,000 samples times 12 bits is 48,000 bits per second. Times 60 seconds is 2,880,000 bits, and divided by 8 that is 360,000 bytes.","2,880,000 is the number of bits in a minute. It still has to be divided by 8 to get bytes.","6,000 is the number of bytes in one second. A minute has 60 seconds.","48,000 is the number of bits in one second, not the bytes in a minute."],answer:0},{id:"pe3b-08",skill:"pc-proc",type:"mcq",difficulty:"difficult",stem:"Consider the following code segment from a dungeon crawler.",code:`PROCEDURE boost(hp, potions)
{
  REPEAT potions TIMES
  {
    hp \u2190 hp + hp MOD 7
  }
  RETURN(hp)
}

hp \u2190 10
result \u2190 boost(hp, 3)
DISPLAY(hp)
DISPLAY(result)`,question:"What is displayed?",choices:["10 24","24 24","10 19","10 13"],why:["Inside boost, hp goes 10, 13, 19, 24. The parameter hp is separate from the hp outside, so the outside hp stays 10.","Changing the parameter inside the procedure does not change the variable passed in. Only result gets 24.","19 is the value after two passes. REPEAT potions TIMES runs 3 times.","13 is the value after one pass. REPEAT potions TIMES runs 3 times."],answer:0},{id:"pe3b-09",skill:"robot",type:"mcq",difficulty:"difficult",stem:"The robot (\u25B2) starts in row 5, column 1, facing up. Each . is an open square and # is a blocked square. The robot cannot move into a blocked square or off the grid.",code:`    1 2 3 4 5
1   . . # . .
2   . . . . .
3   # . # . .
4   . . . # .
5   \u25B2 # . . .

REPEAT 6 TIMES
{
  IF (CAN_MOVE(forward))
  {
    MOVE_FORWARD()
  }
  ELSE
  {
    ROTATE_RIGHT()
  }
}`,question:"Where does the robot end, and which way does it face?",choices:["Row 5, column 3, facing down","Row 4, column 3, facing down","Row 4, column 5, facing right","Row 4, column 1, facing up"],why:["Pass 1 moves up to row 4. Pass 2 is blocked and turns right. Passes 3 and 4 move to column 3. Pass 5 is blocked and turns down, and pass 6 moves to row 5, column 3.","This is where the robot is after five passes. The sixth pass finds the square below open and moves into it.","Row 4, column 4 is blocked, so the robot can never reach column 5 along row 4.","This is after the first pass only. The square above is blocked, so the next pass turns the robot right."],answer:0},{id:"pe3b-10",skill:"limits",type:"mcq",difficulty:"moderate",stem:"A game stores a player's position as a real number. Starting from 0, it adds 0.1 to the position ten times. A check of whether the position equals 1.0 then gives false.",question:"Which best explains this?",choices:["Each 0.1 is stored inexactly in binary","The position overflowed after the ten additions","Real numbers are always rounded to whole numbers","The = operator does not work on real numbers"],why:["0.1 has no exact binary form, so each addition carries a tiny roundoff error. The errors add up, and after ten additions the sum is just under 1.0.","Overflow happens when a value is too large for its bits. 1.0 is a small number.","If the position were rounded to a whole number, 0.1 would become 0 and the position would stay 0.","= compares real numbers. It gives false because the stored sum is not exactly 1.0."],answer:0},{id:"pe3b-11",skill:"algo-build",type:"mcq",difficulty:"difficult",stem:"minIndex is meant to return the index of the smallest value in vals, which always has at least one value.",code:`PROCEDURE minIndex(vals)
{
  best \u2190 1
  i \u2190 2
  REPEAT UNTIL (i > LENGTH(vals))
  {
    IF (<MISSING CONDITION>)
    {
      best \u2190 i
    }
    i \u2190 i + 1
  }
  RETURN(best)
}`,question:"Which replacement for <MISSING CONDITION> makes the procedure work as intended?",choices:["vals[i] < vals[best]","vals[i] < best","i < vals[best]","vals[i] > vals[best]"],why:["best holds the index of the smallest value so far. When the value at i is less than the value at best, i becomes the new best.","best is an index, not a value. For [9, 7], 7 < 1 is false, so it returns 1, the index of 9.","i is an index, not a value. For [1, 5, 0], 2 < 1 and 3 < 1 are both false, so it returns 1 instead of 3.","This keeps the index of the largest value, not the smallest."],answer:0},{id:"pe3b-12",skill:"compression",type:"mcq",difficulty:"easy",stem:"A music app offers two ways to download an album: Lossless, which uses lossless compression (40 MB), and Standard, which uses lossy compression (8 MB).",question:"Which statement is true?",choices:["The Standard file cannot be restored exactly","The Lossless file can be shrunk to 8 MB with no loss","Lossy compression always makes a song sound worse","Both files can be restored to the exact same sound"],why:["Lossy compression throws away some data for good, so the exact original sound cannot be rebuilt.","Lossless compression can shrink a file only so far. Reaching 8 MB here took discarding data.","Lossy compression often removes sounds the ear barely notices, so the song can sound about the same.","Only the lossless file can be restored exactly. The lossy file has lost data."],answer:0},{id:"pe3b-13",skill:"crowd",type:"mcq",difficulty:"easy",stem:"Read the passage. A wildlife group runs PawPrint. It has 300 trail cameras in a national forest that upload photos to a website. Online volunteers label each photo with the animal it shows. The labeled photos trained a machine learning model, which now labels new photos on its own. Most cameras are near hiking trails, because those spots are easiest to reach.",question:"Volunteers labeling photos online is an example of which practice?",choices:["Citizen science","Crowdfunding","Open source software","Data encryption"],why:["In citizen science, members of the public help with scientific research, often by collecting or labeling data.","Crowdfunding raises money from many people. The volunteers give time, not money.","Open source software is code that anyone may view and change. Labeling photos is not writing code.","Encryption hides data from people who lack a key. Labeling adds information to the photos."],answer:0},{id:"pe3b-14",skill:"mlbias",type:"mcq",difficulty:"difficult",stem:"PawPrint trains a machine learning model on volunteer-labeled photos from trail cameras, most of which are near hiking trails. The model often mislabels animals that avoid trails and come out mostly at night.",question:"Which best explains the mislabeling?",choices:["Few training photos show those animals","The volunteers labeled far too many photos","Machine learning cannot handle dark images","The model was written with a syntax error"],why:["A model learns from its training data. Cameras near trails captured few animals that avoid trails, so the model had few examples of them.","More labeled photos usually help a model. The problem is which animals the photos show.","Models can learn from dark images when they are trained on enough of them.","A syntax error stops a program from running. This model runs but gives biased results."],answer:0},{id:"pe3b-15",skill:"bigdata",type:"mcq",difficulty:"moderate",stem:"PawPrint's 300 trail cameras upload photos that volunteers once labeled by hand. Uploads grew to 2 million photos a year, and PawPrint switched to a machine learning model to label them.",question:"Which is the most likely reason for the switch?",choices:["Photos arrived faster than people could label them","A model labels animals with no training data","Volunteers cannot tell animals apart in photos","Small data sets cannot be stored on computers"],why:["At 2 million photos a year, the data grew past what people could process. A model can label photos much faster than people.","The model learned from photos that volunteers had already labeled. It needed training data.","The volunteers' labels were good enough to train the model, so they could tell animals apart.","Small data sets are easy to store. The problem was the large and growing amount of data."],answer:0},{id:"pe3b-16",skill:"protocols",type:"mcq",difficulty:"easy",stem:"A student builds a backyard weather station that posts its readings as a web page. It uses the Internet's open protocols, such as IP, TCP, and HTTP, instead of a protocol the student invented.",question:"Which is a benefit of this choice?",choices:["Any web browser can show the readings","The station can never be hacked","The station needs no IP address","The student owns the protocols it uses"],why:["Open protocols are published for anyone to use, so any browser that follows HTTP can request and show the station's page.","Following open protocols does not make a device secure. Security depends on how the device is built and used.","A device that uses IP needs an IP address to send and receive data.","Open protocols are not owned by one person or company. Anyone may use them."],answer:0},{id:"pe3b-17",skill:"algo-build",type:"mcq",difficulty:"moderate",stem:'An algorithm is meant to report whether a list has any repeated value. It compares each value with the value right after it and reports "repeat" if any pair is equal.',question:"For which list does the algorithm give the wrong answer?",choices:["[4, 9, 4, 2]","[4, 4, 9, 2]","[2, 4, 9, 7]","[9, 2, 7, 7]"],why:["The two 4s are not next to each other, so no pair of neighbors is equal. The algorithm reports no repeat, but 4 appears twice.","The two 4s are neighbors, so the algorithm finds them and reports a repeat, which is correct.","No value repeats, and the algorithm finds no equal neighbors, which is correct.","The two 7s are neighbors, so the algorithm reports a repeat, which is correct."],answer:0},{id:"pe3b-18",skill:"privacy",type:"mcq",difficulty:"moderate",stem:"A recipe site and a hiking gear site both load ads from the same ad company. The ad company places a third-party cookie in the browser when either site is visited.",question:"What can the ad company do with this cookie?",choices:["Tell that one browser visited both","Read every file saved on the computer","Learn the user's password for each site","Turn on the computer's camera remotely"],why:["The same cookie is sent back from both sites, so the ad company knows one browser visited both. Over many sites, this builds a profile of the person's interests.","A cookie is a small piece of data the browser stores. It does not let a site read other files.","Cookies hold data the site chose to store, not passwords typed on other sites.","A cookie is data, not a program, so it cannot control hardware."],answer:0},{id:"pe3b-19",skill:"crd-design",type:"mcq",difficulty:"moderate",stem:"A student builds a budget app in small parts. The student writes the code to record an expense and tests it, then writes the code to total each week and tests it, and only then writes the code to draw a spending chart.",question:"Which development process does this describe?",choices:["Incremental development","Iterative development","Crowdsourcing","Pair programming"],why:["Incremental development breaks a program into small pieces and makes sure each one works before adding the next.","Iterative development means revising a program through repeated cycles of testing and feedback. Here the student adds new pieces one at a time.","Crowdsourcing gets help from many people online. One student is doing the work.","Pair programming has two people at one computer. The student works alone."],answer:0},{id:"pe3b-20",skill:"parallel",type:"mcq",difficulty:"difficult",stem:"A program first runs a 30 second setup step that must finish before anything else. Then it runs 8 independent tasks of 25 seconds each. On one processor everything takes 230 seconds. With 3 processors, each task runs on one processor from start to finish.",question:"What is the speedup with 3 processors?",choices:["About 2.2","About 2.4","About 3.0","About 7.7"],why:["The setup takes 30 seconds. The 8 tasks need 3 rounds on 3 processors (3, 3, then 2), or 75 seconds. 230 divided by 105 is about 2.2.","2.4 assumes the 200 seconds of tasks split into exactly equal thirds. Whole tasks cannot be split, so one processor must run 3 of them.","3 processors cannot give a speedup of 3, because the setup step runs on only one processor.","7.7 is 230 divided by 30, which counts only the setup step."],answer:0},{id:"pe3b-21",skill:"crypto",type:"mcq",difficulty:"moderate",stem:"Multifactor authentication requires at least two different kinds of evidence: something the user knows, something the user has, and something the user is.",question:"Which login is NOT an example of multifactor authentication?",choices:["A PIN and the answer to a security question","A fingerprint scan and a PIN","A password and a code from a key fob","A face scan and a badge tapped on a reader"],why:["A PIN and a security answer are both something the user knows. Two of the same kind count as one factor.","A fingerprint is something the user is, and a PIN is something the user knows.","A password is something the user knows, and a key fob is something the user has.","A face is something the user is, and a badge is something the user has."],answer:0},{id:"pe3b-22",skill:"algo-hard",type:"mcq",difficulty:"moderate",stem:"A computer science teacher wants an autograder that can check any student program on any test input and flag any program that would get stuck in a loop and never finish.",question:"Which statement about this autograder is true?",choices:["No algorithm can do this correctly for every program","It works if it runs each program for one hour first","It works for every program on a fast enough computer","It is an optimization problem with no best answer"],why:["This is the halting problem, which is undecidable: no algorithm gives a correct yes or no for every program and input.","A program that has not stopped after an hour might stop after two hours, so the autograder could still be wrong.","Undecidable problems cannot be solved by any algorithm, no matter how fast the computer runs.","The autograder answers yes or no, so it is a decision problem, not an optimization problem."],answer:0},{id:"pe3b-23",skill:"crd-errors",type:"mcq",difficulty:"easy",stem:"A procedure divides the sum of a list by LENGTH(list) to find the average. When it is called with an empty list, the program stops while running.",question:"What kind of error is this?",choices:["A run-time error","A syntax error","An overflow error","A logic error"],why:["The code runs until it divides by 0, which stops the program. An error that happens during execution is a run-time error.","A syntax error breaks the language's rules and keeps the program from running at all. This program starts and runs.","Overflow happens when a value is too large for its bits. Dividing by 0 is a different problem.","A logic error gives a wrong result while the program keeps running. This program stops."],answer:0},{id:"pe3b-24",skill:"attacks",type:"mcq",difficulty:"easy",stem:'An email reads: "Your library card expires today. Confirm your card number and birth date at libary-renewal.net to keep borrowing."',question:"Which detail is the strongest sign that this email is phishing?",choices:["The link is a misspelled address","The email mentions a library card","The email is written in English","The message has two sentences"],why:['"libary" is a lookalike of "library," a common trick to send readers to a fake site that collects personal data.',"Real libraries send emails about cards too. The topic alone is not a warning sign.","The language of an email says nothing about whether it is a scam.","A short message is not a sign of phishing. The fake link and the request for personal data are."],answer:0},{id:"pe3b-25",skill:"copyright",type:"mcq",difficulty:"moderate",stem:"A student finds a dice-rolling library released under the MIT open source license. The license allows anyone to use, change, and share the code as long as the license notice is kept.",question:"What may the student do?",choices:["Change it for a project and keep the license notice","Use it only if none of the code is changed","Remove the notice, since open source has no copyright","Use it only in projects that are never sold"],why:["The license allows changes and sharing, as long as the notice stays. Crediting the source in comments is also good practice.","The license allows changes, so the student does not have to use the code exactly as written.","Open source code is still under copyright. The license grants permissions only if its terms, such as keeping the notice, are met.","This license does not forbid selling. Limits on commercial use come from other licenses, such as CC NonCommercial."],answer:0}]};var $l=[...$n.items,...Hn.items,...Dn.items,..._n.items,...Bn.items],ue={1:["crd-collab","crd-purpose","crd-design","crd-errors"],2:["bits","limits","text-analog","compression","data-use","bigdata"],3:["pc-vars","pc-cond","pc-proc","pc-loops","pc-lists","robot","algo-build","algo-search","algo-hard","sim"],4:["internet","ip-routing","packets-web","protocols","parallel"],5:["innovations","crowd","divide","mlbias","copyright","privacy","attacks","crypto"]},W=(e,t,s,j,Zn)=>({id:e,name:t,items:s.items,group:j,date:Zn,total:s.items.length*2}),Hl=[...Es.items,...Ys.items,...Bo.items],X=e=>Hl.filter(t=>t.id.startsWith(e+"-")),Ps={group:"Quiz 3: Lists and Loops",date:"2026-11-03"},Os={group:"Quiz 4: Functions and Loops",date:"2026-11-20"},Qn={m2wr7:["WR7: The Command Chain","2026-11-12"],m2wr8:["WR8: The Command","2026-11-16"],m2wr9:["WR9: The List","2026-11-17"],m2wr10:["WR10: MyCount","2026-11-18"],m2wr11:["WR11: The Finished Feature","2026-11-23"],m2wr12:["WR12: Practice Written Response","2026-12-09"]};var Bl=Li.forms.map(e=>({...e,group:Qn[e.id][0],date:Qn[e.id][1],total:e.items.length*4})),Dl={mid14:"2026-12-02",mid15:"2026-12-03",mid16:"2026-12-07",mid17:"2026-12-07",mid18:"2026-12-08"},Kn=e=>e.items.reduce((t,s)=>t+(s.type==="wr"?4:2),0),_l=[...sn.forms.map(e=>({...e,group:"Midterm review quizzes",date:Dl[e.id],total:Kn(e)})),...[...nn.forms,...kn.forms,...Fn.forms].map(e=>({...e,group:"Practice midterms (the Midterm is 12/15)",date:"2026-12-15",total:Kn(e)}))];var Fd={id:"csp-q3",course:"AP Computer Science Principles",title:"Lists, Loops, and Functions",dates:[{name:"WR7",date:"2026-11-12"},{name:"WR8",date:"2026-11-16"},{name:"WR9",date:"2026-11-17"},{name:"WR10",date:"2026-11-18"},{name:"Quiz 4",date:"2026-11-20"},{name:"WR11",date:"2026-11-23"},{name:"WR14 (Algorithm)",date:"2026-12-02"},{name:"WR15 (Calls and errors)",date:"2026-12-03"},{name:"WR19 (Your own code)",date:"2026-12-03"},{name:"WR16 (Lists)",date:"2026-12-07"},{name:"WR17 (Procedures and parameters)",date:"2026-12-07"},{name:"WR18 (Program design)",date:"2026-12-08"},{name:"WR12",date:"2026-12-09"},{name:"Midterm Practice 1 (Review Day)",date:"2026-12-10"},{name:"The Midterm",date:"2026-12-15"},{name:"Quiz P1 (pseudocode 3.1 to 3.10)",date:"2027-02-11"},{name:"Big Idea 3 mock quiz",date:"2027-02-19"},{name:"The Big Idea 3 test",date:"2027-02-22"},{name:"Big Idea 1 mock quiz",date:"2027-02-24"},{name:"Quiz CD (creative development)",date:"2027-02-25"},{name:"Retake 1 (Big Ideas 3 and 1)",date:"2027-03-04"},{name:"Data quiz",date:"2027-03-08"},{name:"Big Idea 2 mock quiz",date:"2027-03-12"},{name:"The Big Idea 2 test",date:"2027-03-16"},{name:"Retake 2 (Big Ideas 3, 1, 2)",date:"2027-03-19"},{name:"Big Idea 4 mock quiz",date:"2027-04-09"},{name:"The Big Idea 4 test",date:"2027-04-12"},{name:"Retake 3 (Big Ideas 3, 1, 2, 4)",date:"2027-04-15"},{name:"Impact quiz",date:"2027-04-20"},{name:"Big Idea 5 mock quiz",date:"2027-04-21"},{name:"The Big Idea 5 test",date:"2027-04-22"},{name:"Practice Exam 1",date:"2027-04-26"},{name:"Retake 4 (all Big Ideas)",date:"2027-04-30"},{name:"Practice Exam 2",date:"2027-05-03"},{name:"Written responses on your PPR",date:"2027-05-07"},{name:"Practice Exam 3",date:"2027-05-10"},{name:"The AP exam",date:"2027-05-14"}],lang:"csharp",blurb:"Code-reading questions, output and trace tables, and written responses scored with the quiz's own rubric rows.",focus:[{id:"lists",name:"Lists",filter:e=>["index","parallel","byhand"].includes(e.skill)&&!e.opens},{id:"loops",name:"Loops",skills:["forloop","listloop","totals","grid","draw","walk"]},{id:"functions",name:"Functions (Milestone 2)",skills:["rewrite"]},{id:"bi1",name:"Big Idea 1: Creative Development",skills:ue[1]},{id:"bi2",name:"Big Idea 2: Data",skills:ue[2]},{id:"bi3",name:"Big Idea 3: Algorithms and Programming",skills:ue[3]},{id:"bi4",name:"Big Idea 4: Computer Systems and Networks",filter:e=>ue[4].includes(e.skill)&&(e.skill!=="parallel"||!!e.opens)},{id:"bi5",name:"Big Idea 5: Impact of Computing",skills:ue[5]},{id:"mc",name:"Multiple choice",types:["mcq"]},{id:"fr",name:"Free response",types:["wr"],size:4}],skills:[{id:"index",name:"Index and Count",from:"Lists 1",short:"Lists 1"},{id:"parallel",name:"Parallel lists",from:"Lists 2",short:"Lists 2"},{id:"byhand",name:"Finding with if",from:"Lists 3",short:"Lists 3"},{id:"forloop",name:"The parts of a for loop",from:"For 1",short:"For 1"},{id:"listloop",name:"A loop over a list",from:"For 2",short:"For 2"},{id:"totals",name:"Totals and records",from:"For 3, Quest 13",short:"For 3"},{id:"grid",name:"Rows and columns",from:"For 4, Quest 14",short:"For 4"},{id:"draw",name:"Drawing a level",from:"For 5, Quest 15",short:"For 5"},{id:"walk",name:"The walk",from:"For 6, Quest 16",short:"For 6"},{id:"rewrite",name:"The Milestone 2 functions",from:"Milestone 2",short:"Rewrites"},{id:"wr-nolist",name:"Without the list (2026, 2(c))",from:"Written response",short:"WR: no list"},{id:"wr-calls",name:"A call with the same outcome (2024 Set 2, 2(b))",from:"Written response",short:"WR: calls"},{id:"wr-grows",name:"When the list grows (2025 Set 1, 2(c))",from:"Written response",short:"WR: grows"},{id:"wr-validity",name:"checkValidity (2024 Set 1, 2(c))",from:"Written response",short:"WR: valid"},{id:"wr-algo",name:"What stops the loop (2026, 2(a))",from:"Written response",short:"WR: stops"},{id:"wr-proc",name:"A logic error in the procedure (2025 Set 1, 2(b))",from:"Written response",short:"WR: proc"},{id:"wr-params",name:"Parameters (2024 Set 2, 2(c))",from:"Written response",short:"WR: params"},{id:"wr-logic",name:"A logic error (2025 Set 2, 2(b))",from:"Written response",short:"WR: logic"},{id:"wr-io",name:"Input and output (Question 1)",from:"WR7, WR8",short:"WR: I/O"},{id:"wr-select",name:"A selection statement (2025, 2(a))",from:"WR7, WR8",short:"WR: if"},{id:"wr-listuse",name:"Your list (2(c) and 2(b))",from:"WR9",short:"WR: list"},{id:"wr-count",name:"Your counting procedure",from:"WR10",short:"WR: count"},{id:"wr-report",name:"Your report procedure",from:"WR11, WR12",short:"WR: report"},{id:"crd-collab",name:"Collaboration",from:"BI1",short:"Collaboration"},{id:"crd-purpose",name:"Program purpose and function",from:"BI1",short:"Program"},{id:"crd-design",name:"Design and development",from:"BI1",short:"Design"},{id:"crd-errors",name:"Errors and testing",from:"BI1",short:"Errors"},{id:"bits",name:"Bits and binary",from:"BI2",short:"Bits"},{id:"limits",name:"Overflow and roundoff",from:"BI2",short:"Overflow"},{id:"text-analog",name:"Text and analog data",from:"BI2",short:"Text"},{id:"compression",name:"Compression",from:"BI2",short:"Compression"},{id:"data-use",name:"Using data",from:"BI2",short:"Using"},{id:"bigdata",name:"Big data",from:"BI2",short:"Big"},{id:"internet",name:"The Internet",from:"BI4",short:"The"},{id:"ip-routing",name:"Addresses and routing",from:"BI4",short:"Addresses"},{id:"packets-web",name:"Packets and the web",from:"BI4",short:"Packets"},{id:"protocols",name:"Protocols and scale",from:"BI4",short:"Protocols"},{id:"parallel",name:"Parallel and distributed",from:"BI4",short:"Parallel"},{id:"innovations",name:"Effects of innovations",from:"BI5",short:"Effects"},{id:"crowd",name:"Crowdsourcing and sensors",from:"BI5",short:"Crowdsourcing"},{id:"divide",name:"The digital divide",from:"BI5",short:"The"},{id:"mlbias",name:"Bias in algorithms",from:"BI5",short:"Bias"},{id:"copyright",name:"Copyright and licenses",from:"BI5",short:"Copyright"},{id:"privacy",name:"Personal data",from:"BI5",short:"Personal"},{id:"attacks",name:"Cyber attacks",from:"BI5",short:"Cyber"},{id:"crypto",name:"Encryption and logins",from:"BI5",short:"Encryption"},{id:"pc-vars",name:"Variables and math",from:"BI3",short:"Variables"},{id:"pc-cond",name:"Conditions and IF",from:"BI3",short:"Conditions"},{id:"pc-proc",name:"Procedures",from:"BI3",short:"Procedures"},{id:"pc-loops",name:"REPEAT loops",from:"BI3",short:"REPEAT"},{id:"pc-lists",name:"Lists",from:"BI3",short:"Lists"},{id:"robot",name:"The robot",from:"BI3",short:"The"},{id:"algo-build",name:"Building algorithms",from:"BI3",short:"Building"},{id:"algo-search",name:"Search and efficiency",from:"BI3",short:"Search"},{id:"algo-hard",name:"Hard problems",from:"BI3",short:"Hard"},{id:"sim",name:"Simulations",from:"BI3",short:"Simulations"}],forms:[{id:"m1",name:"Quiz 3 Mock 1",items:X("q3m1"),...Ps},{id:"m2",name:"Quiz 3 Mock 2",items:X("q3m2"),...Ps},{id:"m3",name:"Quiz 3 Mock 3",items:X("q3m3"),...Ps},{id:"q4m1",name:"Quiz 4 Mock 1",items:X("q4m1"),...Os},{id:"q4m2",name:"Quiz 4 Mock 2",items:X("q4m2"),...Os},{id:"q4m3",name:"Quiz 4 Mock 3",items:X("q4m3"),...Os},...Bl,..._l,W("bi1m","Big Idea 1 mock quiz",Gn,"Big Idea 1: Creative Development","2027-02-24"),W("bi2m","Big Idea 2 mock quiz",Yn,"Big Idea 2: Data","2027-03-12"),W("bi5m","Big Idea 5 mock quiz",zn,"Big Idea 5: Impact of Computing","2027-04-21"),W("bi4m","Big Idea 4 mock quiz",Un,"Big Idea 4: Computer Systems and Networks","2027-04-09"),W("bi3m","Big Idea 3 mock quiz",Vn,"Big Idea 3: Algorithms and Programming","2027-02-19"),W("pe3a","Practice Exam 3 Part 1",Xn,"Practice Exam 3","2027-05-10"),W("pe3b","Practice Exam 3 Part 2",jn,"Practice Exam 3","2027-05-12")],mock:{name:"Mock quiz",title:"Quiz practice",total:20,clock:"25:00",blurb:"Fall: mock quizzes for Quiz 3 and Quiz 4, six multiple choice and two written responses each, and practice for WR7 to WR12 on sample features. Spring: a multiple-choice mock quiz for each Big Idea, and Practice Exam 3 in two parts. None of their questions are in review.",intro:[["Fall quizzes.","Six multiple-choice items, 2 points each, then two written responses, 4 points each, scored with the quiz's rubric rows."],["WR7 to WR12.","The same released AP prompts as the real quiz, asked about a sample feature. WR7 to WR11 ask about printed code, and WR12 about your own, so each answer ends with how to say it on the quiz and about your own code."],["Spring.","A Big Idea mock quiz is 10 or 15 multiple-choice items, 2 points each. Practice Exam 3 is two parts of 25 multiple-choice items, at the AP exam's pace of about 1 minute 40 seconds a question."],["","No feedback until the end. None of these questions are in review, so each mock shows how you do on questions you have not practiced."]],partA:{points:2,slots:[["totals"],["grid"],["draw"],["walk"],["rewrite"],["rewrite"]]},partB:{kind:"wr",points:4,slots:[["wr-params"],["wr-logic"]]}},items:[{id:"q3-i01",skill:"index",type:"mcq",stem:"Consider the following code segment.",code:`List<string> pack = new List<string>();
pack.Add("lantern");
pack.Add("map");
pack.Add("rope");
pack.Add("chalk");
pack.Add("flint");
Console.WriteLine(pack.Count + " " + pack[3]);`,question:"What is printed?",choices:["5 chalk","4 chalk","5 rope","4 flint"],why:["Count is how many items: 5. Index 3 is the fourth item: lantern 0, map 1, rope 2, chalk 3.","Count is how many items, 5. The last index is 4, one less than Count.","rope is the third item, at index 2. Indexes start at 0.","Count is 5, and index 3 is chalk. flint is at index 4."],answer:0,verify:{out:"5 chalk"}},{id:"q3-i02",skill:"index",type:"mcq",stem:"Consider the following code segment.",code:`List<int> gold = new List<int>();
gold.Add(12);
gold.Add(7);
gold.Add(30);
Console.WriteLine(gold[gold.Count - 1]);`,question:"What is printed?",choices:["30","7","2","It builds, then crashes when it runs (ArgumentOutOfRangeException)."],why:["gold.Count is 3, so gold.Count - 1 is 2, the last index. gold[2] is 30.","7 is gold[1]. gold.Count - 1 is 2.","2 is the index. The line prints the value at that index.","Count - 1 is always the last index of a list that has items, so it is in range."],answer:0,verify:{out:"30"}},{id:"q3-i03",skill:"index",type:"mcq",stem:"Consider the following code segment.",code:`List<string> spells = new List<string>();
spells.Add("spark");
spells.Add("frost");
Console.WriteLine(spells[spells.Count]);`,question:"What happens?",choices:["It builds, then crashes when it runs (ArgumentOutOfRangeException).","It prints frost.","It does not build: spells.Count cannot be used as an index.","It prints spark."],why:["spells.Count is 2, and the indexes are 0 and 1. The compiler only checks that the index is an int. Index 2 is not there, and that is found out when the line runs.","frost is spells[1], the last index. spells.Count is 2.","spells.Count is an int, and any int can go in the brackets. The build succeeds.","spark is spells[0]."],answer:0,verify:{crash:"ArgumentOutOfRangeException"}},{id:"q3-i04",skill:"index",type:"mcq",stem:"Consider the following code segment.",code:`List<string> pack = new List<string>();
pack.Add("rope");
pack.Add("torch");
pack.Add("bread");
Console.WriteLine(pack.Length);`,question:"What happens?",choices:["It does not build: 'List<string>' does not contain a definition for 'Length'.","It prints 3.","It prints 2.","It builds, then crashes when it runs."],why:["A list has Count, not Length. The build stops with CS1061.","pack.Count would print 3. A list has no Length.","2 is the last index, and the line does not build.","The compiler finds this before the program runs."],answer:0,verify:{error:"CS1061"}},{id:"q3-i05",skill:"index",type:"output",stem:"Consider the following code segment.",code:`List<string> camp = new List<string>();
Console.WriteLine(camp.Count);
camp.Add("tent");
camp.Add("kettle");
Console.WriteLine(camp.Count);
Console.WriteLine(camp[1]);`,question:"Type exactly what is printed, one line per line.",answer:`0
2
kettle`,why:"A new list has nothing in it, so Count is 0. After two Adds, Count is 2. Index 1 is the second item, kettle.",verify:{out:`0
2
kettle`}},{id:"q3-i06",skill:"index",type:"mcq",stem:"This function is meant to return the last item of any list that has at least one item.",code:`string Last(List<string> pack)
{
    return ________;
}`,question:"What goes in the blank?",choices:["pack[pack.Count - 1]","pack[pack.Count]","pack[2]","pack[Count - 1]"],mono:!0,why:["The function asks the list how long it is and takes one away, so it is right for a list of 1, of 3, or of 100.","pack.Count is one past the last index. It builds, then crashes with ArgumentOutOfRangeException.","pack[2] is the last item only when the list has exactly 3 items. A list of 1 crashes.","Count belongs to a list, so it is written pack.Count. Count alone does not build: The name 'Count' does not exist in the current context."],answer:0,verify:{cases:[{run:`List<string> a = new List<string>(); a.Add("map"); Console.WriteLine(Last(a)); a.Add("coin"); a.Add("rope"); a.Add("key"); Console.WriteLine(Last(a));
string Last(List<string> pack) { return pack[pack.Count - 1]; }`,out:`map
key`},{run:`List<string> a = new List<string>(); a.Add("map"); Console.WriteLine(Last(a));
string Last(List<string> pack) { return pack[pack.Count]; }`,crash:"ArgumentOutOfRangeException"},{run:`List<string> a = new List<string>(); a.Add("map"); Console.WriteLine(Last(a));
string Last(List<string> pack) { return pack[2]; }`,crash:"ArgumentOutOfRangeException"},{run:`List<string> a = new List<string>(); a.Add("map"); Console.WriteLine(Last(a));
string Last(List<string> pack) { return pack[Count - 1]; }`,error:"CS0103"}]}},{id:"q3-i07",skill:"index",type:"output",stem:"Consider the following code segment.",code:`List<string> pack = new List<string>();
Console.WriteLine(Peek(pack));
pack.Add("map");
pack.Add("coin");
Console.WriteLine(Peek(pack));

string Peek(List<string> pack)
{
    if (pack.Count == 0)
    {
        return "empty";
    }
    return pack[0];
}`,question:"Type exactly what is printed, one line per line.",answer:`empty
map`,why:"The first call gets an empty list, so the test is true and it returns empty before pack[0] is ever read. The second call gets a list of two, and pack[0] is map.",verify:{out:`empty
map`}},{id:"q3-i08",skill:"index",type:"mcq",stem:"Consider the following code segment.",code:`List<string> path = new List<string>();
path.Add("north");
path.Add("east");
path.Add("north");
path.Add("west");
Console.WriteLine(path[2] + " " + path[path.Count - 2]);`,question:"What is printed?",choices:["north north","east north","north west","east east"],why:["The indexes are north 0, east 1, north 2, west 3. path.Count is 4, so path.Count - 2 is 2. Both halves read index 2.","east is index 1. Index 2 is the second north.","west is index 3, which is path.Count - 1.","east is at index 1, and neither half asks for index 1."],answer:0,verify:{out:"north north"}},{id:"q3-p01",skill:"parallel",type:"mcq",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(10);
names.Add("Mote");
health.Add(7);
names.Add("Pip");
health.Add(6);
Console.WriteLine(names[2] + " " + health[1]);`,question:"What is printed?",choices:["Pip 7","Pip 6","Mote 7","Mote 6"],why:["names[2] is Pip. health[1] is 7, Mote's health. The two indexes are different, so the line mixes two characters.","6 is health[2]. The line asks for health[1].","Mote is names[1]. The line asks for names[2].","Both halves are off: names[2] is Pip and health[1] is 7."],answer:0,verify:{out:"Pip 7"}},{id:"q3-p02",skill:"parallel",type:"mcq",stem:"Pip is meant to have 6 health and Mote 7. One line is missing.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(10);
names.Add("Mote");
names.Add("Pip");
health.Add(6);
Console.WriteLine(names[1] + " " + health[1]);`,question:"What is printed?",choices:["Mote 6","Mote 7","Pip 6","It builds, then crashes when it runs (ArgumentOutOfRangeException)."],why:["health holds only 10 and 6, so health[1] is 6. Nothing in C# ties health[1] to names[1], so Mote gets Pip's health.","7 was never added to health.","names[1] is Mote. Pip is names[2].","health has two items, so index 1 is there. Asking for health[2] would crash."],answer:0,verify:{out:"Mote 6"}},{id:"q3-p03",skill:"parallel",type:"mcq",stem:"The same lists as before, with Mote's health still missing.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(10);
names.Add("Mote");
names.Add("Pip");
health.Add(6);
Console.WriteLine(names.Count + " " + health.Count);
Console.WriteLine(health[2]);`,question:"What happens?",choices:["It prints 3 2, then crashes (ArgumentOutOfRangeException).","It prints 3 3, then 6.","It prints 3 2, then 6.","It does not build: the two lists are different lengths."],why:["names has three items and health has two. The first line prints 3 2. health[2] is past the end of health, and that line crashes.","Only two numbers were added to health, so its Count is 2.","6 is health[1]. health has no index 2.","The compiler does not know or check how long a list is. The lengths are only known when the program runs."],answer:0,verify:{out:"3 2",crash:"ArgumentOutOfRangeException"}},{id:"q3-p04",skill:"parallel",type:"mcq",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> mana = new List<int>();
names.Add("Rook");
health.Add(10);
mana.Add(3);
names.Add("Bram");
health.Add(9);
mana.Add(2);
PrintMana(names, health, mana, 1);

void PrintMana(List<string> names, List<int> mana, List<int> health, int i)
{
    Console.WriteLine(names[i] + " has " + mana[i] + " mana.");
}`,question:"What is printed?",choices:["Bram has 9 mana.","Bram has 2 mana.","Rook has 3 mana.","It does not build: the lists are passed in the wrong order."],why:["The second argument is the health list, and it lands in the second parameter, which is called mana. Inside the function, mana[1] is Bram's health, 9.","Arguments go to parameters by position, not by name. The parameter called mana is holding the health list.","i is 1, so the line is about Bram.","health and mana are both List<int>. A list of ints went where a list of ints was promised, so it builds."],answer:0,verify:{out:"Bram has 9 mana."}},{id:"q3-p05",skill:"parallel",type:"mcq",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
AddHero(names, health, attack, 6, "Pip", 2);

void AddHero(List<string> names, List<int> health, List<int> attack, string name, int hp, int atk)
{
    names.Add(name);
    health.Add(hp);
    attack.Add(atk);
}`,question:"What happens?",choices:["It does not build: Argument 4: cannot convert from 'int' to 'string'.","It adds a hero named 6 with 0 health.","It adds Pip with 6 health and 2 attack.","It builds, then crashes when it runs."],why:["The fourth parameter is a string and the fourth argument is 6, an int. Swapping two arguments of different types is caught by the compiler (CS1503).","The compiler stops the build, so nothing is added.","Arguments go to parameters by position. 6 is in the name slot.","The compiler finds this before the program runs."],answer:0,verify:{error:"CS1503"}},{id:"q3-p06",skill:"parallel",type:"mcq",stem:"The party is Rook at index 0, Mote at index 1, and Hero at index 2. PrintMember prints one character's line.",code:`void PrintMember(List<string> names, List<int> health, List<int> attack, int i)
{
    Console.WriteLine(names[i] + " has " + health[i] + " health and " + attack[i] + " attack.");
}`,question:"Which call prints Mote's line?",choices:["PrintMember(names, health, attack, 1);","PrintMember(names, health, attack, 2);",'PrintMember(names, health, attack, "Mote");',"PrintMember(names[1], health[1], attack[1], 1);"],mono:!0,why:["A character is an index. Mote is index 1 in all three lists.","Index 2 is Hero.","i is an int. A name in quotes is a string, so it does not build.","names[1] is one string, not a list. The first three parameters want whole lists, so it does not build."],answer:0,verify:{cases:[{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" }; List<int> health = new List<int> { 10, 7, 8 }; List<int> attack = new List<int> { 4, 3, 3 };
PrintMember(names, health, attack, 1);
void PrintMember(List<string> names, List<int> health, List<int> attack, int i) { Console.WriteLine(names[i] + " has " + health[i] + " health and " + attack[i] + " attack."); }`,out:"Mote has 7 health and 3 attack."},{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" }; List<int> health = new List<int> { 10, 7, 8 }; List<int> attack = new List<int> { 4, 3, 3 };
PrintMember(names, health, attack, 2);
void PrintMember(List<string> names, List<int> health, List<int> attack, int i) { Console.WriteLine(names[i] + " has " + health[i] + " health and " + attack[i] + " attack."); }`,out:"Hero has 8 health and 3 attack."},{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" }; List<int> health = new List<int> { 10, 7, 8 }; List<int> attack = new List<int> { 4, 3, 3 };
PrintMember(names, health, attack, "Mote");
void PrintMember(List<string> names, List<int> health, List<int> attack, int i) { Console.WriteLine(names[i]); }`,error:"CS1503"},{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" }; List<int> health = new List<int> { 10, 7, 8 }; List<int> attack = new List<int> { 4, 3, 3 };
PrintMember(names[1], health[1], attack[1], 1);
void PrintMember(List<string> names, List<int> health, List<int> attack, int i) { Console.WriteLine(names[i]); }`,error:"CS1503"}]}},{id:"q3-p07",skill:"parallel",type:"output",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Wolf");
health.Add(6);
names.Add("Bat");
health.Add(3);
names.Add("Slime");
health.Add(2);
Console.WriteLine(Status(names, health, 0));
Console.WriteLine(Status(names, health, 2));

string Status(List<string> names, List<int> health, int i)
{
    if (health[i] < 5)
    {
        return names[i] + " is weak";
    }
    return names[i] + " is strong";
}`,question:"Type exactly what is printed, one line per line.",answer:`Wolf is strong
Slime is weak`,why:"Index 0 is Wolf with 6 health, and 6 < 5 is false. Index 2 is Slime with 2 health, and 2 < 5 is true. The same i is used in both lists.",verify:{out:`Wolf is strong
Slime is weak`}},{id:"q3-b01",skill:"byhand",type:"mcq",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Wolf");
health.Add(6);
names.Add("Bat");
health.Add(3);
names.Add("Slime");
health.Add(2);
Console.WriteLine(HealthOf(names, health, "slime"));

int HealthOf(List<string> names, List<int> health, string wanted)
{
    if (names[0] == wanted)
    {
        return health[0];
    }
    else if (names[1] == wanted)
    {
        return health[1];
    }
    else if (names[2] == wanted)
    {
        return health[2];
    }
    return -1;
}`,question:"What is printed?",choices:["-1","2","0","It builds, then crashes when it runs."],why:["== on two strings compares every character, capitals included. slime is not Slime, so none of the tests is true and the function returns -1.","2 is Slime's health. The call asks for slime, with a small s.","0 is never returned by this function. Not found is -1.","All three indexes are in range for a list of three."],answer:0,verify:{out:"-1"}},{id:"q3-b02",skill:"byhand",type:"mcq",stem:"This version uses three separate ifs, each with a return.",code:`List<string> items = new List<string>();
items.Add("arrow");
items.Add("potion");
items.Add("potion");
Console.WriteLine(FindInThree(items, "potion"));

int FindInThree(List<string> items, string wanted)
{
    if (items[0] == wanted)
    {
        return 0;
    }
    if (items[1] == wanted)
    {
        return 1;
    }
    if (items[2] == wanted)
    {
        return 2;
    }
    return -1;
}`,question:"What is printed?",choices:["1","2","-1","1, and then 2 on the next line"],why:["items[1] is potion, so return 1 runs. return leaves the whole function, so the third test is never asked.","The function returned at index 1 and never reached the test for index 2.","potion is in the list, at index 1 and index 2.","A function returns once. Console.WriteLine is called once."],answer:0,verify:{out:"1"}},{id:"q3-b03",skill:"byhand",type:"mcq",stem:"Consider the following code segment.",code:`List<string> bag = new List<string>();
bag.Add("potion");
bag.Add("arrow");
bag.Add("potion");
Console.WriteLine(CountPotions(bag));

int CountPotions(List<string> bag)
{
    int count = 0;
    if (bag[0] == "potion")
    {
        count = count + 1;
    }
    if (bag[1] == "potion")
    {
        count = count + 1;
    }
    if (bag[2] == "potion")
    {
        count = count + 1;
    }
    return count;
}`,question:"What is printed?",choices:["2","1","3","0"],why:["These are separate ifs, so all three tests are asked. Index 0 and index 2 are potion.","With else if in front of the second and third tests, the chain would stop after index 0 and print 1. These are separate ifs.","bag[1] is arrow, so the second test is false.","bag[0] is potion, so count is at least 1."],answer:0,verify:{out:"2"}},{id:"q3-b04",skill:"byhand",type:"mcq",stem:"The party is Rook, Mote, and Hero, with attack 4, 3, and 3. FindInThree returns the index of the name, or -1.",code:`int where = FindInThree(names, "Grub");
Console.WriteLine(attack[where]);

int FindInThree(List<string> names, string wanted)
{
    if (names[0] == wanted)
    {
        return 0;
    }
    else if (names[1] == wanted)
    {
        return 1;
    }
    else if (names[2] == wanted)
    {
        return 2;
    }
    return -1;
}`,question:"What happens?",choices:["It builds, then crashes when it runs (ArgumentOutOfRangeException).","It prints -1.","It prints 3, the last attack.","It does not build: where might be -1."],why:["Grub is not in the party, so where is -1. -1 is never an index, and attack[-1] crashes. The answer has to be checked, if (where != -1), before it goes in square brackets.","The line prints attack[where], not where.","A list does not count back from the end. attack[-1] crashes.","The compiler cannot know what FindInThree will return. It builds."],answer:0,verify:{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" };
List<int> attack = new List<int> { 4, 3, 3 };
int where = FindInThree(names, "Grub");
Console.WriteLine(attack[where]);
int FindInThree(List<string> names, string wanted)
{
    if (names[0] == wanted) { return 0; }
    else if (names[1] == wanted) { return 1; }
    else if (names[2] == wanted) { return 2; }
    return -1;
}`,crash:"ArgumentOutOfRangeException"}},{id:"q3-b05",skill:"byhand",type:"mcq",stem:"Someone changes the last line of FindInThree from return -1; to return 0;.",question:"What goes wrong?",choices:['A caller cannot tell "not there" from "found at index 0".',"It does not build: a function cannot return 0.","It crashes every time the item is missing.","Nothing: 0 and -1 both mean not found."],why:['0 is a real index. FindInThree(items, "shield") and FindInThree(items, "potion") on a list that starts with potion would both give 0. -1 is never an index, so it cannot be mistaken for one.',"0 is an int, and the function returns an int. It builds.","Returning 0 does not crash. Using the 0 as an index gives the first item, which is the wrong answer with no warning.","0 already means index 0, the first item."],answer:0,verify:{run:`List<string> items = new List<string> { "potion", "arrow", "rope" };
Console.WriteLine(FindInThree(items, "shield") + " " + FindInThree(items, "potion"));
int FindInThree(List<string> items, string wanted)
{
    if (items[0] == wanted) { return 0; }
    else if (items[1] == wanted) { return 1; }
    else if (items[2] == wanted) { return 2; }
    return 0;
}`,out:"0 0"}},{id:"q3-b06",skill:"byhand",type:"mcq",stem:"FindInThree was written for a list of three. This list has two items.",code:`List<string> items = new List<string>();
items.Add("potion");
items.Add("arrow");
Console.WriteLine(FindInThree(items, "potion"));
Console.WriteLine(FindInThree(items, "shield"));

int FindInThree(List<string> items, string wanted)
{
    if (items[0] == wanted)
    {
        return 0;
    }
    else if (items[1] == wanted)
    {
        return 1;
    }
    else if (items[2] == wanted)
    {
        return 2;
    }
    return -1;
}`,question:"What happens?",choices:["It prints 0, then crashes (ArgumentOutOfRangeException).","It prints 0, then -1.","It crashes before anything is printed.","It prints -1, then -1."],why:["The first call finds potion at index 0 and returns before items[2] is read. The second call tests index 0, then 1, then asks for items[2], which is not there.","To return -1 the second call has to get past the test for items[2], and that test crashes.","The first call returns at its first test, so 0 prints before the crash.","potion is at index 0, so the first call returns 0."],answer:0,verify:{out:"0",crash:"ArgumentOutOfRangeException"}},{id:"q3-b07",skill:"byhand",type:"output",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(10);
names.Add("Mote");
health.Add(7);
names.Add("Hero");
health.Add(8);
Console.WriteLine(HealthOf(names, health, "Hero"));
Console.WriteLine(HealthOf(names, health, "Mote"));
Console.WriteLine(HealthOf(names, health, "Grub"));

int HealthOf(List<string> names, List<int> health, string wanted)
{
    if (names[0] == wanted)
    {
        return health[0];
    }
    else if (names[1] == wanted)
    {
        return health[1];
    }
    else if (names[2] == wanted)
    {
        return health[2];
    }
    return -1;
}`,question:"Type exactly what is printed, one line per line.",answer:`8
7
-1`,why:"The name is looked for in names, and the answer comes from health at the same index. Grub is not there, so the chain ends and the function returns -1.",verify:{out:`8
7
-1`}},{id:"q3-b08",skill:"byhand",type:"mcq",stem:"One test in this function uses a single equals sign.",code:`int FindInThree(List<string> items, string wanted)
{
    if (items[0] = wanted)
    {
        return 0;
    }
    else if (items[1] == wanted)
    {
        return 1;
    }
    else if (items[2] == wanted)
    {
        return 2;
    }
    return -1;
}`,question:"What happens?",choices:["It does not build: Cannot implicitly convert type 'string' to 'bool'.","It always returns 0.","It builds, then crashes when it runs.","It works the same as ==."],why:["= puts wanted into items[0], and the result is a string. An if needs a true or false (CS0029). == is the test.","The compiler stops the build first.","The compiler finds this before the program runs.","= stores a value. == compares two values."],answer:0,verify:{run:`List<string> items = new List<string> { "potion", "arrow", "rope" };
Console.WriteLine(FindInThree(items, "arrow"));
int FindInThree(List<string> items, string wanted)
{
    if (items[0] = wanted) { return 0; }
    else if (items[1] == wanted) { return 1; }
    else if (items[2] == wanted) { return 2; }
    return -1;
}`,error:"CS0029"}},{id:"q3-f01",skill:"forloop",type:"output",stem:"Consider the following code segment.",code:`for (int i = 0; i < 4; i++)
{
    Console.WriteLine(i);
}`,question:"Type exactly what is printed, one line per line.",answer:`0
1
2
3`,why:"i starts at 0 and the test i < 4 is asked before every pass. When i is 4 the test is false and the loop stops, so 4 is never printed.",verify:{out:`0
1
2
3`}},{id:"q3-f02",skill:"forloop",type:"mcq",stem:"Consider the following code segment.",code:`for (int i = 1; i <= 5; i++)
{
    Console.WriteLine("Swing!");
}`,question:"How many times is Swing! printed?",choices:["5","4","6","0"],why:["i takes the values 1, 2, 3, 4, and 5. That is five passes. When i is 6, 6 <= 5 is false.","Starting at 1 with < 5 would be four passes. This test is <=.","Starting at 0 with <= 5 would be six passes. This loop starts at 1.","1 <= 5 is true, so the first pass runs."],answer:0,verify:{out:`Swing!
Swing!
Swing!
Swing!
Swing!`}},{id:"q3-f03",skill:"forloop",type:"mcq",stem:"Consider the following code segment.",code:`int passes = 0;
for (int i = 0; i < 0; i++)
{
    passes = passes + 1;
}
Console.WriteLine(passes);`,question:"What is printed?",choices:["0","1","-1","It does not build: the loop never runs."],why:["The test is asked before the first pass, and 0 < 0 is false. The body never runs, so passes is still 0.","A for loop does not have to run once. The test comes first.","Nothing subtracts from passes.","A loop that runs zero times is allowed, and it builds."],answer:0,verify:{out:"0"}},{id:"q3-f04",skill:"forloop",type:"output",stem:"Consider the following code segment.",code:`Console.WriteLine(Arrows(3));
Console.WriteLine("[" + Arrows(0) + "]");

string Arrows(int n)
{
    string line = "";
    for (int i = 1; i <= n; i++)
    {
        line = line + ">";
    }
    return line;
}`,question:"Type exactly what is printed, one line per line.",answer:`>>>
[]`,why:"Starting at 1 with i <= n gives n passes: 1, 2, 3 for Arrows(3). For Arrows(0), 1 <= 0 is false before the first pass, so the string stays empty and the brackets print with nothing between them.",verify:{out:`>>>
[]`}},{id:"q3-f05",skill:"forloop",type:"mcq",stem:"Consider the following function.",code:`string Rungs(int n)
{
    string ladder = "";
    for (int i = 0; i <= n; i++)
    {
        ladder = ladder + "=";
    }
    return ladder;
}`,question:'What is printed by Console.WriteLine("[" + Rungs(2) + "]"); ?',choices:["[===]","[==]","[=]","[====]"],mono:!0,why:["i takes 0, 1, and 2, because 2 <= 2 is true. That is three passes, one more than n. With i < n it would be two.","Two passes would need i < n. The test is <=.","i starts at 0, and 0, 1, and 2 all pass the test.","When i is 3, 3 <= 2 is false and the loop stops."],answer:0,verify:{run:`Console.WriteLine("[" + Rungs(2) + "]");
string Rungs(int n) { string ladder = ""; for (int i = 0; i <= n; i++) { ladder = ladder + "="; } return ladder; }`,out:"[===]"}},{id:"q3-f06",skill:"forloop",type:"output",stem:"Consider the following code segment.",code:`Console.WriteLine(Bar(3, 6));
Console.WriteLine(Bar(0, 4));

string Bar(int hp, int maxHp)
{
    string bar = "";
    for (int i = 0; i < maxHp; i++)
    {
        if (i < hp)
        {
            bar = bar + "#";
        }
        else
        {
            bar = bar + ".";
        }
    }
    return bar;
}`,question:"Type exactly what is printed, one line per line.",answer:`###...
....`,why:"maxHp decides how many characters: 6, then 4. i < hp is true for i of 0, 1, and 2 in the first call, and for no i in the second, because 0 < 0 is false.",verify:{out:`###...
....`}},{id:"q3-f07",skill:"forloop",type:"trace",stem:"Trace Dashes(3), one row per time the test is asked.",code:`string Dashes(int n)
{
    string line = "";
    for (int i = 0; i < n; i++)
    {
        line = line + "-";
    }
    return line;
}`,question:"Fill in the table. Write true or false for the test, and the dashes in line after that pass.",columns:["i","i < n","line after the pass"],rows:[["0","true","-"],["1","true","--"],["2","true","---"],["3","false","(no pass)"]],given:[[0,0],[1,0],[2,0],[3,0],[3,2]],why:"The test is asked four times and is true three times. When i is 3 the test is false, the body does not run, and Dashes(3) returns ---.",verify:{run:`string line = "";
int n = 3;
int i;
for (i = 0; i < n; i++)
{
    line = line + "-";
    Console.WriteLine(i + "," + "true" + "," + line);
}
Console.WriteLine(i + "," + (i < n ? "true" : "false") + ",(no pass)");`,out:`0,true,-
1,true,--
2,true,---
3,false,(no pass)`}},{id:"q3-f08",skill:"forloop",type:"mcq",stem:"n is an int parameter, and n is at least 1.",question:"Which loop runs its body exactly n times?",choices:["for (int i = 0; i < n; i++)","for (int i = 0; i <= n; i++)","for (int i = 1; i < n; i++)","for (int i = n; i < n; i++)"],mono:!0,why:["i takes 0 up to n - 1. That is n values.","i takes 0 up to n. That is n + 1 values, one too many.","i takes 1 up to n - 1. That is n - 1 values, one too few.","i starts at n, and n < n is false, so the body runs zero times."],answer:0,verify:{run:`int n = 4; int a = 0, b = 0, c = 0, d = 0;
for (int i = 0; i < n; i++) { a++; }
for (int i = 0; i <= n; i++) { b++; }
for (int i = 1; i < n; i++) { c++; }
for (int i = n; i < n; i++) { d++; }
Console.WriteLine(a + " " + b + " " + c + " " + d);`,out:"4 5 3 0"}},{id:"q3-f09",skill:"forloop",type:"output",stem:"Consider the following code segment.",code:`for (int i = 0; i < 3; i++)
{
    Console.WriteLine("Room " + (i + 1));
}`,question:"Type exactly what is printed, one line per line.",answer:`Room 1
Room 2
Room 3`,why:"i is 0, 1, and 2. Each line prints i + 1, so the rooms are numbered from 1 while i still starts at 0.",verify:{out:`Room 1
Room 2
Room 3`}},{id:"q3-f10",skill:"forloop",type:"trace",stem:"Trace the loop, one row per pass.",code:`int hits = 0;
for (int i = 0; i < 4; i++)
{
    if (i > 1)
    {
        hits = hits + 2;
    }
}
Console.WriteLine(hits);`,question:"Fill in hits after each pass, then what is printed.",columns:["i","i > 1","hits after the pass"],rows:[["0","false","0"],["1","false","0"],["2","true","2"],["3","true","4"],["printed","","4"]],given:[[0,0],[1,0],[2,0],[3,0],[4,0],[4,1]],why:"The if is asked on every pass. It is true only when i is 2 and when i is 3, and each time hits goes up by 2.",verify:{run:`int hits = 0;
for (int i = 0; i < 4; i++)
{
    bool t = i > 1;
    if (i > 1) { hits = hits + 2; }
    Console.WriteLine(i + "," + (t ? "true" : "false") + "," + hits);
}
Console.WriteLine("printed,," + hits);`,out:`0,false,0
1,false,0
2,true,2
3,true,4
printed,,4`}},{id:"q3-l01",skill:"listloop",type:"output",stem:"Consider the following code segment.",code:`List<string> monsters = new List<string>();
monsters.Add("Bat");
monsters.Add("Wolf");
monsters.Add("Slime");
monsters.Add("Ogre");
for (int i = 0; i < monsters.Count; i++)
{
    Console.WriteLine(i + ": " + monsters[i]);
}`,question:"Type exactly what is printed, one line per line.",answer:`0: Bat
1: Wolf
2: Slime
3: Ogre`,why:"monsters.Count is 4, so i runs 0, 1, 2, and 3, and each pass reads the item at index i.",verify:{out:`0: Bat
1: Wolf
2: Slime
3: Ogre`}},{id:"q3-l02",skill:"listloop",type:"mcq",stem:"Consider the following code segment.",code:`List<string> monsters = new List<string>();
monsters.Add("Bat");
monsters.Add("Wolf");
monsters.Add("Slime");
for (int i = 0; i <= monsters.Count; i++)
{
    Console.WriteLine(monsters[i]);
}`,question:"What happens?",choices:["It prints Bat, Wolf, and Slime, then crashes (ArgumentOutOfRangeException).","It crashes before anything is printed.","It prints Bat, Wolf, and Slime, and stops.","It does not build: <= cannot be used with Count."],why:["The first three passes are fine. On the fourth, i is 3, 3 <= 3 is true, and monsters[3] is not there. Every line printed before the crash.","Indexes 0, 1, and 2 are in range, so three lines print first.","The test lets i reach 3, one past the last index.","<= compares two ints, and it builds."],answer:0,verify:{out:`Bat
Wolf
Slime`,crash:"ArgumentOutOfRangeException"}},{id:"q3-l03",skill:"listloop",type:"mcq",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Hero");
names.Add("Hero");
Console.WriteLine(FindAnywhere(names, "Hero"));

int FindAnywhere(List<string> names, string wanted)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == wanted)
        {
            return i;
        }
    }
    return -1;
}`,question:"What is printed?",choices:["1","2","3","-1"],why:["return i leaves the whole function the first time the test is true, at index 1. Index 2 is never looked at.","The loop never reaches index 2, because the function returned at index 1.","3 is the Count. The function returns an index.","Hero is in the list, so the return inside the loop runs before return -1 is reached."],answer:0,verify:{out:"1"}},{id:"q3-l04",skill:"listloop",type:"mcq",stem:"This FindAnywhere has an else inside the loop. The party is Rook, Mote, and Hero.",code:`Console.WriteLine(FindAnywhere(names, "Rook"));
Console.WriteLine(FindAnywhere(names, "Mote"));
Console.WriteLine(FindAnywhere(names, "Hero"));

int FindAnywhere(List<string> names, string wanted)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == wanted)
        {
            return i;
        }
        else
        {
            return -1;
        }
    }
    return -1;
}`,question:"Which of the three calls gives the right index?",choices:["Only the call for Rook","All three","None of them","Only the call for Hero"],why:["On the first pass, either the if or the else returns, so the loop only ever looks at index 0. Rook is at index 0 and gets 0. Mote and Hero get -1. The compiler warns: Unreachable code detected.","The else returns -1 the first time a name does not match, so Mote and Hero are never reached.","Rook is at index 0, the one index the loop looks at, so that call returns 0, which is right.","Hero is at index 2, and the loop never gets past index 0."],answer:0,verify:{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" };
Console.WriteLine(FindAnywhere(names, "Rook"));
Console.WriteLine(FindAnywhere(names, "Mote"));
Console.WriteLine(FindAnywhere(names, "Hero"));
int FindAnywhere(List<string> names, string wanted)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == wanted) { return i; }
        else { return -1; }
    }
    return -1;
}`,out:`0
-1
-1`,warning:"CS0162"}},{id:"q3-l05",skill:"listloop",type:"output",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
names.Add("Wolf");
names.Add("Bat");
names.Add("Slime");
string joined = "";
for (int i = 0; i < names.Count; i++)
{
    joined = joined + names[i] + ", ";
}
Console.WriteLine("[" + joined + "]");`,question:"Type exactly what is printed. Watch the spaces.",answer:"[Wolf, Bat, Slime, ]",why:'Every pass adds a comma and a space after the name, the last pass included. That leaves ", " at the end, just before the bracket.',verify:{out:"[Wolf, Bat, Slime, ]"}},{id:"q3-l06",skill:"listloop",type:"output",stem:"Consider the following code segment.",code:`List<string> pack = new List<string>();
pack.Add("rope");
pack.Add("torch");
pack.Add("bread");
for (int i = 1; i < pack.Count; i++)
{
    Console.WriteLine(pack[i]);
}`,question:"Type exactly what is printed, one line per line.",answer:`torch
bread`,why:"The loop starts at 1, so pack[0], rope, is skipped. It does not crash: i stops at 2, the last index.",verify:{out:`torch
bread`}},{id:"q3-l07",skill:"listloop",type:"mcq",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
PrintAll(names);
Console.WriteLine("done");

void PrintAll(List<string> names)
{
    for (int i = 0; i < names.Count; i++)
    {
        Console.WriteLine(names[i]);
    }
}`,question:"What happens?",choices:["It prints done.","It builds, then crashes on names[0].","It does not build: an empty list cannot be passed.","It prints a blank line, then done."],why:["names.Count is 0, and 0 < 0 is false before the first pass. The loop runs zero times, so names[0] is never read.","The test stops the loop before names[i] is reached.","An empty list is still a List<string>.","The body never runs, so Console.WriteLine(names[i]) is never called."],answer:0,verify:{out:"done"}},{id:"q3-l08",skill:"listloop",type:"output",stem:"Consider the following code segment.",code:`List<string> bag = new List<string>();
bag.Add("potion");
bag.Add("arrow");
bag.Add("potion");
bag.Add("potion");
Console.WriteLine(CountOf(bag, "potion"));
Console.WriteLine(CountOf(bag, "shield"));

int CountOf(List<string> bag, string wanted)
{
    int count = 0;
    for (int i = 0; i < bag.Count; i++)
    {
        if (bag[i] == wanted)
        {
            count = count + 1;
        }
    }
    return count;
}`,question:"Type exactly what is printed, one line per line.",answer:`3
0`,why:"The loop asks the question for every index. potion is at 0, 2, and 3. shield is nowhere, so count stays 0. return count is after the loop, so every item is checked first.",verify:{out:`3
0`}},{id:"q3-l09",skill:"listloop",type:"output",stem:"Consider the following code segment.",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(10);
names.Add("Mote");
health.Add(0);
names.Add("Hero");
health.Add(8);
names.Add("Pip");
health.Add(0);
for (int i = 0; i < names.Count; i++)
{
    if (health[i] > 0)
    {
        Console.WriteLine(names[i]);
    }
}`,question:"Type exactly what is printed, one line per line.",answer:`Rook
Hero`,why:"One i reads both lists. health[1] and health[3] are 0, and 0 > 0 is false, so Mote and Pip are skipped.",verify:{out:`Rook
Hero`}},{id:"q3-l10",skill:"listloop",type:"mcq",stem:"The party now has four characters: Rook, Mote, Hero, and Pip.",code:`void PrintRoster(List<string> names)
{
    for (int i = 0; i < 3; i++)
    {
        Console.WriteLine(names[i]);
    }
}`,question:"What does PrintRoster(names) print?",choices:["Rook, Mote, and Hero, one per line","Rook, Mote, Hero, and Pip, one per line","Rook, Mote, and Hero, then it crashes","Nothing"],why:["The test is i < 3, a number written by hand, so i stops at 2 and Pip, at index 3, is never printed. i < names.Count would print all four.","The loop runs three times, whatever the list's Count is.","Indexes 0, 1, and 2 are all in range, and the loop stops there.","0 < 3 is true, so the loop runs."],answer:0,verify:{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero", "Pip" };
PrintRoster(names);
void PrintRoster(List<string> names) { for (int i = 0; i < 3; i++) { Console.WriteLine(names[i]); } }`,out:`Rook
Mote
Hero`}},{id:"q3-l11",skill:"listloop",type:"output",stem:"This search keeps going after a match.",code:`List<string> items = new List<string>();
items.Add("potion");
items.Add("arrow");
items.Add("potion");
Console.WriteLine(FindLast(items, "potion"));
Console.WriteLine(FindLast(items, "rope"));

int FindLast(List<string> items, string wanted)
{
    int found = -1;
    for (int i = 0; i < items.Count; i++)
    {
        if (items[i] == wanted)
        {
            found = i;
        }
    }
    return found;
}`,question:"Type exactly what is printed, one line per line.",answer:`2
-1`,why:"There is no return inside the loop, so every index is checked and a later match overwrites found. The last potion is at index 2. rope never matches, so found keeps its starting value, -1.",verify:{out:`2
-1`}},{id:"q3-l12",skill:"listloop",type:"mcq",stem:"This function is meant to count the monsters with less than 5 health.",code:`List<int> health = new List<int>();
health.Add(2);
health.Add(9);
health.Add(3);
Console.WriteLine(CountWeak(health));

int CountWeak(List<int> health)
{
    int count = 0;
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] < 5)
        {
            count = count + 1;
        }
        return count;
    }
    return count;
}`,question:"What is printed?",choices:["1","2","0","It does not build: return cannot be inside a loop."],why:["return count is inside the loop, so the function leaves at the end of the first pass. health[0] is 2, so count is 1 by then. The compiler warns: Unreachable code detected.","2 would be right if return count were after the loop's closing brace.","health[0] is 2, and 2 < 5 is true, so count becomes 1 before the return.","return can be inside a loop. It builds, with a warning."],answer:0,verify:{out:"1",warning:"CS0162"}},{id:"q3-l13",skill:"listloop",type:"trace",stem:'Trace CountOf(bag, "potion") for the bag potion, arrow, potion.',code:`int CountOf(List<string> bag, string wanted)
{
    int count = 0;
    for (int i = 0; i < bag.Count; i++)
    {
        if (bag[i] == wanted)
        {
            count = count + 1;
        }
    }
    return count;
}`,question:"Fill in bag[i] and count after each pass, then what the function returns.",columns:["i","bag[i]","count after the pass"],rows:[["0","potion","1"],["1","arrow","1"],["2","potion","2"],["returns","","2"]],given:[[0,0],[1,0],[2,0],[3,0],[3,1]],why:"bag.Count is 3, so there are three passes. count goes up only when bag[i] is potion.",verify:{run:`List<string> bag = new List<string> { "potion", "arrow", "potion" };
int count = 0;
for (int i = 0; i < bag.Count; i++)
{
    if (bag[i] == "potion") { count = count + 1; }
    Console.WriteLine(i + "," + bag[i] + "," + count);
}
Console.WriteLine("returns,," + count);`,out:`0,potion,1
1,arrow,1
2,potion,2
returns,,2`}},{id:"q3-w01",skill:"wr-nolist",type:"wr",source:"2026 exam, question 2(c)",listI:`List<string> monsters = new List<string>();
monsters.Add("Bat");
monsters.Add("Wolf");
monsters.Add("Slime");`,listII:`void PrintMonsters(List<string> monsters)
{
    for (int i = 0; i < monsters.Count; i++)
    {
        Console.WriteLine("A " + monsters[i] + " blocks the way.");
    }
}`,call:"PrintMonsters(monsters);",prompt:"Consider the list included in part (i) of the List section of your Personalized Project Reference. Explain how the list uses abstraction to manage complexity in your program. Suppose the list was not included in your program. Describe how you would need to adjust the code segment in part (ii) of the List section of your Personalized Project Reference so that it has the same behavior. If it is not possible to have the same behavior without the use of the list, explain why.",rows:[{name:"How the list manages complexity",levels:["Missing, or about some other program.","Vague: it stores data or keeps things organized, with nothing about monsters or PrintMonsters.","One name, monsters, holds every monster, so PrintMonsters has one parameter and works for any number of monsters."]},{name:"How List (ii) changes without the list",levels:["Missing, or only about List (i), not PrintMonsters.","Says separate variables would be used, but not what happens to PrintMonsters.","A variable and a parameter for each monster, the loop replaced by one Console.WriteLine per monster, and a new parameter, line, and argument for every monster added. Or: a list that grows while the game runs cannot be printed without the list."]}],model:`The list monsters holds every monster under one name. PrintMonsters takes that one list as its only parameter, and the loop prints one line for each item, so it works for 3 monsters or 30 without changing.

Without the list, each monster needs its own variable: monster1, monster2, and monster3. PrintMonsters would need a parameter for each one, PrintMonsters(string monster1, string monster2, string monster3), and the loop would be replaced by three Console.WriteLine lines, one per monster. Every new monster means another variable, another parameter, another Console.WriteLine, and a changed call.`,note:"The exam gives its one point only when both halves are there.",facts:'PrintMonsters(monsters) prints three lines. After monsters.Add("Ogre"); the same call prints four, with no change to PrintMonsters. The three-variable version still prints three lines after a fourth variable is declared.',verify:{cases:[{run:`List<string> monsters = new List<string> { "Bat", "Wolf", "Slime" };
PrintMonsters(monsters);
monsters.Add("Ogre");
PrintMonsters(monsters);
void PrintMonsters(List<string> monsters) { for (int i = 0; i < monsters.Count; i++) { Console.WriteLine("A " + monsters[i] + " blocks the way."); } }`,out:`A Bat blocks the way.
A Wolf blocks the way.
A Slime blocks the way.
A Bat blocks the way.
A Wolf blocks the way.
A Slime blocks the way.
A Ogre blocks the way.`},{run:`string monster1 = "Bat"; string monster2 = "Wolf"; string monster3 = "Slime"; string monster4 = "Ogre";
PrintMonsters(monster1, monster2, monster3);
void PrintMonsters(string monster1, string monster2, string monster3)
{
    Console.WriteLine("A " + monster1 + " blocks the way.");
    Console.WriteLine("A " + monster2 + " blocks the way.");
    Console.WriteLine("A " + monster3 + " blocks the way.");
}`,out:`A Bat blocks the way.
A Wolf blocks the way.
A Slime blocks the way.`}]}},{id:"q3-w02",skill:"wr-nolist",type:"wr",source:"2026 exam, question 2(c)",listI:`List<string> bag = new List<string>();
bag.Add("potion");
bag.Add("arrow");
bag.Add("potion");
bag.Add("rope");`,listII:`int CountOf(List<string> bag, string wanted)
{
    int count = 0;
    for (int i = 0; i < bag.Count; i++)
    {
        if (bag[i] == wanted)
        {
            count = count + 1;
        }
    }
    return count;
}`,call:'Console.WriteLine(CountOf(bag, "potion"));',prompt:"Consider the list included in part (i) of the List section of your Personalized Project Reference. Explain how the list uses abstraction to manage complexity in your program. Suppose the list was not included in your program. Describe how you would need to adjust the code segment in part (ii) of the List section of your Personalized Project Reference so that it has the same behavior. If it is not possible to have the same behavior without the use of the list, explain why.",rows:[{name:"How the list manages complexity",levels:["Missing, or about some other program.","Vague: it stores data or keeps things organized, with nothing about bag or CountOf.","One name, bag, holds every item, so CountOf has one list parameter and the same loop counts a bag of any size."]},{name:"How List (ii) changes without the list",levels:["Missing, or only about List (i), not CountOf.","Says separate variables would be used, but not what happens to CountOf.","A variable and a parameter for each item, the loop replaced by a separate if for each item (not else if), and a new parameter, if, and argument for every item picked up. Or: a bag that grows while the game runs cannot be counted without the list."]}],model:`The list bag holds every item the player carries under one name. CountOf takes the whole bag as one parameter, and the loop asks the same question about every item, so it counts a bag of 4 items or 40.

Without the list, the items would be four variables, item1 to item4. CountOf would need a parameter for each, and the loop would become four separate if statements, one per item, each adding 1 to count when that item equals wanted. They have to be separate ifs, not else if, or the count stops at the first match. Every item the player picks up means a new variable, a new parameter, a new if, and a changed call.`,note:"The exam gives its one point only when both halves are there.",facts:'CountOf(bag, "potion") is 2. The four-variable version with separate ifs is also 2. With else if it is 1.',verify:{cases:[{run:`List<string> bag = new List<string> { "potion", "arrow", "potion", "rope" };
Console.WriteLine(CountOf(bag, "potion"));
int CountOf(List<string> bag, string wanted) { int count = 0; for (int i = 0; i < bag.Count; i++) { if (bag[i] == wanted) { count = count + 1; } } return count; }`,out:"2"},{run:`Console.WriteLine(CountOf("potion", "arrow", "potion", "rope", "potion"));
Console.WriteLine(CountElse("potion", "arrow", "potion", "rope", "potion"));
int CountOf(string item1, string item2, string item3, string item4, string wanted)
{
    int count = 0;
    if (item1 == wanted) { count = count + 1; }
    if (item2 == wanted) { count = count + 1; }
    if (item3 == wanted) { count = count + 1; }
    if (item4 == wanted) { count = count + 1; }
    return count;
}
int CountElse(string item1, string item2, string item3, string item4, string wanted)
{
    int count = 0;
    if (item1 == wanted) { count = count + 1; }
    else if (item2 == wanted) { count = count + 1; }
    else if (item3 == wanted) { count = count + 1; }
    else if (item4 == wanted) { count = count + 1; }
    return count;
}`,out:`2
1`}]}},{id:"q3-w03",skill:"wr-nolist",type:"wr",source:"2026 exam, question 2(c)",listI:`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");`,listII:`int FindAnywhere(List<string> names, string wanted)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == wanted)
        {
            return i;
        }
    }
    return -1;
}`,call:'Console.WriteLine(FindAnywhere(names, "Mote"));',prompt:"Consider the list included in part (i) of the List section of your Personalized Project Reference. Explain how the list uses abstraction to manage complexity in your program. Suppose the list was not included in your program. Describe how you would need to adjust the code segment in part (ii) of the List section of your Personalized Project Reference so that it has the same behavior. If it is not possible to have the same behavior without the use of the list, explain why.",rows:[{name:"How the list manages complexity",levels:["Missing, or about some other program.","Vague: it stores data or keeps things organized, with nothing about names or FindAnywhere.","One name, names, holds the whole party in order, so FindAnywhere has one list parameter and searches a party of any size."]},{name:"How List (ii) changes without the list",levels:["Missing, or only about List (i), not FindAnywhere.","Says separate variables would be used, but not what happens to FindAnywhere.","A variable and a parameter for each name, the loop replaced by an if and else if for each name returning its position, return -1 at the end, and a new parameter and test for every hero who joins. Or: a party that grows while the game runs cannot be searched without the list."]}],model:`The list names keeps the whole party, in order, under one name. FindAnywhere takes that one list, and its loop checks every index, so the same five lines search a party of 3 or a party of 30.

Without the list, the party is three variables: name1, name2, and name3. FindAnywhere would need a parameter for each one, and the loop would be replaced by a chain: if name1 equals wanted return 0, else if name2 equals wanted return 1, else if name3 equals wanted return 2, then return -1. Every hero who joins means another variable, another parameter, another else if, and a changed call. A party that grows while the game is running could not be searched this way at all.`,note:"The exam gives its one point only when both halves are there.",facts:'FindAnywhere(names, "Mote") is 1. The three-variable chain also gives 1, and -1 for Grub.',verify:{cases:[{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" };
Console.WriteLine(FindAnywhere(names, "Mote"));
int FindAnywhere(List<string> names, string wanted) { for (int i = 0; i < names.Count; i++) { if (names[i] == wanted) { return i; } } return -1; }`,out:"1"},{run:`Console.WriteLine(FindInThree("Rook", "Mote", "Hero", "Mote"));
Console.WriteLine(FindInThree("Rook", "Mote", "Hero", "Grub"));
int FindInThree(string name1, string name2, string name3, string wanted)
{
    if (name1 == wanted) { return 0; }
    else if (name2 == wanted) { return 1; }
    else if (name3 == wanted) { return 2; }
    return -1;
}`,out:`1
-1`}]}},{id:"q3-w04",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:`List<string> monsters = new List<string>();
monsters.Add("Bat");
monsters.Add("Wolf");
monsters.Add("Slime");`,listII:`void PrintMonsters(List<string> monsters)
{
    for (int i = 0; i < monsters.Count; i++)
    {
        Console.WriteLine("A " + monsters[i] + " blocks the way.");
    }
}`,call:"PrintMonsters(monsters);",prompt:"Consider the code segment in part (ii) of the List section of your Personalized Project Reference. Suppose another programmer modifies this code segment. Describe a modification the other programmer could make to this code segment that would result in a logic error. Explain why this modification would result in a logic error.",rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of PrintMonsters.",'A change too vague to try ("change the loop").',"A specific change to PrintMonsters that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does.","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, naming the monsters that are missed or repeated."]}],model:"The other programmer could change int i = 0 to int i = 1. The program still builds and runs, but the first pass reads monsters[1], so the Bat at index 0 is never printed. Only the Wolf and the Slime appear, and nothing warns that a monster was skipped.",note:'A crash is a logic error if the response explains it. A syntax error is not, and "the program will not run" with no explanation earns nothing.',factsTable:[["int i = 1","A Wolf and A Slime only: the Bat is skipped"],["i < monsters.Count - 1","A Bat and A Wolf only: the Slime is skipped"],["i <= monsters.Count","all three lines, then a crash (ArgumentOutOfRangeException) when i is 3"],["monsters[0] in place of monsters[i]","A Bat blocks the way. three times"]],verify:{cases:[{run:`List<string> monsters = new List<string> { "Bat", "Wolf", "Slime" };
for (int i = 1; i < monsters.Count; i++) { Console.WriteLine("A " + monsters[i] + " blocks the way."); }`,out:`A Wolf blocks the way.
A Slime blocks the way.`},{run:`List<string> monsters = new List<string> { "Bat", "Wolf", "Slime" };
for (int i = 0; i < monsters.Count - 1; i++) { Console.WriteLine("A " + monsters[i] + " blocks the way."); }`,out:`A Bat blocks the way.
A Wolf blocks the way.`},{run:`List<string> monsters = new List<string> { "Bat", "Wolf", "Slime" };
for (int i = 0; i <= monsters.Count; i++) { Console.WriteLine("A " + monsters[i] + " blocks the way."); }`,out:`A Bat blocks the way.
A Wolf blocks the way.
A Slime blocks the way.`,crash:"ArgumentOutOfRangeException"},{run:`List<string> monsters = new List<string> { "Bat", "Wolf", "Slime" };
for (int i = 0; i < monsters.Count; i++) { Console.WriteLine("A " + monsters[0] + " blocks the way."); }`,out:`A Bat blocks the way.
A Bat blocks the way.
A Bat blocks the way.`}]}},{id:"q3-w05",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:`List<string> bag = new List<string>();
bag.Add("potion");
bag.Add("arrow");
bag.Add("potion");
bag.Add("rope");`,listII:`int CountOf(List<string> bag, string wanted)
{
    int count = 0;
    for (int i = 0; i < bag.Count; i++)
    {
        if (bag[i] == wanted)
        {
            count = count + 1;
        }
    }
    return count;
}`,call:'Console.WriteLine(CountOf(bag, "potion"));',prompt:"Consider the code segment in part (ii) of the List section of your Personalized Project Reference. Suppose another programmer modifies this code segment. Describe a modification the other programmer could make to this code segment that would result in a logic error. Explain why this modification would result in a logic error.",rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of CountOf.",'A change too vague to try ("change the loop").',"A specific change to CountOf that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does.","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with the count it gives for this bag."]}],model:'The other programmer could move return count; inside the loop, right after the if. It still builds, but the function now leaves at the end of the first pass. For this bag, CountOf(bag, "potion") gives 1 instead of 2, because the potion at index 2 is never checked.',note:'A crash is a logic error if the response explains it. A syntax error is not, and "the program will not run" with no explanation earns nothing.',factsTable:[["return count; inside the loop","1: only bag[0] is checked (the compiler warns Unreachable code detected)"],["int i = 1","1: the potion at index 0 is skipped"],["!= in place of ==","2: it counts arrow and rope, the items that are not potions"],["int count = 1","3: one too many for every call"]],verify:{cases:[{run:`List<string> bag = new List<string> { "potion", "arrow", "potion", "rope" };
Console.WriteLine(CountOf(bag, "potion"));
int CountOf(List<string> bag, string wanted) { int count = 0; for (int i = 0; i < bag.Count; i++) { if (bag[i] == wanted) { count = count + 1; } return count; } return count; }`,out:"1",warning:"CS0162"},{run:`List<string> bag = new List<string> { "potion", "arrow", "potion", "rope" };
Console.WriteLine(CountOf(bag, "potion"));
int CountOf(List<string> bag, string wanted) { int count = 0; for (int i = 1; i < bag.Count; i++) { if (bag[i] == wanted) { count = count + 1; } } return count; }`,out:"1"},{run:`List<string> bag = new List<string> { "potion", "arrow", "potion", "rope" };
Console.WriteLine(CountOf(bag, "potion"));
int CountOf(List<string> bag, string wanted) { int count = 0; for (int i = 0; i < bag.Count; i++) { if (bag[i] != wanted) { count = count + 1; } } return count; }`,out:"2"},{run:`List<string> bag = new List<string> { "potion", "arrow", "potion", "rope" };
Console.WriteLine(CountOf(bag, "potion"));
int CountOf(List<string> bag, string wanted) { int count = 1; for (int i = 0; i < bag.Count; i++) { if (bag[i] == wanted) { count = count + 1; } } return count; }`,out:"3"}]}},{id:"q3-w06",skill:"wr-logic",type:"wr",source:"2025 exam, Set 2, question 2(b)",listI:`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");`,listII:`int FindAnywhere(List<string> names, string wanted)
{
    for (int i = 0; i < names.Count; i++)
    {
        if (names[i] == wanted)
        {
            return i;
        }
    }
    return -1;
}`,call:'Console.WriteLine(FindAnywhere(names, "Hero"));',prompt:"Consider the code segment in part (ii) of the List section of your Personalized Project Reference. Suppose another programmer modifies this code segment. Describe a modification the other programmer could make to this code segment that would result in a logic error. Explain why this modification would result in a logic error.",rows:[{name:"A modification to List (ii) that still runs",levels:["None, a change that does not build (a missing semicolon or brace), or a change to the list instead of FindAnywhere.",'A change too vague to try ("change the loop").',"A specific change to FindAnywhere that builds and runs."]},{name:"Why it is a logic error, consistent with the code",levels:["Missing, or the result described is not what the changed code does.","Says it would be wrong, without saying what comes out wrong.","Says what comes out wrong and why, with the index it gives for a name in this party."]}],model:'The other programmer could add else { return -1; } after the if, inside the loop. It still builds, but now the function returns on the first pass whether or not the name matched. FindAnywhere(names, "Hero") gives -1 instead of 2, because Rook is not Hero and the else returns before Mote or Hero is ever checked. Only Rook would be found.',note:'A crash is a logic error if the response explains it. A syntax error is not, and "the program will not run" with no explanation earns nothing.',factsTable:[["else { return -1; } inside the loop","-1 for Hero (and for Mote): only index 0 is checked"],["i < names.Count - 1","-1 for Hero: the last index is never checked"],["int i = 1","-1 for Rook: index 0 is never checked"],["return i; changed to return i + 1;","3 for Hero: every answer is one too high, and 3 is not an index"]],verify:{cases:[{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" };
Console.WriteLine(F(names, "Hero") + " " + F(names, "Mote"));
int F(List<string> names, string wanted) { for (int i = 0; i < names.Count; i++) { if (names[i] == wanted) { return i; } else { return -1; } } return -1; }`,out:"-1 -1",warning:"CS0162"},{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" };
Console.WriteLine(F(names, "Hero"));
int F(List<string> names, string wanted) { for (int i = 0; i < names.Count - 1; i++) { if (names[i] == wanted) { return i; } } return -1; }`,out:"-1"},{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" };
Console.WriteLine(F(names, "Rook"));
int F(List<string> names, string wanted) { for (int i = 1; i < names.Count; i++) { if (names[i] == wanted) { return i; } } return -1; }`,out:"-1"},{run:`List<string> names = new List<string> { "Rook", "Mote", "Hero" };
Console.WriteLine(F(names, "Hero"));
int F(List<string> names, string wanted) { for (int i = 0; i < names.Count; i++) { if (names[i] == wanted) { return i + 1; } } return -1; }`,out:"3"}]}},...js.items,...Oo.items,...di.items,...Vi.items,...$l]};export{Fd as default};
