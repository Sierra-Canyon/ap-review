// AP U.S. History, Unit 7 topic quiz 7.2: Imperialism: Debates.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.2", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t72-s1": {
    id: "t72-s1", name: "Putting His Foot Down, Puck, 1899", intro: "Use the image below to answer the questions that follow.", label: "Image",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u7-putting-his-foot-down.jpg", alt: "A color cartoon. A large map labeled Map of China lies spread on the ground. Uncle Sam, tall and calm in a military coat, striped trousers, and boots, stands in the middle of the map with one booted foot planted on it, a sword at his side, holding a paper marked Trade Treaty with China. Around the edges of the map, figures in national costume kneel with huge scissors or shears, ready to cut off pieces: a German officer in a spiked helmet, a stout John Bull for Britain, a Russian officer in a tall fur hat, a French officer in red trousers, and another European officer. In the background a small Japanese figure sharpens his scissors on a grindstone. A Chinese-style building stands on a hill. The caption has Uncle Sam telling the others they may cut up the map as much as they like but he is there to stay.",
        caption: "A Puck centerfold by J. S. Pughe, August 1899, published as European powers and Japan carved China into spheres of influence and shortly before Secretary of State John Hay sent his first Open Door notes.",
        credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-28534", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2012647332/" },
      { cite: "J. S. Pughe, \"Putting his foot down,\" Puck, vol. 46, no. 1172, August 23, 1899, centerfold. Library of Congress.", url: "https://www.loc.gov/item/2012647332/", kind: "primary" },
    ] }],
  },
  "t72-s2": {
    id: "t72-s2", name: "Beveridge in the Senate, 1900", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "It is elemental. It is racial. God has not been preparing the English-speaking and Teutonic peoples for a thousand years for nothing but vain and idle self-contemplation and self-admiration. No! He has made us the master organizers of the world to establish system where chaos reigns. ... He has made us adepts in government that we may administer government among savage and senile peoples. ... This is the divine mission of America, and it holds for us all the profit, all the glory, all the happiness possible to man. We are trustees of the world's progress, guardians of its righteous peace." },
      { cite: "Albert J. Beveridge, Republican senator from Indiana, maiden speech in the U.S. Senate on the Philippines, January 9, 1900, as published on Wikisource. The speech defends empire with claims of racial superiority.", url: "https://en.wikisource.org/wiki/Albert_J._Beveridge%27s_maiden_speech", kind: "primary" },
    ] }],
  },
  "t72-s3": {
    id: "t72-s3", name: "Twain on the Blessings of Civilization, 1901", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The Blessings-of-Civilization Trust, wisely and cautiously administered, is a Daisy. There is more money in it, more territory, more sovereignty, and other kinds of emolument, than there is in any other game that is played. But Christendom has been playing it badly of late years, and must certainly suffer by it, in my opinion. She has been so eager to get every stake that appeared on the green cloth, that the People who Sit in Darkness have noticed it ... and have begun to show alarm. They have become suspicious of the Blessings of Civilization." },
      { cite: "Mark Twain, \"To the Person Sitting in Darkness,\" North American Review, February 1901, as published on Wikisource.", url: "https://en.wikisource.org/wiki/To_the_Person_Sitting_in_Darkness", kind: "primary" },
    ] }],
  },
  "t72-s4": {
    id: "t72-s4", name: "Why the United States built an overseas empire: two interpretations", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "American expansion overseas after 1890 grew out of the economy. Factories and farms were producing more than Americans could buy, and the depression of the 1890s convinced many business leaders and officials that foreign markets were the cure. Naval bases, a canal, and colonies were the means to reach customers in Asia and Latin America. Ideas about duty and race mattered, but mostly as justifications for policies that economic interests had already shaped." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "American expansion overseas was driven chiefly by ideas and by fear of rivals. Many Americans believed their country had a mission to spread Christianity and civilization, and the belief grew stronger as the frontier closed at home. Naval strategists warned that the great powers were seizing territory, and that a nation without bases and a strong fleet would be left behind. Profit mattered, but the push for empire came from national pride and strategic worry as much as from trade." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t72", name: "Topic 7.2 Quiz: Imperialism: Debates", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t72-m01", "t72-s1", "easy", "Causation", "The cartoon most directly anticipated which policy?",
          ["The Open Door notes, which asked the powers to keep China's trade open to all", "The Roosevelt Corollary, which claimed a right to police the Caribbean", "The Platt Amendment, which limited Cuba's independence after the war", "The Monroe Doctrine, which warned Europe away from the Americas"],
          ["Correct. In 1899 and 1900 Secretary of State John Hay sent the Open Door notes asking the powers to keep trade in China open to every nation.", "The Roosevelt Corollary (1904) concerned the Caribbean, not China.", "The Platt Amendment (1901) set terms for Cuba and has no link to China.", "The Monroe Doctrine (1823) concerned the Western Hemisphere, not Asia."]),
        mcq("t72-m02", "t72-s1", "moderate", "Causation", "Which economic motive best explains the American stand shown in the cartoon?",
          ["A search for foreign markets for American farm and factory goods", "A plan to settle large numbers of American farmers in northern China", "A need for raw cotton that only Chinese farms could supply to mills", "A wish to end the American tariff on goods shipped from China"],
          ["Correct. Many business leaders and officials believed that American overproduction needed outlets in Asia, so they wanted China open to all traders.", "No plan of that kind existed; the United States sought trade with China, not settlement.", "The United States grew most of the world's cotton and did not depend on China for it.", "The question in 1899 was access to Chinese markets, not the tariff on Chinese goods."]),
        mcq("t72-m03", "t72-s1", "difficult", "Comparison", "Which statement best compares the cartoon's image of the United States with American actions in 1899?",
          ["It shows restraint in China while the nation fought to hold the Philippines.", "Both the cartoon and the government rejected the use of force overseas.", "The cartoon criticizes the United States for joining in carving up China.", "Both the cartoon and the government favored American colonies on the Chinese coast."],
          ["Correct. The cartoon praises a firm but peaceful American stand, while in 1899 the United States was fighting Filipino forces in the Philippine-American War.", "The government used force in the Philippines in 1899, so it did not reject force overseas.", "The cartoon approves of the American stance and sets Uncle Sam apart from the carvers.", "The United States wanted open trade in China and took no colony on its coast."]),
        mcq("t72-m04", "t72-s2", "easy", null, "Beveridge's argument is best described as",
          ["a defense of empire as America's divine mission and a source of profit.", "a warning that empire would endanger republican government.", "a request to keep the Philippines independent under the Teller Amendment.", "a call to avoid all quarrels with the European powers."],
          ["Correct. Beveridge says God made Americans the world's \"master organizers\" and that empire brings \"profit\" and \"glory.\"", "That is the anti-imperialist view, which Beveridge rejects.", "The Teller Amendment (1898) concerned Cuba, and Beveridge supports keeping the Philippines.", "Beveridge urges an active world role, not isolation."]),
        mcq("t72-m05", "t72-s2", "moderate", "Continuity and Change", "Which earlier idea is most similar to the view in the excerpt?",
          ["Manifest Destiny, the belief that expansion was a God-given mission", "Popular sovereignty, the belief that settlers should decide on slavery", "The Farewell Address, which urged neutrality in foreign quarrels", "The Monroe Doctrine, which warned Europe against new colonies"],
          ["Correct. Like Manifest Destiny in the 1840s, Beveridge presents expansion as the nation's divine mission and its right.", "Popular sovereignty (1850s) was a way of settling slavery in the territories.", "Washington's Farewell Address (1796) urged staying out of European affairs, the opposite of Beveridge's call.", "The Monroe Doctrine (1823) opposed European colonies in the Americas and did not claim a divine mission."]),
        mcq("t72-m06", "t72-s2", "moderate", "Comparison", "Which argument would a critic of the excerpt most likely make?",
          ["Ruling other peoples without their consent contradicts the Declaration of Independence.", "The nation needs overseas colonies to absorb its surplus farm and factory goods.", "Missionaries should go to the Philippines to uplift and Christianize its people.", "The Navy needs Pacific coaling stations to protect the growing American trade."],
          ["Correct. Members of the Anti-Imperialist League argued that governing the Filipinos without their consent betrayed the Declaration's principles.", "This is an argument for empire, made by business leaders and expansionists.", "This is an argument for empire, made by supporters such as President McKinley.", "This is a strategic argument for empire, made by supporters of Alfred Thayer Mahan."]),
        mcq("t72-m07", "t72-s3", "difficult", "Comparison", "Which statement best reflects Twain's point of view about the \"Blessings of Civilization\"?",
          ["They served as a cover that hid the profit motive of imperial powers.", "They were sincerely offered and gladly welcomed by the peoples of Asia.", "They were an idea used mainly by anti-imperialists to attack business.", "They were opposed by the businesses that profited most from empire."],
          ["Correct. Twain jokes that the \"Trust\" brings \"money,\" \"territory,\" and \"sovereignty\" to the powers, and he says the peoples have grown suspicious of it.", "Twain says the \"People who Sit in Darkness\" have grown suspicious, not welcoming.", "Twain is the anti-imperialist, and he treats the phrase as the imperialists' own selling point.", "Twain says the powers pursue the game for money, so the business interests were its beneficiaries."]),
        mcq("t72-m08", "t72-s3", "difficult", "Causation", "Twain wrote the essay most directly in response to",
          ["recent Western uses of force in places such as China and the Philippines.", "the passage of the Teller Amendment by Congress in the spring of 1898 before the war.", "the signing of the Hay-Bunau-Varilla Treaty over the Panama Canal Zone in 1903.", "the Roosevelt Corollary to the Monroe Doctrine, announced in the annual message of 1904."],
          ["Correct. Twain wrote in early 1901, as Western powers used troops in China during the Boxer crisis and the United States fought in the Philippines.", "The Teller Amendment (1898) was a pledge about Cuba and not a recent use of force.", "The Panama Canal treaty came in 1903, two years after the essay.", "The Roosevelt Corollary came in 1904, after the essay."]),
        { id: "t72-q1a", skill: "u7", type: "fr", set: "t72-s4", part: "SAQ 1", sub: "a", topic: "7.2",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of why the United States acquired overseas territory in the 1890s.",
          earns: "Describes a difference: Passage 1 stresses economic motives and the search for markets, and Passage 2 stresses ideas, mission, and strategic rivalry.",
          yes: ["Passage 1 says the main cause was the need for foreign markets, while Passage 2 says it was a sense of mission and national pride.", "Passage 1 treats ideas about duty as justifications, while Passage 2 treats strategy and fear of rivals as a main cause."],
          no: ["Both passages discuss the 1890s and overseas territory (a similarity).", "Passage 1 is about markets (names only one side)."],
          example: "Passage 1 argues that the need for foreign markets for American goods was the main cause of empire, and that ideas of duty merely justified it. Passage 2 argues that a belief in an American mission and fear of falling behind other powers were the main causes.", notExample: "Both passages say that the United States took territory overseas." },
        { id: "t72-q1b", skill: "u7", type: "fr", set: "t72-s4", part: "SAQ 1", sub: "b", topic: "7.2",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE historical event or development between 1890 and 1900 that supports the interpretation in Passage 1.",
          earns: "Explains an event or development that fits the economic interpretation, such as the Panic of 1893, the Open Door notes of 1899 and 1900, or the push to annex Hawaii for its sugar trade.",
          yes: ["The Panic of 1893 and the depression that followed convinced many business leaders that foreign markets were needed for American goods.", "Hay's Open Door notes (1899 and 1900) tried to keep the China market open to American traders."],
          no: ["The United States fought Spain in 1898 (a fact that does not tie to markets).", "Businesses wanted money (too vague to be evidence)."],
          example: "The Panic of 1893 began a severe depression with factory closings, and many business leaders argued that selling surplus goods abroad was the cure. That belief supports Passage 1's claim that economic need drove expansion.", notExample: "The United States won the war against Spain." },
        { id: "t72-q1c", skill: "u7", type: "fr", set: "t72-s4", part: "SAQ 1", sub: "c", topic: "7.2",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE historical event or development between 1890 and 1900 that supports the interpretation in Passage 2.",
          earns: "Explains an event or development that fits the ideas and strategy interpretation, such as Mahan's The Influence of Sea Power upon History (1890), the census report that the frontier had closed, or missionary and racial-mission arguments for taking the Philippines.",
          yes: ["Alfred Thayer Mahan's 1890 book argued that a strong navy and overseas bases were needed to compete with other great powers.", "A visitor recalled that President McKinley said he decided to keep the Philippines partly to uplift and Christianize the Filipinos, which shows the influence of ideas of mission."],
          no: ["Americans bought more goods in the 1890s (no tie to ideas or strategy).", "The Spanish-American War happened (names an event with no link to Passage 2)."],
          example: "Alfred Thayer Mahan's 1890 book argued that great powers needed a strong navy and overseas bases. Navy planners and expansionists used it to push for naval stations and a fleet, which supports Passage 2's claim about strategic worry.", notExample: "Business owners wanted new markets in Asia." },
      ] },
  ],
};
