// AP U.S. History, Topic 9.2 quiz (Reagan and Conservatism): 8 multiple choice and one short-answer question on a primary text.
const ID = "t92";
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";
const m = (n, set, diff, question, choices, why, reasoning) => ({ id: `${ID}-m0${n}`, skill: "u9", type: "mcq", set: `${ID}-s${set}`, topic: "9.2", difficulty: diff, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t92-s1": {
    id: "t92-s1", name: "Reagan signs the Martin Luther King holiday bill, 1983", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "In one city, a rule required all blacks to sit in the rear of public buses. But in 1955, when a brave woman named Rosa Parks was told to move to the back of the bus, she said, \"No.\" A young minister in a local Baptist church, Martin Luther King, then organized a boycott of the bus company—a boycott that stunned the country. Within 6 months the courts had ruled the segregation of public transportation unconstitutional." },
      { p: "Dr. King had awakened something strong and true, a sense that true justice must be colorblind, and that among white and black Americans, as he put it, \"Their destiny is tied up with our destiny, and their freedom is inextricably bound to our freedom; we cannot walk alone.\"" },
      { cite: "Ronald Reagan, Remarks on Signing the Bill Making the Birthday of Martin Luther King, Jr., a National Holiday, November 2, 1983.", url: "https://www.presidency.ucsb.edu/documents/remarks-signing-the-bill-making-the-birthday-martin-luther-king-jr-national-holiday", kind: "primary" },
    ] }],
  },
  "t92-s2": {
    id: "t92-s2", name: "The coalition behind Reagan's election, 1980", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "The conservative coalition that elected Ronald Reagan in 1980 joined groups that did not always agree. Business leaders and free-market economists wanted lower taxes and fewer regulations. Evangelical Protestants, organized in groups such as the Moral Majority, founded in 1979, opposed abortion after Roe v. Wade (1973) and opposed the Equal Rights Amendment, and they sought a larger role for religion in public life. Foreign policy hawks wanted a stronger military and a tougher stance toward the Soviet Union. Many white working-class Democrats, often called Reagan Democrats, joined out of anger at inflation, high taxes, and some Great Society programs." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t92-s3": {
    id: "t92-s3", name: "A historian on Reagan's economic program", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "Reagan's economic program had four main parts: large cuts in income tax rates in 1981, cuts in some domestic spending, less regulation of industry, and, at the Federal Reserve, the high interest rates that Chairman Paul Volcker had begun in 1979 to fight inflation. Inflation fell sharply, but the country suffered a deep recession in 1981 and 1982, when unemployment passed 10 percent. Defense spending also rose sharply, and federal deficits grew through the decade. Supporters credit the program with the long expansion that began in 1982, while critics point to the deficits and to widening gaps between rich and poor." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t92-s4": {
    id: "t92-s4", name: "Reagan signs the Tax Reform Act, 1986", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "When I sign this bill into law, America will have the lowest marginal tax rates and the most modern tax code among major industrialized nations, one that encourages risk-taking, innovation, and that old American spirit of enterprise. We'll be refueling the American growth economy with the kind of incentives that helped create record new businesses and nearly 11.7 million jobs in just 46 months. ... But in our lifetime we've seen marginal tax rates skyrocket as high as 90 percent, and not even the poor have been spared. As tax rates escalated, the tax code grew ever more tangled and complex, a haven for special interests and tax manipulators, but an impossible frustration for everybody else." },
      { cite: "Ronald Reagan, Remarks on Signing the Tax Reform Act of 1986, October 22, 1986.", url: "https://www.presidency.ucsb.edu/documents/remarks-signing-the-tax-reform-act-1986", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t92", name: "Topic 9.2 Quiz: Reagan and Conservatism", group: "Unit 9: 1980 to the Present",
      items: [
        m(1, 1, "easy", "In what city did the bus boycott that the excerpt describes take place?",
          ["Montgomery, Alabama", "Birmingham, Alabama", "Little Rock, Arkansas", "Selma, Alabama"],
          ["Correct. Rosa Parks's arrest in December 1955 led to the Montgomery bus boycott, which King helped organize.", "Birmingham was the site of the 1963 campaign against segregation, not the bus boycott.", "Little Rock was the site of the 1957 school integration crisis.", "Selma was the site of the 1965 voting rights marches."]),
        m(2, 1, "easy", "Which tactic of the civil rights movement does the excerpt describe?",
          ["an economic boycott by Black bus riders", "a march on the state capital", "a sit-in at a lunch counter", "a registration drive for Black voters"],
          ["Correct. Montgomery's Black residents stopped riding the buses, which cut the bus company's income and pressed it to end segregated seating.", "Marches came later, including the 1963 March on Washington and the 1965 Selma march.", "Lunch counter sit-ins began in Greensboro in 1960.", "Registration drives, such as Freedom Summer in 1964, were a different campaign."]),
        m(3, 1, "difficult", "How did many conservatives in the 1980s use the idea, quoted in the excerpt, that justice \"must be colorblind\"?",
          ["to argue against racial preferences such as affirmative action", "to argue for the repeal of the Civil Rights Act of 1964 by Congress", "to argue for federal quotas in hiring and college admission", "to argue against any extension of the Voting Rights Act in 1982"],
          ["Correct. Reagan's supporters often argued that the law should not treat people differently by race, and they used that view to oppose racial preferences and quotas.", "The Reagan administration did not seek to repeal the Civil Rights Act of 1964.", "Quotas treat people by race, so the colorblind view was used against them.", "Reagan signed the 1982 extension of the Voting Rights Act."], "Continuity and Change"),
        m(4, 2, "easy", "According to the passage, which group organized the Moral Majority?",
          ["evangelical Christians", "business leaders and economists", "foreign policy hawks in Congress", "white working-class Reagan Democrats"],
          ["Correct. Jerry Falwell and other evangelical leaders founded the Moral Majority in 1979 to bring conservative Christian voters into politics.", "Business leaders were drawn by lower taxes and fewer regulations.", "Foreign policy hawks wanted a stronger military.", "Reagan Democrats were white working-class voters who left the Democratic Party."]),
        m(5, 2, "moderate", "Which action by President Reagan most directly served the aims of the business leaders in the coalition?",
          ["the 1981 cut in income tax rates", "the creation of the Department of Education", "the expansion of the Great Society", "the signing of the Voting Rights Act"],
          ["Correct. The Economic Recovery Tax Act of 1981 cut individual income tax rates, a central goal of business leaders and free-market economists.", "President Carter created the Department of Education in 1979, and Reagan's supporters wanted to abolish it.", "Reagan sought to cut Great Society programs, not expand them.", "The Voting Rights Act was passed in 1965 under President Johnson."]),
        m(6, 2, "difficult", "Which earlier political alliance of very different groups most resembled the coalition in the passage?",
          ["the New Deal coalition of Southern whites and urban workers", "the Federalist alliance of merchants and New England clergy", "the Populist alliance of farmers in the Plains and the South", "the Whig alliance of Northern manufacturers and Southern planters"],
          ["Correct. Like Reagan's coalition, the New Deal coalition held together groups that disagreed on some issues, and it dominated national politics for decades.", "The Federalists were an alliance of the 1790s with a narrower base.", "The Populists were mostly farmers and lasted only a few years in the 1890s.", "The Whigs were mostly a party of the 1830s and 1840s and did not match this coalition."], "Comparison"),
        m(7, 3, "moderate", "According to the passage, which policy most directly brought inflation down?",
          ["high interest rates set by the Federal Reserve", "the 1981 cut in income tax rates for individuals", "the reduction in regulation of industry as a whole", "the rise in defense spending under Reagan"],
          ["Correct. Chairman Paul Volcker's tight money policy raised interest rates and broke the inflation of the 1970s, at the price of the 1981 and 1982 recession.", "The tax cut was meant to encourage investment and growth, not to lower prices directly.", "Less regulation was meant to lower business costs over time, and it did not stop inflation.", "More defense spending adds to demand and does not lower prices."], "Causation"),
        m(8, 3, "moderate", "Which part of the program most clearly worked against Reagan's goal of a smaller federal government?",
          ["higher defense spending, which added to the deficit", "the cut in income tax rates in 1981 for all brackets", "the reduction in regulation of industry and banking", "the high interest rates the Federal Reserve set in 1981"],
          ["Correct. Large increases in military spending kept federal spending high and, with the tax cuts, produced large deficits.", "Tax cuts fit the goal of limiting what the government collects.", "Less regulation fit the goal of limiting government's role in the economy.", "The Federal Reserve's policy aimed at inflation and was set by the Fed, not by the president."], "Causation"),
        { id: "t92-q1a", skill: "u9", type: "fr", set: "t92-s4", part: "SAQ 2", sub: "a", topic: "9.2",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Describe ONE argument Reagan makes in the excerpt in favor of the Tax Reform Act of 1986.",
          earns: "Describes an argument from the excerpt, such as lower rates encouraging enterprise, a simpler code, or the old system being complex and unfair.",
          yes: ["He says lower marginal tax rates will encourage risk-taking, innovation, and enterprise.", "He argues that the old code was tangled and complex and helped special interests."], no: ["He signs the bill. (Not an argument.)", "He wants to raise taxes on the rich. (Contradicts the excerpt.)"],
          example: "Reagan argues that the new law will give America the lowest marginal tax rates among major industrialized nations, which will encourage risk-taking and enterprise and keep the economy growing.",
          notExample: "Reagan was a Republican president in the 1980s." },
        { id: "t92-q1b", skill: "u9", type: "fr", set: "t92-s4", part: "SAQ 2", sub: "b", topic: "9.2",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain how the ideas in the excerpt reflect the economic thinking known as supply-side economics.",
          earns: "Connects lower tax rates to the claim that they encourage investment, work, and growth.",
          yes: ["Supply-siders held that lower tax rates give people reasons to work, save, and invest, which raises growth, as the excerpt says about incentives.", "The excerpt claims that lowering rates will create businesses and jobs, which is the supply-side belief."], no: ["Supply-side economics wanted government to hire workers. (That is the New Deal approach.)", "Reagan lowered taxes. (Describes the action but does not explain the idea.)"],
          example: "Supply-side economics holds that cutting tax rates raises growth by rewarding work, saving, and investment. Reagan reflects this when he says the new code will encourage risk-taking and enterprise and refuel the growth economy with incentives.",
          notExample: "Supply-side economics says that the government should spend more to stimulate demand." },
        { id: "t92-q1c", skill: "u9", type: "fr", set: "t92-s4", part: "SAQ 2", sub: "c", topic: "9.2",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that critics in the 1980s challenged the results of Reagan's economic policies, using evidence NOT found in the excerpt.",
          earns: "Names a specific criticism with evidence, such as growing federal deficits, cuts to programs for the poor, or widening inequality.",
          yes: ["Critics pointed to federal deficits, which grew because tax cuts and higher defense spending came with only partial cuts in other spending.", "Critics said cuts in programs such as food stamps and aid to the poor hurt low-income families while tax cuts helped the wealthy."], no: ["Critics said the economy grew too fast. (Not a criticism of the period.)", "Critics disliked Reagan. (No evidence.)"],
          example: "Critics pointed to the growing federal deficit. The 1981 tax cuts and the military buildup were not matched by equal spending cuts, so the national debt grew sharply during the 1980s.",
          notExample: "Critics said the tax cuts were too small to matter." },
      ] },
  ],
};
