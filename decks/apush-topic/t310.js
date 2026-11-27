// AP U.S. History Unit 3 topic quiz 3.10: Shaping a New Republic (1754 to 1800).
import { bars } from "../../plot.js";
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.10", difficulty, reasoning, question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t310-s3", part: "SAQ 1", sub, topic: "3.10", lead: "Use the passages below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";

const votes = [
  ["Connecticut", 9, 9, 0], ["Delaware", 3, 3, 0], ["Georgia", 4, 0, 4], ["Kentucky", 4, 0, 4], ["Maryland", 10, 7, 4], ["Massachusetts", 16, 16, 0],
  ["New Hampshire", 6, 6, 0], ["New Jersey", 7, 7, 0], ["New York", 12, 12, 0], ["North Carolina", 12, 1, 11], ["Pennsylvania", 15, 1, 14],
  ["Rhode Island", 4, 4, 0], ["South Carolina", 8, 0, 8], ["Tennessee", 3, 0, 3], ["Vermont", 4, 4, 0], ["Virginia", 21, 1, 20],
];

export const sets = {
  "t310-s2": { id: "t310-s2", name: "Hamilton on the public debt, 1790", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "... the next enquiry which suggests itself is, by what means it is to be effected? The ready answer to which question is, by good faith, by a punctual performance of contracts. States, like individuals, who observe their engagements, are respected and trusted: while the reverse is the fate of those, who pursue an opposite conduct." },
      { p: "The Secretary, after mature reflection on this point, entertains a full conviction, that an assumption of the debts of the particular states by the union, and a like provision for them, as for those of the union, will be a measure of sound policy and substantial justice." },
      { cite: "Alexander Hamilton, Report Relative to a Provision for the Support of Public Credit, submitted to the House of Representatives, January 9, 1790. Founders Online, National Archives.", url: "https://founders.archives.gov/documents/Hamilton/01-06-02-0076-0002-0001", kind: "primary" },
    ] }] },
  "t310-s1": { id: "t310-s1", name: "Electoral votes in the election of 1796", intro: "Use the chart and table below to answer the questions that follow.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["New England", "Middle states", "South"], series: [{ name: "John Adams", values: [39, 23, 9] }, { name: "Thomas Jefferson", values: [0, 14, 54] }], y: [0, 60], step: 10, yname: "Electoral votes",
        alt: "Grouped bar chart of electoral votes in 1796 by region. New England: John Adams 39, Thomas Jefferson 0. Middle states: Adams 23, Jefferson 14. South: Adams 9, Jefferson 54. Adams won 71 votes in all and Jefferson 68." }),
        caption: "Electoral votes won by John Adams and Thomas Jefferson in 1796, by region. New England is Connecticut, Massachusetts, New Hampshire, Rhode Island, and Vermont; the Middle states are Delaware, New Jersey, New York, and Pennsylvania; the South is Georgia, Kentucky, Maryland, North Carolina, South Carolina, Tennessee, and Virginia. Each elector cast two votes." },
      { table: { head: ["State", "Electoral votes of the state", "For Adams", "For Jefferson"], rows: [...votes.map((v) => [v[0], String(v[1]), String(v[2]), String(v[3])]), ["Total", "138", "71", "68"]] } },
      { cite: "Data from \"1796 Electoral College Results,\" Office of the Federal Register, National Archives. Regional totals are added from the state figures.", url: "https://www.archives.gov/electoral-college/1796", kind: "data" },
    ] }] },
  "t310-s3": { id: "t310-s3", name: "Two views of Hamilton's financial program", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Hamilton's program gave the new government the credit it needed to survive. By funding the debt, assuming the states' war debts, and chartering a national bank, the Treasury showed lenders at home and abroad that the United States would honor its promises. Trade grew, and the government could borrow in a crisis. Hamilton's plan tied wealthy investors to the success of the national government and turned a weak confederation into a nation with a working financial system." },
        { cite: PRACTICE, kind: "practice" },
      ] },
      { title: "Passage 2", blocks: [
        { p: "Hamilton's program rewarded a small group of wealthy investors at the expense of ordinary Americans. Speculators who had bought war certificates cheaply from poor veterans and farmers were paid in full, and the excise tax fell hardest on backcountry farmers who had little cash. Critics such as Jefferson and Madison argued that the Bank and the debt plan favored merchants and financiers in the North and widened the gap between rich and poor." },
        { cite: PRACTICE, kind: "practice" },
      ] },
    ] },
};

export default {
  forms: [
    { id: "t310", name: "Topic 3.10 Quiz: Shaping a New Republic", group: "Unit 3: 1754 to 1800", items: [
      mcq("t310-m01", "t310-s1", "easy", undefined, "Which statement is supported by the chart?",
        ["Adams won most votes in the North, and Jefferson in the South", "Jefferson won more electoral votes than Adams in New England", "Adams won a majority of the electoral votes in the South", "Neither candidate's support followed any pattern by region"],
        ["Correct. Adams won 62 of his 71 votes in New England and the Middle states, while Jefferson won 54 of his 68 in the South.", "Jefferson won none of New England's votes.", "Adams won 9 votes in the South, far fewer than Jefferson's 54.", "The chart shows a clear regional pattern."]),
      mcq("t310-m02", "t310-s1", "moderate", "Causation", "Which development of the early 1790s most directly helped produce the pattern in the chart?",
        ["Disputes over Hamilton's financial program and over France", "The Missouri Compromise over the admission of Missouri as a slave state", "The Louisiana Purchase of the vast territory from France", "The Nullification Crisis over the tariff in South Carolina"],
        ["Correct. Hamilton's program and the debate over Jay's Treaty and the French Revolution divided Federalists, strong in the North, from Republicans, strong in the South.", "The Missouri Compromise came in 1820, long after the election.", "The Louisiana Purchase took place in 1803.", "The Nullification Crisis occurred in 1832 and 1833."]),
      mcq("t310-m03", "t310-s1", "moderate", "Comparison", "Which statement best describes the two candidates' support in 1796?",
        ["Adams, a Federalist, led in commercial regions; Jefferson, a Republican, in farming regions", "Adams, a Republican, drew support from the South, and Jefferson, a Federalist, from the North", "Both candidates were Federalists with equal support in every region of the country", "Both candidates were Republicans who split the Southern states between them"],
        ["Correct. Adams led the Federalists, who favored commerce and a strong national government, while Jefferson led the Republicans, who spoke for farmers and planters.", "This reverses the parties.", "Jefferson led the opposition to the Federalists.", "Adams was a Federalist."]),
      mcq("t310-m04", "t310-s1", "difficult", "Causation", "Adams became president and Jefferson vice president because",
        ["each elector cast two votes and the runner-up became vice president", "Jefferson withdrew from the race after Washington's Farewell Address", "the Twelfth Amendment required the two to share the executive", "the House of Representatives chose the vice president separately"],
        ["Correct. Under the original rules, the candidate with the most votes became president and the next highest became vice president, even if they were rivals.", "Jefferson stayed in the race and won 68 votes.", "The Twelfth Amendment was ratified in 1804, after the problem appeared and in response to it.", "The House chose the president only if no candidate had a majority, which did not happen in 1796."]),
      mcq("t310-m05", "t310-s2", "easy", undefined, "According to Hamilton, how could the United States build public credit?",
        ["By keeping its promises to pay its debts", "By printing more paper money for the states", "By cancelling debts the states had taken on during the war", "By asking foreign banks to manage the debt"],
        ["Correct. Hamilton writes that credit comes from good faith and a punctual performance of contracts.", "Printing more paper money would have lowered confidence, and the report proposes no such step.", "Cancelling debts would break the engagements that Hamilton says must be honored.", "The excerpt places the responsibility on the government itself."]),
      mcq("t310-m06", "t310-s2", "easy", undefined, "What did Hamilton recommend about the states' war debts?",
        ["That the national government take them over", "That each state repay its own debts without help", "That the states' debts be cancelled", "That the states' debts be paid by foreign governments"],
        ["Correct. He proposed that the national government assume the states' debts and provide for them as for its own.", "He argued that a single plan from one authority would work better than separate state plans.", "He wanted every debt honored, not cancelled.", "The excerpt says nothing about foreign governments paying."]),
      mcq("t310-m07", "t310-s2", "difficult", "Comparison", "Which group was most likely to oppose the plan described in the second paragraph?",
        ["Southern states such as Virginia that had paid much of their debts", "Merchants and investors who held large amounts of government bonds", "Northern states that still carried large unpaid debts from the war", "Veterans who still held their pay certificates from the war"],
        ["Correct. States such as Virginia had repaid much of their own debt and objected to helping pay for the debts of others.", "Bondholders stood to gain from a plan that made the government's debts more secure.", "States with large unpaid debts would benefit from assumption.", "Holders of certificates would gain if the debt were funded."]),
      mcq("t310-m08", "t310-s2", "easy", "Causation", "Which development most directly resulted from the bargain that helped pass the plan in the second paragraph?",
        ["The placing of the national capital on the Potomac River", "The ratification of the Bill of Rights by the states", "The creation of the first Bank of the United States", "The Senate's approval of Jay's Treaty with Britain"],
        ["Correct. In 1790 Jefferson and Madison agreed to support assumption in return for a capital on the Potomac, which became Washington, D.C.", "The Bill of Rights was proposed in 1789 and ratified in 1791 through a separate process.", "The Bank was a separate Hamilton proposal in 1791 and was not part of the capital bargain.", "Jay's Treaty was approved in 1795 and concerned Britain."]),
      fr("t310-q1a", "a", "Describe ONE major difference between the two interpretations of Hamilton's financial program.",
        "Describes a difference, such as Passage 1 seeing the program as building national credit while Passage 2 sees it as favoring wealthy investors.",
        ["Passage 1 sees the program as strengthening the nation's credit, and Passage 2 sees it as helping the wealthy at the expense of ordinary people.", "Passage 1 stresses economic growth, while Passage 2 stresses inequality."],
        ["Both passages discuss Hamilton (no difference).", "Passage 2 mentions Jefferson (not a difference in interpretation)."],
        "Passage 1 argues that Hamilton's program built the credit the nation needed, while Passage 2 argues that it enriched speculators and investors and burdened ordinary farmers.", "The passages are about Hamilton."),
      fr("t310-q1b", "b", "Explain ONE piece of evidence from the period 1790 to 1800 that supports the interpretation in Passage 1.",
        "Explains specific evidence from 1790 to 1800 that the program built national credit.",
        ["Funding the debt and assuming state debts in 1790 restored confidence in American credit among investors.", "The Bank of the United States, chartered in 1791, gave the government a place to deposit funds and helped the government borrow."],
        ["The Whiskey Rebellion (supports Passage 2).", "The Louisiana Purchase (wrong period)."],
        "The Bank of the United States, chartered in 1791, gave the Treasury a way to hold funds and borrow, which supports Passage 1's claim that the program built national credit.", "The government paid its bills."),
      fr("t310-q1c", "c", "Explain ONE piece of evidence from the period 1790 to 1800 that supports the interpretation in Passage 2.",
        "Explains specific evidence from 1790 to 1800 that the program favored wealthy investors or burdened ordinary people.",
        ["The excise tax of 1791 fell hardest on western farmers who turned grain into whiskey, and it led to the Whiskey Rebellion of 1794.", "Jefferson and Madison opposed the Bank as favoring investors in the North, and their opposition helped form the Republican Party."],
        ["Jay's Treaty (not about the financial program).", "The Alien and Sedition Acts (not about the financial program)."],
        "The excise tax of 1791 hit backcountry farmers who had little cash, and their anger led to the Whiskey Rebellion of 1794, which supports Passage 2's claim that ordinary people bore the burden.", "Some people disliked the plan."),
    ] },
  ],
};
