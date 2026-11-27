// AP U.S. History, Unit 4 topic quiz 4.1: Contextualizing the Period.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic: "4.1", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t41-s1": {
    id: "t41-s1", name: "A camp meeting, about 1829", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u4-camp-meeting.jpg", alt: "A lithograph of an outdoor religious revival in a forest clearing. At the back left, a preacher stands on a raised wooden platform with a roof, arms lifted, with other ministers beside him. In front of him a large crowd of men and women, mostly white and well dressed, fills the clearing. Many women kneel, sway, lift their arms, or lie fainting on the ground while others hold them up; men stand watching with hats on. Tall trees ring the scene, and dogs wander at the edges.", caption: "A Philadelphia lithograph of about 1829 showing a camp meeting, a multi-day outdoor revival.", credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ds-03095", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/96510018/" },
      { cite: "Alexander Rider, artist, and Hugh Bridport, lithographer, \"Camp-meeting,\" Philadelphia: Kennedy & Lucas Lithography, about 1829. Library of Congress.", url: "https://www.loc.gov/item/96510018/", kind: "primary" },
    ] }],
  },
  "t41-s2": {
    id: "t41-s2", name: "The Great Nation of Futurity, 1839", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "... our national birth was the beginning of a new history, the formation and progress of an untried political system, which separates us from the past and connects us with the future only; and so far as regards the entire development of the natural rights of man, in moral, political, and national life, we may confidently assume that our country is destined to be the great nation of futurity. ... We are the nation of human progress, and who will, what can, set limits to our onward march? Providence is with us, and no earthly power can." },
      { cite: "John L. O'Sullivan, \"The Great Nation of Futurity,\" The United States Magazine and Democratic Review, November 1839. Wikisource.", url: "https://en.wikisource.org/wiki/The_Great_Nation_of_Futurity", kind: "primary" },
    ] }],
  },
  "t41-s3": {
    id: "t41-s3", name: "Change and unequal gains, 1800 to 1848", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Historians who study the early republic often describe the decades from 1800 to 1848 as a time of fast change in how Americans made a living, voted, and worshiped. Cheaper transportation tied farmers to distant markets, and wage work in mills and workshops began to replace household production in the Northeast. At the same time, states dropped property requirements for white men to vote, parties organized mass campaigns, and revivals encouraged ordinary people to take charge of their own religious lives. Yet these changes did not reach everyone equally. Enslaved people, free Black Americans, most women, and Native nations saw their power shrink or stay the same even as white men's political rights grew." },
      PRACTICE,
    ] }],
  },
  "t41-s4": {
    id: "t41-s4", name: "National unity or sectionalism, 1815 to 1848", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "After the War of 1812, Americans increasingly thought of themselves as one people. Federal projects such as the National Road, the Second Bank of the United States, and a protective tariff were meant to knit distant regions together, and the Supreme Court under John Marshall upheld national power. Writers and painters celebrated American landscapes, heroes, and ideals. The decades from 1815 to 1848 were above all a time when a national identity took shape." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "Beneath the language of unity, the early republic was pulling apart. Northern manufacturing, Southern cotton and slavery, and Western farming developed in different directions, and each region wanted federal policy to serve its own interests. Debates over the tariff, internal improvements, and the spread of slavery into Missouri showed how often regional loyalties outweighed national ones. By the 1830s, South Carolina was ready to nullify a federal law. The era's main story is the growth of sectionalism." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t41", name: "Topic 4.1 Quiz: Contextualizing the Period", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t41-m01", "t41-s1", "easy", null,
          "The scene most directly illustrates which of the following developments?",
          ["The Second Great Awakening", "The First Great Awakening of the 1740s", "The Social Gospel movement of the 1890s", "The Enlightenment's rational religion"],
          ["Correct. Camp meetings, with their emotional crowds and open-air preaching, were a main form of revival during the Second Great Awakening, which spread through the early 1800s.", "The First Great Awakening came in the 1730s and 1740s, in the colonial period, not in the early 1800s.", "The Social Gospel was a late-1800s movement to apply Christian ethics to urban and industrial problems.", "Enlightenment religion stressed reason and calm worship, the opposite of the emotional gathering shown."]),
        mcq("t41-m02", "t41-s1", "moderate", "Causation",
          "Which development was most directly encouraged by the revivals' stress on personal conversion and moral responsibility?",
          ["The growth of temperance and antislavery societies", "The painting of the Hudson River landscape school", "The building of canals to link East and West", "The expansion of cotton planting into Alabama"],
          ["Correct. Revivals taught that individuals could choose to reform their lives and should work to end sin, which fed temperance, abolitionist, and other reform societies in the 1820s to 1840s.", "The Hudson River School grew from Romantic ideas about nature and national pride, not from revival preaching.", "Canals were built for trade and were financed by states and investors, not inspired by revival religion.", "Cotton planting spread because of the cotton gin and rising demand, not because of revivals."]),
        mcq("t41-m03", "t41-s2", "easy", null,
          "Which statement best summarizes the claim in the excerpt?",
          ["The nation's break with the past gives it a unique future", "The United States should adopt the governments of Europe as models", "The United States must limit its growth in order to avoid war", "The United States owes its success mainly to its colonial history"],
          ["Correct. O'Sullivan says the nation's birth began \"a new history\" separate from the past and that it is destined for greatness.", "The excerpt says the country has little connection with the history of other nations, so it does not urge copying Europe.", "The excerpt speaks of an \"onward march\" that no power can limit, not of limiting growth.", "The excerpt says the nation is separated from the past, so it does not credit colonial history."]),
        mcq("t41-m04", "t41-s2", "moderate", "Continuity and Change",
          "The outlook in the excerpt most directly supported which development of the 1840s?",
          ["Public backing for annexing Texas and claiming Oregon", "Widespread opposition to the Mexican War in 1846", "A turn toward isolation from the new Latin American republics", "A push to colonize freed slaves in West Africa"],
          ["Correct. O'Sullivan's boundless future was a forerunner of the Manifest Destiny argument used to defend annexing Texas (1845) and claiming all of Oregon.", "Many Whigs and antislavery Northerners criticized the Mexican War, but most Americans did not oppose it, and the excerpt does not argue against expansion.", "The excerpt looks outward to growth and progress, and in 1823 the Monroe Doctrine had already claimed an American role in the hemisphere.", "Colonization of freed slaves was a project of the American Colonization Society, which dated from 1817 and had no link to this outlook."]),
        mcq("t41-m05", "t41-s2", "difficult", null,
          "Which development in the period most clearly undercut the principle of equality that the excerpt celebrates?",
          ["The spread of slavery and the removal of Native nations", "The extension of voting rights to white men without property", "The founding of mass-circulation penny newspapers", "The building of the Erie Canal in New York"],
          ["Correct. The growth of slavery in the South and the forced removal of Native peoples under the Indian Removal Act of 1830 denied equal rights to large groups, a gap between the ideal and the practice.", "Dropping property tests widened the vote for white men, which fits the principle of equality, although it left out others.", "Penny newspapers made news cheap and spread political information, which is not a denial of equality.", "The Erie Canal, finished in 1825, was an economic project and had no effect on equality of rights."]),
        mcq("t41-m06", "t41-s3", "easy", null,
          "Which claim does the passage make about the period from 1800 to 1848?",
          ["Rapid change helped some groups far more than others", "Economic change slowed as political participation expanded", "Most Americans gained equal rights by the 1830s", "Religion declined as markets and parties grew"],
          ["Correct. The passage describes new markets, wider voting for white men, and revivals, and then says these changes did not reach everyone equally.", "The passage describes economic change speeding up through cheaper transportation and wage work, not slowing.", "The passage says enslaved people, free Black Americans, most women, and Native nations did not gain power.", "The passage says revivals encouraged ordinary people, so it does not describe religion declining."]),
        mcq("t41-m07", "t41-s3", "moderate", "Causation",
          "Which development best illustrates the passage's statement that wage work began to replace household production in the Northeast?",
          ["The hiring of young women in the textile mills of Lowell", "The spread of plantation slavery into Mississippi and Alabama", "The charter of the Second Bank of the United States", "The Missouri Compromise of 1820"],
          ["Correct. Mills at Lowell, Massachusetts, hired farm daughters for wages in the 1820s and 1830s, moving cloth making out of the home.", "Plantation slavery used enslaved labor, not wage work, and it expanded in the South, not the Northeast.", "The Bank was a financial institution chartered in 1816 and did not change how household goods were made.", "The Missouri Compromise settled the admission of Missouri and Maine and did not concern wage labor."]),
        mcq("t41-m08", "t41-s3", "moderate", null,
          "Which event of the period best supports the passage's point about Native nations?",
          ["The Indian Removal Act of 1830", "The Treaty of Greenville of 1795", "The founding of the Cherokee newspaper in 1828", "The Dawes Act of 1887"],
          ["Correct. The Indian Removal Act of 1830 led to the forced move of Southeastern nations west of the Mississippi, an example of Native power shrinking while white men's rights grew.", "The Treaty of Greenville was signed in 1795, before the period the passage describes.", "The Cherokee Phoenix showed Native adaptation and strength, so it does not show their power shrinking.", "The Dawes Act came in 1887, long after 1848."]),
        { id: "t41-q1a", skill: "u4", type: "fr", set: "t41-s4", part: "SAQ 1", sub: "a", topic: "4.1",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of the period from 1815 to 1848.",
          earns: "Describes a difference: Passage 1 says national identity and unity grew, and Passage 2 says regional differences and conflict grew.",
          yes: ["Passage 1 argues that Americans came to think of themselves as one nation, while Passage 2 argues that regional interests pulled the country apart.", "Passage 1 stresses national unity from federal projects and the Court, while Passage 2 stresses sectionalism over the tariff and slavery."],
          no: ["Both passages discuss the tariff (a similarity, not a difference).", "Passage 2 is about the South (names one region and does not state a contrast)."],
          example: "Passage 1 argues that the main story of 1815 to 1848 was the growth of a national identity, supported by federal projects and the Supreme Court. Passage 2 argues that the main story was sectionalism, because North, South, and West wanted different policies.",
          notExample: "Both historians write about the United States after the War of 1812." },
        { id: "t41-q1b", skill: "u4", type: "fr", set: "t41-s4", part: "SAQ 1", sub: "b", topic: "4.1",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1815 to 1848, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
          earns: "Names specific evidence of growing national identity from 1815 to 1848 and explains how it supports the claim.",
          yes: ["In 1823 the Monroe Doctrine spoke for the whole nation in warning European powers away from the Americas, which shows a shared national purpose in foreign policy.", "The Erie Canal, opened in 1825, linked the Great Lakes region to New York City, which tied regions into one national economy.", "The Adams-Onis Treaty of 1819 set a boundary running to the Pacific, which shows Americans thinking of one nation spanning the continent."],
          no: ["Americans were proud of their country (too general, with no specific evidence).", "The Revolution created the nation (outside the dates and does not support the claim)."],
          example: "The Monroe Doctrine of 1823 declared that the nation would resist new European colonies in the Americas. A policy announced for the entire country shows that Americans increasingly saw themselves as one people with shared interests, which supports Passage 1.",
          notExample: "George Washington was the first president and was widely admired." },
        { id: "t41-q1c", skill: "u4", type: "fr", set: "t41-s4", part: "SAQ 1", sub: "c", topic: "4.1",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1815 to 1848, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
          earns: "Names specific evidence of regional conflict from 1815 to 1848 and explains how it supports the claim.",
          yes: ["The gag rule of 1836 blocked antislavery petitions in the House, which shows Southern and Northern representatives clashing over slavery.", "The debate over annexing Texas and the Wilmot Proviso of 1846 divided Northern and Southern members of Congress over whether slavery would spread.", "Northern states passed personal liberty laws in the 1840s that limited cooperation with the capture of runaways, which put regions in conflict over slavery."],
          no: ["The North and South were different (too general).", "Southern states seceded in 1861 (outside the dates)."],
          example: "The Wilmot Proviso of 1846 would have banned slavery from any land taken from Mexico. Northern and Southern members of Congress voted along regional lines, which shows regional loyalties outweighing national ones, as Passage 2 argues.",
          notExample: "Slavery was a cruel system that harmed many people." },
      ] },
  ],
};
