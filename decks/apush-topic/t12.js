// AP U.S. History, Unit 1 topic quiz 1.2: Native American Societies Before European Contact.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u1", type: "mcq", set, topic: "1.2", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t12-s1": {
    id: "t12-s1", name: "Timucua planting, an engraving of 1591", intro: "Use the image below to answer the questions that follow.", label: "Image",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u1-timucua-planting.jpg", alt: "A black-and-white engraving of a wide plowed field in rows. In the foreground and middle, Timucua men, bare except for small loincloths and with their hair tied in knots on top of their heads, swing long-handled hoes to break up the soil into mounds. On the left, women with very long hair and skirts of hanging moss carry shallow baskets and drop seeds into neat rows of holes in the ground. A basket of seeds sits at the bottom of the picture. The bodies are drawn in a muscular, classical European style, and the hoes have broad metal-looking blades. The plate number 21 appears at the bottom.",
        caption: "An engraving published in Frankfurt in 1591 by Theodor de Bry, based on a watercolor by Jacques Le Moyne, a French artist who lived among the Timucua people of northeastern Florida in 1564 and 1565; it shows Timucua men and women planting maize or beans.",
        credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-02937", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2001695741/" },
      { cite: "Theodor de Bry, after Jacques Le Moyne de Morgues, \"[Florida Indians planting seeds of beans or maize],\" engraving, plate 21 of Brevis narratio, Frankfurt, 1591. Library of Congress.", url: "https://www.loc.gov/item/2001695741/", kind: "primary" },
    ] }],
  },
  "t12-s2": {
    id: "t12-s2", name: "The Haudenosaunee league", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Before Europeans arrived, five nations of the Northeast Woodlands, the Mohawk, Oneida, Onondaga, Cayuga, and Seneca, formed a league known as the Haudenosaunee, or Iroquois Confederacy. Historians do not agree on its date, but the league existed before sustained European contact. Its Great Law of Peace set rules for settling disputes among the nations, and each nation sent chiefs to a council that met at Onondaga. Clan mothers, the senior women of each clan, chose the chiefs and could remove them. The people lived in villages of longhouses and grew maize, beans, and squash, crops tended mostly by women. The league kept the peace among its members, but it did not make them one state, since each nation managed its own affairs." },
      PRACTICE,
    ] }],
  },
  "t12-s3": {
    id: "t12-s3", name: "Native peoples of California", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "California was home to some of the densest populations north of Mexico, with estimates of several hundred thousand people and dozens of languages. Most California peoples did not farm. They gathered acorns, which they ground and leached to remove the bitter taste, and they also fished, hunted, and traded shell beads and other goods. Many groups burned the underbrush on purpose, which encouraged the growth of food plants and made hunting easier. Historians point to California as evidence that large, stable populations did not always depend on agriculture." },
      PRACTICE,
    ] }],
  },
  "t12-s4": {
    id: "t12-s4", name: "Coronado's army meets the Querechos, 1541", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "After ten days more they came to some settlements of people who lived like Arabs and who are called Querechos in that region. They had seen the cows [bison] for two days. These folks live in tents made of the tanned skins of the cows. They travel around near the cows, killing them for food. They did nothing unusual when they saw our army, except to come out of their tents to look at us, ... That they were very intelligent is evident from the fact that although they conversed by means of signs they made themselves understood so well that there was no need of an interpreter. ... These folks started off from here next day with a lot of dogs which dragged their possessions." },
      { cite: "Pedro de Castañeda, Narrative of the Expedition of Coronado (written in the 1560s), chapter 19, translated by George Parker Winship, in Frederick W. Hodge, ed., Spanish Explorers in the Southern United States, 1528 to 1543 (New York: Scribner's, 1907). Project Gutenberg eBook #42841.", url: "https://mirror.fi.ossplanet.net/gutenberg/4/2/8/4/42841/42841-0.txt", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t12", name: "Topic 1.2 Quiz: Native American Societies Before European Contact", group: "Unit 1: 1491 to 1607", items: [
      mcq("t12-m01", "t12-s1", "easy", null,
        "Which statement about Timucua society is best supported by the image?",
        ["Farming was shared, with men and women doing different work", "Hunting was the only source of food for most of the Timucua people", "Timucua farmers had borrowed their methods from French colonists", "Timucua women were barred from any work in the fields"],
        ["Correct. Men break the soil with hoes while women drop seeds into rows, which shows settled farming with divided work.", "The picture shows field crops, not hunting, and the caption says the people planted maize or beans.", "The Timucua farmed long before the French arrived in 1564, and the image does not show colonists teaching them.", "The women are planting seeds in the field, so they were not kept out of farm work."]),
      mcq("t12-m02", "t12-s1", "moderate", null,
        "Which fact most limits the image as evidence of how the Timucua actually dressed and worked?",
        ["The engraver had never seen Florida and worked decades after Le Moyne's visit to Florida", "Le Moyne lived among the Timucua for only a few days in 1564, so he saw little", "The Timucua themselves made the engraving to show their own farming methods", "The picture was printed in France in order to hide the success of Native farms"],
        ["Correct. De Bry published it in Frankfurt in 1591 and drew bodies and tools in a European style, so details may not match what Le Moyne saw in 1564 and 1565.", "Le Moyne lived in Florida for about a year, so the problem is not a few days.", "The caption says a European printer made it, not the Timucua.", "The engraving was printed in Frankfurt, not France, and it praises Native farming rather than hiding it."]),
      mcq("t12-m03", "t12-s1", "difficult", "Causation",
        "Why would a European publisher in 1591 want to show Native farmers in this way?",
        ["To suggest that Florida had fertile land and skilled farmers and could attract colonists", "To prove that Native farmers had learned all of their skills from Spain", "To argue that Florida's soil was too poor for European settlement", "To record how Timucua farmers paid taxes to a European monarch"],
        ["Correct. A picture of neat rows and skilled workers told readers that Florida could support a colony, which fit publishers' interest in encouraging settlement.", "The image gives no sign of Spanish teaching, and Native farming in the Southeast predated contact.", "The picture shows rich, productive fields, which would argue the opposite.", "The scene shows planting and says nothing about taxes or European monarchs."]),
      mcq("t12-m04", "t12-s2", "easy", null,
        "What does the passage show about political life among the Haudenosaunee?",
        ["Nations joined a league with a shared council at Onondaga but ran their own affairs", "One king ruled all five nations of the league from a capital at Onondaga", "The nations formed a league only after Dutch traders arrived in the 1600s", "Each village acted alone and had no way to settle disputes with others"],
        ["Correct. The Great Law set rules for disputes and sent chiefs to a council at Onondaga, while each nation managed its own affairs.", "The passage describes a council of chiefs, not a king.", "The passage says the league existed before sustained European contact.", "The Great Law gave the nations a way to settle disputes."]),
      mcq("t12-m05", "t12-s2", "moderate", null,
        "Which statement about women among the Haudenosaunee is supported by the passage?",
        ["Women held political influence by choosing and removing chiefs", "Women were barred from any role in the council or in choosing chiefs", "Women chose the chiefs but did no farm work in the fields at all", "Women served as the only chiefs of all five nations of the league"],
        ["Correct. Clan mothers chose the chiefs and could remove them, which gave women real power over the council.", "Women could not sit as chiefs, but they shaped the council through the clan mothers.", "The passage says women tended the crops, so they did work in the fields.", "The passage says chiefs were chosen by clan mothers, not that all chiefs were women."]),
      mcq("t12-m06", "t12-s2", "difficult", "Comparison",
        "Which comparison between the Haudenosaunee league and Spain in 1491 is most accurate?",
        ["The league joined equal nations under a council, while Spain was ruled by a king and queen", "The league was ruled by a single king, while Spain was ruled by a council of nations", "The league let women choose leaders, while Spain's queen had no power", "The league was a military empire, while Spain was a league of equal towns"],
        ["Correct. The league's council of chiefs from each nation differed from the Spanish monarchy of Ferdinand and Isabella.", "This reverses the two. The league had a council, and Spain had kings and queens.", "Isabella ruled Castile as queen, so she had great power.", "The league was a peace arrangement among nations, not a conquering empire, and Spain was a monarchy, not a league of towns."]),
      mcq("t12-m07", "t12-s3", "easy", null,
        "Which conclusion is best supported by the passage?",
        ["Some large populations lived by managing wild plants and animals", "Only farming peoples could support large populations in North America", "California peoples depended on trade with Mexico for all their food", "California peoples had no contact with their neighbors"],
        ["Correct. The passage describes acorn gathering, fishing, hunting, and controlled burns supporting several hundred thousand people.", "The passage says large populations did not always depend on agriculture.", "The passage says people gathered, fished, and hunted for their own food.", "The passage says California peoples traded shell beads and other goods."]),
      mcq("t12-m08", "t12-s3", "moderate", "Comparison",
        "How did the peoples described in the passage differ most from the farming peoples of the Mississippi Valley?",
        ["They fed many people by managing wild plants and game, not by planting maize", "They fed large populations by trading for most of their maize with peoples in Mexico", "They lived in small bands, since the land of California could not support many people", "They built their economy on herding domestic animals such as sheep and cattle"],
        ["Correct. California peoples used acorns, game, fish, and burning to support dense populations, while Mississippian towns relied on maize.", "The passage says nothing about trading for maize from Mexico.", "The passage says populations were among the densest north of Mexico.", "Native peoples north of Mexico had no herds of domestic cattle or sheep before 1492."]),
      { id: "t12-q1a", skill: "u1", type: "fr", set: "t12-s4", part: "SAQ 1", sub: "a", topic: "1.2",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Identify ONE way that the people in the excerpt had adapted to their environment.",
        earns: "Identifies a feature of the way of life that is tied to the Plains and its bison.",
        yes: ["They followed the bison herds across the plains.", "They lived in tents made of tanned hides, which they could carry.", "They used dogs to drag their possessions when they moved."],
        no: ["They were intelligent (a trait, not an adaptation to the environment).", "They talked with the Spanish by signs (communication, not environment)."],
        example: "The Querechos lived in tents of tanned bison skins and traveled near the herds to hunt, which let them move camp to follow their food.",
        notExample: "They used signs to talk with the Spanish." },
      { id: "t12-q1b", skill: "u1", type: "fr", set: "t12-s4", part: "SAQ 1", sub: "b", topic: "1.2",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Describe ONE way that the author's position as a member of a Spanish expedition may limit the usefulness of the excerpt as evidence about Native life.",
        earns: "Describes a limit that comes from the author being an outsider and member of the expedition.",
        yes: ["He was an outsider who could talk with them only by signs, so he may have misunderstood them.", "He wrote years after the expedition, so he may have forgotten or changed details.", "He compares them to \"Arabs,\" which shows he judged them by European ideas."],
        no: ["The document is old (age alone is not a limit).", "He was Spanish (no explanation of how this affects the evidence)."],
        example: "Castañeda was an outsider on a military expedition looking for wealth, and he compares the Querechos to Arabs, so he may have described them through European ideas and missed how they saw their own lives.",
        notExample: "Castañeda lived a long time ago." },
      { id: "t12-q1c", skill: "u1", type: "fr", set: "t12-s4", part: "SAQ 1", sub: "c", topic: "1.2",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE difference between the way of life described in the excerpt and the way of life of Pueblo peoples of the Southwest before 1540.",
        earns: "Explains a difference in mobility, housing, or food between bison-hunting Plains peoples and settled, farming Pueblo peoples.",
        yes: ["The Querechos moved with the herds and lived in portable tents, while Pueblo peoples lived in permanent towns of stone or adobe.", "The Querechos relied on hunting bison, while Pueblo peoples farmed maize, beans, and squash."],
        no: ["Both groups lived in North America (a similarity).", "The Pueblo were more intelligent (not supported and not a way of life)."],
        example: "The Querechos hunted bison and moved camp to follow the herds, living in tents of hides. Pueblo peoples farmed maize in the Southwest and lived in permanent towns of stone and adobe, so their way of life was settled.",
        notExample: "The Pueblo met the Spanish before the Querechos did." },
    ] },
  ],
};
