// Topic 4.6 Quiz: Internal and External Challenges to State Power
// Sources: every stimulus this quiz uses, keyed by id. Written only for this quiz: no source or item here is in review or a unit assessment.
import { maps } from "../whap/maps.js";

const MAP = "Map drawn for this review from Natural Earth land outlines (public domain). Places, dates, and routes checked against ";
const map = (id, caption, refs) => [{ svg: maps[id], caption }, { cite: MAP + refs + ".", kind: "map" }];
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const ONE = "Use the source below to answer the questions that follow.";
const SAQ = "Use the passage below to answer all parts of the question that follows.";
const M = (n, set, reasoning, question, choices, why, difficulty) => ({ id: "t46-m0" + n, skill: "u4", type: "mcq", set, topic: "4.6", reasoning, difficulty, question, choices, why, answer: 0 });
const Q = (sub, prompt, earns, yes, no, example, notExample) => ({ id: "t46-q1" + sub, skill: "u4", type: "fr", set: "t46-s3", part: "SAQ 1", sub, topic: "4.6", lead: SAQ, prompt, earns, yes, no, example, notExample });

export const sets = {
  "t46-s1": {
    id: "t46-s1", name: "An account of the Stono rising, 1739", intro: ONE,
    sources: [{ title: "Source", blocks: [
      { p: "On the 9th day of September last, being Sunday, which is the day the Planters allow them to work for themselves, Some Angola Negroes assembled to the number of Twenty; and one who was called Jemmy was their Captain. They surprised a Warehouse belonging to Mr. Hutchenson at a place called Stonehow [Stono]; they there killed Mr. Robert Bathurst and Mr. Gibbs, plundered the House and took a pretty many small Arms and Powder, which were there for Sale. Next they plundered and burnt Mr. Godfrey's house and killed him, his Daughter and Son." },
      { cite: "Unidentified white official (some scholars credit General James Oglethorpe), \"An Account of the Negroe Insurrection in South Carolina,\" 1739, in The Colonial Records of the State of Georgia, ed. Allen D. Candler, vol. 22, part 2 (Atlanta: Byrd, 1913), pp. 232 to 236, as reproduced by the National Humanities Center. The bracketed word is in the reproduction. The rising began near the Stono River, about twenty miles from Charleston, South Carolina, where enslaved Africans far outnumbered white colonists. https://nationalhumanitiescenter.org/pds/becomingamer/peoples/text4/stonorebellion.pdf", url: "https://nationalhumanitiescenter.org/pds/becomingamer/peoples/text4/stonorebellion.pdf", kind: "primary" },
    ] }],
  },
  "t46-s2": {
    id: "t46-s2", name: "The Pueblo Revolt of 1680", intro: "Use the map below to answer the questions that follow.", label: "Map",
    sources: [{ title: "Map", blocks: map("u4f-pueblo", "The Pueblo Revolt in Spanish New Mexico, August 1680 (route approximate)", "Encyclopaedia Britannica, \"Pueblo Rebellion,\" and Wikipedia, \"Pueblo Revolt,\" with Richard Flint and Shirley Cushing Flint's biographical sketch of Antonio de Otermín for the New Mexico Office of the State Historian") }],
  },
  "t46-s3": {
    id: "t46-s3", name: "Shivaji and the Marathas", intro: SAQ,
    sources: [{ title: "Source", blocks: [
      { p: "Many historians argue that the Maratha challenge from the Deccan did more than anything else to weaken the Mughal Empire. Shivaji, a Maratha leader from western India, built a state in the 1650s and 1660s by seizing hill forts and raiding Mughal lands with fast-moving cavalry. In 1674, he was crowned as an independent Hindu king. The emperor Aurangzeb, who had reimposed the jizya tax on non-Muslims in 1679, spent the last twenty-five years of his life fighting in the Deccan against the Marathas and other states. The wars drained the treasury, and Mughal nobles who were not paid began to act on their own. After Aurangzeb died in 1707, the Marathas expanded across much of India, and Mughal emperors ruled little more than the area around Delhi." },
      PRACTICE,
    ] }],
  },
};

export default {
  forms: [
    { id: "t46", name: "Topic 4.6 Quiz: Internal and External Challenges to State Power", group: "Unit 4: Transoceanic Interconnections",
      items: [
        // ===== Set 1: The Stono rising =====
        M(1, "t46-s1", "Claims and evidence in sources", "The excerpt best supports which claim about the rising?",
          ["It began as an organized attack in which enslaved people seized weapons.", "It was led by a planter who armed his workers against the colony.", "It began as a dispute over wages between planters and servants.", "It started when the colonial government freed enslaved people."],
          ["Correct. The account describes twenty people with a chosen captain who raided a warehouse for small arms and powder, then attacked planters' homes.",
            "The account names Jemmy, an enslaved man, as captain, and the victims include planters.",
            "The people in the account were enslaved, not paid servants, and the excerpt mentions no wage dispute.",
            "The excerpt shows the rebels taking arms by force, not receiving freedom from the colony."], "easy"),
        M(2, "t46-s1", "Sourcing and situation", "The account is most likely shaped by the fact that its author was",
          ["a white official who saw the rising as a threat to the colony", "an enslaved participant who joined the rising", "a Spanish officer who welcomed the rebels", "a Native leader allied with the rebels"],
          ["Correct. The author is described as an unidentified white official, and the account lists the killing of planters and the burning of their houses.",
            "The account is written about the rebels in the third person, and the author is described as a white official.",
            "The author is described as a colonial official and not a Spanish officer.",
            "The account does not describe Native allies, and its author is a white official."], "moderate"),
        M(3, "t46-s1", "Contextualization", "The rising is best understood in the context of",
          ["the growth of plantation slavery in the British colonies of the South", "the end of the Atlantic slave trade in 1700", "the English Civil War between king and Parliament", "the Spanish conquest of the Aztec Empire in 1521"],
          ["Correct. By 1739 South Carolina's rice plantations depended on large numbers of enslaved Africans, who in some areas outnumbered the colonists.",
            "The Atlantic slave trade grew through the 1700s and did not end until the 1800s.",
            "The English Civil War ended in the 1640s, almost a century before the rising.",
            "The conquest of the Aztec Empire took place in 1521, more than two centuries earlier."], "moderate"),
        M(4, "t46-s1", "Comparison", "The rising was most similar to which other challenge to state power in the period c. 1450 to c. 1750?",
          ["The Pueblo Revolt of 1680, an armed uprising against colonial rule", "The Safavid defeat at Chaldiran in 1514, a loss to Ottoman armies", "The Mughal conquest of Gujarat in 1573, an expansion by a ruling empire", "The Portuguese capture of Goa in 1510, a conquest by a European power"],
          ["Correct. In both, people ruled by a colonial government rose in armed rebellion against their rulers.",
            "Chaldiran was a battle between two empires, not a rebellion against a ruler.",
            "The conquest of Gujarat was an empire's expansion and not a rebellion by its subjects.",
            "The capture of Goa was a conquest by a European power and not a rising of the ruled."], "difficult"),
        M(5, "t46-s2", "Claims and evidence in sources", "The places marked on the map best support which claim about the Pueblo Revolt?",
          ["It was coordinated among towns spread over hundreds of miles.", "It began among Apache peoples south of the Rio Grande towns.", "Every Pueblo town joined it, including those nearest Santa Fe.", "It drove the Spanish north from Santa Fe toward Taos."],
          ["Correct. The map marks events from Taos in the north to the Hopi villages far to the west, all in August 1680. A rising that wide had to be planned, and Popé's runners carried knotted cords to set the day.",
            "The map places the planning at Taos and San Juan, Pueblo towns. Apache peoples lived nearby, but the map does not show the revolt starting with them.",
            "The map marks Isleta as a pueblo that did not join the revolt.",
            "The dashed line shows the Spanish retreating south, toward El Paso del Norte, not north."], "easy"),
        M(6, "t46-s2", "Contextualization", "The burned churches and killed friars marked at the Hopi villages are best understood in the context of",
          ["Franciscan efforts to suppress Pueblo religious practices", "competition between English and Spanish missionaries", "Apache raids that had destroyed the missions before 1680", "Pueblo anger at the Catholic Church's sale of indulgences"],
          ["Correct. Friars in New Mexico burned sacred objects, banned ceremonies, and in 1675 the governor had Pueblo religious leaders arrested and several hanged. Attacks on churches and friars rejected that pressure.",
            "There were no English missionaries in New Mexico. The friars there were Spanish Franciscans.",
            "Apache raids did strike New Mexico in the 1670s, but the map marks the burning as part of the 1680 revolt by the Hopi themselves.",
            "The sale of indulgences angered Protestant reformers in Europe in the early 1500s; it had nothing to do with the Pueblos."], "moderate"),
        M(7, "t46-s2", "Causation", "The route from Santa Fe to El Paso del Norte and on toward Mexico City helps explain why the revolt held New Mexico for twelve years. Which explanation does it support?",
          ["The colony lay far from the centers of Spanish power, so help came slowly.", "The Rio Grande was too wide for Spanish soldiers or their horses to cross.", "Pueblo fleets blocked the coast that the Spanish used to supply the colony.", "English colonists on the Camino Real cut the road between Santa Fe and Mexico City."],
          ["Correct. Santa Fe sat at the far end of a long overland road from Mexico City. The Spanish needed years to gather a force at El Paso strong enough to retake the colony, which they did in 1692.",
            "The map shows the Spanish retreating along the Rio Grande, not stopped by it.",
            "New Mexico is far inland; the map shows no coast near the Pueblo towns.",
            "There were no English colonists near New Mexico; the nearest English colonies were on the Atlantic coast."], "difficult"),
        M(8, "t46-s2", "Continuity and change", "Which of the following best describes Spanish rule in New Mexico after the years shown at El Paso del Norte on the map?",
          ["Spain retook the colony and held it into the 1800s.", "Spain retook the colony and restored encomienda labor in every pueblo.", "France took New Mexico from Spain and joined it to Louisiana.", "Spain kept its capital at El Paso and never returned north."],
          ["Correct. Spanish forces returned in 1692, put down further risings, and ruled New Mexico until Mexico won independence in 1821, though they pressed Pueblo religion less harshly than before.",
            "Spain did retake the colony in 1692, but it did not bring back the old encomienda labor system, and it eased its attacks on Pueblo religion.",
            "France claimed Louisiana, to the east, but never ruled New Mexico.",
            "The map shows El Paso as a base in exile only until 1692, when the Spanish returned to Santa Fe."], "difficult"),
        // ===== SAQ: Shivaji and the Marathas =====
        Q("a", "Identify ONE method, described in the passage, that Shivaji used to build a Maratha state.",
          "The response names one method from the passage.",
          ["He seized hill forts in western India.", "He raided Mughal lands with fast-moving cavalry.", "He was crowned as an independent Hindu king in 1674, claiming royal authority."],
          ["\"He fought the Mughals.\" This is too general and names no method.", "\"He built a navy and conquered Portugal.\" This is false.", "\"Aurangzeb reimposed the jizya.\" This is something the Mughal emperor did, not a method Shivaji used."],
          "The passage says Shivaji built his state by seizing hill forts in western India and using fast-moving cavalry to raid Mughal lands, which let a smaller force wear down a larger empire.",
          "Shivaji was a good leader."),
        Q("b", "Explain ONE way Aurangzeb's policies, as described in the passage, contributed to the weakening of the Mughal Empire.",
          "The response explains how a specific policy of Aurangzeb weakened the empire.",
          ["Aurangzeb's long wars in the Deccan drained the treasury, so nobles who were not paid began to act on their own.", "By reimposing the jizya on non-Muslims, Aurangzeb angered many Hindu subjects and allies, which made it harder to hold their loyalty.", "Because Aurangzeb spent decades in the south, the empire's center was neglected, and it broke apart soon after his death in 1707."],
          ["\"Aurangzeb was a bad ruler.\" This is a judgment, not an explanation.", "\"Aurangzeb lost to the British in 1707.\" This is false.", "\"The Marathas expanded.\" This describes the result without explaining Aurangzeb's role."],
          "Aurangzeb spent the last twenty-five years of his life fighting the Marathas in the Deccan. These wars emptied the treasury, so many Mughal nobles were not paid and began to rule their lands for themselves, which weakened the emperor's control.",
          "Aurangzeb made mistakes."),
        Q("c", "Explain ONE way another land-based empire in the period 1450 to 1750 faced a challenge to its power similar to the one the Marathas posed to the Mughals.",
          "The response names another land-based empire and explains a specific challenge that resembles the Maratha challenge (an internal revolt or a rival state that drained the empire).",
          ["The Ming dynasty faced peasant rebels led by Li Zicheng, who took Beijing in 1644 and helped bring down the dynasty.", "The Ottoman Empire faced the Celali revolts in Anatolia around 1600, when soldiers and peasants rebelled and weakened the sultan's control.", "Russia faced the revolt of Stenka Razin in 1670 and 1671, when Cossacks and peasants rose against the tsar's officials along the Volga."],
          ["\"The Ottomans also had an empire.\" This states no challenge.", "\"Spain lost its colonies in 1700.\" This is false and does not describe a land-based empire's challenge.", "\"The Mughals fought the Marathas.\" This repeats the passage instead of naming another empire."],
          "The Ming dynasty faced a similar challenge from within. In the 1630s and 1640s, peasant rebels led by Li Zicheng, driven by famine and heavy taxes, raided across northern China and captured Beijing in 1644. Like the Maratha wars, the revolt drained the state and opened the way for a new power, the Manchu Qing, to take over.",
          "Other empires had problems too."),
      ] },
  ],
};
