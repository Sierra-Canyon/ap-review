// AP U.S. History Unit 3 topic quiz 3.13: Continuity and Change During the Period (1754 to 1800).
import { bars } from "../../plot.js";
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.13", difficulty, reasoning, question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t313-s3", part: "SAQ 3", sub, topic: "3.13", lead: "Use the chart and table below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";

const debt = [["1790", 71.1], ["1791", 75.5], ["1792", 77.2], ["1793", 80.4], ["1794", 78.4], ["1795", 80.7], ["1796", 83.8], ["1797", 82.1], ["1798", 79.2], ["1799", 78.4], ["1800", 83.0]];

export const sets = {
  "t313-s1": { id: "t313-s1", name: "Washington's circular to the states, 1783", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "There are four things, which I humbly conceive are essential to the well being, I may even venture to say to the existence, of the United States as an independent Power. 1st An indissoluble Union of the States under one federal Head. 2ndly A sacred regard to public Justice. 3dly The adoption of a proper Peace Establishment ..." },
      { p: "... unless the States will suffer Congress to exercise those prerogatives they are undoubtedly invested with by the Constitution, every thing must very rapidly tend to Anarchy and confusion—that it is indispensible to the happiness of the individual States that there should be lodged somewhere, a supreme power to regulate and govern the general concerns of the confederated Republic, without which the Union cannot be of long duration ..." },
      { cite: "George Washington, Circular to the States, June 8, 1783. Founders Online, National Archives.", url: "https://founders.archives.gov/documents/Washington/99-01-02-11404", kind: "primary" },
    ] }] },
  "t313-s2": { id: "t313-s2", name: "Consent and the right to rule, 1763 to 1788", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "From the 1760s to the 1780s, Americans argued over who had the right to rule them. In the 1760s colonists denied that Parliament, where they had no representatives, could tax them without consent. In 1776 the Declaration of Independence stated that governments get their power from the consent of the governed. When the Articles of Confederation proved too weak, leaders wrote a new Constitution in 1787 and sent it to special state conventions for approval. Yet in each case the people whose consent counted were limited: enslaved people, women, Native Americans, and many men without property had no vote." },
      { cite: PRACTICE, kind: "practice" },
    ] }] },
  "t313-s3": { id: "t313-s3", name: "The public debt of the United States, 1790 to 1800", intro: "Use the chart and table below to answer all parts of the question that follows.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: debt.map((d) => d[0]), values: debt.map((d) => d[1]), y: [0, 90], step: 10, yname: "Millions of dollars", fmt: (v) => v.toFixed(1), width: 600,
        alt: "Bar chart of the public debt of the United States in millions of dollars on January 1 of each year: 1790, 71.1; 1791, 75.5; 1792, 77.2; 1793, 80.4; 1794, 78.4; 1795, 80.7; 1796, 83.8; 1797, 82.1; 1798, 79.2; 1799, 78.4; 1800, 83.0." }),
        caption: "Public debt outstanding of the United States on January 1 of each year, 1790 to 1800, in millions of dollars" },
      { table: { head: ["Year", "Debt, millions of dollars"], rows: debt.map((d) => [d[0], d[1].toFixed(1)]) } },
      { cite: "Data from the Historical Debt Outstanding series, U.S. Department of the Treasury, Bureau of the Fiscal Service (Fiscal Data), annual figures for 1790 to 1800, rounded to the nearest tenth of a million dollars.", url: "https://fiscaldata.treasury.gov/datasets/historical-debt-outstanding/", kind: "data" },
    ] }] },
};

export default {
  forms: [
    { id: "t313", name: "Topic 3.13 Quiz: Continuity and Change During the Period", group: "Unit 3: 1754 to 1800", items: [
      mcq("t313-m01", "t313-s1", "easy", undefined, "The excerpt most directly shows Washington's concern that",
        ["Congress lacked the power to enforce its decisions", "the new Constitution lacked a bill of rights to protect citizens", "Parliament would tax the states again without their consent", "Spain would close the Mississippi River to American trade"],
        ["Correct. Washington warns that unless states let Congress use its powers, anarchy and confusion will follow.", "The Constitution had not yet been written in 1783, and the bill of rights debate came in 1787 and 1788.", "Parliament's taxes were a colonial grievance of the 1760s and 1770s, and the war was ending.", "The Mississippi dispute with Spain was a separate problem of the 1780s."]),
      mcq("t313-m02", "t313-s1", "moderate", "Continuity and Change", "Which later development most directly responded to the concern Washington expresses?",
        ["The Constitution of 1788, which gave the national government new powers", "The Treaty of Paris of 1783, which recognized American independence", "The Northwest Ordinance of 1787, which set up government in the western lands", "The ratification of the Bill of Rights in 1791, which limited the government"],
        ["Correct. The Constitution gave Congress the power to tax and regulate commerce and created an executive and national courts.", "The treaty was signed in 1783 and did not change the powers of Congress.", "The Ordinance organized a territory and did not give Congress new powers over the states.", "The Bill of Rights limited the national government and did not enlarge its power."]),
      mcq("t313-m03", "t313-s1", "moderate", "Comparison", "How did Washington's position in 1783 compare with the position of most Antifederalists in 1787 and 1788?",
        ["Washington favored more national authority, while most Antifederalists feared it", "Washington opposed national authority, while Antifederalists wanted a strong president", "Both favored a weak Congress and strong state legislatures over the nation", "Both opposed the Articles of Confederation but supported equal state votes"],
        ["Correct. Washington called for a supreme power over the general concerns of the Union, while Antifederalists such as Brutus feared a consolidated national government.", "This reverses the two positions.", "Washington wanted more power for Congress, not for the states.", "Antifederalists generally defended the Articles and state power, so they did not oppose the Articles."]),
      mcq("t313-m04", "t313-s1", "moderate", "Causation", "Which event between 1783 and 1787 most clearly supports Washington's warning?",
        ["Shays' Rebellion, which Congress could not put down", "The Whiskey Rebellion over the excise tax in western Pennsylvania", "Pontiac's War against British forts in the Ohio country", "The Stamp Act riots against tax collectors in Boston"],
        ["Correct. In 1786 and 1787 Massachusetts farmers closed courts and the national government had no army or money to help.", "The Whiskey Rebellion came in 1794, after the Constitution, and the federal government put it down.", "Pontiac's War occurred in 1763, twenty years earlier.", "The Stamp Act riots occurred in 1765, before the Revolution."]),
      mcq("t313-m05", "t313-s2", "easy", undefined, "The main idea of the passage is that",
        ["Americans kept appealing to consent, though many were left out", "Americans accepted Parliament's right to rule until 1776", "Americans extended the vote to women and enslaved people after 1776", "Americans gave up the idea of consent after the Articles failed"],
        ["Correct. The passage traces consent through the Stamp Act era, the Declaration, and the Constitution and notes who had no vote.", "The passage says colonists denied Parliament's right to tax them without consent in the 1760s.", "The passage says these groups had no vote.", "The Constitution was itself sent to conventions for consent."]),
      mcq("t313-m06", "t313-s2", "moderate", "Continuity and Change", "Which change does the passage illustrate between 1763 and 1788?",
        ["Americans moved from resisting Parliament's taxes to a national government based on consent", "Americans moved from rule by their state legislatures to rule by Parliament again", "Americans moved from accepting hereditary rule to seeking a king of their own", "Americans moved from consent by the many to the consent of one national leader"],
        ["Correct. The passage moves from the Stamp Act era to the Declaration and then to the Constitution of 1787.", "Americans moved away from Parliament's authority, not toward it.", "The Constitution created an elected president, not a king.", "No leader replaced the people's consent in this period."]),
      mcq("t313-m07", "t313-s2", "moderate", "Continuity and Change", "Which statement about the period described is supported by the passage?",
        ["The groups whose consent counted stayed limited as the ideal spread", "Every free adult living in the new states could vote by 1788", "State conventions gave Native Americans a voice in the Constitution", "Property requirements for voting had been ended in every state by 1776"],
        ["Correct. The passage says that in each case enslaved people, women, Native Americans, and many men without property had no vote.", "The passage says many adults had no vote.", "Native Americans were not given a voice in ratification.", "The passage says many men without property still had no vote."]),
      mcq("t313-m08", "t313-s2", "difficult", "Continuity and Change", "Which later movement most directly built on the idea of consent described in the passage?",
        ["The Seneca Falls Convention of 1848, which demanded votes for women", "The Missouri Compromise of 1820, which balanced slave and free states", "The Indian Removal Act of 1830, which moved Native peoples west", "The Mexican Cession of 1848, which added land in the Southwest"],
        ["Correct. The Seneca Falls Declaration of Sentiments (1848) borrowed the Declaration of Independence's language to claim that women also had to consent to the laws that bound them.", "The Missouri Compromise settled the admission of Missouri and Maine and did not extend consent to excluded groups.", "The Removal Act denied Native nations a voice in decisions about their lands.", "The Mexican Cession was a territorial acquisition and not an extension of consent."]),
      fr("t313-q1a", "a", "Describe ONE continuity or change shown in the chart and table.",
        "Describes a continuity or change, such as the debt staying between about $71 million and $84 million.",
        ["The debt stayed in a narrow range, between about $71 million and $84 million, during the 1790s.", "The debt rose from $71.1 million in 1790 to $83.8 million in 1796."],
        ["The debt was paid off (not supported by the data).", "The debt doubled (not supported by the data)."],
        "The public debt stayed in a narrow range of roughly $71 million to $84 million during the 1790s and was never paid down quickly.", "The debt changed."),
      fr("t313-q1b", "b", "Explain ONE reason the debt did not fall during the 1790s.",
        "Explains a cause that kept the debt from falling, such as assumption of state debts, Hamilton's plan to fund rather than quickly pay the debt, or new defense costs.",
        ["Hamilton's plan to assume the states' war debts added state debts to the national total in 1790 and 1791.", "Hamilton wanted a funded national debt as the basis of public credit, so the government paid interest and did not try to retire it quickly.", "Wars on the frontier and the naval buildup for the Quasi-War added costs."],
        ["The Louisiana Purchase (1803, wrong period).", "The Civil War (wrong period)."],
        "Hamilton's plan assumed the states' war debts in 1790, which added them to the national debt, and he kept a funded debt as the basis of public credit rather than paying it off quickly.", "The government spent money."),
      fr("t313-q1c", "c", "Explain ONE way Hamilton's financial program affected American politics in the period from 1790 to 1800.",
        "Explains a political effect, such as helping form the first political parties or causing the Whiskey Rebellion.",
        ["Hamilton's plan and the Bank of the United States divided Federalists and Republicans, who said the plan favored wealthy investors and went beyond the Constitution.", "The excise tax on whiskey, passed to pay the debt, led to the Whiskey Rebellion of 1794 in western Pennsylvania."],
        ["Hamilton became president (he did not).", "The program ended slavery (it did not)."],
        "Hamilton's program, especially the Bank, led Jefferson and Madison to argue that it favored investors and exceeded the Constitution, which helped form the first political parties.", "People disagreed about money."),
    ] },
  ],
};
