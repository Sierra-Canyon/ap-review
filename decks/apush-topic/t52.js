// AP U.S. History, Unit 5 topic quiz 5.2: Manifest Destiny.
import { bars } from "../../plot.js";

const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.2", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const n = (v) => v.toLocaleString("en-US");

export const sets = {
  "t52-s1": {
    id: "t52-s1", name: "The presidential election of 1844", label: "Table", intro: "Use the data below to answer the questions that follow.",
    sources: [{ title: "Data", blocks: [
      { table: { head: ["Candidate", "Party", "Popular vote", "Share", "Electoral votes"], rows: [
        ["James K. Polk", "Democratic", "1,339,494", "49.5%", "170"],
        ["Henry Clay", "Whig", "1,300,004", "48.1%", "105"],
        ["All other candidates", "", "64,161", "2.4%", "0"],
        ["Total", "", "2,703,659", "100%", "275"],
      ] } },
      { svg: bars({ labels: ["Polk (Democratic)", "Clay (Whig)", "All other candidates"], values: [237588, 232482, 15812], y: [0, 250000], step: 50000, yname: "Votes in New York", width: 560, fmt: n,
          alt: "Bar chart of the popular vote in New York in 1844: James K. Polk, the Democrat, 237,588; Henry Clay, the Whig, 232,482; all other candidates together, 15,812." }),
        caption: "Popular vote in New York, 1844. Polk won the state and its 36 electoral votes with 48.9 percent of the vote; Clay had 47.8 percent; all other candidates together had 3.3 percent. New York's total was 485,882 votes." },
      { cite: "Gerhard Peters and John T. Woolley, The American Presidency Project, \"Presidential Election of 1844\" (national totals and New York). The row for all other candidates is the total vote minus the votes listed for Polk and Clay.", url: "https://www.presidency.ucsb.edu/statistics/elections/1844", kind: "data" },
    ] }],
  },
  "t52-s2": {
    id: "t52-s2", name: "The Democratic platform of 1844", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `Resolved, That our title to the whole of the Territory of Oregon is clear and unquestionable; that no portion of the same ought to be ceded to England or any other power, and that the reoccupation of Oregon and the re-annexation of Texas at the earliest practicable period are great American measures, which this Convention recommends to the cordial support of the Democracy of the Union.` },
      { cite: "Democratic Party Platform of 1844, adopted at the Democratic National Convention, Baltimore, May 1844. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/1844-democratic-party-platform", kind: "primary" },
    ] }],
  },
  "t52-s3": {
    id: "t52-s3", name: "Emigrants in 1846", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: `LAST spring, 1846, was a busy season in the city of St. Louis. Not only were emigrants from every part of the country preparing for the journey to Oregon and California, but an unusual number of traders were making ready their wagons and outfits for Santa Fé. The hotels were crowded, and the gunsmiths and saddlers were kept constantly at work in providing arms and equipments for the different parties of travellers. ... In five or six days we began to see signs of the great western movement that was then taking place. Parties of emigrants, with their tents and wagons, would be encamped on open spots near the bank, on their way to the common rendezvous at Independence.` },
      { cite: "Francis Parkman, The Oregon Trail (1849), chapter I, \"The Frontier.\" Wikisource.", url: "https://en.wikisource.org/wiki/The_Oregon_Trail/Chapter_1", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t52", name: "Topic 5.2 Quiz: Manifest Destiny", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t52-m01", "t52-s1", "easy", null,
          "Which statement about the national result is supported by the table?",
          ["Polk won most electoral votes with less than half the popular vote", "Clay won more popular votes than Polk but lost the electoral count", "A third-party candidate won electoral votes in several states", "Polk won more than half of all the popular votes in the nation"],
          ["Correct. Polk won 170 of 275 electoral votes with 49.5 percent of the popular vote.", "Polk led Clay in the popular vote, 1,339,494 to 1,300,004.", "The table shows no electoral votes for any candidate other than Polk and Clay.", "Polk's share was 49.5 percent, just under half."]),
        mcq("t52-m02", "t52-s1", "moderate", "Causation",
          "Which conclusion about the election is best supported by the New York data?",
          ["Polk's narrow win in New York helped him win the presidency", "Clay lost New York because the Whig Party had collapsed by 1844", "New York voters rejected candidates who favored annexing Texas", "Third-party candidates won New York's electoral votes outright"],
          ["Correct. Polk carried New York by about 5,100 votes, and its 36 electoral votes were more than he needed. Without them he would have fallen short of the 138 needed to win.", "Clay won 47.8 percent in New York, and the Whig Party lasted until the 1850s.", "New York voted for Polk, who ran on annexing Texas and taking Oregon.", "Polk won all of New York's electoral votes."]),
        mcq("t52-m03", "t52-s1", "difficult", "Causation",
          "In 1844 the Liberty Party, which opposed slavery, ran James G. Birney. Which statement about the \"All other candidates\" bar for New York is best supported?",
          ["Votes for minor candidates were larger than Polk's margin", "Minor candidates together finished ahead of Clay in the state", "Minor candidates won a share of New York's electoral votes", "Minor candidates received less than one percent of the vote"],
          ["Correct. The 15,812 votes for all other candidates were more than three times Polk's margin of 5,106. Antislavery voters who backed Birney may have helped Polk.", "Clay received 232,482 votes, far more than all other candidates combined.", "New York's 36 electoral votes all went to Polk.", "Minor candidates won 3.3 percent of the vote in New York, not less than one percent."]),
        mcq("t52-m04", "t52-s1", "easy", null,
          "Which event occurred between Polk's election in 1844 and his inauguration in March 1845?",
          ["Congress passed a resolution to annex Texas", "The United States and Britain signed the Oregon Treaty", "American troops fought Mexican forces on the Rio Grande", "Congress passed the Compromise of 1850"],
          ["Correct. Congress approved annexing Texas by joint resolution, and President Tyler signed it on March 1, 1845.", "The Oregon Treaty was signed in June 1846.", "Fighting on the Rio Grande began in April 1846.", "The Compromise of 1850 came five years later."]),
        mcq("t52-m05", "t52-s2", "easy", null,
          "The words \"reoccupation\" and \"re-annexation\" in the platform suggest that the Democrats believed",
          ["the United States already had a rightful claim to both regions", "Britain and Mexico would give up their claims without a fight", "Oregon and Texas should become independent nations", "the Constitution barred the United States from adding territory"],
          ["Correct. The prefix \"re\" signaled that Democrats saw these lands as already American, since expansionists argued that Oregon and Texas had once been claimed by the United States, Texas as part of the Louisiana Purchase given up in 1819.", "The platform said nothing of a peaceful surrender; later events brought a treaty with Britain and a war with Mexico.", "The platform called for American ownership, not independence.", "Democrats of 1844 favored expansion and did not see the Constitution as a barrier."]),
        mcq("t52-m06", "t52-s2", "moderate", "Causation",
          "Why did the Democrats pair Oregon with Texas in their platform?",
          ["To appeal to Northern and Southern expansionists at once", "To show that both regions would permit slavery and its spread", "To prove that Britain and Mexico had made an alliance", "To settle the old dispute over the Missouri Compromise line"],
          ["Correct. Oregon appealed to Northern and Western voters, and Texas appealed to Southern ones, so the pairing held the party's sections together.", "Oregon lay north of the Missouri Compromise line, and no one expected slavery there.", "Britain and Mexico were not allies; they were separate rivals of the United States.", "The platform did not mention the Missouri Compromise line."]),
        mcq("t52-m07", "t52-s2", "difficult", "Continuity and Change",
          "Which outcome of Polk's presidency shows that the platform's goal was only partly met?",
          ["The Oregon Treaty of 1846 set the boundary at the 49th parallel", "The United States took all of Oregon up to 54°40′ by treaty", "Britain received all the land north of the Columbia River by treaty", "Congress rejected the Oregon Treaty and prepared for war"],
          ["Correct. The treaty gave the United States the land south of the 49th parallel and left what is now British Columbia to Britain, short of \"the whole\" of Oregon.", "Expansionists used the cry \"54°40′ or fight,\" but the United States did not take that much.", "The 1846 line gave the United States the land south of the 49th parallel, including the Columbia River's mouth.", "The Senate approved the Oregon Treaty in June 1846."]),
        mcq("t52-m08", "t52-s2", "moderate", null,
          "Which group in 1844 would most likely have opposed this resolution?",
          ["Whigs who feared that expansion would bring war", "Settlers who were moving to the Willamette Valley in Oregon", "Planters who wanted new cotton land in Texas and beyond", "Democrats in Congress who favored the Western settlers"],
          ["Correct. Many Whigs, including their candidate Henry Clay, opposed annexing Texas because it risked a war with Mexico and a fight over slavery.", "Settlers in Oregon wanted the United States to claim the region.", "Planters saw Texas as a place to grow cotton and favored annexation.", "Western Democrats were among the strongest supporters of expansion."]),
        { id: "t52-q1a", skill: "u5", type: "fr", set: "t52-s3", part: "SAQ 2", sub: "a", topic: "5.2",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Identify ONE piece of evidence in the excerpt that shows that Americans were moving west in large numbers in 1846.",
          earns: "Identifies a detail from the excerpt, such as emigrants from every part of the country preparing for Oregon and California, crowded hotels, or parties of emigrants camped along the river.",
          yes: ["Emigrants from every part of the country were preparing to travel to Oregon and California.", "Parties of emigrants with tents and wagons were camped along the river on the way to Independence.", "Hotels were crowded and gunsmiths and saddlers were busy making supplies for travelers."],
          no: ["Many people lived in St. Louis (not evidence of westward movement).", "Americans wanted to expand (a claim, not a detail from the excerpt)."],
          example: "The excerpt says that emigrants from every part of the country were preparing for the journey to Oregon and California, and that parties with tents and wagons were camped along the river on the way to Independence.",
          notExample: "Parkman traveled to the Rocky Mountains." },
        { id: "t52-q1b", skill: "u5", type: "fr", set: "t52-s3", part: "SAQ 2", sub: "b", topic: "5.2",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that the belief in Manifest Destiny encouraged the movement described in the excerpt.",
          earns: "Explains how the belief that the United States was meant to spread across the continent made settlers and the government favor western migration.",
          yes: ["Manifest Destiny held that Americans were meant to settle the continent, so emigrants and their leaders saw moving to Oregon and California as a national mission.", "Politicians who believed in Manifest Destiny backed claims to Oregon and California, which gave settlers confidence that the government would protect their claims."],
          no: ["Settlers wanted to get rich (does not connect to the belief).", "Manifest Destiny was a belief in expansion (describes the term without linking it to the movement)."],
          example: "Manifest Destiny was the belief that the nation was meant to spread across North America. Many emigrants felt they were carrying out that mission, and leaders such as James K. Polk backed their claims to Oregon, which encouraged more families to go.",
          notExample: "Manifest Destiny was an idea about the future." },
        { id: "t52-q1c", skill: "u5", type: "fr", set: "t52-s3", part: "SAQ 2", sub: "c", topic: "5.2",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that American movement into the West in the 1840s led to conflict with another country.",
          earns: "Explains a specific conflict, such as the dispute with Britain over Oregon, which ended in the 1846 treaty, or the war with Mexico that followed the annexation of Texas and American claims to California.",
          yes: ["American settlers in Oregon led the United States to claim the whole region, which created a dispute with Britain until the Oregon Treaty set the boundary at the 49th parallel in 1846.", "Americans in Texas and California and the annexation of Texas in 1845 angered Mexico, which led to the Mexican-American War."],
          no: ["Settlers fought with Native Americans (a conflict with peoples, not with another country).", "The United States grew larger (does not describe a conflict)."],
          example: "After Texas was annexed in 1845, Mexico and the United States disagreed over the Texas border. Polk sent troops to the disputed land, fighting began in 1846, and the Mexican-American War followed.",
          notExample: "Some countries did not like the United States." },
      ] },
  ],
};
