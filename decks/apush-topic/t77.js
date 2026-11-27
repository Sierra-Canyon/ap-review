// AP U.S. History, Unit 7 topic quiz 7.7: 1920s: Innovations in Communication and Technology.
import { bars } from "../../plot.js";
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.7", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t77-s1": {
    id: "t77-s1", name: "Sales of radio equipment, 1922 to 1929", intro: "Use the chart below to answer the questions that follow.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1922", "1923", "1924", "1925", "1926", "1927", "1928", "1929"], values: [60, 136, 358, 430, 506, 426, 651, 843], y: [0, 900], step: 150, yname: "Millions of dollars", alt: "Bar chart of sales of radio equipment in millions of dollars: 1922, 60; 1923, 136; 1924, 358; 1925, 430; 1926, 506; 1927, 426; 1928, 651; 1929, 843.", width: 560 }), caption: "Sales of radio equipment in the United States, in millions of dollars." },
      { table: { head: ["Year", "Sales (millions of dollars)"], rows: [["1922", "60"], ["1923", "136"], ["1924", "358"], ["1925", "430"], ["1926", "506"], ["1927", "426"], ["1928", "651"], ["1929", "843"]] } },
      { cite: "Carole E. Scott, \"The History of the Radio Industry in the United States to 1940,\" EH.Net Encyclopedia, Table 3, \"Sales of Radio Equipment in Millions of Dollars\" (the table cites Douglas, 1987, p. 75).", url: "https://eh.net/encyclopedia/the-history-of-the-radio-industry-in-the-united-states-to-1940/", kind: "data" },
    ] }],
  },
  "t77-s2": {
    id: "t77-s2", name: "Bernays on public opinion, 1928", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The conscious and intelligent manipulation of the organized habits and opinions of the masses is an important element in democratic society. Those who manipulate this unseen mechanism of society constitute an invisible government which is the true ruling power of our country. We are governed, our minds are molded, our tastes formed, our ideas suggested, largely by men we have never heard of. This is a logical result of the way in which our democratic society is organized. Vast numbers of human beings must coöperate in this manner if they are to live together as a smoothly functioning society." },
      { cite: "Edward Bernays, Propaganda (New York: Horace Liveright, 1928), chapter 1, \"Organizing Chaos,\" as published on Wikisource.", url: "https://en.wikisource.org/wiki/Propaganda/Chapter_1", kind: "primary" },
    ] }],
  },
  "t77-s3": {
    id: "t77-s3", name: "Ford on a car for the great multitude", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "A motor car was still regarded as something in the way of a luxury. The manufacturers did a good deal to spread this idea. ... \"I will build a motor car for the great multitude. It will be large enough for the family but small enough for the individual to run and care for. It will be constructed of the best materials, by the best men to be hired, after the simplest designs that modern engineering can devise. But it will be so low in price that no man making a good salary will be unable to own one ...\"" },
      { cite: "Henry Ford, with Samuel Crowther, My Life and Work (Garden City, N.Y.: Doubleday, Page, 1922), chapter 4, as published on Wikisource.", url: "https://en.wikisource.org/wiki/My_Life_and_Work/4", kind: "primary" },
    ] }],
  },
  "t77-s4": {
    id: "t77-s4", name: "Radio advertising spending, 1927 to 1934", intro: "Use the chart below to answer all parts of the question that follows.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1927", "1928", "1929", "1930", "1931", "1932", "1933", "1934"], values: [4.8, 14.1, 26.8, 40.5, 56.0, 61.9, 57.0, 72.8], y: [0, 80], step: 20, yname: "Millions of dollars", fmt: (v) => v.toFixed(1), alt: "Bar chart of spending on radio advertising in millions of dollars: 1927, 4.8; 1928, 14.1; 1929, 26.8; 1930, 40.5; 1931, 56.0; 1932, 61.9; 1933, 57.0; 1934, 72.8.", width: 560 }), caption: "Radio advertising expenditures in the United States, in millions of dollars." },
      { table: { head: ["Year", "Spending (millions of dollars)"], rows: [["1927", "4.8"], ["1928", "14.1"], ["1929", "26.8"], ["1930", "40.5"], ["1931", "56.0"], ["1932", "61.9"], ["1933", "57.0"], ["1934", "72.8"]] } },
      { cite: "Carole E. Scott, \"The History of the Radio Industry in the United States to 1940,\" EH.Net Encyclopedia, Table 2, \"Radio Advertising Expenditures in Millions of Dollars, 1927-1940\" (the table cites Sterling and Kittross, 1978).", url: "https://eh.net/encyclopedia/the-history-of-the-radio-industry-in-the-united-states-to-1940/", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t77", name: "Topic 7.7 Quiz: 1920s: Innovations in Communication and Technology", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t77-m01", "t77-s1", "easy", "Continuity and Change", "What does the chart show about radio in the 1920s?",
          ["Sales of radio equipment grew rapidly, with one dip, across the decade.", "Sales of radio equipment fell steadily after 1925 to the end of the decade.", "Sales of radio equipment were highest in 1922 at the start of the decade.", "Sales of radio equipment stayed nearly level throughout the entire decade."],
          ["Correct. Sales rose from $60 million in 1922 to $843 million in 1929, with one small dip in 1927.", "Sales rose after 1925 and reached their peak in 1929.", "Sales were lowest, not highest, in 1922.", "Sales rose about fourteen times from 1922 to 1929."]),
        mcq("t77-m02", "t77-s1", "moderate", "Causation", "Which development most directly created demand for radio sets?",
          ["The start of commercial broadcasting, with programs to hear", "The invention of the telephone in 1876 by Alexander Graham Bell", "The spread of television networks in the early 1920s", "The creation of rural free delivery of mail in 1896"],
          ["Correct. After KDKA in Pittsburgh began regular broadcasts in 1920, stations spread, and families bought sets to hear news, music, and sports.", "The telephone (1876) was an earlier technology and does not explain demand for radio sets.", "Television networks did not exist in the 1920s.", "Rural free delivery (1896) carried mail and not programs."]),
        mcq("t77-m03", "t77-s1", "moderate", "Continuity and Change", "The pattern in the chart is best understood as part of which larger development?",
          ["A consumer culture built on mass-produced goods and buying on credit", "A sharp decline in the use of advertising and national brands", "A shift from industry toward farming as the main source of jobs", "A federal program that gave radios to rural families for free"],
          ["Correct. In the 1920s new goods such as radios and cars were sold nationwide, and installment buying helped families pay for them.", "Advertising and national brands grew sharply in the 1920s.", "Industry and cities grew, and farm employment fell.", "The federal government did not buy radios for families, and rural electrification came in the 1930s."]),
        mcq("t77-m04", "t77-s2", "easy", null, "Bernays's argument is best described as",
          ["a claim that a small group shapes public opinion", "a call to ban advertising from American life", "a defense of rule by direct popular referendum", "a prediction that radio would end politics"],
          ["Correct. Bernays says a small group of \"invisible governors\" manipulate the opinions and habits of the masses.", "Bernays, a leader in public relations, accepts such persuasion as necessary.", "He argues that leaders guide opinion, not that voters rule directly.", "The excerpt does not mention radio or predict an end to politics."]),
        mcq("t77-m05", "t77-s2", "difficult", "Continuity and Change", "Bernays's argument most directly challenges which Progressive Era assumption?",
          ["That informed voters could govern directly through the initiative and referendum", "That large trusts should be regulated or broken up by the federal government", "That cities should be run by trained managers instead of political machines", "That working children should be protected by state and federal laws"],
          ["Correct. Progressives such as Robert La Follette trusted informed voters, but Bernays says leaders who shape opinion hold the real power.", "Bernays does not discuss regulation of trusts.", "Bernays does not discuss city management.", "Bernays does not discuss child labor."]),
        mcq("t77-m06", "t77-s2", "moderate", "Comparison", "Which group would most likely have agreed with Bernays's description of society?",
          ["Advertising executives who shaped consumers' choices", "Populist farmers who distrusted national advertising", "Muckrakers who exposed business abuses", "Fundamentalist ministers who opposed modern culture"],
          ["Correct. Advertising and public relations experts such as Bernays worked to shape demand and opinion through mass media.", "Populist farmers of the 1890s had distrusted such big business influence, and they would have criticized it.", "Muckrakers wrote to expose abuses and had a different aim.", "Fundamentalist ministers criticized modern culture and did not generally praise its persuaders."]),
        mcq("t77-m07", "t77-s3", "easy", null, "Ford's announcement shows that he intended to",
          ["build cars that ordinary families could afford.", "build luxury cars for wealthy buyers only.", "sell cars mainly to railroads and large businesses.", "limit production in order to keep prices high."],
          ["Correct. Ford says the car will be \"for the great multitude\" and \"so low in price\" that a man with a good salary can own one.", "Ford rejects the idea that cars were only a luxury.", "He describes a family car, not one for businesses.", "He promises low prices, which required mass production."]),
        mcq("t77-m08", "t77-s3", "difficult", "Causation", "The strategy Ford describes most directly contributed to which 1920s development?",
          ["The growth of a consumer economy based on mass-produced goods", "The spread of rural electrification by federal programs in the 1920s", "A decline in installment buying and consumer credit among families", "The rise of mass-market radio programming in American homes"],
          ["Correct. Ford's moving assembly line and low prices made cars a mass consumer product, and other industries followed his model.", "Federal rural electrification began in the 1930s under the New Deal.", "Installment buying grew in the 1920s, and it helped families buy cars.", "Radio programming grew from a separate technology and does not follow from Ford's strategy."]),
        { id: "t77-q1a", skill: "u7", type: "fr", set: "t77-s4", part: "SAQ 3", sub: "a", topic: "7.7",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Identify ONE trend shown in the chart.",
          earns: "Identifies a trend, such as the steady rise in spending from 1927 to 1932, the dip in 1933, or the rebound in 1934.",
          yes: ["Spending on radio advertising rose sharply from 1927 to 1932.", "Spending fell slightly in 1933 and then reached a new high in 1934."],
          no: ["Radio is popular (not a trend shown in the data).", "Spending fell in every year (false)."],
          example: "The chart shows that spending on radio advertising rose from about $5 million in 1927 to about $62 million in 1932.", notExample: "The chart shows that spending on radio advertising fell every year." },
        { id: "t77-q1b", skill: "u7", type: "fr", set: "t77-s4", part: "SAQ 3", sub: "b", topic: "7.7",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that the rise in radio advertising reflected changes in American society and the economy in the late 1920s.",
          earns: "Explains a connection, such as the growth of a national consumer culture, the creation of national networks (NBC in 1926 and CBS in 1927), or the use of mass media to sell mass-produced goods.",
          yes: ["Companies that made mass-produced goods used radio to reach customers across the country, which reflected the growth of a national consumer culture.", "National networks such as NBC and CBS let sponsors sell brands to millions of listeners."],
          no: ["People liked to listen to music (does not tie to society or the economy).", "Radio was a new invention (does not explain the change)."],
          example: "In the late 1920s, companies selling mass-produced goods used the new national radio networks, NBC and CBS, to advertise brands to listeners across the country. This reflected the growth of a national consumer culture.", notExample: "Radio is a way of listening to music at home." },
        { id: "t77-q1c", skill: "u7", type: "fr", set: "t77-s4", part: "SAQ 3", sub: "c", topic: "7.7",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE historical development that accounts for the dip in spending in 1933.",
          earns: "Explains a cause, such as the Great Depression, which cut incomes and led businesses to reduce spending.",
          yes: ["The Great Depression had cut consumers' incomes and businesses' profits, so companies reduced their advertising budgets.", "The banking crisis and the low point of the Depression in early 1933 led firms to cut costs."],
          no: ["Radio went out of style (false; spending rose in 1934).", "Fewer stations went on the air (does not explain spending)."],
          example: "The Great Depression had reached its lowest point in 1933, with about one in four workers unemployed, so businesses earned less and cut their spending on advertising.", notExample: "Advertisers wanted people to stop buying radios." },
      ] },
  ],
};
