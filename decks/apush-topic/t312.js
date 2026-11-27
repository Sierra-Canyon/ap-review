// AP U.S. History Unit 3 topic quiz 3.12: Movement in the Early Republic (1754 to 1800).
import { maps } from "../apush/maps.js";
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.12", difficulty, reasoning, question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t312-s3", part: "SAQ 2", sub, topic: "3.12", lead: "Use the excerpt below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });

export const sets = {
  "t312-s1": { id: "t312-s1", name: "The southern boundary and the Mississippi, 1795", intro: "Use the map below to answer the questions that follow.", label: "Map",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f3b-pinckney"], caption: "The southern boundary of the United States set at 31 degrees north latitude by Pinckney's Treaty, 1795, between the Mississippi River and the Chattahoochee River (present-day state lines shown)" },
      { cite: "Map drawn for this review from Natural Earth land outlines and U.S. Census Bureau state boundaries (public domain). The boundary and New Orleans checked against Office of the Historian, U.S. Department of State, \"Pinckney's Treaty, 1795,\" and Encyclopaedia Britannica, \"Pinckney's Treaty.\"", kind: "map" },
    ] }] },
  "t312-s2": { id: "t312-s2", name: "The Northwest Ordinance, Article 3, 1787", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Religion, morality, and knowledge, being necessary to good government and the happiness of mankind, schools and the means of education shall forever be encouraged. The utmost good faith shall always be observed towards the Indians; their lands and property shall never be taken from them without their consent; and, in their property, rights, and liberty, they shall never be invaded or disturbed, unless in just and lawful wars authorized by Congress; but laws founded in justice and humanity, shall from time to time be made for preventing wrongs being done to them, and for preserving peace and friendship with them." },
      { cite: "Northwest Ordinance (An Ordinance for the Government of the Territory of the United States, Northwest of the River Ohio), July 13, 1787, Article 3. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/nworder.asp", kind: "primary" },
    ] }] },
  "t312-s3": { id: "t312-s3", name: "The Northwest Ordinance, Article 5, 1787", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "There shall be formed in the said territory, not less than three nor more than five States; ... And, whenever any of the said States shall have sixty thousand free inhabitants therein, such State shall be admitted, by its delegates, into the Congress of the United States, on an equal footing with the original States in all respects whatever, and shall be at liberty to form a permanent constitution and State government: Provided, the constitution and government so to be formed, shall be republican, and in conformity to the principles contained in these articles ..." },
      { cite: "Northwest Ordinance (An Ordinance for the Government of the Territory of the United States, Northwest of the River Ohio), July 13, 1787, Article 5 (first and last parts). Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/nworder.asp", kind: "primary" },
    ] }] },
};

export default {
  forms: [
    { id: "t312", name: "Topic 3.12 Quiz: Movement in the Early Republic", group: "Unit 3: 1754 to 1800", items: [
      mcq("t312-m01", "t312-s1", "easy", undefined, "Which feature on the map best explains why farmers west of the Appalachians cared about the treaty?",
        ["The Mississippi River led to New Orleans and a market for crops", "The 31st parallel marked the northern border with Canada", "The Gulf of Mexico gave direct access to Atlantic trade routes", "The Chattahoochee River marked the end of the frontier"],
        ["Correct. Western farmers shipped grain, tobacco, and pork down the Mississippi, and the treaty let Americans use the river and store goods at New Orleans.", "The Canadian border lies far to the north of the 31st parallel.", "The Gulf did not give western farmers an outlet without passing New Orleans.", "The Chattahoochee is a river in the Southeast and did not mark the frontier."]),
      mcq("t312-m02", "t312-s1", "moderate", undefined, "The line drawn on the map most directly",
        ["fixed the southern border of the United States with Spain's colonies", "divided free states from slave states in the western lands", "ended the dispute with Great Britain over the northwest forts", "separated Native nations' lands from lands open to settlers"],
        ["Correct. Pinckney's Treaty fixed the southern boundary of the United States at 31 degrees north, with Spanish Florida to the south.", "The line is not a boundary over slavery; the Missouri Compromise of 1820 was a later example of such a line.", "The northwest forts were handled in Jay's Treaty of 1794, with Great Britain.", "Boundaries with Native nations were set by separate treaties such as the one signed at Greenville in 1795."]),
      mcq("t312-m03", "t312-s1", "difficult", "Causation", "Which factor most directly explains why Spain agreed to the treaty in 1795?",
        ["Spain feared an American alliance with Britain while weak in its war with France", "Spain had been defeated by the United States in a war over the Mississippi", "Spain had already agreed to give Louisiana back to Napoleon Bonaparte's France", "Spain wanted to open every one of its colonies to American merchants"],
        ["Correct. Spain had suffered defeats in the war against revolutionary France, and after Jay's Treaty it feared an Anglo-American understanding that could threaten its colonies.", "Spain and the United States fought no war over the river.", "Spain's agreement to return Louisiana to France came in 1800, after the treaty.", "The treaty opened only limited trade, and Spain kept most of its colonial ports closed to foreign merchants."]),
      mcq("t312-m04", "t312-s1", "difficult", "Causation", "The importance of New Orleans on the map most directly helps explain which later development?",
        ["The Louisiana Purchase of 1803", "The Missouri Compromise of 1820", "The Texas annexation of 1845", "The Webster-Ashburton Treaty of 1842"],
        ["Correct. Fear that France would control New Orleans led Jefferson to seek the city in 1803, and Napoleon offered all of Louisiana.", "The Missouri Compromise concerned slavery in the territories and statehood for Missouri.", "Texas was annexed after a revolt against Mexico and had no direct tie to access to the Mississippi.", "The 1842 treaty settled the Maine boundary with Britain."]),
      mcq("t312-m05", "t312-s2", "easy", undefined, "The excerpt most directly shows that the Confederation Congress believed that",
        ["good government required schools and fair dealing with Native peoples", "Native nations should be removed from all lands north of the Ohio", "public schools should be paid for by taxes on Native lands", "each new state should be required to adopt an official state church"],
        ["Correct. The article promises that schools will be encouraged and that good faith will be observed toward Native peoples.", "The article promises that Native lands will not be taken without consent.", "The article says nothing about taxes on Native lands.", "It names religion with morality and knowledge but sets up no state church."]),
      mcq("t312-m06", "t312-s2", "moderate", "Continuity and Change", "Which development in the early 1790s most clearly showed the limits of the promise about Native land?",
        ["Settlers kept pressing onto Native land north of the Ohio, causing war", "The federal government barred all settlement north of the Ohio River", "Native nations in the Ohio country voluntarily gave up their land", "Britain gave up its forts in the Northwest Territory without a struggle"],
        ["Correct. Settlers pressed into the Ohio country, and Native nations fought the army of Harmar, St. Clair, and Wayne until Fallen Timbers in 1794.", "The government encouraged and sold land to settlers there.", "Native nations resisted in battle and did not give up land voluntarily.", "Britain kept its forts until Jay's Treaty, and its presence helped fuel Native resistance."]),
      mcq("t312-m07", "t312-s2", "moderate", "Comparison", "The Land Ordinance of 1785 also reflected concern for education. Which provision of that law was most consistent with Article 3?",
        ["Reserving one section in each township to support public schools", "Selling western land only to Revolutionary War veterans", "Giving the land of each township to the state government", "Requiring every buyer of township land to help build a church"],
        ["Correct. The 1785 law set aside lot 16 of every township to support public schools.", "The law sold land at public sale to anyone, and veterans received land in other ways.", "The law surveyed and sold land for the national government, which needed the revenue.", "The law had no requirement about churches."]),
      mcq("t312-m08", "t312-s2", "easy", "Continuity and Change", "Which later action most clearly broke with the promise that Native land would never be taken without consent?",
        ["The Indian Removal Act of 1830", "The Royal Proclamation of 1763", "The Louisiana Purchase of 1803", "The Land Ordinance of 1785"],
        ["Correct. The Removal Act led to the forced relocation of Native nations from the Southeast, often under treaties signed under pressure.", "The Proclamation of 1763 came earlier and reserved lands west of the Appalachians for Native nations.", "The Louisiana Purchase transferred France's claim, not Native land, and did not itself break the promise.", "The 1785 law organized the sale of land that had been obtained by treaty."]),
      fr("t312-q1a", "a", "Describe ONE way the provision in Article 5 treated settlers differently from how Britain had governed the American colonies.",
        "Describes how new states would be equal to the original states, rather than subordinate to a distant government.",
        ["New states would join the Union on an equal footing with the original states, while the colonies had been subordinate to Britain.", "Settlers could form their own state government once they reached sixty thousand free inhabitants."],
        ["The Ordinance banned slavery (not in the excerpt).", "The territory was in the West (not a difference in governing)."],
        "Article 5 promised that new states would join the Union on an equal footing with the original states, while the American colonies had been governed as subordinate parts of the British Empire.", "Settlers were governed differently."),
      fr("t312-q1b", "b", "Explain ONE way the Northwest Ordinance addressed a problem facing the national government in the 1780s.",
        "Explains how the Ordinance solved a problem of the Confederation, such as the unsettled status of western lands.",
        ["States had competing claims to western lands, and the Ordinance gave Congress a plan to govern the land the states had ceded.", "The Confederation needed a way to bring settlers into the Union without making them subjects of the states, and the Ordinance set steps toward statehood.", "Congress needed income, and organized territories made it easier to sell land to settlers."],
        ["Congress could not tax (the Ordinance did not solve that).", "Shays' Rebellion (not addressed)."],
        "States had ceded western land to Congress, and the Ordinance gave a clear process for governing that land and admitting new states, which answered the question of how the Confederation would manage the West.", "The Confederation had problems."),
      fr("t312-q1c", "c", "Explain ONE way the admission of new states under this provision affected national politics between 1787 and 1850.",
        "Explains an effect of admitting new states as equals, such as shifting the balance of power in Congress or the debate over slavery.",
        ["New states added senators and representatives, so the balance between free and slave states became a central issue in disputes such as the Missouri Compromise.", "Equal status for new states meant the West gained growing influence in Congress and in presidential elections."],
        ["The Civil War began in 1861 (not an explained effect).", "Settlers moved west (not an effect on politics)."],
        "Because each new state received two senators, the admission of states from the Northwest and later territories made the balance between free and slave states a central political issue, as in the Missouri Compromise of 1820.", "More states joined."),
    ] },
  ],
};
