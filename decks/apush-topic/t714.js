// AP U.S. History, Unit 7 topic quiz 7.14: Postwar Diplomacy.
import { bars } from "../../plot.js";
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.14", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

const LAB = ["United States", "United Kingdom", "Soviet Union", "China", "France", "India", "Canada", "Netherlands"];
const QUOTA = [2750, 1300, 1200, 550, 450, 400, 300, 275];

export const sets = {
  "t714-s1": {
    id: "t714-s1", name: "Quotas in the International Monetary Fund, 1944", label: "Chart", intro: "Use the chart below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["U.S.", "U.K.", "USSR", "China", "France", "India", "Canada", "Netherlands"], values: QUOTA, y: [0, 3000], step: 500, yname: "Millions of U.S. dollars", fmt: (v) => String(v), width: 680, height: 320,
          alt: "Bar chart of the quotas of eight countries in the International Monetary Fund as set at the Bretton Woods conference in 1944, in millions of dollars. United States 2,750; United Kingdom 1,300; Soviet Union 1,200; China 550; France 450; India 400; Canada 300; Netherlands 275." }),
        caption: "The eight largest quotas listed in Schedule A of the Articles of Agreement of the International Monetary Fund, July 1944 (millions of U.S. dollars)" },
      { table: { head: ["Country", "Quota (millions of dollars)"], rows: LAB.map((c, i) => [c, String(QUOTA[i])]) } },
      { cite: "Articles of Agreement of the International Monetary Fund, Bretton Woods, July 1944, Schedule A (Quotas), as printed in A Decade of American Foreign Policy: Basic Documents, 1941 to 1949. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/20th_century/decad047.asp", kind: "data" },
    ] }],
  },
  "t714-s2": {
    id: "t714-s2", name: "The Preamble to the United Nations Charter, 1945", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "WE THE PEOPLES OF THE UNITED NATIONS DETERMINED to save succeeding generations from the scourge of war, which twice in our lifetime has brought untold sorrow to mankind, and to reaffirm faith in fundamental human rights, in the dignity and worth of the human person, in the equal rights of men and women and of nations large and small, ... AND FOR THESE ENDS to practice tolerance and live together in peace with one another as good neighbours, and to unite our strength to maintain international peace and security, ... HAVE RESOLVED TO COMBINE OUR EFFORTS TO ACCOMPLISH THESE AIMS" },
      { cite: "Charter of the United Nations, Preamble, signed at San Francisco, June 26, 1945. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/20th_century/unchart.asp", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t714", name: "Topic 7.14 Quiz: Postwar Diplomacy", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t714-m01", "t714-s1", "easy", null,
          "Which statement about the chart is correct?",
          ["The United States held over twice the next-largest quota", "The Soviet Union held the largest quota of any country", "China held a larger quota than the United Kingdom did", "Canada held a larger quota than India or France"],
          ["Correct. The American quota of 2,750 million dollars is more than twice the British quota of 1,300 million.", "The Soviet quota of 1,200 million was third, behind the United States and the United Kingdom.", "China's quota was 550 million, far below the 1,300 million of the United Kingdom.", "India's quota of 400 million was larger than Canada's 300 million."]),
        mcq("t714-m02", "t714-s1", "moderate", "Causation",
          "Which condition best explains the size of the American quota?",
          ["The United States emerged from the war with the strongest economy and most gold", "The United States had borrowed more from its allies than any other country", "The League of Nations had assigned the shares before the war began", "The Marshall Plan had already rebuilt American industry"],
          ["Correct. American industry had boomed during the war, and the nation held much of the world's gold, so it had the greatest financial strength.", "The United States had lent to its allies and was owed money; it was not the largest borrower.", "The League of Nations did not set quotas, and the United States was never a member.", "The Marshall Plan (1948) sent American aid to Europe and did not rebuild the American economy."]),
        mcq("t714-m03", "t714-s1", "moderate", "Causation",
          "The Bretton Woods conference was held mainly to",
          ["stabilize currencies and encourage trade after the war", "divide Germany into four zones of occupation", "draw up a peace treaty with Japan and its allies", "form a military alliance against the Soviet Union"],
          ["Correct. Delegates created the International Monetary Fund and the World Bank to avoid the currency and trade conflicts of the 1930s.", "The zones in Germany were settled at Yalta and Potsdam.", "The peace treaty with Japan was signed in 1951.", "The North Atlantic Treaty, a military alliance, was signed in 1949, and the Soviet Union was a participant at Bretton Woods."]),
        mcq("t714-m04", "t714-s1", "difficult", "Comparison",
          "How did American policy in 1944 differ most from American policy after World War I?",
          ["The United States took the lead in building institutions for the world economy", "The United States left the design of postwar institutions to Britain and the Soviet Union", "The United States refused to take part in any international organization", "The United States relied on high tariffs to protect its industries"],
          ["Correct. After 1919 the Senate rejected the League of Nations, while in 1944 the United States helped design and lead new international economic institutions.", "American delegates, led at the Treasury by Harry Dexter White, shaped the plans along with the British delegation led by John Maynard Keynes.", "This describes the post-1919 position of the Senate, not the policy of 1944.", "High tariffs, as in the Fordney-McCumber and Hawley-Smoot laws, marked the 1920s and early 1930s, and Bretton Woods aimed to lower trade barriers."]),
        mcq("t714-m05", "t714-s2", "easy", "Continuity and Change",
          "Which earlier effort to keep the peace did the United Nations most directly replace?",
          ["The League of Nations", "The Kellogg-Briand Pact", "The Concert of Europe", "The Triple Alliance"],
          ["Correct. The League of Nations, created in 1919 and weakened by the absence of the United States, ended in 1946 and gave way to the UN.", "The Kellogg-Briand Pact was an agreement to renounce war, not an organization.", "The Concert of Europe was a nineteenth-century arrangement among European powers.", "The Triple Alliance (1882) was a military alliance among Germany, Austria-Hungary, and Italy."]),
        mcq("t714-m06", "t714-s2", "moderate", "Comparison",
          "Which earlier proposal is the closest in purpose to the one in this excerpt?",
          ["Wilson's call for a general association of nations", "Hay's Open Door notes on equal trade in China", "Roosevelt's Corollary to the Monroe Doctrine", "The Washington Naval Treaty's limits on warships"],
          ["Correct. The fourteenth of Wilson's Fourteen Points called for an association of nations to guarantee peace and independence.", "The Open Door notes asked for equal trade in China and did not set up a peacekeeping body.", "The Roosevelt Corollary claimed a police power in the Western Hemisphere.", "The Washington Naval Treaty (1922) limited warships among a few powers and did not create a general organization."]),
        mcq("t714-m07", "t714-s2", "moderate", "Causation",
          "Which development most limited the United Nations' ability to \"unite our strength\" in its first years?",
          ["The Cold War rivalry of the United States and the USSR", "The German surrender of May 1945 and its aftermath", "The creation of the World Bank and the IMF in 1944", "The meeting of the Allied leaders at Tehran in 1943"],
          ["Correct. The two superpowers often disagreed, and their veto power on the Security Council blocked joint action.", "Germany's surrender ended the war in Europe and did not limit the UN.", "The World Bank was a related institution formed to help economic recovery.", "The Tehran Conference of 1943 brought the Allies together and came before the UN."]),
        mcq("t714-m08", "t714-s2", "difficult", "Comparison",
          "Which feature of the Charter most clearly limited the equal rights of \"nations large and small\" that the preamble describes?",
          ["The permanent seats and veto of five powers on the Security Council", "The one vote given to each member nation in the General Assembly", "The creation of an International Court of Justice at The Hague", "The requirement that members settle disputes by peaceful means"],
          ["Correct. The United States, Britain, the Soviet Union, France, and China held permanent seats and could block Security Council action.", "One vote for each member in the General Assembly treated large and small nations alike.", "The Court was created to settle disputes under law and did not set up unequal powers.", "A duty to settle disputes peacefully applied to all members equally."]),
        { id: "t714-q1a", skill: "u7", type: "fr", set: "t714-s1", part: "SAQ 1", sub: "a", topic: "7.14",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Describe ONE pattern shown in the chart.",
          earns: "Describes a pattern: the United States held by far the largest quota, the United Kingdom and the Soviet Union followed, and the quotas of the other countries were much smaller.",
          yes: ["The United States had the largest quota, more than twice that of the United Kingdom.", "Three countries, the United States, the United Kingdom, and the Soviet Union, held much larger quotas than the others."],
          no: ["The chart shows eight countries (does not describe a pattern).", "The Soviet Union had the largest quota (inaccurate)."],
          example: "The chart shows that the United States held by far the largest quota, 2,750 million dollars, more than twice the 1,300 million of the United Kingdom. All other countries had much smaller quotas.",
          notExample: "The chart has bars." },
        { id: "t714-q1b", skill: "u7", type: "fr", set: "t714-s1", part: "SAQ 1", sub: "b", topic: "7.14",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that a development in the 1930s contributed to the creation of the institutions established at Bretton Woods.",
          earns: "Explains a development of the 1930s, such as the collapse of trade after the Hawley-Smoot Tariff, competing currency devaluations, or the Depression itself, that led leaders to seek a stable system for currencies and trade.",
          yes: ["High tariffs such as the Hawley-Smoot Tariff of 1930 and the retaliation they brought shrank world trade, and leaders at Bretton Woods wanted to prevent that in the future.", "Nations devalued their currencies to gain trade advantages in the 1930s, which led leaders in 1944 to create the International Monetary Fund to keep exchange rates stable."],
          no: ["World War II began in 1939 (does not link to the institutions).", "The Marshall Plan was announced in 1947 (after Bretton Woods)."],
          example: "In the 1930s nations raised tariffs, including the Hawley-Smoot Tariff of 1930, and others did the same in return. World trade shrank and the Depression deepened, so the leaders at Bretton Woods created the International Monetary Fund and the World Bank to prevent a repeat.",
          notExample: "There was a Depression." },
        { id: "t714-q1c", skill: "u7", type: "fr", set: "t714-s1", part: "SAQ 1", sub: "c", topic: "7.14",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that the United States used its economic strength to shape the postwar world from 1944 to 1947.",
          earns: "Explains a way: helping found the IMF and World Bank, lending to Britain in 1946, aid to Greece and Turkey in 1947, or proposing the Marshall Plan in June 1947.",
          yes: ["The United States took the largest share in the new International Monetary Fund and World Bank, which gave it great influence over postwar finance.", "In 1947 the United States offered economic aid to Greece and Turkey under the Truman Doctrine, using its wealth to resist Soviet influence."],
          no: ["The United States won the war (does not describe how economic strength was used).", "The United States built the interstate highways (1950s)."],
          example: "In June 1947 Secretary of State George Marshall proposed American aid to help rebuild Europe. The United States used its large economy to speed recovery and to strengthen nations against Soviet influence.",
          notExample: "The United States was rich." },
      ] },
  ],
};
