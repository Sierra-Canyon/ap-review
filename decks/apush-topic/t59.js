// AP U.S. History, Unit 5 topic quiz 5.9: Government Policies During the Civil War.
import { bars } from "../../plot.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.9", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t59-s1": {
    id: "t59-s1", name: "The Copperhead Party, 1863", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u5-copperhead-party.jpg", alt: "A wood engraving from a Harper's Weekly page. At left, Columbia, a woman standing for the nation, in a long gown with a band on her hair, holds a sword and a shield marked \"Union.\" She looks back in alarm at three huge snakes coiling through the grass toward her. Each snake has the head of a man wearing a wide-brimmed hat; the men's faces are sly and grim. The caption printed below reads \"The Copperhead Party. In favor of a vigorous prosecution of peace!\"", caption: "A cartoon in Harper's Weekly, February 28, 1863, the winter after the Emancipation Proclamation took effect, when Peace Democrats in the North called for an end to the war.", credit: "Library of Congress, Prints and Photographs Division, LC-USZ62-132749", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2003663007/" },
      { cite: "Unsigned, \"The copperhead party - in favor of a vigorous prosecution of peace!,\" Harper's Weekly, February 28, 1863, p. 144. Library of Congress.", url: "https://www.loc.gov/item/2003663007/", kind: "primary" },
    ] }],
  },
  "t59-s2": {
    id: "t59-s2", name: "Lincoln to Horace Greeley, 1862", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "I would save the Union. I would save it the shortest way under the Constitution. ... My paramount object in this struggle is to save the Union, and is not either to save or to destroy slavery. If I could save the Union without freeing any slave I would do it, and if I could save it by freeing all the slaves I would do it; and if I could save it by freeing some and leaving others alone I would also do that. What I do about slavery, and the colored race, I do because I believe it helps to save the Union; and what I forbear, I forbear because I do not believe it would help to save the Union." },
      { cite: "Abraham Lincoln, letter to Horace Greeley, August 22, 1862. Collected Works of Abraham Lincoln, ed. Roy P. Basler, via Abraham Lincoln Online.", url: "https://www.abrahamlincolnonline.org/lincoln/speeches/greeley.htm", kind: "primary" },
    ] }],
  },
  "t59-s3": {
    id: "t59-s3", name: "Republican laws in wartime", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "With Southern members gone from Congress, Republicans passed laws that had stalled before the war. The Homestead Act of 1862 offered 160 acres of western land to settlers who farmed it for five years. The Morrill Act of 1862 gave states land to sell to fund colleges that taught agriculture and the mechanic arts. The Pacific Railway Act of 1862 supported a transcontinental railroad, and the National Banking Acts of 1863 and 1864 created national banks and a common currency. Together, these measures increased the power of the federal government to shape the economy." }, PRACTICE,
    ] }],
  },
  "t59-s4": {
    id: "t59-s4", name: "The presidential election of 1864", label: "Chart", intro: "Use the chart and table below to answer all parts of the question that follows.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["Lincoln", "McClellan"], values: [2220.8, 1809.4], y: [0, 2500], step: 500, yname: "Popular votes, thousands", fmt: (v) => v.toFixed(0), width: 480,
        alt: "Bar chart of popular votes in 1864 in thousands. Abraham Lincoln: 2,220.8. George McClellan: 1,809.4." }),
        caption: "Popular votes in the presidential election of 1864, in thousands (eleven Confederate states did not take part)" },
      { table: { head: ["Candidate and party", "Electoral votes", "Popular votes", "Popular share"], rows: [["Abraham Lincoln, Republican", "212", "2,220,846", "55.1%"], ["George McClellan, Democratic", "21", "1,809,445", "44.9%"]] } },
      { cite: "American Presidency Project, \"Election of 1864,\" University of California, Santa Barbara (popular vote total 4,030,983).", url: "https://www.presidency.ucsb.edu/statistics/elections/1864", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t59", name: "Topic 5.9 Quiz: Government Policies During the Civil War", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t59-m01", "t59-s1", "easy", undefined, "The cartoonist portrays the Copperheads as",
          ["dangerous enemies of the Union who strike from behind", "loyal critics who defend the Constitution against Lincoln", "supporters of Lincoln's war government in the North", "Southern soldiers advancing on the city of Washington"],
          ["Correct. The snakes creep up on Columbia, who holds the Union shield, and the caption mocks their call for peace as a threat to the nation.", "The cartoon shows the snakes as threats, not as defenders of anything.", "The Copperheads opposed Lincoln's war policies, so the cartoon does not show them as his supporters.", "The snakes wear the hats of Northern men and are not soldiers."]),
        mcq("t59-m02", "t59-s1", "moderate", undefined, "The Copperheads were",
          ["Northern Democrats who wanted a negotiated peace", "Southern Unionists who fought in the Union army", "Radical Republicans who demanded a harsher war", "Confederate officials who ran the Richmond government"],
          ["Correct. Peace Democrats in the North criticized Lincoln's war policies and urged talks with the Confederacy.", "Southern Unionists supported the war for the Union.", "Radical Republicans wanted the war pursued more forcefully, not ended.", "The Richmond officials were part of the Confederacy and not a Northern party."]),
        mcq("t59-m03", "t59-s1", "difficult", "Causation", "Which wartime measure did many Peace Democrats attack most strongly in 1863?",
          ["The Enrollment Act, which drafted men into the Union army", "The Homestead Act, which gave land to western settlers", "The Morrill Act, which funded land-grant colleges", "The Pacific Railway Act, which aided a western railroad"],
          ["Correct. The draft law of March 1863 drew angry protests, and Peace Democrats such as Clement Vallandigham of Ohio attacked it, along with the arrest of critics.", "The Homestead Act was a popular land policy and not the main target of Peace Democrats.", "The Morrill Act supported state colleges and did not touch the war effort.", "The Pacific Railway Act aided a railroad and was not the center of the antiwar campaign."]),
        mcq("t59-m04", "t59-s2", "easy", undefined, "In the letter, Lincoln states that his paramount object in the war is to",
          ["save the Union", "end slavery everywhere in the country", "protect slavery where it already exists", "punish the leaders of the Confederacy"],
          ["Correct. Lincoln writes that his paramount object is to save the Union and not either to save or to destroy slavery.", "He says he would free all the slaves only if that would save the Union.", "He says he would not protect slavery if doing so did not help the Union.", "The letter does not mention punishment."]),
        mcq("t59-m05", "t59-s2", "moderate", undefined, "The letter was most directly written to",
          ["answer a newspaper editor who urged him to free the slaves", "defend the Emancipation Proclamation after it took effect", "persuade the border states to accept compensated emancipation", "ask Congress to pass a draft law"],
          ["Correct. Horace Greeley, editor of the New York Tribune, had published an editorial pressing Lincoln to act against slavery, and the letter was Lincoln's reply in August 1862.", "The Emancipation Proclamation took effect in January 1863, months after the letter.", "Lincoln urged the border states to accept compensation earlier in 1862, in separate appeals.", "The draft law came in March 1863, and the letter does not mention it."]),
        mcq("t59-m06", "t59-s2", "difficult", "Continuity and Change", "Which later action by Lincoln, after the letter of August 1862, best applied its reasoning that freeing slaves could be justified as a way to save the Union?",
          ["Issuing the Emancipation Proclamation as a war measure", "Accepting a compromise to protect slavery south of 36° 30'", "Refusing to enlist Black men in the Union army", "Vetoing laws that freed the slaves of rebel owners"],
          ["Correct. The proclamation, in effect from January 1863, freed slaves in rebel areas as a war measure, as Lincoln's reasoning in the letter allowed.", "Lincoln rejected the Crittenden Compromise in 1860 and 1861 and did not accept it later.", "By 1863 the Union was recruiting Black soldiers, and the letter's reasoning allowed it.", "Lincoln signed the Second Confiscation Act in July 1862 and did not veto it."]),
        mcq("t59-m07", "t59-s3", "moderate", "Causation", "According to the passage, which condition most directly made it possible for Republicans to pass the Homestead, Morrill, and Pacific Railway Acts in 1862?",
          ["Southern members who opposed such laws had left Congress", "The Supreme Court had approved the laws in Dred Scott", "Democrats had backed the laws since the Compromise of 1850", "The Emancipation Proclamation had given Congress new power over the economy"],
          ["Correct. After the Southern states seceded, their senators and representatives left, and Republicans held large majorities in both houses.", "Dred Scott dealt with slavery in the territories and had nothing to do with economic laws.", "The Compromise of 1850 concerned slavery and territory, and Democrats had blocked many of these measures.", "The Emancipation Proclamation came in January 1863, after these laws passed, and it gave Congress no new economic powers."]),
        mcq("t59-m08", "t59-s3", "easy", "Continuity and Change", "Which later development was most directly encouraged by the Homestead Act and the Pacific Railway Act?",
          ["Settlement of the Great Plains by farmers", "The rise of the cotton economy in the Deep South", "The removal of Cherokee people from Georgia", "The growth of mills in New England"],
          ["Correct. Cheap land and a transcontinental railroad drew farmers and other settlers to the Great Plains after the war.", "The cotton economy grew in the early 1800s and was not the aim of these laws.", "Removal of the Cherokee came under the Indian Removal Act of 1830.", "New England mills grew from the 1810s onward and did not depend on these laws."]),
        { id: "t59-q1a", skill: "u5", type: "fr", set: "t59-s4", part: "SAQ 3", sub: "a", topic: "5.9",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Describe ONE piece of information shown in the chart about the presidential election of 1864.",
          earns: "Describes a fact shown: Lincoln won more popular votes than McClellan, or the Union Party and Democrats split the vote about 55 to 45, or the Confederate states did not vote.",
          yes: ["Lincoln received about 2.2 million popular votes and McClellan about 1.8 million.", "Eleven Confederate states did not take part in the election.", "Lincoln won 212 electoral votes and McClellan won 21."],
          no: ["Lincoln won the election in 1864 (restates the result without using the chart).", "McClellan wanted peace (not shown in the chart)."],
          example: "The chart shows that Lincoln won about 2.2 million popular votes to McClellan's 1.8 million, which is about 55 percent to 45 percent.",
          notExample: "The election was important during the Civil War." },
        { id: "t59-q1b", skill: "u5", type: "fr", set: "t59-s4", part: "SAQ 3", sub: "b", topic: "5.9",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE way a military development in 1864 affected the outcome of the election.",
          earns: "Names a military development in 1864 and explains how it helped Lincoln or the Union cause with voters.",
          yes: ["The capture of Atlanta in September 1864 raised Northern hopes that the war could be won, which helped Lincoln defeat McClellan.", "Sherman's success in Georgia and Sheridan's victories in the Shenandoah Valley in the fall of 1864 convinced many voters that the war was being won.", "Grant's heavy losses in Virginia in the spring of 1864 made Lincoln's chances look poor in the summer, until victories in September changed opinion."],
          no: ["The Emancipation Proclamation (issued in 1863, not 1864).", "The Union had a larger army (too general, with no 1864 development named)."],
          example: "In September 1864, Sherman's army captured Atlanta. After a summer of heavy losses, this victory persuaded many Northern voters that the Union would win, and it helped Lincoln defeat McClellan, who had run on an end to the fighting.",
          notExample: "The war was going well for the North, so people voted for Lincoln." },
        { id: "t59-q1c", skill: "u5", type: "fr", set: "t59-s4", part: "SAQ 3", sub: "c", topic: "5.9",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE reason that nearly 1.8 million Northern voters chose McClellan in 1864.",
          earns: "Explains a reason for Democratic support, such as war weariness, opposition to the draft, opposition to emancipation, or objection to Lincoln's wartime powers.",
          yes: ["Many voters were tired of the war's heavy casualties and wanted a negotiated peace, as the Democratic platform promised.", "Many Democrats objected to the draft established by the Enrollment Act of 1863 and to the arrest of critics when habeas corpus was suspended.", "Many white Northerners opposed making emancipation a goal of the war."],
          no: ["McClellan was a general (a fact, not a reason voters chose him).", "Southerners voted for McClellan (the Confederate states did not vote)."],
          example: "The Democratic platform of 1864 called for an end to the fighting and a settlement. Many Northern voters were tired of the long war and its heavy losses, and others opposed the draft, so they voted for McClellan.",
          notExample: "Some people liked McClellan and did not like Lincoln." },
      ] },
  ],
};
