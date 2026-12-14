// Topic 8.4 Quiz: Spread of Communism After 1900
// Sources: every stimulus this quiz uses, keyed by id. Written only for this quiz: no source or item here is in review or a unit assessment.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const ONE = "Use the source below to answer the questions that follow.";
const SAQ = "Use the passage below to answer all parts of the question that follows.";
const M = (n, set, reasoning, question, choices, why, difficulty) => ({ id: "t84-m0" + n, skill: "u8", type: "mcq", set, topic: "8.4", reasoning, difficulty, question, choices, why, answer: 0 });
const Q = (sub, prompt, earns, yes, no, example, notExample) => ({ id: "t84-q1" + sub, skill: "u8", type: "fr", set: "t84-s3", part: "SAQ 1", sub, topic: "8.4", lead: SAQ, prompt, earns, yes, no, example, notExample });

export const sets = {
  "t84-s1": {
    id: "t84-s1", name: "Mao on the peasant movement in Hunan, 1927", intro: ONE,
    sources: [{ title: "Source", blocks: [
      { p: "With the collapse of the power of the landlords, the peasant associations have now become the sole organs of authority and the popular slogan \"All power to the peasant associations\" has become a reality. ... The association actually dictates all rural affairs, and, quite literally, \"whatever it says, goes\". Those who are outside the associations can only speak well of them and cannot say anything against them. The local tyrants, evil gentry and lawless landlords have been deprived of all right to speak, and none of them dares even mutter dissent." },
      { p: "In China education has always been the exclusive preserve of the landlords, and the peasants have had no access to it. ... In China 90 per cent of the people have had no education, and of these the overwhelming majority are peasants. The moment the power of the landlords was overthrown in the rural areas, the peasants' movement for education began. ... Now the peasants are enthusiastically establishing evening classes, which they call peasant schools. Some have already been opened, others are being organized, and on the average there is one school per township. The peasants are very enthusiastic about these schools, and regard them, and only them, as their own." },
      { cite: "Mao Zedong, \"Report on an Investigation of the Peasant Movement in Hunan,\" March 1927, as published in the Marxists Internet Archive (from Mao's Selected Works, volume 1). Mao, then a young Communist organizer, wrote after a month touring rural Hunan province. Most Marxists of the time expected factory workers in the cities, not peasants, to lead a revolution. The first paragraph is from the section \"Down with the local tyrants and evil gentry! All power to the peasant associations!\" and the second from \"The Movement for Education.\"", url: "https://www.marxists.org/reference/archive/mao/selected-works/volume-1/mswv1_2.htm", kind: "primary" },
    ] }],
  },
  "t84-s2": {
    id: "t84-s2", name: "The Great Leap Forward", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Many historians argue that the Great Leap Forward was one of the worst disasters of the 1900s. In 1958, Mao Zedong set out to make China an industrial power within a few years. Peasants were organized into huge people's communes that shared land, tools, and kitchens. Millions were sent to build dams or to make steel in small backyard furnaces, which produced mostly useless metal, while crops went unharvested. Local officials, afraid to report failure, claimed record harvests, and the state took grain based on these false figures. The famine that followed, from 1959 to 1961, killed tens of millions of people; many scholars estimate about 30 million deaths. Mao retreated from day-to-day economic policy for a time, and other leaders allowed peasants to farm private plots again." },
      PRACTICE,
    ] }],
  },
  "t84-s3": {
    id: "t84-s3", name: "The Cultural Revolution", intro: SAQ,
    sources: [{ title: "Source", blocks: [
      { p: "Many historians argue that Mao launched the Cultural Revolution in 1966 partly to regain power he had lost after the Great Leap Forward. He called on young people to attack \"bourgeois\" and traditional influences in the Communist Party and society. Students organized as Red Guards, waving copies of Mao's sayings, humiliated and beat teachers, officials, and intellectuals, destroyed temples and historic objects, and fought one another. Schools and universities closed for years. Leaders such as Liu Shaoqi were purged, and Deng Xiaoping was sent to work in a tractor factory. From 1968, millions of urban youth were sent to the countryside to learn from peasants. Estimates of the dead range from hundreds of thousands to more than a million. The movement wound down after Mao's death in 1976." },
      PRACTICE,
    ] }],
  },
};

export default {
  forms: [
    { id: "t84", name: "Topic 8.4 Quiz: Spread of Communism After 1900", group: "Unit 8: Cold War and Decolonization",
      items: [
        // ===== Set 1: Mao on Hunan =====
        M(1, "t84-s1", "Claims and evidence in sources", "The first paragraph best supports which claim about the peasant associations?",
          ["They had replaced the landlords as the real authority in villages.", "They shared village power equally with the landlords.", "They acted only as courts for disputes about land.", "They took orders from officers of the Nationalist army."],
          ["Correct. Mao says the associations had become \"the sole organs of authority\" and that landlords had lost the right to speak.",
            "He says the landlords had been \"deprived of all right to speak,\" so power was not shared.",
            "He says the association \"dictates all rural affairs,\" which is much wider than land disputes.",
            "Mao describes the associations as ruling on their own authority, not under Nationalist officers."], "easy"),
        M(2, "t84-s1", "Developments and processes", "The second paragraph best supports which claim about the peasant movement?",
          ["It brought schooling to people the old order had shut out of it.", "It closed the village schools that landlords had paid for.", "It relied on teachers sent by the government in Beijing.", "It ended all differences among the peasants over schooling."],
          ["Correct. Mao says education had been \"the exclusive preserve of the landlords\" and that once their power ended, peasants began setting up evening schools of their own.",
            "He says the peasants were setting up new schools, not closing old ones.",
            "He says the peasants were organizing the schools themselves, and he mentions no teachers sent from Beijing.",
            "The excerpt says nothing about differences among peasants. It shows them as a group setting up their own schools, so a claim that all differences ended goes beyond the source."], "moderate"),
        M(3, "t84-s1", "Contextualization", "Mao wrote this report in 1927 partly to answer critics who were most likely",
          ["Nationalist leaders, many tied to landowning families, who feared the peasants", "Japanese officers, who feared the spread of rural schools", "Soviet leaders, who wanted the peasants to buy land from landlords", "Qing officials, who wanted to restore the examination system"],
          ["Correct. In 1927 the Communists were allied with the Nationalists, many of whose officers came from landowning families and who said the peasants were \"going too far.\"",
            "Japan was not a main audience in Hunan in 1927, and the report says nothing about Japanese officers.",
            "Soviet advisers urged an alliance with the Nationalists, but they did not ask peasants to buy land.",
            "The Qing dynasty had fallen in 1911, and the examination system ended in 1905."], "difficult"),
        M(4, "t84-s1", "Causation", "Mao's strategy described in the report most directly contributed to which later development?",
          ["The Communist victory in the civil war in 1949", "The overthrow of the Qing dynasty in 1911", "The Nationalist victory in the Northern Expedition", "China's first Five-Year Plan for heavy industry"],
          ["Correct. The Communists built rural bases, promised land to peasants, and defeated the Nationalists in 1949.",
            "The Qing fell in 1911 and 1912, before the report.",
            "The Northern Expedition was a Nationalist campaign that ended in 1928, and Chiang turned on the Communists during it.",
            "The first Five-Year Plan (1953 to 1957) built heavy industry on the Soviet model, not on a peasant strategy."], "easy"),
        // ===== Set 2: Great Leap Forward =====
        M(5, "t84-s2", "Causation", "According to the passage, the famine was made worse mainly because",
          ["the state took grain based on inflated harvest reports", "Soviet troops seized grain along the northern border", "peasants left the communes to farm private plots", "Japanese occupation had destroyed the irrigation dams"],
          ["Correct. Officials claimed record harvests, and the state took grain based on those false figures.",
            "The passage mentions no Soviet troops, and none took Chinese grain.",
            "Private plots came back only after the famine.",
            "The occupation ended in 1945, and the passage says millions were sent to build new dams."], "easy"),
        M(6, "t84-s2", "Contextualization", "The Great Leap Forward is best understood in the context of",
          ["Mao's drive to industrialize faster than the Soviet model", "China's need to rebuild after defeat in the Korean War", "Deng Xiaoping's push to open China to foreign investment", "a Soviet plan to make China its main grain supplier"],
          ["Correct. Mao aimed to overtake industrial powers within years, breaking with the slower Soviet model China had followed in the early 1950s.",
            "The Korean War ended in a 1953 armistice, and China was not defeated.",
            "Deng's opening to foreign investment began after 1978.",
            "The Leap aimed at industry, and relations with the Soviets were already souring."], "difficult"),
        M(7, "t84-s2", "Developments and processes", "The backyard furnaces described in the passage best illustrate which problem of state-planned economies?",
          ["Meeting quotas could matter more than real output.", "Free markets could set the price of steel too low.", "Private firms could hoard steel to raise prices.", "Heavy industry was kept in a few large cities."],
          ["Correct. The drive to meet steel targets produced mostly useless metal and pulled labor away from the harvest.",
            "China had no free market for steel; the state set the targets.",
            "The communes and the state, not private firms, ran the furnaces.",
            "The backyard furnaces spread steelmaking into villages across the country."], "moderate"),
        M(8, "t84-s2", "Continuity and change", "The return of private plots after the famine is an early example of which later development?",
          ["Deng Xiaoping's market reforms after 1978", "The Cultural Revolution's attack on capitalists", "The first Five-Year Plan's state-run factories", "The Hundred Flowers campaign of 1956 and 1957"],
          ["Correct. Deng, one of the leaders who allowed private plots in the early 1960s, later let peasants sell surplus crops and opened markets.",
            "The Cultural Revolution attacked such policies as capitalist.",
            "The first Five-Year Plan (1953 to 1957) built state-owned heavy industry.",
            "The Hundred Flowers campaign briefly invited intellectuals to criticize the party; it was not an economic reform, and it came before the Leap."], "difficult"),
        // ===== SAQ: Cultural Revolution =====
        Q("a", "Identify ONE group targeted during the Cultural Revolution, as described in the passage.",
          "The response names one targeted group from the passage.",
          ["Teachers.", "Officials or Communist Party leaders such as Liu Shaoqi.", "Intellectuals."],
          ["\"The Red Guards.\" They carried out the attacks.", "\"Mao.\" He launched the movement.", "\"Peasants.\" Youth were sent to learn from them."],
          "The passage says Red Guards humiliated and beat teachers, officials, and intellectuals.",
          "People were targeted."),
        Q("b", "Explain ONE reason Mao launched the Cultural Revolution.",
          "The response explains a specific reason.",
          ["Mao wanted to regain the power he had lost after the failure of the Great Leap Forward.", "Mao feared that the Communist Party was becoming bureaucratic and \"bourgeois,\" like the Soviet Union, and wanted to renew revolutionary spirit.", "Mao wanted to remove rivals such as Liu Shaoqi and Deng Xiaoping, who had favored more moderate economic policies."],
          ["\"Mao wanted culture.\" This explains nothing.", "\"Mao wanted to restore Confucian traditions.\" The movement attacked them.", "\"Mao wanted to end communism.\" This is false."],
          "After the Great Leap Forward failed, more moderate leaders such as Liu Shaoqi and Deng Xiaoping took charge of economic policy. Mao used the Red Guards to attack them as enemies of the revolution, which let him remove his rivals and regain control.",
          "Mao had reasons."),
        Q("c", "Explain ONE way the spread of communism in Asia after 1945 was similar to OR different from the Russian Revolution of 1917.",
          "The response names a specific case and explains a similarity or difference.",
          ["Different: China's Communists won mainly with peasant support in the countryside, while the Bolsheviks seized power in the cities.", "Similar: In both Russia and China, Communists won power after a long war and promised land to peasants.", "Different: In Vietnam, communism was tied to a fight for independence from France, while the Russian Revolution overthrew a native monarchy."],
          ["\"Both were communist.\" This explains nothing.", "\"China's revolution happened before Russia's.\" This is false.", "\"Both revolutions were peaceful.\" This is false."],
          "The Russian Revolution was led by Bolsheviks who seized power in the capital, Petrograd, with support from workers and soldiers. China's Communists, by contrast, built bases in the countryside and won a long civil war with peasant armies, surrounding the cities before taking them in 1949.",
          "They were alike."),
      ] },
  ],
};
