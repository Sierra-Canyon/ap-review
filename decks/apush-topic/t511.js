// AP U.S. History, Unit 5 topic quiz 5.11: Failure of Reconstruction.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.11", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t511-s1": {
    id: "t511-s1", name: "\"Colored rule in a reconstructed state,\" 1874", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u5-colored-rule-reconstructed-state.jpg", alt: "A Harper's Weekly page with the masthead at top. Inside a legislative chamber, Black legislators drawn as crude racist caricatures shout, shake fists, and wave arms at one another across their desks; a spittoon and papers lie on the floor. Behind the speaker's desk stands Columbia, the female symbol of the nation, raising one arm and scolding them. A banner behind her reads \"Let us have peace,\" the slogan of President Grant. The printed caption below has Columbia telling the members that they are copying the lowest whites and disgrace their race, and had better take back seats.", caption: "A cartoon by Thomas Nast on the front page of Harper's Weekly, March 14, 1874, aimed at the Reconstruction legislature of South Carolina. It is a racist caricature of Black lawmakers.", credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ds-13145", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/91705051/" },
      { cite: "Thomas Nast, \"Colored rule in a reconstructed(?) state (The members call each other thieves, liars, rascals, and cowards),\" Harper's Weekly, March 14, 1874, p. 229. Library of Congress.", url: "https://www.loc.gov/item/91705051/", kind: "primary" },
    ] }],
  },
  "t511-s2": {
    id: "t511-s2", name: "United States v. Cruikshank, 1876", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The fourteenth amendment prohibits a State from depriving any person of life, liberty, or property, without due process of law; but this adds nothing to the rights of one citizen as against another. It simply furnishes an additional guaranty against any encroachment by the States upon the fundamental rights which belong to every citizen as a member of society. As was said by Mr. Justice Johnson, in Bank of Columbia v. Okely, 4 Wheat. 244, it secures 'the individual from the arbitrary exercise of the powers of government, unrestrained by the established principles of private rights and distributive justice.'" },
      { cite: "United States v. Cruikshank, 92 U.S. 542 (1876), opinion of the Court. Legal Information Institute, Cornell Law School.", url: "https://www.law.cornell.edu/supremecourt/text/92/542", kind: "primary" },
    ] }],
  },
  "t511-s3": {
    id: "t511-s3", name: "The end of Reconstruction", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "By the mid-1870s, Republican governments in the South faced violence from groups such as the Ku Klux Klan and the White League, and Northern voters were growing tired of the cost and conflict of enforcing Reconstruction. The Panic of 1873 turned attention to the economy and hurt Republicans in the elections of 1874. Democrats regained control of one Southern state after another. The disputed presidential election of 1876 ended when Democrats accepted Rutherford B. Hayes as president, and federal troops were withdrawn from the last Southern states in 1877." }, PRACTICE,
    ] }],
  },
  "t511-s4": {
    id: "t511-s4", name: "Why Reconstruction ended", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Many historians argue that Reconstruction was defeated by violence. In this view, groups such as the Ku Klux Klan and later the White League attacked Black voters, Republican officials, and teachers, and they did so openly and with little punishment. White Southern Democrats used terror and fraud to take back state governments one at a time, and Black Southerners could not defend their rights without strong federal help. Reconstruction ended because Southern resistance outlasted the will of the federal government to stop it." }, PRACTICE ] },
      { title: "Passage 2", blocks: [
        { p: "Other historians stress changes in the North. In this view, Reconstruction ended because Northern support faded. Many voters grew tired of the conflict in the South, and the scandals of the Grant years and the economic depression that followed the Panic of 1873 turned their attention elsewhere. Republican leaders came to see Southern issues as a burden, and the Supreme Court read the Reconstruction amendments narrowly. Reconstruction ended because Northern political will for it collapsed." }, PRACTICE ] },
    ],
  },
};

export default {
  forms: [
    { id: "t511", name: "Topic 5.11 Quiz: Failure of Reconstruction", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t511-m01", "t511-s1", "easy", undefined, "Which statement best describes the cartoonist's point of view?",
          ["Black lawmakers are disorderly and unfit to govern", "The South Carolina legislature protects equal rights well", "White Democrats are to blame for the disorder in the chamber", "Congress should extend the life of the Freedmen's Bureau"],
          ["Correct. Nast draws Black legislators as shouting and quarreling, and Columbia scolds them, a racist picture that treats them as unfit for office.", "The cartoon mocks the legislature and shows no praise for it.", "The cartoon blames the Black members and shows no white Democrats.", "The cartoon does not mention the Freedmen's Bureau."]),
        mcq("t511-m02", "t511-s1", "moderate", "Causation", "The change in Northern opinion shown in the cartoon most directly contributed to",
          ["Northern willingness to end enforcement", "the passage of the Fifteenth Amendment in 1870", "the impeachment of President Andrew Johnson in 1868", "the ratification of the Fourteenth Amendment in 1868"],
          ["Correct. Nast had once defended Black rights, and by 1874 many Northern voters were losing patience, which paved the way for the Compromise of 1877.", "The Fifteenth Amendment was ratified in 1870, four years earlier.", "Johnson was impeached in 1868, and the cartoon is from 1874.", "The Fourteenth Amendment was ratified in 1868."]),
        mcq("t511-m03", "t511-s1", "moderate", "Comparison", "Southern Democrats justified taking back Southern governments by claiming that Reconstruction governments were",
          ["corrupt and run by Black and Northern-born officeholders", "too lenient toward former Confederate leaders", "unwilling to collect taxes from white landowners", "unable to get any support from federal troops"],
          ["Correct. Southern Democrats, who called themselves Redeemers, charged that Republican governments were corrupt and misruled, a charge the cartoon echoes.", "Reconstruction governments barred some former Confederate leaders from office, so leniency was not the charge.", "Democrats complained that Reconstruction governments raised taxes too high.", "Federal troops were available to some Republican governments, and Democrats wanted them withdrawn."]),
        mcq("t511-m04", "t511-s2", "easy", undefined, "According to the excerpt, the Fourteenth Amendment limits",
          ["actions by the states, not wrongs between citizens", "actions by the federal government and not by the states", "crimes by private citizens, such as attacks by mobs", "the powers of Congress to pass any law at all"],
          ["Correct. The Court says the amendment prohibits a State from depriving a person of rights and adds nothing to the rights of one citizen against another.", "The amendment says that a State shall not deprive any person of life, liberty, or property without due process.", "The Court says the amendment does not cover wrongs between private citizens.", "The excerpt concerns state action and does not limit Congress in general."]),
        mcq("t511-m05", "t511-s2", "moderate", "Causation", "The reasoning in the excerpt most directly",
          ["made federal prosecution of mob attacks harder", "ended the Ku Klux Klan in the state of Louisiana", "gave Black men the right to vote in the Southern states", "ended the Freedmen's Bureau in the Southern states"],
          ["Correct. In Cruikshank the Court threw out convictions of white men for the Colfax killings of 1873, which weakened the Enforcement Acts.", "Klan violence continued, and the decision did not end any group.", "The Fifteenth Amendment of 1870 dealt with voting rights.", "Congress let the Bureau end in 1872, four years before the decision."]),
        mcq("t511-m06", "t511-s2", "difficult", "Continuity and Change", "Which later decision continued the Court's narrow reading of the Reconstruction amendments?",
          ["The Civil Rights Cases of 1883, striking down part of an 1875 law", "Brown v. Board of Education of 1954, ending school segregation", "Dred Scott v. Sandford of 1857, denying Black citizenship", "Gibbons v. Ogden of 1824, defining interstate commerce"],
          ["Correct. In 1883 the Court held that Congress could not ban private discrimination in public places under the Fourteenth Amendment.", "Brown overturned segregation in schools and reversed the narrow approach.", "Dred Scott came before the amendments, in 1857.", "Gibbons dealt with commerce, not with the Reconstruction amendments."]),
        mcq("t511-m07", "t511-s3", "moderate", "Causation", "Which development in the North most helped Democrats regain Southern states?",
          ["A depression after 1873 that shifted attention from the South", "The passage of the Enforcement Acts of 1870 and 1871", "A Republican plan to extend the life of the Freedmen's Bureau into the 1870s", "The ratification of the Fifteenth Amendment in 1870"],
          ["Correct. The passage says the Panic of 1873 turned voters toward economic worries and hurt Republicans in 1874.", "The Enforcement Acts increased federal action against the Klan and did not help Democrats.", "Congress let the Bureau expire in 1872.", "The Fifteenth Amendment, ratified in 1870, expanded Black voting."]),
        mcq("t511-m08", "t511-s3", "difficult", "Continuity and Change", "Which statement best describes a long-term result of the end of Reconstruction?",
          ["Southern states used law and violence to deny Black political rights", "Federal troops stayed in the South to enforce the amendments until 1900", "Black voting in the South rose steadily from 1877 to 1900", "Congress passed new civil rights laws throughout the 1880s"],
          ["Correct. After 1877 Southern governments used poll taxes, literacy tests, and Jim Crow laws, along with violence, to push Black citizens out of politics.", "The last troops left in 1877.", "Black voting fell sharply in the decades after 1877.", "Congress passed no major civil rights law between 1875 and 1957."]),
        { id: "t511-q1a", skill: "u5", type: "fr", set: "t511-s4", part: "SAQ 1", sub: "a", topic: "5.11",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of why Reconstruction ended.",
          earns: "Describes a difference: Passage 1 says Southern violence defeated Reconstruction, and Passage 2 says Northern support faded.",
          yes: ["Passage 1 blames Southern violence and resistance, while Passage 2 blames the loss of Northern political will.", "Passage 1 stresses what white Southerners did to end Reconstruction, and Passage 2 stresses what Northerners stopped doing."],
          no: ["Both passages discuss the end of Reconstruction (a similarity, not a difference).", "Passage 2 talks about the Supreme Court (names a detail and does not state the contrast)."],
          example: "Passage 1 argues that Reconstruction ended because of violence and terror by white Southerners that went unpunished. Passage 2 argues that it ended because Northern voters and leaders lost interest and stopped supporting it.",
          notExample: "The passages are both about Reconstruction." },
        { id: "t511-q1b", skill: "u5", type: "fr", set: "t511-s4", part: "SAQ 1", sub: "b", topic: "5.11",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1868 to 1877, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
          earns: "Names specific evidence of violence or resistance in the South from 1868 to 1877 and explains how it supports the claim.",
          yes: ["The Colfax massacre of 1873, in which a white mob killed many Black men in Louisiana, shows violence against Black Southerners that went largely unpunished.", "The Mississippi election of 1875, in which armed white Democrats intimidated Black voters, shows terror helping Democrats win control of a state.", "The Enforcement Acts of 1870 and 1871 were passed because the Klan was attacking Republicans, which shows the extent of the violence."],
          no: ["The Panic of 1873 hurt the economy (supports Passage 2 more than Passage 1).", "Reconstruction ended in 1877 (a result that both passages explain)."],
          example: "In 1873 a white mob attacked Black men in Colfax, Louisiana, and killed many of them after a disputed election. Few attackers were ever punished, which supports Passage 1's claim that violence went largely unchecked and helped end Reconstruction.",
          notExample: "Some white Southerners did not like Reconstruction." },
        { id: "t511-q1c", skill: "u5", type: "fr", set: "t511-s4", part: "SAQ 1", sub: "c", topic: "5.11",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from 1868 to 1877, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
          earns: "Names specific evidence of Northern fatigue or retreat from 1868 to 1877 and explains how it supports the claim.",
          yes: ["The Democrats' gain of the House of Representatives in the elections of 1874 showed that Northern voters were turning away from the Republican policies of Reconstruction.", "The Liberal Republican movement of 1872 broke from Grant and called for ending federal involvement in the South, which shows Northern Republicans losing interest.", "The Compromise of 1877, in which Hayes took office and withdrew the last federal troops from the South, shows Northern leaders choosing to end enforcement."],
          no: ["The Klan attacked Black voters in the South (supports Passage 1).", "The Fifteenth Amendment passed in 1870 (it shows Northern support, not its loss)."],
          example: "In the elections of 1874 the Democrats won control of the House of Representatives, helped by the depression that followed the Panic of 1873. This shows that Northern voters were losing interest in Reconstruction, as Passage 2 says.",
          notExample: "Northerners were not always interested in the South." },
      ] },
  ],
};
