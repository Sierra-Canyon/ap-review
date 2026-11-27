// AP U.S. History, Unit 1 topic quiz 1.1: Contextualizing the Period.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u1", type: "mcq", set, topic: "1.1", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t11-s1": {
    id: "t11-s1", name: "Privileges granted to Columbus, 1492", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "For as much of you, Christopher Columbus, are going by our command, with some of our vessels and men, to discover and subdue some Islands and Continent in the ocean, ... therefore it is but just and reasonable, that since you expose yourself to such danger to serve us, you should be rewarded for it. ... Our will is, That you, Christopher Columbus, after discovering and conquering the said Islands and Continent in the said ocean, or any of them, shall be our Admiral of the said Islands and Continent you shall so discover and conquer; and that you be our Admiral, Vice-Roy, and Governour in them, ... and that you enjoy the perquisites and salaries belonging to the said employments, and to each of them, in the same manner as the High Admiral of our kingdoms does." },
      { cite: "Ferdinand and Isabella, \"Privileges and Prerogatives Granted by Their Catholic Majesties to Christopher Columbus,\" April 30, 1492, as published by the Avalon Project, Yale Law School, from Francis Newton Thorpe, ed., The Federal and State Constitutions, Colonial Charters, and Other Organic Laws (1909).", url: "https://avalon.law.yale.edu/15th_century/colum.asp", kind: "primary" },
    ] }],
  },
  "t11-s2": {
    id: "t11-s2", name: "West Africa and Portugal before 1500", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "By the 1400s, the kingdoms of West Africa were tied to wide trade networks. Camel caravans carried gold from West African mines north across the Sahara, where Muslim merchants traded it for salt, cloth, and other goods. Portuguese ships began to arrive along the Atlantic coast in the 1440s, hoping to reach the gold trade by sea and avoid the middlemen of the desert. African rulers usually set the terms of this trade. The fort at Elmina, built by the Portuguese in 1482, stood on land that a local ruler allowed them to use. Slavery already existed in Africa, Europe, and the Islamic world, and the Portuguese began carrying enslaved Africans to Iberia and to Atlantic islands such as Madeira, where they worked on sugar plantations." },
      PRACTICE,
    ] }],
  },
  "t11-s3": {
    id: "t11-s3", name: "Native societies in 1491", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Around 1491, the peoples of North America spoke hundreds of languages and lived in very different ways. On the Northwest Coast, fishing peoples built large wooden houses and relied on salmon. On the Great Plains, many nations hunted bison on foot, and some, such as the Mandan, also farmed the river valleys. In the Southwest, Pueblo peoples farmed maize and lived in towns of stone and adobe. In the Eastern Woodlands, many peoples grew maize, beans, and squash, and some, such as the Haudenosaunee, joined together in alliances of several nations. Historians stress that much of this variety came from the different environments in which people lived." },
      PRACTICE,
    ] }],
  },
  "t11-s4": {
    id: "t11-s4", name: "Why Europeans sailed: two interpretations", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "European exploration of the Atlantic was driven mainly by the pursuit of wealth. Merchants and rulers in Portugal and Spain wanted direct access to the gold of West Africa and the spices of Asia, which reached Europe through Muslim and Italian middlemen who raised the price at every step. Better ships and navigation tools made long ocean voyages possible, and the monarchs who paid for them expected a profit. Religion served as a justification, but the voyages continued only where they paid, which is why explorers left some coasts behind and poured their resources into places with gold, silver, and sugar." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "Exploration cannot be understood apart from the religious struggle that shaped Iberia. Spain and Portugal had spent centuries fighting Muslim rulers on their own peninsula, and the habit of crusade, with its promise of land and glory for those who won territory for Christianity, did not end in 1492. Rulers and explorers spoke openly of converting peoples overseas, and the Pope granted them rights to new lands on that condition. Conquerors such as Hernán Cortés took priests with them, and the Spanish crown made the conversion of Native peoples a stated duty of every settler." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t11", name: "Topic 1.1 Quiz: Contextualizing the Period", group: "Unit 1: 1491 to 1607", items: [
      mcq("t11-m01", "t11-s1", "easy", "Causation",
        "The grant in the excerpt is best understood as a result of which development in Spain?",
        ["Growing royal power that let the crown sponsor overseas ventures", "The rise of merchant councils that ran Spanish trade without the crown", "The decline of royal power that left nobles free to rule overseas lands", "The Church's takeover of the Spanish government after the Reconquista"],
        ["Correct. By 1492 Ferdinand and Isabella had joined Castile and Aragon and finished the conquest of Granada, so the crown could pay for a voyage and appoint its own governor.", "Merchant councils did not run Spanish overseas trade. The crown kept control, and later the Casa de Contratación in Seville served the crown.", "Royal power was growing, not declining, and the grant gives Columbus authority only as the monarchs' appointed officer.", "The Church backed the crown but did not take over the government of Spain."]),
      mcq("t11-m02", "t11-s1", "moderate", null,
        "Which feature of the grant shows how Spain expected to rule lands that Columbus found?",
        ["Columbus and his heirs would govern as officials appointed by the crown", "Settlers in the new lands would elect their own governor and judges each year", "Native rulers would keep their authority, with Columbus acting only as an adviser", "Each island would answer to the Pope instead of to Spain's rulers directly"],
        ["Correct. The monarchs name Columbus admiral, viceroy, and governor, so his authority comes from the crown and can be passed on only as the crown allows.", "The grant names no elected officers, and self-government by settlers was not a Spanish aim in 1492.", "The excerpt says nothing about Native rulers keeping authority, and Spain claimed the right to conquer.", "The Pope later divided the world between Spain and Portugal, but this grant makes Columbus answer to the Spanish monarchs."]),
      mcq("t11-m03", "t11-s1", "difficult", "Continuity and Change",
        "The office of \"Vice-Roy\" in the excerpt most directly foreshadowed which later institution?",
        ["The viceroyalty of New Spain, created in 1535", "The House of Burgesses in Virginia, created in 1619", "The Dominion of New England, created in 1686", "The Council of Trent, called by the Pope in 1545"],
        ["Correct. Spain governed Mexico through a viceroy appointed by the crown, the same kind of royal deputy the monarchs named in 1492.", "The House of Burgesses was an English assembly elected by landowners, the opposite of an appointed deputy.", "The Dominion of New England was an English royal government, a later and separate colonial system.", "The Council of Trent was a Church council on Catholic doctrine, not a colonial office."]),
      mcq("t11-m04", "t11-s2", "easy", null,
        "Which statement about early Portuguese contact with West Africa is best supported by the passage?",
        ["Portugal often traded on terms that African rulers set", "Portugal had conquered the coastal kingdoms of West Africa by 1450", "Portugal ended the trade in gold across the Sahara by 1440", "Portugal introduced slavery to West Africa in the 1440s"],
        ["Correct. The fort at Elmina stood on land a local ruler allowed the Portuguese to use, which shows African rulers set the terms.", "The passage shows trade by permission, not conquest. Portugal did not control West African kingdoms in the 1400s.", "Caravans still crossed the Sahara. The Portuguese hoped to reach the gold by sea, not to end the desert trade.", "The passage says slavery already existed in Africa, Europe, and the Islamic world."]),
      mcq("t11-m05", "t11-s2", "moderate", "Causation",
        "Which goal most directly led Portuguese ships down the African coast in the 1400s?",
        ["Reaching the sources of West African gold without paying desert middlemen", "Finding land for settlers who had been driven out of Spain", "Opening a sea route to the silver mines of the Andes and Mexico", "Spreading Protestant churches along the Atlantic coast of Africa"],
        ["Correct. The passage says the Portuguese hoped to reach the gold trade by sea and avoid the middlemen of the desert.", "Portugal did not send settlers there for this reason, and the voyages were about trade.", "The Andean silver mines, such as Potosí, were not known to Europeans until the 1500s.", "Protestantism did not begin until Luther in 1517, long after these voyages began."]),
      mcq("t11-m06", "t11-s2", "easy", "Continuity and Change",
        "The plantations on Madeira described in the passage most directly influenced which later development?",
        ["Sugar plantations worked by enslaved Africans in the Americas", "Fur trading partnerships between the French and Native hunters", "Missions run by Franciscans among Native peoples of the Southwest", "Joint-stock companies that sold shares to English investors"],
        ["Correct. The Atlantic islands tested sugar growing with enslaved labor, and the same system spread to Hispaniola and Brazil in the 1500s.", "The fur trade rested on exchange with Native hunters, not on plantations or enslaved labor.", "Missions aimed at conversion and were not modeled on island plantations.", "Joint-stock companies were a financing method and did not come from the plantations on Madeira."]),
      mcq("t11-m07", "t11-s3", "easy", null,
        "Which claim is best supported by the passage?",
        ["Ways of life differed with the environments in which people lived", "Native peoples north of Mexico lived by hunting and gathering alone", "Native peoples shared one language and one form of government everywhere", "Native peoples had no contact with other groups before 1491"],
        ["Correct. The passage ties fishing, bison hunting, and farming to the Northwest Coast, the Plains, and the Southwest and Woodlands.", "Pueblo and Woodlands peoples farmed maize, so hunting and gathering alone is false.", "The passage says peoples spoke hundreds of languages and had different alliances.", "The passage does not say this, and Native peoples traded across long distances."]),
      mcq("t11-m08", "t11-s3", "moderate", "Comparison",
        "Which conclusion about European contact is best supported by the passage?",
        ["Europeans met peoples with different economies, so contact took different forms in each region", "Europeans met a single Native power, so one treaty could settle claims across the continent", "Europeans found Native societies unprepared for contact, so all Native peoples were soon conquered", "Europeans found Native peoples with no trade, so they had to create all markets themselves"],
        ["Correct. Peoples who fished, hunted bison, or farmed in towns would deal with newcomers in different ways, so no single pattern fits all regions.", "No single Native power ruled the continent, and the passage describes hundreds of nations.", "The passage describes varied, established societies, and many Native nations resisted or allied with Europeans for generations.", "The passage describes farming, fishing, and hunting economies, and Native peoples had long-distance trade."]),
      { id: "t11-q1a", skill: "u1", type: "fr", set: "t11-s4", part: "SAQ 1", sub: "a", topic: "1.1",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of why Europeans explored the Atlantic.",
        earns: "Describes a difference: Passage 1 stresses the search for profit, and Passage 2 stresses religion and the legacy of the Reconquista.",
        yes: ["Passage 1 says the main driver was wealth from gold, spices, and trade, while Passage 2 says it was a religious drive to spread Christianity.", "Passage 1 treats religion as a justification, while Passage 2 treats it as a real cause that grew out of the fight against Muslim rulers in Iberia."],
        no: ["Both passages are about Spain and Portugal (a similarity, not a difference).", "Passage 1 is about gold (names only one side)."],
        example: "Passage 1 argues that the pursuit of profit from gold, spices, and sugar was the main reason for exploration and that religion was only a justification. Passage 2 argues that religion was a real cause, because centuries of fighting Muslim rulers in Iberia created a crusading habit of winning land for Christianity.",
        notExample: "Both historians think Spain and Portugal sent ships across the Atlantic." },
      { id: "t11-q1b", skill: "u1", type: "fr", set: "t11-s4", part: "SAQ 1", sub: "b", topic: "1.1",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1450 to 1607, not mentioned in the passages, that supports the interpretation in Passage 1.",
        earns: "Names specific evidence from 1450 to 1607 of profit-seeking and explains how it supports the claim that wealth drove exploration.",
        yes: ["Portugal built the fort at Elmina in 1482 to control the West African gold trade, which shows exploration followed profit.", "Columbus sought a westward route to the spice trade of Asia, which shows the goal of avoiding middlemen.", "Spain's silver mines at Potosí, begun in the 1540s, drew colonists and money to the Andes."],
        no: ["Explorers also wanted to spread Christianity (supports Passage 2, not Passage 1).", "Many ships crossed the Atlantic (no specific evidence or link)."],
        example: "In 1482 Portugal built the fort at Elmina on the Gold Coast to buy West African gold directly. This supports Passage 1 because the Portuguese went where profit was, and they wanted to avoid the middlemen who raised the price of gold.",
        notExample: "Spain wanted to convert Native peoples to Christianity." },
      { id: "t11-q1c", skill: "u1", type: "fr", set: "t11-s4", part: "SAQ 1", sub: "c", topic: "1.1",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1450 to 1607, not mentioned in the passages, that supports the interpretation in Passage 2.",
        earns: "Names specific evidence from 1450 to 1607 of religious motives and explains how it supports the claim that religion shaped exploration.",
        yes: ["Pope Alexander VI's bull Inter Caetera (1493) granted Spain lands in the Americas on the condition that it convert the inhabitants.", "The Requerimiento (1513) told Native peoples to accept the Church and the Spanish king, which shows conquest was tied to religion.", "Franciscan friars ran missions in New Spain and New Mexico, which shows conversion was a stated aim."],
        no: ["Spain found silver in Mexico and Peru (supports Passage 1).", "Cortés conquered the Aztec Empire (no link to religion)."],
        example: "In 1493 Pope Alexander VI issued Inter Caetera, which gave Spain rights to lands in the Americas on the condition that it convert the people there. This supports Passage 2 because it tied Spain's claims to a religious duty that grew out of the long crusade against Muslim rule.",
        notExample: "Spanish ships carried silver back to Seville." },
    ] },
  ],
};
