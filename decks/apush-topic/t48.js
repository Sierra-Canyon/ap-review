// AP U.S. History, Unit 4 topic quiz 4.8: Jackson and Federal Power.
import { lines } from "../../plot.js";
import { maps } from "../apush/maps.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, topic, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic, difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, topic, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u4", type: "fr", set, part, sub: "abc"[i], topic, lead, ...p }));

const years = ["1821", "1822", "1823", "1824", "1825", "1826", "1827", "1828", "1829", "1830", "1831", "1832", "1833", "1834", "1835", "1836"];
const tariff = [45.0, 37.2, 46.0, 50.2, 50.6, 49.2, 54.0, 47.6, 54.0, 61.4, 47.3, 43.0, 38.3, 40.2, 40.4, 34.9];

export const sets = {
  "t48-s1": {
    id: "t48-s1", name: "Webster replies to Hayne, 1830", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "When my eyes shall be turned to behold for the last time the sun in heaven, may I not see him shining on the broken and dishonored fragments of a once glorious Union; on States dissevered, discordant, belligerent; on a land rent with civil feuds, or drenched, it may be, in fraternal blood! ... bearing for its motto, no such miserable interrogatory as \"What is all this worth?\" nor those other words of delusion and folly, \"Liberty first and Union afterwards\"; but everywhere, spread all over in characters of living light, blazing on all its ample folds, as they float over the sea and over the land, ... Liberty and Union, now and forever, one and inseparable!" },
      { cite: "Daniel Webster, Second Reply to Hayne, United States Senate, January 26, 1830. House Divided Project, Dickinson College.", url: "https://hd.housedivided.dickinson.edu/node/42177", kind: "primary" },
    ] }],
  },
  "t48-s2": {
    id: "t48-s2", name: "Average tariff rates, 1821 to 1836", label: "Chart", intro: "Use the chart below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: lines({ labels: years, labelEvery: 3, series: [{ name: "Dutiable imports", values: tariff }], y: [30, 70], step: 10, yname: "Average tariff (percent)", right: 24, alt: "Line chart of the average tariff on dutiable imports in percent, 1821 to 1836. The rate is 45.0 in 1821, falls to 37.2 in 1822, rises to 50.6 in 1825, is 54.0 in 1827, 47.6 in 1828, 54.0 in 1829, and peaks at 61.4 in 1830. It then falls to 47.3 in 1831, 43.0 in 1832, 38.3 in 1833, 40.2 in 1834, 40.4 in 1835, and 34.9 in 1836." }), caption: "Average tariff on dutiable imports, 1821 to 1836 (percent of the value of dutiable imports)" },
      { table: { head: ["Year", "Percent", "Year", "Percent"], rows: [["1821", "45.0", "1829", "54.0"], ["1822", "37.2", "1830", "61.4"], ["1823", "46.0", "1831", "47.3"], ["1824", "50.2", "1832", "43.0"], ["1825", "50.6", "1833", "38.3"], ["1826", "49.2", "1834", "40.2"], ["1827", "54.0", "1835", "40.4"], ["1828", "47.6", "1836", "34.9"]] } },
      { cite: "Douglas A. Irwin, \"New Estimates of the Average Tariff of the United States, 1790 to 1820\" (NBER Working Paper 9616, 2003), Table 1, average tariff on dutiable imports, gross of drawbacks.", url: "https://www.nber.org/system/files/working_papers/w9616/w9616.pdf", kind: "data" },
    ] }],
  },
  "t48-s3": {
    id: "t48-s3", name: "The election of 1836", label: "Map", intro: "Use the map below to answer the questions that follow.",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f4b-election1836"], caption: "Electoral votes by state in the presidential election of 1836 (present-day state lines shown; Virginia then included present-day West Virginia, which is shaded with it; Florida and Wisconsin were territories and are not shaded)" },
      { cite: "Map drawn for this review from Natural Earth land outlines and U.S. Census Bureau state boundaries (public domain). Results checked against the American Presidency Project, \"Election of 1836\" and the National Archives, Electoral College results, 1836.", kind: "map" },
    ] }],
  },
  "t48-s4": {
    id: "t48-s4", name: "Two views of Andrew Jackson", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Andrew Jackson, in this interpretation, gave ordinary white men a leader who spoke for them. His supporters opposed special privileges for the wealthy and well connected, and Jackson treated the presidency as the one office chosen by all the voters. When he vetoed the recharter of the Second Bank of the United States in 1832, he presented the veto as a defense of farmers and laborers against a powerful financial institution. Historians who take this view argue that the Jacksonian movement widened political participation and made national politics answer more directly to the voters." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "Jackson, in this interpretation, used the language of democracy to expand his own power. He vetoed more bills than all earlier presidents combined, removed federal deposits from the Bank without Congress's approval, and rewarded loyal supporters with government jobs. His Indian Removal Act and the Cherokee removal that followed ignored Native treaty rights and a Supreme Court ruling. Historians who take this view argue that Jackson's idea of the people's will excluded many Americans and strengthened the presidency at the expense of Congress, the courts, and minorities." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t48", name: "Topic 4.8 Quiz: Jackson and Federal Power", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t48-m01", "t48-s1", "4.8", "easy", null,
          "The excerpt was most directly part of a debate over which question?",
          ["Whether the nation or the states held final authority in the Union", "Whether Congress should recharter the Second Bank of the United States", "Whether Missouri should enter the Union as a slave state", "Whether Native nations should be moved west of the Mississippi"],
          ["Correct. In the Webster-Hayne debate of January 1830, Webster argued for a perpetual national Union against the claim, backed by Senator Robert Hayne of South Carolina, that a state could judge and resist federal law.", "The Bank recharter fight came to a head in 1832 and is not what Webster addresses here.", "The Missouri question was settled in 1820 and 1821 and is not the subject of the speech.", "Indian removal was debated in Congress in 1830, but Webster's speech concerns the Union and states' rights."]),
        mcq("t48-m02", "t48-s1", "4.8", "moderate", null,
          "Which statement best describes Webster's purpose in the excerpt?",
          ["To persuade listeners that disunion would destroy liberty itself", "To argue that each state should judge the limits of federal power", "To urge Congress to lower the tariff to calm South Carolina", "To defend the President's removal of deposits from the Bank"],
          ["Correct. Webster pictures a broken Union drenched in civil war and calls Liberty and Union inseparable, so he tries to make disunion unthinkable to his audience.", "That is Hayne's and Calhoun's states' rights position, which Webster is answering.", "The speech does not mention the tariff, and Webster does not propose lowering it.", "The removal of the deposits came in 1833, three years after the speech."]),
        mcq("t48-m03", "t48-s1", "4.8", "difficult", "Comparison",
          "The view Webster rejects in the phrase \"Liberty first and Union afterwards\" most closely resembles an argument in which earlier document?",
          ["The Virginia and Kentucky Resolutions", "Washington's Farewell Address of 1796 to the nation", "The Northwest Ordinance of 1787 for the western lands", "The Monroe Doctrine of 1823 on European colonization"],
          ["Correct. The Virginia and Kentucky Resolutions said states could judge unconstitutional federal acts, the idea Calhoun and Hayne used to defend nullification and the priority of the state.", "Washington's Farewell Address warned against disunion and sectional parties, which is closer to Webster's own view.", "The Northwest Ordinance set up government for the territory north of the Ohio River and says nothing about state resistance to federal law.", "The Monroe Doctrine concerned European colonization in the Americas, not the relation of states to the nation."]),
        mcq("t48-m04", "t48-s2", "4.8", "easy", null,
          "Which conclusion is best supported by the chart for the years 1830 to 1836?",
          ["The average tariff on dutiable imports was lower in 1836 than in 1830", "The average tariff on dutiable imports rose in every year after 1830", "The average tariff on dutiable imports stayed above 50 percent", "The average tariff on dutiable imports was highest in 1836"],
          ["Correct. The rate fell from 61.4 percent in 1830 to 34.9 percent in 1836.", "The rate fell in 1831, 1832, and 1833 and rose only slightly in 1834 and 1835.", "The rate dropped below 50 percent in 1831 and stayed below it.", "The highest rate on the chart is 61.4 percent in 1830, and 1836 has the lowest rate after 1821."]),
        mcq("t48-m05", "t48-s2", "4.8", "moderate", "Causation",
          "Which development most directly helps explain the decline in the chart from 1831 to 1833?",
          ["Congress lowered duties in 1832 and in the Compromise Tariff of 1833", "Congress raised duties sharply in the Tariff of Abominations of 1828", "Banks stopped paying in gold and silver during the Panic of 1837 and the depression", "Merchants avoided British goods under the Embargo Act of 1807"],
          ["Correct. The Tariff of 1832 cut some rates, and the Compromise Tariff of 1833, passed during the nullification crisis, lowered duties gradually over ten years.", "The 1828 tariff raised duties and fits the earlier high rates, not the decline after 1831.", "The Panic of 1837 came after the period shown in the decline.", "The Embargo Act of 1807 ended in 1809 and is outside the years on the chart."]),
        mcq("t48-m06", "t48-s2", "4.8", "moderate", "Causation",
          "Which group most strongly supported the high duties of the late 1820s?",
          ["Northern manufacturers who competed with British goods", "Southern planters who exported cotton to Britain", "Charleston merchants who imported English cloth", "British mill owners who sold textiles in America"],
          ["Correct. Manufacturers in the Northeast and parts of the Middle states wanted high duties to protect their young industries from cheaper British imports.", "Planters paid more for manufactured goods under high duties and feared that British retaliation would hurt cotton sales, so they opposed protection.", "Merchants who imported goods paid the duties and generally opposed higher rates.", "British producers wanted lower American duties so they could sell more goods."]),
        mcq("t48-m07", "t48-s3", "4.8", "moderate", null,
          "Which statement about the election of 1836 is supported by the map?",
          ["Opposition to Van Buren was divided among several candidates, each strong in one region", "Martin Van Buren carried every state in the South and West", "William Henry Harrison won a majority of the electoral votes", "Van Buren carried every one of the New England states"],
          ["Correct. Harrison, Hugh White, and Daniel Webster all won states, and South Carolina's electors voted for Willie Mangum, so opposition to Van Buren was split by region.", "Van Buren lost Georgia and Tennessee to White and South Carolina to Mangum.", "Harrison won 73 electoral votes, fewer than Van Buren's 170.", "Vermont went to Harrison and Massachusetts to Webster."]),
        mcq("t48-m08", "t48-s3", "4.8", "difficult", "Causation",
          "Which explanation best accounts for the Whig strategy shown on the map?",
          ["Whigs hoped regional favorites would deny Van Buren a majority and send the vote to the House", "Whigs held no national organization and so could not take positions on the tariff or the Bank", "Each Whig candidate ran for a different party platform on the question of slavery's expansion", "State law required Whig electors in each region to vote for a favorite son"],
          ["Correct. The new Whig party ran Harrison, White, and Webster in different regions in 1836, hoping to deny Van Buren a majority in the Electoral College so the House would decide.", "The Whigs shared opposition to Jackson's Bank policy and executive power and took common positions, even without one national nominee.", "Slavery's expansion was not the issue that separated the Whig candidates in 1836.", "No state law required electors to vote for a favorite son."]),
        ...saq("t48-q1", "t48-s4", "SAQ 1", "4.8", "Use the passages below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE major difference between the interpretation of Andrew Jackson in Passage 1 and the interpretation in Passage 2.",
            earns: "Describes a difference: Passage 1 says Jackson broadened democracy and spoke for ordinary people, and Passage 2 says he expanded his own power and ignored the rights of others.",
            yes: ["Passage 1 argues that Jackson made politics more democratic, while Passage 2 argues that he used democratic language to strengthen the presidency.", "Passage 1 presents the Bank veto as a defense of ordinary people, while Passage 2 presents Jackson's actions as overreach against Congress and the courts."],
            no: ["Both passages discuss the Bank (a similarity, not a difference).", "Passage 2 mentions Native Americans (names a topic and does not contrast it with Passage 1)."],
            example: "Passage 1 argues that Jackson widened democracy by speaking for ordinary white men against privileged elites. Passage 2 argues that Jackson used the people's name to expand presidential power and to override groups who were not part of his idea of the people.",
            notExample: "Jackson was a president who vetoed the Bank." },
          { prompt: "Explain ONE piece of evidence from 1828 to 1837, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
            earns: "Names specific evidence of Jackson broadening democracy or acting for ordinary voters and explains how it supports Passage 1.",
            yes: ["By 1828 most states had dropped property requirements for white men, and Jackson's election with record turnout showed that more ordinary men were voting.", "Party nominating conventions replaced the congressional caucus, which gave more voters and local delegates a voice in choosing candidates.", "Jackson's Maysville Road veto of 1830 and his stand against the Bank appealed to farmers and workers who distrusted federal favors to special interests."],
            no: ["Jackson was popular (too general).", "Jackson was born poor (not evidence from 1828 to 1837 and does not explain the claim)."],
            example: "Jackson's supporters built a party with state organizations and nominating conventions. Because more white men could vote by the 1820s and 1830s, a party that organized them could carry the election of 1828, which supports the claim that Jackson widened participation.",
            notExample: "Jackson fought in the War of 1812." },
          { prompt: "Explain ONE piece of evidence from 1828 to 1837, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
            earns: "Names specific evidence of Jackson expanding presidential power or ignoring others' rights and explains how it supports Passage 2.",
            yes: ["Jackson's Proclamation to the people of South Carolina in 1832 and the Force Bill of 1833 claimed the power to use federal force against a state.", "The Senate censured Jackson in 1834 for removing the deposits, which shows that Congress saw his action as an abuse of executive power.", "The spoils system gave federal offices to party loyalists, which Jackson's critics said rewarded loyalty instead of ability."],
            no: ["Jackson was a strong president (too general).", "Jackson was a slaveholder (not evidence about presidential power)."],
            example: "In 1833 Jackson ordered the removal of federal deposits from the Second Bank without Congress's approval. In 1834 the Senate censured him, which supports the claim that he enlarged the presidency at the expense of Congress.",
            notExample: "Jackson was president for eight years." },
        ]),
      ] },
  ],
};
