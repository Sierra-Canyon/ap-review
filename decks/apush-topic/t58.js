// AP U.S. History, Unit 5 topic quiz 5.8: Military Conflict in the Civil War.
import { bars } from "../../plot.js";
import { maps } from "../apush/maps.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.8", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t58-s1": {
    id: "t58-s1", name: "Turning points of the Civil War", label: "Map", intro: "Use the map below to answer the questions that follow.",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f5b-battles"], caption: "Six turning points of the Civil War, 1861 to 1865 (present-day state lines shown)" },
      { cite: "Map drawn for this review from Natural Earth land outlines and U.S. Census Bureau state boundaries (public domain). Places and dates checked against the American Battlefield Trust and the National Park Service.", kind: "map" },
    ] }],
  },
  "t58-s2": {
    id: "t58-s2", name: "Grant's terms at Appomattox, 1865", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "GENERAL: In accordance with the substance of my letter to you on the 8th instant, I propose to receive the surrender of the Army of Northern Virginia on the following terms to wit: Rolls of all the officers and men to be made in duplicate ... the officers to give their individual paroles to not take up arms against the Government of the United States until properly exchanged, and each company or regimental commander sign a like parole for the men of their commands. The arms, artillery, and public property to be parked and stacked, and turned over to the officers appointed by me to receive them. This will not embrace the side-arms of the officers, nor their private horses or baggage. This done, each officer and man will be allowed to return to their homes, not to be disturbed by United States authority so long as they observe their paroles and the laws in force where they may reside." },
      { cite: "Lt. Gen. Ulysses S. Grant to Gen. Robert E. Lee, terms of surrender, Appomattox Court House, Virginia, April 9, 1865. American Battlefield Trust.", url: "https://www.battlefields.org/learn/primary-sources/lt-gen-ulysses-s-grants-terms-agreement-entered-gen-robert-e-lee-appomattox", kind: "primary" },
    ] }],
  },
  "t58-s3": {
    id: "t58-s3", name: "Union strategy by 1864", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "Early in the war, Union leaders hoped to defeat the Confederacy by winning battles and by blockading Southern ports. By 1864, commanders led by Ulysses S. Grant and William T. Sherman had come to believe that the war would end only when the Confederacy lost the ability to feed and supply its armies. Grant kept steady pressure on Lee's army in Virginia, while Sherman took Atlanta and then marched through Georgia to the coast, destroying railroads, warehouses, and crops along the way. Supporters said the campaign shortened the war, and many Southerners remembered it with bitterness." }, PRACTICE,
    ] }],
  },
  "t58-s4": {
    id: "t58-s4", name: "Civil War deaths by cause", label: "Chart", intro: "Use the chart and table below to answer all parts of the question that follows.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["Union", "Confederacy"], series: [{ name: "Killed in battle", values: [110.1, 94] }, { name: "Died of disease", values: [224.58, 164] }], y: [0, 250], step: 50, yname: "Deaths, thousands", fmt: (v) => v.toFixed(0), width: 520,
        alt: "Grouped bar chart of Civil War deaths in thousands. Union: about 110 killed in battle and about 225 who died of disease. Confederacy: 94 killed in battle and 164 who died of disease." }),
        caption: "Civil War deaths by side and cause, in thousands" },
      { table: { head: ["Side", "Killed in battle", "Died of disease"], rows: [["Union", "110,100", "224,580"], ["Confederacy", "94,000", "164,000"]] } },
      { cite: "National Park Service, \"Facts,\" The Civil War.", url: "https://www.nps.gov/civilwar/facts.htm", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t58", name: "Topic 5.8 Quiz: Military Conflict in the Civil War", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t58-m01", "t58-s1", "easy", undefined, "The Union victory at the place marked in Mississippi in July 1863 most directly gave the Union control of",
          ["the Mississippi River, which split the Confederacy in two", "the port of Charleston, which ended Southern trade", "the Ohio River, which kept Kentucky in the Union", "the Chesapeake Bay, which opened the way to Richmond"],
          ["Correct. When Vicksburg surrendered on July 4, 1863, the Union held the Mississippi River and cut Texas, Arkansas, and Louisiana off from the rest of the Confederacy.", "Charleston, near Fort Sumter, stayed in Confederate hands until 1865.", "Kentucky stayed in the Union through its own choice in 1861, and the Ohio River lies far from Vicksburg.", "Vicksburg lies on the Mississippi, hundreds of miles from the Chesapeake Bay."]),
        mcq("t58-m02", "t58-s1", "moderate", "Causation", "The battle marked in Maryland in September 1862 was most closely followed by which action of President Lincoln?",
          ["Announcing the preliminary Emancipation Proclamation", "Delivering the Gettysburg Address at a cemetery in Pennsylvania", "Suspending the writ of habeas corpus for the first time", "Signing the Homestead Act to give land to settlers"],
          ["Correct. After the Union held Lee at Antietam, Lincoln issued the preliminary Emancipation Proclamation on September 22, 1862.", "The Gettysburg Address came in November 1863, after the battle in Pennsylvania.", "Lincoln first suspended habeas corpus in April 1861, near the start of the war.", "The Homestead Act was signed in May 1862, before Antietam."]),
        mcq("t58-m03", "t58-s1", "moderate", "Causation", "The capture of the place marked in Georgia in September 1864 most directly helped",
          ["Lincoln win reelection in November 1864", "Congress pass the Fourteenth Amendment in 1866", "Lee decide to surrender his army at Appomattox", "the Emancipation Proclamation take effect in January"],
          ["Correct. News that Atlanta had fallen lifted Northern spirits after a summer of heavy losses and helped Lincoln defeat George McClellan.", "Congress passed the Fourteenth Amendment in 1866.", "Lee surrendered after the loss of Richmond and Petersburg and a retreat in April 1865.", "The Emancipation Proclamation took effect on January 1, 1863."]),
        mcq("t58-m04", "t58-s2", "easy", undefined, "The terms in the letter mainly allowed Lee's soldiers to",
          ["return home on parole instead of going to prison", "keep their rifles and cannon for local defense", "continue fighting in the Army of Northern Virginia", "serve in a new army of the United States"],
          ["Correct. Grant required paroles and let each officer and man return home so long as they obeyed their paroles and the law.", "The arms, artillery, and public property were to be stacked and handed over, with side-arms for officers excepted.", "The surrender ended the Army of Northern Virginia as a fighting force.", "The letter says nothing about joining the Union army."]),
        mcq("t58-m05", "t58-s2", "moderate", undefined, "The terms most clearly reflect which aim of the Union in April 1865?",
          ["Bringing the South back without bloodshed", "Punishing Confederate soldiers as traitors to the United States", "Placing Southern states under military districts", "Dividing plantation land among former slaves"],
          ["Correct. Grant's generous terms, signed days before Lincoln's death, aimed to end the fighting and make a return to peaceful citizenship easy.", "Grant offered parole, not punishment, so the terms do not treat soldiers as traitors to be tried.", "Congress created military districts in the Reconstruction Act of 1867, two years later.", "The letter says nothing about land, and Sherman's land order of January 1865 was a separate policy."]),
        mcq("t58-m06", "t58-s2", "difficult", "Continuity and Change", "Which later action showed a similar leniency toward former Confederates?",
          ["President Johnson's pardons for most Confederates in 1865", "Congress's Reconstruction Acts of 1867", "The Fourteenth Amendment's limits on Confederate officeholders", "The Enforcement Acts of 1870 and 1871 against the Klan"],
          ["Correct. Johnson's amnesty proclamation of May 1865 pardoned most Confederates who swore loyalty, which kept the generous approach in place.", "The Reconstruction Acts of 1867 placed the South under military rule, which was a harsher policy.", "The Fourteenth Amendment limited the political rights of many former Confederate officials.", "The Enforcement Acts punished Klan violence and were a tougher federal response."]),
        mcq("t58-m07", "t58-s3", "easy", undefined, "According to the passage, by 1864 Union commanders believed the war would end only if the Confederacy",
          ["lost the ability to supply and feed its armies", "agreed to free its slaves and rejoin the Union", "lost the support of Britain and France", "ran out of soldiers to draft"],
          ["Correct. The passage says Grant and Sherman judged that the war would end when the Confederacy could no longer feed and supply its armies.", "The passage says nothing about emancipation as a Union condition for peace.", "The passage does not mention Britain or France.", "The passage does not discuss Confederate conscription."]),
        mcq("t58-m08", "t58-s3", "difficult", "Continuity and Change", "Which change in Union strategy does the passage describe?",
          ["A move from battles and a blockade to also destroying the South's economic base", "A move from offensive campaigns in Virginia to a defensive stand along the Potomac", "A move from relying on volunteer soldiers to relying on a draft", "A move from fighting in Southern states to fighting in the border states"],
          ["Correct. Early plans stressed battles and a blockade, and by 1864 Sherman's march destroyed railroads, warehouses, and crops as well.", "Grant stepped up the offensive in Virginia in 1864, so Union strategy did not become defensive.", "The Enrollment Act of 1863 created the draft, and the passage does not discuss it.", "Sherman's march went through Georgia, a Confederate state, and not the border states."]),
        { id: "t58-q1a", skill: "u5", type: "fr", set: "t58-s4", part: "SAQ 3", sub: "a", topic: "5.8",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Identify ONE pattern shown in the chart about deaths in the Civil War.",
          earns: "Identifies a pattern: disease killed more soldiers than battle did on both sides, or the Union lost more men than the Confederacy in each category.",
          yes: ["On both sides, more soldiers died of disease than were killed in battle.", "The Union had more deaths from both causes than the Confederacy."],
          no: ["The war killed many people (too general).", "The Union won the war (not shown in the chart)."],
          example: "The chart shows that on both sides more soldiers died of disease than were killed in battle, about 225,000 to 110,000 for the Union.",
          notExample: "Both sides lost many soldiers in the Civil War." },
        { id: "t58-q1b", skill: "u5", type: "fr", set: "t58-s4", part: "SAQ 3", sub: "b", topic: "5.8",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE reason the Union could keep fighting despite its large losses.",
          earns: "Explains a Union advantage, such as a larger population, industry, or railroads, and links it to replacing losses or supplying armies.",
          yes: ["The North had a much larger population than the South, so it could replace soldiers and still field large armies.", "Northern factories and railroads kept producing weapons and moving supplies, which allowed the army to keep fighting after heavy losses.", "Free states and the Enrollment Act of 1863 gave the Union a way to draw new soldiers into the army."],
          no: ["The Union had better generals (not an explanation of sustaining losses, and not true in every year).", "Lincoln wanted to win (a motive, not a reason the Union could keep fighting)."],
          example: "The Union had far more people than the Confederacy, so it could draft and enlist new soldiers to replace those lost and keep its armies in the field.",
          notExample: "The Union was fighting for a just cause." },
        { id: "t58-q1c", skill: "u5", type: "fr", set: "t58-s4", part: "SAQ 3", sub: "c", topic: "5.8",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE way a military event between 1863 and 1865 helped the Union win the war.",
          earns: "Names a specific event from 1863 to 1865 and explains how it helped the Union win.",
          yes: ["The surrender of Vicksburg in July 1863 gave the Union control of the Mississippi River, which split the Confederacy and cut off supplies from the Trans-Mississippi.", "The capture of Atlanta in September 1864 helped Lincoln win reelection, which kept the Union committed to winning the war.", "Sherman's march from Atlanta to Savannah destroyed railroads and supplies, which weakened the Confederacy's ability to fight.", "Grant's campaign in Virginia in 1864 and 1865 wore down Lee's army until it surrendered at Appomattox."],
          no: ["The Battle of Antietam in 1862 (outside the dates).", "The Union had a navy (too general, with no event named)."],
          example: "The surrender of Vicksburg on July 4, 1863, gave the Union control of the Mississippi River. That split the Confederacy in two and cut the eastern states off from Texas, Arkansas, and Louisiana, which weakened their ability to supply armies.",
          notExample: "The North won many battles and the South lost." },
      ] },
  ],
};
