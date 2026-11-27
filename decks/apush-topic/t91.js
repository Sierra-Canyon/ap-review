// AP U.S. History, Topic 9.1 quiz (Contextualizing the Period): 8 multiple choice and one short-answer question on secondary text sources.
const ID = "t91";
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";
const LOC = "public domain, Library of Congress (no known restrictions on publication)";
const m = (n, set, diff, question, choices, why, reasoning) => ({ id: `${ID}-m0${n}`, skill: "u9", type: "mcq", set: `${ID}-s${set}`, topic: "9.1", difficulty: diff, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t91-s1": {
    id: "t91-s1", name: "A cartoon on the Moscow Olympics and Andrei Sakharov, 1980", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u9-olympics-sakharov.jpg", alt: "A black and white pen and ink cartoon. At left, a heavy, scowling Soviet leader Leonid Brezhnev, in a checked suit with medals on his chest and a tie decorated with hammers and sickles, raises one finger as if lecturing. At right, two Soviet police officers in caps and long coats, seen from behind, lead away a thin, bald man whose sweater is labeled Sakharov. His hands are locked behind his back in handcuffs shaped like the linked Olympic rings. The caption below, in Brezhnev's voice, says the Soviets want the Olympics to be a pure sporting event, not a chance for the Western news media to lionize dissidents and play politics.", caption: "An editorial cartoon by Edmund Valtman from January 1980, days after Soviet authorities arrested and exiled the physicist and human rights activist Andrei Sakharov, who had protested the Soviet invasion of Afghanistan and supported a boycott of the 1980 Moscow Olympics.", credit: "Library of Congress, Prints and Photographs Division, Edmund S. Valtman Collection, LC-DIG-ppmsc-07973", license: LOC, url: "https://www.loc.gov/item/2016687303/" },
      { cite: "Edmund S. Valtman, editorial cartoon on the 1980 Moscow Olympics and Andrei Sakharov, January 25, 1980. Library of Congress.", url: "https://www.loc.gov/item/2016687303/", kind: "primary" },
    ] }],
  },
  "t91-s2": {
    id: "t91-s2", name: "A historian's view of the 1970s", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "Several developments in the 1970s weakened public trust in the federal government and in the liberal ideas that had guided policy since the New Deal. The Vietnam War ended without victory, and the Watergate scandal forced President Nixon to resign in 1974. Oil shortages in 1973 and 1979 produced long lines at gas stations, while stagflation, the mix of high inflation and slow growth, defied the tools economists had relied on since the 1930s. At the same time, the Sun Belt grew quickly, evangelical churches gained members, and many homeowners resented rising taxes. Together these changes gave conservatives an opening that carried them to power in 1980." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t91-s3": {
    id: "t91-s3", name: "A historian on the digital revolution", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "Beginning in the 1980s, personal computers moved from hobbyists into offices and homes. In the 1990s, the World Wide Web and inexpensive email linked millions of users, and companies used digital networks to track factories, inventories, and shipping across the world. A firm could now manage production in several countries at once. Jobs that handled information grew in number, while many factory jobs in older industrial cities disappeared. Historians connect these changes both to faster economic growth in some regions and to decline in others." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t91-s4": {
    id: "t91-s4", name: "Two historians on what defines the period since 1980", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage A", blocks: [
        { p: "The end of the Cold War is the event that most separates the years since 1980 from what came before. For forty years, American leaders judged almost every choice by its effect on the rivalry with the Soviet Union. When that rivalry ended in 1991, the United States stood alone as the leading military power, and its leaders had to decide for the first time what to do with that position. Debates about intervention, alliances, and the size of the military all grew out of that change." },
        { cite: PRACTICE, kind: "practice" },
      ] },
      { title: "Passage B", blocks: [
        { p: "Changes in the economy matter more than the Cold War in defining these years. New technology and the growth of global trade reshaped how and where Americans worked, who joined unions, and which cities and regions thrived. These changes began in the 1970s and continued through every presidency, whatever happened overseas. They also drove new waves of immigration and new political divisions between regions and between workers with different levels of education." },
        { cite: PRACTICE, kind: "practice" },
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t91", name: "Topic 9.1 Quiz: Contextualizing the Period", group: "Unit 9: 1980 to the Present",
      items: [
        m(1, 1, "easy", "The events shown in the cartoon came soon after which Soviet action?",
          ["the invasion of Afghanistan in December 1979", "the building of the Berlin Wall in August 1961", "the placement of missiles in Cuba in October 1962", "the crushing of the Prague Spring in August 1968"],
          ["Correct. The Soviet invasion of Afghanistan in December 1979 ended the détente of the 1970s, led Sakharov to protest, and led the United States to boycott the Moscow Games.", "The Berlin Wall went up in 1961, nearly two decades before the cartoon.", "The Cuban Missile Crisis was in 1962 and had no connection to the 1980 Olympics.", "Soviet troops ended the Prague Spring in 1968, but the cartoon follows the Afghan invasion."]),
        m(2, 1, "moderate", "What point does the cartoonist make with the handcuffs shaped like the Olympic rings?",
          ["The Soviet government used the Games for politics but silenced critics such as Sakharov.", "The Soviet police wanted to protect Western journalists during the Games.", "The Soviet Union welcomed open political debate during the Olympics.", "The Soviet athletes were forced to compete for the state without pay."],
          ["Correct. The handcuffs show the Games being used to restrain a dissident, which mocks Brezhnev's claim that politics should stay out of the Olympics.", "The police are arresting Sakharov, not guarding reporters.", "The cartoon shows the opposite: a critic is led away.", "The cartoon is about the treatment of a dissident and says nothing about athletes' pay."], "Continuity and Change"),
        m(3, 1, "moderate", "Which action by the United States in early 1980 most directly responded to the events that led to this cartoon?",
          ["the end of most grain sales to the Soviet Union", "the signing of the SALT II treaty with the Soviet Union", "the announcement of the Strategic Defense Initiative", "the signing of the Camp David Accords with Egypt and Israel"],
          ["Correct. In January 1980 President Carter ended most grain sales to the Soviet Union and called for a boycott of the Moscow Olympics in response to the invasion of Afghanistan.", "SALT II was signed in June 1979, before the invasion, and the Senate never approved it.", "President Reagan announced the Strategic Defense Initiative in 1983.", "The Camp David Accords were signed in 1978 and concerned Egypt and Israel."]),
        m(4, 2, "easy", "In the passage, the term stagflation refers to which economic condition?",
          ["high inflation together with slow economic growth", "falling prices together with rapid growth", "low unemployment together with rising wages", "a trade surplus together with higher taxes"],
          ["Correct. Stagflation combined rising prices with stagnant growth and high unemployment, which the policies of the New Deal era did not handle well.", "Falling prices describes deflation, and the 1970s saw rising prices.", "Unemployment was high in the 1970s, not low.", "The country ran trade deficits and the term has nothing to do with taxes."]),
        m(5, 2, "moderate", "Which development most directly weakened trust in government in the early 1970s?",
          ["the Watergate scandal and Nixon's resignation", "the Supreme Court's ruling in Brown v. Board of Education", "the passage of the Medicare law in 1965", "the signing of the Treaty of Versailles"],
          ["Correct. Watergate led President Nixon to resign in August 1974, and the passage names it as one cause of lost trust.", "Brown v. Board was decided in 1954 and is not tied to the loss of trust in the 1970s.", "Medicare was part of the Great Society in 1965, which conservatives later criticized, but it is not a scandal.", "The Treaty of Versailles was signed in 1919."]),
        m(6, 2, "difficult", "Which event best shows the conservative opening that the passage says reached its peak in 1980?",
          ["Reagan's election with evangelical and working-class support", "the ratification of the Equal Rights Amendment by thirty-eight states", "the creation of the Department of Energy under President Carter", "the impeachment of President Clinton by the House of Representatives"],
          ["Correct. Reagan's victory in 1980 joined free-market conservatives, evangelical Christians, and many blue-collar Democrats in one coalition.", "The Equal Rights Amendment was never ratified by thirty-eight states; it fell short in 1982.", "Carter created the Department of Energy in 1977, and it was not a conservative victory.", "Clinton was impeached in 1998, long after 1980."], "Causation"),
        m(7, 3, "moderate", "Which result of the changes described in the passage is the most direct?",
          ["Companies began to run overseas factories by electronic network.", "The federal government took over the communications industry.", "Rural free delivery spread mail service to farms across the country.", "Railroads ended their need for telegraph lines in rural areas."],
          ["Correct. Digital networks let firms manage factories in several countries, which encouraged moving some manufacturing abroad.", "The government did not take over communications; the Telecommunications Act of 1996 relied on private competition.", "Rural free delivery began in the 1890s.", "The telegraph and railroads belong to the nineteenth century and the passage is about the late twentieth."], "Causation"),
        m(8, 3, "difficult", "Which earlier change in communication had the most similar effect on the economy?",
          ["the telegraph and the railroad linking national markets in the 1800s", "the cotton gin raising the profits of slave labor in the 1790s", "the interchangeable parts method speeding production in gun making", "the radio bringing national news and advertising into homes in the 1920s"],
          ["Correct. Like the digital networks of the 1990s, the telegraph and the railroad let businesses coordinate over long distances and made markets national.", "The cotton gin raised the demand for enslaved labor but did not link businesses across distances.", "Interchangeable parts changed how goods were made, not how firms communicated.", "Radio spread news and advertising, but it did not directly let firms run production across regions."], "Comparison"),
        { id: "t91-q1a", skill: "u9", type: "fr", set: "t91-s4", part: "SAQ 1", sub: "a", topic: "9.1",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the two historians' views of what most defines the period since 1980.",
          earns: "States that Passage A stresses the end of the Cold War and foreign policy, while Passage B stresses economic and technological change.",
          yes: ["A focuses on the Cold War's end and America's role in the world, while B focuses on technology, trade, and work.", "A says the rivalry with the Soviet Union shaped the period, but B says economic change shaped it whatever happened overseas."], no: ["They disagree about the period. (No difference is named.)", "A is about the Cold War and B is about the 1970s. (B names the 1970s as a starting point but its argument is about the economy.)"],
          example: "Historian A argues that the end of the Cold War is the main dividing line, because the United States had to decide how to use its position as the only superpower. Historian B argues that technology and global trade changed work and politics more than events overseas did.",
          notExample: "Historian A and Historian B both write about American history after 1980." },
        { id: "t91-q1b", skill: "u9", type: "fr", set: "t91-s4", part: "SAQ 1", sub: "b", topic: "9.1",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain how ONE specific historical event or development from 1980 to the present supports Passage A's interpretation.",
          earns: "Names a specific foreign policy development and links it to the end of the Cold War or its aftermath.",
          yes: ["The Gulf War coalition of 1991, which the United States could lead once the Soviet Union no longer opposed it.", "The NATO interventions in Bosnia and Kosovo in the 1990s, which came after the Cold War ended."], no: ["The growth of the internet. (This supports Passage B.)", "The Cold War. (Too general; no event is named.)"],
          example: "The Gulf War of 1991 supports Passage A. With the Soviet Union no longer a rival, President Bush built a United Nations coalition to drive Iraq out of Kuwait, an example of the United States deciding how to use its position as the leading power.",
          notExample: "Computers changed how businesses worked, which shows that America changed." },
        { id: "t91-q1c", skill: "u9", type: "fr", set: "t91-s4", part: "SAQ 1", sub: "c", topic: "9.1",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain how ONE specific historical event or development from 1980 to the present supports Passage B's interpretation.",
          earns: "Names a specific economic development and links it to changes in work, trade, regions, or politics.",
          yes: ["The North American Free Trade Agreement of 1994, which lowered trade barriers and led some factories to move to Mexico.", "The decline of union membership as manufacturing jobs shrank."], no: ["The fall of the Berlin Wall. (This supports Passage A.)", "The economy changed. (Too general.)"],
          example: "NAFTA, which took effect in 1994, supports Passage B. It lowered trade barriers among the United States, Canada, and Mexico, and some manufacturers moved production to Mexico, which changed where Americans worked and added to political divisions over trade.",
          notExample: "The Soviet Union collapsed in 1991, which changed the economy." },
      ] },
  ],
};
