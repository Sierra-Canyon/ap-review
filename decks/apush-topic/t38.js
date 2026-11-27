// AP U.S. History Unit 3 topic quiz 3.8: The Constitutional Convention and Debates over Ratification (1754 to 1800).
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.8", difficulty, reasoning, question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t38-s3", part: "SAQ 1", sub, topic: "3.8", lead: "Use the passages below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";

export const sets = {
  "t38-s1": { id: "t38-s1", name: "The Federalist No. 78, 1788", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Whoever attentively considers the different departments of power must perceive, that, in a government in which they are separated from each other, the judiciary, from the nature of its functions, will always be the least dangerous to the political rights of the Constitution; because it will be least in a capacity to annoy or injure them. The Executive not only dispenses the honors, but holds the sword of the community. The legislature not only commands the purse, but prescribes the rules by which the duties and rights of every citizen are to be regulated. The judiciary, on the contrary, has no influence over either the sword or the purse; ... and can take no active resolution whatever. It may truly be said to have neither FORCE nor WILL, but merely judgment ..." },
      { cite: "Alexander Hamilton, writing as Publius, The Federalist No. 78, published in New York in 1788 (McLean edition). Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/fed78.asp", kind: "primary" },
    ] }] },
  "t38-s2": { id: "t38-s2", name: "Franklin's closing speech at the Convention, 1787", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "I confess that there are several parts of this constitution which I do not at present approve, but I am not sure I shall never approve them: For having lived long, I have experienced many instances of being obliged by better information, or fuller consideration, to change opinions even on important subjects, which I once thought right, but found to be otherwise." },
      { p: "... For when you assemble a number of men to have the advantage of their joint wisdom, you inevitably assemble with those men, all their prejudices, their passions, their errors of opinion, their local interests, and their selfish views. From such an assembly can a perfect production be expected? ... Thus I consent, Sir, to this Constitution because I expect no better, and because I am not sure, that it is not the best." },
      { cite: "Benjamin Franklin, speech at the close of the Constitutional Convention, September 17, 1787, as recorded in James Madison's notes of the debates. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/debates_917.asp", kind: "primary" },
    ] }] },
  "t38-s3": { id: "t38-s3", name: "Two views of the ratification debate", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The debate over ratification was above all a debate about liberty. Opponents of the Constitution, often called Antifederalists, believed that a republic could survive only if government stayed close to the people. They feared that a distant national government with power to tax and to raise armies would, in time, overrun the states and the rights of citizens. Many of them did not want to reject the Constitution outright. Instead, they pressed for amendments, and their fears shaped the first ten amendments added in 1791." },
        { cite: PRACTICE, kind: "practice" },
      ] },
      { title: "Passage 2", blocks: [
        { p: "The Constitution was a response to the practical failures of the 1780s. Under the Articles of Confederation, Congress could not tax, could not regulate trade, and could not pay its debts. States taxed each other's goods and ignored the peace treaty. Shays' Rebellion in 1786 and 1787 convinced many leaders that order and property were at risk. Supporters of the Constitution won ratification mainly by arguing that a stronger national government was needed to solve these concrete problems." },
        { cite: PRACTICE, kind: "practice" },
      ] },
    ] },
};

export default {
  forms: [
    { id: "t38", name: "Topic 3.8 Quiz: The Constitutional Convention and Debates over Ratification", group: "Unit 3: 1754 to 1800", items: [
      mcq("t38-m01", "t38-s1", "easy", undefined, "Why did Hamilton and other writers publish essays such as this one in New York newspapers in 1787 and 1788?",
        ["To persuade voters to ratify the Constitution", "To ask Congress to add a bill of rights to the Constitution", "To rally support for independence from Great Britain", "To defend the Articles of Confederation against its critics"],
        ["Correct. The Federalist essays by Hamilton, Madison, and Jay answered critics and urged ratification, especially in New York.", "A bill of rights was demanded mostly by Antifederalists, and Congress proposed one in 1789 after ratification.", "Independence was declared in 1776, more than a decade earlier.", "The authors wanted to replace the Articles, not defend them."]),
      mcq("t38-m02", "t38-s1", "moderate", undefined, "Hamilton's argument in the excerpt was most directly a response to which objection?",
        ["That federal courts would become a power beyond popular control", "That the president could command the army without the consent of Congress", "That the states would lose their equal vote in the Senate", "That the Convention had met in secret and exceeded its instructions"],
        ["Correct. Antifederalists such as Brutus warned about a powerful federal judiciary, and Hamilton replied that courts have no sword or purse.", "The excerpt is about the courts, not the president's military powers.", "Equal state votes in the Senate were part of the Great Compromise, which the excerpt does not discuss.", "The secrecy of the Convention was a separate criticism and does not appear in the passage."]),
      mcq("t38-m03", "t38-s1", "moderate", undefined, "Hamilton's argument depends most directly on which principle of the Constitution?",
        ["Separation of powers among three branches of government", "Federalism, the sharing of power between nation and states", "Bicameralism, the division of Congress into two houses", "Popular sovereignty, with final power resting in the voters"],
        ["Correct. He compares the executive, legislature, and judiciary to show that each branch holds a different kind of power.", "Federalism divides power between levels of government, and the passage compares branches, not levels.", "Bicameralism concerns the House and Senate, which the passage does not mention.", "Popular sovereignty is a real principle, but the passage compares branches and does not mention voters."]),
      mcq("t38-m04", "t38-s1", "difficult", "Causation", "Later in the essay Hamilton argued that federal judges should serve for life during good behavior. How does the excerpt support that conclusion?",
        ["A branch with no sword or purse needs protection from the others", "Judges chosen for life would have the sword and purse that the courts lack", "Voters could remove weak judges more easily if judges had long terms", "The president's control of the army makes judicial independence unnecessary"],
        ["Correct. Because the judiciary has only judgment, Hamilton argued that secure tenure was needed so that it could resist the other branches.", "Life tenure does not give courts the sword or purse, which remain with the executive and legislature.", "Voters did not remove federal judges, and the passage is about the courts' weakness, not voter control.", "Hamilton argues the opposite, that judges depend on the executive and so must be protected."]),
      mcq("t38-m05", "t38-s2", "easy", undefined, "Which statement best describes Franklin's position in the excerpt?",
        ["He would accept an imperfect Constitution for the public good", "He would sign only if the delegates added a bill of rights", "He wanted a second convention to correct the flaws he saw", "He believed the Articles of Confederation needed only small repairs"],
        ["Correct. Franklin says he consents because he expects no better and is not sure it is not the best.", "Franklin did not make a bill of rights a condition; George Mason refused to sign partly for that reason.", "Franklin urged delegates to accept the work and keep their doubts private, not call another convention.", "He says a general government is necessary, so he did not think small repairs would be enough."]),
      mcq("t38-m06", "t38-s2", "moderate", undefined, "The doubts Franklin describes most directly reflect which feature of the Convention?",
        ["Delegates compromised among competing state interests", "Delegates were chosen by popular vote and spoke for the public", "Delegates agreed on every major question from the start", "Delegates held open debates that the press reported each day"],
        ["Correct. Franklin refers to the delegates' local interests and selfish views, and the Great Compromise and the slave trade compromise show those pressures.", "State legislatures chose most delegates; voters did not elect them.", "The Convention was marked by sharp disputes, such as large states against small states.", "The debates were held in secret, and delegates agreed not to publish them."]),
      mcq("t38-m07", "t38-s2", "moderate", "Comparison", "Which delegate's action most clearly contrasts with Franklin's reasoning?",
        ["George Mason of Virginia, who refused to sign the Constitution", "James Madison of Virginia, who kept detailed notes of the debates", "George Washington of Virginia, who presided over the Convention", "Gouverneur Morris of Pennsylvania, who polished the final wording"],
        ["Correct. Mason would not sign, objecting in part that the Constitution lacked a declaration of rights.", "Madison supported the Constitution and later helped write the Federalist essays.", "Washington signed the document first and urged ratification.", "Morris signed the Constitution and shaped its final language."]),
      mcq("t38-m08", "t38-s2", "difficult", "Causation", "The objections that some delegates kept after the Convention most directly led to which development?",
        ["Ratification demands for amendments that led to the Bill of Rights", "A compromise in 1790 that moved the national capital to the Potomac", "A rebellion in western Pennsylvania against a federal tax on whiskey", "A debate in 1798 over the Alien and Sedition Acts"],
        ["Correct. Several state conventions ratified while recommending amendments, and Congress proposed twelve in 1789, ten of which became the Bill of Rights in 1791.", "The 1790 capital bargain was tied to Hamilton's debt plan, not to doubts about the Constitution.", "The Whiskey Rebellion of 1794 arose from the excise tax, not from objections made at the Convention.", "The Alien and Sedition Acts came in 1798, a decade later, and arose from conflict with France."]),
      fr("t38-q1a", "a", "Describe ONE major difference between the two interpretations of the debate over ratifying the Constitution.",
        "Describes a difference, such as Passage 1 stressing fears for liberty while Passage 2 stresses practical problems under the Articles.",
        ["Passage 1 sees the debate as about protecting liberty, and Passage 2 sees it as about fixing practical failures of the Confederation.", "Passage 1 stresses fear of a distant government, while Passage 2 stresses the need for order and for power to tax."],
        ["Both passages discuss the Constitution (no difference given).", "Passage 2 is longer (not a difference in interpretation)."],
        "Passage 1 argues that the ratification debate turned on fear that a distant national government would threaten liberty, while Passage 2 argues it turned on the practical need to fix the weak Confederation.", "The passages are about the Constitution."),
      fr("t38-q1b", "b", "Explain ONE piece of evidence from the period 1781 to 1791 that supports the interpretation in Passage 1.",
        "Explains specific evidence from 1781 to 1791 showing that fear for liberty shaped the debate.",
        ["Several state conventions, such as Massachusetts and Virginia, ratified while recommending amendments to protect rights, and Congress proposed the Bill of Rights in 1789.", "Antifederalist writers such as Brutus and the Federal Farmer warned that a distant government would swallow the states."],
        ["Shays' Rebellion (supports Passage 2).", "The Louisiana Purchase (wrong period)."],
        "Virginia's convention ratified in June 1788 while asking for amendments protecting freedom of the press and conscience, which supports Passage 1's view that fear for liberty drove the debate and led to the Bill of Rights.", "The Constitution was ratified."),
      fr("t38-q1c", "c", "Explain ONE piece of evidence from the period 1781 to 1791 that supports the interpretation in Passage 2.",
        "Explains specific evidence from 1781 to 1791 showing that the failures of the Confederation drove support for the Constitution.",
        ["Congress under the Articles could not tax, so it could not pay its war debts.", "Shays' Rebellion in Massachusetts in 1786 and 1787 convinced many leaders that the national government was too weak to keep order.", "States set their own tariffs and taxed each other's goods, and Congress could not regulate trade."],
        ["The Whiskey Rebellion (it came after ratification).", "Hamilton's financial plan (it followed ratification)."],
        "Shays' Rebellion in 1786 and 1787 frightened leaders such as Washington and showed that the Confederation could not keep order, which supports Passage 2's view that practical problems drove support for the Constitution.", "People wanted a new government."),
    ] },
  ],
};
