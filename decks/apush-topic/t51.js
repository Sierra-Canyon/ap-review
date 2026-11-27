// AP U.S. History, Unit 5 topic quiz 5.1: Contextualizing the Period.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.1", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t51-s1": {
    id: "t51-s1", name: "The Emancipation Proclamation, 1863", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `... by virtue of the power in me vested as Commander-in-Chief ... and as a fit and necessary war measure for suppressing said rebellion, do ... order and designate as the States and parts of States wherein the people thereof respectively, are this day in rebellion against the United States, the following, to wit: Arkansas, Texas, Louisiana, (except ... the City of New Orleans) ... and which excepted parts, are for the present, left precisely as if this proclamation were not issued.` },
      { p: `... I do order and declare that all persons held as slaves within said designated States, and parts of States, are, and henceforward shall be free ...` },
      { p: `And I further declare and make known, that such persons of suitable condition, will be received into the armed service of the United States ...` },
      { cite: "Abraham Lincoln, Emancipation Proclamation, January 1, 1863. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/19th_century/emancipa.asp", kind: "primary" },
    ] }],
  },
  "t51-s2": {
    id: "t51-s2", name: "Justice Curtis dissenting in Dred Scott, 1857", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `To determine whether any free persons, descended from Africans held in slavery, were citizens of the United States under the Confederation, and consequently at the time of the adoption of the Constitution of the United States, it is only necessary to know whether any such persons were citizens of either of the States under the Confederation, at the time of the adoption of the Constitution. Of this there can be no doubt. At the time of the ratification of the Articles of Confederation, all free native-born inhabitants of the States of New Hampshire, Massachusetts, New York, New Jersey, and North Carolina, though descended from African slaves, were not only citizens of those States, but such of them as had the other necessary qualifications possessed the franchise of electors, on equal terms with other citizens.` },
      { cite: "Justice Benjamin R. Curtis, dissenting opinion, Dred Scott v. Sandford, 60 U.S. 393, March 1857. Wikisource.", url: "https://en.wikisource.org/wiki/Dred_Scott_v._Sandford/Dissent_Curtis", kind: "primary" },
    ] }],
  },
  "t51-s3": {
    id: "t51-s3", name: "Two historians on the sectional conflict", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Historian A", blocks: [
        { p: `The sectional crisis of the 1850s grew out of the fight over western land. Each time the nation added territory, from Texas in 1845 to the Mexican Cession in 1848, Americans had to decide whether slavery would follow. The Wilmot Proviso, the Compromise of 1850, and the Kansas-Nebraska Act were all attempts to answer that one question. Because expansion kept forcing the issue, it turned local disagreements into a national struggle and made slavery the center of American politics.` },
        PRACTICE,
      ] },
      { title: "Historian B", blocks: [
        { p: `Expansion did not create the sectional conflict. It only gave the conflict a place to be fought. By the 1840s the North and South had built different societies. The North was growing through factories, cities, immigration, and free wage labor, while the South depended on enslaved labor and cotton. These differences shaped how each region saw federal power and the nation's future. Fights over the western territories mattered because each side feared the other would gain control of Congress.` },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t51", name: "Topic 5.1 Quiz: Contextualizing the Period", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t51-m01", "t51-s1", "easy", null,
          "On what authority did Lincoln base the proclamation, according to the excerpt?",
          ["His power as Commander-in-Chief in wartime", "A constitutional amendment ratified by three fourths of the states", "A Supreme Court ruling on the rights of the enslaved", "A peace treaty negotiated with the Confederate government"],
          ["Correct. Lincoln called the proclamation a \"fit and necessary war measure\" issued under his powers as Commander-in-Chief.", "The Thirteenth Amendment, which ended slavery everywhere, was not ratified until December 1865.", "The Court had not ruled that the enslaved were free; its Dred Scott decision of 1857 had said the opposite.", "The Confederacy was never recognized by the United States, so no treaty with it was possible."]),
        mcq("t51-m02", "t51-s1", "moderate", null,
          "The excerpt lists areas that were \"left precisely as if this proclamation were not issued.\" What does this show about the proclamation?",
          ["It applied only to areas still in rebellion and left Union-held areas alone", "It freed every enslaved person in the United States on January 1, 1863", "It freed only the enslaved people who agreed to join the Union army", "It applied only to Louisiana and Virginia, the states named in the exceptions"],
          ["Correct. The proclamation named the areas in rebellion and left out parts of Louisiana and Virginia that Union forces already held, as well as the loyal border states.", "Slavery continued in the loyal border states and in the excepted areas until the Thirteenth Amendment.", "The proclamation declared all persons held as slaves in the designated areas free; enlistment was a separate offer.", "Louisiana and Virginia were two of ten states listed; the exceptions were only parts of those two."]),
        mcq("t51-m03", "t51-s1", "difficult", "Causation",
          "Which development most directly followed from the last paragraph of the excerpt?",
          ["Black men served in large numbers in the Union army and navy", "The Freedmen's Bureau gave land to the families of Black soldiers", "Northern states ended segregation in their public schools", "Britain and France sent troops to support the Confederacy"],
          ["Correct. About 180,000 Black men served in the Union army, and many more served in the navy, after the proclamation opened the way.", "Congress created the Freedmen's Bureau in March 1865, and it did not give land to soldiers' families.", "Northern school segregation continued in many places long after the war.", "Neither Britain nor France entered the war; the proclamation made recognition of the Confederacy harder."]),
        mcq("t51-m04", "t51-s1", "moderate", "Continuity and Change",
          "Compared with the war's purpose in 1861, the excerpt shows that by 1863 the Union government",
          ["had made ending slavery part of its aim in the war", "had given up its goal of restoring the Union by force", "had decided to let the Confederate states leave in peace", "had placed control of the war effort in the hands of the states"],
          ["Correct. In 1861 Lincoln fought to preserve the Union; the proclamation made emancipation a war aim as well.", "Lincoln still sought to restore the Union; the proclamation was meant to help win that goal.", "Letting the states leave would have meant accepting secession, which Lincoln refused to do.", "The war effort grew more centralized under the national government, not less."]),
        mcq("t51-m05", "t51-s2", "easy", null,
          "Curtis disagreed with the majority of the Court mainly about whether",
          ["free Black Americans could be citizens of the United States", "Kansas should be admitted to the Union as a free state", "the Fugitive Slave Act of 1850 was constitutional", "slavery was legal in the states where it already existed"],
          ["Correct. Chief Justice Taney held that Black Americans could not be citizens; Curtis argued that free Black people were already citizens of several states when the Constitution was adopted.", "The case did not decide Kansas's status.", "The case concerned Dred Scott's claim to freedom and citizenship, not the Fugitive Slave Act.", "Neither the majority nor Curtis questioned slavery's legality where it already existed."]),
        mcq("t51-m06", "t51-s2", "moderate", null,
          "Which evidence does Curtis use to support his view?",
          ["Free Black men voted in several states when the Articles were ratified", "The Constitution names free Black people as citizens of the nation", "The Declaration of Independence banned slavery in the states", "Congress had passed a law granting citizenship to free Black people"],
          ["Correct. Curtis points to New Hampshire, Massachusetts, New York, New Jersey, and North Carolina, where free Black inhabitants held the franchise \"on equal terms with other citizens.\"", "The Constitution does not use the word citizens in that way, and Curtis does not claim it does.", "The Declaration did not ban slavery.", "Curtis does not cite any such federal law; he looks to the laws of the states."]),
        mcq("t51-m07", "t51-s2", "difficult", "Continuity and Change",
          "Which later development most directly reflected the view that Curtis expressed?",
          ["The Fourteenth Amendment made all persons born in the country citizens", "The Thirteenth Amendment abolished slavery throughout the United States", "The Emancipation Proclamation freed enslaved people in areas in rebellion", "The Compromise of 1877 ended Reconstruction in the South"],
          ["Correct. The Fourteenth Amendment of 1868 declared that all persons born in the United States were citizens, which overturned the holding in Dred Scott.", "The Thirteenth Amendment of 1865 ended slavery, but it did not address citizenship.", "The proclamation of 1863 freed people in rebel areas and did not define citizenship.", "The Compromise of 1877 ended Reconstruction and went against Curtis's view of equal citizenship."]),
        mcq("t51-m08", "t51-s2", "easy", null,
          "Which statement about the majority ruling in Dred Scott is correct?",
          ["It held that Congress could not ban slavery in the territories", "It upheld the Missouri Compromise line", "It freed Dred Scott and his family at once", "It gave Congress the power to admit Kansas as free"],
          ["Correct. The Court ruled in 1857 that Congress had no power to bar slavery from the territories, which struck down the Missouri Compromise line.", "The Court declared the Missouri Compromise line unconstitutional.", "The Court ruled against Scott's claim to freedom.", "The Court's ruling limited Congress's power over slavery in the territories."]),
        { id: "t51-q1a", skill: "u5", type: "fr", set: "t51-s3", part: "SAQ 1", sub: "a", topic: "5.1",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between Historian A's and Historian B's interpretations of the causes of the sectional conflict in the United States in the years from 1844 to 1860.",
          earns: "Describes a difference in the two views, such as A's focus on territorial expansion as the cause and B's focus on the different economies and societies of the North and South.",
          yes: ["Historian A argues that the fight over slavery in new western territory caused the conflict, while Historian B argues that it came from deeper differences between Northern and Southern societies.", "Historian A treats expansion as the cause of the crisis, while Historian B treats it only as the place where the conflict was fought."],
          no: ["Both historians discuss the North and the South (this is not a difference).", "Historian A thinks the conflict was serious (does not compare the two arguments)."],
          example: "Historian A says that the question of slavery in newly acquired western land drove the conflict. Historian B says that the conflict came from the different economies and societies of the free North and the slaveholding South, with the territories only the setting for the fight.",
          notExample: "Historian A writes about Texas and Historian B writes about factories." },
        { id: "t51-q1b", skill: "u5", type: "fr", set: "t51-s3", part: "SAQ 1", sub: "b", topic: "5.1",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the years from 1844 to 1860 that is not mentioned in the passages and that supports Historian A's interpretation.",
          earns: "Explains how a specific event tied to western territory, such as the Wilmot Proviso, the Kansas-Nebraska Act, Bleeding Kansas, or the Lecompton Constitution, shows expansion driving the conflict.",
          yes: ["The Kansas-Nebraska Act of 1854 let settlers decide on slavery in new territory, which led to violence in Kansas and split the nation over a western question.", "The Wilmot Proviso of 1846 would have banned slavery in land taken from Mexico, and the fight over it divided Congress by section.", "Disputes over California's admission in 1849 and 1850 brought the nation close to a crisis until the Compromise of 1850."],
          no: ["The Civil War began in 1861 (outside the dates and not evidence about territory).", "Some people disliked slavery (too general and not tied to expansion)."],
          example: "The Kansas-Nebraska Act of 1854 opened new land to the possibility of slavery by repealing the Missouri Compromise line. It set off fighting in Kansas and divided Congress by section, which shows that the struggle over western territory drove the conflict.",
          notExample: "The North and South disagreed about many things in this period." },
        { id: "t51-q1c", skill: "u5", type: "fr", set: "t51-s3", part: "SAQ 1", sub: "c", topic: "5.1",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the years from 1844 to 1860 that is not mentioned in the passages and that supports Historian B's interpretation.",
          earns: "Explains how a specific difference between the regions, such as free labor and industry in the North or cotton and slavery in the South, helped produce conflict.",
          yes: ["The Republican Party's free labor ideology, which attacked the spread of slavery, grew out of a Northern society of small farms and wage labor that differed from the slave South.", "Southern leaders defended slavery as a positive good because the Southern economy depended on enslaved labor and cotton exports.", "Northern cities and factories drew millions of immigrants in the 1840s and 1850s, while few settled in the South, which widened the gap between the two regions."],
          no: ["Texas joined the United States in 1845 (evidence for Historian A).", "People in the North and South did not like each other (too general)."],
          example: "Southern planters relied on enslaved labor to grow cotton, and by the 1850s leaders such as James Henry Hammond argued that cotton made the South powerful. The North relied on free labor and industry, so the two regions held rival ideas about the nation's future.",
          notExample: "The North and South were different places." },
      ] },
  ],
};
