// AP U.S. History, Unit 3 topic quiz 3.6: The Influence of Revolutionary Ideals.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.6", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t36-s4", part: "SAQ 2", sub, topic: "3.6", lead: "Use the excerpt below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });

export const sets = {
  "t36-s1": {
    id: "t36-s1", name: "The New Jersey constitution, 1776", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "IV. That all inhabitants of this Colony, of full age, who are worth fifty pounds proclamation money, clear estate in the same, and have resided within the county in which they claim a vote for twelve months immediately preceding the election, shall be entitled to vote for Representatives in Council and Assembly; and also for all other public officers, that shall be elected by the people of the county at large." },
      { cite: "Constitution of New Jersey, July 2, 1776, Article IV. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/nj15.asp", kind: "primary" },
    ] }],
  },
  "t36-s2": {
    id: "t36-s2", name: "Church and state after independence", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Before the Revolution, several colonies supported an established church with tax money: the Church of England in Virginia and the Carolinas, and the Congregational church in Massachusetts and Connecticut. After independence, many state leaders argued that a free people should not be forced to pay for a church. In Virginia, Baptists and Presbyterians petitioned against taxes for the Anglican church, and the state ended that support in the 1780s. In Massachusetts and Connecticut, where Congregational churches were central to town life, public support for the established church lasted into the early 1800s." },
      PRACTICE,
    ] }],
  },
  "t36-s3": {
    id: "t36-s3", name: "Women and the new republic", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "After the Revolution, many Americans argued that a republic needed citizens with civic virtue, and that mothers should teach it to their children. Writers such as Benjamin Rush urged better education for girls, and academies for young women opened in Philadelphia and other cities in the 1780s and 1790s. Yet women could not vote in most states, and married women generally could not own property or sign contracts in their own names." },
      PRACTICE,
    ] }],
  },
  "t36-s4": {
    id: "t36-s4", name: "The Vermont constitution, 1777", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "I. THAT all men are born equally free and independent, and have certain natural, inherent and unalienable rights, amongst which are the enjoying and defending life and liberty; acquiring, possessing and protecting property, and pursuing and obtaining happiness and safety. Therefore, no male person, born in this country, or brought from over sea, ought to be holden by law, to serve any person, as a servant, slave or apprentice, after he arrives to the age of twenty-one Years, nor female, in like manner, after she arrives to the age of eighteen years, unless they are bound by their own consent, after they arrive to such age, or bound by law, for the payment of debts, damages, fines, costs, or the like." },
      { cite: "Constitution of Vermont, July 8, 1777, Chapter I, Article I. Wikisource.", url: "https://en.wikisource.org/wiki/1777_Constitution_of_Vermont", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t36", name: "Topic 3.6 Quiz: The Influence of Revolutionary Ideals", group: "Unit 3: 1754 to 1800", items: [
      mcq("t36-m01", "t36-s1", "easy", undefined, "The excerpt comes from which kind of document?",
        ["A state constitution written after independence", "A royal charter issued by the King to the colony", "An act of Parliament governing the colonies", "A military treaty between the colonies and France"],
        ["Correct. New Jersey adopted its constitution on July 2, 1776, in the first weeks of independence.", "A royal charter would come from the Crown, and this text sets up an elected assembly under the people of the colony.", "Parliament's acts were not written by a colony for its own voters.", "The text sets rules for voting in New Jersey and has no foreign party."]),
      mcq("t36-m02", "t36-s1", "moderate", "Causation", "The wording \"all inhabitants\" in the excerpt allowed which group to vote in New Jersey for the next three decades?",
        ["Single women and free Black people with enough property", "Every adult man in the colony regardless of property", "Native nations living within the colony's borders", "Enslaved people who had served in the Revolutionary War"],
        ["Correct. Because the text did not say \"men\" or \"white,\" some women with property and free Black property holders voted until 1807.", "The text requires fifty pounds in property, so poor men could not vote.", "The text does not give Native nations a vote in New Jersey elections.", "Enslaved people were not inhabitants who owned property."]),
      mcq("t36-m03", "t36-s1", "difficult", "Continuity and Change", "In 1807 New Jersey limited voting to white men who paid taxes. This change best illustrates that",
        ["Revolutionary ideals did not secure lasting political equality", "most states had given women a permanent right to vote by 1800", "the Constitution required all states to restrict voting to white men", "the ideas of natural rights had never reached New Jersey"],
        ["Correct. The 1807 law removed voting rights that had briefly existed, which shows the limits of Revolutionary-era equality.", "Almost no state allowed women to vote, and New Jersey took its women's vote away.", "The Constitution left voting rules to the states.", "New Jersey's 1776 constitution drew on the same ideas of rights as other states."]),
      mcq("t36-m04", "t36-s2", "easy", undefined, "According to the passage, which change followed independence in some states?",
        ["Governments ended tax support for established churches", "Every state made the Congregational church the official church", "Churches were required to pay taxes to the new national government", "Public worship was banned until the war ended"],
        ["Correct. The passage says Virginia ended support for the Anglican church in the 1780s.", "The passage says Congregational support ended in the early 1800s in New England and began no new establishments.", "The passage says nothing about churches paying a national tax.", "The passage describes no ban on public worship."]),
      mcq("t36-m05", "t36-s2", "moderate", "Causation", "Which groups pressed hardest to end Anglican establishment in Virginia?",
        ["Baptists and Presbyterians in Virginia", "Anglican clergy and royal officials", "Quakers and Catholics in Maryland", "Congregationalists in Massachusetts"],
        ["Correct. The passage says Baptists and Presbyterians petitioned against taxes to support the Anglican church.", "Anglican clergy benefited from the establishment and defended it.", "Maryland's Quakers and Catholics were in another colony and are not named in the passage.", "Congregationalists in Massachusetts had their own establishment to protect."]),
      mcq("t36-m06", "t36-s2", "moderate", "Comparison", "Which factor best explains why Massachusetts and Connecticut kept public support for churches longer than Virginia?",
        ["Congregational churches were central to town life", "Their constitutions banned all other Protestant churches", "Congress required each state to support one church", "Their ministers had been appointed by the royal governor"],
        ["Correct. The passage says Congregational churches were central to town life in those states.", "Those states did not ban other churches.", "The national government did not require states to support churches.", "The Congregational churches were not appointed by the Crown; the Church of England was the Crown's church."]),
      mcq("t36-m07", "t36-s3", "easy", undefined, "According to the passage, what new role did Americans want mothers to play in the republic?",
        ["Teaching civic virtue to their children", "Serving as members of state legislatures", "Commanding companies of the state militia", "Judging legal cases in the county courts"],
        ["Correct. The passage says many Americans argued that mothers should teach civic virtue to their children.", "The passage says women could not vote in most states.", "The passage does not describe women in the militia.", "The passage does not describe women as judges."]),
      mcq("t36-m08", "t36-s3", "moderate", "Continuity and Change", "A historian could best use the passage to argue that Revolutionary ideals",
        ["expanded girls' schooling but left women out of politics", "gave women the same legal rights as men in most states", "ended all differences between men's and women's roles", "led most states to give women the right to vote"],
        ["Correct. The passage describes new academies but notes that women could not vote and that married women lacked property rights.", "The passage says married women could not own property or sign contracts.", "The passage shows that women's roles stayed different from men's.", "The passage says women could not vote in most states."]),
      fr("t36-q2a", "a", "Describe ONE idea of the American Revolution that is reflected in the excerpt.", "An idea: natural rights, equality, or liberty.", ["That all people are born free and equal with natural rights, an idea from the Declaration of Independence.", "That liberty is a natural right that government must protect."], ["That the king had divine authority (the opposite idea).", "That Parliament could tax the colonies (not an idea in the excerpt)."], "The excerpt says all men are born free and independent with unalienable rights to life and liberty, an Enlightenment idea of natural rights that the colonists also used against Britain.", "The excerpt is about Vermont."),
      fr("t36-q2b", "b", "Explain ONE way that Revolutionary ideals about liberty led to change from 1776 to 1800.", "A change linked to the ideals, with how it reflects them.", ["Pennsylvania passed a gradual abolition law in 1780, and Massachusetts and other northern states ended or phased out slavery.", "Several states ended taxes for established churches, such as Virginia in the 1780s.", "Some free Black men and some women with property voted in New Jersey under its 1776 constitution."], ["The Louisiana Purchase (not about Revolutionary ideals in this period).", "Slavery ended throughout the United States (false)."], "Pennsylvania passed the Gradual Abolition Act in 1780, which freed children born to enslaved mothers once they reached adulthood and applied the ideal that all men have a right to liberty.", "Liberty is a Revolutionary idea."),
      fr("t36-q2c", "c", "Explain ONE way that the historical situation in 1777 shaped the writing of this excerpt.", "A feature of the situation (war, independence, new state governments) and how it shaped the text.", ["Vermont was declaring itself a new state during the war and used Revolutionary language to justify its independence from New York and Britain.", "The war had made natural-rights language common, so state constitution writers added declarations of rights.", "Vermont had few enslaved people, so it could limit slavery without threatening a powerful planter class."], ["The Constitution of 1787 shaped the document (it did not yet exist).", "The Constitution had been written (it was written in 1787)."], "In 1777 the American colonies were at war with Britain and writing new constitutions, so Vermont's delegates used the Declaration's language of natural rights, and because few people were enslaved there, they could include a limit on slavery.", "In 1777 there was a war."),
    ] },
  ],
};
