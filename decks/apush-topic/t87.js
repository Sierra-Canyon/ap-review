// AP U.S. History, Unit 8 topic quiz 8.7: America as a World Power.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.7", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t87-s1": {
    id: "t87-s1", name: "Truman's Point Four proposal, 1949", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Fourth, we must embark on a bold new program for making the benefits of our scientific advances and industrial progress available for the improvement and growth of underdeveloped areas. More than half the people of the world are living in conditions approaching misery. ... Their poverty is a handicap and a threat both to them and to more prosperous areas. ... I believe that we should make available to peace-loving peoples the benefits of our store of technical knowledge in order to help them realize their aspirations for a better life. ... The old imperialism--exploitation for foreign profit--has no place in our plans. What we envisage is a program of development based on the concepts of democratic fair-dealing." },
      { cite: "Harry S. Truman, Inaugural Address, January 20, 1949. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/20th_century/truman.asp", kind: "primary" },
    ] }],
  },
  "t87-s2": {
    id: "t87-s2", name: "Johnson on the Dominican Republic, 1965", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Ambassador Bennett, who is one of our most experienced Foreign Service officers, went on in that cable to say that only an immediate landing of American forces could safeguard and protect the lives of thousands of Americans and thousands of other citizens of some 30 other countries. Ambassador Bennett urged your President to order an immediate landing. In this situation hesitation and vacillation could mean death for many of our people, as well as many of the citizens of other lands. I thought that we could not and we did not hesitate. Our forces, American forces, were ordered in immediately to protect American lives." },
      { cite: "Lyndon B. Johnson, Radio and Television Report to the American People on the Situation in the Dominican Republic, May 2, 1965. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/radio-and-television-report-the-american-people-the-situation-the-dominican-republic", kind: "primary" },
    ] }],
  },
  "t87-s3": {
    id: "t87-s3", name: "Covert action in the 1950s", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the 1950s the Eisenhower administration often used the Central Intelligence Agency to change governments in poor countries without sending American troops. In 1953 the CIA helped remove Iran's prime minister, Mohammad Mosaddegh, who had nationalized the British-owned oil industry, and the shah returned to full power. In 1954 the CIA backed the overthrow of Guatemala's elected president, Jacobo Arbenz, whose land reform affected the United Fruit Company. American officials said they feared communist influence in both countries. Such operations were cheaper and easier to deny than a war, and they kept the United States out of open conflict with the Soviet Union." },
      PRACTICE,
    ] }],
  },
  "t87-s4": {
    id: "t87-s4", name: "Two views of American intervention abroad", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "American interventions in the developing world after 1945 were driven mainly by the Cold War. Officials in Washington believed that the Soviet Union and its allies were trying to spread communism, and that a government that fell to the left in one country could lead to others doing the same. They sent aid, advisers, and sometimes troops, and they used covert operations, to keep countries in Latin America, Asia, and the Middle East from joining the Soviet side. In this view, security and the fear of communism came first, and economic interests were secondary." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "American interventions in the developing world after 1945 were driven mainly by economic interests. The United States depended on foreign oil, minerals, and markets, and American companies had large investments in places such as Iran and Central America. When nationalist governments threatened those interests, officials called them communist and acted against them. In this view, the language of the Cold War often served as a cover for the defense of American business and access to resources." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t87", name: "Topic 8.7 Quiz: America as a World Power", group: "Unit 8: 1945 to 1980",
      items: [
      mcq("t87-m01", "t87-s1", "moderate", "Causation",
        "Truman's proposal most directly served which broader goal?",
        ["reducing the appeal of communism among poor nations", "restoring the colonies of European allies", "building a military alliance in Asia", "preparing the United States for a return to isolationism"],
        ["Correct. Truman says poverty is a threat and offers aid to help free peoples, as part of the contest with the Soviet Union for influence in poor regions.", "Truman states that the old imperialism has no place in the program.", "The proposal is about technical and economic help, not a military alliance.", "The proposal commits the United States to wider involvement abroad, the opposite of isolationism."]),
      mcq("t87-m02", "t87-s1", "moderate", "Comparison",
        "The program Truman proposes is most similar in purpose to which earlier American policy?",
        ["the Marshall Plan, which used aid to resist communism in Europe", "the Roosevelt Corollary, which justified intervention in the Caribbean", "the Open Door Notes, which sought equal trade access to China", "the Platt Amendment, which limited Cuban independence"],
        ["Correct. Both used American money and expertise to build stronger economies and weaken the appeal of communism.", "The Roosevelt Corollary justified police action by the United States and did not offer development aid.", "The Open Door Notes were about trade access in China.", "The Platt Amendment limited Cuba's independence, whereas Truman rejects the old imperialism."]),
      mcq("t87-m03", "t87-s1", "moderate", "Continuity and Change",
        "Which later program most directly carried on the approach Truman describes?",
        ["the Peace Corps, founded in 1961", "the Bay of Pigs invasion of Cuba in 1961", "the Southeast Asia Treaty Organization, formed in 1954", "the Eisenhower Doctrine on the Middle East, 1957"],
        ["Correct. The Peace Corps sent American volunteers with technical skills to developing countries, as Point Four sent technical knowledge.", "The Bay of Pigs was a failed attempt to overthrow Castro by force.", "SEATO was a military alliance and came before the Peace Corps.", "The Eisenhower Doctrine offered military and economic help against communism in the Middle East and came in 1957, before the Peace Corps."]),
      mcq("t87-m04", "t87-s2", "easy", "",
        "Which reason does Johnson give for sending troops to the Dominican Republic?",
        ["to protect Americans and other foreigners", "to restore a deposed president to office", "to defend an ally against an invasion from Cuba", "to carry out a resolution of the United Nations"],
        ["Correct. He says forces were ordered in \"to protect American lives\" and those of citizens of some 30 other countries.", "The passage does not say the troops were sent to restore a president; the larger speech describes both sides of the revolt.", "The excerpt does not mention an invasion from Cuba.", "The excerpt does not mention the United Nations."]),
      mcq("t87-m05", "t87-s2", "difficult", "Comparison",
        "Johnson's action is most similar to which earlier policy?",
        ["the Roosevelt Corollary, which justified intervention in Caribbean nations", "the Good Neighbor Policy, which gave up the right to intervene in Latin America", "the Monroe Doctrine's pledge not to interfere in European affairs", "the Truman Doctrine's aid to Greece and Turkey in 1947"],
        ["Correct. Like Theodore Roosevelt's policy, Johnson sent troops into a Caribbean country on the claim that the United States had to restore order.", "The Good Neighbor Policy of the 1930s renounced such intervention, so Johnson's action broke with it.", "The Monroe Doctrine's pledge concerned staying out of Europe.", "The Truman Doctrine sent aid, not American troops, to Europe."]),
      mcq("t87-m06", "t87-s2", "difficult", "Continuity and Change",
        "Which later action most closely resembles the intervention Johnson describes?",
        ["the invasion of Grenada in 1983, defended as protecting Americans", "the Bay of Pigs invasion of Cuba in 1961, backed by the CIA", "the naval quarantine of Cuba after the missile discovery in 1962", "the Panama Canal treaties signed by Carter in 1977"],
        ["Correct. In 1983 President Reagan sent troops to Grenada after a coup, citing the safety of American students, in a Caribbean nation as in 1965.", "The Bay of Pigs came four years before Johnson's action and was not a later one.", "The quarantine of 1962 came before 1965 and was a naval blockade, not a landing of troops.", "The Panama Canal treaties of 1977 gave up American control and involved no troops."]),
      mcq("t87-m07", "t87-s3", "moderate", "Causation",
        "Which belief most directly explains why the administration chose covert operations in the 1950s?",
        ["that communism could be fought without open war with the Soviet Union", "that the United Nations had asked for covert action", "that Congress had banned the use of American troops in any foreign country", "that poor nations could not be reached by any diplomacy"],
        ["Correct. The passage says covert operations were easier to deny than a war and avoided open conflict with the Soviet Union.", "The United Nations did not require covert operations.", "Congress had not banned the use of troops abroad; Eisenhower sent marines to Lebanon in 1958.", "The passage does not claim that diplomacy could not reach these nations."]),
      mcq("t87-m08", "t87-s3", "difficult", "Causation",
        "Which later development was most directly linked to the 1953 operation in Iran?",
        ["resentment of the United States that fed the revolution of 1979", "the Iranian government's entry into the NATO alliance in the 1950s", "a formal Iranian alliance with the Soviet Union in the 1950s", "the Suez Crisis of 1956 between Egypt and Britain"],
        ["Correct. Many Iranians blamed the United States for restoring the shah, and that anger shaped the revolution that overthrew him in 1979.", "Iran never joined NATO.", "The coup kept Iran in the Western camp, so no alliance with the Soviet Union followed.", "The Suez Crisis concerned Egypt's nationalization of the canal, not Iran."]),
      { id: "t87-q1a", skill: "u8", type: "fr", set: "t87-s4", part: "SAQ 1", sub: "a", topic: "8.7",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of the reasons for American intervention in the developing world after 1945.",
        earns: "Describes a difference: Passage 1 stresses fear of communism and Cold War security, and Passage 2 stresses economic interests such as oil and investments.",
        yes: ["Passage 1 argues that fear of communist expansion drove intervention, while Passage 2 argues that economic interests did.", "Passage 1 treats economic interests as secondary, while Passage 2 says the Cold War was a cover for defending business."],
        no: ["Both passages discuss American interventions (a similarity, not a difference).", "Passage 2 mentions Iran (names a detail without comparing)."],
        example: "Passage 1 argues that the United States intervened mainly because officials feared communism would spread, so security came first. Passage 2 argues that economic interests, such as oil and American investments, were the main reason and that anticommunism served as a cover.",
        notExample: "Both historians think the United States was active abroad." },
      { id: "t87-q1b", skill: "u8", type: "fr", set: "t87-s4", part: "SAQ 1", sub: "b", topic: "8.7",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1945 to 1980, not mentioned in the passages, that supports the interpretation in Passage 1.",
        earns: "Names specific evidence from 1945 to 1980 of intervention motivated by fear of communism and explains how it supports Passage 1.",
        yes: ["In 1947 the Truman Doctrine sent aid to Greece and Turkey to resist communist pressure, which shows Cold War security came first.", "The United States sent troops to Vietnam in the 1960s to stop the spread of communism under the domino theory.", "During the Cuban Missile Crisis in 1962 Kennedy acted because of Soviet missiles in the Western Hemisphere, a clear Cold War danger."],
        no: ["Companies invested in other countries (supports Passage 2).", "The United States was powerful (no specific evidence or link)."],
        example: "In 1947 President Truman asked Congress for aid to Greece and Turkey to help them resist communist pressure. This supports Passage 1 because the aid went to countries on the Soviet border for security reasons, not for American business.",
        notExample: "American companies wanted to make a profit." },
      { id: "t87-q1c", skill: "u8", type: "fr", set: "t87-s4", part: "SAQ 1", sub: "c", topic: "8.7",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1945 to 1980, not mentioned in the passages, that supports the interpretation in Passage 2.",
        earns: "Names specific evidence from 1945 to 1980 of intervention tied to economic interests and explains how it supports Passage 2.",
        yes: ["In 1954 the CIA helped overthrow Guatemala's president, Jacobo Arbenz, whose land reform threatened the United Fruit Company, which shows concern for American business.", "In 1953 the CIA helped remove Iran's prime minister after he nationalized the British-owned oil industry, which shows concern for oil.", "In the early 1970s American companies such as ITT urged the government to oppose Chile's Salvador Allende, whose government nationalized foreign-owned businesses."],
        no: ["The Truman Doctrine aided Greece (supports Passage 1).", "The United States wanted oil (no specific event or link)."],
        example: "In 1954 the CIA helped overthrow Guatemala's elected president, Jacobo Arbenz. His land reform affected the United Fruit Company, which had close ties to American officials, so this supports the view that business interests drove the action.",
        notExample: "The Cold War was a rivalry between two powers." },
      ] },
  ],
};
