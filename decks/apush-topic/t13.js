// AP U.S. History, Unit 1 topic quiz 1.3: European Exploration in the Americas.
import { maps } from "../apush/maps.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u1", type: "mcq", set, topic: "1.3", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t13-s1": {
    id: "t13-s1", name: "Three voyages to North America, 1497 to 1524", intro: "Use the map below to answer the questions that follow.", label: "Map",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f1-voyages"], caption: "Three voyages to North America, 1497 to 1524 (routes approximate; Cabot's landfall is debated)" },
      { cite: "Map drawn for this review from Natural Earth land outlines (public domain). Places, dates, and routes checked against Encyclopaedia Britannica and Britannica Kids, \"Giovanni da Verrazzano\"; The Canadian Encyclopedia, \"John Cabot,\" and Heritage Newfoundland and Labrador, \"Evidence for a Northern Landfall\"; and World History Encyclopedia, \"Juan Ponce de León,\" and the Florida Historical Society, Florida Frontiers. Landing places are approximate.", kind: "map" },
    ] }],
  },
  "t13-s2": {
    id: "t13-s2", name: "Two empire-building methods", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Portugal built its overseas empire in the 1400s and early 1500s mostly by controlling trade, not by settling land. Along the coasts of Africa and Asia, the Portuguese set up small, fortified trading posts, called feitorias, where they bought gold and pepper and sold cloth and metalwork. Portugal had few people to send abroad and little power to conquer large kingdoms inland. After 1492, Spain followed a different path in the Americas. Spanish conquerors seized large territories, claimed the labor of Native peoples, and sent settlers to live there. Brazil, which Portugal claimed in 1500, at first attracted little attention because it offered no ready supply of gold or spices." },
      PRACTICE,
    ] }],
  },
  "t13-s3": {
    id: "t13-s3", name: "The search for a Northwest Passage", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Soon after 1492, Europeans came to see that a great landmass lay between Europe and Asia. Many explorers then searched for a Northwest Passage, a water route through or around North America to the riches of Asia. John Cabot sailed from Bristol in 1497, and Jacques Cartier, sent by the king of France, explored the Gulf of St. Lawrence in the 1530s. None found a passage. What they did find was a sea full of cod. By the 1500s, fishing crews from France, England, Portugal, and Spain crossed the Atlantic each summer to catch and dry fish off Newfoundland, and some began to trade with Native peoples for furs." },
      PRACTICE,
    ] }],
  },
  "t13-s4": {
    id: "t13-s4", name: "Letters patent to John Cabot", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "... to our welbeloued Iohn Cabot citizen of Venice, to Lewis, Sebastian, and Santius, sonnes of the sayd Iohn, ... full and free authority, leaue, and power to saile to all parts, countreys, and seas of the East, of the West, and of the North, vnder our banners and ensignes, ... vpon their owne proper costs and charges, to seeke out, discouer, and finde whatsoever isles, countreys, regions or prouinces of the heathen and infidels whatsoeuer they be, ... which before this time haue bene vnknowen to all Christians: ... and haue giuen them licence to set vp our banners and ensignes in euery village, towns, castle, isle, or maine land of them newly found." },
      { cite: "Letters patent of King Henry VII to John Cabot and his three sons, as printed by Richard Hakluyt and published by the Avalon Project, Yale Law School (the Avalon page is headed March 5, 1498; the text is the patent that scholars date March 5, 1496).", url: "https://avalon.law.yale.edu/15th_century/cabot01.asp", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t13", name: "Topic 1.3 Quiz: European Exploration in the Americas", group: "Unit 1: 1491 to 1607", items: [
      mcq("t13-m01", "t13-s1", "easy", null,
        "Which conclusion is best supported by the map?",
        ["England, Spain, and France had all sent voyages by 1524", "Spain was the only European power to sail along the North American coast", "France sent ships to North America before England sent any", "All three voyages sailed from ports in Spain or Portugal"],
        ["Correct. The map shows Cabot for England in 1497, Ponce de León for Spain in 1513, and Verrazzano for France in 1524.", "The map shows English and French voyages along the northern and Atlantic coasts as well.", "The map dates the French voyage 1524, after the English voyage of 1497.", "Cabot sailed from Bristol, Ponce de León from Puerto Rico, and Verrazzano from Madeira."]),
      mcq("t13-m02", "t13-s1", "moderate", "Causation",
        "Which goal best explains why Cabot and Verrazzano sailed along the northern routes shown?",
        ["Finding a western water route to the rich trade of Asia", "Locating the gold mines of the Aztec Empire", "Carrying Protestant settlers to new colonies", "Claiming the Caribbean sugar islands for their rulers"],
        ["Correct. Cabot and Verrazzano hoped to reach Asia by a westward route, and they found North America in the way.", "The Aztec Empire was in central Mexico, far south of these routes.", "Neither voyage carried settlers, and Protestant colonies did not exist yet.", "The Caribbean islands were already claimed by Spain, and neither voyage aimed there."]),
      mcq("t13-m03", "t13-s1", "difficult", "Causation",
        "England and France sent early voyages to the northern coasts shown, rather than to the Caribbean, most directly because",
        ["Spain and Portugal had already claimed the lands to the south", "the Pope had given the northern coasts to England and France", "Spain had invited them to explore the north for a share of the profits", "northern waters held the gold that the southern lands lacked"],
        ["Correct. Spain held the Caribbean, and Spain and Portugal divided the unclaimed world at Tordesillas in 1494, so rivals tried northern coasts.", "The Pope's 1493 bull favored Spain, not England or France.", "Spain did not invite rivals to share its claims.", "No gold was found on the northern coasts, and the explorers were looking for a route to Asia."]),
      mcq("t13-m04", "t13-s2", "easy", null,
        "According to the passage, how did Portugal mostly build its overseas empire?",
        ["By controlling trade from small fortified posts", "By conquering large kingdoms in Africa and Asia", "By sending thousands of farmers to settle new lands", "By treating Brazil as the center of its gold trade"],
        ["Correct. The Portuguese set up feitorias, small fortified trading posts, on the coasts of Africa and Asia.", "The passage says Portugal had little power to conquer large inland kingdoms.", "The passage says Portugal had few people to send abroad.", "The passage says Brazil at first attracted little attention because it had no gold or spices ready to take."]),
      mcq("t13-m05", "t13-s2", "moderate", "Causation",
        "Which factor best explains why Spain's method in the Americas differed from Portugal's in Africa and Asia?",
        ["Spain found Native empires with wealth to seize and workers to compel", "Spanish rulers refused to use trade as a source of income for the crown", "Spain had a long history of building trading posts along the Mediterranean", "The Pope forbade Spain from setting up fortified posts overseas"],
        ["Correct. The Mexica and Inca empires had gold, silver, and large populations, so conquest and forced labor paid in ways posts could not.", "Spanish rulers valued trade and taxed American silver heavily.", "Spain's model was conquest and settlement, not Mediterranean trading posts.", "The Pope's bull of 1493 supported Spanish claims and did not forbid forts."]),
      mcq("t13-m06", "t13-s2", "difficult", "Comparison",
        "The Portuguese method described in the passage most resembled which later method in North America?",
        ["French fur-trading posts along the St. Lawrence River", "Spanish missions among the Pueblo peoples in New Mexico", "English tobacco plantations on the James River in Virginia", "Spanish grants of encomienda to colonists on Hispaniola"],
        ["Correct. Like the feitorias, French posts such as Quebec (1608) were small and rested on trade with Native partners, not on large settlements.", "Missions aimed to convert Native peoples and were not mainly trading posts.", "Virginia plantations rested on settlers growing a crop, which is the opposite of small posts.", "Encomienda was a grant of Native labor to colonists, not a trading post."]),
      mcq("t13-m07", "t13-s3", "easy", null,
        "What was one result of the search for a Northwest Passage, according to the passage?",
        ["Europeans found rich fishing grounds and Native trading partners", "Explorers found a water route that led through North America to Asia", "France and Spain agreed to share the fishing grounds", "Native peoples drove the fishing crews from Newfoundland"],
        ["Correct. The explorers found no passage but found cod, and crews began trading with Native peoples for furs.", "The passage says none found a passage.", "The passage does not mention any agreement among the nations.", "The passage says crews returned each summer, so Native peoples did not drive them away."]),
      mcq("t13-m08", "t13-s3", "moderate", "Causation",
        "Which statement about the effects of these voyages on Native peoples is best supported by the passage?",
        ["Seasonal fishing and trade increased contact on the northeastern coast", "Native peoples first met Europeans in the 1600s, when colonies were founded", "Large French colonies replaced Native villages along the St. Lawrence by 1540", "Native peoples stopped trading furs once fishing crews arrived in summer"],
        ["Correct. Fishing crews arrived each summer, and some traded with Native peoples, so contact grew well before colonies.", "The passage shows contact in the 1500s, through fishing crews and trade.", "The passage describes exploration and fishing, not large colonies.", "The passage says some crews began trading with Native peoples for furs, so trade grew."]),
      { id: "t13-q1a", skill: "u1", type: "fr", set: "t13-s4", part: "SAQ 1", sub: "a", topic: "1.3",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Identify ONE way the excerpt shows that England aimed to claim land in the lands Cabot might find.",
        earns: "Identifies a feature of the grant that shows a claim of land, such as setting up the king's banners.",
        yes: ["Cabot may set up the English king's banners and ensigns in every village, town, or island he finds.", "The grant covers lands unknown to all Christians, which lets the crown claim them first."],
        no: ["Cabot was a citizen of Venice (does not show a claim).", "Cabot would sail east, west, and north (a direction, not a claim)."],
        example: "The patent lets Cabot set up the king's banners and ensigns in every village, town, castle, or island he finds, which marks the land as claimed for England.",
        notExample: "Cabot was from Venice." },
      { id: "t13-q1b", skill: "u1", type: "fr", set: "t13-s4", part: "SAQ 1", sub: "b", topic: "1.3",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE way the excerpt shows a difference between how England and how Spain financed early voyages.",
        earns: "Explains that Cabot was to pay the costs himself, while Spain's monarchs paid for Columbus's voyage.",
        yes: ["The patent says the voyages are \"vpon their owne proper costs and charges,\" so Cabot paid, while Ferdinand and Isabella paid for Columbus's ships.", "England gave Cabot permission and a claim but not money, while Spain's crown supplied vessels and men."],
        no: ["Both countries wanted to find new lands (a similarity).", "The patent gives Cabot the right to sail east, west, and north (a permission, not financing)."],
        example: "The patent says Cabot sails at his own costs and charges, so England gave permission but not money. Spain's monarchs, by contrast, supplied vessels and men for Columbus in 1492.",
        notExample: "England wanted to find new lands as Spain did." },
      { id: "t13-q1c", skill: "u1", type: "fr", set: "t13-s4", part: "SAQ 1", sub: "c", topic: "1.3",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE reason England did not found a lasting colony in North America between Cabot's voyage and 1585.",
        earns: "Explains a specific reason England lacked lasting colonies in this period.",
        yes: ["Cabot found no gold or spices, so the English crown and merchants saw little profit in settlement.", "England's kings spent their attention and money on wars and religious struggles at home, such as Henry VIII's break with Rome.", "Spain and Portugal held the strongest claims and the richest lands, which left England little to gain by challenging them."],
        no: ["England was a small country (no link to colonies).", "Cabot came from Venice (not a reason)."],
        example: "Cabot's voyage found fish but no gold or spices, so English merchants and the crown saw little profit in paying for settlements. Henry VIII also turned attention to religious and political conflicts at home.",
        notExample: "England sent no ships to the Americas." },
    ] },
  ],
};
