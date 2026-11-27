// AP U.S. History, Unit 4 topic quiz 4.3: Politics and Regional Interests.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic: "4.3", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t43-s1": {
    id: "t43-s1", name: "The Tariff of 1828", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "That, from and after the first day of September, one thousand eight hundred and twenty-eight, in lieu of the duties now imposed by law, on the importation of the articles hereinafter mentioned, there shall be levied, collected, and paid, the following duties; that is to say: ... First. On iron in bars or bolts, not manufactured, in whole or in part, by rolling, one cent per pound. ... Sixth. On axes, adzes, drawing knives, cutting knives, sickels, or reaping hooks, scythes, spades, shovels, squares, of iron or steel, bridle bits of all descriptions, steelyards and scale beams, socket chisels, vices, and screws of iron for wood, called wood screws, ten per cent. ad valorem, in addition to the present rates of duty." },
      { cite: "An Act in alteration of the several acts imposing duties on imports, May 19, 1828, United States Statutes at Large, vol. 4, 20th Congress, 1st session, chap. 55. Wikisource.", url: "https://en.wikisource.org/wiki/United_States_Statutes_at_Large/Volume_4/20th_Congress/1st_Session/Chapter_55", kind: "primary" },
    ] }],
  },
  "t43-s2": {
    id: "t43-s2", name: "The American System", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "After the War of 1812, Henry Clay urged Congress to adopt a program he called the American System. A protective tariff would shield young factories from British competition, a national bank would supply a steady currency, and federal money for roads and canals would link Western farms to Eastern markets. Support followed regional lines. Northeastern manufacturers and many Western farmers backed the plan, while many Southern planters, who sold cotton abroad and bought manufactured goods, saw little benefit. The Tariff of 1816 and the Second Bank passed, but Presidents Madison and Monroe questioned large road projects because they doubted that the Constitution gave Congress the power to build them, and the program never became a complete national plan." },
      PRACTICE,
    ] }],
  },
  "t43-s3": {
    id: "t43-s3", name: "The election of 1824", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the presidential election of 1824, four candidates from different regions won electoral votes: Andrew Jackson of Tennessee, John Quincy Adams of Massachusetts, William Crawford of Georgia, and Henry Clay of Kentucky. All were Democratic-Republicans, and each drew most of his support from his own region. Jackson won the most electoral and popular votes, but no candidate had a majority of electors. Under the Twelfth Amendment, the House of Representatives chose among the top three. Clay, who had finished fourth, urged his supporters to back Adams, and the House elected Adams. When Adams then named Clay secretary of state, Jackson's supporters charged that the two men had made a \"corrupt bargain.\"" },
      PRACTICE,
    ] }],
  },
  "t43-s4": {
    id: "t43-s4", name: "Amendments proposed by the Hartford Convention, 1814", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "First.-Representatives and direct taxes shall be apportioned among the several States which may be included within this union, according to their respective numbers of free persons, including those bound to serve for a term of years, and excluding Indians not taxed, and all other persons. ... Third.-Congress shall not have power to lay any embargo on the ships or vessels of the citizens of the United States, in the ports or harbors thereof, for more than sixty days. ... Seventh.-The same person shall not be elected President of the United States a second time; nor shall the President be elected from the same State two terms in succession." },
      { cite: "Amendments to the Constitution Proposed by the Hartford Convention, 1814. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/19th_century/hartconv.asp", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t43", name: "Topic 4.3 Quiz: Politics and Regional Interests", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t43-m01", "t43-s1", "easy", null,
          "The duties listed in the excerpt would most directly benefit which group?",
          ["American makers of iron and tools", "Southern cotton exporters and planters", "British ironmasters selling in the United States", "Northern shipowners who carried imported goods"],
          ["Correct. Duties on imported iron and tools made foreign goods cost more, so American producers faced less competition.", "Cotton exporters depended on foreign trade and bought manufactured goods, so higher duties raised their costs.", "British ironmasters were the competitors whom the duties were meant to keep out.", "Shipowners who carried imports lost business when high duties cut imports."]),
        mcq("t43-m02", "t43-s1", "moderate", "Causation",
          "Which was a main Southern objection to tariffs like the one in the excerpt?",
          ["Planters paid higher prices and feared lost cotton sales", "The tariff raised money only for Southern projects", "The tariff banned the export of cotton to Britain", "The tariff favored Western farmers over Southern ones"],
          ["Correct. Southerners bought many manufactured goods and sold cotton to Britain, and they argued that high duties raised their costs and threatened foreign markets while benefiting Northern industry.", "The tariff was not tied to Southern projects, and Southerners argued that its benefits went to the North.", "The act taxed imports and did not prohibit exports.", "The main complaint was that the tariff helped Northern manufacturers, not that it favored Western farmers."]),
        mcq("t43-m03", "t43-s1", "difficult", "Causation",
          "Which argument did South Carolina leaders use to resist laws like this one?",
          ["A state could declare a federal law void within its borders", "Only the Supreme Court could judge whether such laws were valid", "Settlers in each territory should decide the question", "Congress had no power to tax imports at all"],
          ["Correct. John C. Calhoun's South Carolina Exposition and Protest (1828) argued that a state could nullify a federal law it judged unconstitutional, the idea behind South Carolina's Ordinance of Nullification of 1832.", "That view favors the national courts, which South Carolina's leaders rejected on this question.", "Popular sovereignty for territories was a later idea in the slavery debate and had no part in the tariff dispute.", "The Constitution gives Congress the power to tax imports, and Southern leaders argued only that protective rates went beyond that power."]),
        mcq("t43-m04", "t43-s2", "easy", null,
          "Which goal is most clearly described in the passage?",
          ["Linking the regions into one national market", "Cutting federal spending and taxes to a very low level", "Ending federal sales of public land in the West", "Removing all duties on imported goods"],
          ["Correct. The tariff, bank, and roads and canals were meant to tie Western farms, Eastern cities, and Northern factories into one national economy.", "The plan called for federal money for roads and canals, so it did not cut spending.", "The passage does not mention land sales.", "The plan included a protective tariff, so it did not remove duties."]),
        mcq("t43-m05", "t43-s2", "moderate", "Causation",
          "Why did Madison and Monroe question federal road projects?",
          ["They doubted the Constitution let Congress build them", "They feared that roads would help a British invasion", "They believed the states had built enough roads", "They wanted the money for the army"],
          ["Correct. Madison vetoed the Bonus Bill in 1817 and Monroe vetoed a bill for the Cumberland Road in 1822, each on constitutional grounds, though both favored better roads.", "Roads were not seen as a military risk in these debates, and the objection was constitutional.", "Both men thought better roads were needed, and their objection was about federal power.", "The vetoes were stated in terms of constitutional power, not military spending."]),
        mcq("t43-m06", "t43-s2", "difficult", "Comparison",
          "The regional pattern of support and opposition in the passage most closely resembles the response to which earlier program?",
          ["Hamilton's financial plan of the early 1790s", "The purchase of Louisiana from France in 1803", "The Embargo Act of 1807 on foreign trade", "The Alien and Sedition Acts of 1798 on dissent"],
          ["Correct. Hamilton's bank, tariff, and funding plan helped Northern commercial interests, and many Southerners opposed it as favoring the North and stretching federal power.", "The Louisiana Purchase divided Federalists and Republicans mainly over constitutional power, not over a program of economic aid.", "The Embargo Act hurt New England shipping, but it was a trade restriction and not an economic development program.", "The Alien and Sedition Acts were about security and dissent, and the split over them was between parties."]),
        mcq("t43-m07", "t43-s3", "moderate", "Causation",
          "Why was the House of Representatives left to choose the president in 1824?",
          ["No candidate won a majority of electoral votes", "Jackson refused to accept the result of the vote", "The Twelfth Amendment barred candidates from the South", "Several states did not hold elections that year"],
          ["Correct. Four candidates split the electoral vote, and the Twelfth Amendment sends the election to the House when no one has a majority.", "Jackson had the most votes but did not refuse the result, and the amendment's rules, not his choice, sent the election to the House.", "The Twelfth Amendment set voting rules and did not bar candidates by region.", "The states did hold elections, which is how the electoral votes were won."]),
        mcq("t43-m08", "t43-s3", "moderate", "Causation",
          "The election of 1824 most directly contributed to which development?",
          ["The split of the Democratic-Republicans into rival camps", "The return of the Federalist Party to national power", "The formation of the Whig Party as Jackson's rival", "The end of the Electoral College as a method of choice"],
          ["Correct. Jackson's supporters, angry over the \"corrupt bargain,\" organized against Adams and built the coalition that became the Democratic Party in 1828.", "The Federalists had faded after the War of 1812 and did not return to power.", "The Whigs formed in the 1830s in opposition to Jackson's presidency.", "The Electoral College remained in use, and the election showed how it could fail to produce a majority."]),
        { id: "t43-q1a", skill: "u4", type: "fr", set: "t43-s4", part: "SAQ 1", sub: "a", topic: "4.3",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Identify ONE regional concern that is reflected in the amendments proposed by the Hartford Convention.",
          earns: "Identifies a concern that appears in the excerpt, such as the fear that the South had too much power, that embargoes hurt New England trade, or that Virginia presidents dominated.",
          yes: ["New England feared that the three-fifths rule gave slaveholding states too much power in Congress.", "New England merchants resented embargoes that cut off their foreign trade.", "New England leaders wanted to end the long run of presidents from Virginia."],
          no: ["The delegates met in Hartford (a fact, not a concern).", "They disliked the war (too general and not tied to the excerpt)."],
          example: "The first amendment would end counting enslaved people for representation, which shows New England's concern that the South held too much power in the national government.",
          notExample: "The convention happened in Connecticut in 1814." },
        { id: "t43-q1b", skill: "u4", type: "fr", set: "t43-s4", part: "SAQ 1", sub: "b", topic: "4.3",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that the Embargo Act of 1807 or the War of 1812 contributed to the proposals in the excerpt.",
          earns: "Explains how the embargo or the war harmed New England's economy or political position and led to the proposals.",
          yes: ["The Embargo Act of 1807 closed foreign trade, which hurt New England shipping and led delegates to propose limits on embargoes.", "The War of 1812 disrupted trade and left New England feeling that a Republican government run by Southern and Western interests was ignoring its needs."],
          no: ["There was a war (too general).", "Britain won the war (inaccurate and not an explanation)."],
          example: "The Embargo Act of 1807 and the war's British blockade hurt New England's ship owners and merchants. Delegates at Hartford wanted to limit embargoes to sixty days to make sure that the government could not damage their trade again.",
          notExample: "The Hartford Convention was held because Americans were at war." },
        { id: "t43-q1c", skill: "u4", type: "fr", set: "t43-s4", part: "SAQ 1", sub: "c", topic: "4.3",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that the Hartford Convention affected national politics after 1815.",
          earns: "Explains an effect, such as the discrediting and collapse of the Federalist Party or the rise of one-party politics in the Era of Good Feelings.",
          yes: ["News of the Treaty of Ghent and Jackson's victory at New Orleans made the convention look disloyal, which damaged the Federalists and sped their decline.", "With the Federalists discredited, the Democratic-Republicans dominated national politics, which led to the one-party Era of Good Feelings under Monroe."],
          no: ["The proposals were adopted as amendments (inaccurate).", "New England left the Union (inaccurate)."],
          example: "The convention ended just as the war ended, and the Federalists who attended were accused of disloyalty. The party lost most of its strength, and the Democratic-Republicans met almost no opposition in the elections of 1816 and 1820.",
          notExample: "The Hartford Convention was important to New England." },
      ] },
  ],
};
