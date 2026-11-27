// AP U.S. History, Unit 1 topic quiz 1.5: Labor, Slavery, and Caste in the Spanish Colonial System.
import { bars } from "../../plot.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u1", type: "mcq", set, topic: "1.5", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

const labels = ["1501 to 1550", "1551 to 1600", "1601 to 1650", "1651 to 1700"];
const values = [64137, 213363, 667902, 1207745];
const fmt = (v) => v.toLocaleString("en-US");

export const sets = {
  "t15-s1": {
    id: "t15-s1", name: "Africans carried across the Atlantic, 1501 to 1700", intro: "Use the chart and table below to answer the questions that follow.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels, values, y: [0, 1400000], step: 200000, yname: "Africans who embarked", fmt, alt: "Bar chart of estimated numbers of Africans who embarked on slaving voyages across the Atlantic, by fifty-year period: 64,137 from 1501 to 1550; 213,363 from 1551 to 1600; 667,902 from 1601 to 1650; and 1,207,745 from 1651 to 1700." }), caption: "Estimated number of Africans who embarked on slaving voyages to the Americas and Europe, by fifty-year period, 1501 to 1700" },
      { table: { head: ["Years", "Africans who embarked"], rows: labels.map((l, i) => [l, fmt(values[i])]) } },
      { cite: "SlaveVoyages, Trans-Atlantic Slave Trade Database, \"Estimates,\" embarkations by fifty-year period, all flags and all regions (slavevoyages.org; Emory University and partner institutions). Figures are estimates of Africans who embarked, as shown on the site, accessed November 27, 2026.", url: "https://www.slavevoyages.org/assessment/estimates", kind: "data" },
    ] }],
  },
  "t15-s2": {
    id: "t15-s2", name: "The two republics of New Spain", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Spanish rulers divided colonial society into two legal communities. The república de españoles included Spaniards, Africans, and people of mixed ancestry who lived in Spanish towns. The república de indios included Native villages, which kept their own councils and local leaders under Spanish supervision. Native villages owed tribute, paid in goods, coins, or labor, and in some places had to send workers to farms and mines by turns under a system called the repartimiento. In return, the crown gave Native people certain protections, including the right to bring complaints to Spanish courts. Officials hoped this system would protect Native peoples and keep them apart from settlers, but in practice settlers often took Native land and demanded more labor than the law allowed." },
      PRACTICE,
    ] }],
  },
  "t15-s3": {
    id: "t15-s3", name: "Resistance to forced labor", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Native and African people resisted Spanish demands for labor in many ways. On Hispaniola, the Taíno leader Enriquillo, raised by Spanish friars and mistreated by an encomendero, led an armed revolt from the mountains beginning in 1519, and in 1533 the Spanish agreed to a peace that gave him and his followers their freedom. In Panama in the 1550s, runaway Africans led by a man named Bayano formed communities in the hills and raided Spanish roads until the Spanish made peace with them and recognized a free town. Resistance of this kind forced Spanish officials to bargain, but it did not end forced labor or slavery in the colonies." },
      PRACTICE,
    ] }],
  },
  "t15-s4": {
    id: "t15-s4", name: "Spanish colonization and the Black Legend", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Spanish colonization stands out for its cruelty. In the first decades after Columbus, settlers forced the Taíno to work in mines and fields under the encomienda system, and within a generation the Native population of Hispaniola had nearly vanished. Spanish friars, including Bartolomé de las Casas, described massacres and abuses in detail, and their reports show that the violence was no secret. The conquerors' hunger for gold and silver, backed by the crown, made conquest and forced labor the foundation of the Spanish empire." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The picture of Spain as uniquely brutal owes much to the \"Black Legend,\" a body of writing spread by Spain's Protestant rivals in the 1500s and 1600s, who used the reports of Spanish friars to attack Spain's empire. Violence and forced labor marked every European empire in the Americas, and disease killed far more Native people than weapons did. Spain also debated its own conduct in public, passed laws such as the New Laws of 1542 to limit abuses, and held a formal debate at Valladolid on the rights of Native peoples, a public inquiry that was unusual among European powers." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t15", name: "Topic 1.5 Quiz: Labor, Slavery, and Caste in the Spanish Colonial System", group: "Unit 1: 1491 to 1607", items: [
      mcq("t15-m01", "t15-s1", "easy", "Continuity and Change",
        "Which statement is best supported by the chart?",
        ["The number of Africans embarked rose in every fifty-year period shown", "The number of Africans embarked fell after 1600 as Native labor recovered", "The number of Africans embarked stayed near 64,000 in every period", "The number of Africans embarked peaked in the period from 1551 to 1600"],
        ["Correct. The totals climb from 64,137 to 213,363 to 667,902 to 1,207,745.", "The chart shows an increase after 1600, not a fall.", "Only the first period is near 64,000, and the later periods are much larger.", "The highest bar is 1651 to 1700, not 1551 to 1600."]),
      mcq("t15-m02", "t15-s1", "difficult", "Causation",
        "Which development in Spanish America most helps explain the jump between 1501 to 1550 and 1551 to 1600?",
        ["Native populations had fallen sharply while mines and plantations needed workers", "Native populations had recovered, so settlers wanted a second source of labor", "The Spanish crown had made slavery legal for the first time in its American colonies", "Africans had agreed to migrate as paid workers to Hispaniola and Mexico"],
        ["Correct. Disease and harsh labor had cut the Native workforce, and colonists turned to enslaved Africans for mines, ranches, and sugar.", "Native populations did not recover in this period, and they kept falling.", "Slavery of Natives and Africans had been practiced since the early 1500s, and the crown had no first-time legal change in this period.", "Africans were carried by force as enslaved people, not as paid migrants."]),
      mcq("t15-m03", "t15-s1", "moderate", "Comparison",
        "Which comparison of the totals is accurate?",
        ["The 1551 to 1600 total was over three times the 1501 to 1550 total", "The 1601 to 1650 total was exactly twice the 1551 to 1600 total", "The 1651 to 1700 total was ten times larger than the 1601 to 1650 total", "The 1501 to 1550 total was about half of the 1551 to 1600 total"],
        ["Correct. 213,363 is more than three times 64,137.", "667,902 is more than three times 213,363, not twice.", "1,207,745 is less than twice 667,902, not ten times.", "64,137 is less than a third of 213,363, not half."]),
      mcq("t15-m04", "t15-s2", "easy", null,
        "According to the passage, what did the crown give Native people in return for tribute?",
        ["Certain protections, such as access to Spanish courts", "A share of the gold and silver from the mines they worked", "Control over the councils of nearby Spanish towns and cities", "Freedom from all labor and tribute for Spanish settlers"],
        ["Correct. The passage says the crown gave Native people certain protections, including access to courts.", "The passage mentions no share of gold.", "Native villages kept their own councils, but the passage says nothing about control over Spanish towns.", "The passage says labor was required by turns under the repartimiento."]),
      mcq("t15-m05", "t15-s2", "moderate", null,
        "The system described in the passage most clearly shows that Spain aimed to",
        ["organize Native tribute and labor but leave some local self-rule", "remove Native peoples from their villages and place them in Spanish towns", "treat Native peoples and settlers as equals under one set of laws", "end Native farming so that Native peoples worked only in mines"],
        ["Correct. Native villages kept their own councils and leaders under supervision, and they owed tribute and labor.", "The república de indios kept Native villages, and the aim was separation, not removal to towns.", "The system set two legal communities with different duties and protections, so it did not treat them as equals.", "The passage says villages paid tribute in goods, coins, or labor, which includes farm products."]),
      mcq("t15-m06", "t15-s2", "difficult", "Continuity and Change",
        "The gap between Spanish law and settlers' practice described in the passage is most similar to which earlier event?",
        ["Colonists' resistance to the New Laws of 1542 limiting encomienda", "Cortés's alliance with the Tlaxcalans against the Mexica in 1519", "The agreement at Tordesillas in 1494 dividing claims between Spain and Portugal", "Columbus's first landing in the Bahamas in October 1492"],
        ["Correct. Settlers in Peru and elsewhere resisted the New Laws, and the crown backed away from some of its limits.", "The alliance with the Tlaxcalans was a military agreement and does not concern settlers ignoring the law.", "Tordesillas was a treaty between two crowns and was not about settlers ignoring royal law.", "The landing was an event of exploration and has no link to the enforcement of laws on labor."]),
      mcq("t15-m07", "t15-s3", "easy", null,
        "What does the passage suggest about the effects of resistance to forced labor?",
        ["It forced the Spanish to bargain but did not end forced labor", "It ended the encomienda system in all of the Spanish colonies by 1560", "It persuaded the Spanish to free all enslaved Africans by 1560", "It had little effect because no one resisted in the Americas"],
        ["Correct. The passage says officials had to bargain, but forced labor and slavery continued.", "The encomienda lasted in many places after these revolts.", "The passage says peace brought freedom to certain groups, not to all enslaved Africans.", "The passage describes revolts and runaway communities, so resistance did occur."]),
      mcq("t15-m08", "t15-s3", "easy", null,
        "Enriquillo's revolt and the runaway communities in Panama both show that",
        ["Native and African people fought and fled to challenge Spanish rule in the 1500s", "Spanish settlers lost control of Hispaniola and Panama by 1560", "Africans and Natives joined in a single army against Spanish rule", "Spanish rulers saw no need to make peace with armed groups of rebels"],
        ["Correct. Enriquillo took up arms from the mountains, and Bayano's followers raided roads from hill communities.", "The Spanish kept control of both places and made peace on limited terms.", "The passage describes separate Native and African groups, not a joint army.", "The passage says the Spanish made peace with both groups."]),
      { id: "t15-q1a", skill: "u1", type: "fr", set: "t15-s4", part: "SAQ 1", sub: "a", topic: "1.5",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of Spanish colonization.",
        earns: "Describes a difference: Passage 1 treats Spanish cruelty as unusual, and Passage 2 says it was typical of all European empires and exaggerated by rivals.",
        yes: ["Passage 1 says Spanish colonization was uniquely cruel, while Passage 2 says violence marked every European empire.", "Passage 1 takes the friars' reports as proof of cruelty, while Passage 2 says Protestant rivals used those reports to build a one-sided Black Legend."],
        no: ["Both passages mention the friars (a similarity).", "Passage 2 mentions disease (names only one side)."],
        example: "Passage 1 argues that Spanish colonization was especially cruel because of forced labor and conquest. Passage 2 argues that every European empire used violence and that Spain's rivals exaggerated its cruelty in the Black Legend.",
        notExample: "Both passages say Spanish colonists took gold from the Americas." },
      { id: "t15-q1b", skill: "u1", type: "fr", set: "t15-s4", part: "SAQ 1", sub: "b", topic: "1.5",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1492 to 1607, not mentioned in the passages, that supports the interpretation in Passage 1.",
        earns: "Names specific evidence of Spanish violence or forced labor in this period and links it to the claim of unusual cruelty.",
        yes: ["In 1520 Spanish soldiers under Pedro de Alvarado killed many Mexica nobles at a festival in Tenochtitlan, which shows the violence of conquest.", "The Requerimiento of 1513 let conquistadors attack Native peoples who did not accept Spanish rule, which gave violence a legal cover.", "After 1573 the mita at Potosí forced Native villages to send workers to the silver mines, which shows forced labor at the base of the empire."],
        no: ["Native peoples died of smallpox (supports Passage 2).", "The Spanish explored the Americas (no link to cruelty)."],
        example: "The Requerimiento of 1513 told Native peoples to accept Spanish rule and Christianity, or the Spanish would make war and enslave them. This supports Passage 1 because it gave conquest a legal cover and made violence part of Spanish policy.",
        notExample: "Spain took gold and silver from the Americas." },
      { id: "t15-q1c", skill: "u1", type: "fr", set: "t15-s4", part: "SAQ 1", sub: "c", topic: "1.5",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1492 to 1607, not mentioned in the passages, that supports the interpretation in Passage 2.",
        earns: "Names specific evidence from this period and links it to the claim that Spain was not uniquely cruel or that it debated its conduct.",
        yes: ["The Laws of Burgos (1512) set rules on the treatment of Native workers, which shows that Spain tried to regulate its colonists.", "The English at Roanoke in 1585 burned a Native village over a stolen cup, which shows that other powers used violence too.", "A smallpox epidemic in 1520 killed many Mexica before the siege of Tenochtitlan, which shows that disease did much of the damage."],
        no: ["Las Casas described abuses (a claim that supports Passage 1).", "Spain ruled a large empire (no link to the argument)."],
        example: "In 1512 Spain issued the Laws of Burgos, which set rules for how colonists could treat the Native workers in their encomiendas. This supports Passage 2 because it shows the Spanish crown debated and tried to limit abuses.",
        notExample: "Spain was a Catholic country." },
    ] },
  ],
};
