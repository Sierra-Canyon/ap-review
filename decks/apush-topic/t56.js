// AP U.S. History, Unit 5 topic quiz 5.6: Failure of Compromise.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.6", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t56-s1": {
    id: "t56-s1", name: "Democratic platform illustrated, 1856", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u5-democratic-platform-illustrated.jpg", alt: "A print built around a tall flagpole. The flag at top reads \"Buchanan & Breckinridge, Modern Democracy,\" and large letters read \"Democratic Platform Illustrated.\" On the left, under the words \"Squatter sovereignty demonstrated,\" a man raises a cane to beat a man who has fallen from his desk, while a frontier town burns in the distance. On the right, under words about \"our just rights in the Gulf of Mexico,\" a ship sails past a burning town; a Black man and a Black woman kneel in front of a white man with a whip, and one asks, \"Is this Democracy?\" The year 1856 is printed at the foot of the pole.", caption: "A Republican campaign print published in New York in 1856 against the Democratic candidates James Buchanan and John C. Breckinridge.", credit: "Library of Congress, Prints and Photographs Division, LC-USZ62-13211", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2008661581/" },
      { cite: "\"Democratic platform illustrated,\" print published by James G. Varney, New York; B. Thurston, printer, 1856. Library of Congress.", url: "https://www.loc.gov/item/2008661581/", kind: "primary" },
    ] }],
  },
  "t56-s2": {
    id: "t56-s2", name: "Buchanan's inaugural address, 1857", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `Congress is neither "to legislate slavery into any Territory or State nor to exclude it therefrom, but to leave the people thereof perfectly free to form and regulate their domestic institutions in their own way, subject only to the Constitution of the United States." ... A difference of opinion has arisen in regard to the point of time when the people of a Territory shall decide this question for themselves. This is, happily, a matter of but little practical importance. Besides, it is a judicial question, which legitimately belongs to the Supreme Court of the United States, before whom it is now pending, and will, it is understood, be speedily and finally settled. To their decision, in common with all good citizens, I shall cheerfully submit, whatever this may be ...` },
      { cite: "James Buchanan, Inaugural Address, March 4, 1857. Wikisource.", url: "https://en.wikisource.org/wiki/James_Buchanan%27s_Inaugural_Address", kind: "primary" },
    ] }],
  },
  "t56-s3": {
    id: "t56-s3", name: "Two historians on the failure of compromise", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Historian A", blocks: [
        { p: `By the mid-1850s two acts of the national government had destroyed the idea that Congress could settle slavery's place in the West. The Kansas-Nebraska Act repealed the Missouri Compromise line and opened land that had been closed to slavery. Soon after, the Supreme Court ruled that Congress could not ban slavery in the territories at all. Northerners and Southerners were left with no shared rule for the territories, which made further compromise nearly impossible.` },
        PRACTICE,
      ] },
      { title: "Historian B", blocks: [
        { p: `Compromise failed because the political parties that had held the nation together broke apart. The Whig Party fell apart after 1852, and the Democratic Party later split along sectional lines. The new Republican Party drew its support only from the North, so its leaders did not need votes in the South. Without national parties that needed support in both sections, few politicians had a reason to compromise.` },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t56", name: "Topic 5.6 Quiz: Failure of Compromise", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t56-m01", "t56-s1", "easy", "Sourcing",
          "Why did the printmaker have a Black man and woman ask, \"Is this Democracy?\"",
          ["To argue that Democratic policy spread slavery", "To praise the Democrats for protecting Black Americans' rights", "To call on Congress to end slavery in every state at once", "To urge voters to support Fillmore and the American Party"],
          ["Correct. The Republican printmaker meant that Democratic policy would extend slavery while claiming to defend liberty.", "The print attacks the Democrats and does not praise them.", "Republicans in 1856 opposed the spread of slavery but did not demand its immediate end in the states.", "The print is aimed at Buchanan and Breckinridge and does not mention the American Party."]),
        mcq("t56-m02", "t56-s1", "moderate", "Causation",
          "The scene on the left most likely refers to which events of 1856?",
          ["Violence in Kansas and in the Senate in 1856", "The Nat Turner revolt in Southampton County, Virginia", "John Brown's raid on the federal arsenal at Harpers Ferry", "The Panic of 1857 and the bank failures that followed"],
          ["Correct. The burning town recalls the sack of Lawrence, Kansas, and the man beaten at his desk recalls the caning of Senator Charles Sumner, both in May 1856.", "Nat Turner's revolt took place in 1831.", "John Brown's raid came in 1859, three years after the print.", "The Panic of 1857 came after the 1856 election."]),
        mcq("t56-m03", "t56-s1", "difficult", "Comparison",
          "What did \"squatter sovereignty\" mean in the political debates of the 1850s?",
          ["The idea that settlers in a territory should decide on slavery", "The idea that Congress should ban slavery in every territory", "The idea that settlers could claim western land for free", "The idea that the courts should protect slavery in the territories"],
          ["Correct. Critics used \"squatter sovereignty\" for popular sovereignty, the principle in the Kansas-Nebraska Act that settlers would decide the question.", "That was the position of the Wilmot Proviso and, later, of the Republican Party.", "Free land for settlers was the aim of the later Homestead Act.", "The Court's ruling in Dred Scott, in 1857, came after this print."]),
        mcq("t56-m04", "t56-s1", "moderate", null,
          "The words about \"our just rights in the Gulf of Mexico\" on the right side most likely refer to Democratic interest in",
          ["acquiring Cuba to extend slavery in the Caribbean", "annexing the Republic of Texas as a slave state", "buying land from Mexico for a southern railroad route", "buying the Louisiana Territory from France in 1803"],
          ["Correct. In 1854 the Ostend Manifesto urged the United States to buy Cuba from Spain, and critics saw this as a plan to add slave territory.", "Texas was annexed in 1845, eleven years earlier.", "The Gadsden Purchase of 1853 was a land deal along the Mexican border, not in the Gulf.", "The Louisiana Purchase was made in 1803."]),
        mcq("t56-m05", "t56-s2", "easy", null,
          "The principle that Buchanan describes in the first sentence is called",
          ["popular sovereignty in the territories", "judicial review by the Supreme Court", "nullification of federal laws by a state", "manifest destiny across the continent"],
          ["Correct. Leaving \"the people thereof perfectly free to form and regulate their domestic institutions\" describes popular sovereignty, the principle in the Kansas-Nebraska Act of 1854.", "Judicial review is the power of courts to strike down laws.", "Nullification was the claim that a state could void a federal law.", "Manifest destiny was the belief that the nation was meant to spread across the continent."]),
        mcq("t56-m06", "t56-s2", "moderate", null,
          "The judicial question Buchanan says is \"now pending\" was decided in",
          ["Dred Scott v. Sandford, announced two days after his inauguration", "Worcester v. Georgia, announced in the following year", "Plessy v. Ferguson, announced in his last year in office", "Prigg v. Pennsylvania, announced during his presidential campaign"],
          ["Correct. The Supreme Court announced its Dred Scott decision on March 6, 1857.", "Worcester v. Georgia was decided in 1832 and concerned the Cherokee.", "Plessy v. Ferguson was decided in 1896.", "Prigg v. Pennsylvania was decided in 1842."]),
        mcq("t56-m07", "t56-s2", "difficult", "Causation",
          "Which effect of the Court's decision most directly conflicted with the principle Buchanan describes?",
          ["It held that Congress could not ban slavery in the territories", "It ordered that Kansas be admitted to the Union as a free state", "It upheld the Missouri Compromise line against a challenge", "It declared that Black Americans were citizens of the nation"],
          ["Correct. Chief Justice Taney's opinion said Congress had no power to bar slavery from the territories, which raised the question of whether territorial settlers could do so.", "The decision did not decide Kansas's status.", "The decision struck down the Missouri Compromise line as unconstitutional.", "Taney's opinion said that Black Americans could not be citizens."]),
        mcq("t56-m08", "t56-s2", "moderate", "Continuity and Change",
          "Which development best shows that Buchanan's hope for a lasting settlement of the territorial question was not met?",
          ["Rival free-state and proslavery governments in Kansas", "California entered the Union as a free state in 1850", "Texas gave up its claim to part of New Mexico in 1850", "Congress organized the Territory of Utah in 1850"],
          ["Correct. In 1857 and 1858 the fight over the proslavery Lecompton Constitution in Kansas showed popular sovereignty bringing conflict, not settlement.", "California's admission came in 1850, seven years before.", "The Texas boundary was settled in 1850.", "Utah was organized in 1850."]),
        { id: "t56-q1a", skill: "u5", type: "fr", set: "t56-s3", part: "SAQ 1", sub: "a", topic: "5.6",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between Historian A's and Historian B's interpretations of why compromise failed in the 1850s.",
          earns: "Describes a difference, such as A's focus on the Kansas-Nebraska Act and the Supreme Court's ruling that ended shared rules for the territories, and B's focus on the breakup of national political parties.",
          yes: ["Historian A argues that acts and rulings about slavery in the territories ended the rules for compromise, while Historian B argues that the breakup of national parties removed the reason to compromise.", "Historian A blames decisions by the government, while Historian B blames changes in the party system."],
          no: ["Both historians discuss the failure of compromise (not a difference).", "Historian A mentions the Supreme Court (does not compare with Historian B)."],
          example: "Historian A says that the Kansas-Nebraska Act and the Supreme Court's ruling left the sections without a shared rule for the territories. Historian B says that compromise ended because the national parties broke apart and sectional parties had no need to compromise.",
          notExample: "Historian A and Historian B disagree about the 1850s." },
        { id: "t56-q1b", skill: "u5", type: "fr", set: "t56-s3", part: "SAQ 1", sub: "b", topic: "5.6",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the years from 1854 to 1860 that is not mentioned in the passages and that supports Historian A's interpretation.",
          earns: "Explains how an event tied to slavery in the territories, such as fighting in Kansas, the Lecompton Constitution, or Northern outrage over the Dred Scott ruling, shows that the lack of a shared rule made compromise fail.",
          yes: ["Proslavery and free-state settlers fought in Kansas after 1854 because the Kansas-Nebraska Act left the question to settlers, and the violence showed that no rule could settle the dispute peacefully.", "In 1858 Congress fought bitterly over admitting Kansas under the proslavery Lecompton Constitution, which showed that the sections could not agree on a rule for the territories."],
          no: ["The Whig Party collapsed (evidence for Historian B).", "The North and South disagreed about slavery (too general)."],
          example: "After the Kansas-Nebraska Act left slavery's future in Kansas to the settlers, proslavery and free-state forces fought there, in what was called Bleeding Kansas. The violence shows that without a shared rule for the territories, the conflict could not be settled by compromise.",
          notExample: "Some people did not want compromise." },
        { id: "t56-q1c", skill: "u5", type: "fr", set: "t56-s3", part: "SAQ 1", sub: "c", topic: "5.6",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the years from 1854 to 1860 that is not mentioned in the passages and that supports Historian B's interpretation.",
          earns: "Explains how a development in the party system, such as the Republican Party's all-Northern vote in 1856 and 1860, the split of the Democrats in 1860, or the breakup of the Know-Nothing movement, shows that parties no longer held the sections together.",
          yes: ["In 1856 the Republican candidate John C. Frémont won most Northern states and almost no Southern votes, which showed a party with only sectional support.", "In 1860 the Democratic Party split in two, with Northern Democrats backing Stephen Douglas and Southern Democrats backing John C. Breckinridge, which left no party with support in both sections."],
          no: ["The Supreme Court decided the Dred Scott case (evidence for Historian A).", "People voted in elections (too general)."],
          example: "In 1860 the Democratic Party split in two. Northern Democrats nominated Stephen Douglas and Southern Democrats nominated John C. Breckinridge, so the last national party broke apart and the election was fought along sectional lines.",
          notExample: "Political parties were important." },
      ] },
  ],
};
