// AP U.S. History, Unit 4 topic quiz 4.4: America on the World Stage.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic: "4.4", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t44-s1": {
    id: "t44-s1", name: "A boxing match, or another bloody nose for John Bull, 1813", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u4-boxing-match-john-bull.jpg", alt: "A hand-colored cartoon of two men boxing on a beach. At left, King George III, heavy, in a crown and red coat, staggers back with a black eye while blood pours from his nose into a pool on the sand; his speech balloon begs \"Brother Jonathan\" to stop before he falls from loss of blood. At right, President James Madison, slim, in a plain black suit, steps forward with fists raised; his balloon boasts that America is an \"Enterprising Nation\" ready to meet Britain with equal force any day. Two sailing ships fight on the sea behind them.", caption: "A cartoon by William Charles, published in Philadelphia in 1813 after the American brig Enterprise captured the British brig Boxer off the coast of Maine during the War of 1812.", credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-10754", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2002708982/" },
      { cite: "William Charles, \"A boxing match, or another bloody nose for John Bull,\" etching, hand colored, 1813. Library of Congress.", url: "https://www.loc.gov/item/2002708982/", kind: "primary" },
    ] }],
  },
  "t44-s2": {
    id: "t44-s2", name: "The Convention of 1818", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "It is agreed, that any Country that may be claimed by either Party on the North West Coast of America, Westward of the Stony Mountains, shall, together with it's Harbours, Bays, and Creeks, and the Navigation of all Rivers within the same, be free and open, for the term of ten Years from the date of the Signature of the present Convention, to the Vessels, Citizens, and Subjects of the Two Powers: it being well understood, that this Agreement is not to be construed to the Prejudice of any Claim, which either of the Two High Contracting Parties may have to any part of the said Country ..." },
      { cite: "Convention of 1818 between the United States and Great Britain, Article III, October 20, 1818. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/19th_century/conv1818.asp", kind: "primary" },
    ] }],
  },
  "t44-s3": {
    id: "t44-s3", name: "The Adams-Onis Treaty, 1819", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "His Catholic Majesty cedes to the United States, in full property and sovereignty, all the territories which belong to him, situated to the eastward of the Mississippi, known by the name of East and West Florida. ... [Article III] The boundary-line between the two countries, west of the Mississippi, shall begin on the Gulph of Mexico, at the mouth of the river Sabine, in the sea, continuing north, ... and thence, by that parallel of latitude, to the South Sea. ... The two high contracting parties agree to cede and renounce all their rights, claims, and pretensions to the territories described by the said line ..." },
      { cite: "Treaty of Amity, Settlement, and Limits between the United States of America and His Catholic Majesty (Adams-Onis Treaty), Articles II and III, February 22, 1819. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/19th_century/sp1819.asp", kind: "primary" },
    ] }],
  },
  "t44-s4": {
    id: "t44-s4", name: "Why the United States went to war in 1812", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The War of 1812 was fought over American rights at sea. Britain seized American ships that traded with France and forced thousands of sailors into the Royal Navy, and the attack on the Chesapeake in 1807 showed that the young American navy could not stop it. When President Madison asked Congress for war in June 1812, he listed these insults to the nation's commerce and honor. For most supporters of the war, the question was whether the United States would be treated as a fully independent nation." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The leading cause of the war was a hunger for land. Western settlers and their representatives, known as War Hawks, wanted to end British support for Native resistance on the frontier, and many expected to add Canada to the United States. Some Southerners also hoped to seize Spanish Florida. The votes for war came mostly from the South and West, while New England, which suffered most from British trade rules, opposed it. Expansion, not ocean trade, best explains who wanted the war." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t44", name: "Topic 4.4 Quiz: America on the World Stage", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t44-m01", "t44-s1", "easy", "Causation",
          "Which issue was one cause of the war shown in the cartoon?",
          ["British seizure of sailors and limits on trade", "The XYZ Affair and the French demand for bribes", "The Louisiana Purchase and the doubling of the nation", "The Monroe Doctrine and a ban on new colonies"],
          ["Correct. Britain's impressment of sailors and its trade restrictions angered Americans and led Congress to declare war in June 1812.", "The XYZ Affair of 1797 and 1798 led to the Quasi-War with France, not to the war with Britain.", "The Louisiana Purchase of 1803 was a purchase from France and did not cause war with Britain.", "The Monroe Doctrine was announced in 1823, ten years after this cartoon."]),
        mcq("t44-m02", "t44-s1", "moderate", "Sourcing",
          "The cartoonist most likely made this image in order to",
          ["build support for the war by celebrating naval victories", "urge the government to end the war by negotiation", "protest the war on behalf of New England merchants", "show sympathy for the British king and his navy"],
          ["Correct. The picture shows Madison as the stronger fighter and the British king as beaten, which celebrates American naval success, such as the capture of the Boxer by the Enterprise, and encourages support for the war.", "The cartoon mocks Britain and does not call for peace talks.", "New England merchants mostly opposed the war, and the cartoon takes the side of the war's supporters.", "The king is shown as bloodied and begging, which treats him with ridicule."]),
        mcq("t44-m03", "t44-s1", "moderate", "Causation",
          "Which was a long-term effect of the war on the United States?",
          ["A rise in national pride and support for a tariff and a bank", "The gain of Canada from Britain in the peace treaty", "A British treaty ending impressment and trade limits", "The creation of a Native buffer state in the Northwest"],
          ["Correct. After the war, a wave of nationalism led to the Tariff of 1816, the Second Bank, and calls for roads and canals, as leaders sought economic independence from Britain.", "The Treaty of Ghent restored prewar boundaries, and the United States did not gain Canada.", "The Treaty of Ghent did not mention impressment, which ended after the Napoleonic wars.", "Britain proposed a Native buffer state during negotiations, but the treaty did not create one."]),
        mcq("t44-m04", "t44-s2", "easy", null,
          "Article III of the convention most directly concerns which region?",
          ["The Oregon Country", "East and West Florida", "Texas and New Mexico", "The Louisiana Territory"],
          ["Correct. The \"North West Coast of America\" west of the Rocky Mountains was the Oregon Country, claimed by both Britain and the United States.", "Florida was a Spanish territory in 1818 and was ceded to the United States in 1819.", "Texas belonged to Spain and then Mexico in 1818, and it was not part of this agreement.", "The Louisiana Territory had belonged to the United States since 1803."]),
        mcq("t44-m05", "t44-s2", "moderate", "Continuity and Change",
          "Which later agreement settled the question left open by this article?",
          ["The Oregon Treaty of 1846 with Britain", "The Webster-Ashburton Treaty of 1842", "The Adams-Onis Treaty of 1819", "The Treaty of Guadalupe Hidalgo of 1848"],
          ["Correct. In 1846 Britain and the United States divided the Oregon Country along the 49th parallel, ending joint occupation.", "The Webster-Ashburton Treaty fixed the boundary between Maine and Canada and did not decide Oregon.", "The Adams-Onis Treaty of 1819 was made with Spain and set the Spanish boundary at 42 degrees north, not the British one.", "The Treaty of Guadalupe Hidalgo ended the war with Mexico and was made with Mexico, not Britain."]),
        mcq("t44-m06", "t44-s3", "easy", null,
          "What did the United States gain in the part of the treaty quoted in the first paragraph?",
          ["Spanish East and West Florida", "The Gulf coast of Texas", "The Spanish island of Cuba", "The port city of New Orleans"],
          ["Correct. Article II ceded East and West Florida, which gave the United States the whole Gulf coast east of the Mississippi.", "The treaty set Texas on the Spanish side of the line.", "The treaty said nothing about Cuba, which stayed Spanish.", "New Orleans had been American since the Louisiana Purchase."]),
        mcq("t44-m07", "t44-s3", "difficult", "Causation",
          "Which development most directly pressured Spain to sign the treaty?",
          ["Jackson's invasion of Spanish Florida in 1818", "The announcement of the Monroe Doctrine in 1823", "The Panic of 1819 and the fall in cotton prices", "Mexico's winning of independence from Spain in 1821"],
          ["Correct. Jackson's raids against the Seminole and his seizure of Spanish posts in 1818 showed that Spain could not control Florida, so Spain agreed to sell it.", "The Monroe Doctrine came four years after the treaty was signed.", "The Panic of 1819 began after the treaty was signed and did not push Spain to sign.", "Mexican independence came two years after the treaty was signed."]),
        mcq("t44-m08", "t44-s3", "moderate", null,
          "Why is this agreement often called the Transcontinental Treaty?",
          ["Its boundary line ran across the continent to the Pacific", "It created a railroad route across the whole continent", "It joined the Atlantic and Pacific oceans by a canal", "It ended Spanish rule in Mexico and Central America"],
          ["Correct. The line in Article III ran to the \"South Sea,\" the Pacific, which gave the United States a recognized claim from coast to coast.", "No railroad was built under this treaty, and railroads did not cross the continent until 1869.", "No canal was part of this agreement.", "Spain remained in control of Mexico until 1821, and the treaty did not end its rule."]),
        { id: "t44-q1a", skill: "u4", type: "fr", set: "t44-s4", part: "SAQ 1", sub: "a", topic: "4.4",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of the causes of the War of 1812.",
          earns: "Describes a difference: Passage 1 says the war was mainly about maritime rights and national honor, and Passage 2 says it was mainly about expansion and land.",
          yes: ["Passage 1 argues that the war was fought over British treatment of American ships and sailors, while Passage 2 argues that it was fought to gain land in Canada, Florida, and the West.", "Passage 1 stresses national honor and commerce, while Passage 2 stresses frontier settlers' desire for land and an end to Native resistance."],
          no: ["Both passages discuss the War of 1812 (a similarity, not a difference).", "Passage 2 mentions New England (does not state a difference between the interpretations)."],
          example: "Passage 1 argues that the main cause of the war was British interference with American trade and sailors, which threatened the nation's independence. Passage 2 argues that the main cause was a desire for land, because Western and Southern leaders wanted Canada and Florida and an end to British support for Native resistance.",
          notExample: "Both historians say that Madison asked for war." },
        { id: "t44-q1b", skill: "u4", type: "fr", set: "t44-s4", part: "SAQ 1", sub: "b", topic: "4.4",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1805 to 1815, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
          earns: "Names specific evidence about British or French interference with American commerce and explains how it supports the claim that maritime rights caused the war.",
          yes: ["Britain's Orders in Council of 1807 required neutral ships to stop at British ports, which restricted American trade and supports the view that the war was about commerce.", "Jefferson's Embargo Act of 1807 was a response to British and French seizures of American ships, which shows that maritime rights were the central dispute before the war.", "The Non-Intercourse Act of 1809 tried to pressure Britain and France to respect American shipping, which shows the long search for a peaceful answer to the trade dispute."],
          no: ["Americans were angry at Britain (too general).", "The Boston Tea Party was about taxes (outside the dates)."],
          example: "Britain's Orders in Council of 1807 required neutral ships to stop at British ports and pay duties. American merchants saw this as an attack on their right to trade freely, which supports Passage 1's claim that the war was about rights at sea.",
          notExample: "Britain and America had fought a war in 1776." },
        { id: "t44-q1c", skill: "u4", type: "fr", set: "t44-s4", part: "SAQ 1", sub: "c", topic: "4.4",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1805 to 1815, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
          earns: "Names specific evidence about frontier conflict or the desire for new territory and explains how it supports the claim that expansion caused the war.",
          yes: ["Tecumseh's alliance of Native nations and the clash at Tippecanoe in 1811 convinced many Westerners that Britain was arming Native resistance, which supports the claim that frontier security drove the war.", "Henry Clay and John C. Calhoun, as leaders of the War Hawks, spoke of conquering Canada, which supports the idea that land was a goal.", "American invasions of Canada in 1812 and 1813 show that the war was also meant to gain territory."],
          no: ["Some people wanted land (too general).", "The Louisiana Purchase doubled the country in 1803 (outside the dates and not about the war)."],
          example: "At the Battle of Tippecanoe in 1811, Indiana's governor William Henry Harrison fought followers of Tecumseh and the Prophet. Westerners blamed British aid for Native resistance, which supports Passage 2's claim that settlers wanted the war to secure the frontier.",
          notExample: "The war ended with the Treaty of Ghent in 1814." },
      ] },
  ],
};
