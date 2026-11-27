// AP U.S. History, Topic 9.4 quiz (A Changing Economy): 8 multiple choice and one short-answer question on secondary text sources.
const ID = "t94";
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";
const LOC = "public domain, Library of Congress (no known restrictions on publication)";
const m = (n, set, diff, question, choices, why, reasoning) => ({ id: `${ID}-m0${n}`, skill: "u9", type: "mcq", set: `${ID}-s${set}`, topic: "9.4", difficulty: diff, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t94-s1": {
    id: "t94-s1", name: "Clinton on trade with China, 2000", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "Again, I want to emphasize what has already been said. Congress will not be voting on whether China will join the WTO. Congress can only decide whether the United States will share in the economic benefits of China joining the WTO. A vote against PNTR will cost America jobs, as our competitors in Europe, Asia, and elsewhere capture Chinese markets that we otherwise would have served. ... Economically, this agreement is the equivalent of a one-way street. It requires China to open its markets—with a fifth of the world's population, potentially the biggest markets in the world—to both our products and services in unprecedented new ways. All we do is to agree to maintain the present access which China enjoys." },
      { cite: "William J. Clinton, Remarks at the Paul H. Nitze School of Advanced International Studies, March 8, 2000.", url: "https://www.presidency.ucsb.edu/documents/remarks-the-paul-h-nitze-school-advanced-international-studies", kind: "primary" },
    ] }],
  },
  "t94-s2": {
    id: "t94-s2", name: "Robert Poli at the Labor Day parade, 1981", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u9-patco-poli-labor-day-1981.jpg", alt: "A vertical color photograph. A gray-haired, bearded man in large glasses and a gray suit, with a small American flag tucked in his lapel, raises his open hand high to wave to a crowd; another raised hand appears behind his. Behind him hangs a large round banner showing two clasped hands, the emblem of organized labor, with the words Labor's Centennial and AFL-CIO and the dates 1881 to 1981 around the edge. An American flag and building columns are in the background.", caption: "A photograph by Bernard Gotfryd of Robert Poli, president of the Professional Air Traffic Controllers Organization (PATCO), at New York's Labor Day parade in September 1981, a month after President Reagan fired more than 11,000 striking air traffic controllers.", credit: "Library of Congress, Prints and Photographs Division, Bernard Gotfryd Collection, LC-DIG-gtfy-08504", license: LOC, url: "https://www.loc.gov/item/2020738045/" },
      { cite: "Bernard Gotfryd, [Robert Poli, Air Traffic Controllers Union, Labor Day Parade, New York], photograph for Newsweek, September 1981. Library of Congress.", url: "https://www.loc.gov/item/2020738045/", kind: "primary" },
    ] }],
  },
  "t94-s3": {
    id: "t94-s3", name: "A historian on financial deregulation", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "Beginning in the 1980s, Congress and federal regulators loosened rules that had separated parts of the financial industry. A law of 1980 phased out limits on the interest rates that banks could pay. In 1999, the Gramm-Leach-Bliley Act repealed parts of the Glass-Steagall Act of 1933, which had kept commercial banks apart from investment banks and insurance companies. Supporters argued that larger and more flexible firms would help American banks compete around the world. Critics warned that the new structure would let firms take greater risks with the money of ordinary depositors." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t94-s4": {
    id: "t94-s4", name: "Two historians on the boom of the 1990s", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage A", blocks: [
        { p: "The boom of the 1990s was above all a technological boom. Computers, software, and the internet raised the productivity of American workers, created new industries, and drew huge investment into new companies. Growth came from the private sector's ability to turn new inventions into new products, and the rising stock market reflected confidence in that process." },
        { cite: PRACTICE, kind: "practice" },
      ] },
      { title: "Passage B", blocks: [
        { p: "Government policy deserves much of the credit for the boom of the 1990s. The deficit reduction plan of 1993 helped lower interest rates, the Federal Reserve under Alan Greenspan kept inflation low while the economy grew, and trade agreements such as NAFTA opened new markets for American goods. Sound public policy created the conditions in which new technology could pay off." },
        { cite: PRACTICE, kind: "practice" },
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t94", name: "Topic 9.4 Quiz: A Changing Economy", group: "Unit 9: 1980 to the Present",
      items: [
        m(1, 1, "easy", "What is President Clinton's main argument in the excerpt?",
          ["Trade status for China would help American jobs and exports.", "The United States should stay out of the World Trade Organization.", "Congress should vote on whether China may join the WTO.", "American tariffs on Chinese goods should be raised sharply."],
          ["Correct. Clinton argues that permanent normal trade relations would let American firms sell in China's market, while a vote against would send that market to competitors.", "Clinton supports the WTO and wants China in it.", "Clinton says Congress will not vote on China's membership, only on American trade status.", "Clinton wants lower barriers, not higher tariffs."]),
        m(2, 1, "moderate", "Which criticism of the trade policy in the excerpt was most common in the early 2000s?",
          ["It sent American factory jobs to lower-wage countries.", "It gave the Chinese government control of American banks.", "It raised tariffs on American farm goods sold abroad.", "It ended American membership in the World Trade Organization."],
          ["Correct. Labor unions and many members of Congress argued that opening trade with China would lead firms to move factory work overseas.", "Trade status did not give China control of American banks.", "The agreement lowered Chinese tariffs on American goods.", "The agreement joined the United States and China in the WTO."], "Causation"),
        m(3, 1, "difficult", "Which earlier agreement is most similar in purpose to the policy described in the excerpt?",
          ["the North American Free Trade Agreement of 1994 with Canada and Mexico", "the Smoot-Hawley Tariff of 1930 on imported goods", "the Dingley Tariff of 1897 on imported goods", "the Embargo Act of 1807 on American exports"],
          ["Correct. NAFTA and the China trade policy both lowered trade barriers to expand exports and were opposed by critics who feared job losses.", "The Smoot-Hawley Tariff raised tariffs sharply and aimed to protect American farms and factories.", "The Dingley Tariff raised duties to protect American industry.", "The Embargo Act of 1807 stopped American exports to Europe."], "Comparison"),
        m(4, 2, "easy", "Why did President Reagan fire the striking air traffic controllers in August 1981?",
          ["They were federal employees who had struck in violation of the law.", "They had demanded that the federal government end deregulation.", "They had refused to fly during the energy crisis.", "They had joined a strike organized by the AFL-CIO against all government jobs."],
          ["Correct. Federal workers were forbidden to strike. Reagan gave the controllers two days to return and then fired more than 11,000 who stayed out.", "The controllers struck over pay, hours, and conditions.", "The energy crisis was in the 1970s.", "The strike was by the controllers' own union, PATCO."]),
        m(5, 2, "moderate", "Which was a long-term effect of the response to the PATCO strike on the labor movement?",
          ["Employers became more willing to replace striking workers.", "Congress passed a law protecting the right of federal workers to strike.", "Union membership grew rapidly in the 1980s.", "The AFL-CIO merged with the Republican Party."],
          ["Correct. The firing showed that the government and employers could replace strikers, and strikes became less common while union membership continued to fall.", "Federal workers still could not legally strike.", "Union membership fell during the 1980s.", "The AFL-CIO remained a separate labor organization."], "Causation"),
        m(6, 2, "difficult", "Which earlier government action in a labor dispute is most similar to the response to the PATCO strike?",
          ["President Cleveland sending troops against Pullman strikers in 1894", "President Roosevelt arbitrating the coal strike of 1902", "Congress passing the Wagner Act protecting unions in 1935", "Congress passing the Fair Labor Standards Act of 1938"],
          ["Correct. In both cases the federal government took the side of the employer and used its power to break a strike.", "Roosevelt pressed the coal owners to accept arbitration, which favored the miners.", "The Wagner Act protected the right of workers to organize and bargain.", "The Fair Labor Standards Act set a minimum wage and maximum hours."], "Comparison"),
        m(7, 3, "moderate", "According to the passage, which change did the Gramm-Leach-Bliley Act of 1999 make?",
          ["It let banks, investment firms, and insurers combine into one company.", "It gave the federal government control of large banks.", "It put new limits on the interest rates banks could pay.", "It created the Federal Reserve System to oversee banks."],
          ["Correct. The act repealed parts of Glass-Steagall that had kept commercial banks apart from investment banks and insurers.", "The act did not give the government control of banks.", "The 1980 law phased out limits on interest rates.", "The Federal Reserve was created in 1913."]),
        m(8, 3, "moderate", "Which later event did critics most often connect to the deregulation described in the passage?",
          ["the financial crisis of 2007 and 2008", "the stock market crash of 1929", "the oil embargo of 1973", "the Panic of 1907"],
          ["Correct. After the housing bubble burst in 2007 and 2008, critics said looser rules had let financial firms take too much risk.", "The crash of 1929 came before these laws and led to Glass-Steagall in 1933.", "The 1973 oil embargo came before the laws in the passage.", "The Panic of 1907 came before the Federal Reserve existed."], "Causation"),
        { id: "t94-q1a", skill: "u9", type: "fr", set: "t94-s4", part: "SAQ 1", sub: "a", topic: "9.4",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the two historians' explanations of the boom of the 1990s.",
          earns: "States that Passage A credits technology and private business, while Passage B credits government policy.",
          yes: ["A credits new technology and private business, but B credits government actions such as deficit reduction and trade deals.", "A says the boom came from computers and the internet, while B says it came from sound public policy."], no: ["They disagree about the 1990s. (No difference named.)", "Both passages discuss NAFTA. (Only Passage B does.)"],
          example: "Historian A says the boom came from technology, such as computers and the internet, and from private companies that turned inventions into products. Historian B says government policy, including deficit reduction and trade agreements, created the conditions for growth.",
          notExample: "Historian A and Historian B both describe the American economy." },
        { id: "t94-q1b", skill: "u9", type: "fr", set: "t94-s4", part: "SAQ 1", sub: "b", topic: "9.4",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain how ONE specific historical development from 1980 to 2000 supports Passage A's interpretation.",
          earns: "Names a specific technological or business development and links it to economic growth.",
          yes: ["The spread of the World Wide Web and the dot-com stock boom drew large investment into new technology companies.", "The growth of personal computers and software firms such as Microsoft raised workers' productivity."], no: ["The Federal Reserve kept inflation low. (Supports Passage B.)", "The economy grew in the 1990s. (Restates the topic.)"],
          example: "The rise of the World Wide Web in the mid-1990s supports Passage A. Internet companies drew large investment, and businesses used computer networks to raise productivity, which fueled the stock market and growth.",
          notExample: "Technology is important to the economy." },
        { id: "t94-q1c", skill: "u9", type: "fr", set: "t94-s4", part: "SAQ 1", sub: "c", topic: "9.4",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain how ONE specific historical development from 1980 to 2000 supports Passage B's interpretation.",
          earns: "Names a specific government policy and links it to economic growth.",
          yes: ["The North American Free Trade Agreement of 1994 opened new markets for American goods.", "The 1993 budget law cut the deficit, which helped keep interest rates low."], no: ["The invention of the web browser. (Supports Passage A.)", "Clinton was president. (Not a policy.)"],
          example: "The 1993 deficit reduction plan supports Passage B. By lowering federal borrowing, it helped keep interest rates down, which encouraged businesses to invest and expand during the 1990s.",
          notExample: "The government passed laws in the 1990s." },
      ] },
  ],
};
