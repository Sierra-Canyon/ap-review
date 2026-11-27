// AP U.S. History, Unit 5 topic quiz 5.7: Election of 1860 and Secession.
import { bars } from "../../plot.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.7", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

const cands = ["Lincoln (Republican)", "Douglas (Democratic)", "Breckinridge (Southern Democratic)", "Bell (Constitutional Union)"];
const popShare = [39.8, 29.4, 18.2, 12.6];
const elShare = [59.4, 4.0, 23.8, 12.9];

export const sets = {
  "t57-s1": {
    id: "t57-s1", name: "South Carolina's declaration of causes, 1860", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "We affirm that these ends for which this Government was instituted have been defeated, and the Government itself has been made destructive of them by the action of the non-slaveholding States. Those States have assume the right of deciding upon the propriety of our domestic institutions; and have denied the rights of property established in fifteen of the States and recognized by the Constitution; they have denounced as sinful the institution of slavery; ... Observing the forms of the Constitution, a sectional party has found within that Article establishing the Executive Department, the means of subverting the Constitution itself. A geographical line has been drawn across the Union, and all the States north of that line have united in the election of a man to the high office of President of the United States, whose opinions and purposes are hostile to slavery." },
      { cite: "South Carolina Convention, \"Declaration of the Immediate Causes Which Induce and Justify the Secession of South Carolina from the Federal Union,\" December 24, 1860. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/19th_century/csa_scarsec.asp", kind: "primary" },
    ] }],
  },
  "t57-s2": {
    id: "t57-s2", name: "The Crittenden Compromise, 1860", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In all the territory of the United States now held, or hereafter acquired, situated north of latitude 36° 30', slavery or involuntary servitude, except as a punishment for crime, is prohibited while such territory shall remain under territorial government. In all the territory south of said line of latitude, slavery of the African race is hereby recognized as existing, and shall not be interfered with by Congress, but shall be protected as property by all the departments of the territorial government during its continuance." },
      { cite: "Senator John J. Crittenden, Amendments Proposed in Congress, Article I, December 18, 1860. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/19th_century/critten.asp", kind: "primary" },
    ] }],
  },
  "t57-s3": {
    id: "t57-s3", name: "The presidential election of 1860", label: "Chart", intro: "Use the chart and table below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["Lincoln", "Douglas", "Breckinridge", "Bell"], series: [{ name: "Share of popular vote (%)", values: popShare }, { name: "Share of electoral vote (%)", values: elShare }], y: [0, 70], step: 10, yname: "Percent", width: 600,
        alt: "Grouped bar chart of the four candidates in 1860. Lincoln: 39.8 percent of the popular vote and 59.4 percent of the electoral vote. Douglas: 29.4 and 4.0. Breckinridge: 18.2 and 23.8. Bell: 12.6 and 12.9." }),
        caption: "Share of the popular vote and of the electoral vote won by each candidate, 1860 (South Carolina's electors were chosen by its legislature)" },
      { table: { head: ["Candidate and party", "Electoral votes", "Popular votes", "Popular share"], rows: [["Abraham Lincoln, Republican", "180", "1,867,198", "39.8%"], ["Stephen A. Douglas, Democratic", "12", "1,379,434", "29.4%"], ["John C. Breckinridge, Southern Democratic", "72", "854,248", "18.2%"], ["John Bell, Constitutional Union", "39", "591,658", "12.6%"]] } },
      { cite: "American Presidency Project, \"Election of 1860,\" University of California, Santa Barbara (popular vote total 4,692,538).", url: "https://www.presidency.ucsb.edu/statistics/elections/1860", kind: "data" },
    ] }],
  },
  "t57-s4": {
    id: "t57-s4", name: "Why the Deep South seceded", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Most historians agree that slavery was the cause of secession. In this view, the election of 1860 mattered because the Republican Party had won the presidency on a promise to keep slavery out of the territories, which Southern leaders believed would shut slavery in and doom it over time. The Deep South states said as much in their own declarations, which named slavery and the threat of a Republican president. Secession followed from a fear that the national government would no longer protect the institution on which the region's wealth and social order rested." }, PRACTICE ] },
      { title: "Passage 2", blocks: [
        { p: "Other historians point out that Lincoln had promised not to interfere with slavery where it already existed, and that most Southerners did not at first demand secession. In this view, a small group of Southern political leaders, often called fire-eaters, used the shock of Lincoln's election to push state conventions to act quickly, before moderates could build support for compromise. Secession was a political movement organized by leaders in the Deep South, and its success depended on speed and on the failure of Congress to agree on a settlement." }, PRACTICE ] },
    ],
  },
};

export default {
  forms: [
    { id: "t57", name: "Topic 5.7 Quiz: Election of 1860 and Secession", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t57-m01", "t57-s1", "easy", undefined, "The excerpt's main complaint against the Northern states is that they",
          ["threatened slavery and Southern property rights", "had refused to pay their share of the national debt", "had closed Southern ports to all foreign trade", "had passed laws ending slavery in Southern states"],
          ["Correct. The declaration says the Northern states denied property rights in slaves and denounced slavery as sinful.", "The declaration does not mention the national debt.", "No Northern state closed Southern ports to foreign trade.", "No Northern state could pass a law ending slavery inside a Southern state."]),
        mcq("t57-m02", "t57-s1", "easy", undefined, "The \"man\" elected President whom the declaration calls hostile to slavery was",
          ["Abraham Lincoln", "Stephen A. Douglas", "John C. Breckinridge", "John Bell"],
          ["Correct. Lincoln, the Republican candidate, won the election of November 1860, which led South Carolina to secede in December.", "Douglas, the Northern Democratic candidate, finished last in the Electoral College.", "Breckinridge, the Southern Democratic candidate, was the choice of most slaveholding states.", "Bell, the Constitutional Union candidate, carried only Virginia, Kentucky, and Tennessee."]),
        mcq("t57-m03", "t57-s1", "moderate", "Causation", "Which development most directly followed from the position taken in the excerpt?",
          ["Six more Deep South states left the Union by early 1861", "Congress passed a compromise before Lincoln took office", "The Supreme Court ruled that secession was legal", "Lincoln ordered an end to slavery in the Southern states"],
          ["Correct. Mississippi, Florida, Alabama, Georgia, Louisiana, and Texas seceded by February 1861 and joined South Carolina in forming the Confederacy.", "The Crittenden Compromise failed in Congress in December 1860 and January 1861.", "In Texas v. White in 1869, the Court ruled that secession was not legal.", "Lincoln had no power over slavery in the states, and the Emancipation Proclamation came in 1863."]),
        mcq("t57-m04", "t57-s2", "moderate", undefined, "Crittenden's proposal was most directly an attempt to settle the dispute over",
          ["slavery in the western territories", "the tariff on imported goods", "the legality of the African slave trade", "the right of states to nullify federal laws"],
          ["Correct. Crittenden offered to extend the old Missouri Compromise line of 36° 30' to the Pacific and to protect slavery south of it.", "The tariff was a Southern complaint in the 1830s and was not the subject of this plan.", "The slave trade had been banned since 1808.", "Nullification was the issue of the 1832 crisis with South Carolina."]),
        mcq("t57-m05", "t57-s2", "difficult", "Causation", "Lincoln and most Republicans rejected the plan mainly because it would have",
          ["protected slavery south of the line, even in land acquired later", "banned slavery in all territory lying north of the 36° 30' line", "let settlers in each territory vote on whether to allow slavery", "required the federal government to pay owners for freed slaves"],
          ["Correct. The plan recognized slavery south of 36° 30' in territory \"hereafter acquired,\" which went against the Republican platform's demand that slavery not spread.", "A ban north of the line fit the Republican position and was not the objection.", "Popular sovereignty was Douglas's idea, and this plan replaced it with a fixed line.", "The plan said nothing about paying owners for freed slaves."]),
        mcq("t57-m06", "t57-s3", "easy", undefined, "The chart best supports which statement about Lincoln's victory?",
          ["He won a majority of electors with under half the popular vote", "He won a majority of both the popular vote and the electors", "He lost the popular vote but won in the Electoral College", "He won because the House of Representatives chose him"],
          ["Correct. Lincoln won 59.4 percent of the electoral vote with 39.8 percent of the popular vote, because the other three candidates split the rest.", "Lincoln's popular share was 39.8 percent, well under half.", "Lincoln had the most popular votes of any candidate.", "No House vote was needed, since Lincoln had 180 of 303 electoral votes."]),
        mcq("t57-m07", "t57-s3", "moderate", "Comparison", "The chart shows that Douglas, unlike Breckinridge,",
          ["won a large popular share but few electors", "won a larger share of electors than of popular votes", "carried most of the slave states in the Deep South", "received far fewer popular votes than Bell did"],
          ["Correct. Douglas won 29.4 percent of the popular vote but only 4.0 percent of the electors, because his votes were spread thinly across many states.", "Breckinridge, not Douglas, won a larger share of electors than of popular votes.", "Breckinridge carried most of the slave states, and Douglas carried only Missouri and part of New Jersey.", "Douglas had more than twice as many popular votes as Bell."]),
        mcq("t57-m08", "t57-s3", "difficult", "Causation", "Which development most directly explains why two Democrats, Douglas and Breckinridge, ran in 1860?",
          ["Southern Democrats demanded federal protection for slavery in the territories", "Northern Democrats demanded that Congress ban slavery in all the territories", "Southern Democrats opposed the Kansas-Nebraska Act of 1854", "Douglas called for a federal law protecting slavery in the territories"],
          ["Correct. At the Democratic convention in 1860, Southern delegates left when it refused a platform protecting slavery in the territories, and the party named two candidates.", "Northern Democrats favored popular sovereignty and did not ask Congress to ban slavery in the territories.", "Southern Democrats had supported the Kansas-Nebraska Act, which repealed the Missouri Compromise.", "Douglas supported popular sovereignty and opposed a federal slave code."]),
        { id: "t57-q1a", skill: "u5", type: "fr", set: "t57-s4", part: "SAQ 1", sub: "a", topic: "5.7",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of why the Deep South seceded in 1860 and 1861.",
          earns: "Describes a difference: Passage 1 says fear for slavery's future under a Republican president caused secession, and Passage 2 says Southern political leaders pushed it quickly through conventions.",
          yes: ["Passage 1 explains secession as a response to the threat Republicans posed to slavery, while Passage 2 explains it as the work of a small group of leaders who acted quickly.", "Passage 1 points to the election and slavery as the cause, and Passage 2 points to the organizing of fire-eaters and the failure of compromise."],
          no: ["Both passages discuss Lincoln's election (a similarity, not a difference).", "Passage 2 is about the South (names a region and does not state a contrast)."],
          example: "Passage 1 argues that the Deep South seceded because Republican control of the presidency threatened slavery's future. Passage 2 argues that secession came from a small group of Southern leaders who moved fast to take states out before compromise could succeed.",
          notExample: "The passages are about the secession of Southern states in 1860 and 1861." },
        { id: "t57-q1b", skill: "u5", type: "fr", set: "t57-s4", part: "SAQ 1", sub: "b", topic: "5.7",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1854 to 1861, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
          earns: "Names specific evidence from 1854 to 1861 and explains how it shows fear for slavery's future driving secession.",
          yes: ["The Dred Scott decision of 1857 and the Republican demand to ban slavery from the territories showed that slavery's spread was the central dispute, which supports the view that the Republican victory felt like a threat to slavery.", "John Brown's raid on Harpers Ferry in 1859 raised Southern fears of slave revolt backed by Northerners, which made a Republican president seem dangerous to slaveholders.", "Mississippi's declaration of January 1861 said that its position was thoroughly identified with the institution of slavery, which shows slavery as the stated cause."],
          no: ["The North and South had different economies (too general, with no link to slavery or the election).", "The Civil War began at Fort Sumter in April 1861 (a result, not evidence of the cause)."],
          example: "The Republican platform of 1860 opposed the spread of slavery into the territories. Slaveholders believed that a party built on that idea would confine slavery and weaken it, which is why Passage 1 says Southern leaders saw the election as a danger to the institution.",
          notExample: "Many Southerners owned slaves and wanted to keep them." },
        { id: "t57-q1c", skill: "u5", type: "fr", set: "t57-s4", part: "SAQ 1", sub: "c", topic: "5.7",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1860 to 1861, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
          earns: "Names specific evidence from 1860 to 1861 and explains how it shows leaders moving fast, or compromise failing, or Southerners divided.",
          yes: ["South Carolina's convention voted to secede on December 20, 1860, before Lincoln took office, which shows leaders acting quickly on the election result alone.", "The Crittenden Compromise failed in Congress in December 1860 and January 1861, which supports the claim that secession succeeded because Congress did not agree on a settlement.", "Virginia, North Carolina, Tennessee, and Arkansas did not secede until after Fort Sumter, which shows that many Southerners did not demand secession at first."],
          no: ["Lincoln was elected in November 1860 (a fact in both passages, not evidence for Passage 2).", "Southerners wanted to protect slavery (the claim of Passage 1)."],
          example: "South Carolina called a convention and voted to secede on December 20, 1860, months before Lincoln took office and before he had taken any action against slavery. That speed shows leaders pushing secession, as Passage 2 argues.",
          notExample: "Lincoln was against slavery and wanted to end it." },
      ] },
  ],
};
