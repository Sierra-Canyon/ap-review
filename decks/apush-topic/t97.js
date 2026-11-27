// AP U.S. History, Topic 9.7 quiz (Causation in the Period): 8 multiple choice and one short-answer question on secondary text sources.
const ID = "t97";
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";
const m = (n, set, diff, question, choices, why) => ({ id: `${ID}-m0${n}`, skill: "u9", type: "mcq", set: `${ID}-s${set}`, topic: "9.7", difficulty: diff, reasoning: "Causation", question, choices, why, answer: 0 });

export const sets = {
  "t97-s1": {
    id: "t97-s1", name: "Bush on Somalia, 1992", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "Every American has seen the shocking images from Somalia. ... Already, over a quarter-million people, as many people as live in Buffalo, New York, have died in the Somali famine. ... There is no government in Somalia. Law and order have broken down. Anarchy prevails. ... It's now clear that military support is necessary to ensure the safe delivery of the food Somalis need to survive." },
      { cite: "George Bush, Address to the Nation on the Situation in Somalia, December 4, 1992.", url: "https://www.presidency.ucsb.edu/documents/address-the-nation-the-situation-somalia", kind: "primary" },
    ] }],
  },
  "t97-s2": {
    id: "t97-s2", name: "Bush signs the Americans with Disabilities Act, 1990", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "But tragically, for too many Americans, the blessings of liberty have been limited or even denied. The Civil Rights Act of '64 took a bold step towards righting that wrong. ... This act is powerful in its simplicity. It will ensure that people with disabilities are given the basic guarantees for which they have worked so long and so hard: independence, freedom of choice, control of their lives, the opportunity to blend fully and equally into the rich mosaic of the American mainstream. ... Together, we must remove the physical barriers we have created and the social barriers that we have accepted." },
      { cite: "George Bush, Remarks on Signing the Americans with Disabilities Act of 1990, July 26, 1990.", url: "https://www.presidency.ucsb.edu/documents/remarks-signing-the-americans-with-disabilities-act-1990", kind: "primary" },
    ] }],
  },
  "t97-s3": {
    id: "t97-s3", name: "A historian on the Tea Party", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "In 2009 and 2010, a movement known as the Tea Party emerged. Its supporters were angered by the federal bailouts of banks and automakers that began in 2008, by the stimulus law of 2009, and by the Affordable Care Act of 2010, which they saw as signs of excessive federal power and spending. Tea Party candidates helped Republicans win control of the House of Representatives in the 2010 elections. The movement's calls for lower taxes and smaller government echoed those of the conservative movement of the 1980s." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t97-s4": {
    id: "t97-s4", name: "Two historians on the decision to invade Iraq", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage A", blocks: [
        { p: "The decision to invade Iraq in 2003 grew out of the fear created by the attacks of September 11, 2001. Officials believed that Saddam Hussein had weapons of mass destruction and could give them to terrorists, and they concluded that the United States could not wait for a threat to become an attack. The belief that Iraq posed a danger, however mistaken, was the main cause of the war." },
        { cite: PRACTICE, kind: "practice" },
      ] },
      { title: "Passage B", blocks: [
        { p: "The invasion of Iraq reflected a larger set of ideas about the use of American power. Some of the officials who planned it believed that spreading democracy in the Middle East would make the region more stable and the United States more secure, and that removing Saddam Hussein, who had defied the United Nations since the Gulf War, would show that American threats could be trusted. Concern about weapons was one reason among several." },
        { cite: PRACTICE, kind: "practice" },
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t97", name: "Topic 9.7 Quiz: Causation in the Period", group: "Unit 9: 1980 to the Present",
      items: [
        m(1, 1, "easy", "According to the excerpt, what most directly caused the need for American troops in Somalia?",
          ["a famine and the collapse of its government", "an invasion of Somalia by a neighboring country", "a threat to American oil supplies from the region", "an attack on the American embassy in Mogadishu"],
          ["Correct. Bush describes a famine, with food blocked by armed gangs after the Somali government had collapsed, which led to the decision to use force to deliver relief.", "The excerpt describes no invasion.", "Somalia was not a source of American oil.", "The excerpt describes no attack on an embassy."]),
        m(2, 1, "moderate", "Which change in world affairs most helped make this mission possible?",
          ["the end of the Cold War and new cooperation at the UN", "the creation of the NATO alliance by treaty in 1949", "the signing of the Camp David Accords in 1978", "the Arab oil embargo against the United States"],
          ["Correct. With the Cold War over, the Security Council could vote together, and it unanimously welcomed the American offer to lead a coalition in 1992.", "NATO was not the organization that led this mission.", "The Camp David Accords concerned Egypt and Israel.", "The 1973 embargo was an oil boycott and had no link to the mission."]),
        m(3, 1, "difficult", "Which later development most directly resulted from the deaths of American soldiers in Mogadishu in 1993?",
          ["greater caution about sending ground troops to Africa", "a decision to expand the Somalia mission to the whole continent", "the creation of the Peace Corps to send volunteers to Africa", "an American invasion of Ethiopia to remove its government"],
          ["Correct. After eighteen American soldiers died in October 1993, President Clinton withdrew the forces, and the United States did not send ground troops to stop the Rwandan genocide in 1994.", "The mission was ended, not expanded.", "The Peace Corps was created in 1961.", "The United States did not invade Ethiopia."]),
        m(4, 2, "easy", "Which earlier law does Bush link to the Americans with Disabilities Act?",
          ["the Civil Rights Act of 1964", "the Social Security Act of 1935", "the Homestead Act of 1862", "the Clayton Antitrust Act of 1914"],
          ["Correct. Bush calls the new law a step toward the same goal as the Civil Rights Act of 1964, which barred discrimination in public places and employment.", "The Social Security Act provided old-age insurance and unemployment aid.", "The Homestead Act gave land to settlers.", "The Clayton Antitrust Act regulated business and favored unions."]),
        m(5, 2, "moderate", "Which factor most directly helped bring about the passage of the Americans with Disabilities Act?",
          ["lobbying by the disability rights movement", "competition with the Soviet Union during the Cold War", "the collapse of industry in the Great Depression", "the labor shortage during World War I at home"],
          ["Correct. Disability rights groups, building on the civil rights movement, protested and lobbied for years, and Bush says the act was the work of a true coalition.", "Cold War competition did not drive this law.", "The Great Depression led to the New Deal, which did not include this law.", "World War I labor shortages came decades earlier."]),
        m(6, 2, "difficult", "Which effect of the law is most consistent with the speaker's call to remove \"physical barriers\"?",
          ["Public places and transit had to be made accessible.", "Employers had to hire every person who applied for work.", "Every private home had to be rebuilt for access.", "Federal courts could no longer hear disability cases."],
          ["Correct. The law required access to public places and transportation, and employers had to make reasonable accommodations for qualified workers.", "The law did not require employers to hire every applicant.", "The law did not require private homes to be rebuilt.", "The law allowed people to bring cases in federal courts."]),
        m(7, 3, "easy", "According to the passage, what most directly caused the Tea Party to emerge?",
          ["anger at bank bailouts, stimulus spending, and health reform", "the end of the Cold War and the Soviet collapse", "the terrorist attacks of September 11, 2001 on New York", "the repeal of the federal income tax in 2009"],
          ["Correct. The passage names bailouts, the stimulus law of 2009, and the Affordable Care Act of 2010 as the targets of the movement's anger.", "The Cold War ended in 1991.", "The 2001 attacks are not given as a cause in the passage.", "The income tax was not repealed."]),
        m(8, 3, "moderate", "Which result of the 2010 elections followed most directly from the Tea Party's strength?",
          ["Republican control of the House of Representatives", "a veto-proof Democratic majority in the Senate", "repeal of the Affordable Care Act by both houses", "a constitutional amendment requiring a balanced budget"],
          ["Correct. Republicans won control of the House in 2010 while Democrats kept the Senate and the presidency, which led to divided government and frequent stalemates.", "Democrats lost seats in 2010.", "Congress did not repeal the Affordable Care Act, which President Obama would have vetoed.", "No such amendment was approved."]),
        { id: "t97-q1a", skill: "u9", type: "fr", set: "t97-s4", part: "SAQ 1", sub: "a", topic: "9.7",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the two historians' explanations of the decision to invade Iraq in 2003.",
          earns: "States that Passage A stresses fear of weapons and terrorism after September 11, while Passage B stresses ideas about spreading democracy and American credibility.",
          yes: ["A says the main cause was fear of weapons of mass destruction after 9/11, but B says it was also about spreading democracy and showing that American threats were credible.", "A names one cause, the belief in a danger, while B names several causes."], no: ["They disagree about Iraq. (No difference named.)", "A says the war was in 2003 and B says the war was in 2001. (Inaccurate.)"],
          example: "Historian A says the war was mainly caused by fear after September 11 that Iraq's weapons could reach terrorists. Historian B says it also reflected a larger plan to spread democracy and to show that American threats could be trusted.",
          notExample: "Historian A and Historian B both think the Iraq war was important." },
        { id: "t97-q1b", skill: "u9", type: "fr", set: "t97-s4", part: "SAQ 1", sub: "b", topic: "9.7",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain how ONE specific historical development from 1990 to 2003 supports Passage A's interpretation.",
          earns: "Names a development, such as the September 11 attacks or the 2002 National Security Strategy, and links it to fear of terrorism or weapons.",
          yes: ["The attacks of September 11, 2001, made officials fear that terrorists could strike again with far deadlier weapons.", "The National Security Strategy of 2002 stated that the United States could act before a threat became an attack."], no: ["The Iraq Liberation Act of 1998. (Supports Passage B.)", "The Cold War ended. (Not tied to the argument.)"],
          example: "The attacks of September 11, 2001, support Passage A. They made officials fear that a state with weapons of mass destruction could give them to terrorists, which the Bush administration used to justify acting before a threat became an attack.",
          notExample: "The United States fought in Iraq because of September 11." },
        { id: "t97-q1c", skill: "u9", type: "fr", set: "t97-s4", part: "SAQ 1", sub: "c", topic: "9.7",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain how ONE specific historical development from 1990 to 2003 supports Passage B's interpretation.",
          earns: "Names a development, such as the Gulf War's unfinished end or the Iraq Liberation Act, and links it to regime change or democracy.",
          yes: ["The Iraq Liberation Act of 1998 made it American policy to support a change of government in Iraq.", "Iraq's years of defiance of United Nations resolutions after the Gulf War damaged the credibility of American and United Nations threats."], no: ["The September 11 attacks. (Supports Passage A.)", "Saddam Hussein was a dictator. (No specific development.)"],
          example: "The Iraq Liberation Act of 1998 supports Passage B. Congress and President Clinton made it American policy to support replacing Saddam Hussein, which shows that the goal of regime change existed before September 11.",
          notExample: "Passage B is right because of democracy." },
      ] },
  ],
};
