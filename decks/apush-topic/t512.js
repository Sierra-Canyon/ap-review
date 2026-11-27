// AP U.S. History, Unit 5 topic quiz 5.12: Comparisons of the Period.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.12", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t512-s1": {
    id: "t512-s1", name: "Two constitutional texts on slavery", intro: "Use the two excerpts below to answer the questions that follow.",
    sources: [
      { title: "Source 1", blocks: [
        { p: "We, the people of the Confederate States, each State acting in its sovereign and independent character, in order to form a permanent federal government, establish justice, insure domestic tranquillity, and secure the blessings of liberty to ourselves and our posterity invoking the favor and guidance of Almighty God do ordain and establish this Constitution for the Confederate States of America. ... No bill of attainder, ex post facto law, or law denying or impairing the right of property in negro slaves shall be passed." },
        { cite: "Constitution of the Confederate States of America, March 11, 1861, Preamble and Article I, Section 9. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/19th_century/csa_csa.asp", kind: "primary" } ] },
      { title: "Source 2", blocks: [
        { p: "Section 1. Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction. Section 2. Congress shall have power to enforce this article by appropriate legislation." },
        { cite: "Thirteenth Amendment to the Constitution of the United States, ratified December 6, 1865 (Sections 1 and 2). National Archives.", url: "https://www.archives.gov/milestone-documents/13th-amendment", kind: "primary" } ] },
    ],
  },
  "t512-s2": {
    id: "t512-s2", name: "The North and the South in 1860", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "On the eve of the Civil War, the North and the South had different economies. The North had most of the nation's factories and railroad mileage, and its farms used free labor. The South produced most of the nation's cotton, grown by about four million enslaved people, and had few large cities or factories. These differences shaped each side's plans. The Union could build weapons and move troops by rail, while the Confederacy counted on cotton exports, a large territory that was hard to conquer, and the hope that Britain would come to its aid." }, PRACTICE,
    ] }],
  },
  "t512-s3": {
    id: "t512-s3", name: "Government power in wartime", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "Both governments in the Civil War increased their power over citizens. The Confederate Congress passed a draft law in April 1862, almost a year before the Union's Enrollment Act of 1863, and its army took crops and animals from farmers for the war effort. Both governments suspended the writ of habeas corpus at times and arrested people suspected of disloyalty. Many Confederates complained that their government was acting like the centralized power they had left the Union to escape, while the war left the Union government stronger and larger than before." }, PRACTICE,
    ] }],
  },
  "t512-s4": {
    id: "t512-s4", name: "Lincoln to Albert G. Hodges, 1864", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "When, early in the war, Gen. Fremont attempted military emancipation, I forbade it, because I did not then think it an indispensable necessity. When a little later, Gen. Cameron, then Secretary of War, suggested the arming of the blacks, I objected, because I did not yet think it an indispensable necessity. When, still later, Gen. Hunter attempted military emancipation, I again forbade it, because I did not yet think the indispensable necessity had come. ... They declined the proposition; and I was, in my best judgment, driven to the alternative of either surrendering the Union, and with it, the Constitution, or of laying strong hand upon the colored element. I chose the latter." },
      { cite: "Abraham Lincoln, letter to Albert G. Hodges, April 4, 1864. American Presidency Project, University of California, Santa Barbara.", url: "https://www.presidency.ucsb.edu/documents/letter-albert-g-hodges", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t512", name: "Topic 5.12 Quiz: Comparisons of the Period", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t512-m01", "t512-s1", "easy", "Comparison", "Which statement describes a major difference between the two sources?",
          ["Source 1 protects slavery, and Source 2 abolishes it", "Source 1 abolishes the slave trade, and Source 2 protects slavery", "Both sources protect slavery but disagree about who controls it", "Both sources ban slavery except as punishment for crime"],
          ["Correct. The Confederate text forbids any law impairing property in slaves, while the Thirteenth Amendment ends slavery in the United States.", "The Confederate text protects slavery, and the amendment abolishes it, so the sources are not reversed.", "Source 2 does not protect slavery.", "Source 1 contains no ban on slavery."]),
        mcq("t512-m02", "t512-s1", "difficult", "Comparison", "Which phrase in Source 1 best reflects a view of the Union that differs from the one held by the United States government?",
          ["\"each State acting in its sovereign and independent character\"", "\"establish justice, insure domestic tranquillity\"", "\"secure the blessings of liberty to ourselves and our posterity\"", "\"form a permanent federal government\""],
          ["Correct. The Confederate preamble stresses the sovereignty of each state, while the United States Constitution begins with \"We the People of the United States.\"", "\"Establish justice\" and \"insure domestic tranquility\" both appear in the preamble of the United States Constitution, so they show no difference.", "\"Secure the blessings of liberty to ourselves and our posterity\" also appears in the preamble of the United States Constitution.", "The United States Constitution also aimed at a more perfect Union, so a permanent government is not a difference."]),
        mcq("t512-m03", "t512-s1", "moderate", "Causation", "Source 2 most directly led white Southern governments in 1865 and 1866 to",
          ["pass Black Codes limiting freedom of former slaves", "secede from the Union a second time in 1866", "reach the Compromise of 1877 over the presidency", "write new constitutions that gave Black men the vote"],
          ["Correct. After the amendment, Southern states passed Black Codes that limited where freed people could work, travel, and live.", "Southern states did not secede again after the war.", "The Compromise of 1877 came a decade later.", "Black male suffrage in the South came with the Reconstruction Acts of 1867."]),
        mcq("t512-m04", "t512-s2", "easy", "Comparison", "According to the passage, which was an advantage of the Union over the Confederacy?",
          ["More factories and more railroad mileage", "A larger cotton crop sold to Europe", "A smaller territory that was easier to defend", "More enslaved workers to supply the army"],
          ["Correct. The passage says the North had most of the nation's factories and railroad mileage.", "The South, not the North, produced most of the cotton.", "The passage says the Confederacy's large territory was hard to conquer, which helped the South.", "Enslaved people lived mainly in the South and did not give the Union an advantage."]),
        mcq("t512-m05", "t512-s2", "moderate", "Causation", "Why did the Confederacy count on cotton exports?",
          ["It hoped Britain would aid the South because its mills needed cotton", "It planned to sell cotton to repay the debts of Northern banks", "It expected Northern mills to press Congress to end the war", "It wanted to trade cotton for weapons made in Mexico"],
          ["Correct. Southern leaders believed that British and French textile mills depended on Southern cotton and would push their governments to support the Confederacy.", "The Confederacy did not plan to repay Northern banks with cotton.", "Northern mills used Southern cotton, but the Confederacy did not rely on them to end the war.", "Mexico was not a supplier of weapons for the Confederacy."]),
        mcq("t512-m06", "t512-s2", "difficult", "Causation", "Which development best shows that the Confederate hope for outside help failed?",
          ["Britain and France never recognized the Confederacy", "Britain declared war on the Union in 1862 over the blockade", "France sent an army to fight for the Confederacy in Virginia", "Britain and France lifted the Union blockade of the South"],
          ["Correct. Neither power recognized the Confederacy, in part because Union victories and the Emancipation Proclamation made it costly to back a slaveholding government.", "Britain never declared war on the Union during the Civil War.", "France sent no army to the Confederacy, though it placed Maximilian in power in Mexico.", "The Union blockade continued until the end of the war."]),
        mcq("t512-m07", "t512-s3", "moderate", "Comparison", "Which statement is best supported by the passage?",
          ["Both governments drafted soldiers and suspended habeas corpus", "Only the Union government drafted soldiers into its armies in the war", "Only the Confederate government suspended habeas corpus", "Neither government changed its powers during the war"],
          ["Correct. The passage says the Confederate draft came in 1862 and the Union draft in 1863, and both governments suspended the writ at times.", "The passage says both governments passed draft laws.", "The passage says both governments suspended habeas corpus.", "The passage says both governments increased their power."]),
        mcq("t512-m08", "t512-s3", "difficult", "Continuity and Change", "The complaint of many Confederates about their government was ironic mainly because the Confederacy",
          ["was founded on the idea that states, not a central government, hold power", "had refused to draft any soldiers until the last year of the war itself", "had been created by a vote of the Union Congress in 1861", "had a president chosen by voters in the Northern states"],
          ["Correct. Southern leaders had left the Union to protect states' rights, and then their own government used draft and supply powers over the states.", "The Confederate draft began in 1862.", "The Confederacy was formed by Southern states that seceded, and not by Congress.", "The Confederate president, Jefferson Davis, was chosen by Southern leaders."]),
        { id: "t512-q1a", skill: "u5", type: "fr", set: "t512-s4", part: "SAQ 2", sub: "a", topic: "5.12",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Describe Lincoln's explanation in the excerpt for why he first blocked military emancipation and later adopted it.",
          earns: "Describes the explanation: he held back because he did not think emancipation was an indispensable necessity, and he acted when he judged that it was necessary to save the Union.",
          yes: ["Lincoln says he stopped generals from freeing slaves because it was not yet an indispensable necessity, and he changed course when the choice became losing the Union or acting against slavery.", "Lincoln says he acted only out of necessity for the Union, and when the border states refused his offer he chose to strike at slavery."],
          no: ["Lincoln was an abolitionist from the start (not what the excerpt says).", "Lincoln opposed emancipation until Congress forced him (not stated in the excerpt)."],
          example: "Lincoln says he blocked emancipation by Fremont and Hunter because he did not think it was an indispensable necessity. After the border states refused his proposal, he judged that the choice was between losing the Union and acting against slavery, and he chose the second.",
          notExample: "Lincoln wrote a letter in 1864 about the war." },
        { id: "t512-q1b", skill: "u5", type: "fr", set: "t512-s4", part: "SAQ 2", sub: "b", topic: "5.12",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way the Union's policy toward slavery changed between 1861 and 1864, using evidence not mentioned in the excerpt.",
          earns: "Names a specific change in Union policy from 1861 to 1864 and explains how it shows a change.",
          yes: ["The Emancipation Proclamation of January 1863 declared slaves in rebel areas free, which changed a war to save the Union into one that also attacked slavery.", "The Union began enlisting Black soldiers in 1863, which reversed the early policy of keeping Black men out of the army.", "In 1864 the Senate passed the Thirteenth Amendment, which showed that the aim had grown to ending slavery everywhere."],
          no: ["Lincoln changed his mind about slavery (restates the excerpt).", "The war ended slavery (too general, with no specific policy)."],
          example: "In 1863 the Emancipation Proclamation declared slaves in rebel areas free, and the Union began enlisting Black men as soldiers. Both steps show a change from 1861, when Lincoln promised not to interfere with slavery where it existed and kept Black men out of the army.",
          notExample: "The Union started the war to save the Union and ended it with freedom." },
        { id: "t512-q1c", skill: "u5", type: "fr", set: "t512-s4", part: "SAQ 2", sub: "c", topic: "5.12",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way the Confederate government's policy toward slavery during the war differed from the Union's policy by 1864.",
          earns: "Names a specific Confederate policy and explains the difference from the Union's policy by 1864.",
          yes: ["The Confederate Constitution protected slavery and forbade laws impairing the right of property in slaves, while by 1864 the Union had declared slaves in rebel areas free.", "The Confederacy refused to treat captured Black Union soldiers as prisoners of war, while the Union enlisted Black men as soldiers.", "The Confederacy used enslaved labor to build fortifications and support armies, while the Union welcomed escaped slaves and put many to work for the Union."],
          no: ["The Confederacy wanted to keep slavery and the Union did not (too general, with no specific policy).", "The Confederate army was smaller (not about slavery)."],
          example: "The Confederate Constitution protected the right of property in slaves, and the Confederacy used enslaved labor for its war effort. By 1864 the Union had issued the Emancipation Proclamation and was enlisting Black men in its army, so the two governments had opposite policies toward slavery.",
          notExample: "The Union and the Confederacy were on different sides." },
      ] },
  ],
};
