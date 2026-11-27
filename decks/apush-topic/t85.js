// AP U.S. History, Unit 8 topic quiz 8.5: Culture after 1945.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.5", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t85-s1": {
    id: "t85-s1", name: "Rock and roll and teenage culture", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the 1950s American teenagers became a market and a culture of their own. With allowances and part-time jobs, they bought records, and rock and roll, which drew on Black rhythm and blues and on white country music, became the music of the young. Radio disc jockeys, cheap 45 rpm records, and television shows such as American Bandstand carried it across the country. Elvis Presley, a white singer from Memphis, became its biggest star. Many parents and ministers condemned the music as a threat to morals, and some white Southerners objected to the mixing of Black and white styles and audiences. Yet the new music showed that young people could set trends of their own." },
      PRACTICE,
    ] }],
  },
  "t85-s2": {
    id: "t85-s2", name: "Consumer culture in the 1950s", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Rising incomes, suburban living, and easy credit created a new consumer culture in the 1950s. Families bought cars, washing machines, and television sets, often on installment plans. The first general-purpose credit card, the Diners Club card, appeared in 1950. Shopping centers opened in the suburbs, with large parking lots and stores that drew customers away from older downtown districts. Advertisers used television to reach families in their living rooms and to link products to a picture of the good life. Critics worried that Americans were becoming more interested in buying things than in public life." },
      PRACTICE,
    ] }],
  },
  "t85-s3": {
    id: "t85-s3", name: "Religion in the 1950s", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Religion became more visible in American public life in the 1950s. Church membership grew rapidly, new suburban congregations built churches and meeting halls, and the evangelist Billy Graham filled stadiums with his crusades. Political leaders joined in. Congress added the words \"under God\" to the Pledge of Allegiance in 1954 and made \"In God We Trust\" the national motto in 1956. Many Americans saw faith as a mark that separated the United States from the officially atheist Soviet Union." },
      PRACTICE,
    ] }],
  },
  "t85-s4": {
    id: "t85-s4", name: "Television in American homes, 1950 to 1970", label: "Table", intro: "Use the table below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { table: { head: ["Census year", "Households or housing units with a television", "Total counted"], rows: [
        ["1950", "About 5 million", "More than 42 million households"],
        ["1960", "More than 46 million", "53 million occupied housing units"],
        ["1970", "60.6 million (95.5 percent)", "68.7 million housing units"],
      ] } },
      { cite: "U.S. Census Bureau, \"History and the Census: Philo Farnsworth and the Invention of Television,\" September 2023, summarizing the 1950, 1960, and 1970 Census of Housing.", url: "https://www.census.gov/about/history/stories/monthly/2023/september-2023.html", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t85", name: "Topic 8.5 Quiz: Culture after 1945", group: "Unit 8: 1945 to 1980",
      items: [
      mcq("t85-m01", "t85-s1", "easy", "Causation",
        "Which development most directly helped rock and roll reach a national audience?",
        ["radio, records, and television", "the growth of labor unions", "the passage of the Civil Rights Act", "the start of the draft"],
        ["Correct. The passage names disc jockeys, 45 rpm records, and television programs as the means that carried the music across the country.", "Unions did not spread the music, and the passage does not mention them.", "The Civil Rights Act was passed in 1964, after rock and roll had become popular.", "The draft is unrelated to how the music spread."]),
      mcq("t85-m02", "t85-s1", "moderate", "Comparison",
        "The reaction of many adults to rock and roll is most similar to which earlier reaction?",
        ["adult criticism of jazz in the 1920s", "opposition to the sale of alcohol before Prohibition", "attacks on the Federalists by Republican editors in the 1790s", "colonial protests against the Stamp Act in the 1760s"],
        ["Correct. In the 1920s many older Americans condemned jazz and new dances as threats to morals, as parents and ministers did with rock and roll.", "Opposition to alcohol was a reform movement, not a reaction to a style of youth entertainment.", "Attacks on the Federalists were a political dispute.", "The Stamp Act protests were a colonial protest against a tax."]),
      mcq("t85-m03", "t85-s1", "difficult", "Causation",
        "Which group's objections to rock and roll most directly reflected racial divisions in the 1950s?",
        ["white segregationists who feared the mixing of Black and white youth", "labor leaders who feared that records would replace live musicians", "isolationists who feared the spread of American culture abroad", "farm families who disliked the sound of the new city music"],
        ["Correct. The passage notes that some white Southerners objected to the mixing of Black and white styles, which fit the larger defense of segregation.", "Labor leaders are not mentioned in the passage, and it gives no such objection.", "Isolationism concerned foreign policy and not this music.", "The passage does not link rural objections to race."]),
      mcq("t85-m04", "t85-s2", "easy", "Causation",
        "Which development most directly let families buy appliances without paying the full price at once?",
        ["installment plans and new credit cards", "federal price controls on appliances", "the building of the interstate highway system", "the growth of the defense industry"],
        ["Correct. The passage says families bought goods on installment plans, and the Diners Club card appeared in 1950.", "Federal price controls were not a feature of the 1950s economy and did not allow credit buying.", "The highway system made travel easier but did not provide credit.", "Defense spending created jobs but is not described as a way to pay for appliances."]),
      mcq("t85-m05", "t85-s2", "moderate", "Causation",
        "The shopping centers described in the passage most directly reflect which development?",
        ["the shift of shoppers and stores from downtowns to suburbs", "the decline of the automobile in American life after 1945", "a return of many families to farm life and small towns", "the growth of rural electric cooperatives in the 1930s"],
        ["Correct. Suburban shopping centers followed the families who moved out of cities, and drew customers away from downtowns.", "The shopping centers' large parking lots show that automobile use grew.", "Population was moving to suburbs, not back to farms.", "Rural electric cooperatives were a New Deal program and are not related to suburban stores."]),
      mcq("t85-m06", "t85-s2", "moderate", "Continuity and Change",
        "Which earlier period is most similar to the consumer culture described in the passage?",
        ["the 1920s, with installment buying and advertising", "the 1790s, with debates over the national bank", "the 1840s, with the rise of the textile mills", "the 1890s, with the growth of steel and railroads"],
        ["Correct. In the 1920s Americans bought cars and appliances on credit, and advertisers sold a picture of modern life.", "The 1790s debate was about finance and the powers of the federal government.", "Textile mills of the 1840s were an early factory industry, not a consumer culture based on credit.", "The 1890s were dominated by industrial growth, strikes, and farm protest."]),
      mcq("t85-m07", "t85-s3", "moderate", "Causation",
        "Which development most directly explains why political leaders promoted religion in the 1950s?",
        ["the contrast with officially atheist communism", "the repeal of the Prohibition amendment in 1933", "the founding of the United Nations in San Francisco in 1945", "the passage of the G.I. Bill of Rights in 1944"],
        ["Correct. The passage says many saw faith as a mark that separated the United States from the officially atheist Soviet Union.", "Prohibition was repealed in 1933, long before the 1950s.", "The United Nations was a political organization and did not prompt religious additions to the Pledge.", "The G.I. Bill funded education and housing for veterans."]),
      mcq("t85-m08", "t85-s3", "difficult", "Continuity and Change",
        "Which later development most directly challenged the trend toward public religious expression described in the passage?",
        ["the Supreme Court's ban on official school prayer in Engel v. Vitale", "the Supreme Court's decision in Brown v. Board of Education in 1954", "the passage of the Voting Rights Act of 1965 on ballot access", "the Supreme Court's decision in Miranda v. Arizona in 1966"],
        ["Correct. In Engel v. Vitale the Court ruled that state-written prayers in public schools violated the First Amendment's ban on an establishment of religion.", "Brown (1954) concerned school segregation and came in the same year as the Pledge change.", "The Voting Rights Act protected the vote and had no bearing on public religion.", "Miranda concerned the rights of people questioned by police."]),
      { id: "t85-q3a", skill: "u8", type: "fr", set: "t85-s4", part: "SAQ 3", sub: "a", topic: "8.5",
        lead: "Use the table below to answer all parts of the question that follows.",
        prompt: "Describe ONE trend shown in the table.",
        earns: "Describes a trend: television ownership grew from a small share of households in 1950 to nearly all households by 1970.",
        yes: ["Television went from about 5 million homes in 1950 to more than 60 million in 1970.", "In 1950 only a small minority of households had a set, but by 1970 about 95 percent did.", "The number of homes with a television rose in every census year shown."],
        no: ["Television was popular (no trend described with the data).", "The Census Bureau counted households (describes the table, not a trend)."],
        example: "The table shows that television went from a small minority of homes, about 5 million of more than 42 million households in 1950, to almost every home, 95.5 percent, by 1970.",
        notExample: "The table is from the Census Bureau." },
      { id: "t85-q3b", skill: "u8", type: "fr", set: "t85-s4", part: "SAQ 3", sub: "b", topic: "8.5",
        lead: "Use the table below to answer all parts of the question that follows.",
        prompt: "Explain ONE development from 1945 to 1960 that contributed to the trend shown in the table.",
        earns: "Names a specific development and explains how it helped television spread to American homes.",
        yes: ["Postwar prosperity gave families money to buy sets, and the growing middle class bought new consumer goods.", "Suburban growth created new households that bought televisions to furnish their homes.", "Networks such as NBC and CBS expanded broadcasting after the Federal Communications Commission ended its freeze on new stations in 1952, which gave more of the country something to watch."],
        no: ["Television was invented (an earlier development with no explanation).", "People liked television (no specific development)."],
        example: "Postwar prosperity raised incomes and led many families to buy consumer goods. Television prices fell as manufacturers began mass production, so more families could afford a set, and ownership spread quickly in the 1950s.",
        notExample: "Television was an exciting new invention." },
      { id: "t85-q3c", skill: "u8", type: "fr", set: "t85-s4", part: "SAQ 3", sub: "c", topic: "8.5",
        lead: "Use the table below to answer all parts of the question that follows.",
        prompt: "Explain ONE effect of the spread of television on American society or politics from 1950 to 1980.",
        earns: "Names a specific effect of television and explains how it changed American society or politics.",
        yes: ["Television coverage of civil rights protests, such as the attacks on marchers at Selma in 1965, built national support for the Voting Rights Act.", "The 1960 televised debates between Kennedy and Nixon showed that appearance on television could shape elections.", "Television coverage of the Vietnam War, especially after the Tet Offensive in 1968, increased public doubts about the war.", "Television advertising spread a common consumer culture across regions."],
        no: ["Television changed how Americans lived (no specific effect).", "Many people watched the news (no explanation of an effect)."],
        example: "Television brought scenes of the Vietnam War into American living rooms. After the Tet Offensive in 1968, the contrast between official claims of progress and the images people saw increased public doubt about the war.",
        notExample: "Television became popular in the 1950s." },
      ] },
  ],
};
