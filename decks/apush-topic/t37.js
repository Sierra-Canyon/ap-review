// AP U.S. History, Unit 3 topic quiz 3.7: The Articles of Confederation.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.7", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t37-s4", part: "SAQ 2", sub, topic: "3.7", lead: "Use the excerpt below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });

export const sets = {
  "t37-s1": {
    id: "t37-s1", name: "The Looking Glass for 1787", intro: "Use the image below to answer the questions that follow.", label: "Image",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u3-looking-glass-for-1787.jpg", alt: "A hand-colored engraving with a banner title, \"The Looking Glass for 1787.\" In the center a heavy wagon labeled \"Connecticut,\" loaded with debts, sinks in the mud. A driver on the wagon calls out that the machine is stuck in the mire. Two teams of men in coats pull the wagon by chains in opposite directions: on the left the Federalists, under a smiling sun; on the right the Antifederalists, under dark storm clouds and lightning striking a fire. In the middle ground a farmer with a plow, a pair of men arguing, and other small figures speak in balloons too small to read. At the bottom, three ships sail toward the town of New York, with the line \"From Connecticut to New York paying £40,000 per annum Impost.\" Below runs the Bible verse \"A house divided against itself cannot stand.\"",
        caption: "An American engraving published in New Haven, Connecticut, in 1787, the year the Constitutional Convention met, showing the state's politics as a contest between Federalists and Antifederalists.",
        credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-17522", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2008661778/" },
      { cite: "Hand-colored engraving attributed to Amos Doolittle, The looking glass for 1787, New Haven, Connecticut, 1787. Library of Congress.", url: "https://www.loc.gov/item/2008661778/", kind: "primary" },
    ] }],
  },
  "t37-s2": {
    id: "t37-s2", name: "The Federalist No. 15, 1787", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "We may indeed with propriety be said to have reached almost the last stage of national humiliation. There is scarcely anything that can wound the pride or degrade the character of an independent nation which we do not experience. Are there engagements to the performance of which we are held by every tie respectable among men? These are the subjects of constant and unblushing violation ... Have we valuable territories and important posts in the possession of a foreign power which, by express stipulations, ought long since to have been surrendered? These are still retained, to the prejudice of our interests, not less than of our rights. Are we in a condition to resent or to repel the aggression? We have neither troops, nor treasury, nor government." },
      { cite: "Alexander Hamilton, The Federalist No. 15, December 1, 1787. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/fed15.asp", kind: "primary" },
    ] }],
  },
  "t37-s3": {
    id: "t37-s3", name: "Money troubles in the 1780s", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "After the war, the Confederation Congress owed large debts to foreign lenders and to its own soldiers, but under the Articles of Confederation it could not tax. It could only ask the states for money, and the states often paid little. Britain closed the British West Indies to most American ships, and each state set its own trade rules. Some states printed paper money to help debtors, while Massachusetts raised taxes to pay its debts, and in 1786 and 1787 farmers in western Massachusetts led by Daniel Shays shut down courts to stop foreclosures." },
      PRACTICE,
    ] }],
  },
  "t37-s4": {
    id: "t37-s4", name: "The Annapolis Convention report, 1786", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "... your Commissioners cannot forbear to indulge an expression of their earnest and unanimous wish, that speedy measures may be taken, to effect a general meeting, of the States, in a future Convention, ... the power of regulating trade is of such comprehensive extent, and will enter so far into the general System of the federal government, that to give it efficacy, and to obviate questions and doubts concerning its precise nature and limits, may require a correspondent adjustment of other parts of the Federal System. That there are important defects in the system of the Federal Government is acknowledged by the Acts of all those States, which have concurred in the present Meeting ..." },
      { cite: "Commissioners from five states, Report of the Annapolis Convention, September 14, 1786. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/annapoli.asp", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t37", name: "Topic 3.7 Quiz: The Articles of Confederation", group: "Unit 3: 1754 to 1800", items: [
      mcq("t37-m01", "t37-s1", "easy", undefined, "The ships and the line about the impost most directly show which weakness of the Articles of Confederation?",
        ["Congress could not regulate trade, so states taxed each other's goods", "Congress could not raise an army to defend the western settlements", "Congress had no president to carry out its laws and orders", "Congress could not send diplomats to the courts of Europe"],
        ["Correct. The Articles gave Congress no power to regulate trade among the states, so New York taxed goods that came from Connecticut.", "The picture is about trade and debt, and not about armies.", "Congress lacked an executive, but the ships do not show that problem.", "Congress could make treaties, and the picture does not concern them."]),
      mcq("t37-m02", "t37-s1", "moderate", "Comparison", "The artist most likely supported which group?",
        ["Federalists, who wanted a stronger national union", "Antifederalists, who wanted to keep the Articles as written", "Loyalists, who wanted to rejoin the British Empire", "Shaysites, who wanted to close the debt courts"],
        ["Correct. The Federalists stand under the sun, and the Antifederalists stand under storm clouds, which shows that the artist favored the Federalists.", "The Antifederalists are placed under lightning and storm.", "The picture shows Connecticut's debts and does not mention Britain.", "Shays's Rebellion occurred in Massachusetts, and the picture does not show it."]),
      mcq("t37-m03", "t37-s1", "difficult", "Causation", "Which development most directly addressed the problem shown by the ships?",
        ["The Constitution let Congress regulate trade among the states", "The Northwest Ordinance set rules for governing western lands", "The Bill of Rights limited the power of the national government", "Jay's Treaty of 1794 settled disputes with Great Britain"],
        ["Correct. Article I of the Constitution gave Congress power to regulate commerce among the states and with other nations.", "The Northwest Ordinance of 1787 dealt with western territory and not with trade among the states.", "The Bill of Rights was added in 1791 to protect individual liberties.", "Jay's Treaty of 1794 settled disputes with Britain and did not stop states from taxing one another's goods."]),
      mcq("t37-m04", "t37-s2", "easy", undefined, "The \"valuable territories and important posts\" held by a foreign power most likely refers to",
        ["British forts in the Northwest Territory", "Spanish missions along the California coast", "French forts along the Mississippi River", "Dutch trading posts along the Hudson River"],
        ["Correct. Britain kept forts on American soil in the Northwest after the Treaty of Paris of 1783, which broke the treaty.", "California was not part of the United States in 1787.", "France had given up its claims in North America by 1763.", "Dutch rule on the Hudson had ended in 1664."]),
      mcq("t37-m05", "t37-s2", "moderate", "Causation", "The author most likely listed these examples to argue that the government under the Articles",
        ["was too weak to enforce treaties or defend itself", "had taken too much power away from the states", "needed to give more power to the state legislatures", "had been too quick to take the nation into war"],
        ["Correct. The author names broken treaty promises, unpaid debts, and the lack of troops and a treasury to show that Congress could not act.", "The author complains that the national government lacks power.", "The author wants a stronger national government, not a stronger state legislature.", "The author says the nation could not even resist aggression."]),
      mcq("t37-m06", "t37-s2", "moderate", "Continuity and Change", "Which provision of the Constitution most directly answered the complaint that the nation had no \"treasury\"?",
        ["The power of Congress to lay and collect taxes", "The veto power of the president", "The two-thirds vote of the Senate to approve treaties", "The Supreme Court's power to hear cases"],
        ["Correct. Article I gave Congress the power to lay and collect taxes, which the Articles had withheld.", "The veto lets the president check Congress and does not provide revenue.", "The Senate's treaty vote addresses how treaties are approved.", "The Supreme Court decides cases and does not collect revenue."]),
      mcq("t37-m07", "t37-s3", "easy", undefined, "According to the passage, what problem did Congress face under the Articles of Confederation?",
        ["It could not tax and had to ask the states for money", "It could tax only goods imported from abroad", "It controlled a national bank that printed paper money", "It had the power to regulate trade among the states"],
        ["Correct. The passage says Congress could only ask the states for money, and they often paid little.", "The passage says Congress could not tax.", "The passage says some states printed paper money, not a national bank.", "The passage says each state set its own trade rules."]),
      mcq("t37-m08", "t37-s3", "moderate", "Causation", "A historian could best use the passage to argue that",
        ["debts and trade troubles built support for a stronger government", "the 1780s were a decade of steady prosperity and national unity", "Britain had no role in the economic problems of the 1780s", "the states had agreed on one national trade policy for all"],
        ["Correct. Debts, trade barriers, and Shays's Rebellion led many leaders to call for a stronger government and the Convention of 1787.", "The passage describes debts, closed markets, and unrest.", "The passage says Britain closed the West Indies to most American ships.", "The passage says each state set its own trade rules."]),
      fr("t37-q2a", "a", "Describe ONE request or conclusion that the commissioners make in the excerpt.", "A request or conclusion: a general meeting of the states, or that the federal government has important defects.", ["The commissioners ask for a general convention of the states.", "They conclude that there are important defects in the system of the federal government, and that they may be greater than the states' own acts imply."], ["The commissioners call for ending the Articles at once (not stated).", "They ask Britain to leave the Northwest (not in the excerpt)."], "The commissioners urge that the states hold a general convention to consider the defects in the federal system, which they say are acknowledged by the acts of all the states represented.", "The commissioners met in 1786."),
      fr("t37-q2b", "b", "Explain ONE problem under the Articles of Confederation, from 1781 to 1787, other than trade, that supports the commissioners' view that the federal system had important defects.", "A problem and how it shows weakness.", ["Congress could not tax and so could not pay the war debt.", "Congress could not raise a force to put down Shays's Rebellion in 1786 and 1787.", "Congress could not make Britain leave its forts in the Northwest or compel states to follow treaty terms."], ["States set their own trade rules (trade, excluded by the prompt).", "The Articles gave the president too much power (there was no president)."], "Congress could not tax, so it could not pay its war debts, and the unpaid debts to soldiers and foreign lenders damaged the nation's credit.", "The Articles had problems."),
      fr("t37-q2c", "c", "Explain how ONE aspect of the historical situation in September 1786 shaped the commissioners' report.", "An aspect of the situation, with how it shaped the report.", ["Only five states sent delegates, so the commissioners could not act and instead called for a larger convention.", "Disputes over trade among the states, such as taxes on goods at state borders, were the reason for the meeting.", "Unrest such as Shays's Rebellion in Massachusetts made leaders more worried about weak government."], ["The Constitution had already been signed (it was signed in 1787).", "The Revolution had just started (it began in 1775)."], "Only five states sent delegates to Annapolis, so the commissioners could not fix trade rules and instead asked the states to meet in a larger convention with wider powers.", "The meeting was in Maryland."),
    ] },
  ],
};
