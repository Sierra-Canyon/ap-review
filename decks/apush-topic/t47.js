// AP U.S. History, Unit 4 topic quiz 4.7: Expanding Democracy.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic: "4.7", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t47-s1": {
    id: "t47-s1", name: "A Whig campaign emblem, 1840", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u4-harrison-tyler-log-cabin.jpg", alt: "A wide woodcut. In the center a log cabin with a chimney stands in a clearing. In front of it, a bareheaded man in plain shirtsleeves and vest (William Henry Harrison, shown as a frontier farmer) shakes hands with a soldier in a tall hat and long coat. A second soldier sits on a wooden barrel and raises a mug to drink. Another barrel in front is labeled \"Hard Cider.\" At right, an American flag on a pole carries the words \"Harrison & Tyler.\" Trees and hills fill the background.", caption: "A Whig campaign emblem from the presidential election of 1840, when the party ran the wealthy general William Henry Harrison as a plain \"log cabin and hard cider\" candidate.", credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ds-00706", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2008661359/" },
      { cite: "Unknown artist, [\"Harrison & Tyler\" campaign emblem], woodcut, 1840. Library of Congress.", url: "https://www.loc.gov/item/2008661359/", kind: "primary" },
    ] }],
  },
  "t47-s2": {
    id: "t47-s2", name: "Pennsylvania's constitution on voting, 1838", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In elections by the citizens, every white freeman of the age of twenty-one years, having resided in the State one year, and in the election district where he offers to vote, ten days immediately proceeding such election, and within two years paid a State or county tax, which shall have been assessed at least ten days before the election, shall enjoy the rights of an elector. ... Provided, That white freemen, citizens of the United States, between the ages of twenty-one and twenty-two years, and having resided in the State one year and in the election district ten days, as aforesaid, shall be entitled to vote, although they shall not have paid taxes." },
      { cite: "Constitution of the Commonwealth of Pennsylvania, 1838, Article III, Section I (Election franchise). Wikisource.", url: "https://en.wikisource.org/wiki/Constitution_of_the_Commonwealth_of_Pennsylvania_1838", kind: "primary" },
    ] }],
  },
  "t47-s3": {
    id: "t47-s3", name: "Mass politics in the 1820s and 1830s", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1831 and 1832, the Anti-Masonic Party, the National Republicans, and the Democrats held national nominating conventions, and these gatherings replaced the congressional caucuses that had once picked candidates behind closed doors. By then most states had also moved to choosing presidential electors by popular vote instead of by the legislature. Parties held rallies, printed campaign newspapers, and rewarded loyal workers with government jobs, a practice critics called the spoils system. Turnout among eligible voters rose from about one in four in 1824 to about eight in ten in 1840." },
      PRACTICE,
    ] }],
  },
  "t47-s4": {
    id: "t47-s4", name: "Where did wider voting begin?", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The expansion of the vote came from the frontier. New Western states such as Indiana, Illinois, and Mississippi entered the Union with few barriers to white male voting, because settlers who had cleared land and faced danger together saw little reason to rank one another by wealth. Older Eastern states, worried about losing citizens to the West, soon lowered their own requirements. The spirit of equality on the frontier reshaped American politics." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The expansion of the vote began mainly in the East, where reformers in older states pressed for change. At constitutional conventions in New York in 1821 and in Virginia in 1829 and 1830, urban workers and small farmers demanded the vote, and parties saw a chance to win new supporters. Western states often copied Eastern models, and some kept requirements such as taxpaying or militia service. The political struggle over who could vote, in cities and in older states, did more to widen the electorate than frontier conditions." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t47", name: "Topic 4.7 Quiz: Expanding Democracy", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t47-m01", "t47-s1", "easy", null,
          "The emblem was most likely designed to appeal to which voters?",
          ["Ordinary white men who admired a plain, frontier style", "Women who had won the vote in several states", "Wealthy Eastern investors who wanted a strong bank", "Native leaders who wanted land protected"],
          ["Correct. The cabin, hard cider, and handshake present Harrison as a man of the people, aimed at the many white men who could now vote.", "Women could not vote in presidential elections in 1840.", "The plain cabin imagery was aimed at ordinary voters and did not appeal to wealthy investors.", "Native nations were not voters, and Harrison was known for frontier campaigns against them."]),
        mcq("t47-m02", "t47-s1", "moderate", "Comparison",
          "Which statement best describes the strategy of the Whigs shown in the emblem?",
          ["Presenting a rich general as a humble man of the people", "Appealing to loyalty to the old Federalist Party", "Openly opposing wider voting rights for white men", "Attacking Jackson's party for backing a national bank"],
          ["Correct. Harrison came from a wealthy family, yet the Whigs showed him as a log cabin farmer to match the folksy appeal that Democrats had used for Jackson.", "The Whigs were a new party in the 1830s, and the emblem does not appeal to Federalist loyalty.", "The Whigs sought the votes of the expanded electorate, not fewer voters.", "Jackson's party had opposed the national bank, so it was the Whigs who favored one."]),
        mcq("t47-m03", "t47-s1", "difficult", "Causation",
          "The style of this emblem most directly reflects which political change?",
          ["A larger electorate, which led parties to use symbols and slogans", "The direct election of senators by the state's voters", "The return of presidential electors to the choice of state legislatures", "The replacement of party conventions with congressional caucuses"],
          ["Correct. By 1840 nearly all white men could vote, so parties competed for millions of voters with rallies, symbols, and slogans such as \"log cabin and hard cider.\"", "Senators were chosen by state legislatures until the Seventeenth Amendment of 1913.", "By 1840 almost every state had moved the choice of electors to the voters, and not back to the legislatures.", "Conventions had replaced congressional caucuses in the 1830s, which is the reverse of this choice."]),
        mcq("t47-m04", "t47-s2", "moderate", "Continuity and Change",
          "Which trend in voting rights does the excerpt reflect?",
          ["White men's voting grew easier, but Black men were excluded", "All men, white and Black, gained an equal right to vote", "Voting depended more on owning land than on paying taxes", "Women gained the right to vote in Pennsylvania in 1838"],
          ["Correct. The clause lets young white men vote without paying taxes, but it limits the vote to white men, a pattern in several states in the 1830s.", "The clause says \"white freeman,\" so it does not give all men the same right.", "The clause requires paying a tax, not owning land, and it eases the requirement for the youngest voters.", "The clause is limited to \"white freeman\" and does not mention women."]),
        mcq("t47-m05", "t47-s2", "difficult", "Continuity and Change",
          "How did the clause change voting in Pennsylvania?",
          ["It took the vote from Black men who had voted before", "It gave women who owned land the right to vote", "It ended the tax requirement for every male voter", "It added a land requirement for voters for the first time"],
          ["Correct. Pennsylvania's earlier constitution of 1790 had said \"freeman,\" and some Black men had voted, but the 1838 constitution limited the vote to \"white\" freemen.", "The clause names men only, and women could not vote in Pennsylvania.", "The clause keeps the requirement of paying a tax and only excuses young men from it.", "The clause asks for a tax, not land, and the state had not required land under its 1790 constitution."]),
        mcq("t47-m06", "t47-s3", "easy", null,
          "According to the passage, what replaced the congressional caucus in choosing presidential candidates?",
          ["National nominating conventions", "Direct primaries held in every state", "Appointment by the Supreme Court", "Choice by the Senate alone"],
          ["Correct. The passage says that conventions in 1831 and 1832 replaced the caucuses that had picked candidates in private.", "Direct primaries did not come until the early 1900s.", "The Court has no role in choosing candidates.", "The passage says candidates were chosen at party conventions, not by the Senate."]),
        mcq("t47-m07", "t47-s3", "moderate", null,
          "Which statement best describes the spoils system?",
          ["Rewarding party supporters with government jobs", "Dividing captured land among veterans", "Hiring officials by civil service examination", "Sharing the federal surplus equally among the states"],
          ["Correct. Under the spoils system, a winning party gave offices to its loyal workers, and it grew in the Jackson years.", "Land grants to veterans were a different policy, and they were not the spoils system.", "Civil service examinations came with the Pendleton Act of 1883 as a reform against the spoils system.", "The distribution of the federal surplus among the states was the Deposit Act of 1836, which was unrelated."]),
        mcq("t47-m08", "t47-s3", "moderate", "Causation",
          "Which factor best explains the rise in turnout described in the passage?",
          ["Wider suffrage and parties that mobilized voters", "A constitutional amendment requiring citizens to vote", "The end of the Electoral College in most of the states", "The vote for women in several Western states and territories"],
          ["Correct. More white men could vote, and the parties worked to bring them to the polls with rallies, newspapers, and patronage.", "No amendment required voting in this period.", "The Electoral College remained in place, and more states moved to the popular choice of electors.", "Women did not vote in presidential elections before 1848."]),
        { id: "t47-q1a", skill: "u4", type: "fr", set: "t47-s4", part: "SAQ 1", sub: "a", topic: "4.7",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of where the expansion of voting rights began.",
          earns: "Describes a difference: Passage 1 says the expansion began on the frontier, and Passage 2 says it began in the East through reform and party competition.",
          yes: ["Passage 1 argues that new Western states led the way and the East followed, while Passage 2 argues that Eastern reformers and conventions led the way.", "Passage 1 credits frontier equality, while Passage 2 credits political struggles in cities and older states."],
          no: ["Both passages discuss voting (a similarity, not a difference).", "Passage 2 mentions New York (names one detail and does not state a difference)."],
          example: "Passage 1 argues that the spread of voting rights began in the West, where settlers saw little reason to rank each other by wealth. Passage 2 argues that it began in the East, where workers and small farmers pressed older states at constitutional conventions.",
          notExample: "Both historians say that more white men could vote." },
        { id: "t47-q1b", skill: "u4", type: "fr", set: "t47-s4", part: "SAQ 1", sub: "b", topic: "4.7",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1790 to 1850, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
          earns: "Names specific evidence of open voting rules or frontier political culture in the West and explains how it supports the claim.",
          yes: ["Alabama's constitution of 1819 gave the vote to white men with a short residence and no property test, which shows new Western states began with open rules.", "Andrew Jackson, a Tennessee frontiersman, drew strong support in the new Western states in 1828, which suggests that frontier voters wanted a politics of equality."],
          no: ["The West was open (too general).", "Women voted in Wyoming in 1869 (outside the dates)."],
          example: "Alabama entered the Union in 1819 with a constitution that let white men vote without owning property. That supports Passage 1, because it shows a new Western state starting with wide voting rights.",
          notExample: "People went west to find land." },
        { id: "t47-q1c", skill: "u4", type: "fr", set: "t47-s4", part: "SAQ 1", sub: "c", topic: "4.7",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1790 to 1850, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
          earns: "Names specific evidence of Eastern reform pressure or party competition and explains how it widened the electorate.",
          yes: ["Workingmen's parties of 1829 and 1830 in Philadelphia and New York pressed for the interests of wage earners, which shows that city workers pushed for political change.", "Martin Van Buren's party organization in New York sought new voters, which shows that party competition widened the electorate.", "The Massachusetts constitutional convention of 1820 and 1821 debated and lowered property rules for voting, which shows reform in an older state."],
          no: ["The East had more people (too general).", "Texas allowed all white men to vote in 1836 (a Western case that does not support Passage 2)."],
          example: "In 1829 and 1830, workingmen's parties in Philadelphia and New York organized wage earners to demand reforms. This supports Passage 2 because it shows that urban workers in the East pressed for a greater voice in politics.",
          notExample: "The Democratic Party was formed in the 1820s." },
      ] },
  ],
};
