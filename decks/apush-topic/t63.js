// AP U.S. History, Unit 6 topic quiz 6.3: Westward Expansion: Social and Cultural Development.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.3", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t63-s1": {
    id: "t63-s1", name: "Pratt on the education of Native Americans, 1892", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "A great general has said that the only good Indian is a dead one, and that high sanction of his destruction has been an enormous factor in promoting Indian massacres. In a sense, I agree with the sentiment, but only in this: that all the Indian there is in the race should be dead. Kill the Indian in him, and save the man. ... It is a sad day for the Indians when they fall under the assaults of our troops, ... but a far sadder day is it for them when they fall under the baneful influences of a treaty agreement with the United States whereby they are to receive large annuities, and to be protected on reservations, and held apart from all association with the best of our civilization." },
      { cite: "Richard H. Pratt, \"The Advantages of Mingling Indians with Whites,\" 1892, in Official Report of the Nineteenth Annual Conference of Charities and Correction (1892). Pratt founded the Carlisle Indian Industrial School in Pennsylvania in 1879.", url: "https://teachingamericanhistory.org/document/the-advantages-of-mingling-indians-with-whites/", kind: "primary" },
    ] }],
  },
  "t63-s2": {
    id: "t63-s2", name: "The buffalo and the Plains nations", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "For the Lakota, Cheyenne, Comanche, and other Plains nations, the buffalo was the center of life. It provided meat, hides for shelter and clothing, and bone for tools, and buffalo hunting shaped trade, religion, and family life. In the 1870s the railroads brought hide hunters who killed buffalo by the hundreds of thousands, and tanners in the East paid well for the hides. Some Army officers welcomed the slaughter because they saw it as a way to force the tribes onto reservations. By the 1880s only a few hundred buffalo remained wild in the United States." },
      PRACTICE,
    ] }],
  },
  "t63-s3": {
    id: "t63-s3", name: "The Ghost Dance and Wounded Knee, 1890", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1889 and 1890 a religious movement called the Ghost Dance spread among Native peoples of the West. Its leaders taught that if the people danced and lived rightly, the buffalo would return and the settlers would vanish. The movement grew among the Lakota, who had lost the Black Hills and watched their reservation shrink while food rations fell. Alarmed officials sent more troops to the Pine Ridge and Rosebud reservations. In December 1890 the Army killed Sitting Bull during an attempt to arrest him, and soon after, soldiers killed more than 250 Lakota, many of them women and children, at Wounded Knee Creek." },
      PRACTICE,
    ] }],
  },
  "t63-s4": {
    id: "t63-s4", name: "Two views of Indian policy", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Most reformers of the 1880s believed that Native Americans could survive only if they joined American society. The Dawes Act of 1887 divided reservations into family farms and offered citizenship to those who took allotments. Boarding schools such as Carlisle taught English, farming skills, and Christianity. Reformers in groups like the Indian Rights Association saw these policies as a humane alternative to war and to the removal of whole tribes. They believed that owning private land and learning English would let Native people prosper in the new America." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "Allotment and schooling worked as tools of dispossession. After reservations were divided into family farms, the government declared the remaining land surplus and sold it to settlers, so the land held by Native nations fell sharply. Boarding schools cut children off from their families, languages, and religions. Even reformers who meant well ignored what Native nations wanted, and the policies served the demands of settlers, railroads, and land companies for more land. Many Native families kept their languages and beliefs in spite of them." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t63", name: "Topic 6.3 Quiz: Westward Expansion: Social and Cultural Development", group: "Unit 6: 1865 to 1898", items: [
      mcq("t63-m01", "t63-s1", "easy", null,
        "Which goal does Pratt state in the excerpt?",
        ["To replace Native culture with the habits of white American society", "To keep Native nations on separate reservations with their own laws", "To remove Native peoples from the United States to Canada", "To end all Native ownership of farm and ranch land"],
        ["Correct. \"Kill the Indian in him, and save the man\" means to remove Native culture and make Native people part of American society.", "Pratt attacks reservations that hold Native people apart from \"the best of our civilization.\"", "Pratt does not call for removal from the country.", "Pratt does not discuss land ownership in the excerpt, and the Dawes Act later gave individuals land."]),
      mcq("t63-m02", "t63-s1", "moderate", null,
        "Which policy of the 1880s most directly put Pratt's ideas into practice?",
        ["Boarding schools that taught Native children English and trades", "The Treaty of Fort Laramie, which set apart reservation land for Native nations", "The Indian Reorganization Act, which restored tribal governments", "The Indian Removal Act, which moved tribes west of the Mississippi"],
        ["Correct. Pratt founded the Carlisle school in 1879, and similar boarding schools served the goal of assimilation.", "The 1868 treaty set apart land for the Sioux, which is the reservation approach Pratt criticizes.", "The Indian Reorganization Act of 1934 reversed assimilation policy and came decades later.", "Removal was a policy of the 1830s, and Pratt wrote in 1892."]),
      mcq("t63-m03", "t63-s1", "difficult", null,
        "Which group would most likely have opposed Pratt's approach?",
        ["Native leaders who wanted to keep their languages and tribal lands", "Reformers who supported the Dawes Act as a path to full citizenship", "Missionaries who ran church schools for Native children", "Members of the Indian Rights Association, a reform group"],
        ["Correct. Many Native leaders resisted efforts to end tribal life, as the Ghost Dance and Native resistance to boarding schools showed.", "Supporters of the Dawes Act shared Pratt's belief that Native people should join American society.", "Missionaries aimed to convert and educate Native children, which fit Pratt's goals.", "The Indian Rights Association, founded in 1882, backed assimilation and allotment."]),
      mcq("t63-m04", "t63-s2", "easy", "Causation",
        "Which development most directly caused the decline of the buffalo herds in the 1870s?",
        ["Commercial hunting for hides, made easier by the railroads", "A severe drought that dried up the grasslands of the Plains", "A federal ban on buffalo hunting that moved hunters west", "The Homestead Act's requirement that settlers kill the herds"],
        ["Correct. Hide hunters rode the new rail lines, and the killing of hundreds of thousands of buffalo nearly ended the herds.", "The passage names hunting, not drought, as the cause of the decline.", "The government did not ban hunting, and some officials welcomed the killing.", "The Homestead Act set conditions for claiming land and said nothing about buffalo."]),
      mcq("t63-m05", "t63-s2", "moderate", "Causation",
        "Which result for the Plains nations is best supported by the passage?",
        ["Losing the buffalo made reservation life harder to refuse.", "The sale of buffalo hides made the Plains nations wealthy and independent.", "The end of the herds allowed the nations to turn to farming on their own land.", "The decline of the buffalo had little effect on religion or family life."],
        ["Correct. The passage says the buffalo shaped food, shelter, trade, and religion, and that some officers saw its loss as a way to force the tribes onto reservations.", "Eastern tanners profited from the hides, and Plains peoples lost their way of life.", "The loss of the herds forced dependence on government rations, not an easy move to farming.", "The passage says buffalo hunting shaped religion and family life, so its loss affected both."]),
      mcq("t63-m06", "t63-s2", "moderate", null,
        "Some Army officers welcomed the killing of the buffalo because it",
        ["weakened the Plains nations' ability to resist reservation life", "supplied hides and meat for the Army's tents, uniforms, and food", "opened the Plains to railroad lines that had been blocked by the herds", "ended the trade between Native nations and white settlers"],
        ["Correct. Without the buffalo, the Plains nations lost their food and independence, which made it harder to resist the reservation system.", "The passage says the hides went to tanners in the East, not to the Army.", "The herds were killed after the railroads were built, and the lines were already being laid.", "The passage does not say the killing ended trade."]),
      mcq("t63-m07", "t63-s3", "easy", null,
        "The events at Wounded Knee in 1890 are most closely associated with the end of",
        ["large-scale armed resistance by the Plains nations", "the policy of sending Native children to boarding schools", "the reservation system in the Western territories", "the allotment policy of the Dawes Act of 1887"],
        ["Correct. Wounded Knee is usually seen as the last major clash of the Plains wars, after which armed resistance faded.", "Boarding schools continued well into the 1900s.", "The reservation system continued after 1890.", "The Dawes Act was not repealed until the 1930s."]),
      mcq("t63-m08", "t63-s3", "difficult", "Causation",
        "The spread of the Ghost Dance most directly reflected which condition among the Lakota?",
        ["Despair over lost land, buffalo, and rations, with a hope for renewal", "Anger over a federal law that required them to take up farming on small plots", "A plan to join the Army as scouts against rival tribes on the Plains", "A campaign to win citizenship by working for wages in Western towns"],
        ["Correct. The passage ties the movement to the loss of the Black Hills, a shrinking reservation, and falling food rations.", "The passage links the Ghost Dance to rations and lost land, not to a law requiring farming.", "Scouts served earlier in Plains campaigns, and the passage describes a religious movement.", "Citizenship through wage work was not a goal of the Ghost Dance, and the Dawes Act linked citizenship to land allotments."]),
      { id: "t63-q1a", skill: "u6", type: "fr", set: "t63-s4", part: "SAQ 1", sub: "a", topic: "6.3",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of government Indian policy in the 1880s.",
        earns: "Describes a difference: Passage 1 treats allotment and schooling as a humane path into American society, while Passage 2 treats them as tools to take Native land and culture.",
        yes: ["Passage 1 says the policies were meant to help Native people succeed, while Passage 2 says they were meant to serve settlers' demand for land.", "Passage 1 says private land and schooling would let Native people prosper, while Passage 2 says they cost Native nations land, language, and religion.", "Passage 1 stresses the reformers' good intentions, while Passage 2 says good intentions ignored what Native nations wanted."],
        no: ["Both passages are about the Dawes Act and boarding schools (a similarity).", "Passage 2 mentions settlers (names only one side)."],
        example: "Passage 1 argues that allotment and boarding schools were humane tools that would let Native people join American society and prosper. Passage 2 argues that the same policies took away Native land, since the leftover land was sold to settlers, and cut children off from their cultures.",
        notExample: "Both passages say Native Americans lived on reservations." },
      { id: "t63-q1b", skill: "u6", type: "fr", set: "t63-s4", part: "SAQ 1", sub: "b", topic: "6.3",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1865 to 1898, not mentioned in the passages, that supports the interpretation in Passage 1.",
        earns: "Names specific evidence from 1865 to 1898 of reformers' aims to assimilate Native people and explains how it supports the claim that the policies were meant as a humane path into American society.",
        yes: ["The Dawes Act of 1887 promised citizenship to Native people who took allotments and adopted the habits of American life, which shows that its authors saw it as a way to join American society.", "The Lake Mohonk Conferences brought reformers together each year to call for assimilation as an alternative to war.", "Helen Hunt Jackson's A Century of Dishonor (1881) exposed broken treaties and moved many readers to support reform."],
        no: ["The Army fought the Lakota at Wounded Knee (supports Passage 2).", "Settlers wanted more land (supports Passage 2)."],
        example: "The Dawes Act of 1887 offered citizenship to Native people who took individual farms and adopted the habits of American life. This supports Passage 1 because it shows that supporters of the law saw allotment as a way to bring Native people into American society as citizens.",
        notExample: "Native people lost land in the 1880s." },
      { id: "t63-q1c", skill: "u6", type: "fr", set: "t63-s4", part: "SAQ 1", sub: "c", topic: "6.3",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1865 to 1898, not mentioned in the passages, that supports the interpretation in Passage 2.",
        earns: "Names specific evidence from 1865 to 1898 of land loss or cultural loss and explains how it supports the claim that the policies served settlers and harmed Native nations.",
        yes: ["In 1889 the government opened unassigned land in Indian Territory to settlers in the Oklahoma land run, which shows Native land becoming available to non-Natives.", "In 1877 the United States took the Black Hills from the Lakota after gold was found there, which shows settlers' demands overriding a treaty.", "At boarding schools, children were punished for speaking their own languages, which shows the schools were meant to end Native cultures."],
        no: ["Reformers wanted Native people to become citizens (supports Passage 1).", "Native children learned English at Carlisle (supports Passage 1 without a loss)."],
        example: "In 1877 Congress took the Black Hills from the Lakota after gold seekers moved in, even though the Treaty of Fort Laramie of 1868 had set the land apart for them. This supports Passage 2 because it shows the government acting on settlers' demands for land instead of what Native nations wanted.",
        notExample: "Some Lakota fought at the Little Bighorn." },
    ] },
  ],
};
