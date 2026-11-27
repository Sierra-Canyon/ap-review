// AP U.S. History, Unit 6 topic quiz 6.10: Development of the Middle Class.
import { bars } from "../../plot.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.10", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t610-s1": {
    id: "t610-s1", name: "Department stores and mail-order catalogs", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `Department stores such as Macy's in New York, Marshall Field's in Chicago, and Wanamaker's in Philadelphia grew into large downtown stores in the decades after the Civil War. They sold many kinds of goods under one roof at fixed prices, advertised in newspapers, and offered services such as restaurants and delivery. Mail-order companies such as Montgomery Ward, founded in 1872, and Sears, Roebuck, whose catalog grew in the 1890s, used the railroads and the postal system to reach families on farms and in small towns. Both kinds of business depended on factories that mass-produced clothing, furniture, and household goods at falling prices.` },
      PRACTICE,
    ] }],
  },
  "t610-s2": {
    id: "t610-s2", name: "White-collar work and leisure", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `As large corporations and government offices grew after the Civil War, they hired thousands of clerks, bookkeepers, salesmen, and managers. The typewriter, which became common in offices in the 1880s and 1890s, opened clerical jobs to many young women. Families with these white-collar incomes bought houses along the new streetcar lines at the edges of cities, took summer vacations, joined Chautauqua reading circles, and rode the bicycles that became a craze in the 1890s. Historians often describe these families as the core of a new middle class, whose jobs depended on education and paperwork rather than on land or a craft.` },
      PRACTICE,
    ] }],
  },
  "t610-s3": {
    id: "t610-s3", name: "Gainful workers in the United States, 1870 to 1900", label: "Chart", intro: "Use the chart below to answer all parts of the question that follows.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1870", "1880", "1890", "1900"], values: [12.9, 17.4, 23.3, 29.1], y: [0, 35], step: 5, yname: "Workers (millions)", width: 520,
        alt: "Bar chart of gainful workers aged 10 and over in the United States, in millions: 12.9 in 1870, 17.4 in 1880, 23.3 in 1890, and 29.1 in 1900." }),
        caption: "Gainful workers aged 10 and over in all occupations (millions, rounded)." },
      { table: { head: ["Census year", "All gainful workers"], rows: [["1870", "12,924,951"], ["1880", "17,392,099"], ["1890", "23,318,186"], ["1900", "29,073,233"]] } },
      { cite: "U.S. Census Bureau, Comparative Occupation Statistics, 1870 to 1930, Part II, Chapter XIII, Table 8, \"Total Gainful Workers 10 Years Old and Over, by Occupation for the United States: 1870 to 1930\" (all occupations row).", url: "https://census.gov/history/pdf/1870-1930workers.pdf", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t610", name: "Topic 6.10 Quiz: Development of the Middle Class", group: "Unit 6: 1865 to 1898",
      items: [
        mcq("t610-m01", "t610-s1", "easy", null,
          "Which development helped mail-order companies reach rural customers?",
          ["Railroads and the postal service", "Radio advertising during the 1890s", "Interstate highways across the Midwest", "Chain stores in every small town"],
          ["Correct. Catalog orders traveled by mail and goods shipped by rail, so a farm family far from a city could buy from a catalog.", "Commercial radio did not exist in the 1890s.", "The interstate highway system was built after 1956.", "The passage describes catalogs as a way to reach customers where large stores did not exist."]),
        mcq("t610-m02", "t610-s1", "moderate", null,
          "Which group made up the main customers of the large downtown department stores?",
          ["Urban families with rising white-collar incomes and spending", "Wealthy industrialists who bought only imported goods", "Farm families who lived far from city stores", "Newly arrived immigrants who lived in boardinghouses"],
          ["Correct. Clerks, managers, and professionals and their families had money to spend and lived near city centers or streetcar lines.", "The very rich were a small group and did not drive a store's volume of sales.", "Farm families were the main customers of mail-order firms, which reached them by rail and mail.", "Most new immigrants had low wages and bought mainly in neighborhood shops and from peddlers."]),
        mcq("t610-m03", "t610-s1", "difficult", "Causation",
          "Which change most directly made department stores and catalogs possible on such a large scale?",
          ["Factories made more goods at falling prices", "Wages rose faster than prices for every kind of worker", "The federal government regulated retail prices", "Most families began to make their own clothing at home"],
          ["Correct. Mass production lowered costs, so stores could stock many goods that families could afford.", "Wages rose unevenly, and many workers saw little gain, so a general rise for every worker is too broad.", "The federal government did not set retail prices in this period.", "Store-bought clothing was spreading, which reversed the trend described."]),
        mcq("t610-m04", "t610-s1", "easy", null,
          "The growth of these stores most directly reflected the rise of",
          ["a consumer culture built on factory goods", "the Social Gospel movement in city churches", "the tenant farming system in the South", "the temperance movement against alcohol"],
          ["Correct. Stores and catalogs offered ready-made goods to a wide market, which marked a new consumer culture.", "The Social Gospel applied Christian ethics to social problems and was not about retail.", "Tenant farming was a rural labor system in the South.", "Temperance reformers campaigned against drinking."]),
        mcq("t610-m05", "t610-s2", "easy", null,
          "Which leisure activity became a craze among middle-class Americans in the 1890s?",
          ["Riding bicycles for recreation", "Listening to the radio at home", "Watching movies at drive-in theaters", "Watching professional football on television"],
          ["Correct. The passage names the bicycle craze, which was popular with men and women in the 1890s.", "Radio broadcasting began in the 1920s.", "Drive-in theaters appeared in the 1930s.", "Television came to American homes after World War II."]),
        mcq("t610-m06", "t610-s2", "moderate", "Causation",
          "Which development most directly explains the growth in clerical and managerial jobs?",
          ["Large corporations that needed record keepers and managers", "A decline in the number of factories in Northern cities", "New laws that required companies to hire college graduates", "The end of immigration from Europe after 1880"],
          ["Correct. Large firms and railroads needed bookkeepers, clerks, and managers to handle paperwork and run their operations.", "Factories were growing, not declining, in this period.", "No law required companies to hire college graduates.", "Immigration from Europe rose in the 1880s."]),
        mcq("t610-m07", "t610-s2", "moderate", null,
          "Which development most directly allowed middle-class families to live at the edges of cities?",
          ["Streetcar and commuter railroad lines", "Federally insured home mortgages", "Gas-powered buses on paved highways", "The Homestead Act's free farmland"],
          ["Correct. Streetcar and rail lines let workers ride to jobs downtown while living in new neighborhoods at the edge of the city.", "Federal mortgage insurance began in the 1930s.", "Gas-powered buses and highways were not common until the twentieth century.", "The Homestead Act offered farmland in the West and did not shape city neighborhoods."]),
        mcq("t610-m08", "t610-s2", "easy", null,
          "The spread of the typewriter changed work for women by",
          ["opening clerical jobs in offices", "barring them from factory jobs", "giving them the vote in federal elections", "ending the need for domestic servants"],
          ["Correct. Offices hired many young women as typists and stenographers in the 1880s and 1890s.", "Many women still worked in factories, mills, and garment shops.", "Women gained the federal vote with the Nineteenth Amendment in 1920.", "Domestic service remained a very large occupation for women."]),
        { id: "t610-q1a", skill: "u6", type: "fr", set: "t610-s3", part: "SAQ 1", sub: "a", topic: "6.10",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Describe ONE trend shown in the chart.",
          earns: "Describes a trend: the number of gainful workers rose in each census year, more than doubling from about 12.9 million in 1870 to about 29.1 million in 1900.",
          yes: ["The number of workers grew in every census from 1870 to 1900.", "The workforce more than doubled over the thirty years, from about 12.9 million to about 29.1 million."],
          no: ["The workforce fell in 1890 (the chart shows growth in every period).", "More people lived in cities (the chart shows workers, not where they lived)."],
          example: "The chart shows that the number of workers rose in every census year, from about 12.9 million in 1870 to about 29.1 million in 1900, more than doubling in thirty years.",
          notExample: "People worked in the nineteenth century." },
        { id: "t610-q1b", skill: "u6", type: "fr", set: "t610-s3", part: "SAQ 1", sub: "b", topic: "6.10",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE cause of the growth in the number of workers shown in the chart.",
          earns: "Explains a cause such as high immigration, industrial and railroad expansion that created jobs, or more women and children taking paid work.",
          yes: ["Millions of immigrants arrived in the 1880s and 1890s, and many took jobs in factories, mines, and construction.", "The growth of industry and railroads created new jobs in factories and offices that drew workers."],
          no: ["The Civil War ended in 1865 (before the period of the chart and not a cause of the growth shown).", "People wanted jobs (too general)."],
          example: "Immigration was a major cause. Millions of immigrants arrived in the 1880s and 1890s, and many took jobs in factories, mines, and construction, which added to the number of workers.",
          notExample: "More babies were born." },
        { id: "t610-q1c", skill: "u6", type: "fr", set: "t610-s3", part: "SAQ 1", sub: "c", topic: "6.10",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that economic change from 1870 to 1900 contributed to the development of a middle class.",
          earns: "Explains a link such as the growth of corporations that created clerical and managerial jobs, falling prices that let families buy more goods, or new streetcar suburbs and leisure activities for families with white-collar incomes.",
          yes: ["Large corporations and railroads hired clerks, bookkeepers, and managers, which created a group of salaried white-collar families.", "Mass production lowered prices, so families with steady incomes could buy goods from department stores and catalogs."],
          no: ["Rich owners built mansions (not about the middle class).", "Farmers moved west (does not explain a middle class)."],
          example: "The growth of large corporations created many jobs for clerks, bookkeepers, and managers. These white-collar workers earned steady salaries, which helped form a middle class that could afford houses, vacations, and store-bought goods.",
          notExample: "Some people had more money." },
      ] },
  ],
};
