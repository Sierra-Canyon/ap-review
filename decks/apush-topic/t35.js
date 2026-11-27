// AP U.S. History, Unit 3 topic quiz 3.5: The American Revolution.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.5", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t35-s4", part: "SAQ 1", sub, topic: "3.5", lead: "Use the passages below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });

export const sets = {
  "t35-s1": {
    id: "t35-s1", name: "The British lion and four powers, 1782", intro: "Use the image below to answer the questions that follow.", label: "Image",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u3-british-lion-engaging-four-powers.jpg", alt: "An etched cartoon of animals facing off on open ground. On the right, a large British lion stands with one paw raised and says, \"You shall all have an old English drubbing to make you quiet.\" Facing him on the left are four animals with speech balloons: a spaniel for Spain says it will have Gibraltar; a rooster for France says it will take the lion's title and be called King of France; a long coiled rattlesnake for America says, \"I will have America and be independent\"; and a small pug dog for Holland says it will be \"Jack of all sides\" as it has always been. A short printed verse at lower right calls the others curs and says the lion will beat them all.",
        caption: "A British cartoon published in London in June 1782, months after the British defeat at Yorktown, when Britain was at war with the United States, France, Spain, and the Netherlands at once.",
        credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-75234", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2004673480/" },
      { cite: "Unsigned etching, The British lion engaging four powers, published by J. Barrow, London, June 14, 1782. Library of Congress.", url: "https://www.loc.gov/item/2004673480/", kind: "primary" },
    ] }],
  },
  "t35-s2": {
    id: "t35-s2", name: "Lord Dunmore's Proclamation, 1775", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "... I do in Virtue of the Power and Authority to ME given, by His Majesty, determine to execute Martial Law, ... I do require every Person capable of bearing Arms, to resort to His Majesty's STANDARD, or be looked upon as Traitors to His Majesty's Crown and Government ... And I do hereby further declare all indented Servants, Negroes, or others, (appertaining to Rebels,) free that are able and willing to bear Arms, they joining His Majesty's Troops as soon as may be, for the more speedily reducing this Colony to a proper Sense of their Duty, to His Majesty's Crown and Dignity." },
      { cite: "John Murray, Earl of Dunmore, royal governor of Virginia, Proclamation, November 7, 1775 (text from the Library of Congress copy). Wikisource.", url: "https://en.wikisource.org/wiki/Dunmore%27s_Proclamation", kind: "primary" },
    ] }],
  },
  "t35-s3": {
    id: "t35-s3", name: "Loyalists", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Historians estimate that between 15 and 20 percent of white colonists remained loyal to Britain during the Revolution. Loyalists included royal officials, Anglican clergy, and merchants with strong ties to Britain, and also farmers in places such as the Hudson Valley and the Carolina backcountry. Many enslaved people and some Native nations also sided with Britain, hoping to gain freedom or to protect their lands. Patriots seized Loyalist property, and tens of thousands of Loyalists left the United States for Canada, Britain, and the West Indies." },
      PRACTICE,
    ] }],
  },
  "t35-s4": {
    id: "t35-s4", name: "Why did the Americans win?", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Many historians argue that the American victory depended on help from France. After the American win at Saratoga in 1777, France joined the war, and its money, weapons, and soldiers kept the Continental Army in the field. The French fleet also forced Britain to fight in the West Indies and at sea. Without the French navy off the Chesapeake in 1781, Washington and Rochambeau could not have trapped Cornwallis at Yorktown." },
        PRACTICE ] },
      { title: "Passage 2", blocks: [
        { p: "Other historians stress American strengths and British weaknesses. Britain had to supply an army across the Atlantic and could not hold the countryside even where it won battles. Washington avoided a decisive defeat and kept his army together, and in the South, Nathanael Greene and local militia wore down British forces. Because Americans could keep fighting, Britain had to conquer a whole continent to win." },
        PRACTICE ] },
    ],
  },
};

export default {
  forms: [
    { id: "t35", name: "Topic 3.5 Quiz: The American Revolution", group: "Unit 3: 1754 to 1800", items: [
      mcq("t35-m01", "t35-s1", "easy", undefined, "The cartoon most clearly shows that by 1782 the war had",
        ["become a wider war against several European powers", "ended in a clear British victory over the colonies", "become a civil war between Patriots and Loyalists alone", "been limited to fighting around New England and Canada"],
        ["Correct. The lion faces animals standing for America, France, Spain, and Holland, which shows that Britain was at war with several powers at once.", "The cartoon is a boast, but the war had gone badly for Britain, including the loss at Yorktown in 1781.", "The cartoon shows foreign powers, not a conflict among colonists alone.", "The war had spread far beyond New England by 1782, and the animals stand for other nations."]),
      mcq("t35-m02", "t35-s1", "moderate", "Causation", "Which earlier event most directly led France to join the war against Britain?",
        ["The American victory at Saratoga in 1777", "The costly British victory at Bunker Hill in 1775", "The British surrender at Yorktown in 1781", "The destruction of tea at Boston in 1773"],
        ["Correct. Saratoga showed that the Americans could win, and France signed a treaty of alliance with them in 1778.", "Bunker Hill was a costly British victory in 1775, and France did not join afterward.", "Yorktown came three years after the alliance.", "The Tea Party was in 1773 and began the crisis with Britain, but not France's entry."]),
      mcq("t35-m03", "t35-s1", "difficult", "Comparison", "Which statement best describes how the British artist's point of view shapes the cartoon?",
        ["It admits a wider war but shows Britain still confident of winning", "It argues that Britain should recognize American independence at once", "It blames the Netherlands for starting the rebellion in America", "It shows Britain as weak, beaten, and ready to surrender"],
        ["Correct. The lion promises to beat all four enemies, which shows confidence even as the cartoon admits the war had widened.", "The lion says he will beat the American snake, so the cartoon does not call for recognizing independence.", "The Netherlands joined the war late and is shown as playing both sides, not as the cause.", "The lion is the largest figure and says he will win."]),
      mcq("t35-m04", "t35-s2", "easy", undefined, "Dunmore's main purpose in issuing the proclamation was to",
        ["recruit servants and enslaved people owned by rebels", "end slavery throughout the colony of Virginia", "make peace with the Continental Congress at once", "punish Loyalists who refused to take up arms"],
        ["Correct. The proclamation offered freedom to servants and enslaved people owned by rebels if they would join British troops.", "It freed only those who belonged to rebels and joined the British.", "The proclamation declared martial law and called rebels traitors.", "The proclamation threatened rebels, not Loyalists."]),
      mcq("t35-m05", "t35-s2", "moderate", "Causation", "Which effect did the proclamation most directly have in Virginia?",
        ["It drove many white Virginians toward the patriot cause", "It freed every enslaved person in the colony of Virginia", "It led the Virginia assembly to abolish slavery at once", "It convinced most Virginians to return to royal rule"],
        ["Correct. Many white Virginians feared an uprising of the enslaved and turned against the British.", "It freed only those who reached British lines and were able to bear arms.", "The assembly did not end slavery in response.", "The proclamation hardened Virginia's resistance."]),
      mcq("t35-m06", "t35-s2", "moderate", "Continuity and Change", "Which later development is most similar to the offer in the proclamation?",
        ["Union enlistment of Black soldiers in the Civil War", "The Missouri Compromise limiting slavery in new states", "The Fugitive Slave Act requiring return of runaways", "The Louisiana Purchase doubling the nation's size"],
        ["Correct. Both used the promise of freedom to bring enslaved people into a war effort.", "The Missouri Compromise dealt with slavery in new states and not with military service.", "The Fugitive Slave Act required the return of people who had escaped slavery.", "The Louisiana Purchase was a land deal."]),
      mcq("t35-m07", "t35-s3", "easy", undefined, "According to the passage, which colonists were most likely to remain loyal to Britain?",
        ["Royal officials, clergy, and merchants tied to Britain", "Small farmers in the towns of rural New England", "Delegates serving in the Second Continental Congress", "Printers who published pamphlets against British taxes"],
        ["Correct. The passage lists officials, clergy, and merchants with strong ties to Britain.", "The passage names the Hudson Valley and the Carolina backcountry, not New England towns.", "The members of the Continental Congress led the rebellion.", "Printers of pamphlets against taxes supported the patriot cause."]),
      mcq("t35-m08", "t35-s3", "moderate", "Comparison", "A historian could best use the passage to argue that the Revolution was in part",
        ["partly a civil war among the colonists", "a united uprising of all the colonists", "a war fought only between Britain and France", "a conflict decided by Native alliances alone"],
        ["Correct. The passage shows that many colonists, enslaved people, and Native nations sided with Britain.", "The passage shows that many colonists were not united in the cause.", "The passage is about people in the colonies, not a war between Britain and France.", "The passage mentions Native nations but gives no sign that they alone decided the war."]),
      fr("t35-q1a", "a", "Describe ONE major difference between the two historians' interpretations of why the Americans won.", "A difference: Passage 1 stresses French help, while Passage 2 stresses American strengths and British weaknesses.", ["Passage 1 says the victory depended on France, while Passage 2 says it came from American persistence and British problems.", "Passage 1 stresses outside help, and Passage 2 stresses the war's conditions in America."], ["Both passages discuss Yorktown (only Passage 1 does).", "Both passages say Britain lost the war (a similarity)."], "Passage 1 argues that France's money, soldiers, and fleet made American victory possible, while Passage 2 argues that Americans won by keeping their army together and wearing down a British army that was far from home.", "Passage 1 and Passage 2 are about the war."),
      fr("t35-q1b", "b", "Explain ONE specific historical development from 1775 to 1783 that supports the interpretation in Passage 1.", "A development, with how it shows the importance of French help.", ["The Treaty of Alliance of 1778 brought French money, supplies, and soldiers into the war.", "The French fleet under de Grasse blocked the Chesapeake in 1781, which trapped Cornwallis at Yorktown.", "French and Spanish entry made Britain fight a global war and spread its forces thin."], ["Washington crossing the Delaware (supports Passage 2).", "The Declaration of Independence (not French help)."], "In 1781 the French fleet under de Grasse kept British ships from rescuing Cornwallis at Yorktown, and French and American troops forced his surrender, which led to the end of the war.", "France helped the Americans."),
      fr("t35-q1c", "c", "Explain ONE specific historical development from 1775 to 1783 that supports the interpretation in Passage 2.", "A development, with how it shows American strengths or British weaknesses.", ["Washington's army survived defeats in 1776 and won at Trenton and Princeton, which kept the war going.", "Nathanael Greene's campaign in the Carolinas in 1780 and 1781 wore down Cornwallis's army.", "The patriot victory at Kings Mountain in 1780 showed militia could defeat Loyalist and British forces in the South."], ["The French fleet blocked the Chesapeake (supports Passage 1).", "The Revolution began at Lexington and Concord (not explained)."], "Nathanael Greene avoided a decisive defeat in the Carolinas in 1781 while his forces wore down Cornwallis, and this weakened the British before Yorktown.", "Washington was the general."),
    ] },
  ],
};
