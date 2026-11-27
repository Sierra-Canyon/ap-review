// AP U.S. History, Unit 7 topic quiz 7.9: The Great Depression.
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.9", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";

export const sets = {
  "t79-s1": {
    id: "t79-s1", name: "The Bonus Army camp, 1932", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u7-bonus-army-camp.jpg",
        alt: "A black and white photograph of a makeshift camp of tents and shacks covered with striped awnings. A sign on the shack at upper left reads On to Washington, We Want the Bonus, Ambridge Pa. Veterans. In front, a veteran in an army shirt and cap crouches beside three mock graves made of mounded earth outlined with white stones and shells inside a little fence of white posts. Small markers on the graves read Mellon at left and Reed at right. A round sign on a post above the middle grave reads Bonus Not Dead, Still Breathing. Another man sits in the shade of the shack behind.",
        caption: "A news photograph from the summer of 1932 of a camp built in Washington, D.C., by the Bonus Expeditionary Force, World War I veterans who came from across the country to demand early payment of the service bonus Congress had promised for 1945.",
        credit: "Library of Congress, Prints and Photographs Division, Harris & Ewing Collection, LC-DIG-hec-36886",
        license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2016879658/" },
      { cite: "Harris & Ewing, \"On to Washington, we want the bonus, Ambridge Pa. Veterans,\" photograph, Washington, D.C., 1932. Library of Congress.", url: "https://www.loc.gov/item/2016879658/", kind: "primary" },
    ] }],
  },
  "t79-s2": {
    id: "t79-s2", name: "Roosevelt's First Inaugural Address, 1933", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Yet our distress comes from no failure of substance. We are stricken by no plague of locusts. ... Plenty is at our doorstep, but a generous use of it languishes in the very sight of the supply. Primarily this is because the rulers of the exchange of mankind's goods have failed, through their own stubbornness and their own incompetence, have admitted their failure, and abdicated. ... Our greatest primary task is to put people to work. This is no unsolvable problem if we face it wisely and courageously. It can be accomplished in part by direct recruiting by the Government itself, treating the task as we would treat the emergency of a war, but at the same time, through this employment, accomplishing greatly needed projects to stimulate and reorganize the use of our natural resources." },
      { cite: "Franklin D. Roosevelt, First Inaugural Address, March 4, 1933. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/20th_century/froos1.asp", kind: "primary" },
    ] }],
  },
  "t79-s3": {
    id: "t79-s3", name: "Hoover's Inaugural Address, 1929", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the large view, we have reached a higher degree of comfort and security than ever existed before in the history of the world. Through liberation from widespread poverty we have reached a higher degree of individual freedom than ever before. The devotion to and concern for our institutions are deep and sincere. We are steadily building a new race--a new civilization great in its own attainments. ... But all this majestic advance should not obscure the constant dangers from which self-government must be safeguarded. The strong man must at all times be alert to the attack of insidious disease." },
      { cite: "Herbert Hoover, Inaugural Address, March 4, 1929. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/20th_century/hoover.asp", kind: "primary" },
    ] }],
  },
  "t79-s4": {
    id: "t79-s4", name: "Hoover and the Depression: two interpretations", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Source 1", blocks: [
        { p: "Herbert Hoover met the greatest economic collapse in American history with ideas that were too small for it. He believed that business leaders, local charities, and state governments should carry the burden of relief, and he feared that direct federal aid would weaken the character of the people and unbalance the budget. He asked employers to keep wages and jobs steady, but they soon cut both. As banks failed and unemployment passed twenty percent, he held back federal help for individuals and signed the Hawley-Smoot Tariff, which deepened the crisis. His response seemed to the public to show a government that did not care." },
        { cite: PRACTICE, kind: "practice" },
      ] },
      { title: "Source 2", blocks: [
        { p: "Hoover is often remembered as a president who did nothing, but he used the federal government more than any earlier president had in a downturn. He called business leaders to the White House, created the Federal Farm Board, and asked Congress for public works. In 1932 he signed the Reconstruction Finance Corporation, which lent federal money to banks, railroads, and insurance companies, and the Federal Home Loan Bank Act. These steps laid groundwork that the New Deal later expanded. Hoover's failure lay less in doing nothing than in choosing measures that were too limited, and in refusing to put federal money directly in the hands of the unemployed." },
        { cite: PRACTICE, kind: "practice" },
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t79", name: "Topic 7.9 Quiz: The Great Depression", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t79-m01", "t79-s1", "easy", "Causation",
          "Which condition most directly explains why these veterans gathered in Washington in 1932?",
          ["Mass unemployment made early payment of the bonus urgent", "Congress had voted to end the pensions of Civil War veterans", "Hoover had ordered the army to draft older men for relief work", "Newly created New Deal agencies had turned them away"],
          ["Correct. Millions were out of work in 1932, and the veterans wanted the bonus promised for 1945 paid at once.", "Nothing in the image or in 1932 politics involved ending Civil War pensions; the marchers were World War I veterans.", "Hoover ordered no such draft, and the demand was for payment, not work.", "The New Deal began in 1933, after the Bonus Army marched."]),
        mcq("t79-m02", "t79-s1", "moderate", "Comparison",
          "The mock graves marked \"Mellon\" and \"Reed\" and the sign \"Bonus Not Dead, Still Breathing\" suggest that the veterans",
          ["blamed officials for blocking the bonus but would keep pressing", "had accepted the Senate's decision on the bill and were ready to go home", "wanted to honor the soldiers who had died in the Great War", "supported Hoover's plan to cut federal spending and balance the budget"],
          ["Correct. Treasury Secretary Andrew Mellon and Senator David Reed had opposed the bonus, and the sign says the cause lives on.", "The sign says the bonus is still alive, so the display refuses the Senate's decision.", "The graves mock officials; they do not honor the war dead.", "The veterans wanted federal money spent on them, which ran against Hoover's plan to cut spending."]),
        mcq("t79-m03", "t79-s1", "difficult", "Causation",
          "Which was the most likely political result of the way federal troops ended the Bonus Army protest in July 1932?",
          ["Hoover's image as a leader indifferent to suffering grew worse", "Congress paid the bonus in full before the election", "Voters rallied behind Hoover as a defender of law and order", "Veterans' groups took over the Republican convention"],
          ["Correct. Army troops under General Douglas MacArthur used tear gas and burned the camps, and the scenes hurt Hoover in the fall election.", "Congress did not pay the bonus then; it overrode a veto and paid it in 1936.", "Newspaper and newsreel accounts turned many voters against Hoover rather than toward him.", "No such takeover occurred; the Republican convention had already renominated Hoover in June."]),
        mcq("t79-m04", "t79-s2", "easy", "Causation",
          "Roosevelt places the main blame for the nation's distress on",
          ["leaders of finance and trade who had failed", "a shortage of farmland and natural resources in the country", "foreign competition that had taken over American markets", "heavy spending by the federal government on relief"],
          ["Correct. He says the \"rulers of the exchange of mankind's goods\" failed through stubbornness and incompetence.", "He says the opposite: the country suffers from no failure of substance.", "The excerpt says nothing about imports or foreign competition.", "The excerpt does not mention federal spending as a cause."]),
        mcq("t79-m05", "t79-s2", "moderate", "Continuity and Change",
          "Roosevelt's call to treat the need for jobs \"as we would treat the emergency of a war\" most directly foreshadowed",
          ["the Civilian Conservation Corps and the WPA", "Hoover's Reconstruction Finance Corporation loans to banks", "the Social Security Act's old-age pensions", "the Wagner Act's protections for union organizing"],
          ["Correct. The Civilian Conservation Corps (1933) and the Works Progress Administration (1935) hired people directly for public projects.", "The Reconstruction Finance Corporation came in 1932 under Hoover and lent money to institutions rather than hiring workers.", "Social Security (1935) paid pensions and insurance; it was not a direct hiring program.", "The Wagner Act (1935) protected the right to organize unions and did not create jobs."]),
        mcq("t79-m06", "t79-s2", "difficult", "Comparison",
          "Which statement best describes a difference between Roosevelt's approach in this excerpt and Hoover's approach before 1933?",
          ["Roosevelt proposed direct federal hiring, while Hoover mostly relied on voluntary action and loans", "Roosevelt rejected any federal role in recovery, while Hoover expanded relief payments to individuals", "Roosevelt favored raising tariffs to protect American jobs, while Hoover pressed to lower them", "Roosevelt blamed foreign governments for the crisis, while Hoover blamed American bankers"],
          ["Correct. Roosevelt called for the government itself to hire workers, while Hoover urged voluntary cooperation and, in 1932, loans to banks and businesses.", "This reverses the two men: Roosevelt called for federal action, and Hoover resisted direct relief to individuals.", "Hoover signed the Hawley-Smoot Tariff of 1930, which raised tariffs.", "Roosevelt blamed bankers and business leaders in this excerpt, and Hoover did not blame American bankers."]),
        mcq("t79-m07", "t79-s3", "easy", "Causation",
          "Which event most clearly undercut the confidence expressed in this excerpt?",
          ["The stock market crash of 1929 and what followed", "The ratification of the Eighteenth Amendment in 1919", "The passage of the Immigration Act of 1924 by Congress", "The Teapot Dome oil scandal of the early 1920s"],
          ["Correct. The crash in October 1929, seven months after the speech, began a collapse that brought mass unemployment.", "Prohibition began in 1920, nine years before the speech.", "The 1924 law limited immigration and was not an economic shock.", "Teapot Dome came before 1929 and hurt the Harding administration, not the economy."]),
        mcq("t79-m08", "t79-s3", "moderate", "Causation",
          "Which development of the 1920s most supports Hoover's claim about \"comfort and security\"?",
          ["Rising output of automobiles, radios, and appliances", "A steady rise in farm prices that ended the rural crisis", "A large surge in union membership across heavy industry", "Strict federal regulation of the stock market and banks"],
          ["Correct. Mass production of cars, radios, and appliances raised many families' standard of living.", "Farm prices stayed low through the 1920s, and farmers were in trouble well before the crash.", "Union membership fell in the 1920s.", "The federal government did little to regulate Wall Street until the 1930s."]),
        { id: "t79-q1a", skill: "u7", type: "fr", set: "t79-s4", part: "SAQ 1", sub: "a", topic: "7.9",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between Source 1 and Source 2 in their interpretations of Herbert Hoover's response to the Great Depression.",
          earns: "Describes a difference: Source 1 says Hoover's response was too small and held back federal help, while Source 2 says he used federal power more than earlier presidents and laid groundwork for the New Deal.",
          yes: ["Source 1 judges that Hoover did too little and refused federal help to individuals, while Source 2 says he took more federal action than any earlier president.", "Source 1 calls his response a failure to care, while Source 2 says it was limited but built toward the New Deal."],
          no: ["Both sources discuss Hoover (does not identify a difference).", "Source 1 is about Hoover and Source 2 is about the Depression (inaccurate)."],
          example: "Source 1 argues that Hoover's response was too small, because he held back federal help for individuals. Source 2 argues that he used the federal government more than earlier presidents had and prepared the way for the New Deal.",
          notExample: "Hoover was president during the Depression." },
        { id: "t79-q1b", skill: "u7", type: "fr", set: "t79-s4", part: "SAQ 1", sub: "b", topic: "7.9",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that a development from 1929 to 1932 supports the interpretation in Source 1.",
          earns: "Explains a development that shows Hoover relied on limited action or voluntary measures, such as the Hawley-Smoot Tariff of 1930, his refusal of direct federal relief, or the army's clearing of the Bonus Army in 1932.",
          yes: ["The Hawley-Smoot Tariff of 1930 raised duties, and other nations raised theirs, which shrank trade and deepened the Depression.", "Hoover's use of troops against the Bonus Army in 1932 made him seem uncaring toward suffering veterans."],
          no: ["The stock market crashed in 1929 (does not show how Hoover responded).", "Franklin Roosevelt won the election of 1932 (does not support Source 1 by itself)."],
          example: "Hoover signed the Hawley-Smoot Tariff in 1930. Other countries raised their own tariffs in return, trade shrank, and the Depression deepened, which supports Source 1's claim that his measures made things worse.",
          notExample: "Hoover did not help people." },
        { id: "t79-q1c", skill: "u7", type: "fr", set: "t79-s4", part: "SAQ 1", sub: "c", topic: "7.9",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that a development from 1929 to 1932 supports the interpretation in Source 2.",
          earns: "Explains a development that shows federal action under Hoover, such as the Federal Farm Board (1929), the Reconstruction Finance Corporation (1932), the Federal Home Loan Bank Act (1932), or the Emergency Relief and Construction Act (1932).",
          yes: ["The Reconstruction Finance Corporation of 1932 lent federal money to banks, railroads, and insurers, a use of federal power that the New Deal later expanded.", "The Federal Farm Board, created in 1929, bought crops to support prices, which shows the federal government acting in the economy."],
          no: ["Hoover asked citizens to be patient (does not show federal action).", "The Social Security Act was passed in 1935 (outside the years and not Hoover's act)."],
          example: "In 1932 Hoover signed the law creating the Reconstruction Finance Corporation, which lent federal money to banks and railroads. This supports Source 2, because it shows him using the federal government more than earlier presidents had.",
          notExample: "Hoover was a Republican." },
      ] },
  ],
};
