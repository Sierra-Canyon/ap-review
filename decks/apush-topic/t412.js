// AP U.S. History, Unit 4 topic quiz 4.12: African Americans in the Early Republic.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, topic, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic, difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, topic, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u4", type: "fr", set, part, sub: "abc"[i], topic, lead, ...p }));

export const sets = {
  "t412-s1": {
    id: "t412-s1", name: "Free Black communities in the North", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "By the early 1800s free Black communities had grown in Northern cities such as Philadelphia, New York, and Boston. Most Northern states had passed laws after the Revolution that ended slavery gradually. Free Black Americans founded their own churches, mutual aid societies, and schools. In Philadelphia, Richard Allen and other Black Methodists left a white congregation after being treated as inferiors, and in 1816 they joined with other Black congregations to form the African Methodist Episcopal Church. Most free Black leaders opposed the American Colonization Society, founded in 1816, and insisted that Black Americans were citizens of the United States. Even so, free Black people faced limits: most Northern states restricted or denied Black men the vote, and kidnappers sometimes seized free Black people and sold them in the South." },
      PRACTICE,
    ] }],
  },
  "t412-s2": {
    id: "t412-s2", name: "Slavery after the end of the foreign slave trade", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The end of the legal importation of enslaved Africans in 1808 did not end the growth of slavery. Cotton planting spread into Alabama, Mississippi, and Louisiana, and an internal slave trade moved hundreds of thousands of enslaved people from the Upper South to the Deep South, often separating families. Enslaved people responded in many ways. They built families and kinship networks, kept African traditions in music and religion, and shaped Christianity around hopes of deliverance. Some resisted openly, as in Gabriel's plot near Richmond in 1800, the Denmark Vesey plot in Charleston in 1822, and Nat Turner's revolt in Virginia in 1831. Far more resisted by working slowly, breaking tools, or running away." },
      PRACTICE,
    ] }],
  },
  "t412-s3": {
    id: "t412-s3", name: "The Act to Prohibit the Importation of Slaves, 1807", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "An Act to Prohibit the Importation of Slaves into any Port or Place Within the Jurisdiction of the United States, From and After the First Day of January, in the Year of our Lord One Thousand Eight Hundred and Eight. Be it enacted by the Senate and House of Representatives of the United States of America in Congress assembled, That from and after the first day of January, one thousand eight hundred and eight, it shall not be lawful to import or bring into the United States or the territories thereof from any foreign kingdom, place, or country, any negro, mulatto, or person of colour, with intent to hold, sell, or dispose of such negro, mulatto, or person of colour, as a slave, or to be held to service or labour." },
      { cite: "An Act to Prohibit the Importation of Slaves, March 2, 1807, 2 Stat. 426. Teaching American History.", url: "https://teachingamericanhistory.org/document/act-to-prohibit-the-importation-of-slaves/", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t412", name: "Topic 4.12 Quiz: African Americans in the Early Republic", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t412-m01", "t412-s1", "4.12", "easy", null,
          "Which statement best summarizes the passage?",
          ["Free Black Northerners built their own institutions despite discrimination", "Free Black Northerners won full political equality in most states in the early 1800s", "Free Black Northerners supported plans to settle in Africa", "Free Black Northerners depended on white churches and schools"],
          ["Correct. The passage describes Black-led churches, aid societies, and schools alongside limits such as voting restrictions and kidnapping.", "The passage says most Northern states restricted or denied Black men the vote.", "The passage says most free Black leaders opposed the Colonization Society.", "The passage says free Black Americans founded their own churches and schools, and Allen left a white congregation."]),
        mcq("t412-m02", "t412-s1", "4.12", "moderate", "Causation",
          "Which development most directly allowed free Black communities to grow in Northern cities?",
          ["Northern laws that ended slavery gradually", "The Emancipation Proclamation issued by President Lincoln", "The ratification of the Thirteenth Amendment in 1865", "The Fugitive Slave Act of 1850, passed by Congress"],
          ["Correct. States such as Pennsylvania, New York, and Connecticut passed laws that freed enslaved people gradually, which increased the free Black population in their cities.", "The Emancipation Proclamation was issued in 1863 and is outside the period.", "The Thirteenth Amendment came in 1865.", "The Fugitive Slave Act of 1850 made life more dangerous for free Black people and did not help their communities grow."]),
        mcq("t412-m03", "t412-s1", "4.12", "moderate", "Causation",
          "Which reason most directly led Richard Allen and others to found the African Methodist Episcopal Church?",
          ["Discrimination in white churches and a wish to control their worship", "A Northern law requiring Black Americans to worship apart from white people", "A decision by the Methodist Church to ban Black members entirely", "A plan by the federal government to fund Black congregations"],
          ["Correct. Allen and other Black Methodists in Philadelphia were treated as inferiors in white-led congregations and wanted independent churches, which led to the AME Church in 1816.", "No Northern law required separate worship, and the founders chose to leave.", "The Methodist Church did not ban Black members, and many stayed in white congregations.", "The federal government did not fund churches, which would have violated the idea of separating church and state."]),
        mcq("t412-m04", "t412-s1", "4.12", "difficult", "Comparison",
          "Most free Black leaders opposed the American Colonization Society because they believed that",
          ["Black Americans were citizens with a right to stay in the United States", "slavery was a legitimate system and Black Americans should not question it", "Africa had no land suitable for settlement by Americans", "the federal government should expel white slaveholders instead"],
          ["Correct. Black leaders, such as James Forten in Philadelphia in 1817, rejected colonization and insisted that they were Americans by birth with a claim to rights at home.", "Free Black leaders opposed slavery and were not defenders of it.", "Opposition did not rest on claims about the land in Africa, and Liberia was founded in 1822.", "No major Black leader proposed expelling slaveholders from the United States."]),
        mcq("t412-m05", "t412-s2", "4.12", "easy", "Causation",
          "Which development best explains why slavery continued to grow after 1808?",
          ["Rising demand for cotton in the Deep South", "A rise in imports of enslaved Africans after 1808", "A decline in the Southern population", "Laws that required Northern states to keep slavery"],
          ["Correct. The cotton boom drew planters and enslaved people into Alabama, Mississippi, and Louisiana, and demand for labor kept slavery growing.", "The importation of enslaved Africans was banned from 1808, although some illegal imports continued.", "The Southern population grew rapidly in the early 1800s.", "No law required Northern states to keep slavery, and most had begun to end it."]),
        mcq("t412-m06", "t412-s2", "4.12", "moderate", "Causation",
          "Which effect of the internal slave trade does the passage describe?",
          ["The separation of enslaved families", "The creation of new free Black towns in Louisiana", "A rise in wages for enslaved workers", "The settlement of enslaved people in Liberia"],
          ["Correct. The passage says the movement of hundreds of thousands of enslaved people to the Deep South often separated families.", "The passage does not describe free Black towns in Louisiana.", "Enslaved people were not paid wages for their labor.", "The passage does not connect the internal slave trade to Liberia."]),
        mcq("t412-m07", "t412-s2", "4.12", "moderate", null,
          "Which statement about enslaved religion is supported by the passage?",
          ["Enslaved people blended African traditions with Christianity", "Enslaved people rejected Christianity and kept only African religions", "Enslaved people were allowed to organize their own churches without limits", "Enslaved people adopted the religion of their enslavers without change"],
          ["Correct. The passage says enslaved people kept African traditions in music and religion and shaped Christianity around hopes of deliverance.", "The passage says they shaped Christianity, so it does not say they rejected it.", "The passage does not say that enslaved people could organize churches without limits, and Southern law and slaveholders often restricted Black preaching and meetings.", "The passage says they shaped Christianity in their own way and did not simply adopt their enslavers' religion."]),
        mcq("t412-m08", "t412-s2", "4.12", "moderate", "Causation",
          "Nat Turner's revolt in 1831 most directly led Southern states to",
          ["tighten slave codes and limit Black preaching and assembly", "end the internal slave trade within their borders", "pass gradual emancipation laws like those in the North", "ban the sale of cotton to Northern factories"],
          ["Correct. After the revolt in Southampton County, Virginia, Southern legislatures made it harder for enslaved and free Black people to gather, learn to read, or preach.", "The internal slave trade continued and grew after 1831.", "Virginia debated gradual emancipation in 1831 and 1832 and rejected it, and the Deep South did not consider it.", "Southern planters kept selling cotton to Northern mills, and the revolt did not change that."]),
        ...saq("t412-q1", "t412-s3", "SAQ 1", "4.12", "Use the excerpt below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE prohibition in the act.",
            earns: "Describes what the act forbids: importing or bringing enslaved people into the United States or its territories from a foreign place, starting January 1, 1808.",
            yes: ["The act makes it unlawful to bring people into the United States from a foreign country to hold or sell them as slaves.", "The act bans the importation of enslaved people into the United States or its territories after January 1, 1808."],
            no: ["The act ends slavery in the United States (it banned imports, not slavery).", "The act bans the sale of enslaved people within the country (it covers foreign importation)."],
            example: "The act says that after the first day of January 1808 it is unlawful to bring any person into the United States or its territories from a foreign country in order to hold or sell that person as a slave.",
            notExample: "The act is about slavery." },
          { prompt: "Explain ONE reason Congress was able to pass this act in 1807.",
            earns: "Explains a reason, such as the Constitution's provision allowing a ban after 1808, or growing opposition to the slave trade, with specifics.",
            yes: ["The Constitution, in Article I, Section 9, said Congress could not ban the importation of enslaved people before 1808, so Congress acted when the limit expired.", "Opposition to the Atlantic slave trade had grown since the Revolution because of Enlightenment ideals and Quaker and other religious antislavery arguments.", "Virginia and Maryland planters already had a growing enslaved population and did not need imports, so they supported a ban."],
            no: ["Congress wanted to end slavery (the act did not end slavery).", "Britain banned the trade in 1807 (true, but does not explain a reason in the United States without more)."],
            example: "The Constitution had barred Congress from ending the importation of enslaved people before 1808. Since the clause expired, Congress could pass the act, and Jefferson had urged action in his 1806 message.",
            notExample: "Congress passed it because it was a good idea." },
          { prompt: "Explain ONE reason the act did not end the growth of slavery in the United States.",
            earns: "Explains a development, such as the cotton boom or the internal slave trade, that kept slavery expanding.",
            yes: ["The spread of cotton planting into Alabama, Mississippi, and Louisiana increased demand for enslaved labor.", "An internal slave trade moved enslaved people from the Upper South to the Deep South, so the number of enslaved people grew by natural increase.", "Illegal smuggling of enslaved people continued because enforcement was weak."],
            no: ["Slavery was profitable (too general).", "Northern states kept slavery (most were ending it)."],
            example: "After 1808 the cotton boom made enslaved labor in Alabama and Mississippi more valuable. An internal slave trade moved hundreds of thousands of people from Virginia and Maryland to the Deep South, so slavery kept growing even without imports.",
            notExample: "Slave owners did not follow the law." },
        ]),
      ] },
  ],
};
