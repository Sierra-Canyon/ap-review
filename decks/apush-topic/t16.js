// AP U.S. History, Unit 1 topic quiz 1.6: Cultural Interactions Between Europeans, Native Americans, and Africans.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u1", type: "mcq", set, topic: "1.6", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t16-s1": {
    id: "t16-s1", name: "Friars and the Nahuatl language", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Spanish friars who came to central Mexico in the 1520s and 1530s learned Nahuatl, the language of the Mexica and many of their neighbors, so that they could preach and teach. At schools such as the Colegio de Santa Cruz in Tlatelolco, founded in 1536, they taught young Nahua nobles to read and write in the Latin alphabet. Nahua writers used this skill to produce wills, land claims, and histories in their own language. Friars wrote catechisms in Nahuatl, and Native assistants helped shape the translations. The result was an exchange in which Spanish institutions spread, but Native languages and ideas also entered colonial life." },
      PRACTICE,
    ] }],
  },
  "t16-s2": {
    id: "t16-s2", name: "French traders and Native allies", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "By the late 1500s, French fishing crews and traders along the St. Lawrence River were exchanging knives, kettles, and cloth for beaver pelts with the Innu, Algonquin, and other Native nations. These nations gained metal tools and sought European allies in their own rivalries. In 1603 Samuel de Champlain met Innu and Algonquin leaders at Tadoussac and agreed to an alliance. In the years that followed, the French sent young men to live with Native families to learn their languages and customs. The French rarely tried to take Native land in this period, because their profits depended on Native hunters and guides." },
      PRACTICE,
    ] }],
  },
  "t16-s3": {
    id: "t16-s3", name: "Malintzin and the conquest of Mexico", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1519, leaders on the Tabasco coast gave Cortés twenty enslaved women. One of them, a Nahua woman known as Malintzin, spoke both Nahuatl and Maya. She became Cortés's translator and adviser during the conquest of the Mexica Empire and later had a son with him, Martín. Historians disagree about how to judge her. Some stress that she had little choice as an enslaved woman, while others stress the skill and influence she showed as a diplomat. Her story shows how a few individuals who could cross languages helped shape contact between Native peoples and Spaniards." },
      PRACTICE,
    ] }],
  },
  "t16-s4": {
    id: "t16-s4", name: "Montaigne, \"Of Cannibals,\" 1580", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "... I find that there is nothing barbarous and savage in this nation, by anything that I can gather, excepting, that every one gives the title of barbarism to everything that is not in use in his own country. As, indeed, we have no other level of truth and reason than the example and idea of the opinions and customs of the place wherein we live: there is always the perfect religion, there the perfect government, there the most exact and accomplished usage of all things. They are savages at the same rate that we say fruits are wild, which nature produces of herself and by her own ordinary progress; whereas, in truth, we ought rather to call those wild whose natures we have changed by our artifice and diverted from the common order." },
      { cite: "Michel de Montaigne, \"Of Cannibals,\" Essays, Book I, chapter 30 (first published 1580), translated by Charles Cotton (1685), as published on Wikisource. Montaigne, a French writer, wrote about the Tupinambá of Brazil, whom he knew from a servant who had lived there and from three Tupinambá he met in 1562.", url: "https://en.wikisource.org/wiki/The_Essays_of_Montaigne/Book_I/Chapter_XXX", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t16", name: "Topic 1.6 Quiz: Cultural Interactions Between Europeans, Native Americans, and Africans", group: "Unit 1: 1491 to 1607", items: [
      mcq("t16-m01", "t16-s1", "easy", null,
        "Which statement about cultural exchange in central Mexico is best supported by the passage?",
        ["Spanish institutions spread while Native languages also shaped colonial life", "Native languages disappeared once the Spanish had taught the Latin alphabet", "Friars preached only in Spanish and ignored Native languages in the 1520s", "Nahua writers were barred from recording their own histories in Nahuatl"],
        ["Correct. The passage ends by saying Spanish institutions spread while Native languages and ideas also entered colonial life.", "Nahua writers used the Latin alphabet to write in Nahuatl, so the language lasted.", "The passage says friars learned Nahuatl and wrote catechisms in it.", "The passage says Nahua writers produced histories in their own language."]),
      mcq("t16-m02", "t16-s1", "easy", "Causation",
        "Why did the friars learn Nahuatl?",
        ["To convert people by teaching in a language they knew", "To prove that Native peoples had no language of their own", "To trade with Native merchants for silver and furs at Tlatelolco", "To record the laws that Native rulers made for the crown"],
        ["Correct. The passage says the friars learned Nahuatl to preach and teach.", "The passage describes Nahuatl as the language of the Mexica and their neighbors, so this is false.", "The friars' purpose in the passage is teaching, not trade, and silver and furs are not mentioned.", "The passage says nothing about recording the laws of Native rulers for the crown."]),
      mcq("t16-m03", "t16-s1", "moderate", "Causation",
        "Which statement about the schools described in the passage is most likely true?",
        ["They gave some Nahua nobles literacy used to defend their land claims", "They made all Nahua people Spanish citizens with equal legal rights", "They caused Spain to stop using the Latin alphabet in New Spain", "They taught only Spanish and forbade the use of Nahuatl in class"],
        ["Correct. The passage says Nahua writers produced land claims and wills, which they could present to Spanish officials.", "Native people kept a separate legal status in the república de indios and did not gain equal rights.", "Spain used the Latin alphabet and taught it, so this reverses the facts.", "The passage says friars learned and wrote in Nahuatl."]),
      mcq("t16-m04", "t16-s2", "easy", null,
        "According to the passage, what did Native nations gain from trade with the French?",
        ["Metal tools and European allies against their Native rivals", "Large grants of land along the St. Lawrence River", "Protection from the diseases that arrived on ships", "Control of all the fishing in the Gulf of St. Lawrence"],
        ["Correct. The passage says the nations gained metal tools and sought European allies in their own rivalries.", "The passage says the French rarely tried to take land, and it names no land grants.", "The passage does not mention protection from disease.", "The passage describes French fishing crews and says nothing of Native control of fishing."]),
      mcq("t16-m05", "t16-s2", "moderate", "Comparison",
        "How did the French approach in the passage differ from the Spanish approach on Hispaniola and in Mexico?",
        ["The French relied on Native hunters instead of seizing Native labor and land", "The French forced Native nations to work in mines, while the Spanish traded for pelts", "The French sent large numbers of settlers, while the Spanish sent only traders", "The French converted Native peoples by law, while the Spanish never tried to"],
        ["Correct. French profits depended on Native hunters and guides, while Spanish settlers took Native labor through the encomienda.", "This reverses the two. The Spanish used forced labor, and the French traded.", "French settlement along the St. Lawrence was small, and Spanish colonists were more numerous.", "The Spanish also sought to convert Native peoples, through friars and missions."]),
      mcq("t16-m06", "t16-s2", "difficult", "Causation",
        "Which long-term effect of the alliances in the passage is most likely?",
        ["The French became involved in conflicts among Native nations", "The Innu and Algonquin became subjects of the French king with equal rights", "Native nations stopped hunting and relied on French farms", "The French left North America once the fishing grounds ran dry"],
        ["Correct. By allying with some nations, the French took on those nations' enemies, which drew them into Native rivalries.", "The alliances were partnerships, and Native nations did not become subjects with equal rights.", "Native nations kept hunting beaver for the trade, since the trade depended on it.", "The French stayed and founded Quebec in 1608."]),
      mcq("t16-m07", "t16-s3", "easy", null,
        "What role did Malintzin play during the Spanish conquest of the Mexica Empire?",
        ["She translated and advised Cortés during the conquest", "She led a Native army against the Spanish at Tenochtitlan", "She ruled the Mexica Empire after Moctezuma's death in 1520", "She served as a priest who converted Native peoples to Christianity"],
        ["Correct. The passage says she became Cortés's translator and adviser.", "The passage says she worked with Cortés and not against him.", "The passage does not say she ruled the empire.", "The passage describes her as a translator and adviser, not a priest."]),
      mcq("t16-m08", "t16-s3", "easy", null,
        "What does the passage suggest about cultural contact in the 1500s?",
        ["People who could cross languages helped shape contact", "Languages played no part in how Spaniards and Native peoples met", "Only rulers and generals shaped the course of contact between peoples", "Contact was decided entirely by Spanish weapons and horses"],
        ["Correct. The passage says a few individuals who crossed languages helped shape contact.", "The passage says the opposite, that language skills mattered.", "The passage shows that an enslaved woman helped shape contact.", "The passage says nothing about weapons deciding contact."]),
      { id: "t16-q1a", skill: "u1", type: "fr", set: "t16-s4", part: "SAQ 1", sub: "a", topic: "1.6",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Identify ONE claim Montaigne makes about how people judge other societies.",
        earns: "Identifies a claim from the excerpt about judging other societies by one's own customs.",
        yes: ["People call \"barbarism\" whatever is not in use in their own country.", "People think their own religion, government, and customs are the most perfect."],
        no: ["Montaigne wrote about the Tupinambá (a topic, not a claim).", "The Tupinambá were savages (the opposite of his point)."],
        example: "Montaigne claims that everyone gives the name barbarism to whatever is not the custom in his own country, because people take their own place's customs as the standard of truth and reason.",
        notExample: "Montaigne describes the people of Brazil." },
      { id: "t16-q1b", skill: "u1", type: "fr", set: "t16-s4", part: "SAQ 1", sub: "b", topic: "1.6",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Describe ONE way Montaigne's purpose in writing the essay can be seen in the excerpt.",
        earns: "Describes a purpose, such as criticizing European assumptions or questioning what counts as civilized.",
        yes: ["He wants to challenge European readers who call other peoples savage, by pointing out they judge by their own customs.", "He uses the idea of wild fruit to suggest that European society, not the Tupinambá, has strayed from nature."],
        no: ["He wants to describe Brazil (not shown in the excerpt).", "He wants Europeans to settle in Brazil (not shown in the excerpt)."],
        example: "Montaigne's purpose is to make his European readers question their own assumptions. He says people call other societies barbarous only because they are different, and he suggests Europeans have changed nature by artifice.",
        notExample: "He wants to tell French readers about the geography of Brazil." },
      { id: "t16-q1c", skill: "u1", type: "fr", set: "t16-s4", part: "SAQ 1", sub: "c", topic: "1.6",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE way that many Europeans between 1492 and 1607 held a view of Native peoples that differed from Montaigne's.",
        earns: "Explains a common European view of Native peoples as inferior or as people to be conquered or converted, and contrasts it with Montaigne.",
        yes: ["Juan Ginés de Sepúlveda argued in 1547 that Native peoples were inferior to Spaniards and could rightly be ruled by them, while Montaigne says they are barbarous only by European standards.", "The Requerimiento of 1513 treated Native peoples as people who must accept Spanish rule and the Church or face war, which assumes Europeans stood above them."],
        no: ["Many Europeans were Christians (no contrast with Montaigne's view).", "Europeans explored the Americas (no view is stated)."],
        example: "In 1547 the Spanish scholar Sepúlveda argued that Native peoples were inferior and could rightly be ruled by Spaniards. Montaigne instead says they seem barbarous only because Europeans take their own customs as the standard.",
        notExample: "Europeans came to the Americas in ships." },
    ] },
  ],
};
