// AP U.S. History, Topic 9.3 quiz (The End of the Cold War): 8 multiple choice and one short-answer question on a non-text source.
const ID = "t93";
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";
const LOC = "public domain, Library of Congress (no known restrictions on publication)";
const m = (n, set, diff, question, choices, why, reasoning) => ({ id: `${ID}-m0${n}`, skill: "u9", type: "mcq", set: `${ID}-s${set}`, topic: "9.3", difficulty: diff, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t93-s1": {
    id: "t93-s1", name: "Bush in Mainz, West Germany, 1989", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "I said recently that we're at the end of one era and at the beginning of another. And I noted that in regard to the Soviet Union, our policy is to move beyond containment. For 40 years, the seeds of democracy in Eastern Europe lay dormant, buried under the frozen tundra of the Cold War. ... But the passion for freedom cannot be denied forever. The world has waited long enough. The time is right. Let Europe be whole and free. ... The Cold War began with the division of Europe. It can only end when Europe is whole." },
      { cite: "George Bush, Remarks to the Citizens in Mainz, Federal Republic of Germany, May 31, 1989.", url: "https://www.presidency.ucsb.edu/documents/remarks-the-citizens-mainz-federal-republic-germany", kind: "primary" },
    ] }],
  },
  "t93-s2": {
    id: "t93-s2", name: "Bush at West Point, 1993", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "We cannot and we need not allow this to happen. Our objective must be to exploit the unparalleled opportunity presented by the cold war's end to work toward transforming this new world into a new world order, one of governments that are democratic, tolerant, and economically free at home and committed abroad to settling inevitable differences peacefully, without the threat or use of force." },
      { p: "But in the wake of the cold war, in a world where we are the only remaining superpower, it is the role of the United States to marshal its moral and material resources to promote a democratic peace. It is our responsibility, it is our opportunity to lead. There is no one else." },
      { cite: "George Bush, Remarks at the United States Military Academy in West Point, New York, January 5, 1993.", url: "https://www.presidency.ucsb.edu/documents/remarks-the-united-states-military-academy-west-point-new-york", kind: "primary" },
    ] }],
  },
  "t93-s3": {
    id: "t93-s3", name: "A historian on the Persian Gulf War", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "In August 1990, Iraqi forces invaded Kuwait. President George H. W. Bush assembled a coalition of dozens of nations, and the United Nations Security Council authorized the use of force if Iraq did not withdraw. The Soviet Union, a longtime partner of Iraq, voted for the resolution. In early 1991, coalition forces drove the Iraqi army out of Kuwait. Bush then ended the offensive without marching on Baghdad, in part because the United Nations mandate covered only the liberation of Kuwait and in part because he feared an open-ended occupation." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t93-s4": {
    id: "t93-s4", name: "A cartoon on the end of Soviet communism, 1991", intro: "Use the image below to answer all parts of the question that follows.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u9-i-cant-believe-my-eyes.jpg", alt: "A vertical black and white pen and ink cartoon. High in the clouds, Karl Marx, with his huge white beard and a robe, sits holding a staff topped with a hammer and sickle like a god. Below him, on a cloud labeled Communist Paradise, Joseph Stalin and Vladimir Lenin lean over the edge and stare down in shock; Stalin rubs his eyes. Far below on the ground, a small funeral procession of men in dark coats carries a coffin labeled Communism, led by Mikhail Gorbachev, recognizable by the mark on his bald head, with a man behind holding up a hammer and sickle on a pole and a funeral wreath at the front. The caption reads I can't believe my eyes!", caption: "An editorial cartoon by Edmund Valtman, dated September 1991, weeks after the failed hard-liner coup in Moscow, as Soviet republics broke away and the Communist Party was suspended; the cartoon was reprinted in The Best Editorial Cartoons of the Year, 1992.", credit: "Library of Congress, Prints and Photographs Division, Edmund S. Valtman Collection, LC-DIG-ppmsc-07960", license: LOC, url: "https://www.loc.gov/item/2016687306/" },
      { cite: "Edmund S. Valtman, 'I can't believe my eyes', editorial cartoon, Waterbury Republican and Middletown Press, September 1991. Library of Congress.", url: "https://www.loc.gov/item/2016687306/", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t93", name: "Topic 9.3 Quiz: The End of the Cold War", group: "Unit 9: 1980 to the Present",
      items: [
        m(1, 1, "easy", "Which goal does the speaker set out in the excerpt?",
          ["ending Europe's division by spreading democracy", "keeping Soviet troops in Eastern Europe for security", "withdrawing the United States from NATO and Europe", "building a new wall across the city of Berlin"],
          ["Correct. Bush says the Cold War will end only when Europe is whole and free, which meant free elections and an end to the Soviet division of the continent.", "Bush wants the Soviet hold on Eastern Europe to end.", "Bush calls West Germany a partner in leadership and does not suggest leaving NATO.", "The Berlin Wall divided Germany, and Bush wants the division healed."]),
        m(2, 1, "moderate", "What change does the phrase \"move beyond containment\" signal?",
          ["a move from limiting the Soviets to ending the Cold War", "a return to the policy of isolation from European affairs", "an increase in the American troops sent to fight in Vietnam", "a plan to keep Germany divided into two separate countries"],
          ["Correct. Containment, the policy since the Truman years, aimed to stop Soviet expansion. Bush said the United States would now seek to end the division of Europe.", "Bush calls for more American leadership, not isolation.", "The speech is about Europe and the Vietnam War ended in 1975.", "Germany was already divided, and Bush wants it to end."], "Continuity and Change"),
        m(3, 1, "moderate", "Which event later in 1989 most clearly showed the division of Europe coming to an end?",
          ["the opening of the Berlin Wall in November", "the building of the Berlin Wall in August 1961", "the Soviet blockade of Berlin in 1948 and 1949", "the Soviet invasion of Czechoslovakia in 1968"],
          ["Correct. East Germany opened the Berlin Wall on November 9, 1989, and Communist governments across Eastern Europe fell soon after.", "The Berlin Wall was built in 1961, which deepened the division.", "The Soviet blockade of Berlin was in 1948 and 1949.", "The Soviet invasion of Czechoslovakia in 1968 ended the Prague Spring."]),
        m(4, 2, "easy", "What development in the world most directly lies behind the speaker's words \"the only remaining superpower\"?",
          ["the collapse of the Soviet Union in December 1991", "the end of the Vietnam War in 1975", "the creation of the United Nations in 1945", "the rise of China in the 1970s"],
          ["Correct. When the Soviet Union dissolved in December 1991, the United States was left as the only superpower.", "The end of the Vietnam War did not change the Soviet Union's status.", "The United Nations was created at the end of World War II, when the Soviet Union was a major power.", "China was not a superpower in the 1970s or 1990s."], "Causation"),
        m(5, 2, "difficult", "Which earlier idea is most similar to the speaker's call for a \"democratic peace\" led by the United States?",
          ["Woodrow Wilson's call to make the world safe for democracy", "James Monroe's warning against European colonies in the Americas", "Theodore Roosevelt's right to police Latin America", "George Washington's advice to avoid permanent alliances"],
          ["Correct. Like Wilson after World War I, Bush linked American leadership to spreading democratic government and settling disputes peacefully.", "The Monroe Doctrine of 1823 was limited to the Western Hemisphere.", "The Roosevelt Corollary of 1904 justified American intervention in the Caribbean, not a general democratic peace.", "Washington's advice was to avoid permanent alliances, which is the opposite of the speaker's call for leadership."], "Comparison"),
        m(6, 2, "moderate", "Which action best fits the speaker's goals for American foreign policy in the early 1990s?",
          ["the 1992 mission to Somalia approved by the United Nations Security Council", "the invasion of Grenada in 1983 to remove its government", "the Bay of Pigs invasion of 1961 by Cuban exiles against Cuba", "the Gulf of Tonkin Resolution of 1964 on Vietnam"],
          ["Correct. Operation Restore Hope in Somalia was a humanitarian mission carried out with the United Nations, an example of the kind of leadership Bush describes.", "The invasion of Grenada in 1983 came during the Cold War and was done without the United Nations.", "The Bay of Pigs was a covert Cold War operation.", "The Gulf of Tonkin Resolution led to the escalation of the Vietnam War."]),
        m(7, 3, "moderate", "What does the Soviet vote on the United Nations resolution most clearly show about the early 1990s?",
          ["The fading Cold War allowed the superpowers to cooperate.", "The Soviet Union planned to take control of Kuwait's oil.", "The United Nations lost its power to approve force.", "The United States had given up its claim to lead the coalition."],
          ["Correct. In earlier decades the superpowers often blocked each other in the Security Council, and in 1990 the Soviet Union joined the United States in supporting force against a Soviet partner.", "The Soviet Union voted against Iraq's invasion and did not seek Kuwait.", "The United Nations used its power to approve force in this case.", "The United States led the coalition."], "Causation"),
        m(8, 3, "difficult", "Which statement best explains why President Bush ended the offensive without marching on Baghdad?",
          ["The United Nations mandate covered only freeing Kuwait.", "Congress had voted to cut off money for the war effort.", "Saddam Hussein surrendered and was captured by coalition forces.", "The Soviet Union threatened to enter the war on Iraq's side."],
          ["Correct. Bush kept the war's goals to the United Nations resolutions and wanted to avoid a long occupation, which is why the offensive ended in February 1991 with Saddam Hussein still in power.", "Congress had voted to authorize force in January 1991 and did not cut funds.", "Saddam Hussein stayed in power in Iraq.", "The Soviet Union had voted for the resolution and did not threaten to enter."], "Causation"),
        { id: "t93-q1a", skill: "u9", type: "fr", set: "t93-s4", part: "SAQ 3", sub: "a", topic: "9.3",
          lead: "Use the image below to answer all parts of the question that follows.",
          prompt: "Identify ONE change in the Soviet Union that the cartoon shows.",
          earns: "Identifies the end of communism, the burial of the Soviet system, or Gorbachev's leading role in ending it.",
          yes: ["The Soviet communist system is ending, shown by a funeral for communism.", "Gorbachev himself leads the burial of communism."], no: ["The Cold War began. (The opposite.)", "Marx and Lenin are shown. (Names people but not a change.)"],
          example: "The cartoon shows the end of Soviet communism, pictured as a funeral procession for a coffin labeled Communism.",
          notExample: "The cartoon shows Stalin, Lenin, and Marx on a cloud." },
        { id: "t93-q1b", skill: "u9", type: "fr", set: "t93-s4", part: "SAQ 3", sub: "b", topic: "9.3",
          lead: "Use the image below to answer all parts of the question that follows.",
          prompt: "Explain how the cartoonist's point of view shaped the way he showed the end of communism in the cartoon.",
          earns: "Explains that Valtman, who fled Soviet-occupied Estonia, celebrates communism's end and shows even its founders shocked that its own leader is burying it.",
          yes: ["As a refugee from Soviet-occupied Estonia, Valtman welcomes the end of communism, so he shows its founders stunned and its leader burying it.", "He opposed communism, so the cartoon mocks Marx, Lenin, and Stalin and treats the system's death as deserved."], no: ["Valtman liked the Soviet Union. (Contradicts the cartoon.)", "The cartoon was published in 1991. (A date, not a point of view.)"],
          example: "Valtman fled Soviet-occupied Estonia and opposed communism. His cartoon celebrates the system's end by showing Marx, Lenin, and Stalin shocked that Gorbachev is leading its funeral.",
          notExample: "Valtman drew the cartoon because newspapers needed cartoons." },
        { id: "t93-q1c", skill: "u9", type: "fr", set: "t93-s4", part: "SAQ 3", sub: "c", topic: "9.3",
          lead: "Use the image below to answer all parts of the question that follows.",
          prompt: "Explain ONE specific development from 1985 to 1991, NOT shown in the cartoon, that contributed to the end of Soviet communism.",
          earns: "Names a specific development, such as glasnost and perestroika, the 1989 revolutions in Eastern Europe, the arms race, or the war in Afghanistan, and explains its effect.",
          yes: ["Gorbachev's glasnost and perestroika loosened controls and let critics of the system speak, which weakened the Communist Party.", "The revolutions of 1989 in Poland, Hungary, and East Germany ended Soviet control of Eastern Europe, which weakened the Soviet Union."], no: ["The Cold War ended. (Restates the result.)", "Reagan became president in 1981. (Before 1985 and not an explanation.)"],
          example: "Gorbachev's policies of glasnost and perestroika opened Soviet society to criticism and tried to reform the economy, but they also weakened the Communist Party's control and helped the republics break away.",
          notExample: "Communism ended because the Soviet Union became weaker." },
      ] },
  ],
};
