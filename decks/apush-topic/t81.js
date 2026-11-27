// AP U.S. History, Unit 8 topic quiz 8.1: Contextualizing the Period.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.1", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t81-s1": {
    id: "t81-s1", name: "Truman announces the atomic bomb, 1945", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The battle of the laboratories held fateful risks for us as well as the battles of the air, land and sea, and we have now won the battle of the laboratories as we have won the other battles. ... With American and British scientists working together we entered the race of discovery against the Germans. The United States had available the large number of scientists of distinction in the many needed areas of knowledge. It had the tremendous industrial and financial resources necessary for the project and they could be devoted to it without undue impairment of other vital war work. ... We have spent two billion dollars on the greatest scientific gamble in history-and won." },
      { cite: "Harry S. Truman, Statement by the President Announcing the Use of the A-Bomb at Hiroshima, August 6, 1945. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/statement-the-president-announcing-the-use-the-bomb-hiroshima", kind: "primary" },
    ] }],
  },
  "t81-s2": {
    id: "t81-s2", name: "The United States in 1945", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1945 the United States ended World War II as the strongest economic and military power in the world. Its cities and factories had not been bombed, and its industries had grown during the war while those of Europe and Asia lay in ruins. American leaders used this position to build a new international order. They helped found the United Nations in 1945, joined the International Monetary Fund and the World Bank, which were planned at Bretton Woods in 1944, and later funded European recovery through the Marshall Plan. Many of them believed that the failure of the United States to take part in world affairs after World War I had helped make a second war possible. For four years the United States also alone held the atomic bomb." },
      PRACTICE,
    ] }],
  },
  "t81-s3": {
    id: "t81-s3", name: "Rights movements and reaction, 1950 to 1980", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Between the 1950s and the 1970s, groups that had been shut out of the postwar prosperity organized to demand equal treatment. African Americans used boycotts, sit-ins, and marches to challenge segregation and won the Civil Rights Act of 1964 and the Voting Rights Act of 1965. Women, Latinos, American Indians, and gay Americans borrowed these methods and the language of equal rights. Each movement asked the federal government and the courts to act, and often they did. At the same time, many Americans came to believe that government had grown too large and that social change was moving too fast. By 1980 that reaction had helped create a powerful conservative movement." },
      PRACTICE,
    ] }],
  },
  "t81-s4": {
    id: "t81-s4", name: "Two views of the postwar boom", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The long boom after World War II was built by the federal government. Wartime spending had finally ended the Depression and left Americans with savings and a skilled workforce. After 1945, Washington kept the economy growing through the G.I. Bill, which paid for college and home loans for veterans, through federal mortgage insurance that made home ownership possible for millions of families, and through large military budgets that fed whole industries. Without these programs, private businesses would not have found enough buyers, and the middle class would not have grown as quickly as it did." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The long boom after World War II rested mainly on private enterprise and consumer demand. Americans had saved money during the war, when few goods were for sale, and once rationing ended they spent it on cars, appliances, and houses. American factories had escaped the bombing that wrecked industry in Europe and Asia, so American companies sold goods around the world with little competition. New technologies, from television to the transistor, created whole industries, and businesses, not government planners, decided where to invest. Government helped at the edges, but growth came from the energy of the market." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t81", name: "Topic 8.1 Quiz: Contextualizing the Period", group: "Unit 8: 1945 to 1980",
      items: [
      mcq("t81-m01", "t81-s1", "easy", "Causation",
        "Which development most directly explains the scale of the effort Truman describes?",
        ["federal mobilization of industry and science during the war", "a postwar surge in consumer spending on cars and appliances", "the Truman Doctrine's pledge of aid to Greece and Turkey in 1947", "the expansion of private home building in the postwar suburbs"],
        ["Correct. The Manhattan Project grew out of World War II mobilization, with federal money, two great production plants, and tens of thousands of workers.", "Consumer spending boomed after 1945, after the bomb had already been built.", "The Truman Doctrine was announced in March 1947, nearly two years after this statement.", "Suburban home building expanded after the war and had no role in producing the bomb."]),
      mcq("t81-m02", "t81-s1", "moderate", "Causation",
        "Which development of the following decades most directly resulted from the weapon Truman announces?",
        ["a nuclear arms race with the Soviet Union", "a return to the neutrality laws of the 1930s", "an end to the peacetime military draft by 1950", "a sharp decline in federal spending on scientific research"],
        ["Correct. The Soviet Union tested its own atomic bomb in 1949, and both sides then built larger arsenals for decades.", "The neutrality laws were abandoned before the war ended, and the United States did not return to them.", "The draft lapsed briefly in 1947, was restored in 1948, and ran until 1973.", "Federal research spending rose sharply after 1945, in part because of the arms race."]),
      mcq("t81-m03", "t81-s1", "moderate", "",
        "Truman's description of the project as a \"scientific gamble\" that was won most likely aims to",
        ["justify the huge wartime cost to taxpayers", "warn Americans that the weapon might still fail", "persuade Britain to give up its share of the research", "prepare the nation for cuts in science funding"],
        ["Correct. Truman reports a two billion dollar expense and presents it as a risk that paid off, which answers questions about the cost.", "He announces that the bomb has already been used and has worked.", "He praises the sharing of research between the United States and Britain and does not ask Britain to give up its share.", "He speaks of continuing and expanding the work, not of cutting science funding."]),
      mcq("t81-m04", "t81-s2", "moderate", "Causation",
        "Which development most directly explains why the United States took the lead in rebuilding the world economy after 1945?",
        ["the ruin of European and Asian industry while American output grew", "the success of the League of Nations in settling postwar disputes", "the recovery from the Great Depression in the early 1930s", "the discovery of vast new oil supplies in the Middle East"],
        ["Correct. With its rivals in ruins and its own factories intact, the United States held economic power no other nation could match.", "The League of Nations never included the United States and failed to prevent World War II.", "The Depression lasted until wartime spending ended it around 1941.", "Oil mattered later in the period, but it does not explain American leadership in 1945."]),
      mcq("t81-m05", "t81-s2", "easy", "Continuity and Change",
        "The institutions named in the passage most clearly mark a break with which earlier approach to foreign policy?",
        ["isolationism between the world wars", "the territorial imperialism of the 1890s", "the policy of containment adopted after 1947", "the Monroe Doctrine of 1823 in the Americas"],
        ["Correct. After refusing to join the League of Nations and passing neutrality laws in the 1930s, the United States now joined and led international bodies.", "American imperialism around 1898 involved taking colonies, not joining international institutions.", "Containment came after 1947 and was carried out partly through these institutions.", "The Monroe Doctrine concerned the Western Hemisphere and was not abandoned in 1945."]),
      mcq("t81-m06", "t81-s2", "moderate", "Causation",
        "The belief described in the passage's next-to-last sentence most directly shaped which American action?",
        ["joining the United Nations as a founding member", "passing the Neutrality Acts of the 1930s", "signing the Treaty of Versailles in 1919", "refusing to recognize the Soviet Union before 1933"],
        ["Correct. Many leaders, including Truman, saw American withdrawal after 1919 as a mistake and backed the United Nations to avoid repeating it.", "The Neutrality Acts came from the lesson drawn from World War I, to stay out, which is the opposite of the belief in the passage.", "The Senate rejected the Treaty of Versailles in 1919 and 1920, before this belief took hold.", "Nonrecognition of the Soviet Union ended in 1933 and was not tied to this belief."]),
      mcq("t81-m07", "t81-s3", "moderate", "Causation",
        "Which earlier development most directly gave the groups in the passage a legal basis for their demands?",
        ["the Fourteenth Amendment's equal protection clause", "the Homestead Act of 1862, which opened western land", "the Sherman Antitrust Act of 1890, aimed at monopolies", "the Open Door Notes of 1899, on trade with China"],
        ["Correct. Civil rights lawyers and later movements argued that the Fourteenth Amendment's guarantee of equal protection barred unequal treatment by government.", "The Homestead Act distributed western land and did not address equal rights.", "The Sherman Antitrust Act targeted business monopolies.", "The Open Door Notes were a foreign policy statement about trade in China."]),
      mcq("t81-m08", "t81-s3", "difficult", "Continuity and Change",
        "Which change over time does the passage best illustrate?",
        ["Excluded groups increasingly asked the federal government to enforce equal rights.", "States gained more power over civil rights policy as national protest groups lost influence.", "Federal courts stepped back from disputes over discrimination after the 1950s.", "Protest movements shifted from national goals to mostly local ones during the 1970s."],
        ["Correct. The passage describes movements that asked Washington and the courts to act and often won, as with the laws of 1964 and 1965.", "The passage shows federal action growing, and the national laws of 1964 and 1965 reduced state control over civil rights.", "Federal courts stayed deeply involved in cases on schools, voting, and employment.", "The movements sought national laws, such as the Civil Rights Act of 1964."]),
      { id: "t81-q1a", skill: "u8", type: "fr", set: "t81-s4", part: "SAQ 1", sub: "a", topic: "8.1",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of the causes of the postwar economic boom.",
        earns: "Describes a difference: Passage 1 credits federal government programs and spending, and Passage 2 credits private enterprise, consumer demand, and the lack of foreign competition.",
        yes: ["Passage 1 says the boom was built by government programs such as the G.I. Bill and military spending, while Passage 2 says it came from private business and consumers.", "Passage 1 argues the middle class needed federal help to grow, while Passage 2 says government only helped at the edges."],
        no: ["Both passages describe a long boom after World War II (a similarity, not a difference).", "Passage 2 mentions television (names a detail without comparing)."],
        example: "Passage 1 argues that federal programs, such as the G.I. Bill, federal mortgage insurance, and military budgets, created the boom. Passage 2 argues that the boom came mainly from private enterprise, as consumers spent wartime savings and American companies faced little foreign competition.",
        notExample: "Both historians think the United States was prosperous after World War II." },
      { id: "t81-q1b", skill: "u8", type: "fr", set: "t81-s4", part: "SAQ 1", sub: "b", topic: "8.1",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1945 to 1980, not mentioned in the passages, that supports the interpretation in Passage 1.",
        earns: "Names specific evidence from 1945 to 1980 of federal action and explains how it supports the claim that government programs drove the boom.",
        yes: ["The Federal-Aid Highway Act of 1956 paid for the interstate system, which created jobs and opened suburbs.", "Federal spending on the space program and defense contracts built the aerospace industry in the South and West.", "Federal Housing Administration and Veterans Administration loans made home ownership possible for millions of families."],
        no: ["Americans spent their savings on cars after the war (supports Passage 2).", "The economy grew quickly (no specific evidence or link)."],
        example: "The Federal-Aid Highway Act of 1956 committed the federal government to build the interstate highway system. This supports Passage 1 because it created jobs, opened land for suburban housing, and increased demand for cars and trucks.",
        notExample: "Private companies built new factories." },
      { id: "t81-q1c", skill: "u8", type: "fr", set: "t81-s4", part: "SAQ 1", sub: "c", topic: "8.1",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1945 to 1980, not mentioned in the passages, that supports the interpretation in Passage 2.",
        earns: "Names specific evidence from 1945 to 1980 of private enterprise, consumer demand, or the lack of foreign competition and explains how it supports the claim that the market drove the boom.",
        yes: ["William Levitt used mass-production methods to build thousands of houses in Levittown, which shows private builders meeting demand.", "Television ownership rose from a few million households in 1950 to nearly every household by 1970, which shows consumers buying new products.", "Japan and West Germany did not rebuild their industries until the 1950s, so American manufacturers dominated world markets."],
        no: ["The G.I. Bill paid for college (supports Passage 1).", "The economy grew in the 1950s (no specific evidence or link)."],
        example: "William Levitt used assembly-line methods to build thousands of houses at Levittown in the late 1940s and 1950s. This supports Passage 2 because a private company met a huge consumer demand for housing and sold the homes to families with money to spend.",
        notExample: "The government built highways." },
      ] },
  ],
};
