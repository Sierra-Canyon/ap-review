import { bars } from "../../plot.js";
// AP U.S. History Unit 3 topic quiz 3.11: Developing an American Identity (1754 to 1800).
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.11", difficulty, reasoning, question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t311-s3", part: "SAQ 3", sub, topic: "3.11", lead: "Use the chart and table below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });
const po = [["1790", 75], ["1791", 89], ["1792", 195], ["1793", 209], ["1794", 450], ["1795", 453], ["1796", 468], ["1797", 554], ["1798", 639], ["1799", 677], ["1800", 903]];
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";

export const sets = {
  "t311-s1": { id: "t311-s1", name: "Benjamin Rush on education in a republic, 1798", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The business of education has acquired a new complexion by the independence of our country. The form of government we have assumed, has created a new class of duties to every American." },
      { p: "... Our schools of learning, by producing one general, and uniform system of education, will render the mass of the people more homogeneous, and thereby fit them more easily for uniform and peaceable government." },
      { p: "... the only foundation for a useful education in a republic is to be laid in Religion. Without this there can be no virtue, and without virtue there can be no liberty, and liberty is the object and life of all republican governments." },
      { cite: "Benjamin Rush, \"Of the Mode of Education Proper in a Republic,\" 1798, as printed in The Founders' Constitution, University of Chicago Press.", url: "https://press-pubs.uchicago.edu/founders/documents/v1ch18s30.html", kind: "primary" },
    ] }] },
  "t311-s2": { id: "t311-s2", name: "Washington to the Hebrew Congregation in Newport, 1790", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The Citizens of the United States of America have a right to applaud themselves for having given to mankind examples of an enlarged and liberal policy: a policy worthy of imitation. All possess alike liberty of conscience and immunities of citizenship It is now no more that toleration is spoken of, as if it was by the indulgence of one class of people, that another enjoyed the exercise of their inherent natural rights. For happily the Government of the United States, which gives to bigotry no sanction, to persecution no assistance requires only that they who live under its protection should demean themselves as good citizens, in giving it on all occasions their effectual support." },
      { cite: "George Washington to the Hebrew Congregation in Newport, Rhode Island, August 18, 1790. Founders Online, National Archives.", url: "https://founders.archives.gov/documents/Washington/05-06-02-0135", kind: "primary" },
    ] }] },
  "t311-s3": { id: "t311-s3", name: "Post offices in the United States, 1790 to 1800", intro: "Use the chart and table below to answer all parts of the question that follows.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: po.map((p) => p[0]), values: po.map((p) => p[1]), y: [0, 1000], step: 200, yname: "Post offices", width: 600,
        alt: "Bar chart of the number of post offices in the United States: 1790, 75; 1791, 89; 1792, 195; 1793, 209; 1794, 450; 1795, 453; 1796, 468; 1797, 554; 1798, 639; 1799, 677; 1800, 903." }),
        caption: "Number of post offices in the United States, 1790 to 1800" },
      { table: { head: ["Year", "Post offices"], rows: po.map((p) => [p[0], String(p[1])]) } },
      { cite: "Data from \"Pieces of Mail Handled, Number of Post Offices, Income, and Expenses Since 1789,\" United States Postal Service.", url: "https://about.usps.com/who/profile/history/pieces-of-mail-since-1789.htm", kind: "data" },
    ] }] },
};

export default {
  forms: [
    { id: "t311", name: "Topic 3.11 Quiz: Developing an American Identity", group: "Unit 3: 1754 to 1800", items: [
      mcq("t311-m01", "t311-s1", "easy", undefined, "Which statement best summarizes Rush's argument?",
        ["Schools should prepare young people for citizenship in a republic", "Young Americans should be sent to Europe to finish their education", "Schools should teach science and keep religion out of the classroom", "Only the sons of wealthy families need a formal education"],
        ["Correct. Rush says independence created new duties and that schools should fit the people for the government they have chosen.", "Rush says an education in the United States is to be preferred to one abroad.", "He calls religion the foundation of a useful education.", "He wants one uniform system of schools that reaches the mass of the people."]),
      mcq("t311-m02", "t311-s1", "moderate", undefined, "Rush's claim that liberty depends on virtue most directly reflects which belief of the revolutionary generation?",
        ["Republicanism, the idea that self-government depends on virtuous citizens", "Mercantilism, the idea that colonies should supply raw materials to the mother country", "Federalism, the idea that power is shared by the nation and the states", "Salutary neglect, the idea that distant officials should rarely interfere"],
        ["Correct. Republican thinkers held that self-government depended on citizens who put the public good first.", "Mercantilism is an economic policy and has nothing to do with Rush's argument about citizens.", "Federalism concerns levels of government and is not the subject of the passage.", "Salutary neglect was Britain's colonial practice before 1763."]),
      mcq("t311-m03", "t311-s1", "moderate", undefined, "Rush's hope for a more homogeneous people most directly reflects a concern that",
        ["the mix of peoples among Americans could weaken national unity", "foreign-born teachers would refuse to teach in American schools", "each immigrant group should be taught in a separate school system", "the new government should stop all European immigration"],
        ["Correct. Rush writes that Pennsylvania's citizens came from many European kingdoms and that a uniform school system would help bind them together.", "The passage says nothing about teachers' origins.", "Rush proposes one uniform system, not separate systems.", "Rush does not call for ending immigration, only for shared schooling."]),
      mcq("t311-m04", "t311-s1", "difficult", "Continuity and Change", "Which later development most clearly continued Rush's idea that schools should make citizens?",
        ["The common school movement led by Horace Mann in the 1830s and 1840s", "The Land Ordinance of 1785, which set aside a section of each township for schools", "The Morrill Act of 1862, which gave land to states for colleges", "The founding of Harvard College in 1636 to train ministers"],
        ["Correct. Mann and other reformers promoted public schools open to all children, in part to prepare them for citizenship.", "The Land Ordinance came before Rush's essay of 1798, so it cannot be a later development.", "The Morrill Act funded state colleges for farming and engineering, not common schools for citizenship.", "Harvard was founded in the colonial period to train ministers and leaders."]),
      mcq("t311-m05", "t311-s2", "easy", undefined, "Which principle does Washington describe in the excerpt?",
        ["Citizens of every faith hold equal rights as a matter of right, not favor", "The government should support one official church for all of the citizens", "Only citizens who attend a church should be allowed to hold public office", "Religious minorities should be tolerated as long as they stay quiet"],
        ["Correct. Washington says toleration is no longer spoken of as an indulgence, because all possess alike liberty of conscience.", "He rejects any single established church by promising no sanction to bigotry.", "He mentions no religious test for office.", "He says rights belong to all, not that some are put up with."]),
      mcq("t311-m06", "t311-s2", "moderate", undefined, "Why would the Newport congregation have addressed the new president in 1790?",
        ["To seek assurance that the new government would protect minority faiths", "To ask Congress for money to build a new synagogue in Newport", "To protest the new federal taxes on goods shipped from Newport", "To urge the president to name one church as the official church"],
        ["Correct. The congregation welcomed Washington and wanted assurance of equal protection under the new government.", "The excerpt contains no request for funds.", "The letter is about citizenship and conscience, not taxes.", "Washington's reply rejects any preference among faiths."]),
      mcq("t311-m07", "t311-s2", "moderate", "Causation", "Which earlier development most directly shaped the view that Washington expresses?",
        ["Virginia's Statute for Religious Freedom of 1786", "The Second Great Awakening, which began after 1800", "The Alien and Sedition Acts passed by Congress in 1798", "The Puritan belief in a society ruled by church members"],
        ["Correct. Virginia's 1786 statute, written by Jefferson and pushed through by Madison, ended tax support for churches and showed that religious freedom was a right.", "The Second Great Awakening began after 1800, ten years after the letter.", "The Alien and Sedition Acts came in 1798, after the letter.", "The Puritan ideal of a church-centered society is the opposite of Washington's view."]),
      mcq("t311-m08", "t311-s2", "moderate", "Continuity and Change", "Which later action most clearly continued the principle in the excerpt?",
        ["Ratification of the First Amendment's bar on laws establishing a religion", "Passage of the Naturalization Act of 1790 limiting citizenship to white persons", "The Sedition Act of 1798 punishing criticism of the government", "The ending of the transatlantic slave trade in 1808"],
        ["Correct. The First Amendment, ratified in December 1791, barred Congress from establishing a religion or barring its free exercise.", "The 1790 law concerned who could be naturalized, not religious freedom.", "The Sedition Act limited speech and press, which worked against the spirit of the excerpt.", "The slave trade ban concerned importation of people, not freedom of conscience."]),
      fr("t311-q1a", "a", "Identify ONE pattern shown in the chart and table.",
        "Identifies a pattern, such as the number of post offices growing from 75 in 1790 to 903 in 1800.",
        ["The number of post offices grew every year from 1790 to 1800.", "The number of post offices was about twelve times larger in 1800 than in 1790."],
        ["There were post offices (does not identify a pattern).", "The post office was run by the government (not shown in the data)."],
        "The number of post offices grew steadily, from 75 in 1790 to 903 in 1800, with the biggest jumps in 1792, 1794, and 1800.", "The number changed."),
      fr("t311-q1b", "b", "Explain ONE way the growth of the postal system contributed to a shared American identity in the 1790s.",
        "Explains how a growing postal system spread news and ideas across the country.",
        ["The Post Office Act of 1792 allowed newspapers to travel through the mail cheaply, so people in distant places read the same news and ideas.", "Letters and newspapers linked cities and the backcountry, which helped Americans think of themselves as members of one nation."],
        ["The post office delivered mail (does not explain a link to identity).", "Railroads linked the country (wrong period)."],
        "The Post Office Act of 1792 let newspapers travel by mail at low rates, so Americans in different states read the same news, which helped build a shared national identity.", "People sent letters."),
      fr("t311-q1c", "c", "Explain ONE way the growth of the postal system affected politics in the period from 1790 to 1800.",
        "Explains an effect on politics, such as spreading partisan newspapers or linking the national government to citizens.",
        ["Federalist and Republican newspapers traveled by mail, which helped spread party arguments across the country in the 1790s.", "A national postal system tied citizens in distant places to the new federal government."],
        ["The telegraph spread news (wrong period).", "The post office delivered letters (not an effect on politics)."],
        "Newspapers backing Federalists or Republicans traveled through the mail, so the party arguments of the 1790s reached readers far from the capital.", "Mail was important."),
    ] },
  ],
};
