// AP U.S. History, Unit 5 topic quiz 5.4: The Compromise of 1850.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.4", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t54-s1": {
    id: "t54-s1", name: "The Utah Act, 1850", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `That all that part of the territory of the United States included within the following limits, to wit: Bounded on the west by the State of California ... and on the south by the thirty-seventh parallel of north latitude, be, and the same is hereby, created into a temporary government, by the name of the Territory of Utah; and, when admitted as a State, the said Territory, or any portion of the same, shall be received into the Union, with or without slavery, as their constitution may prescribe at the time of their admission ... That the legislative power of said Territory shall extend to all rightful subjects of legislation, consistent with the Constitution of the United States and the provisions of this act ...` },
      { cite: "An Act to establish a Territorial Government for Utah, September 9, 1850, sections 1 and 6, printed in Francis Newton Thorpe, ed., The Federal and State Constitutions (1909). Wikisource.", url: "https://en.wikisource.org/wiki/The_Federal_and_State_Constitutions/The_Territory_of_Utah%E2%80%941850", kind: "primary" },
    ] }],
  },
  "t54-s2": {
    id: "t54-s2", name: "Fillmore on the compromise measures, 1850", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `It was hardly to have been expected that the series of measures passed at your last session with the view of healing the sectional differences which had sprung from the slavery and territorial questions should at once have realized their beneficent purpose. All mutual concession in the nature of a compromise must necessarily be unwelcome to men of extreme opinions. And though without such concessions our Constitution could not have been formed, and can not be permanently sustained, yet we have seen them made the subject of bitter controversy in both sections of the Republic. ... The series of measures to which I have alluded are regarded by me as a settlement in principle and substance—a final settlement of the dangerous and exciting subjects which they embraced.` },
      { cite: "Millard Fillmore, First Annual Message to Congress, December 2, 1850. Wikisource.", url: "https://en.wikisource.org/wiki/Millard_Fillmore%27s_First_State_of_the_Union_Address", kind: "primary" },
    ] }],
  },
  "t54-s3": {
    id: "t54-s3", name: "Two historians on the Compromise of 1850", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Historian A", blocks: [
        { p: `The Compromise of 1850 worked. It settled the dispute over the Mexican Cession, admitted California as a free state, and gave Southerners a stronger Fugitive Slave Act in return. Most Americans in both parties accepted the package, and for several years Congress did not fight over slavery in the territories. The compromise bought the nation a period of calm and showed that the political system could still resolve sectional disputes.` },
        PRACTICE,
      ] },
      { title: "Historian B", blocks: [
        { p: `The Compromise of 1850 did not settle the conflict. It only postponed it. The Fugitive Slave Act forced Northerners to take part in returning people to slavery, and many were outraged. The compromise also left the question of slavery in the new territories to the settlers themselves, which opened the way to new fights over western land. Instead of ending the conflict, the compromise moved it to new ground.` },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t54", name: "Topic 5.4 Quiz: The Compromise of 1850", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t54-m01", "t54-s1", "easy", null,
          "According to the excerpt, who would decide whether Utah entered the Union with slavery?",
          ["The people of Utah, through their state constitution", "Congress, through a separate law passed before statehood", "The president, through an executive order issued in 1850", "The Supreme Court, through a ruling on the territory's laws"],
          ["Correct. The act says Utah would enter the Union \"with or without slavery, as their constitution may prescribe.\"", "The act left the question open and did not ban or protect slavery in Utah.", "The act does not give the president this power.", "The act does not mention the Supreme Court; the Dred Scott ruling came in 1857."]),
        mcq("t54-m02", "t54-s1", "moderate", "Comparison",
          "How did the approach in the excerpt differ from the Wilmot Proviso of 1846?",
          ["It did not ban slavery in the land taken from Mexico", "It banned slavery everywhere in the Mexican Cession", "It extended the Missouri Compromise line to the Pacific", "It required Congress to approve each slave state"],
          ["Correct. The Proviso would have banned slavery in all land won from Mexico; the Utah Act left slavery's future to the settlers.", "The act did not ban slavery in the territory.", "Extending the 36°30′ line to the Pacific was a different proposal, and Congress did not adopt it.", "The act placed no such requirement on Congress."]),
        mcq("t54-m03", "t54-s1", "difficult", "Causation",
          "Which factor best explains why Congress took this approach to slavery in Utah?",
          ["Northerners and Southerners could not agree on a ban or a guarantee", "The Supreme Court had ruled that Congress could not ban slavery", "The Kansas-Nebraska Act had repealed the Missouri Compromise", "The Mormon settlers had demanded the right to own slaves"],
          ["Correct. Neither section could pass its own plan, so Congress left slavery's status to the settlers, an approach later called popular sovereignty.", "The Dred Scott decision came in 1857, seven years later.", "The Kansas-Nebraska Act was passed in 1854, four years later.", "Utah's settlers were mostly Mormons, and the act was not a response to a demand for slave ownership."]),
        mcq("t54-m04", "t54-s1", "easy", null,
          "Which other measure was part of the Compromise of 1850?",
          ["California was admitted to the Union as a free state", "The Missouri Compromise line was repealed in 1850", "The United States annexed Texas as a slave state", "Congress banned the slave trade between the states"],
          ["Correct. California entered as a free state in September 1850, in exchange for a stronger fugitive slave law and popular sovereignty in the other new territories.", "The Missouri Compromise was repealed in 1854 by the Kansas-Nebraska Act.", "Texas was annexed in 1845; the compromise settled its boundary with New Mexico.", "The compromise ended the slave trade in the District of Columbia, not among the states."]),
        mcq("t54-m05", "t54-s2", "easy", "Sourcing",
          "Fillmore's main purpose in the excerpt was to",
          ["defend the compromise measures as a lasting settlement", "ask Congress to repeal the Fugitive Slave Act of 1850", "propose a plan to end slavery in all the territories", "report that Texas had accepted its new western boundary"],
          ["Correct. Fillmore called the measures \"a final settlement\" and defended them as needed to heal the sectional differences.", "Fillmore signed the Fugitive Slave Act and defended it.", "He did not propose to end slavery in the territories.", "He mentioned Texas's boundary elsewhere in the message, not in this excerpt."]),
        mcq("t54-m06", "t54-s2", "moderate", null,
          "Which groups did Fillmore most likely mean by \"men of extreme opinions\"?",
          ["Southern defenders of slavery and Northern abolitionists", "Northern Whigs and Southern Whigs in the same party", "Settlers in Utah and settlers in New Mexico Territory", "Moderate Democrats and Whigs backing the measures"],
          ["Correct. Southern fire-eaters and Northern abolitionists both attacked the compromise, from opposite sides.", "Whigs were divided over the compromise but were not the extremes Fillmore meant.", "The groups were not separated by the compromise in that way.", "Those who accepted the compromise were the moderates Fillmore wanted to win over."]),
        mcq("t54-m07", "t54-s2", "difficult", "Continuity and Change",
          "Which later event most clearly showed that Fillmore's hope for a \"final settlement\" had failed?",
          ["The Kansas-Nebraska Act of 1854 reopened the slavery issue", "The Mexican-American War began in 1846 on the Rio Grande", "The Wilmot Proviso was introduced in the House in 1846", "The Oregon Treaty was signed with Britain in 1846"],
          ["Correct. By repealing the Missouri Compromise line, the Kansas-Nebraska Act set off new fights over slavery in the West.", "The war began four years before Fillmore's message.", "The Wilmot Proviso was introduced in 1846, before the compromise.", "The Oregon Treaty was signed in 1846 and had nothing to do with the compromise."]),
        mcq("t54-m08", "t54-s2", "difficult", "Comparison",
          "Fillmore says \"without such concessions our Constitution could not have been formed.\" Which earlier event is he most likely referring to?",
          ["The compromises at the Constitutional Convention of 1787", "The Missouri Compromise of 1820 over Maine and Missouri", "The Treaty of Guadalupe Hidalgo of 1848 with Mexico", "The Nullification Crisis of 1832 and 1833 in South Carolina"],
          ["Correct. At the 1787 convention delegates compromised over representation, with the Great Compromise and the three-fifths clause, to win agreement on the Constitution.", "The Missouri Compromise came three decades after the Constitution was written, so it could not have helped form it.", "The treaty ended the Mexican War and did not shape the Constitution.", "The crisis arose long after the Constitution was written."]),
        { id: "t54-q1a", skill: "u5", type: "fr", set: "t54-s3", part: "SAQ 1", sub: "a", topic: "5.4",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between Historian A's and Historian B's interpretations of the effects of the Compromise of 1850.",
          earns: "Describes a difference, such as A's view that the compromise succeeded in calming sectional conflict and B's view that it only postponed the conflict and moved it to new ground.",
          yes: ["Historian A argues that the compromise brought calm and showed the system could solve disputes, while Historian B argues that it only postponed the conflict.", "Historian A sees the Fugitive Slave Act as part of a workable bargain, while Historian B sees it as a cause of Northern anger."],
          no: ["Both historians discuss the Fugitive Slave Act (not a difference).", "Historian A thinks the compromise was good (does not compare the two views)."],
          example: "Historian A argues that the compromise settled the dispute and gave the nation several calm years. Historian B argues that it only delayed the conflict, since the Fugitive Slave Act angered the North and the compromise moved the fight over slavery to new land.",
          notExample: "The compromise was passed in 1850." },
        { id: "t54-q1b", skill: "u5", type: "fr", set: "t54-s3", part: "SAQ 1", sub: "b", topic: "5.4",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the years from 1850 to 1854 that is not mentioned in the passages and that supports Historian A's interpretation.",
          earns: "Explains evidence of calm or acceptance, such as both parties' platforms of 1852 endorsing the compromise as a final settlement, Franklin Pierce's large victory that year, or the decline of the Free Soil Party's vote.",
          yes: ["In 1852 both the Whig and the Democratic platforms accepted the compromise measures as a final settlement, which shows broad acceptance.", "Franklin Pierce, who supported the compromise, won the presidency easily in 1852, while the antislavery Free Soil Party won far fewer votes than in 1848."],
          no: ["The Civil War began in 1861 (outside the dates and does not support A).", "Some people liked the compromise (too general)."],
          example: "In 1852 both major parties wrote platforms that accepted the compromise measures as a final settlement. Franklin Pierce, a Democrat who supported them, won easily, which shows broad acceptance of the compromise.",
          notExample: "People in the 1850s were happy." },
        { id: "t54-q1c", skill: "u5", type: "fr", set: "t54-s3", part: "SAQ 1", sub: "c", topic: "5.4",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the years from 1850 to 1854 that is not mentioned in the passages and that supports Historian B's interpretation.",
          earns: "Explains evidence that the compromise failed to end the conflict, such as Northern resistance to the Fugitive Slave Act, the popularity of Uncle Tom's Cabin, or the Kansas-Nebraska Act of 1854.",
          yes: ["Northern communities resisted the Fugitive Slave Act, as when a crowd rescued a captured man in Boston in 1851 and states passed personal liberty laws, which kept the conflict alive.", "Harriet Beecher Stowe's Uncle Tom's Cabin, published in 1852, turned many Northerners against slavery.", "The Kansas-Nebraska Act of 1854 repealed the Missouri Compromise and reopened the fight over slavery in the territories."],
          no: ["Texas gave up its claim to part of New Mexico (part of the compromise itself).", "The North and South were different (too general)."],
          example: "In 1852 Harriet Beecher Stowe published Uncle Tom's Cabin, which sold widely in the North and turned many readers against slavery. This shows that anger over slavery, and over the Fugitive Slave Act, continued after the compromise.",
          notExample: "Many people disagreed with each other." },
      ] },
  ],
};
