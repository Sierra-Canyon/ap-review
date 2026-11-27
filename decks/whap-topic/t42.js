// Topic 4.2 Quiz: Exploration: Causes and Events
// Sources: every stimulus this quiz uses, keyed by id. Written only for this quiz: no source or item here is in review or a unit assessment.
import { maps } from "../whap/maps.js";

const MAP = "Map drawn for this review from Natural Earth land outlines (public domain). Places, dates, and routes checked against ";
const map = (id, caption, refs) => [{ svg: maps[id], caption }, { cite: MAP + refs + ".", kind: "map" }];
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const ONE = "Use the source below to answer the questions that follow.";
const SAQ = "Use the passage below to answer all parts of the question that follows.";
const M = (n, set, reasoning, question, choices, why, difficulty) => ({ id: "t42-m0" + n, skill: "u4", type: "mcq", set, topic: "4.2", reasoning, difficulty, question, choices, why, answer: 0 });
const Q = (sub, prompt, earns, yes, no, example, notExample) => ({ id: "t42-q1" + sub, skill: "u4", type: "fr", set: "t42-s3", part: "SAQ 1", sub, topic: "4.2", lead: SAQ, prompt, earns, yes, no, example, notExample });

export const sets = {
  "t42-s1": {
    id: "t42-s1", name: "Zurara on the captives at Lagos, 1444", intro: ONE,
    sources: [{ title: "Source", blocks: [
      { p: "But to increase their sufferings still more, there now arrived those who had charge of the division of the captives, and who began to separate one from another, in order to make an equal partition of the fifths; and then was it needful to part fathers from sons, husbands from wives, brother from brothers. ..." },
      { p: "... And you who are so busy in making that division of the captives, look with pity upon so much misery; and see how they cling one to the other, so that you can hardly separate them. And who could finish that partition without very great toil? for as often as they had placed them in one part the sons, seeing their fathers in another, rose with great energy and rushed over to them; the mothers clasped their other children in their arms, and threw themselves flat on the ground with them; receiving blows with little pity for their own flesh, if only they might not be torn from them." },
      { cite: "Gomes Eanes de Zurara (also spelled Azurara), royal chronicler of Portugal, The Chronicle of the Discovery and Conquest of Guinea, chapter XXV, written c. 1453 at the order of King Afonso V, edited and translated by Charles Raymond Beazley and Edgar Prestage, vol. 1 (London: Hakluyt Society, 1896), as reproduced by the National Humanities Center. Zurara describes the arrival at Lagos, Portugal, in 1444 of caravels carrying captives taken on the coast of West Africa; a \"fifth\" was a share of the captives, one of the parts into which they were divided. https://nationalhumanitiescenter.org/pds/amerbegin/exploration/text7/azurara.pdf", url: "https://nationalhumanitiescenter.org/pds/amerbegin/exploration/text7/azurara.pdf", kind: "primary" },
    ] }],
  },
  "t42-s2": {
    id: "t42-s2", name: "Three voyages from Portugal and Castile", intro: "Use the map below to answer the questions that follow.", label: "Map",
    sources: [{ title: "Map", blocks: map("u4-iberian-voyages", "Three voyages from Portugal and Castile, 1487 to 1498 (routes approximate)", "Encyclopaedia Britannica (\"Vasco da Gama,\" \"Bartolomeu Dias,\" and \"Christopher Columbus: The first voyage\"), World History Encyclopedia, \"Vasco da Gama,\" and South African History Online, \"Bartolomeu Dias\"") }],
  },
  "t42-s3": {
    id: "t42-s3", name: "Magellan's voyage", intro: SAQ,
    sources: [{ title: "Source", blocks: [
      { p: "Many historians argue that Ferdinand Magellan's voyage of 1519 to 1522 was driven above all by the race between Portugal and Spain for the spices of Southeast Asia. Magellan was Portuguese, but the king of Spain paid for his fleet of five ships, hoping to reach the Moluccas, the source of cloves and nutmeg, by sailing west and to show that the islands lay on Spain's side of the line set by the Treaty of Tordesillas. The fleet found a strait at the southern tip of South America in 1520 and crossed the Pacific, a voyage far longer than anyone in Europe expected, in which many sailors died of hunger and scurvy. Magellan was killed in a battle at Mactan in the Philippines in 1521. Only one ship, commanded by Juan Sebastián Elcano, returned to Spain in 1522, with eighteen of the roughly 240 men who had set out, but with a cargo of cloves." },
      PRACTICE,
    ] }],
  },
};

export default {
  forms: [
    { id: "t42", name: "Topic 4.2 Quiz: Exploration: Causes and Events", group: "Unit 4: Transoceanic Interconnections",
      items: [
        // ===== Set 1: Zurara =====
        M(1, "t42-s1", "Sourcing and situation", "Zurara's account of the captives at Lagos is most likely shaped by the fact that",
          ["he wrote at the king's order yet described the captives with pity", "he was a captive taken in the raid and wrote from memory", "he wrote centuries later, after Portugal had left Africa", "he was a Castilian rival who wished to blame Portugal"],
          ["Correct. Zurara was a royal chronicler who praised the voyages, yet in this chapter he describes the grief of the families being separated.",
            "Zurara was a Portuguese chronicler writing in Lisbon, not a captive.",
            "He wrote around 1453, within a decade of the events he describes.",
            "Zurara was Portuguese and wrote at the order of Portugal's king."], "easy"),
        M(2, "t42-s1", "Claims and evidence in sources", "The excerpt best supports which claim about the Portuguese voyages along the African coast?",
          ["They brought captive Africans to Portugal, where they were divided among shareholders.", "They reached India and returned with cargoes of pepper and cloves.", "They set up Portuguese colonies deep in the African interior.", "They ended the capture of people on the African coast."],
          ["Correct. Zurara describes captives landed at Lagos and divided into shares.",
            "Portuguese ships reached India only in 1498, more than fifty years after the events Zurara describes.",
            "The excerpt describes captives brought to Portugal, not colonies in the interior.",
            "The excerpt describes captives being taken from Africa, so the capture of people had not ended."], "moderate"),
        M(3, "t42-s1", "Contextualization", "The division of captives at Lagos in 1444 is best understood in the context of",
          ["Portuguese raids on the West African coast backed by Prince Henry", "the Spanish conquest of the Aztec Empire in Mexico", "the Songhai Empire's capture of Portuguese trading posts", "the Dutch East India Company's capture of Malacca"],
          ["Correct. Prince Henry sent ships down the African coast, and some of the early voyages brought back captives as well as trade goods.",
            "The conquest of the Aztec Empire came in 1521, long after 1444.",
            "The Songhai Empire did not capture Portuguese posts; Portugal had no posts in its territory in 1444.",
            "The Dutch East India Company was founded in 1602, long after 1444."], "moderate"),
        M(4, "t42-s1", "Continuity and change", "Which later development most directly continued the trade in captive Africans that the excerpt shows?",
          ["Large shipments of enslaved Africans to the sugar plantations of the Americas", "The ending of slavery in all Portuguese lands by 1500", "Portuguese conquest of Ethiopia in the 1500s", "The decline of Portuguese trade along the African coast after 1450"],
          ["Correct. Portuguese traders began shipping enslaved Africans to Atlantic islands and then to the Americas, and the trade grew for centuries.",
            "Slavery in Portuguese lands continued long after 1500.",
            "Portugal did not conquer Ethiopia; it sent soldiers to help Ethiopia against its enemies in the 1540s.",
            "Portuguese trade along the African coast grew after 1450."], "difficult"),
        // ===== Set 2: Three voyages (map) =====
        M(5, "t42-s2", "Comparison", "Which difference between the Portuguese and Castilian voyages is shown on the map?",
          ["The Portuguese went south around Africa; Columbus went west.", "Only the Castilian voyage reached a port in Asia.", "The Portuguese hugged the coast; Columbus crossed open sea.", "Columbus sailed first, and the Portuguese followed his route."],
          ["Correct. The map shows Dias and da Gama going south and around the tip of Africa, with da Gama reaching Calicut in India, while Columbus sailed west from the Canary Islands to the Caribbean.",
            "Columbus reached San Salvador and Hispaniola in the Caribbean, not Asia. Da Gama, sailing for Portugal, reached Calicut.",
            "Da Gama's route swings far out into the open South Atlantic, away from the African coast.",
            "Dias sailed in 1487 to 1488, before Columbus's voyage of 1492, and Columbus sailed west, not around Africa."], "easy"),
        M(6, "t42-s2", "Causation", "Da Gama's destination, shown on the map, best reflects which motive for Portuguese voyages?",
          ["Buying pepper and other spices at their source in India", "Finding land in the Caribbean for new sugar plantations", "Opening a sea route to buy silk directly from China", "Joining Columbus in the islands he had claimed for Castile"],
          ["Correct. Calicut, on India's Malabar Coast, was a major market for pepper and other spices. Reaching it by sea let Portugal buy spices at the source and cut out the Venetian and Muslim middlemen who had carried them to Europe.",
            "Da Gama sailed to India. The Caribbean islands on the map were reached by Columbus for Castile.",
            "Portuguese ships did reach China later, in the 1510s, but da Gama's destination was Calicut in India, a pepper market.",
            "The map shows da Gama sailing to India, away from the islands Columbus reached."], "moderate"),
        M(7, "t42-s2", "Continuity and change", "Comparing Dias's route with da Gama's route on the map shows which change in Portuguese sailing?",
          ["Da Gama left the coast and swung through the open South Atlantic.", "Da Gama sailed through the Mediterranean and Red Sea instead.", "Da Gama turned back at the same point where Dias had turned back.", "Da Gama followed Dias's coastal route but sailed on past Kwaaihoek."],
          ["Correct. Dias's dashed line follows the coast of Africa, while da Gama's solid line curves far out to sea, where his fleet was out of sight of land for about three months. The wide route avoided contrary winds and currents along Africa's southwest coast and caught winds that carried ships around the Cape.",
            "Both Portuguese routes on the map go around Africa. Neither passes through the Mediterranean or the Red Sea.",
            "Dias turned back at Kwaaihoek, while da Gama went on up the east coast of Africa to Malindi and across to Calicut.",
            "Da Gama did sail on past Kwaaihoek, but the map shows him leaving the coast for the open ocean, not following Dias's coastal route."], "difficult"),
        M(8, "t42-s2", "Claims and evidence in sources", "The map's label at Malindi best supports which claim about the Indian Ocean in 1498?",
          ["The Portuguese joined an older trade network and used its pilots.", "Portugal already held the ports of East Africa before da Gama came.", "East African ports had no trade with India before Europeans arrived.", "The Portuguese conquered Malindi and forced its pilots to guide them."],
          ["Correct. At Malindi, a pilot who knew the route joined da Gama's fleet and guided it across the Arabian Sea to Calicut. Swahili, Arab, and Indian merchants had sailed these routes with the monsoons for centuries.",
            "Da Gama was the first Portuguese captain to reach East Africa by sea. Portuguese forts there came later, after 1500.",
            "A pilot at Malindi knew the way to India because East African ports already traded with India.",
            "A pilot did join at Malindi, but the label does not say the town was conquered. Its ruler welcomed da Gama, and Portuguese conquests in East Africa began after 1500."], "difficult"),
        // ===== SAQ: Magellan's voyage =====
        Q("a", "Identify ONE piece of evidence from the passage that supports the claim that Magellan's voyage was driven by competition between Portugal and Spain.",
          "The response points to something specific in the passage that shows rivalry between the two kingdoms.",
          ["The king of Spain paid for the voyage of a Portuguese navigator, hoping to reach the Moluccas by sailing west.", "The voyage aimed to show that the Moluccas lay on Spain's side of the line drawn by the Treaty of Tordesillas.", "Spain wanted its own route to the spices that Portugal was already reaching by sailing around Africa."],
          ["\"Magellan was killed at Mactan.\" This is in the passage but does not show rivalry between Portugal and Spain.", "\"They wanted to explore.\" This names no evidence about competition.", "\"Portugal paid for the voyage.\" This is wrong: the passage says the king of Spain paid for it."],
          "The passage says the king of Spain paid for the fleet so it could reach the Moluccas by sailing west and show that the islands were on Spain's side of the Tordesillas line. Spain wanted a share of the spice trade that Portugal was already reaching by sailing east.",
          "Spain and Portugal both liked spices."),
        Q("b", "Explain ONE effect of Magellan's voyage or of later Spanish voyages across the Pacific in the period 1450 to 1750.",
          "The response names a specific effect and explains how the voyages led to it.",
          ["Spain claimed the Philippines and founded Manila in 1571, creating a Spanish colony in Asia.", "The Manila galleons linked the Americas and Asia, carrying American silver to China and silk and porcelain back to Mexico.", "The voyage proved that the world's oceans were connected and that the earth was much larger than Europeans had thought, which changed maps and plans for later voyages."],
          ["\"Magellan sailed around the world.\" This restates the voyage but gives no effect.", "\"Spain became rich.\" This is too general and does not explain how the voyages caused it.", "\"Spain took the Moluccas from Portugal for good.\" This is false: in 1529 Spain gave up its claim to the Moluccas in return for a payment."],
          "Magellan's crossing led Spain to claim the Philippines, and in 1571 the Spanish founded Manila. Manila became the Asian end of the galleon trade, in which American silver bought Chinese silk and porcelain, tying the Americas, Asia, and Europe into one trading system.",
          "The voyage was very important."),
        Q("c", "Explain ONE way European maritime exploration in the period 1450 to 1750 differed from the Ming voyages of Zheng He in the early 1400s.",
          "The response makes a specific contrast between European voyages and Zheng He's voyages and explains it.",
          ["Zheng He's voyages ended in 1433 when Ming rulers stopped paying for them, while European states kept sending voyages for centuries because the trade and conquests paid off.", "Zheng He sought tribute and recognition of Ming power, while Europeans such as Magellan sought a share of the spice trade and land to claim.", "European voyages led to conquest and settler colonies in the Americas, while Zheng He's voyages did not set up lasting Chinese colonies."],
          ["\"Zheng He had bigger ships.\" This is a difference, but the response must explain why it matters.", "\"Both wanted to explore.\" This is a similarity, not a difference.", "\"Zheng He reached the Americas before Columbus.\" This claim has no reliable evidence."],
          "Zheng He's fleets sailed to collect tribute and show Ming power, and the voyages stopped in 1433 when the court turned its attention to its northern border. European voyages such as Magellan's were driven by competition for trade and land, and because they brought profits, European states kept funding them and built colonies.",
          "Zheng He was Chinese and Magellan was Portuguese."),
      ] },
  ],
};
