// AP U.S. History, Unit 6 topic quiz 6.8: Immigration and Migration in the Gilded Age.
import { bars } from "../../plot.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.8", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

const labels = ["1861 to 1870", "1871 to 1880", "1881 to 1890", "1891 to 1900"];
const vals = [2315, 2812, 5247, 3688];

export const sets = {
  "t68-s1": {
    id: "t68-s1", name: "Immigration by decade, 1861 to 1900", intro: "Use the chart below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels, values: vals, y: [0, 6000], step: 1000, yname: "Immigrants (thousands)", width: 560,
        fmt: (v) => v.toLocaleString("en-US"),
        alt: "Bar chart of immigrants admitted to the United States by decade, in thousands: 2,315 from 1861 to 1870; 2,812 from 1871 to 1880; 5,247 from 1881 to 1890; and 3,688 from 1891 to 1900." }),
        caption: "Persons obtaining lawful permanent resident status, by decade (thousands, rounded)." },
      { table: { head: ["Decade", "Immigrants"], rows: [["1861 to 1870", "2,314,824"], ["1871 to 1880", "2,812,191"], ["1881 to 1890", "5,246,613"], ["1891 to 1900", "3,687,564"]] } },
      { cite: "U.S. Department of Homeland Security, 2019 Yearbook of Immigration Statistics, Table 1, Persons Obtaining Lawful Permanent Resident Status: Fiscal Years 1820 to 2019, summed by decade.", url: "https://ohss.dhs.gov/sites/default/files/2023-12/yearbook_immigration_statistics_2019_0.pdf", kind: "data" },
    ] }],
  },
  "t68-s2": {
    id: "t68-s2", name: "Movement within the United States", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `After the Civil War, millions of Americans moved within the country. Young men and women left farms in New England and the Midwest to work in factories, stores, and offices in cities such as Chicago and New York. Railroads carried settlers to the Great Plains, where families claimed land under the Homestead Act of 1862, and many of these homesteaders were immigrants from Germany and Scandinavia. By 1900 far more Americans lived in cities than in 1865, and the nation's largest cities were growing faster than its farm counties.` },
      PRACTICE,
    ] }],
  },
  "t68-s3": {
    id: "t68-s3", name: "Two historians on immigrant communities", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Historian A", blocks: [
        { p: `Immigrants who arrived between 1865 and 1898 were drawn quickly into the mainstream of American life. Factory work, public and night schools, and the need to speak English on the job pushed newcomers to leave old habits behind. Their children grew up speaking English and thinking of themselves as Americans, and ethnic ties faded within a generation or two.` },
        PRACTICE,
      ] },
      { title: "Historian B", blocks: [
        { p: `Immigrants did not simply give up their old lives. In cities such as New York, Chicago, and San Francisco, they built neighborhoods around their own languages, churches and synagogues, newspapers, and mutual aid societies. These institutions helped newcomers find jobs and housing and let them adapt to American conditions while keeping their identities. The result was not one blended culture but many communities living side by side.` },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t68", name: "Topic 6.8 Quiz: Immigration and Migration in the Gilded Age", group: "Unit 6: 1865 to 1898",
      items: [
        mcq("t68-m01", "t68-s1", "easy", null,
          "Which statement is supported by the chart?",
          ["Immigration was highest in the 1880s of the four decades", "Immigration fell in every decade from 1861 to 1900", "Immigration in the 1890s was over double that of the 1870s", "Immigration in the 1870s was the highest of the four decades"],
          ["Correct. The chart shows about 5.2 million immigrants in the 1880s, more than in any other decade.", "Immigration rose from the 1860s through the 1880s and fell only in the 1890s.", "The 1890s total of about 3.7 million is less than double the 1870s total of about 2.8 million.", "The 1870s total is higher than the 1860s but far below the 1880s."]),
        mcq("t68-m02", "t68-s1", "moderate", "Causation",
          "Which development best explains the rise in immigration in the 1880s?",
          ["Industrial growth created demand for factory and construction labor", "The Homestead Act ended free land in the Western territories", "The Chinese Exclusion Act of 1882 opened the country to Asian workers", "The end of Reconstruction in 1877 withdrew federal troops from the South"],
          ["Correct. Steel mills, railroads, mines, and city construction needed many workers, and cheaper steamship travel made the trip easier.", "The Homestead Act dates from 1862, and it offered land rather than ending it.", "The Chinese Exclusion Act of 1882 barred Chinese laborers instead of welcoming them.", "Reconstruction ended in 1877 and had little to do with the 1880s rise in arrivals."]),
        mcq("t68-m03", "t68-s1", "difficult", "Causation",
          "Which development best explains why immigration fell in the 1890s compared with the 1880s?",
          ["A depression after the Panic of 1893 sharply reduced the number of jobs", "National quotas based on country of origin took effect in 1891", "Ellis Island closed and sent arriving ships to other ports", "The Chinese Exclusion Act ended all immigration to the United States"],
          ["Correct. The Panic of 1893 began a severe depression, so fewer jobs were waiting for newcomers.", "National origin quotas came with the laws of the 1920s, not 1891.", "Ellis Island opened in 1892 and stayed open for decades.", "The 1882 law barred only Chinese laborers, and immigration from Europe continued."]),
        mcq("t68-m04", "t68-s1", "easy", null,
          "Which group began to arrive in much larger numbers by the 1880s, joining the earlier streams of Irish and German immigrants?",
          ["Italians, Poles, and Jews from Southern and Eastern Europe", "Mexican farmworkers recruited by the Bracero Program", "Japanese workers admitted under the Gentlemen's Agreement", "Africans brought to the Southern states by traders"],
          ["Correct. Italians, Poles, and Jews from the Russian Empire formed the \"new immigration\" that grew from the 1880s on.", "The Bracero Program began in 1942.", "The Gentlemen's Agreement with Japan dates from 1907.", "The importation of enslaved Africans was banned in 1808 and had ended by 1865."]),
        mcq("t68-m05", "t68-s2", "easy", null,
          "Why did many young people leave farms for cities after the Civil War?",
          ["Cities offered jobs in factories, stores, and offices", "Federal law required farm families to move", "Farmland in the Midwest was no longer for sale", "Railroads refused to carry crops from farms"],
          ["Correct. The passage says young people moved to work in factories, stores, and offices.", "No federal law required farm families to move.", "Farmland in the Midwest remained for sale, and the Homestead Act offered land in the West.", "Railroads carried farm crops to markets."]),
        mcq("t68-m06", "t68-s2", "moderate", "Causation",
          "Which development most directly made it possible for settlers to reach the Great Plains in large numbers?",
          ["The expansion of the railroad network", "The opening of the Erie Canal", "The building of the Interstate Highway System", "The opening of the Panama Canal"],
          ["Correct. Railroads carried settlers and their goods across the Plains and carried crops back east.", "The Erie Canal opened in 1825 and linked New York to the Great Lakes.", "The interstate highways were built after 1956.", "The Panama Canal opened in 1914."]),
        mcq("t68-m07", "t68-s2", "moderate", "Comparison",
          "Which statement best compares Plains homesteaders with workers who moved to cities?",
          ["Both moved for opportunity, but one group sought land and the other wages", "Both were paid by the government to move", "Both moved mainly to escape the Civil War", "Both stayed within the state where they were born"],
          ["Correct. Homesteaders went west to claim farmland, and city migrants moved to earn wages.", "Neither group was paid by the government to move.", "The moves described came after the war ended in 1865.", "Both groups moved to new places, often across several states."]),
        mcq("t68-m08", "t68-s2", "easy", null,
          "Which federal law offered land to settlers on the Great Plains?",
          ["The Homestead Act of 1862", "The Dawes Act of 1887", "The Pendleton Act of 1883", "The Sherman Antitrust Act of 1890"],
          ["Correct. The Homestead Act offered public land to settlers who would live on it and farm it.", "The Dawes Act divided tribal lands into individual plots for Native Americans.", "The Pendleton Act created a civil service system.", "The Sherman Antitrust Act targeted monopolies."]),
        { id: "t68-q1a", skill: "u6", type: "fr", set: "t68-s3", part: "SAQ 1", sub: "a", topic: "6.8",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between Historian A's and Historian B's interpretations of how immigrants adapted to life in the United States.",
          earns: "Describes a difference: A argues that immigrants assimilated quickly and lost their old ties, while B argues that they built lasting ethnic communities that kept their identities.",
          yes: ["Historian A says immigrants quickly became part of the American mainstream, while Historian B says they kept their languages and customs in their own communities.", "A stresses schools and work pushing newcomers to give up old habits, while B stresses neighborhoods, churches, and newspapers that preserved them."],
          no: ["Both historians discuss immigrants (not a difference).", "Historian B writes more than Historian A (not about interpretation)."],
          example: "Historian A argues that factory work and schools pushed immigrants to leave their old habits behind and become Americans within a generation or two. Historian B argues that immigrants built neighborhoods and institutions that kept their languages and identities alive.",
          notExample: "Immigrants came to the United States in the nineteenth century." },
        { id: "t68-q1b", skill: "u6", type: "fr", set: "t68-s3", part: "SAQ 1", sub: "b", topic: "6.8",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the period from 1865 to 1898 that is not mentioned in the passages and that supports Historian A's interpretation.",
          earns: "Explains evidence of assimilation, such as night schools and public schools teaching English, settlement houses teaching English and citizenship, or immigrant children adopting American ways.",
          yes: ["Public schools taught immigrant children English and American history, which moved the second generation toward the mainstream.", "Settlement houses such as Hull House (1889) offered English classes and citizenship lessons that helped newcomers adapt."],
          no: ["Many immigrants came from Europe (does not support the interpretation).", "Some immigrants were poor (too general)."],
          example: "Public schools in cities taught immigrant children English and American history in the 1880s and 1890s. This supports Historian A, because the children of immigrants grew up speaking English and moved toward the mainstream.",
          notExample: "Immigrants lived in cities." },
        { id: "t68-q1c", skill: "u6", type: "fr", set: "t68-s3", part: "SAQ 1", sub: "c", topic: "6.8",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the period from 1865 to 1898 that is not mentioned in the passages and that supports Historian B's interpretation.",
          earns: "Explains evidence of lasting communities, such as Chinatowns, Little Italies, or Jewish neighborhoods on the Lower East Side, foreign-language newspapers, or ethnic mutual aid societies and parishes.",
          yes: ["Immigrant neighborhoods such as Little Italy and the Lower East Side of New York kept their own languages, shops, and religious life.", "Chinese immigrants in San Francisco formed Chinatown, with district associations that gave mutual aid and settled disputes."],
          no: ["Immigrants came to work in factories (does not show lasting communities).", "The government passed laws about immigration (not about communities)."],
          example: "In San Francisco, Chinese immigrants built Chinatown, where district associations provided aid, housing, and ways to settle disputes. This supports Historian B, because newcomers kept their identities inside their own communities.",
          notExample: "Immigrants worked hard." },
      ] },
  ],
};
