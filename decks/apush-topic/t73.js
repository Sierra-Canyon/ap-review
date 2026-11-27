// AP U.S. History, Unit 7 topic quiz 7.3: The Spanish-American War.
import { bars } from "../../plot.js";
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.3", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t73-s1": {
    id: "t73-s1", name: "American losses in the Spanish-American War", intro: "Use the chart below to answer the questions that follow.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["Battle deaths", "Other deaths in service", "Non-fatal wounds"], values: [385, 2061, 1662], y: [0, 2400], step: 400, yname: "Americans", fmt: (v) => v.toLocaleString("en-US"), alt: "Bar chart of American losses in the Spanish-American War: battle deaths 385, other deaths in service 2,061, non-fatal wounds 1,662.", width: 480 }), caption: "U.S. servicemember deaths and wounds, Spanish-American War." },
      { table: { head: ["Category", "Americans"], rows: [["Battle deaths", "385"], ["Other deaths in service (non-theater)", "2,061"], ["Non-mortal woundings", "1,662"]] } },
      { cite: "U.S. Department of Veterans Affairs, Office of Public Affairs, America's Wars (fact sheet, November 2023), Spanish-American War (1898 to 1902).", url: "https://www.va.gov/opa/publications/factsheets/fs_americas_wars.pdf", kind: "data" },
    ] }],
  },
  "t73-s2": {
    id: "t73-s2", name: "The de Lome letter, 1898", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The Message has been a disillusionment to the insurgents who expected something different; but I regard it as bad (for us). Besides the ingrained and inevitable bluntness (grosería) with which is repeated all that the press and public opinion in Spain have said about Weyler, it once more shows what McKinley is, weak and a bidder for the admiration of the crowd besides being a would-be politician (politicastro) who tries to leave a door open behind himself while keeping on good terms with the jingoes of his party." },
      { cite: "Enrique Dupuy de Lôme, Spanish minister to the United States, private letter to José Canalejas, as published in the New York Journal on February 9, 1898, after Cuban rebels obtained it. Text from Wikisource.", url: "https://en.wikisource.org/wiki/Dupuy_de_L%C3%B4me_Letter", kind: "primary" },
    ] }],
  },
  "t73-s3": {
    id: "t73-s3", name: "The Platt Amendment, 1901", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Article I.-That the government of Cuba shall never enter into any treaty or other compact with any foreign power or powers which will impair or tend to impair the independence of Cuba ... Article III. That the government of Cuba consents that the United States may exercise the right to intervene for the preservation of Cuban independence, the maintenance of a government adequate for the protection of life, property, and individual liberty ... Article VII. That to enable the United States to maintain the independence of Cuba, and to protect the people thereof, as well as for its own defense, the government of Cuba will sell or lease to the United States lands necessary for coaling or naval stations at certain specified points to be agreed upon with the President of the United States." },
      { cite: "Platt Amendment, attached to the Army Appropriations Act of March 2, 1901, as a condition for ending the American military occupation of Cuba. Text from Wikisource.", url: "https://en.wikisource.org/wiki/Platt_Amendment", kind: "primary" },
    ] }],
  },
  "t73-s4": {
    id: "t73-s4", name: "The Treaty of Paris, 1898", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "Article I. Spain relinquishes all claim of sovereignty over and title to Cuba. ... Article II. Spain cedes to the United States the island of Porto Rico and other islands now under Spanish sovereignty in the West Indies, and the island of Guam in the Marianas or Ladrones. Article III. Spain cedes to the United States the archipelago known as the Philippine Islands ... The United States will pay to Spain the sum of twenty million dollars ($20,000,000) within three months after the exchange of the ratifications of the present treaty. ... Article IX. ... The civil rights and political status of the native inhabitants of the territories hereby ceded to the United States shall be determined by the Congress." },
      { cite: "Treaty of Peace Between the United States and Spain (Treaty of Paris), December 10, 1898. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/19th_century/sp1898.asp", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t73", name: "Topic 7.3 Quiz: The Spanish-American War", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t73-m01", "t73-s1", "easy", null, "What does the chart best show about American losses in the war?",
          ["Deaths from causes other than battle outnumbered battle deaths.", "Most American deaths came in the fighting around Santiago in July 1898.", "Wounded soldiers outnumbered the dead from every cause combined.", "Battle deaths were the largest category of American loss in the war."],
          ["Correct. The chart shows 2,061 other deaths in service against 385 battle deaths.", "The chart does not show where deaths occurred, and battle deaths were the smallest group.", "Non-fatal wounds (1,662) were fewer than all deaths together (2,446).", "Battle deaths (385) were the smallest of the three bars."]),
        mcq("t73-m02", "t73-s1", "moderate", "Causation", "Which factor best explains the pattern in the chart?",
          ["Typhoid and yellow fever spread in crowded, poorly supplied army camps.", "Spanish submarines sank most of the troop ships carrying American soldiers.", "The war dragged on for years of nonstop fighting on several fronts at once.", "American units fought mainly in winter campaigns in cold mountain country."],
          ["Correct. Disease, including typhoid and yellow fever, killed far more soldiers than combat did, because camps were crowded and the army was poorly supplied and unprepared.", "Spain had no submarine fleet to speak of, and troop ships crossed to Cuba with little loss.", "The war lasted only about four months in 1898, so it was brief.", "The main campaigns were in the tropical climates of Cuba and the Philippines, not winter mountains."]),
        mcq("t73-m03", "t73-s1", "difficult", "Comparison", "Which conclusion about the war is best supported by the chart and by course knowledge?",
          ["The war was short and won overseas territory at a low cost in battle deaths.", "The war was long, and heavy battle losses led Americans to reject overseas territory.", "The war ended in a stalemate that left Spanish rule in Cuba unchanged.", "The war cost more American lives than the Civil War and ended the draft."],
          ["Correct. The fighting lasted months, battle deaths were 385, and the Treaty of Paris gave the nation Puerto Rico, Guam, and the Philippines.", "This reverses the facts: the war was short, and Americans debated but accepted territory.", "Spain was defeated and gave up Cuba in the treaty, so the war did not end in a stalemate.", "Civil War deaths were in the hundreds of thousands, and there was no draft in 1898."]),
        mcq("t73-m04", "t73-s2", "easy", "Causation", "The publication of this letter most directly",
          ["angered Americans and added to the pressure for war with Spain.", "persuaded Spain to give up Cuba without a fight and avoid war.", "led Congress to pass the Platt Amendment before the war began.", "persuaded President McKinley to annex Hawaii in the summer of 1898."],
          ["Correct. The New York Journal printed the letter on February 9, 1898, and its insult to the president inflamed public opinion, a week before the USS Maine exploded.", "Spain kept fighting the Cuban rebels, and the war began in April 1898.", "The Platt Amendment came in 1901, after the war.", "Hawaii was annexed by a joint resolution of Congress in July 1898, and the letter was not the cause."]),
        mcq("t73-m05", "t73-s2", "moderate", "Causation", "The newspaper's publication of the letter best illustrates",
          ["how sensational newspapers shaped public opinion in favor of going to war.", "how the federal government controlled news about foreign affairs.", "how Spain tried to win American support for its rule in Cuba.", "how muckrakers exposed abuses by large corporations."],
          ["Correct. Papers such as William Randolph Hearst's Journal competed for readers with sensational stories on Cuba, a style called yellow journalism.", "The letter was stolen and printed by a newspaper, not released by the government.", "The letter insulted McKinley and hurt Spain's cause in the United States.", "Muckrakers wrote about corporations and cities in the early 1900s, and this letter concerns foreign policy in 1898."]),
        mcq("t73-m06", "t73-s3", "easy", null, "The Platt Amendment most directly limited",
          ["Cuba's independence, by giving the United States a right to intervene.", "Puerto Rico's right to choose its own governor by a popular vote of its people.", "the Philippines' freedom to trade with Great Britain, Japan, and other powers.", "Panama's control over the canal zone after it won independence from Colombia."],
          ["Correct. Cuba had to accept American intervention, naval stations, and limits on treaties and debt as a condition of ending the occupation.", "Puerto Rico was governed under the Foraker Act of 1900, which is a different law.", "The Philippines were an American possession, and the amendment concerned Cuba.", "Panama's canal zone was the subject of the Hay-Bunau-Varilla Treaty of 1903."]),
        mcq("t73-m07", "t73-s3", "moderate", "Continuity and Change", "Which action later ended the right of intervention that Article III created?",
          ["A 1934 treaty under Franklin Roosevelt's Good Neighbor policy", "The Roosevelt Corollary to the Monroe Doctrine, announced in 1904", "The Teller Amendment, passed by Congress before the war in 1898", "Woodrow Wilson's policy of moral diplomacy, announced in 1913"],
          ["Correct. In 1934 the United States and Cuba signed a treaty that ended the Platt Amendment, as part of the Good Neighbor policy.", "The Roosevelt Corollary (1904) claimed more power to intervene in Latin America.", "The Teller Amendment (1898) came before the war and pledged not to annex Cuba.", "Wilson's moral diplomacy (1913) still included military interventions in the Caribbean."]),
        mcq("t73-m08", "t73-s3", "difficult", "Comparison", "Which statement best compares the Platt Amendment with the Teller Amendment of 1898?",
          ["Teller renounced annexing Cuba, while Platt kept American influence over its affairs.", "Teller limited Cuba's independence, while Platt promised independence without conditions.", "Both gave the United States a permanent naval base on Cuban land after the war.", "Both required Cuba to become an American territory after the war ended."],
          ["Correct. The Teller Amendment said the United States would leave Cuba to its people, but the Platt Amendment gave the United States a right to intervene.", "This reverses them: Teller promised Cuban control, and Platt limited it.", "Only the Platt Amendment provided for naval stations, which led to Guantanamo Bay.", "Neither made Cuba a territory, and Cuba stayed formally independent."]),
        { id: "t73-q1a", skill: "u7", type: "fr", set: "t73-s4", part: "SAQ 2", sub: "a", topic: "7.3",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Identify ONE territory that the excerpt says Spain gave to the United States.",
          earns: "Identifies Puerto Rico, Guam, the Philippines, or another island named in Article II or III.",
          yes: ["Puerto Rico.", "The Philippine Islands, or Guam."],
          no: ["Cuba (Article I says Spain gave up its claim but did not cede Cuba to the United States).", "Spain gave land (does not name a territory)."],
          example: "The excerpt says that Spain gave the Philippine Islands to the United States for twenty million dollars.", notExample: "Spain gave Cuba to the United States." },
        { id: "t73-q1b", skill: "u7", type: "fr", set: "t73-s4", part: "SAQ 2", sub: "b", topic: "7.3",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE reason that some Americans opposed the Treaty of Paris.",
          earns: "Explains a reason, such as that ruling peoples without their consent contradicted the Declaration of Independence, that empire would require a large army and navy, or that it would bring in peoples seen as unfit for citizenship.",
          yes: ["Anti-imperialists said that governing the Filipinos without their consent contradicted the principles of the Declaration of Independence.", "Some feared that empire would require a large military and would draw the United States into foreign conflicts."],
          no: ["The treaty was signed in Paris (a fact, not a reason).", "They did not like Spain (not a reason to oppose the treaty)."],
          example: "Members of the Anti-Imperialist League opposed the treaty because they believed that taking the Philippines meant ruling a people without their consent, which contradicted the Declaration of Independence.", notExample: "Opponents thought the treaty was too long." },
        { id: "t73-q1c", skill: "u7", type: "fr", set: "t73-s4", part: "SAQ 2", sub: "c", topic: "7.3",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE effect of the Treaty of Paris on the Philippines between 1899 and 1902.",
          earns: "Explains an effect, such as the Philippine-American War, in which Filipino forces led by Emilio Aguinaldo resisted American rule, or the start of American colonial government.",
          yes: ["Filipino nationalists who had expected independence fought the Philippine-American War against American rule from 1899.", "The United States set up a colonial government under a civil governor, William Howard Taft, in 1901."],
          no: ["The Philippines became a state (it did not).", "The Philippines were free after 1898 (they were not)."],
          example: "Filipino leaders such as Emilio Aguinaldo had expected independence from Spain, so when the treaty gave the Philippines to the United States, they fought the Philippine-American War from 1899 to 1902 against American rule.", notExample: "The Philippines gained independence from every foreign power in 1898." },
      ] },
  ],
};
