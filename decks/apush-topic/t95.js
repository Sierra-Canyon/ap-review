// AP U.S. History, Topic 9.5 quiz (Migration and Immigration in the 1990s and 2000s): 8 multiple choice and one short-answer question on a chart.
import { bars } from "../../plot.js";
const ID = "t95";
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";
const m = (n, set, diff, question, choices, why, reasoning) => ({ id: `${ID}-m0${n}`, skill: "u9", type: "mcq", set: `${ID}-s${set}`, topic: "9.5", difficulty: diff, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

const STATES = ["Texas", "Florida", "Arizona", "New York", "Ohio", "Michigan"];
const P1990 = [17.0, 12.9, 3.7, 18.0, 10.8, 9.3];
const P2010 = [25.1, 18.8, 6.4, 19.4, 11.5, 9.9];

export const sets = {
  "t95-s1": {
    id: "t95-s1", name: "Bush signs the Immigration Act of 1990", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "S. 358 accomplishes what this Administration sought from the outset of the immigration reform process: a complementary blending of our tradition of family reunification with increased immigration of skilled individuals to meet our economic needs. ... At the same time, S. 358 dramatically increases the number of immigrants who may be admitted to the United States because of the skills they have and the needs of our economy. ... Immigration reform began in 1986 with an effort to close the \"back door\" on illegal immigration through enactment of the 1986 Immigration Reform and Control Act (IRCA). Now, as we open the \"front door\" to increased legal immigration, I am pleased that this Act also provides needed enforcement authority." },
      { cite: "George Bush, Statement on Signing the Immigration Act of 1990, November 29, 1990.", url: "https://www.presidency.ucsb.edu/documents/statement-signing-the-immigration-act-1990", kind: "primary" },
    ] }],
  },
  "t95-s2": {
    id: "t95-s2", name: "A historian on the immigration debate of the 1990s", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "During the 1990s, immigration from Latin America and Asia continued to grow, and newcomers settled not only in California, New York, and Texas but also in states such as Georgia and North Carolina. Some Americans worried that unauthorized immigrants strained public services and competed for jobs. In 1994, California voters approved Proposition 187, which would have denied most public services to unauthorized immigrants; federal courts blocked it. In 1996, Congress passed a law that increased spending on border enforcement and made it easier to deport noncitizens convicted of crimes. Supporters of immigration pointed to the work immigrants did in farming, construction, and technology." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t95-s3": {
    id: "t95-s3", name: "A historian on the growth of the Sun Belt", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "After 1970, the South and West grew faster than the Northeast and Midwest. Retirees, young families, and new immigrants moved to Florida, Texas, Arizona, and California, drawn by jobs in defense, oil, and aerospace, and later in technology, by lower taxes, and by warm weather made comfortable by air conditioning. Because seats in the House of Representatives and votes in the Electoral College follow population, these shifts moved political power toward the Sun Belt after each census." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t95-s4": {
    id: "t95-s4", name: "Population of six states, 1990 and 2010", intro: "Use the chart below to answer all parts of the question that follows.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: STATES, series: [{ name: "1990", values: P1990 }, { name: "2010", values: P2010 }], y: [0, 30], step: 5, yname: "Millions of people", fmt: (v) => v.toFixed(1), alt: "Grouped bar chart of the resident population of six states in 1990 and 2010, in millions. Texas: 17.0 in 1990 and 25.1 in 2010. Florida: 12.9 and 18.8. Arizona: 3.7 and 6.4. New York: 18.0 and 19.4. Ohio: 10.8 and 11.5. Michigan: 9.3 and 9.9. Texas, Florida, and Arizona grow by far more than New York, Ohio, and Michigan." }), caption: "Resident population of six states, 1990 and 2010 censuses, in millions (rounded to one decimal)" },
      { table: { head: ["State", "1990 census", "2010 census"], rows: [["Texas", "16,986,510", "25,145,561"], ["Florida", "12,937,926", "18,801,310"], ["Arizona", "3,665,228", "6,392,017"], ["New York", "17,990,455", "19,378,102"], ["Ohio", "10,847,115", "11,536,504"], ["Michigan", "9,295,297", "9,883,640"]] } },
      { cite: "U.S. Census Bureau, Resident Population Data, Population Change: resident population by state, 1990 and 2010 censuses.", url: "https://www.census.gov/data/tables/time-series/dec/popchange-data-text.html", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t95", name: "Topic 9.5 Quiz: Migration and Immigration in the 1990s and 2000s", group: "Unit 9: 1980 to the Present",
      items: [
        m(1, 1, "easy", "According to the excerpt, which change did the Immigration Act of 1990 make?",
          ["It raised legal immigration for families and skilled workers.", "It ended all immigration from Latin America and Asia.", "It required every immigrant to learn English before arrival.", "It set a separate national origins quota for each country."],
          ["Correct. Bush describes a blend of family reunification with more immigration of skilled people, and the act raised the overall number admitted each year.", "The act did not end immigration from any region.", "The excerpt does not mention a language requirement.", "National origins quotas were ended by the 1965 immigration law."]),
        m(2, 1, "moderate", "What does the speaker mean by the \"back door\" and the \"front door\" of immigration policy?",
          ["The 1986 law targeted illegal immigration, and the 1990 law expanded legal entry.", "The 1986 law expanded legal immigration, and the 1990 law curbed illegal immigration.", "The 1986 law dealt only with Mexico, and the 1990 law dealt only with Canada.", "The 1986 law set national quotas, and the 1990 law abolished every quota."],
          ["Correct. IRCA in 1986 sought to close the \"back door\" by penalizing employers who hired unauthorized workers, while the 1990 act raised limits on legal entry.", "This reverses the two laws.", "Neither law was limited to one country.", "Quotas on national origin had ended in 1965, and the 1990 act kept limits on total numbers."], "Comparison"),
        m(3, 1, "difficult", "Which earlier law most clearly set the pattern of family-based immigration that the 1990 act continued?",
          ["the Immigration and Nationality Act of 1965", "the Chinese Exclusion Act of 1882 barring laborers", "the Emergency Quota Act of 1921 limiting entry", "the Immigration Act of 1924 setting strict quotas"],
          ["Correct. The 1965 act replaced national origins quotas with a system that favored family ties and skills, and the 1990 act built on it.", "The Chinese Exclusion Act barred Chinese laborers and had been repealed in 1943.", "The Emergency Quota Act of 1921 limited immigrants by nationality.", "The 1924 act set even stricter national origins quotas."], "Continuity and Change"),
        m(4, 2, "easy", "Proposition 187 in California most clearly reflected which concern?",
          ["concern about unauthorized immigration", "support for open borders and free movement", "fear of Soviet spies entering the country", "opposition to a new state income tax"],
          ["Correct. The measure, passed in 1994, would have denied most public services to unauthorized immigrants, which reflected rising concern about their numbers and costs.", "Proposition 187 limited services and did not support open borders.", "The Cold War ended before the measure passed.", "The measure was about public services and not taxes."]),
        m(5, 2, "moderate", "Which change in settlement does the passage describe?",
          ["Immigrants began settling in new places such as Georgia and North Carolina.", "Most immigrants moved to rural farms across the Midwest.", "Immigrants stopped settling in California and Texas.", "Immigration from Asia ended in the early 1990s."],
          ["Correct. The passage says that newcomers settled in new places in the South as well as in the traditional gateways of California, New York, and Texas.", "The passage does not say that immigrants moved to Midwest farms.", "California remained a leading destination.", "The passage says immigration from Asia continued to grow."]),
        m(6, 2, "difficult", "Which earlier movement is most similar to the supporters of Proposition 187?",
          ["the Know-Nothing movement of the 1850s", "the Populist movement of the 1890s", "the temperance movement of the 1830s", "the abolitionist movement of the 1840s and 1850s"],
          ["Correct. The Know-Nothings sought to limit the rights and political power of recent immigrants, as the supporters of Proposition 187 sought to limit services for the unauthorized.", "The Populists focused on farm credit and railroads.", "The temperance movement sought to limit alcohol.", "Abolitionists sought to end slavery."], "Comparison"),
        m(7, 3, "moderate", "Which effect of the changes in the passage was most direct?",
          ["Sun Belt states gained House seats and electoral votes.", "The Northeast gained House seats and electoral votes.", "The Electoral College was abolished by constitutional amendment.", "Congress ended the census and used estimates instead."],
          ["Correct. The passage says that seats and electoral votes follow population, so the growing South and West gained them after each census.", "The Northeast grew slowly and lost relative power.", "The Electoral College is part of the Constitution and was not abolished.", "The census continued every ten years."], "Causation"),
        m(8, 3, "moderate", "Which federal policy most directly helped create jobs in the Sun Belt after 1950?",
          ["Cold War defense contracts and military bases", "the Homestead Act of 1862 giving land to settlers", "the Interstate Commerce Act of 1887 on railroads", "the creation of the Tennessee Valley Authority in 1933"],
          ["Correct. Military bases and defense and aerospace contracts brought jobs to California, Texas, Florida, and Arizona after World War II and through the Cold War.", "The Homestead Act gave land to settlers in the 1800s.", "The Interstate Commerce Act of 1887 regulated railroads.", "The TVA was a New Deal program for the Tennessee River valley."]),
        { id: "t95-q1a", skill: "u9", type: "fr", set: "t95-s4", part: "SAQ 3", sub: "a", topic: "9.5",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Identify ONE trend shown in the chart.",
          earns: "Identifies a trend such as Texas, Florida, and Arizona growing much faster than New York, Ohio, and Michigan.",
          yes: ["Texas, Florida, and Arizona grew much faster than New York, Ohio, and Michigan.", "Texas added about 8 million people, the largest gain of the six states."], no: ["Population changed. (No trend named.)", "Ohio lost population. (It did not; it grew slightly.)"],
          example: "The chart shows that Texas, Florida, and Arizona grew much faster than New York, Ohio, and Michigan between 1990 and 2010.",
          notExample: "The chart shows six states." },
        { id: "t95-q1b", skill: "u9", type: "fr", set: "t95-s4", part: "SAQ 3", sub: "b", topic: "9.5",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE reason for the trend you identified in part (a).",
          earns: "Gives a specific cause, such as jobs in defense and technology, retirement migration, lower taxes, air conditioning, or immigration.",
          yes: ["Defense and aerospace jobs and new technology companies drew workers to Texas, Florida, and Arizona.", "Immigrants from Latin America and Asia settled in states such as Texas and California."], no: ["People like warm places. (Too general and without a specific development.)", "The Great Depression. (Wrong period.)"],
          example: "Jobs drew people to the Sun Belt. Defense contracts, oil, and later technology firms in states such as Texas and Arizona offered work, and air conditioning made hot summers easier to bear.",
          notExample: "More people live in the South than in other places." },
        { id: "t95-q1c", skill: "u9", type: "fr", set: "t95-s4", part: "SAQ 3", sub: "c", topic: "9.5",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE political effect of the trend you identified in part (a).",
          earns: "Explains an effect such as a shift of House seats and electoral votes to the Sun Belt, or a change in each party's campaign strategy.",
          yes: ["After each census, states such as Texas and Florida gained House seats and electoral votes, while states in the Northeast and Midwest lost them.", "Candidates paid more attention to Sun Belt states, which became important in presidential elections."], no: ["The population grew. (Restates the chart.)", "The South voted Democratic in every election. (Inaccurate.)"],
          example: "Because House seats and electoral votes are divided by population, fast-growing states such as Texas and Florida gained seats after the census, while slower-growing states such as New York and Ohio lost seats, shifting political power toward the Sun Belt.",
          notExample: "The people in the South wanted to be more powerful." },
      ] },
  ],
};
