// AP U.S. History, Unit 7 topic quiz 7.5: World War I: Military and Diplomacy.
import { bars } from "../../plot.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.5", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t75-s1": {
    id: "t75-s1", name: "American losses in World War I", intro: "Use the chart below to answer the questions that follow.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["Battle deaths", "Other deaths in service", "Non-fatal wounds"], values: [53402, 63114, 204002], y: [0, 240000], step: 40000, yname: "Americans", fmt: (v) => v.toLocaleString("en-US"), alt: "Bar chart of American losses in World War I: battle deaths 53,402, other deaths in service 63,114, non-fatal wounds 204,002.", width: 520 }), caption: "U.S. servicemember deaths and wounds, World War I." },
      { table: { head: ["Category", "Americans"], rows: [["Battle deaths", "53,402"], ["Other deaths in service (non-theater)", "63,114"], ["Non-mortal woundings", "204,002"]] } },
      { cite: "U.S. Department of Veterans Affairs, Office of Public Affairs, America's Wars (fact sheet, November 2023), World War I (1917 to 1918).", url: "https://www.va.gov/opa/publications/factsheets/fs_americas_wars.pdf", kind: "data" },
    ] }],
  },
  "t75-s2": {
    id: "t75-s2", name: "The Zimmermann telegram, 1917", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "We intend to begin on the first of February unrestricted submarine warfare. We shall endeavor in spite of this to keep the United States of America neutral. In the event of this not succeeding, we make Mexico a proposal of alliance on the following basis: make war together, make peace together, generous financial support and an understanding on our part that Mexico is to reconquer the lost territory in Texas, New Mexico, and Arizona. ... Please call the President's attention to the fact that the ruthless employment of our submarines now offers the prospect of compelling England in a few months to make peace." },
      { cite: "Arthur Zimmermann, German foreign secretary, coded telegram to the German minister in Mexico, January 16, 1917 (English translation of the decoded text), as published on Wikisource.", url: "https://en.wikisource.org/wiki/Zimmermann_Telegram", kind: "primary" },
    ] }],
  },
  "t75-s3": {
    id: "t75-s3", name: "The Treaty of Versailles, 1919", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Article 231. The Allied and Associated Governments affirm and Germany accepts the responsibility of Germany and her allies for causing all the loss and damage to which the Allied and Associated Governments and their nationals have been subjected as a consequence of the war imposed upon them by the aggression of Germany and her allies. Article 232. The Allied and Associated Governments recognize that the resources of Germany are not adequate, after taking into account permanent diminutions of such resources which will result from other provisions of the present Treaty, to make complete reparation for all such loss and damage." },
      { cite: "Treaty of Versailles, Part VIII (Reparation), Articles 231 and 232, June 28, 1919, as published on Wikisource.", url: "https://en.wikisource.org/wiki/Treaty_of_Versailles/Part_VIII", kind: "primary" },
    ] }],
  },
  "t75-s4": {
    id: "t75-s4", name: "Why the United States entered World War I: two interpretations", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The United States entered World War I because Germany left it no real choice. Wilson worked for almost three years to keep the nation neutral, and he protested each German submarine attack that killed Americans. When Germany announced unrestricted submarine warfare in early 1917 and began sinking American ships, the president concluded that the country could not defend its rights as a neutral nation and asked Congress for a declaration of war." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The United States entered World War I largely because its economy and its leaders were already tied to the Allies. American banks lent billions of dollars to Britain and France, and American factories sold them munitions, so an Allied defeat would have harmed the economy. Wilson also believed that only by fighting could he shape the peace and spread democratic ideals. Submarine warfare was the trigger, but these ties made lasting neutrality unlikely." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t75", name: "Topic 7.5 Quiz: World War I: Military and Diplomacy", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t75-m01", "t75-s1", "easy", null, "What does the chart show about American losses in World War I?",
          ["Deaths from causes other than battle outnumbered battle deaths.", "Most American deaths came from German submarine attacks on troop ships.", "Fewer Americans were wounded than were killed, according to the chart.", "Battle deaths were the largest category of American loss in the war."],
          ["Correct. The chart shows 63,114 other deaths in service against 53,402 battle deaths.", "The chart does not show causes of death, and ship sinkings were only a small part of the total.", "Non-fatal wounds (204,002) were far more than deaths.", "Battle deaths (53,402) were smaller than other deaths in service (63,114)."]),
        mcq("t75-m02", "t75-s1", "moderate", "Causation", "Which factor best explains the large number of deaths outside battle?",
          ["The 1918 influenza pandemic spread through crowded camps and troop ships.", "German poison gas attacks on American training camps before shipping out", "Famine among American troops stationed in France during the winter of 1918", "German submarine attacks on the troop ships crossing the Atlantic Ocean"],
          ["Correct. The 1918 influenza pandemic swept through crowded training camps and transports and killed tens of thousands of service members.", "Gas attacks happened at the front in Europe, not in American training camps.", "American troops were well supplied with food, and famine was not a cause of death.", "Very few troop ships were sunk, so submarines caused a small part of these deaths."]),
        mcq("t75-m03", "t75-s1", "difficult", "Comparison", "American battle deaths were far fewer than those of France, Britain, or Germany. Which explanation is best?",
          ["American forces fought in large numbers only from the middle of 1918.", "American troops were kept out of the front lines for the whole war.", "American commanders avoided large offensives such as the Meuse-Argonne.", "Most American fighting took place at sea against the German fleet."],
          ["Correct. The United States declared war in April 1917 and its army reached full strength in France in 1918, so it fought only in the final months, including the Meuse-Argonne offensive.", "American troops did serve at the front, in battles such as Belleau Wood and the Meuse-Argonne.", "The Meuse-Argonne offensive in the fall of 1918 was a major American attack with heavy losses.", "Most fighting was on land in France, and the German fleet stayed largely in port."]),
        mcq("t75-m04", "t75-s2", "easy", "Causation", "When the telegram became public, it most directly",
          ["helped turn American opinion toward war with Germany.", "persuaded Mexico to join Germany in an alliance against the United States.", "led Congress to ratify the Treaty of Versailles and join the League.", "convinced Germany to halt its submarine attacks on American ships."],
          ["Correct. Britain gave the decoded telegram to the United States, and its publication in March 1917 angered Americans, who joined the war the next month.", "Mexico's government rejected the proposal.", "The Treaty of Versailles came in 1919, and the Senate refused to ratify it.", "Germany kept up its submarine campaign, and that campaign was in the telegram itself."]),
        mcq("t75-m05", "t75-s2", "moderate", "Causation", "Along with the telegram, which German action most directly led Wilson to ask for war?",
          ["The resumption of unrestricted submarine warfare in February 1917", "The invasion of neutral Belgium by German armies in August 1914", "The sinking of the Lusitania with Americans aboard in May 1915", "German support for Pancho Villa's raids into New Mexico in 1916"],
          ["Correct. Germany ended its pledge and began unrestricted submarine warfare on February 1, 1917, and American ships were sunk in the following weeks.", "The invasion of Belgium (1914) outraged many Americans but came years earlier.", "The sinking of the Lusitania (1915) led to a German pledge on submarines, which Germany broke in 1917.", "Villa's raid in 1916 was not a German act, and no such support was shown."]),
        mcq("t75-m06", "t75-s2", "moderate", "Continuity and Change", "The proposal to Mexico most directly challenged which earlier American policy?",
          ["The Monroe Doctrine's warning against European power in the Americas", "The Open Door policy's call for equal trade in China and elsewhere in Asia", "The Platt Amendment's limits on Cuban independence after the war with Spain", "Washington's warning against permanent alliances with European powers"],
          ["Correct. A German alliance with Mexico would have brought a European power into the Western Hemisphere, which the Monroe Doctrine (1823) opposed.", "The Open Door policy (1899 and 1900) concerned China.", "The Platt Amendment (1901) concerned Cuba, not Mexico.", "Washington's warning (1796) concerned American alliances and not those of other states."]),
        mcq("t75-m07", "t75-s3", "easy", "Causation", "These articles most directly led to",
          ["German resentment that later helped extremist movements", "American membership in the League of Nations and its Council", "the return of Germany's colonies by the victorious Allied powers", "an end to the Allied naval blockade within days of the signing"],
          ["Correct. Germans resented the \"war guilt\" blame and the reparations, and the bitterness and hardship later aided Hitler and the Nazis.", "The Senate refused to ratify the treaty, so the United States never joined the League.", "The treaty stripped Germany of its colonies.", "These articles concern reparations and say nothing of the blockade."]),
        mcq("t75-m08", "t75-s3", "difficult", "Comparison", "Compared with these articles, Wilson's Fourteen Points of 1918 emphasized",
          ["a fair peace and a League of Nations rather than blame and reparations", "permanent American control over Germany's former colonies overseas", "a ban on any international organization meant to keep the peace", "high tariffs on all goods imported from the defeated powers"],
          ["Correct. Wilson's Fourteen Points called for self-determination, freedom of the seas, and a League of Nations, and did not call for blaming Germany or for heavy reparations.", "The Fourteen Points called for fair adjustment of colonial claims, not American control.", "Wilson's last point called for a League of Nations.", "Wilson called for lower trade barriers among nations, not high tariffs."]),
        { id: "t75-q1a", skill: "u7", type: "fr", set: "t75-s4", part: "SAQ 1", sub: "a", topic: "7.5",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of why the United States entered World War I.",
          earns: "Describes a difference: Passage 1 stresses German submarine attacks on neutral rights, and Passage 2 stresses economic ties to the Allies and Wilson's goals.",
          yes: ["Passage 1 says submarine attacks forced the United States into the war, while Passage 2 says economic ties to the Allies made neutrality unlikely.", "Passage 1 treats the war as a defense of neutral rights, while Passage 2 adds Wilson's wish to shape the peace."],
          no: ["Both passages mention submarine warfare (a similarity).", "Passage 2 is about loans (names only one side)."],
          example: "Passage 1 argues that German submarine attacks on American ships gave Wilson no choice but war. Passage 2 argues that loans and trade with the Allies and Wilson's hope of shaping the peace had already made neutrality unlikely.", notExample: "Both passages say that Germany sank ships." },
        { id: "t75-q1b", skill: "u7", type: "fr", set: "t75-s4", part: "SAQ 1", sub: "b", topic: "7.5",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE historical event or development from 1914 to 1917 that supports the interpretation in Passage 1.",
          earns: "Explains an event such as the sinking of the Lusitania (1915), the Sussex pledge (1916), the resumption of unrestricted submarine warfare (February 1917), or the sinking of American merchant ships.",
          yes: ["In 1915 a German submarine sank the Lusitania, killing 128 Americans, and Wilson demanded that Germany stop such attacks.", "In February 1917 Germany resumed unrestricted submarine warfare, and in the weeks after American merchant ships were sunk."],
          no: ["The war began in Europe in 1914 (does not tie to neutral rights).", "Germany was an enemy (too vague)."],
          example: "In February 1917 Germany resumed unrestricted submarine warfare, breaking its earlier pledge, and German submarines then sank American merchant ships. This supports Passage 1's claim that attacks on neutral rights forced the United States to fight.", notExample: "The war started in 1914 after an assassination in Sarajevo." },
        { id: "t75-q1c", skill: "u7", type: "fr", set: "t75-s4", part: "SAQ 1", sub: "c", topic: "7.5",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE historical event or development from 1914 to 1917 that supports the interpretation in Passage 2.",
          earns: "Explains an event or development such as large American loans and munitions sales to Britain and France, or Wilson's call to make the world safe for democracy.",
          yes: ["American banks, led by J. P. Morgan and Company, lent billions of dollars to the Allies, so an Allied loss threatened American investors.", "Trade with the Allies, including munitions, boomed during the war and tied the American economy to their success."],
          no: ["The United States was neutral (a fact that does not support Passage 2).", "Americans disliked Germany (no tie to economic links)."],
          example: "American banks, led by J. P. Morgan and Company, lent billions of dollars to Britain and France, and American factories sold them munitions. This supports Passage 2's claim that these economic ties made lasting neutrality unlikely.", notExample: "Germany was a monarchy, so Americans disliked it." },
      ] },
  ],
};
