// AP U.S. History, Unit 7 topic quiz 7.15: Comparison of the Period.
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.15", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";

export const sets = {
  "t715-s1": {
    id: "t715-s1", name: "The Eighteenth and Twenty-first Amendments", intro: "Use the excerpts below to answer the questions that follow.",
    sources: [
      { title: "Source 1", blocks: [
        { p: "After one year from the ratification of this article the manufacture, sale, or transportation of intoxicating liquors within, the importation thereof into, or the exportation thereof from the United States and all territory subject to the jurisdiction thereof for beverage purposes is hereby prohibited." },
        { cite: "Eighteenth Amendment to the Constitution of the United States, Section 1, ratified January 1919. Legal Information Institute, Cornell Law School.", url: "https://www.law.cornell.edu/constitution/amendmentxviii", kind: "primary" },
      ] },
      { title: "Source 2", blocks: [
        { p: "The eighteenth article of amendment to the Constitution of the United States is hereby repealed. The transportation or importation into any state, territory, or possession of the United States for delivery or use therein of intoxicating liquors, in violation of the laws thereof, is hereby prohibited." },
        { cite: "Twenty-first Amendment to the Constitution of the United States, Sections 1 and 2, ratified December 1933. Legal Information Institute, Cornell Law School.", url: "https://www.law.cornell.edu/constitution/amendmentxxi", kind: "primary" },
      ] },
    ],
  },
  "t715-s2": {
    id: "t715-s2", name: "The Fifteenth and Nineteenth Amendments", intro: "Use the excerpts below to answer the questions that follow.",
    sources: [
      { title: "Source 1", blocks: [
        { p: "The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any state on account of race, color, or previous condition of servitude." },
        { cite: "Fifteenth Amendment to the Constitution of the United States, Section 1, ratified 1870. Legal Information Institute, Cornell Law School.", url: "https://www.law.cornell.edu/constitution/amendmentxv", kind: "primary" },
      ] },
      { title: "Source 2", blocks: [
        { p: "The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any state on account of sex." },
        { cite: "Nineteenth Amendment to the Constitution of the United States, ratified 1920. Legal Information Institute, Cornell Law School.", url: "https://www.law.cornell.edu/constitution/amendmentxix", kind: "primary" },
      ] },
    ],
  },
  "t715-s3": {
    id: "t715-s3", name: "The Progressive Era and the New Deal: two interpretations", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Source 1", blocks: [
        { p: "The New Deal grew out of the Progressive Era more than it broke with it. Progressives had already argued that an industrial nation needed federal regulation of business, protection for workers and consumers, and conservation of natural resources. Theodore Roosevelt and Woodrow Wilson put many of these ideas into law, from the Pure Food and Drug Act to the Federal Reserve Act. Franklin Roosevelt, who served in Wilson's administration, drew on the same belief in expert government and added new agencies to older ideas. The New Deal was the Progressive tradition applied to a deeper crisis." },
        { cite: PRACTICE, kind: "practice" },
      ] },
      { title: "Source 2", blocks: [
        { p: "The New Deal marked a sharper break with the past than the Progressive Era had. Progressives mostly regulated business and exposed abuses, but they left most Americans to rely on themselves. The New Deal made the federal government responsible for the economic security of ordinary people. It hired millions on relief projects, set up old-age pensions and unemployment insurance, protected the right to join unions, and accepted deficit spending in hard times. The scale of these commitments, and the new voting coalition behind them, set the New Deal apart from earlier reform." },
        { cite: PRACTICE, kind: "practice" },
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t715", name: "Topic 7.15 Quiz: Comparison of the Period", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t715-m01", "t715-s1", "easy", "Comparison",
          "What is the main difference between the two sources?",
          ["Source 2 ends the national ban that Source 1 created", "Source 2 extends the national ban that Source 1 began", "Source 1 gives states the power that Source 2 takes away", "Source 1 repeals the ban that Source 2 sets up"],
          ["Correct. The Twenty-first Amendment repealed the Eighteenth, which had banned alcohol across the country.", "The Twenty-first Amendment repeals the ban and does not extend it.", "Source 1 gave Congress and the nation the power; Source 2 returned much control to the states.", "This reverses the order: Source 1 (1919) set up the ban and Source 2 (1933) repealed it."]),
        mcq("t715-m02", "t715-s1", "moderate", "Causation",
          "Which development of the early 1930s most helped bring about the change from Source 1 to Source 2?",
          ["The Great Depression, which made new jobs and taxes attractive", "The Immigration Act of 1924, which cut the number of new immigrants", "The Scopes trial of 1925, which tested a Tennessee law on evolution", "The Dust Bowl drought, which forced farm families off their land"],
          ["Correct. In the Depression, many Americans wanted the jobs and tax money that a legal liquor trade could bring, and support for Prohibition fell.", "The 1924 law dealt with immigration and was not about alcohol.", "The Scopes trial of 1925 was about teaching evolution in schools.", "The Dust Bowl harmed farmers on the Great Plains and did not change alcohol policy."]),
        mcq("t715-m03", "t715-s1", "moderate", "Causation",
          "Source 1 was most directly the result of the work of",
          ["temperance reformers such as the Anti-Saloon League and the WCTU", "Populists who campaigned for free silver and a national income tax", "muckrakers who exposed unsafe conditions in the meatpacking industry", "civil rights groups such as the Niagara Movement and the NAACP"],
          ["Correct. These groups campaigned for decades to ban alcohol, and wartime grain conservation and anti-German feeling helped them win.", "The Populists of the 1890s focused on money, railroads, and farm credit.", "The muckrakers' work led to the Meat Inspection Act of 1906, not to Prohibition.", "The Niagara Movement (1905) sought full civil rights for Black Americans."]),
        mcq("t715-m04", "t715-s1", "difficult", "Continuity and Change",
          "Which conclusion about the years 1919 to 1933 is best supported by comparing the two sources?",
          ["The national government took on wide power over private behavior and then gave back much of it", "The states controlled alcohol policy in both years while the national government had no part", "Federal power over alcohol grew in every year from 1919 to 1933 without any reversal", "Congress took complete control of alcohol sales away from every state in 1933"],
          ["Correct. The Eighteenth Amendment placed a national ban, the Twenty-first repealed it, and Section 2 backs state laws that restrict alcohol.", "Source 1 shows the national government acting in 1919, so it was not absent.", "Source 2 reverses the national ban, so federal power did not grow steadily.", "Source 2 leaves much of the control with the states and does not give Congress full control."]),
        mcq("t715-m05", "t715-s2", "easy", "Comparison",
          "What do the two sources have in common?",
          ["Each bars denial of the vote on one stated ground", "Each gives women the right to vote in federal elections", "Each was ratified during the Progressive Era", "Each gives the states sole power to enforce voting rights"],
          ["Correct. Both use nearly the same wording, naming race in one case and sex in the other.", "Only the Nineteenth Amendment concerns women.", "They were ratified fifty years apart, in 1870 and 1920.", "Both amendments bar the United States as well as the states, and Congress was given power to enforce them."]),
        mcq("t715-m06", "t715-s2", "moderate", "Continuity and Change",
          "Which development most limited the effect of Source 1 in the decades after its ratification?",
          ["Southern states used poll taxes and literacy tests to block Black voters", "Federal troops stayed in the South through the 1950s to protect voters", "The Seventeenth Amendment shifted the choice of senators to the voters", "Congress repealed the Fifteenth Amendment during the 1920s"],
          ["Correct. After Reconstruction, Southern states used these means to deny the vote without naming race.", "Federal troops left the South in 1877.", "The Seventeenth Amendment (1913) provided for direct election of senators and did not limit Source 1.", "Congress has never repealed the Fifteenth Amendment."]),
        mcq("t715-m07", "t715-s2", "moderate", "Causation",
          "Support for Source 2 grew most during which event?",
          ["World War I, when women's war work won support", "The Spanish-American War, when women served as nurses", "The Great Depression, when many women lost their jobs", "World War II, when women entered the defense plants"],
          ["Correct. In 1917 and 1918 President Wilson came to back the amendment, partly because of women's wartime service.", "The Spanish-American War came in 1898, long before the amendment passed.", "The Depression came after the Nineteenth Amendment was ratified.", "World War II came after the Nineteenth Amendment was ratified."]),
        mcq("t715-m08", "t715-s2", "difficult", "Comparison",
          "Which statement best compares the movements that led to the two amendments?",
          ["Both took decades, and many Black women in the South still could not vote after 1920", "The campaigns were united in 1869, when suffrage leaders all backed the Fifteenth Amendment", "Both amendments quickly ended every barrier to voting in the Southern states", "Women's suffrage won quickly after the Civil War, while Black suffrage took until 1920"],
          ["Correct. Each effort took long organizing, and Southern states used other rules to keep many Black women, like Black men, from the polls.", "Suffrage leaders split in 1869 over the Fifteenth Amendment, since it did not include women.", "Barriers remained in the South for decades, until the Voting Rights Act of 1965.", "This reverses the order: Black men won the vote in 1870, and women in 1920."]),
        { id: "t715-q1a", skill: "u7", type: "fr", set: "t715-s3", part: "SAQ 1", sub: "a", topic: "7.15",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between Source 1 and Source 2 in their interpretations of how the New Deal compared with the Progressive Era.",
          earns: "Describes a difference: Source 1 sees the New Deal as a continuation of Progressive ideas, while Source 2 sees it as a sharper break that made the government responsible for ordinary people's economic security.",
          yes: ["Source 1 argues that the New Deal continued Progressive ideas, while Source 2 argues that it broke with the past by taking responsibility for economic security.", "Source 1 stresses continuity in ideas and experts, while Source 2 stresses the new scale of relief, pensions, and union protection."],
          no: ["Both sources mention the New Deal (does not identify a difference).", "Source 1 is about Theodore Roosevelt and Source 2 is about Herbert Hoover (inaccurate)."],
          example: "Source 1 argues that the New Deal continued Progressive ideas about regulation and expert government. Source 2 argues that it was a sharper break, because it made the federal government responsible for the economic security of ordinary people.",
          notExample: "The Progressive Era came before the New Deal." },
        { id: "t715-q1b", skill: "u7", type: "fr", set: "t715-s3", part: "SAQ 1", sub: "b", topic: "7.15",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that a development from 1900 to 1917 supports the interpretation in Source 1.",
          earns: "Explains a Progressive-era development that anticipated New Deal ideas, such as the Pure Food and Drug Act (1906), the Newlands Reclamation Act (1902), the Federal Reserve Act (1913), or the Federal Trade Commission (1914).",
          yes: ["The Pure Food and Drug Act of 1906 used federal power to regulate products sold to consumers, an idea the New Deal later extended to banking and securities.", "The Federal Reserve Act of 1913 created a national banking system under federal oversight, an early use of expert government that the New Deal built on."],
          no: ["The Social Security Act of 1935 created pensions (outside the years asked).", "Progressives wanted to reform society (does not give a development)."],
          example: "The Pure Food and Drug Act of 1906 let the federal government inspect and regulate what consumers bought. This supports Source 1, because the New Deal later used the same belief in federal regulation for banks and the stock market.",
          notExample: "Progressives wanted change." },
        { id: "t715-q1c", skill: "u7", type: "fr", set: "t715-s3", part: "SAQ 1", sub: "c", topic: "7.15",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that a development from 1933 to 1939 supports the interpretation in Source 2.",
          earns: "Explains a New Deal development that made the government responsible for ordinary people's security, such as the Social Security Act (1935), the Works Progress Administration (1935), or the Wagner Act (1935).",
          yes: ["The Social Security Act of 1935 created old-age pensions and unemployment insurance, which made the federal government responsible for economic security in a new way.", "The Works Progress Administration of 1935 hired millions of unemployed Americans, which no Progressive-era program had done."],
          no: ["The Pure Food and Drug Act of 1906 (outside the years and supports Source 1).", "Roosevelt was elected in 1932 (not a development that shows a break)."],
          example: "In 1935 the Social Security Act created old-age pensions and unemployment insurance. This supports Source 2, because it made the federal government responsible for the economic security of ordinary people, which Progressive reforms had not done.",
          notExample: "The New Deal helped people." },
      ] },
  ],
};
