// AP U.S. History, Unit 7 topic quiz 7.10: The New Deal.
import { bars } from "../../plot.js";
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.10", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

const YEARS = ["1930", "1931", "1932", "1933", "1934", "1935", "1936", "1937", "1938", "1939", "1940", "1941"];
const GDP = [-8.5, -6.4, -12.9, -1.2, 10.8, 8.9, 12.9, 5.1, -3.3, 8.0, 8.8, 17.7];

export const sets = {
  "t710-s1": {
    id: "t710-s1", name: "Growth of the economy, 1930 to 1941", label: "Chart", intro: "Use the chart below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: YEARS, values: GDP, y: [-15, 20], step: 5, yname: "Percent change in real GDP", fmt: (v) => v.toFixed(1), width: 640, height: 320,
          alt: "Bar chart of the annual percent change in real gross domestic product from 1930 to 1941. The bars are negative from 1930 to 1933: minus 8.5, minus 6.4, minus 12.9, minus 1.2. They are positive from 1934 to 1937: 10.8, 8.9, 12.9, 5.1. 1938 is minus 3.3. Then 1939 is 8.0, 1940 is 8.8, and 1941 is 17.7." }),
        caption: "Annual percent change in real gross domestic product (the nation's output of goods and services, adjusted for price changes), 1930 to 1941" },
      { table: { head: ["Year", "Percent change in real GDP"], rows: YEARS.map((y, i) => [y, GDP[i].toFixed(1)]) } },
      { cite: "U.S. Bureau of Economic Analysis, Real Gross Domestic Product, annual percent change from the preceding period, via the Federal Reserve Bank of St. Louis (FRED series A191RL1A225NBEA), 1930 to 1941.", url: "https://fred.stlouisfed.org/series/A191RL1A225NBEA", kind: "data" },
    ] }],
  },
  "t710-s2": {
    id: "t710-s2", name: "Roosevelt's Second Inaugural Address, 1937", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "I see a United States which can demonstrate that, under democratic methods of government, national wealth can be translated into a spreading volume of human comforts hitherto unknown, and the lowest standard of living can be raised far above the level of mere subsistence. But here is the challenge to our democracy: In this nation I see tens of millions of its citizens--a substantial part of its whole population--who at this very moment are denied the greater part of what the very lowest standards of today call the necessities of life. ... I see one-third of a nation ill-housed, ill-clad, ill-nourished. It is not in despair that I paint you that picture. ... The test of our progress is not whether we add more to the abundance of those who have much; it is whether we provide enough for those who have too little." },
      { cite: "Franklin D. Roosevelt, Second Inaugural Address, January 20, 1937. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/20th_century/froos2.asp", kind: "primary" },
    ] }],
  },
  "t710-s3": {
    id: "t710-s3", name: "Schechter Poultry Corp. v. United States, 1935", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "We are told that the provision of the statute authorizing the adoption of codes must be viewed in the light of the grave national crisis with which Congress was confronted. Undoubtedly, the conditions to which power is addressed are always to be considered when the exercise of power is challenged. Extraordinary conditions may call for extraordinary remedies. But the argument necessarily stops short of an attempt to justify action which lies outside the sphere of constitutional authority. Extraordinary conditions do not create or enlarge constitutional power. The Constitution established a national government with powers deemed to be adequate, as they have proved to be both in war and peace, but these powers of the national government are limited by the constitutional grants." },
      { cite: "Chief Justice Charles Evans Hughes, opinion of the Court, A.L.A. Schechter Poultry Corp. v. United States, 295 U.S. 495 (1935). The Court unanimously struck down the codes of fair competition authorized by the National Industrial Recovery Act. Legal Information Institute, Cornell Law School.", url: "https://www.law.cornell.edu/supremecourt/text/295/495", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t710", name: "Topic 7.10 Quiz: The New Deal", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t710-m01", "t710-s1", "easy", null,
          "Which statement about the years 1930 to 1933 is best supported by the chart?",
          ["Output shrank in each year, and most sharply in 1932", "Output grew slowly in each year, and most in 1933", "Output shrank in 1930 and then grew in every later year", "Output stayed nearly level until the fall of 1932"],
          ["Correct. The bars are negative for all four years, with the deepest drop, minus 12.9 percent, in 1932.", "The chart shows declines, not growth, in all four years.", "The chart shows declines in 1931, 1932, and 1933 as well as 1930.", "The bars for 1930 and 1931 are already large declines, so output did not stay level."]),
        mcq("t710-m02", "t710-s1", "moderate", "Causation",
          "Which development most likely contributed to the growth from 1934 to 1936?",
          ["Federal spending and bank reforms under the New Deal", "Heavy wartime orders after the attack on Pearl Harbor", "A rise in tariffs under the Hawley-Smoot law", "Supreme Court decisions that struck down New Deal laws"],
          ["Correct. Relief spending, public works, farm payments, and bank reforms from 1933 on helped output recover.", "Pearl Harbor came in December 1941, after these years.", "The Hawley-Smoot Tariff of 1930 reduced trade and is linked to the decline.", "Decisions such as Schechter (1935) and Butler (1936) removed parts of the New Deal and did not cause growth."]),
        mcq("t710-m03", "t710-s1", "difficult", "Causation",
          "The decline in 1938 is best explained by",
          ["cuts in federal spending and new payroll taxes in 1937", "a Supreme Court ruling that struck down Social Security", "the sudden end of the Civilian Conservation Corps", "a new wave of bank failures after the end of federal deposit insurance"],
          ["Correct. Roosevelt's effort to balance the budget cut relief spending, and Social Security payroll taxes began in 1937, which pulled money out of the economy.", "The Court upheld the Social Security Act in 1937.", "The Civilian Conservation Corps continued until 1942.", "Federal deposit insurance was not ended; the FDIC remained in place."]),
        mcq("t710-m04", "t710-s1", "moderate", "Causation",
          "The sharp rise in 1941 is best explained by",
          ["rearmament and defense spending as war drew nearer", "the Agricultural Adjustment Act's payments to farmers", "the Social Security Act's new pension system", "the repeal of the Eighteenth Amendment"],
          ["Correct. Defense contracts, the draft, and Lend-Lease orders put people to work and raised factory output.", "The Agricultural Adjustment Act dates from 1933 and aimed to raise farm prices.", "Social Security began in 1935 and paid pensions, which did not add to output in this way.", "Repeal of Prohibition came in 1933."]),
        mcq("t710-m05", "t710-s2", "easy", null,
          "Roosevelt's closing sentence in the excerpt reflects the belief that the government should",
          ["take responsibility for the well-being of the poor", "leave economic outcomes to the free market alone", "limit federal help to those who had held steady jobs", "lower taxes on the nation's largest fortunes and estates"],
          ["Correct. He says progress is measured by whether those who have too little receive enough.", "He argues against leaving poverty alone and calls it a challenge to democracy.", "He speaks of millions who were denied basic needs, not only workers who had been employed.", "He does not call for lower taxes on the wealthy; he says abundance for those who have much is not the test."]),
        mcq("t710-m06", "t710-s2", "moderate", "Causation",
          "Which event most directly encouraged Roosevelt to speak so boldly in January 1937?",
          ["His landslide reelection in 1936 over Republican Alf Landon", "A Court ruling in favor of the National Recovery Administration", "The end of unemployment in most of the nation's cities", "The ratification of the Twenty-first Amendment in 1933"],
          ["Correct. Roosevelt won 46 of 48 states in 1936, and he took the result as approval of the New Deal.", "The Court struck down the National Recovery Administration in 1935.", "Unemployment was still high in 1937, which is why he spoke of the one-third who were ill-housed.", "The Twenty-first Amendment, repealing Prohibition, was ratified in 1933 and was not about the New Deal's direction."]),
        mcq("t710-m07", "t710-s2", "difficult", "Continuity and Change",
          "Which later act most directly continued the goal Roosevelt describes in the excerpt?",
          ["The Fair Labor Standards Act of 1938, which set a minimum wage", "The Economy Act of 1933, which cut federal salaries and benefits", "The Neutrality Act of 1937, which limited arms sales abroad", "The Taft-Hartley Act of 1947, which limited union power and strikes"],
          ["Correct. The Fair Labor Standards Act (1938) set minimum wages and maximum hours for many workers, which helped those with too little.", "The Economy Act of 1933 cut government pay and veterans' benefits, and it came before this speech.", "The Neutrality Act of 1937 dealt with arms sales and foreign wars, not poverty.", "Taft-Hartley (1947) limited unions, which ran against the speech's concern for workers."]),
        mcq("t710-m08", "t710-s2", "moderate", "Comparison",
          "Which group would most likely have criticized this speech for going too far?",
          ["Business leaders who wanted a smaller federal government", "Industrial workers who had joined new industrial unions", "Farmers who received payments for cutting production", "City residents who held jobs on public works projects"],
          ["Correct. Many business leaders and conservatives opposed higher taxes, regulation, and a larger federal role.", "Workers who had gained union rights under the Wagner Act were among Roosevelt's supporters.", "Farmers who received payments under the Agricultural Adjustment Act benefited from New Deal programs.", "Workers on public works projects relied on federal help and generally supported it."]),
        { id: "t710-q1a", skill: "u7", type: "fr", set: "t710-s3", part: "SAQ 1", sub: "a", topic: "7.10",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Describe ONE argument the Court makes about the limits of the national government's power.",
          earns: "Describes an argument: a crisis, however grave, does not give the national government powers the Constitution does not grant.",
          yes: ["The Court argues that extraordinary conditions such as a national crisis do not create or enlarge constitutional power.", "The Court says the powers of the national government are limited by the constitutional grants, even in a crisis."],
          no: ["The Court was deciding a case about poultry (does not describe an argument).", "The Court supported Roosevelt (inaccurate for this case)."],
          example: "The Court argues that a grave national crisis cannot create new constitutional power. It says that extraordinary conditions may call for extraordinary remedies, but those remedies must stay within the powers the Constitution grants.",
          notExample: "The Court made a ruling about the New Deal." },
        { id: "t710-q1b", skill: "u7", type: "fr", set: "t710-s3", part: "SAQ 1", sub: "b", topic: "7.10",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that economic conditions in the early 1930s led Congress to pass the law that the Court struck down in this case.",
          earns: "Explains how the Depression led to the National Industrial Recovery Act of 1933: falling prices and wages, business failures, and mass unemployment led Congress to let industries write codes of fair competition to restore prices and jobs.",
          yes: ["Falling prices and wages and widespread business failures led Congress in 1933 to pass the National Industrial Recovery Act, which let industries set codes to stop price cutting.", "Mass unemployment led Congress to try to raise wages and spread work through industry codes under the National Recovery Administration."],
          no: ["Roosevelt wanted more power (does not use economic conditions).", "The stock market crashed in 1929 (does not connect to the law)."],
          example: "Prices, wages, and profits fell sharply after 1929, and millions were out of work. In 1933 Congress passed the National Industrial Recovery Act, which let industries write codes of fair competition to stop price cutting and raise wages.",
          notExample: "The economy was bad, so Congress passed laws." },
        { id: "t710-q1c", skill: "u7", type: "fr", set: "t710-s3", part: "SAQ 1", sub: "c", topic: "7.10",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that Supreme Court decisions such as this one affected the New Deal or Roosevelt's actions from 1935 to 1937.",
          earns: "Explains an effect: later New Deal laws were written to fit the Court's limits, Roosevelt proposed adding justices to the Court in 1937, or key programs were ended or reshaped.",
          yes: ["After the Court struck down the National Recovery Administration and the Agricultural Adjustment Act, Roosevelt proposed in 1937 to add justices to the Court, which caused a fight in Congress.", "Congress drew the Wagner Act and the Social Security Act of 1935 more carefully, and the Court upheld both in 1937."],
          no: ["The Court was unfair to Roosevelt (opinion, not an effect).", "The Court ended the Depression (inaccurate)."],
          example: "After the Court struck down major New Deal laws, Roosevelt proposed in 1937 to add new justices to the Court. The plan failed in Congress, but the Court soon began to uphold New Deal laws such as the Wagner Act.",
          notExample: "Roosevelt did not like the Court." },
      ] },
  ],
};
