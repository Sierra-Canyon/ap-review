// AP U.S. History, Unit 3 topic quiz 3.4: Philosophical Foundations of the American Revolution.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.4", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t34-s4", part: "SAQ 1", sub, topic: "3.4", lead: "Use the passages below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });

export const sets = {
  "t34-s1": {
    id: "t34-s1", name: "A Summary View of the Rights of British America, 1774", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Let them name their terms, but let them be just. Accept of every commercial preference it is in our power to give for such things as we can raise for their use, or they make for ours. But let them not think to exclude us from going to other markets to dispose of those commodities which they cannot use, or to supply those wants which they cannot supply. Still less let it be proposed that our properties within our own territories shall be taxed or regulated by any power on earth but our own. The God who gave us life gave us liberty at the same time; the hand of force may destroy, but cannot disjoin them." },
      { cite: "Thomas Jefferson, A Summary View of the Rights of British America, July 1774. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/jeffsumm.asp", kind: "primary" },
    ] }],
  },
  "t34-s2": {
    id: "t34-s2", name: "Franklin on George Whitefield's preaching", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The Multitudes of all Sects and Denominations that attended his Sermons were enormous, and it was matter of Speculation to me who was one of the Number, to observe the extraordinary Influence of his Oratory on his Hearers, and how much they admir’d & respected him, notwithstanding his common Abuse of them, by assuring them they were naturally half Beasts and half Devils. It was wonderful to see the Change soon made in the Manners of our Inhabitants; from being thoughtless or indifferent about Religion, it seem’d as if all the World were growing Religious; so that one could not walk thro’ the Town in an Evening without Hearing Psalms sung in different Families of every Street." },
      { cite: "Benjamin Franklin, The Autobiography of Benjamin Franklin (written 1771 to 1790), on the preaching of George Whitefield in Philadelphia in 1739 and 1740. Wikisource.", url: "https://en.wikisource.org/wiki/The_Autobiography_of_Benjamin_Franklin/Section_Fourty_Four", kind: "primary" },
    ] }],
  },
  "t34-s3": {
    id: "t34-s3", name: "Enlightenment ideas in the colonies", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Many educated colonists in the mid-1700s read the works of Enlightenment thinkers such as John Locke and Montesquieu. They learned that government rested on the consent of the governed, that people held natural rights, and that power divided among branches was harder to abuse. Benjamin Franklin's experiments with electricity showed colonists taking part in the same scientific conversation as Europeans. By the 1760s, pamphlets and newspapers carried these ideas to readers who had never attended college, and when Parliament taxed the colonies, writers used the language of natural rights and consent to make their case." },
      PRACTICE,
    ] }],
  },
  "t34-s4": {
    id: "t34-s4", name: "The Great Awakening and the Revolution", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Many historians argue that the Great Awakening helped prepare colonists for revolution. Traveling preachers such as George Whitefield drew crowds in many colonies, which gave colonists a shared experience across colony lines. Revivalists told ordinary people to judge ministers for themselves, and congregations split between New Lights and Old Lights. Colonists who learned to challenge church leaders were more willing later to challenge royal officials." },
        PRACTICE ] },
      { title: "Passage 2", blocks: [
        { p: "Other historians doubt that the Awakening did much to cause the Revolution. Revivals were aimed at saving souls, and many New Light ministers took no part in politics. The revivals also divided colonists, since Old Lights and New Lights fought over churches and some leaders disliked the emotional style. The ideas of the Revolution came mainly from Enlightenment writers on natural rights and from the quarrel with Parliament over taxes." },
        PRACTICE ] },
    ],
  },
};

export default {
  forms: [
    { id: "t34", name: "Topic 3.4 Quiz: Philosophical Foundations of the American Revolution", group: "Unit 3: 1754 to 1800", items: [
      mcq("t34-m01", "t34-s1", "easy", undefined, "Which idea does the last sentence of the excerpt most clearly express?",
        ["Liberty is a natural right that government does not grant", "Rulers receive their power from God and cannot be resisted", "Strong central government is the best protector of liberty", "Colonial rights exist only by the favor of Parliament"],
        ["Correct. Jefferson wrote that God gave liberty with life, the Enlightenment idea of natural rights.", "Divine right of kings is the idea that Enlightenment writers such as Locke rejected.", "The excerpt argues for self-rule by the colonies, not for central power.", "The excerpt says colonial property should not be taxed by any power but the colonists' own."]),
      mcq("t34-m02", "t34-s1", "moderate", "Comparison", "Which group in 1774 would most likely have rejected the argument in the excerpt?",
        ["Loyalist officials loyal to Parliament's authority", "Delegates to the First Continental Congress in Philadelphia", "Virginia burgesses who resisted taxes from Parliament", "Colonial leaders in the Committees of Correspondence"],
        ["Correct. Loyalists held that Parliament had authority over the colonies in all matters, including taxes.", "The First Continental Congress, meeting in 1774, also denied Parliament's right to tax the colonies.", "Virginia burgesses had resisted taxes since the Stamp Act.", "The Committees of Correspondence shared news and organized resistance to Parliament."]),
      mcq("t34-m03", "t34-s1", "difficult", "Continuity and Change", "The excerpt most clearly reflects which view of the British Empire?",
        ["The colonies were separate communities under one king", "Parliament was the highest power over every part of the empire", "The colonies should elect members to sit in Parliament", "Royal governors held the final power over all colonial laws"],
        ["Correct. By denying that any power but their own could tax the colonies, Jefferson treated the colonies as separate communities under one king.", "That was the British view, stated in the Declaratory Act, which the excerpt rejects.", "The excerpt rejects regulation by Parliament and does not ask for seats in it.", "The excerpt denies that any outside power may tax or regulate the colonists."]),
      mcq("t34-m04", "t34-s2", "easy", undefined, "The excerpt describes the effects of",
        ["a revival led by a traveling preacher", "a church trial of colonists for heresy", "a protest by merchants against a new tax", "the spread of deism among the educated"],
        ["Correct. Franklin describes crowds attending Whitefield's sermons and a growing religious feeling in Philadelphia, the Great Awakening.", "The excerpt describes crowds gathering to hear a preacher, not a heresy trial.", "The excerpt has nothing to do with taxes.", "Deism was a rational view of religion, and the excerpt describes emotional revival."]),
      mcq("t34-m05", "t34-s2", "moderate", "Causation", "Historians who link the Great Awakening to the colonial resistance of the 1760s and 1770s most often argue that it",
        ["taught colonists to question authority and to act across colony lines", "persuaded most colonists to join the Church of England and obey it", "ended the influence of Enlightenment ideas among educated colonists", "gave royal governors control over colonial ministers and churches"],
        ["Correct. Revivalists challenged established churches and drew crowds from many colonies, which gave colonists habits of questioning authority and of acting together.", "The Awakening weakened the Church of England in many colonies and added to dissenting churches.", "Enlightenment and revival both continued in the colonies.", "The Awakening reduced the power of established church leaders and gave governors no new control."]),
      mcq("t34-m06", "t34-s2", "difficult", "Comparison", "Which feature most limits the excerpt as evidence of the Awakening's effect on all colonists?",
        ["It reports what one writer saw in one city", "It was written by a preacher seeking followers", "It was printed in a newspaper during the visit", "It describes sermons Whitefield gave in Boston"],
        ["Correct. Franklin's account covers Philadelphia and reflects his own view, so it cannot show the effect across the colonies.", "Franklin was a printer and scientist, not a preacher.", "The Autobiography was written decades after the visit.", "Franklin describes Philadelphia."]),
      mcq("t34-m07", "t34-s3", "moderate", "Causation", "Which idea in the passage most directly supported the claim that colonists should be taxed only by their own elected assemblies?",
        ["Government rests on the consent of the governed", "Scientists can discover the laws of nature itself", "Power is safer when divided among separate branches", "Educated people are fit to rule the uneducated"],
        ["Correct. If government rests on consent, Parliament could not tax colonists who had not agreed through their representatives.", "The scientific method is mentioned in the passage but does not address taxes.", "Division of power addresses abuse within a government, not who may tax whom.", "The passage does not say that educated people should rule."]),
      mcq("t34-m08", "t34-s3", "moderate", "Continuity and Change", "Which development helped carry Enlightenment ideas to ordinary colonists in the 1760s?",
        ["Pamphlets and newspapers printed in the colonies", "Debates of the House of Commons printed in London", "Speeches by royal governors to the assemblies", "Lectures by Spanish missionaries in Florida"],
        ["Correct. The passage says pamphlets and newspapers carried these ideas to readers who had never attended college.", "Parliament's debates were not published for colonial readers the way pamphlets and newspapers were.", "Royal governors defended British authority and did not spread these ideas.", "Spanish missionaries had no role in British colonial print culture."]),
      fr("t34-q1a", "a", "Describe ONE major difference between the two historians' interpretations of the Great Awakening.", "A difference: Passage 1 says the Awakening helped prepare colonists for revolution, while Passage 2 says it did little to cause the Revolution.", ["Passage 1 says the Awakening taught colonists to challenge authority, while Passage 2 says it divided colonists and was not political.", "Passage 1 stresses a shared colonial experience, and Passage 2 stresses that the Revolution's ideas came from the Enlightenment."], ["Both passages mention George Whitefield (only Passage 1 does).", "Both passages discuss New Lights and Old Lights (a similarity)."], "Passage 1 argues that the Awakening trained colonists to question authority and linked colonies together, while Passage 2 argues that the revivals were mainly religious and divided colonists, so the Revolution came from other causes.", "Passage 1 and Passage 2 are about the Great Awakening."),
      fr("t34-q1b", "b", "Explain ONE specific historical development from 1730 to 1775 that supports the interpretation in Passage 1.", "A development, with how it shows the Awakening's effect on later resistance.", ["George Whitefield's tours of the colonies in the 1740s created a shared experience across colony lines.", "The split between New Lights and Old Lights taught colonists to challenge established churches.", "Baptist preachers in Virginia defied the Anglican establishment in the 1760s, which shows ordinary people resisting official authority."], ["The Stamp Act protests (the answer must connect them to the Awakening).", "The Declaration of Independence (too late and not explained)."], "Whitefield preached in towns from Georgia to New England in the 1740s, so colonists in different colonies shared a movement, and this later helped them act together against British measures.", "The Great Awakening happened in the 1740s."),
      fr("t34-q1c", "c", "Explain ONE specific historical development from 1730 to 1775 that supports the interpretation in Passage 2.", "A development, with how it shows the Awakening divided colonists or that other ideas drove the Revolution.", ["Old Light and New Light disputes split churches and communities in New England.", "John Locke's ideas about natural rights and consent shaped colonial arguments against Parliament's taxes.", "Colonial resistance to the Stamp Act of 1765 began as a protest against a tax, and it was led by merchants, lawyers, and the Sons of Liberty."], ["Whitefield drew large crowds (supports Passage 1).", "Colonists were religious (too broad)."], "John Locke's idea that government rests on consent gave colonists the argument that Parliament could not tax them without their representatives, which shows that Enlightenment ideas, not revivals, shaped the Revolution's arguments.", "The Awakening was a revival."),
    ] },
  ],
};
