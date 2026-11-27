// Topic 5.10 Quiz: Continuity and Change in the Industrial Age
// Sources: every stimulus this quiz uses, keyed by id. Written only for this quiz: no source or item here is in review or a unit assessment.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const ONE = "Use the source below to answer the questions that follow.";
const SAQ = "Use the passage below to answer all parts of the question that follows.";
const M = (n, set, reasoning, question, choices, why, difficulty) => ({ id: "t510-m0" + n, skill: "u5", type: "mcq", set, topic: "5.10", reasoning, question, choices, why, difficulty, answer: 0 });
const Q = (sub, prompt, earns, yes, no, example, notExample) => ({ id: "t510-q1" + sub, skill: "u5", type: "fr", set: "t510-s3", part: "SAQ 1", sub, topic: "5.10", lead: SAQ, prompt, earns, yes, no, example, notExample });

export const sets = {
  "t510-s1": {
    id: "t510-s1", name: "Okuma on fifty years of new Japan, 1908", intro: ONE,
    sources: [{ title: "Source", blocks: [
      { p: "We possess today a powerful army and navy, but it was after Western models that we laid their foundations by establishing a system of conscription in pursuance of the principle \"all our sons are soldiers,\" by promoting military education, and by encouraging the manufacture of arms and the art of shipbuilding. We have reorganized the systems of central and local administration, and effected reforms in the educational system of the empire. All this is nothing but the result of adopting the superior features of Western institutions." },
      { p: "... [The Japanese] have ever made a point of choosing the middle course in everything, and have aimed at being always well-balanced. We are conservative simultaneously with being progressive; we are aristocratic and at the same time democratic; we are individualistic while also being socialistic. In these respects we may be said to somewhat resemble the Anglo-Saxon race." },
      { cite: "Count Okuma Shigenobu, Japanese statesman and former prime minister, Fifty Years of New Japan (Kaikoku Gojunen Shi), 2nd ed. (London: Smith, Elder, 1910), passages as published in the Internet Modern History Sourcebook, Fordham University. Okuma was writing about the half century since the Meiji Restoration of 1868. The bracketed words were added for this review. https://sourcebooks.web.fordham.edu/mod/1908okuma.asp", url: "https://sourcebooks.web.fordham.edu/mod/1908okuma.asp", kind: "primary" },
    ] }],
  },
  "t510-s2": {
    id: "t510-s2", name: "What changed less", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Many historians argue that, for all its drama, industrialization changed some parts of the world far more than others by 1900. Britain had become the first society in which more people lived in towns than in the countryside, a milestone its census recorded in 1851. Yet across most of the world, farming still employed the majority of people in 1900, including roughly three in four or more people in Russia, China, and India and about two in five in France. Most of Europe and Asia was still ruled by monarchs, and landowning nobles kept great influence in Russia, Prussia, and Austria-Hungary. Religion remained central to daily life almost everywhere. What had changed most was the balance of power: industrial states in Western Europe, the United States, and Japan now made most of the world's manufactured goods and used their wealth and weapons to dominate others." },
      PRACTICE,
    ] }],
  },
  "t510-s3": {
    id: "t510-s3", name: "Population in the industrial age", intro: SAQ,
    sources: [{ title: "Source", blocks: [
      { p: "Many historians argue that the period from 1750 to 1900 brought the fastest growth in human population up to that time. Estimates suggest the world's population roughly doubled, from about 800 million to about 1.6 billion. Europe's population grew especially fast, from about 140 million to about 400 million, helped by new crops such as the potato, better transport of food, and, later in the century, cleaner water. Population growth also pushed people to move. More than 40 million Europeans emigrated to the Americas and Australia between 1815 and 1914, and millions of Chinese and Indians moved as laborers to Southeast Asia, the Caribbean, and Africa. At the same time, some places suffered terrible losses, as in the Irish famine of the 1840s and the famines that struck India and China in the late 1870s." },
      PRACTICE,
    ] }],
  },
};

export default {
  forms: [
    { id: "t510", name: "Topic 5.10 Quiz: Continuity and Change in the Industrial Age", group: "Unit 5: Revolutions",
      items: [
        // ===== Set 1: Okuma on new Japan =====
        M(1, "t510-s1", "Claims and evidence in sources", "Which statement about Japan in 1908 is best supported by the first paragraph of the excerpt?",
          ["Western models shaped its army, administration, and schools.", "Western advisers still governed its provinces directly.", "It had rejected foreign ideas about warfare and education.", "It had kept the same institutions it had before 1868."],
          ["Correct. Okuma says the army, navy, conscription, administration, and schools were reorganized after Western models.",
            "Okuma says Japan reorganized its own administration; he does not say Western advisers governed it.",
            "He says Japan adopted \"the superior features of Western institutions,\" not that it rejected them.",
            "He lists reforms to the army, administration, and schools, which shows institutions had changed."], "easy"),
        M(2, "t510-s1", "Sourcing and situation", "Okuma's description of Japan is most likely shaped by the fact that he was",
          ["a Meiji statesman proud of his country's changes", "a foreign diplomat judging Japan from outside", "a samurai who opposed all the Meiji reforms", "a Tokugawa official defending the old order"],
          ["Correct. As a leading Meiji statesman, Okuma presents the reforms as a success and Japan as balanced and strong.",
            "Okuma was Japanese and writes as one of its leaders, using \"we\" for Japan.",
            "He praises the changes and takes credit for them, so he did not oppose them.",
            "The Tokugawa order ended in 1868, and Okuma describes the new Japan, not the old one."], "moderate"),
        M(3, "t510-s1", "Continuity and change", "The second paragraph of the excerpt best supports which claim about Japan since 1868?",
          ["Japan combined new institutions with older values.", "Japan had given up all of its older values.", "Japan had changed only in its military forces.", "Japan had returned to the policies of the 1700s."],
          ["Correct. Okuma says Japan is conservative and progressive at once and has taken the middle course in everything.",
            "He says Japan is still conservative, so older values remained.",
            "The first paragraph names changes in education and administration as well as the military.",
            "He describes Japan as progressive and balanced, not as returning to earlier policy."], "moderate"),
        M(4, "t510-s1", "Comparison", "The program of change Okuma describes is most similar to which other effort of the 1800s?",
          ["The Ottoman Tanzimat reforms of the state and army", "The Boxer Rebellion's attacks on foreigners in China", "The Indian revolt of 1857 against British rule", "Britain's repeal of the Corn Laws on imported grain"],
          ["Correct. Both the Meiji leaders and Ottoman reformers adopted Western institutions to strengthen their states against European power.",
            "The Boxers rejected foreign influence rather than learning from the world.",
            "The revolt of 1857 was an uprising against colonial rule, not a government's reform program.",
            "The repeal of the Corn Laws was a change in British trade policy, not a program to modernize a state."], "moderate"),
        // ===== Set 2: What changed less =====
        M(5, "t510-s2", "Continuity and change", "Which statement from the passage best describes a continuity from 1750 to 1900?",
          ["Farming still employed most people in most of the world.", "Britain had become a mostly urban society by 1851.", "Industrial states made most of the world's manufactured goods.", "Japan had joined the leading industrial states by 1900."],
          ["Correct. In 1900, as in 1750, most people in Russia, China, and India worked on the land.",
            "This is a change, not a continuity: Britain became the first mostly urban society.",
            "This describes a change in the balance of power.",
            "This describes a change, since Japan industrialized after 1868."], "difficult"),
        M(6, "t510-s2", "Claims and evidence in sources", "According to the passage, the most important change of the period was",
          ["a shift in power toward industrial states", "the end of monarchy across most of Europe and Asia", "the decline of religion as a part of daily life", "the movement of most of the world's people to cities"],
          ["Correct. The passage says what changed most was the balance of power.",
            "The passage says most of Europe and Asia was still ruled by monarchs.",
            "The passage says religion remained central to daily life.",
            "The passage says farming still employed most people in most of the world."], "easy"),
        M(7, "t510-s2", "Comparison", "The passage's figures suggest that France in 1900 differed from Russia mainly in that France",
          ["had a smaller share of its people working in farming", "had a larger share of its people working in farming", "had almost no farmers left by the year 1900", "was still ruled by a monarch and a landed nobility"],
          ["Correct. About two in five people farmed in France, compared with three in four or more in Russia.",
            "This reverses the figures in the passage.",
            "About two in five French people still farmed.",
            "France had been a republic since 1870, while the passage names nobles' influence in Russia."], "easy"),
        M(8, "t510-s2", "Causation", "The change in the balance of power described at the end of the passage most directly led to which development?",
          ["New empires built by industrial states in Africa and Asia", "The end of most overseas empires by the year 1900", "The rapid industrialization of most of Africa by 1900", "A long decline in world trade between 1870 and 1900"],
          ["Correct. European, American, and Japanese states used steamships, rifles, and wealth to conquer and control much of Africa and Asia in the late 1800s.",
            "Empires expanded in the late 1800s rather than ending.",
            "Africa was colonized, not industrialized, by 1900.",
            "World trade grew in the late 1800s."], "easy"),
        // ===== SAQ: Population =====
        Q("a", "Identify ONE cause of Europe's population growth from 1750 to 1900 described in the passage.",
          "The response names one cause from the passage.",
          ["New crops such as the potato.", "Better transport of food.", "Cleaner water later in the century."],
          ["\"People emigrated.\" This is an effect.", "\"The Irish famine.\" This caused population loss.", "\"More people were born.\" This is too general to count as a cause given in the passage."],
          "The passage says new crops such as the potato helped Europe's population grow, because potatoes produced a great deal of food on small plots of land.",
          "There was more food."),
        Q("b", "Explain ONE way population growth in the period 1750 to 1900 contributed to migration.",
          "The response explains a specific link between population growth and migration.",
          ["As rural populations grew, there was not enough land for everyone, so many young Europeans emigrated to the Americas in search of work and land.", "Growing populations in southern China and India, combined with poverty, led millions to work as indentured or contract laborers on plantations and in mines overseas.", "Crowding in the countryside pushed people into industrial cities, a form of internal migration."],
          ["\"People moved.\" This does not explain the link to population growth.", "\"Population fell, so people moved.\" This contradicts the prompt.", "\"Most migrants went from the Americas to Europe.\" This reverses the main direction."],
          "In many parts of Europe, rural families grew larger than their farms could support. Young people who could not inherit land moved to cities or crossed the Atlantic, and more than 40 million Europeans settled in the Americas and Australia between 1815 and 1914.",
          "There were many people."),
        Q("c", "Explain ONE way the famines mentioned in the passage show a continuity with earlier periods despite industrialization.",
          "The response explains how famines show that older dangers persisted.",
          ["Even in an age of railways and steamships, crop failures still caused mass death, as they had in earlier centuries, when people were poor and governments failed to act.", "In Ireland, dependence on a single crop, the potato, left people as vulnerable to blight as earlier farming societies were to bad harvests.", "In India and China, droughts in the late 1870s killed millions, showing that most people still depended directly on farming and the weather."],
          ["\"There were famines.\" This does not explain a continuity.", "\"Industrialization ended famine everywhere.\" This contradicts the passage.", "\"Famines were caused by railways.\" This is not supported."],
          "The famines of the 1840s and 1870s show that, as in earlier centuries, most people still depended on farming and the weather. When the potato blight struck Ireland and droughts struck India and China, millions died, even though railways and steamships could now move food long distances.",
          "Famine was bad."),
      ] },
  ],
};
