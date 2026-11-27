// AP U.S. History, Unit 6 topic quiz 6.4: The New South.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.4", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t64-s1": {
    id: "t64-s1", name: "\"The 'Strong' Government 1869-1877,\" 1880", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u6-the-strong-government.jpg",
        alt: "The left half of a two-page color cartoon, captioned \"The 'Strong' Government 1869-1877.\" A young woman in a ragged white dress, labeled \"The Solid South,\" bends nearly double under a huge green carpetbag strapped to her back, chained at the wrist, and walks barefoot over rocky ground. The bag, marked \"Carpet Bag and Bayonet Rule,\" bristles with swords and bayonets, and Ulysses S. Grant, in a dark cloak and cap, sits on top of it with his arms folded. Two Union soldiers with rifles and fixed bayonets march at her sides. Behind them stand army tents, a courthouse marked \"Justice\" with a cannon, burned houses, a ruined chimney, and steamboats on a river.",
        caption: "The left half of a two-page cartoon by James A. Wales in Puck, May 12, 1880, a magazine that leaned Democratic and opposed Reconstruction. It contrasts Grant's two terms with the Hayes years that followed the end of Reconstruction.",
        credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-15783",
        license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/93505647/" },
      { cite: "James A. Wales, \"The 'Strong' Government 1869-1877 / The 'Weak' Government 1877-1881,\" Puck, May 12, 1880 (left half shown). Library of Congress.", url: "https://www.loc.gov/item/93505647/", kind: "primary" },
    ] }],
  },
  "t64-s2": {
    id: "t64-s2", name: "Sharecropping and the crop lien", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "After the Civil War, most Southern planters owned land but had little cash, and most freed people had labor but no land. Under sharecropping, a family farmed a plot owned by a landlord and paid a share of the crop as rent. Because the family had no money, a local merchant supplied food, seed, and tools on credit and took a lien on the next crop as payment. Prices at the store were high, and the price of cotton fell through most of the period. Many families ended each year still in debt and could not leave, and landlords and merchants pressed them to plant cotton instead of food." },
      PRACTICE,
    ] }],
  },
  "t64-s3": {
    id: "t64-s3", name: "The New South and the color line", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the 1880s and 1890s, business leaders called for a New South of mills, railroads, and cities. Textile mills spread across the Carolinas and Georgia, but wages were low, and most mills hired white workers only. The region stayed poorer than the rest of the country. In the same years, white Democrats took steps to end Black voting. In 1890 Mississippi wrote a new constitution that required voters to pay a poll tax and to pass a literacy test, and other Southern states followed. At the same time, states passed laws that required separate railroad cars, schools, and public places for Black and white citizens." },
      PRACTICE,
    ] }],
  },
  "t64-s4": {
    id: "t64-s4", name: "Two views of the origins of segregation", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Segregation in the South was a direct result of white Southerners regaining power after Reconstruction. Once Redeemer governments took control of the state legislatures in the 1870s, they worked to restore white supremacy. They used violence and fraud, and later laws, to push Black Southerners out of politics. Jim Crow laws followed as part of this effort to put Black Southerners back into a lower place in society, and the Supreme Court, in cases such as the Civil Rights Cases and Plessy v. Ferguson, allowed those laws to stand." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "Segregation by law was not the immediate result of the end of Reconstruction. In the 1870s and 1880s, Black Southerners still voted, held some offices, and in many places shared public spaces with whites. Strict Jim Crow laws spread mainly in the 1890s, after farmers' protests and the Populist challenge to the Democratic Party led white leaders to fear a movement of poor Black and white voters together. The timing shows that segregation was a political choice made in the 1890s and not an automatic result of the end of Reconstruction." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t64", name: "Topic 6.4 Quiz: The New South", group: "Unit 6: 1865 to 1898", items: [
      mcq("t64-m01", "t64-s1", "easy", null,
        "The cartoonist's point of view toward Reconstruction is that it was",
        ["a harsh military rule that burdened the white South", "a fair program that protected the rights of freed people", "a weak effort that failed to punish the Confederacy", "a successful plan to rebuild Southern cities and farms"],
        ["Correct. The cartoon shows the South bent under \"Carpet Bag and Bayonet Rule\" with soldiers marching beside her, a view held by opponents of Reconstruction.", "The cartoon shows no protection for freed people, and the figure of the South is the one shown suffering.", "The cartoon shows heavy force, so it does not treat Reconstruction as weak.", "The cartoon shows burned houses and a ruined chimney, not rebuilding."]),
      mcq("t64-m02", "t64-s1", "moderate", null,
        "Whose experience of Reconstruction does the cartoon leave out?",
        ["Freed Black Southerners who needed federal protection", "White planters who lost land during the war", "Union soldiers who served in the South", "Northern investors who lent money to the South"],
        ["Correct. The cartoon shows only a white woman as \"The Solid South\" and omits the freed people whom Reconstruction laws and troops were meant to protect.", "White Southerners, including planters, are the ones the cartoon chooses to show.", "Union soldiers appear in the cartoon.", "The cartoon does not deal with lenders, and they are not the main group Reconstruction affected."]),
      mcq("t64-m03", "t64-s1", "moderate", "Causation",
        "Which event of 1877 ended federal military control of the South?",
        ["The withdrawal of the last federal troops by Hayes", "The impeachment trial of President Andrew Johnson", "The passage of the Fourteenth Amendment by Congress", "The Supreme Court's decision in Plessy v. Ferguson"],
        ["Correct. In the Compromise of 1877, Republican Rutherford B. Hayes became president, and he removed the remaining troops from the South.", "Johnson's impeachment trial took place in 1868.", "Congress passed the Fourteenth Amendment in 1866, and it was ratified in 1868.", "Plessy v. Ferguson was decided in 1896."]),
      mcq("t64-m04", "t64-s1", "difficult", "Continuity and Change",
        "The view of Reconstruction shown in the cartoon most directly helped justify which later development?",
        ["Laws that removed Black voters and required segregation in public places", "A new federal law that sent troops back to the South", "The growth of the Republican Party across the South in the 1880s", "The first election of Black senators from Southern states"],
        ["Correct. The idea that Reconstruction had been a harsh occupation was used to defend white Southern rule, Jim Crow laws, and the loss of Black voting rights.", "Congress did not send troops back to the South in the 1880s, and the cartoon's view argued against it.", "Republican strength in the South declined after 1877.", "Black Southerners were elected to the Senate during Reconstruction, before the cartoon was published."]),
      mcq("t64-m05", "t64-s2", "easy", null,
        "Which effect of the system described in the passage is best supported?",
        ["Many families stayed in debt and tied to cotton.", "Most freed people owned the land they farmed by 1880.", "Landlords paid farm families high wages in cash.", "Farm families left cotton for work in Northern mills."],
        ["Correct. The passage says the store prices were high, cotton prices fell, and families ended each year in debt and could not leave.", "The passage says that freed people did not own land, and most kept farming land owned by landlords.", "The passage says families paid rent in a share of the crop, not that landlords paid wages.", "The passage says debt kept families from leaving."]),
      mcq("t64-m06", "t64-s2", "moderate", "Causation",
        "Which condition most directly led to the growth of sharecropping?",
        ["Planters lacked cash and freed people lacked land.", "The Freedmen's Bureau gave most plantations to freed people.", "Congress passed a law that forced freed people to farm for landlords.", "The demand for cotton disappeared after the Civil War."],
        ["Correct. Without money to pay wages, planters let families work the land for a share, and freed people had few other ways to farm.", "Most land was not given to freed people, and Congress did not carry out a plan to divide the plantations.", "Southern states passed Black Codes early on, but no federal law forced freed people to farm for landlords.", "Cotton remained the South's main crop, and the passage says planters pressed families to plant it."]),
      mcq("t64-m07", "t64-s3", "easy", null,
        "The Mississippi constitution of 1890 described in the passage was written to",
        ["keep most Black men from voting without naming race", "bring new factories to the state by taxing cotton", "give poor farmers an equal voice in state government", "set up separate schools for the children of immigrants"],
        ["Correct. Poll taxes and literacy tests were applied so that most Black voters were kept from the polls, though the law did not say so.", "The poll tax and the literacy test were requirements for voting, not tools to attract industry.", "These rules cut the number of poor voters, both Black and white.", "The passage does not mention immigrants."]),
      mcq("t64-m08", "t64-s3", "easy", null,
        "Which statement about the New South is best supported by the passage?",
        ["Industry grew, but the region stayed poorer than the rest of the country as a whole.", "The mills hired Black and white workers on equal terms and wages.", "Industry replaced cotton farming across most of the Southern states.", "Business leaders ended segregation in order to attract Northern investors."],
        ["Correct. The passage says mills spread across the Carolinas and Georgia but that wages stayed low and the region stayed poorer.", "The passage says most mills hired white workers only.", "The passage says nothing to show that cotton farming ended, and sharecropping continued.", "The passage says the states passed laws that required separation."]),
      { id: "t64-q1a", skill: "u6", type: "fr", set: "t64-s4", part: "SAQ 1", sub: "a", topic: "6.4",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of the origins of segregation in the South.",
        earns: "Describes a difference: Passage 1 says segregation followed directly from white Southerners regaining power in the 1870s, while Passage 2 says it spread in the 1890s as a political choice.",
        yes: ["Passage 1 says segregation came right after Reconstruction, while Passage 2 says it came mostly in the 1890s.", "Passage 1 says it was the direct result of white Southerners regaining power, while Passage 2 says it was a political choice linked to the fear of Populism.", "Passage 1 stresses a steady effort to restore white supremacy, while Passage 2 says race relations were less rigid in the 1870s and 1880s."],
        no: ["Both passages are about segregation (a similarity).", "Passage 2 mentions Populists (names only one side)."],
        example: "Passage 1 argues that segregation followed directly from white Southerners regaining power in the 1870s and working to restore white supremacy. Passage 2 argues that strict segregation was not automatic and spread in the 1890s, when the Populist challenge made white leaders fear a movement of poor Black and white voters.",
        notExample: "Both passages say the Civil War ended in 1865." },
      { id: "t64-q1b", skill: "u6", type: "fr", set: "t64-s4", part: "SAQ 1", sub: "b", topic: "6.4",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1865 to 1898, not mentioned in the passages, that supports the interpretation in Passage 1.",
        earns: "Names specific evidence from 1865 to 1898 of an early and direct effort to restore white rule and explains how it supports the claim that segregation followed directly from Redeemer power.",
        yes: ["The Black Codes of 1865 and 1866 limited the rights of freed people soon after the war, which shows that restoring white control began at once.", "Groups such as the Ku Klux Klan used violence in the early 1870s to stop Black Southerners from voting, which shows an effort to push them out of politics.", "In the Civil Rights Cases (1883), the Supreme Court said Congress could not ban private discrimination, which helped the laws on separation to stand."],
        no: ["Textile mills opened in the South (not about segregation or white rule).", "Black men voted in the 1880s (supports Passage 2)."],
        example: "The Black Codes of 1865 and 1866 restricted where freed people could work and what rights they had. This supports Passage 1 because it shows that white Southerners were moving to keep Black Southerners in a lower place from the start, long before the 1890s.",
        notExample: "The South lost the Civil War." },
      { id: "t64-q1c", skill: "u6", type: "fr", set: "t64-s4", part: "SAQ 1", sub: "c", topic: "6.4",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1865 to 1898, not mentioned in the passages, that supports the interpretation in Passage 2.",
        earns: "Names specific evidence from 1865 to 1898 that Black political life and shared public life continued in the 1870s and 1880s or that segregation laws came in the 1890s, and explains how it supports the claim.",
        yes: ["In Virginia, the Readjuster movement of the late 1870s and early 1880s won elections with the help of Black voters, which shows that Black political life continued.", "Black men continued to sit in Congress from Southern states into the 1890s, which shows the political role had not ended in the 1870s.", "Mississippi's 1890 constitution and Louisiana's separate-car law of 1890 came in the same years as the Populist challenge, which shows that the laws came in the 1890s."],
        no: ["Redeemers took over the state governments in the 1870s (supports Passage 1).", "Planters used sharecropping (not about segregation by law)."],
        example: "In Virginia, the Readjuster movement won control of the state government between 1879 and 1883 with the support of Black voters. This supports Passage 2 because it shows that Black Southerners kept real political power after Reconstruction, so a strict color line had not yet been fixed by law.",
        notExample: "Segregation was wrong." },
    ] },
  ],
};
