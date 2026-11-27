// AP U.S. History, Unit 8 topic quiz 8.4: Economy after 1945.
import { bars } from "../../plot.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.4", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t84-s1": {
    id: "t84-s1", name: "Homeownership, 1940 to 1980", label: "Chart", intro: "Use the chart and table below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { svg: bars({ labels: ["1940", "1950", "1960", "1970", "1980"], values: [43.6, 55.0, 61.9, 62.9, 64.4], y: [0, 80], step: 20, yname: "Percent of households", fmt: (v) => v.toFixed(1),
        alt: "Bar chart of the percent of United States households that owned their homes. 1940: 43.6. 1950: 55.0. 1960: 61.9. 1970: 62.9. 1980: 64.4." }), caption: "Percent of United States households that owned their homes, 1940 to 1980" },
      { table: { head: ["Year", "Homeownership rate"], rows: [["1940", "43.6%"], ["1950", "55.0%"], ["1960", "61.9%"], ["1970", "62.9%"], ["1980", "64.4%"]] } },
      { cite: "U.S. Census Bureau, Historical Census of Housing Tables: Homeownership, United States homeownership rates, 1940 to 1980.", url: "https://www.census.gov/data/tables/time-series/dec/coh-owner.html", kind: "data" },
    ] }],
  },
  "t84-s2": {
    id: "t84-s2", name: "Nixon's New Economic Policy, 1971", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "One of the cruelest legacies of the artificial prosperity produced by war is inflation. Inflation robs every American, every one of you. The 20 million who are retired and living on fixed incomes--they are particularly hard hit. Homemakers find it harder than ever to balance the family budget. And 80 million American wage earners have been on a treadmill. For example, in the 4 war years between 1965 and 1969, your wage increases were completely eaten up by price increases. Your paychecks were higher, but you were no better off. ... I am today ordering a freeze on all prices and wages throughout the United States for a period of 90 days." },
      { cite: "Richard Nixon, Address to the Nation Outlining a New Economic Policy: \"The Challenge of Peace,\" August 15, 1971. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/address-the-nation-outlining-new-economic-policy-the-challenge-peace", kind: "primary" },
    ] }],
  },
  "t84-s3": {
    id: "t84-s3", name: "Labor unions after 1945", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "After World War II, labor unions reached the height of their power. In the mid 1950s about one in three nonfarm workers belonged to a union, and the American Federation of Labor and the Congress of Industrial Organizations merged in 1955. Contracts won in the auto and steel industries brought high wages, pensions, and health insurance. Yet unions also met strong opposition. In 1947 a Republican Congress passed the Taft-Hartley Act over President Truman's veto, after a wave of postwar strikes. The law banned some union practices and let states pass right-to-work laws. By the 1970s, competition from foreign producers and the decline of manufacturing in the Northeast and Midwest were shrinking union membership." },
      PRACTICE,
    ] }],
  },
  "t84-s4": {
    id: "t84-s4", name: "Two views of postwar prosperity", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The decades after World War II were a time of shared prosperity. Real wages rose year after year, and union contracts brought factory workers pensions and health insurance. Millions of families bought homes, cars, and appliances that their parents had never been able to afford. Income gaps narrowed, and a large middle class now included skilled workers as well as professionals. Americans of the 1950s and 1960s could reasonably expect that their children would do better than they had." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The prosperity of the postwar decades left many Americans behind. Millions of families, in Appalachia, in rural areas of the South, and in the inner cities, lived in poverty even as the nation grew richer. Black families were often kept out of the new suburbs and out of well-paid jobs by discrimination, and federal housing programs frequently reinforced the barriers. Workers in agriculture and domestic service, many of them women and people of color, were left out of the labor protections that helped industrial workers. The affluent society, in this view, was real but narrower than its celebrants claimed." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t84", name: "Topic 8.4 Quiz: Economy after 1945", group: "Unit 8: 1945 to 1980",
      items: [
      mcq("t84-m01", "t84-s1", "moderate", "Causation",
        "Which development most directly explains the change in the homeownership rate between 1940 and 1960?",
        ["federal mortgage insurance and veterans' home loans", "the expansion of public housing for low-income renters", "rent control laws passed in many large cities after the war", "a rise in immigration from Europe to American cities"],
        ["Correct. The Federal Housing Administration and the G.I. Bill made long-term, low-down-payment loans available to millions of families.", "Public housing served renters and did not raise the share of households that owned homes.", "Rent control affected tenants and does not explain a rise in ownership.", "Immigration was low in these decades because of the restrictive laws of the 1920s."]),
      mcq("t84-m02", "t84-s1", "moderate", "Continuity and Change",
        "Which statement about the chart is best supported by the data?",
        ["The rate rose most between 1940 and 1950.", "The rate more than doubled between 1940 and 1980.", "The rate fell during the 1970s.", "The rate reached 70 percent by 1980."],
        ["Correct. The rate rose 11.4 points between 1940 and 1950, more than in any other decade shown.", "The rate rose from 43.6 percent to 64.4 percent, an increase of about half, not a doubling.", "The rate rose from 62.9 percent in 1970 to 64.4 percent in 1980.", "The rate in 1980 was 64.4 percent."]),
      mcq("t84-m03", "t84-s1", "difficult", "Causation",
        "A historian who wanted to use the chart to argue that postwar prosperity was shared equally by all Americans would most need additional evidence about which of the following?",
        ["ownership by race, since lenders often refused loans in Black neighborhoods", "changes in the average size of newly built houses during the 1950s and 1960s", "the share of new houses built inside city limits rather than in suburbs", "the number of automobiles per household in each decade shown"],
        ["Correct. The chart gives only a national rate, and the Federal Housing Administration and private lenders often denied loans in Black neighborhoods, so the average can hide large gaps.", "Automobile ownership does not test whether homeownership was shared across groups.", "House size does not show who had access to ownership.", "The location of new homes does not show who could buy them."]),
      mcq("t84-m04", "t84-s2", "moderate", "Causation",
        "Which development of the 1960s contributed most directly to the inflation Nixon describes?",
        ["federal spending on Vietnam and domestic programs without tax increases", "the oil embargo imposed by Arab nations in 1973, after the Yom Kippur War", "the stock market crash of 1929 and the bank failures that followed", "the creation of the Federal Reserve System in 1913 to steady money"],
        ["Correct. Johnson paid for the war and the Great Society without raising taxes enough, which pushed prices up in the late 1960s.", "The oil embargo came in 1973, two years after this speech.", "The crash of 1929 led to deflation and the Great Depression, not inflation in the 1960s.", "The Federal Reserve was created in 1913 and does not explain a rise in prices that began in the 1960s."]),
      mcq("t84-m05", "t84-s2", "easy", "",
        "Which action did Nixon announce to fight inflation?",
        ["a 90 day freeze on all prices and wages", "a tax on imported oil to cut consumption", "a ban on all strikes by union workers", "a plan to end the federal income tax"],
        ["Correct. The excerpt states that he was ordering a freeze on all prices and wages for 90 days.", "No tax on imported oil appears in the excerpt, and the oil crisis came later.", "Nixon did not ban strikes; he froze wages and prices.", "No plan to end the income tax appears in the speech."]),
      mcq("t84-m06", "t84-s2", "moderate", "Comparison",
        "Nixon's wage and price freeze is most similar to which earlier policy?",
        ["the price controls used during World War II", "the laissez-faire policies of the 1920s toward business", "the balanced budgets of the Eisenhower years", "the supply-side tax cuts of the Reagan years"],
        ["Correct. During World War II the Office of Price Administration controlled prices and rationed goods to hold down inflation.", "The 1920s relied on minimal government involvement in prices.", "Eisenhower's balanced budgets concerned spending and taxes, not direct price controls.", "The Reagan tax cuts came in 1981, after Nixon's policy."]),
      mcq("t84-m07", "t84-s3", "difficult", "Causation",
        "Which long-term trend most directly explains the decline in union membership described at the end of the passage?",
        ["the shift from manufacturing to service jobs", "the growth of the defense industry after 1950", "the extension of labor protections to farm workers", "the merger of the AFL and the CIO in 1955"],
        ["Correct. Unions were strongest in factories, so the loss of manufacturing jobs and the rise of service work shrank their base.", "Defense work was heavily unionized and does not explain a general decline.", "Farm workers were largely excluded from federal labor law, and extending protection would not have caused a decline.", "The merger of 1955 aimed to strengthen labor, and membership as a share of workers began to fall afterward."]),
      mcq("t84-m08", "t84-s3", "difficult", "Causation",
        "The Taft-Hartley Act of 1947 most directly reflected which development?",
        ["a conservative reaction to a wave of postwar strikes", "a Democratic Congress's effort to protect union power", "the rise of the Sunbelt as a center of industry", "the success of the Marshall Plan in Europe"],
        ["Correct. Many strikes in 1945 and 1946 led the Republican Congress elected in 1946 to limit union tactics.", "Republicans controlled Congress in 1947, and the act limited union power rather than protecting it.", "Sunbelt industry grew later and was not the cause of the law.", "The Marshall Plan began in 1948 and was a foreign aid program."]),
      { id: "t84-q1a", skill: "u8", type: "fr", set: "t84-s4", part: "SAQ 1", sub: "a", topic: "8.4",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of how widely the benefits of postwar prosperity were shared.",
        earns: "Describes a difference: Passage 1 says prosperity was widely shared and built a broad middle class, and Passage 2 says many Americans were left out.",
        yes: ["Passage 1 argues that prosperity reached most families and narrowed income gaps, while Passage 2 argues that many groups stayed poor or were shut out.", "Passage 1 stresses rising wages and a growing middle class, while Passage 2 stresses poverty and discrimination."],
        no: ["Both passages discuss the postwar economy (a similarity, not a difference).", "Passage 2 mentions Appalachia (names a detail without comparing)."],
        example: "Passage 1 argues that prosperity was widely shared, with rising wages, home ownership, and a large middle class. Passage 2 argues that prosperity left out many families, including the rural poor and Black families kept out of suburbs and good jobs.",
        notExample: "Both historians say the economy grew after World War II." },
      { id: "t84-q1b", skill: "u8", type: "fr", set: "t84-s4", part: "SAQ 1", sub: "b", topic: "8.4",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1945 to 1973, not mentioned in the passages, that supports the interpretation in Passage 1.",
        earns: "Names specific evidence from 1945 to 1973 of widely shared gains and explains how it supports Passage 1.",
        yes: ["The G.I. Bill sent millions of veterans to college and helped them buy homes, which widened the middle class.", "Median family income roughly doubled in real terms between 1947 and 1973, which shows broad gains.", "The 1950 contract between General Motors and the United Auto Workers tied wages to the cost of living and added pensions, a model for other industries."],
        no: ["Some families were poor (supports Passage 2).", "The economy grew (no specific evidence or link)."],
        example: "The G.I. Bill of 1944 paid for college and gave home loans to millions of veterans. This supports Passage 1 because it moved many working-class families into the middle class and spread the benefits of the boom widely.",
        notExample: "Many families bought televisions." },
      { id: "t84-q1c", skill: "u8", type: "fr", set: "t84-s4", part: "SAQ 1", sub: "c", topic: "8.4",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1945 to 1973, not mentioned in the passages, that supports the interpretation in Passage 2.",
        earns: "Names specific evidence from 1945 to 1973 of poverty or exclusion and explains how it supports Passage 2.",
        yes: ["In 1964 President Johnson declared a War on Poverty because roughly one in five Americans still lived below the poverty line, which shows many were left out.", "Michael Harrington's The Other America (1962) drew attention to millions of poor Americans that the affluent society had ignored.", "Many Black families were denied loans in neighborhoods marked as risky by lenders, a practice called redlining, until the Fair Housing Act of 1968."],
        no: ["The G.I. Bill helped veterans (supports Passage 1).", "Some people did not have as much money (no specific evidence or link)."],
        example: "In 1964 President Johnson launched a War on Poverty because a large share of Americans, about one in five, still lived in poverty. This supports Passage 2 because it shows that the prosperity of the 1950s had not reached millions of families.",
        notExample: "There was inflation in the 1970s." },
      ] },
  ],
};
