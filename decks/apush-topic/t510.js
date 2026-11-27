// AP U.S. History, Unit 5 topic quiz 5.10: Reconstruction.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.10", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t510-s1": {
    id: "t510-s1", name: "Johnson's veto of the First Reconstruction Act, 1867", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "It is plain that the authority here given to the military officer amounts to absolute despotism. But to make it still more unendurable, the bill provides that it may be delegated to as many subordinates as he chooses to appoint, for it declares that he shall 'punish or cause to be punished.' Such a power has not been wielded by any monarch in England for more than five hundred years. In all that time no people who speak the English language have borne such servitude. It reduces the whole population of the ten States--all persons, of every color, sex, and condition, and every stranger within their limits--to the most abject and degrading slavery. No master ever had a control so absolute over the slaves as this bill gives to the military officers over both white and colored persons." },
      { cite: "President Andrew Johnson, veto message on the bill \"to provide for the more efficient government of the rebel States,\" March 2, 1867. American Presidency Project, University of California, Santa Barbara.", url: "https://www.presidency.ucsb.edu/documents/veto-message-426", kind: "primary" },
    ] }],
  },
  "t510-s2": {
    id: "t510-s2", name: "Three plans for Reconstruction", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "Reconstruction plans differed in how much they asked of the South. Lincoln's plan of 1863 offered pardons and a new state government once ten percent of the voters of 1860 took a loyalty oath. President Johnson's plan of 1865 pardoned most Southerners and let states hold conventions, but required them to abolish slavery and void secession. Congressional Republicans thought these terms were too easy. They passed the Fourteenth Amendment, which defined citizenship and equal protection of the laws, and then, in 1867, placed ten states under army commanders until they wrote new constitutions that allowed Black men to vote." }, PRACTICE,
    ] }],
  },
  "t510-s3": {
    id: "t510-s3", name: "The Freedmen's Bureau", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "The Freedmen's Bureau, created by Congress in March 1865, was part of the War Department. Its agents helped freed people make labor contracts, handed out food, and supported schools. Black communities, often working with Northern teachers, built many of the new schools and churches, and thousands of adults and children learned to read. The Bureau's power was limited: it had few agents, and Congress let it end in 1872. President Johnson vetoed an extension of the Bureau in 1866, but Congress overrode a second veto of the measure." }, PRACTICE,
    ] }],
  },
  "t510-s4": {
    id: "t510-s4", name: "Frederick Douglass on Reconstruction, 1866", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "... the rebellious States stand today, in point of law, precisely where they stood when, exhausted, beaten, conquered, they fell powerless at the feet of Federal authority. Their State governments were overthrown, and the lives and property of the leaders of the Rebellion were forfeited. In reconstructing the institutions of these shattered and overthrown States, Congress should begin with a clean slate, and make clean work of it. Let there be no hesitation. ... These pretended governments, which were never submitted to the people, and from participation in which four millions of the loyal people were excluded by Presidential order, should now be treated according to their true character, as shams and impositions, and supplanted by true and legitimate governments, in the formation of which loyal men, black and white, shall participate." },
      { cite: "Frederick Douglass, \"Reconstruction,\" The Atlantic Monthly 18 (December 1866): 761 to 765. Teaching American History, Ashbrook Center.", url: "https://teachingamericanhistory.org/document/reconstruction/", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t510", name: "Topic 5.10 Quiz: Reconstruction", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t510-m01", "t510-s1", "easy", undefined, "Johnson objected to the bill mainly because it",
          ["placed the ten Southern states under military power", "ended the work of the Freedmen's Bureau in the South", "gave Congress the power to remove him from office", "freed the slaves held in the border states"],
          ["Correct. Johnson calls the military officer's authority \"absolute despotism\" over the whole population of the ten states.", "The Freedmen's Bureau is not mentioned in the excerpt, and Congress had extended it in 1866.", "The Tenure of Office Act of 1867 limited his power over officials, and it is a different law.", "The Thirteenth Amendment ended slavery everywhere in 1865, and the bill does not address it."]),
        mcq("t510-m02", "t510-s1", "moderate", "Causation", "How did Congress respond to the veto?",
          ["It passed the bill over his veto by a two-thirds vote", "It accepted his objections and wrote a milder bill", "It removed him from office at once for the veto", "It asked the Supreme Court to approve the bill first"],
          ["Correct. Congress overrode the veto on March 2, 1867, the day it was sent, and the First Reconstruction Act became law.", "Republicans in Congress thought Johnson's plan too lenient and did not soften the bill.", "The House impeached Johnson in 1868, and the Senate fell one vote short of removing him.", "Congress did not need court approval to pass a law."]),
        mcq("t510-m03", "t510-s1", "difficult", "Continuity and Change", "Johnson's position in the veto message most directly continued which earlier policy of his?",
          ["His 1865 plan letting Southern states rebuild their governments quickly", "His support for the Fourteenth Amendment as a condition of readmission", "His approval of the Freedmen's Bureau Act of 1866", "His order to divide plantations among freed slaves"],
          ["Correct. In 1865 Johnson pardoned most Southerners and let states restore their governments quickly, so he opposed a plan with military oversight.", "Johnson opposed the Fourteenth Amendment and urged Southern states to reject it.", "Johnson vetoed the Freedmen's Bureau bills in 1866.", "Johnson ordered the return of land to former owners and did not divide plantations."]),
        mcq("t510-m04", "t510-s2", "easy", undefined, "According to the passage, which plan required only ten percent of voters to take a loyalty oath?",
          ["Lincoln's plan of 1863", "Johnson's plan of 1865", "The congressional plan of 1867", "The Fourteenth Amendment"],
          ["Correct. The passage says Lincoln's 1863 plan offered a new government once ten percent of the voters of 1860 swore loyalty.", "Johnson's plan pardoned most Southerners and required them to end slavery and void secession.", "The plan of 1867 placed ten states under army commanders.", "The Fourteenth Amendment defined citizenship and was not a loyalty plan."]),
        mcq("t510-m05", "t510-s2", "moderate", "Comparison", "How did the congressional plan of 1867 differ from Johnson's plan of 1865?",
          ["It put the South under army commanders and required Black suffrage", "It pardoned most Confederates in return for loyalty oaths", "It let states restore their old governments at once", "It ended slavery in the United States for the first time"],
          ["Correct. The Reconstruction Acts of 1867 required new state constitutions with Black male suffrage, enforced by the army.", "Johnson's plan, not Congress's, offered broad pardons.", "Johnson's plan let states restore their governments quickly, and Congress's plan did not.", "The Thirteenth Amendment ended slavery in 1865, before either plan took its final form."]),
        mcq("t510-m06", "t510-s2", "difficult", "Causation", "Which development most directly led congressional Republicans to take control of Reconstruction?",
          ["Southern Black Codes and violence under Johnson", "The Supreme Court's decision in Plessy v. Ferguson", "The ratification of the Fifteenth Amendment in 1870", "The death of Lincoln at the end of the war"],
          ["Correct. Southern states passed Black Codes in 1865 and 1866, and Republicans concluded that Johnson's plan left freed people unprotected.", "Plessy came in 1896, long after Congress took charge in 1866 and 1867.", "The Fifteenth Amendment was ratified in 1870, after Congress had taken control.", "Lincoln's death in April 1865 put Johnson in office but did not by itself lead Congress to act."]),
        mcq("t510-m07", "t510-s3", "easy", undefined, "Which was a main activity of the Freedmen's Bureau?",
          ["Helping freed people with labor contracts and schools", "Directing the final Union military campaigns in Virginia", "Giving forty acres of land to every freed family", "Guarding the polls under the Fifteenth Amendment"],
          ["Correct. The passage says agents helped with labor contracts, food, and schools.", "The Union army, not the Bureau, ran the military campaigns.", "Congress did not give land to every freed family, and few received land through the Bureau.", "The Fifteenth Amendment was ratified in 1870, and the Bureau did not guard the polls."]),
        mcq("t510-m08", "t510-s3", "moderate", "Causation", "Which factor most limited the Bureau's success?",
          ["Its small staff and white resistance", "A Supreme Court ruling that the Bureau was unconstitutional", "The refusal of Black communities to use its schools", "Its leadership by former Confederate officers"],
          ["Correct. The passage says the Bureau had few agents, and many white Southerners opposed its work.", "The Court did not strike down the Bureau, and Congress let it expire in 1872.", "The passage says Black communities built many schools and thousands learned to read.", "Union officers led the Bureau, which was part of the War Department."]),
        { id: "t510-q1a", skill: "u5", type: "fr", set: "t510-s4", part: "SAQ 2", sub: "a", topic: "5.10",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Describe Douglass's argument about how Congress should treat the Southern state governments formed under President Johnson.",
          earns: "Describes the argument: Congress should throw out the Johnson governments and start over, building new governments in which Black and white loyal men take part.",
          yes: ["Douglass argues that the governments Johnson set up in the South were shams and Congress should replace them with new governments.", "Douglass says Congress should begin with a clean slate and build new state governments in which loyal Black and white men participate."],
          no: ["Douglass says the South was defeated (a fact, not his argument about Congress).", "Douglass wants Black men to vote (not stated in the excerpt)."],
          example: "Douglass argues that the Southern governments formed under Johnson were illegitimate and should be thrown out. Congress should start fresh and set up governments in which loyal Black and white men all take part.",
          notExample: "Douglass was a formerly enslaved man who wrote about the war." },
        { id: "t510-q1b", skill: "u5", type: "fr", set: "t510-s4", part: "SAQ 2", sub: "b", topic: "5.10",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain how ONE historical development of 1865 or 1866 shaped Douglass's argument in the excerpt.",
          earns: "Names a development of 1865 or 1866 and explains how it led Douglass to call for new governments.",
          yes: ["Southern states passed Black Codes in 1865 that limited freed people's rights, which led Douglass to doubt the governments Johnson had set up.", "President Johnson's lenient plan of 1865 let former Confederates control the new state governments without Black participation, which Douglass attacks as being by Presidential order.", "Violence against freed people in 1866, such as the riots in Memphis and New Orleans, showed that the governments Johnson recognized did not protect them."],
          no: ["The Civil War ended in 1865 (too general, with no link to his argument).", "Douglass was a famous abolitionist (not a development of those years)."],
          example: "In 1865 Southern states passed Black Codes that limited the rights of freed people. This led Douglass to argue in 1866 that the governments Johnson recognized were shams, and that Congress should replace them with governments in which Black and white loyal men took part.",
          notExample: "Slavery had just ended, so Douglass was writing about freedom." },
        { id: "t510-q1c", skill: "u5", type: "fr", set: "t510-s4", part: "SAQ 2", sub: "c", topic: "5.10",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way Congress acted between 1866 and 1870 in line with Douglass's argument.",
          earns: "Names an action by Congress from 1866 to 1870 and explains how it matches Douglass's call for new governments with Black participation or protection for loyal men.",
          yes: ["The Reconstruction Acts of 1867 placed the South under army commanders and required new state constitutions that allowed Black men to vote, which matches Douglass's call for new governments with Black participation.", "The Fourteenth Amendment, proposed in 1866, defined citizenship to include freed people and promised equal protection, which matches his call to protect loyal people.", "The Fifteenth Amendment, passed in 1869 and ratified in 1870, barred states from denying the vote because of race, which supports his call for Black participation."],
          no: ["Congress passed the Thirteenth Amendment (it was passed in 1865, outside the dates).", "Congress passed the Civil Rights Act of 1875 (outside the dates)."],
          example: "In 1867 Congress passed the Reconstruction Acts, which divided the South into military districts and required each state to write a new constitution that allowed Black men to vote. This replaced the governments Johnson had accepted, as Douglass urged.",
          notExample: "Congress wanted to punish the South." },
      ] },
  ],
};
