// AP U.S. History, Unit 6 topic quiz 6.11: Reform in the Gilded Age.
import { maps } from "../apush/maps.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.11", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t611-s1": {
    id: "t611-s1", name: "Stanton, \"The Solitude of Self,\" 1892", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `In discussing the rights of woman, we are to consider, first, what belongs to her as an individual, in a world of her own, the arbiter of her own destiny, an imaginary Robinson Crusoe with her woman Friday on a solitary island. Her rights under such circumstances are to use all her faculties for her own safety and happiness.\n\nSecondly, if we consider her as a citizen, as a member of a great nation, she must have the same rights as all other members, according to the fundamental principles of our Government.` },
      { cite: "Elizabeth Cady Stanton, \"The Solitude of Self,\" address to the Committee on the Judiciary of the U.S. House of Representatives, January 18, 1892. Teaching American History.", url: "https://teachingamericanhistory.org/document/solitude-of-self/", kind: "primary" },
    ] }],
  },
  "t611-s2": {
    id: "t611-s2", name: "Women's reform groups after the Civil War", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `Many women reformers after the Civil War worked through voluntary groups. The Woman's Christian Temperance Union, founded in 1874 and led from 1879 by Frances Willard, campaigned against alcohol and also took up causes such as women's suffrage and labor reform. In 1889, Jane Addams and Ellen Gates Starr opened Hull House in Chicago, one of the first settlement houses in the United States, where educated women lived among immigrant neighbors and offered classes, a nursery, and a gymnasium. Black women formed clubs and, in 1896, the National Association of Colored Women to improve schools, health, and conditions in their communities. Most of these women described their work as an extension of their duties to the home.` },
      PRACTICE,
    ] }],
  },
  "t611-s3": {
    id: "t611-s3", name: "Woman suffrage in the West, 1898", label: "Map", intro: "Use the map below to answer all parts of the question that follows.",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f6b-suffrage-1898"], caption: "States where women could vote in all elections in 1898 (present-day state lines shown; Wyoming and Utah gave women the vote as territories, in 1869 and 1870; Utah's women lost it in 1887 and regained it at statehood in 1896)." },
      { cite: "Map drawn for this review from Natural Earth land outlines and U.S. Census Bureau state boundaries (public domain). Dates checked against the National Park Service, \"Woman Suffrage in the West,\" and Crusade for the Vote, \"Western Suffrage.\"", kind: "map" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t611", name: "Topic 6.11 Quiz: Reform in the Gilded Age", group: "Unit 6: 1865 to 1898",
      items: [
        mcq("t611-m01", "t611-s1", "easy", null,
          "Which claim does Stanton make in the excerpt?",
          ["Women have the same rights as all other citizens", "Women's main duties are in the home", "Women should win rights only after men do", "Women's suffrage should be left to the states"],
          ["Correct. She says a woman as a citizen \"must have the same rights as all other members.\"", "She says the duties of mother, wife, and daughter should not decide a woman's rights as an individual and a citizen.", "She makes no argument that women must wait for men.", "She spoke to a congressional committee about a national amendment, not about leaving the question to the states."]),
        mcq("t611-m02", "t611-s1", "moderate", null,
          "When Stanton gave this address in 1892, she was president of which organization?",
          ["The National American Woman Suffrage Association", "The General Federation of Women's Clubs, founded in 1890", "The Woman's Christian Temperance Union, led by Willard", "The National Woman's Party, led by Alice Paul"],
          ["Correct. The National American Woman Suffrage Association was formed in 1890 by a merger of two rival suffrage groups, and Stanton was its first president, serving until 1892.", "The General Federation of Women's Clubs, also founded in 1890, focused on clubs and community improvement.", "The Woman's Christian Temperance Union focused first on alcohol, under Frances Willard.", "The National Woman's Party was founded in 1916."]),
        mcq("t611-m03", "t611-s1", "difficult", "Continuity and Change",
          "Stanton's argument most closely continued the reasoning of which earlier document?",
          ["The Declaration of Sentiments of 1848", "The Fugitive Slave Act of 1850", "The Kansas-Nebraska Act of 1854", "The decision in Minor v. Happersett of 1875"],
          ["Correct. Stanton helped write the Declaration of Sentiments at Seneca Falls, which claimed equal rights for women on the model of the Declaration of Independence.", "The Fugitive Slave Act required the return of people who had escaped slavery.", "The Kansas-Nebraska Act dealt with slavery in the territories.", "In Minor v. Happersett the Court ruled that citizenship did not by itself give women the right to vote, which is the opposite of Stanton's claim."]),
        mcq("t611-m04", "t611-s1", "easy", null,
          "Which territory was the first to give women the vote, in 1869?",
          ["Wyoming Territory", "Colorado Territory", "Dakota Territory", "Washington Territory"],
          ["Correct. Wyoming Territory gave women the vote in December 1869.", "Colorado Territory never gave women the vote, and Colorado did so as a state in 1893.", "Dakota Territory did not give women the vote.", "Washington Territory gave women the vote in 1883, which was later and was overturned in 1887."]),
        mcq("t611-m05", "t611-s2", "easy", null,
          "Which organization campaigned against alcohol under the leadership of Frances Willard?",
          ["The Woman's Christian Temperance Union", "The National Association of Colored Women", "The American Federation of Labor, led by Gompers", "The Knights of Labor, a workers' organization"],
          ["Correct. The passage names the Woman's Christian Temperance Union, which Willard led from 1879.", "The National Association of Colored Women, founded in 1896, worked to improve schools, health, and conditions in Black communities.", "The American Federation of Labor was a union federation led by Samuel Gompers.", "The Knights of Labor was a labor organization open to many kinds of workers."]),
        mcq("t611-m06", "t611-s2", "moderate", "Causation",
          "Why did many middle-class women reformers focus on temperance and settlement work?",
          ["They saw reform as part of their duty to home and community", "A constitutional amendment gave them seats in city councils", "A federal law barred them from nearly every paid occupation", "Congress paid them to run welfare programs in cities"],
          ["Correct. Many women argued that protecting families and neighborhoods was part of their duties, and that gave them a reason to act in public.", "No amendment gave women seats in city councils.", "Many women held paid jobs, so no federal law barred them from every one.", "Settlement houses and temperance groups were private organizations."]),
        mcq("t611-m07", "t611-s2", "difficult", "Causation",
          "Why did Black women form the National Association of Colored Women in 1896?",
          ["To unite local clubs working on schools, health, and community needs", "To win a federal court ruling against segregated railroad cars", "To merge with the Woman's Christian Temperance Union as one group", "To support the Populist Party's candidate in the 1896 election"],
          ["Correct. The passage says the clubs worked on schools, health, and conditions in their communities, and a national group joined their efforts.", "The legal challenge to segregated rail cars was Plessy v. Ferguson, brought by a New Orleans committee.", "The passage does not describe a merger with any white organization.", "The passage does not tie the association to a party."]),
        mcq("t611-m08", "t611-s2", "moderate", "Continuity and Change",
          "Which later development did these reform efforts most directly help to prepare?",
          ["Progressive Era reforms and Prohibition", "The Chinese Exclusion Act, passed in 1882", "The Sherman Antitrust Act, passed in 1890", "The Pendleton Civil Service Act, passed in 1883"],
          ["Correct. Women's groups in the Gilded Age built networks and gained experience that supported Progressive reforms and the Eighteenth Amendment.", "The Chinese Exclusion Act of 1882 came before most of these efforts and had other causes.", "The Sherman Antitrust Act dealt with business combinations.", "The Pendleton Act dealt with federal hiring."]),
        { id: "t611-q1a", skill: "u6", type: "fr", set: "t611-s3", part: "SAQ 1", sub: "a", topic: "6.11",
          lead: "Use the map below to answer all parts of the question that follows.",
          prompt: "Describe ONE pattern shown on the map about where women could vote in 1898.",
          earns: "Describes a pattern: all four states with full woman suffrage were in the West, and none were in the East or South.",
          yes: ["Women could vote only in Western states, Wyoming, Colorado, Utah, and Idaho, and in no Eastern or Southern state.", "The states that gave women the vote formed a group in the Rocky Mountain region."],
          no: ["Women could vote everywhere (the map shows only four states).", "Women had the vote since 1869 in all of them (Colorado and Idaho acted in the 1890s)."],
          example: "The map shows that the four states where women could vote in all elections, Wyoming, Colorado, Utah, and Idaho, were all in the Rocky Mountain West. No state in the East or the South had given women full suffrage.",
          notExample: "Women wanted to vote." },
        { id: "t611-q1b", skill: "u6", type: "fr", set: "t611-s3", part: "SAQ 1", sub: "b", topic: "6.11",
          lead: "Use the map below to answer all parts of the question that follows.",
          prompt: "Explain ONE reason that women gained the vote in Western states and territories before most other places.",
          earns: "Explains a reason such as the hope that suffrage would attract women settlers to places with few women, frontier conditions that gave women farm and family roles, newer political systems less tied to old customs, or the work of suffrage activists in state campaigns.",
          yes: ["Western territories had few women, and leaders hoped that giving them the vote would attract women settlers.", "Western states were newer and had fewer long-established customs, so reformers found it easier to change voting rules there."],
          no: ["The Nineteenth Amendment gave women the vote in 1920 (does not explain the Western pattern).", "Women in the West were richer than women in the East (not supported)."],
          example: "Western territories such as Wyoming had few women, and leaders hoped that granting the vote would attract women settlers and make the territory look modern. Newer Western governments also had fewer old customs to overcome.",
          notExample: "The West was far from the East." },
        { id: "t611-q1c", skill: "u6", type: "fr", set: "t611-s3", part: "SAQ 1", sub: "c", topic: "6.11",
          lead: "Use the map below to answer all parts of the question that follows.",
          prompt: "Explain ONE obstacle that suffrage supporters faced in winning the vote for women in other parts of the country from 1865 to 1898.",
          earns: "Explains an obstacle such as the Supreme Court's decision in Minor v. Happersett (1875) that citizenship did not guarantee women the vote, opposition from liquor interests that feared women voters, the split over the Fifteenth Amendment, or the need to win each state vote by male voters.",
          yes: ["In Minor v. Happersett (1875) the Supreme Court ruled that citizenship did not give women the right to vote, so reformers had to win state laws or an amendment.", "Liquor dealers opposed suffrage because they expected women voters to support temperance laws."],
          no: ["Women were not allowed to speak in public (many gave public speeches).", "The Nineteenth Amendment was blocked (it was not passed until 1919)."],
          example: "In Minor v. Happersett in 1875, the Supreme Court ruled that being a citizen did not give women the right to vote. Suffrage supporters therefore had to win votes state by state or pass a constitutional amendment.",
          notExample: "Some men did not like it." },
      ] },
  ],
};
