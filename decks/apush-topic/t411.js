// AP U.S. History, Unit 4 topic quiz 4.11: An Age of Reform.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, topic, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic, difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, topic, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u4", type: "fr", set, part, sub: "abc"[i], topic, lead, ...p }));

export const sets = {
  "t411-s1": {
    id: "t411-s1", name: "The American Anti-Slavery Society, 1833", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "We shall organize Anti-Slavery Societies, if possible, in every city, town and village in our land. We shall send forth agents to lift up the voice of remonstrance, of warning, of entreaty, and of rebuke. We shall circulate, unsparingly and extensively, anti-slavery tracts and periodicals. We shall enlist the pulpit and the press in the cause of the suffering and the dumb." },
      { cite: "American Anti-Slavery Society, Declaration of Sentiments, Philadelphia, December 1833 (written by William Lloyd Garrison). National Constitution Center, Historic Document Library.", url: "https://constitutioncenter.org/the-constitution/historic-document-library/detail/american-anti-slavery-society-declaration-of-sentiments-1833", kind: "primary" },
    ] }],
  },
  "t411-s2": {
    id: "t411-s2", name: "From antislavery work to women's rights", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Many women who joined antislavery societies in the 1830s learned how to organize, raise money, circulate petitions, and speak to the public. In 1840 the World Anti-Slavery Convention in London refused to seat the American women who had come as delegates. Elizabeth Cady Stanton and Lucretia Mott, who met there, later called a convention at Seneca Falls, New York, in July 1848. The convention's Declaration of Sentiments, modeled on the Declaration of Independence, listed grievances against men's control of laws, property, education, and work, and it called for women to have the vote. Historians note that reformers used the language of the nation's founding to claim rights for women." },
      PRACTICE,
    ] }],
  },
  "t411-s3": {
    id: "t411-s3", name: "Why did Americans reform society?", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Reform in the decades before the Civil War, in this interpretation, grew from deep religious and humanitarian convictions. Many reformers believed that people and society could be made better and that Christians had a duty to fight sin and suffering. Abolitionists called slavery a moral wrong, temperance advocates tried to free families from the damage of drink, and reformers such as Dorothea Dix worked to improve conditions for people held in prisons and almshouses. Historians who take this view stress that reformers often risked their reputations to help people with little power." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "Reform in the decades before the Civil War, in this interpretation, was also a response by the new middle class to rapid social change. As markets, factories, and immigration reshaped Northern towns, many employers and ministers worried about disorder among workers and the poor. Temperance societies, public schools, and asylums taught habits of sobriety, discipline, and obedience that suited a market economy. Historians who take this view argue that some reformers tried to control other people's behavior as much as to help them." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t411", name: "Topic 4.11 Quiz: An Age of Reform", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t411-m01", "t411-s1", "4.11", "easy", null,
          "Which statement best describes the methods the society says it will use?",
          ["Moral persuasion through local societies, speakers, and printed materials", "Armed rebellion by enslaved people supported by Northern volunteers", "Political campaigns to elect antislavery candidates to Congress", "Payment to slaveholders in exchange for gradual emancipation"],
          ["Correct. The excerpt lists organizing societies, sending out agents, circulating tracts and periodicals, and enlisting the pulpit and the press, all methods of persuasion.", "The excerpt does not call for rebellion, and the society was committed to nonviolent methods.", "The excerpt does not mention running candidates, and the society's early work focused on moral appeals, though the Liberty Party formed later.", "The excerpt does not mention paying slaveholders, and the society demanded immediate abolition."]),
        mcq("t411-m02", "t411-s1", "4.11", "moderate", "Causation",
          "Which development most directly made the society's plan for tracts and periodicals possible?",
          ["Cheaper printing and an expanding postal system", "A Supreme Court ruling that slavery was unconstitutional", "The Fugitive Slave Act of 1850", "The Wilmot Proviso of 1846"],
          ["Correct. Steam-powered presses, cheaper paper, and a growing network of post roads and post offices let reform societies print and mail large numbers of tracts and newspapers in the 1830s.", "The Supreme Court never held slavery unconstitutional before the Thirteenth Amendment.", "The Fugitive Slave Act of 1850 came seventeen years after the declaration.", "The Wilmot Proviso of 1846 was proposed after the declaration and concerned land taken from Mexico."]),
        mcq("t411-m03", "t411-s1", "4.11", "moderate", "Causation",
          "Which action by the House of Representatives responded most directly to the flood of antislavery petitions that followed the society's work?",
          ["The gag rule of 1836, which tabled antislavery petitions without debate", "The Compromise of 1850, which admitted California as a free state", "The Kansas-Nebraska Act of 1854, which repealed the Missouri Compromise line", "The Missouri Compromise of 1820, which balanced free and slave states"],
          ["Correct. Southern members of Congress pushed through the gag rule in 1836 to table petitions on slavery unread, and it stayed in force until 1844.", "The Compromise of 1850 came more than a decade after the society's petition campaign.", "The Kansas-Nebraska Act was passed in 1854 and dealt with territories, not petitions.", "The Missouri Compromise came thirteen years before the society was founded."]),
        mcq("t411-m04", "t411-s1", "4.11", "difficult", "Comparison",
          "The American Anti-Slavery Society differed from the American Colonization Society mainly because it",
          ["demanded immediate abolition and rejected sending free Black Americans to Africa", "favored gradual emancipation and the removal of free Black Americans to Liberia", "wanted slavery ended only in the western territories and not in the states", "opposed any role for churches and ministers in antislavery work"],
          ["Correct. Garrison and his allies called for immediate emancipation and said Black Americans were entitled to citizenship at home, while the Colonization Society, founded in 1816, supported gradual emancipation and resettlement in Liberia.", "That describes the Colonization Society's position, not the Anti-Slavery Society's.", "Ending slavery only in the territories was the aim of the later Free Soil movement.", "The excerpt says the society would enlist the pulpit, and religious conviction was central to its members."]),
        mcq("t411-m05", "t411-s2", "4.11", "easy", "Causation",
          "The London convention's refusal to seat American women delegates in 1840 most directly led to",
          ["a convention at Seneca Falls to demand women's rights", "a federal law giving women the right to own property", "the end of women's participation in antislavery societies", "the founding of the first state women's college"],
          ["Correct. Stanton and Mott, who met at the London convention, were angered by the exclusion and organized the Seneca Falls convention of 1848.", "Congress passed no such law, and married women's property rights came state by state starting in the late 1830s and 1840s.", "Women stayed active in antislavery societies after 1840.", "The founding of women's colleges was a separate development and was not caused by the London convention."]),
        mcq("t411-m06", "t411-s2", "4.11", "easy", null,
          "The Declaration of Sentiments issued at Seneca Falls was modeled on which earlier document?",
          ["The Declaration of Independence", "The Bill of Rights, ratified in 1791", "The Northwest Ordinance of 1787, for western lands", "The Emancipation Proclamation issued in 1863"],
          ["Correct. The Declaration of Sentiments echoed the Declaration of Independence, stating that all men and women are created equal and listing grievances.", "The Bill of Rights lists protections of individual liberties and does not follow a list-of-grievances form.", "The Northwest Ordinance set up government for the Northwest Territory and has no such form.", "The Emancipation Proclamation was issued in 1863, after Seneca Falls."]),
        mcq("t411-m07", "t411-s2", "4.11", "moderate", "Causation",
          "Which experience most directly prepared many leaders of the 1848 women's rights movement?",
          ["Work in antislavery and other reform societies", "Service in state legislatures and the Congress", "Voting in local elections in most Northern states", "Leadership in the new labor unions of the Northeast"],
          ["Correct. Women in antislavery societies learned to raise money, petition, and speak in public, skills they later used to demand their own rights.", "Women could not hold office or serve in legislatures in the 1840s.", "Women were barred from voting in nearly every state, and only New Jersey had let some women vote until 1807.", "Most unions of the period were small and of men, and they did not provide this training."]),
        mcq("t411-m08", "t411-s2", "4.11", "moderate", "Continuity and Change",
          "Which statement about the results of the Seneca Falls convention is accurate?",
          ["Women gained the national vote only in 1920, after decades of campaigning", "New York gave women the vote within a year of the convention", "Congress passed a national women's rights law in 1850 in response to Seneca Falls", "Women's rights groups gave up the demand for the vote after 1848"],
          ["Correct. The call for suffrage at Seneca Falls took more than seventy years to succeed, ending with the Nineteenth Amendment in 1920.", "New York did not give women the vote in 1849, and no state did so for decades.", "Congress passed no such law in 1850.", "Suffrage became the central demand of the movement as leaders such as Stanton and Susan B. Anthony kept pressing for it."]),
        ...saq("t411-q1", "t411-s3", "SAQ 1", "4.11", "Use the passages below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE major difference between the interpretation of antebellum reform in Passage 1 and the interpretation in Passage 2.",
            earns: "Describes a difference: Passage 1 stresses religious and humanitarian motives to help others, and Passage 2 stresses middle-class efforts to control behavior and keep order in a changing society.",
            yes: ["Passage 1 says reformers were motivated by religious and humanitarian conviction, while Passage 2 says they were responding to social change and wanted order.", "Passage 1 says reformers wanted to help powerless people, while Passage 2 says some reformers wanted to control other people's behavior."],
            no: ["Both passages discuss temperance (a similarity).", "Passage 1 is more positive (does not say what causes the difference)."],
            example: "Passage 1 argues that reform came from religious and humanitarian beliefs that society could be improved. Passage 2 argues that reform also came from middle-class worry about disorder, and that some reformers sought to control workers and the poor.",
            notExample: "The two passages disagree about reform." },
          { prompt: "Explain ONE piece of evidence from 1820 to 1848, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
            earns: "Names specific evidence of reformers acting from religious or humanitarian motives and explains how it supports Passage 1.",
            yes: ["The American Anti-Slavery Society, founded in 1833, called slavery a sin and demanded immediate abolition, which shows moral conviction.", "Horace Mann's work to create public schools in Massachusetts in the 1830s and 1840s aimed to give every child an education.", "Thomas Gallaudet and others founded schools for the deaf, which shows concern for people with disabilities."],
            no: ["Reformers cared about people (too general).", "The Progressive movement fought corruption (outside the period)."],
            example: "Abolitionists such as William Lloyd Garrison called slavery a sin and demanded immediate emancipation, though they were attacked for it. Their stand for the enslaved, who had no power, supports Passage 1's claim that reform grew from humanitarian conviction.",
            notExample: "Reformers wanted a better country." },
          { prompt: "Explain ONE piece of evidence from 1820 to 1848, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
            earns: "Names specific evidence of reform used to shape behavior or maintain order and explains how it supports Passage 2.",
            yes: ["Temperance societies urged workers to give up drink, which fit the demand of employers for sober and reliable workers.", "Common schools taught punctuality and obedience, habits useful to factory owners and shopkeepers.", "Prisons such as Auburn and Eastern State used silence and strict routine to reform inmates, which shows efforts to control behavior."],
            no: ["Reformers were middle class (restates the passage).", "Immigrants came to cities in the 1840s (context, not evidence of control)."],
            example: "Temperance societies of the 1830s and 1840s urged workers to give up alcohol. Because factory and shop owners wanted sober, dependable employees, this campaign supports Passage 2's view that reform helped shape habits suited to a market economy.",
            notExample: "Some reformers were wealthy." },
        ]),
      ] },
  ],
};
