// AP U.S. History, Unit 1 topic quiz 1.7: Causation in the Period.
import { maps } from "../apush/maps.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u1", type: "mcq", set, topic: "1.7", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t17-s1": {
    id: "t17-s1", name: "Raiders and the Spanish treasure fleets", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "After Columbus, Spain's American treasure drew attackers. In 1523, French privateers captured ships carrying part of the treasure that Hernán Cortés had sent from Mexico. Over the next decades, French and English raiders, among them John Hawkins and Francis Drake, seized Spanish ships and attacked ports in the Caribbean. In response, by the 1560s Spain organized its trade into annual fleets, called flotas, that sailed together under armed escort and used a few guarded ports. The system made the treasure harder to take, but it also slowed trade and made it more expensive. In 1588 Spain sent a great fleet, the Armada, against England, and its defeat showed that Spain's naval power could be challenged." },
      PRACTICE,
    ] }],
  },
  "t17-s2": {
    id: "t17-s2", name: "The Guale revolt of 1597", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the 1590s Franciscan friars set up missions among the Guale, a Native people of the Georgia coast. The friars asked the Guale to give up some of their customs, to attend church, and to supply food and labor to the Spanish. In 1597 a Guale leader named Juanillo, angry that a friar had condemned him for his marriage practices, led an attack that killed five friars. The Spanish governor in St. Augustine sent soldiers, who burned villages and fields to crush the revolt. After it ended, the Franciscans returned to the coast and rebuilt the missions." },
      PRACTICE,
    ] }],
  },
  "t17-s3": {
    id: "t17-s3", name: "Silver and the Chichimeca War", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Silver discoveries at Zacatecas in 1546, north of Mexico City, drew Spanish miners, merchants, and ranchers into lands held by nomadic and semi-nomadic peoples whom the Aztecs had called Chichimecas. These peoples attacked the silver convoys and the mining towns in a long conflict known as the Chichimeca War, which began in the 1550s. After years of fighting, the Spanish changed their approach in the 1590s. They offered peace, food, clothing, and land, and they settled Christian Native allies from central Mexico among the Chichimeca peoples. The peace was bought rather than won in battle, and it opened the way for Spanish settlement farther north." },
      PRACTICE,
    ] }],
  },
  "t17-s4": {
    id: "t17-s4", name: "Spanish settlements in the Caribbean and Mexico, 1493 to 1521", intro: "Use the map below to answer all parts of the question that follows.", label: "Map",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f1-caribbean"], caption: "Some Spanish settlements founded in the Caribbean and Mexico, 1493 to 1521 (Hispaniola dates are approximate)" },
      { cite: "Map drawn for this review from Natural Earth land outlines (public domain). Places and dates checked against Encyclopaedia Britannica (\"Isabella,\" \"Santo Domingo,\" \"Havana,\" \"Veracruz,\" \"Mexico City,\" and \"Hernán Cortés\"), the UNESCO World Heritage Centre pages for Santo Domingo, Old Havana, and Panamá Viejo and its article on La Isabela, the National Park Service history of San Juan National Historic Site, Britannica Kids, \"Panama City,\" and World History Encyclopedia, \"Juan Ponce de León.\" Dates for Hispaniola vary by source and are given as ranges.", kind: "map" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t17", name: "Topic 1.7 Quiz: Causation in the Period", group: "Unit 1: 1491 to 1607", items: [
      mcq("t17-m01", "t17-s1", "easy", "Causation",
        "Spain organized its trade into armed fleets mainly because",
        ["French and English raiders were seizing treasure ships", "Native nations had begun to attack Spanish ports on the Atlantic coast", "the Pope ordered all Catholic ships to sail together", "Spanish colonists refused to pay taxes on silver and gold"],
        ["Correct. The passage says Spain acted in response to raiders such as Hawkins and Drake and to the capture of Cortés's treasure in 1523.", "The passage names French and English raiders, not Native attacks on Atlantic ports.", "The passage says nothing of a papal order, and the system was set up by Spain.", "The passage gives no sign of a tax revolt as the cause."]),
      mcq("t17-m02", "t17-s1", "moderate", "Causation",
        "The raids described in the passage most directly reflect which broader development?",
        ["Rivalry among European powers for American wealth", "Cooperation among European powers to share the gains of exploration", "Native resistance to European plans for settlement in the Caribbean", "The growth of free trade among nations in the Atlantic"],
        ["Correct. France and England sought a share of the wealth that Spain had gained from its empire.", "The raids were attacks, so they show rivalry, not cooperation.", "The raiders were European, not Native peoples.", "The raids and the fleet system show tighter control, not free trade."]),
      mcq("t17-m03", "t17-s1", "difficult", "Causation",
        "Which statement about the fleet system described in the passage is most accurate?",
        ["It lowered the risk of capture but slowed trade and raised costs", "It ended English and French raiding in the Caribbean for good by 1570", "It sped up shipping because ships could skip the guarded ports", "It made Spain's trade cheaper because fewer soldiers were needed"],
        ["Correct. The passage says the system made treasure harder to take and also slowed trade and made it more expensive.", "The passage says raiders continued, and the Armada of 1588 followed later.", "The passage says ships used a few guarded ports, which slowed trade.", "Armed escorts added cost, so this reverses the passage."]),
      mcq("t17-m04", "t17-s2", "easy", "Causation",
        "According to the passage, one cause of the Guale revolt was",
        ["friars' demands that the Guale change their customs and give labor", "a Spanish plan to move the Guale to central Mexico as laborers", "a French attack on the coastal missions by ships from the sea", "a shortage of food after the Spanish burned the Guale fields"],
        ["Correct. The friars asked the Guale to give up customs, attend church, and supply food and labor, and Juanillo was angry over a friar's condemnation.", "The passage mentions no plan to move the Guale.", "The passage names no French attack in this revolt.", "The burning of fields came after the revolt as the Spanish response."]),
      mcq("t17-m05", "t17-s2", "moderate", "Causation",
        "Which statement about the results of the revolt is supported by the passage?",
        ["Spanish forces crushed the revolt, and the friars later rebuilt the missions", "The Guale drove the Spanish out of Florida for good in 1597", "The Franciscans gave up the Georgia coast and never returned", "The governor made peace by promising the Guale freedom from labor"],
        ["Correct. Soldiers burned villages and fields, and the Franciscans later returned and rebuilt the missions.", "The Spanish kept St. Augustine and Florida.", "The passage says the friars returned to the coast.", "The passage says the governor used force, not promises."]),
      mcq("t17-m06", "t17-s2", "difficult", "Continuity and Change",
        "Which later event is most similar to the Guale revolt as a Native response to Spanish missions?",
        ["The Pueblo Revolt of 1680 against Spanish missionaries", "Bacon's Rebellion of 1676 against the governor of Virginia", "The Stono Rebellion of 1739 by enslaved Africans in South Carolina", "The Boston Tea Party of 1773 against a British tax on tea"],
        ["Correct. The Pueblo rose against Spanish friars and the demands made on them, and the Spanish later returned, as after the Guale revolt.", "Bacon's Rebellion was a revolt of English colonists, not a Native response to missions.", "The Stono Rebellion was an uprising of enslaved Africans against slavery, not missions.", "The Boston Tea Party was a protest by colonists against a tax."]),
      mcq("t17-m07", "t17-s3", "easy", "Causation",
        "According to the passage, the Chichimeca War began because",
        ["silver mining pushed Spaniards into Chichimeca lands", "the Aztec Empire attacked Spanish mining towns in the north", "the crown banned silver mining in the northern lands", "Chichimeca peoples had been given farmland by the Spanish"],
        ["Correct. The silver discoveries at Zacatecas drew miners and ranchers into lands held by Chichimeca peoples, who then attacked convoys and mining towns.", "The Aztec Empire had fallen in 1521, before the war.", "The crown encouraged mining, and the passage describes a mining boom.", "The Spanish gave land and goods only in the 1590s, as a way to end the war."]),
      mcq("t17-m08", "t17-s3", "easy", "Causation",
        "Which effect of the settlement in the 1590s does the passage describe?",
        ["It opened the way for settlement farther north", "It ended Spanish mining in the Zacatecas district", "It gave the Chichimeca peoples control of the silver mines", "It forced the Chichimeca to move to central Mexico"],
        ["Correct. The passage ends by saying the peace opened the way for Spanish settlement farther north.", "The passage does not say that mining ended.", "The Spanish kept the mines, and the peace gave the Chichimeca gifts and land.", "The Spanish settled Native allies from central Mexico among the Chichimeca, not the other way around."]),
      { id: "t17-q1a", skill: "u1", type: "fr", set: "t17-s4", part: "SAQ 1", sub: "a", topic: "1.7",
        lead: "Use the map below to answer all parts of the question that follows.",
        prompt: "Identify ONE pattern in the places where Spain founded settlements between 1493 and 1521, as shown on the map.",
        earns: "Identifies a pattern, such as the westward spread from Hispaniola to Cuba, Panama, and Mexico.",
        yes: ["Settlement spread west, from Hispaniola in the 1490s to Cuba, Panama, and Mexico by 1521.", "The first settlements were on islands in the Caribbean, and the mainland settlements came later."],
        no: ["Spain founded settlements in the Americas (no pattern).", "Mexico City was founded in 1521 (one place, not a pattern)."],
        example: "The map shows Spanish settlement moving west over time. It began on Hispaniola in the 1490s and then reached Cuba, Panama, and Mexico by 1519 to 1521.",
        notExample: "Spain founded Havana in 1519." },
      { id: "t17-q1b", skill: "u1", type: "fr", set: "t17-s4", part: "SAQ 1", sub: "b", topic: "1.7",
        lead: "Use the map below to answer all parts of the question that follows.",
        prompt: "Explain ONE reason Spanish settlement moved from the Caribbean islands to the mainland between 1493 and 1521.",
        earns: "Explains a cause of the move, such as the search for gold and labor after Native populations on the islands fell.",
        yes: ["Native populations on the islands had fallen from disease and forced labor, so colonists looked for new sources of workers and wealth on the mainland.", "Gold on the islands ran low, and reports of rich Native empires drew Cortés from Cuba to Mexico in 1519.", "Spanish expeditions from Panama and Cuba followed rumors of wealthy peoples to the west and south."],
        no: ["Spain wanted an empire (no specific reason).", "The mainland was larger than the islands (not a cause of settlement)."],
        example: "By the 1510s the Native population of the islands had collapsed from disease and forced labor, and gold there was running low. Reports of rich Native empires drew expeditions such as Cortés's from Cuba to the mainland of Mexico in 1519.",
        notExample: "Spaniards liked warm weather." },
      { id: "t17-q1c", skill: "u1", type: "fr", set: "t17-s4", part: "SAQ 1", sub: "c", topic: "1.7",
        lead: "Use the map below to answer all parts of the question that follows.",
        prompt: "Explain ONE effect of Spanish settlement on the Native peoples of the Caribbean islands by the 1520s.",
        earns: "Explains an effect, such as the collapse of Native populations or the spread of forced labor under the encomienda.",
        yes: ["The Taíno population of Hispaniola fell sharply because of smallpox and other diseases, forced labor in mines, and violence.", "Spanish settlers received encomiendas, grants of Native labor, which forced Native people to work in mines and fields."],
        no: ["Native peoples traded with the Spanish (no effect explained).", "Spain built cities (does not address Native peoples)."],
        example: "Spanish settlers on Hispaniola were given encomiendas, which let them claim the labor of Taíno villages. Together with disease and violence, this forced labor helped cut the Taíno population to a small fraction of its size in 1492.",
        notExample: "The Spanish and Native peoples met on the islands." },
    ] },
  ],
};
