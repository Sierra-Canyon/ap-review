// AP U.S. History, Unit 1 topic quiz 1.4: Columbian Exchange, Spanish Exploration, and Conquest.
import { maps } from "../apush/maps.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u1", type: "mcq", set, topic: "1.4", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t14-s1": {
    id: "t14-s1", name: "Davanzati on gold from the Indies, 1588", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "And when all the Gold in those Countries shall be transported into ours, (which must quickly happen, if we continue those rich Navigations begun Anno 1534, and then returning with less than a Million of Gold, the Spoils of Cucco and K. Atabalipa, but now bring from 16 to 18 Millions at a time, which has rais'd the Price of things one third, a sign that we have more Gold) I say, that when all the Gold in the Indies is brought into Europe, because then it will become a Drug, we must either find out something more rare to make Money of, or else return to the old way of bartering." },
      { cite: "Bernardo Davanzati, A Discourse Upon Coins, spoken in the Florentine Academy in 1588, translated by John Toland (London, 1696), as published by the Avalon Project, Yale Law School. \"Cucco\" is Cuzco and \"K. Atabalipa\" is the Inca ruler Atahualpa. In the 1600s, a \"drug\" meant a commodity so common it sold for little.", url: "https://avalon.law.yale.edu/16th_century/coins.asp", kind: "primary" },
    ] }],
  },
  "t14-s2": {
    id: "t14-s2", name: "Cortés's march to Tenochtitlan, 1519", intro: "Use the map below to answer the questions that follow.", label: "Map",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f1-cortes"], caption: "The route of Hernán Cortés from Cuba to Tenochtitlan, 1519 (routes approximate)" },
      { cite: "Map drawn for this review from Natural Earth land outlines (public domain). Places, dates, and routes checked against Encyclopaedia Britannica, \"Hernán Cortés\"; The Mariners' Museum, Ages of Exploration, \"Hernando Cortés\"; Encyclopedia.com, \"Hernán Cortés\"; and the University of South Florida Educational Technology Clearinghouse, \"Cortes in Mexico, 1519.\"", kind: "map" },
    ] }],
  },
  "t14-s3": {
    id: "t14-s3", name: "Pizarro and the Inca Empire", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1532 Francisco Pizarro led about 170 Spaniards into the Inca Empire, the largest state in the Americas, which stretched along the Andes. The empire had just come through a civil war between two sons of the late ruler, and an epidemic that may have been smallpox had spread south and killed many people, including that ruler. At Cajamarca, Pizarro's men captured the Inca ruler Atahualpa in a surprise attack. The Spanish demanded a huge ransom in gold and silver and then executed him in 1533. With Atahualpa gone, and with the help of Native peoples who resented Inca rule, the Spanish took the capital of Cuzco later that year." },
      PRACTICE,
    ] }],
  },
  "t14-s4": {
    id: "t14-s4", name: "Moctezuma receiving Cortés, a print of 1907", intro: "Use the image below to answer all parts of the question that follows.", label: "Image",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u1-montezuma-receiving-cortez.jpg", alt: "A gray-toned photogravure of a grand outdoor court. On the right, under a cloth canopy, the Mexica (Aztec) ruler Moctezuma sits on a raised throne wearing a huge feathered headdress shaped like a sunburst, surrounded by richly dressed nobles, attendants, and guards holding tall standards. Bowls, flowers, and fine rugs lie on the steps before him as gifts. On the left, Hernán Cortés, in armor and a plumed hat, sits on a dark horse at the foot of the steps, with Spanish soldiers in helmets behind him and a few men kneeling with chests and goods. Palm trees, a white column, and a snow-capped volcano rise in the background. A handwritten title is below.",
        caption: "A print published in 1907 from a painting by Maurice Lalau, imagining the November 1519 meeting of the Mexica ruler Moctezuma II and the Spanish conquistador Hernán Cortés at Tenochtitlan.",
        credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-58839", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2018756664/" },
      { cite: "\"Montezuma receiving Ferdinand Cortez,\" photogravure after a painting by Maurice Lalau, published 1907. Library of Congress.", url: "https://www.loc.gov/item/2018756664/", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t14", name: "Topic 1.4 Quiz: Columbian Exchange, Spanish Exploration, and Conquest", group: "Unit 1: 1491 to 1607", items: [
      mcq("t14-m01", "t14-s1", "easy", "Causation",
        "The rise in prices that Davanzati describes was most directly caused by",
        ["more gold shipped from the Americas to Europe", "a drop in the number of European merchants after 1534", "a Spanish law that fixed the price of goods at one third higher", "the end of all trade between Europe and Asia by 1534"],
        ["Correct. Davanzati links the shipments of 16 to 18 million at a time to a rise of one third in prices, a sign of more gold in circulation.", "He says nothing of fewer merchants, and the rise comes from more gold, not fewer traders.", "The passage describes a market effect, not a law fixing prices.", "The passage does not mention Asian trade, and shipments from the Indies were what he discussed."]),
      mcq("t14-m02", "t14-s1", "moderate", null,
        "When Davanzati writes that gold \"will become a Drug,\" he means that gold will",
        ["lose value because it will be so plentiful", "be banned by the Church as a harmful substance", "be used mainly as a medicine for sick Europeans", "be too rare for use as money in Europe"],
        ["Correct. The footnote explains that a \"drug\" was a commodity so common it sold for little, and he says Europe would then need something rarer to use as money.", "No ban is mentioned, and the word here describes an oversupplied good.", "He is discussing money, not medicine.", "He argues the opposite, that it would be too common."]),
      mcq("t14-m03", "t14-s1", "difficult", "Causation",
        "Which long-term effect of the flow of American gold and silver into Spain best fits Davanzati's warning?",
        ["Prices rose across Spain, and the crown still fell into debt from its wars", "Prices fell in Spain, and the crown paid off its debts by 1600", "Spain became Europe's leading maker of goods and stopped importing them", "Spain's rulers ended taxes because treasure from the Americas paid for everything"],
        ["Correct. Treasure from the Americas raised prices in Spain, and Philip II and his successors still defaulted on their debts, as in 1557, 1575, and 1596.", "This reverses the effect. Prices rose, and the crown was in debt.", "Spain imported many goods, and its manufacturing did not lead Europe.", "Spanish kings kept collecting heavy taxes, partly to pay for wars."]),
      mcq("t14-m04", "t14-s2", "easy", null,
        "Which statement about Cortés's route in 1519 is supported by the map?",
        ["He went from the Gulf coast inland to the Mexica capital", "He marched from the Pacific coast across Mexico to Tenochtitlan", "He reached Tenochtitlan entirely by sea after leaving Cuba", "He avoided all other towns on the way to the capital"],
        ["Correct. The route runs from Veracruz on the Gulf coast through Tlaxcala and Cholula to Tenochtitlan in the Valley of Mexico.", "The map shows the Gulf side of Mexico, not the Pacific.", "Tenochtitlan lies inland, so he went the last stretch on foot.", "The route passes Tlaxcala and Cholula, so he did not avoid other towns."]),
      mcq("t14-m05", "t14-s2", "moderate", "Causation",
        "Which fact about the towns on the route best helps explain how Cortés reached the capital?",
        ["Tlaxcalans, who resented Mexica rule, joined his army", "Cholula was a Spanish colony that supplied him with soldiers", "Tlaxcala was the Mexica capital, which he captured first", "The towns on the route surrendered because they had the same religion"],
        ["Correct. The Tlaxcalans, enemies of the Mexica, became allies and gave Cortés thousands of warriors.", "Cholula was a Native city, and no Spanish colony existed there in 1519.", "Tenochtitlan was the Mexica capital, not Tlaxcala.", "The towns did not share the Spanish religion, which the Spanish demanded they accept."]),
      mcq("t14-m06", "t14-s2", "easy", "Causation",
        "The fall of Tenochtitlan in 1521 most directly allowed Spain to",
        ["build the colonial capital, Mexico City, on the site", "end its claims to Hispaniola and Cuba after the victory", "trade peacefully with an unconquered Mexica Empire", "gain a coastal trading post but no control over Native land"],
        ["Correct. Spain built Mexico City over the ruins of Tenochtitlan and made it the center of New Spain.", "Spain kept its Caribbean claims and used them as a base for further conquest.", "The Mexica Empire was conquered, not left free to trade.", "Spain took control of land and Native labor, not only a post."]),
      mcq("t14-m07", "t14-s3", "easy", "Causation",
        "Which factor does the passage identify as helping the Spanish conquest of the Inca Empire?",
        ["A civil war and an epidemic had weakened the empire", "A large Spanish army of twenty thousand trained soldiers", "A treaty with the Inca ruler that gave Spain the gold of the Andes", "Inca rulers who welcomed the Spanish as allies against rivals"],
        ["Correct. The passage says the empire had just come through a civil war and an epidemic that killed many, including the ruler.", "The passage says Pizarro led about 170 Spaniards.", "The Spanish captured Atahualpa, demanded a ransom, and executed him, so there was no treaty.", "The Inca ruler was captured by surprise attack, not welcomed as an ally."]),
      mcq("t14-m08", "t14-s3", "moderate", "Comparison",
        "Which similarity between Pizarro's conquest of the Inca and Cortés's conquest of the Mexica is accurate?",
        ["Both seized a ruler and won help from Native enemies of the empire", "Both used large armies sent directly from Spain", "Both were helped by treaties with the ruling emperors", "Both ended with Spain sharing power with the Native rulers"],
        ["Correct. Cortés took Moctezuma captive and used Tlaxcalan allies, and Pizarro captured Atahualpa and used Native peoples who resented Inca rule.", "Both led small forces, and reinforcements came mostly from the Americas.", "Neither empire made a treaty giving the Spanish control.", "Both conquests ended with Spanish rule over the Native rulers' lands."]),
      { id: "t14-q1a", skill: "u1", type: "fr", set: "t14-s4", part: "SAQ 1", sub: "a", topic: "1.4",
        lead: "Use the image below to answer all parts of the question that follows.",
        prompt: "Identify ONE way the print shows the wealth or power of the Mexica Empire.",
        earns: "Identifies a detail of the scene that shows Mexica wealth or power.",
        yes: ["Moctezuma sits on a raised throne under a canopy, wearing a large feathered headdress.", "He is surrounded by nobles, attendants, and guards with standards.", "Gifts such as bowls, flowers, and fine rugs lie on the steps before him."],
        no: ["Cortés rides a horse (shows Spanish, not Mexica, power).", "There is a volcano in the background (scenery, not wealth or power)."],
        example: "The print shows Moctezuma on a raised throne under a canopy, wearing a huge feathered headdress and surrounded by nobles and guards, which shows his rank and the power of the empire.",
        notExample: "Cortés wears armor and sits on a horse." },
      { id: "t14-q1b", skill: "u1", type: "fr", set: "t14-s4", part: "SAQ 1", sub: "b", topic: "1.4",
        lead: "Use the image below to answer all parts of the question that follows.",
        prompt: "Explain ONE way the date and place where the print was made limit its value as evidence of the meeting in 1519.",
        earns: "Explains that the print was made about four hundred years later, in Europe, by someone who was not there.",
        yes: ["It was published in 1907, nearly four hundred years after the event, so the artist relied on imagination rather than eyewitness knowledge.", "It was made from a French painting for European viewers, so it may show a romantic European view that leaves out the violence that followed."],
        no: ["It is a print (no limit explained).", "It shows a meeting between Moctezuma and Cortés (describes content)."],
        example: "The print was published in 1907, almost four hundred years after the meeting, from a painting by a French artist who was not there. It is a European view that shows a grand, orderly scene and leaves out the violence that soon followed.",
        notExample: "The print shows Moctezuma and Cortés meeting." },
      { id: "t14-q1c", skill: "u1", type: "fr", set: "t14-s4", part: "SAQ 1", sub: "c", topic: "1.4",
        lead: "Use the image below to answer all parts of the question that follows.",
        prompt: "Explain ONE factor, not shown in the print, that helped a small Spanish force defeat the Mexica Empire by 1521.",
        earns: "Explains a factor such as Native allies, smallpox, or Spanish weapons, with a link to the Spanish victory.",
        yes: ["Native peoples such as the Tlaxcalans, who resented Mexica rule, joined Cortés and supplied thousands of warriors.", "A smallpox epidemic in 1520 killed many Mexica, including a ruler, and weakened the defense of Tenochtitlan.", "Spanish steel weapons, armor, and horses gave an edge in some battles."],
        no: ["Cortés was a brave leader (does not name a specific factor).", "The Mexica had gold (shown in the print and does not explain the defeat)."],
        example: "A smallpox epidemic spread through Tenochtitlan in 1520 and killed many Mexica, including their ruler. This weakened the city's defense, so Cortés and his Native allies could take it in 1521.",
        notExample: "Cortés rode a horse into the city." },
    ] },
  ],
};
