// AP U.S. History, Unit 5 topic quiz 5.3: The Mexican-American War.
import { bars } from "../../plot.js";

const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u5", type: "mcq", set, topic: "5.3", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const n = (v) => v.toLocaleString("en-US");

export const sets = {
  "t53-s1": {
    id: "t53-s1", name: "American losses in the Mexican War", label: "Chart", intro: "Use the chart and table below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["Battle deaths", "Other deaths", "Non-mortal woundings"], values: [1733, 11550, 4152], y: [0, 12000], step: 3000, yname: "U.S. servicemembers, Mexican War", width: 560, fmt: n,
          alt: "Bar chart of U.S. servicemember losses in the Mexican War, 1846 to 1848: battle deaths, 1,733; other deaths in theater, 11,550; non-mortal woundings, 4,152." }),
        caption: "U.S. servicemember losses in the Mexican War, 1846 to 1848." },
      { table: { head: ["War", "Total servicemembers", "Battle deaths", "Other deaths", "Non-mortal woundings"], rows: [
        ["Mexican War (1846 to 1848)", "78,718", "1,733", "11,550", "4,152"],
        ["Civil War, Union (1861 to 1865)", "2,213,363", "140,414", "224,097", "281,881"],
        ["Spanish-American War (1898 to 1902)", "306,760", "385", "2,061", "1,662"],
      ] } },
      { cite: "U.S. Department of Veterans Affairs, America's Wars (fact sheet), table of servicemembers, deaths, and woundings by war. Other deaths are in theater for the Mexican and Civil Wars and not in theater for the Spanish-American War, as the source lists them.", url: "https://www.va.gov/opa/publications/factsheets/fs_americas_wars.pdf", kind: "data" },
    ] }],
  },
  "t53-s2": {
    id: "t53-s2", name: "Ulysses S. Grant on the war with Mexico", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `There was no intimation given that the removal of the 3d and 4th regiments of infantry to the western border of Louisiana was occasioned in any way by the prospective annexation of Texas, but it was generally understood that such was the case. Ostensibly we were intended to prevent filibustering into Texas, but really as a menace to Mexico in case she appeared to contemplate war. ... For myself, I was bitterly opposed to the measure, and to this day regard the war, which resulted, as one of the most unjust ever waged by a stronger against a weaker nation. It was an instance of a republic following the bad example of European monarchies, in not considering justice in their desire to acquire additional territory.` },
      { cite: "Ulysses S. Grant, Personal Memoirs of U. S. Grant (1885 to 1886), chapter III. Wikisource.", url: "https://en.wikisource.org/wiki/Personal_Memoirs_of_U._S._Grant/Chapter_III", kind: "primary" },
    ] }],
  },
  "t53-s3": {
    id: "t53-s3", name: "The Treaty of Guadalupe Hidalgo, Article XI", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: `Considering that a great part of the territories which, by the present Treaty, are to be comprehended for the future within the limits of the United States, is now occupied by savage tribes, who will hereafter be under the exclusive control of the Government of the United States, and whose incursions within the territory of Mexico would be prejudicial in the extreme; it is solemnly agreed that all such incursions shall he [sic] forcibly restrained by the Government of the United States, whensoever this may be necessary; and that when they cannot be prevented, they shall be punished by the said Government, and satisfaction for the same shall be exacted: all in the same way, and with equal diligence and energy, as if the same incursions were meditated or committed within it’s own territory against it’s own citizens.` },
      { cite: "Treaty of Peace, Friendship, Limits, and Settlement between the United States of America and the Mexican Republic (Treaty of Guadalupe Hidalgo), February 2, 1848, Article XI, first paragraph. The treaty's term for Native peoples reflects the prejudice of the time. Wikisource.", url: "https://en.wikisource.org/wiki/Treaty_of_Guadalupe_Hidalgo_(original)", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t53", name: "Topic 5.3 Quiz: The Mexican-American War", group: "Unit 5: 1844 to 1877",
      items: [
        mcq("t53-m01", "t53-s1", "easy", null,
          "Which statement about the Mexican War is best supported by the chart?",
          ["Deaths from causes other than battle far outnumbered battle deaths", "Non-mortal woundings were more common than deaths from any cause", "Battle deaths were higher than deaths from all other causes", "Most servicemembers who fought in the war died in service"],
          ["Correct. The chart shows 11,550 other deaths against 1,733 battle deaths.", "Non-mortal woundings (4,152) were fewer than the 13,283 deaths.", "Battle deaths were the smallest of the three categories.", "Deaths came to 13,283 of the 78,718 who served, a small share."]),
        mcq("t53-m02", "t53-s1", "moderate", "Causation",
          "Which factor best explains the high number of deaths from causes other than battle?",
          ["Disease spread through army camps in crowded, unsanitary conditions", "Mexican guerrillas killed most American soldiers away from battlefields", "A draft sent large numbers of untrained men into battle", "Faulty weapons caused most of the American casualties"],
          ["Correct. Dysentery, yellow fever, and other diseases killed far more soldiers than combat did in this war, as in most wars of the era.", "Deaths in combat or attacks by enemy forces were counted as battle deaths.", "The army was made up of volunteers and regulars; there was no draft in the Mexican War.", "Weapons caused wounds and battle deaths, which were the smaller categories."]),
        mcq("t53-m03", "t53-s1", "difficult", "Comparison",
          "Which statement is supported by comparing the three wars in the table?",
          ["In each war, deaths from other causes outnumbered battle deaths", "The Mexican War caused more total deaths than the Civil War", "The Mexican War had the highest share of servicemembers killed in battle", "The Spanish-American War had the highest number of battle deaths"],
          ["Correct. Other deaths were larger than battle deaths in all three rows: 11,550 to 1,733, 224,097 to 140,414, and 2,061 to 385.", "The Union alone lost 364,511 in the Civil War, far more than the 13,283 in the Mexican War.", "About 2 percent of those who served in Mexico died in battle, a lower share than in the Civil War, about 6 percent.", "The Civil War row has far more battle deaths than the Spanish-American War row."]),
        mcq("t53-m04", "t53-s1", "easy", null,
          "Which was a direct result of the Mexican-American War?",
          ["The United States gained California and the Southwest", "The United States annexed the Republic of Texas in 1845", "The United States and Britain divided the Oregon Country", "The United States bought land for a southern railroad route"],
          ["Correct. In the Treaty of Guadalupe Hidalgo of 1848, Mexico gave up California, Nevada, Utah, and parts of other present-day states for $15 million.", "Texas was annexed in 1845, before the war began.", "The Oregon Treaty with Britain was signed in 1846, and it was a separate dispute.", "The Gadsden Purchase of 1853 followed the war and came from a separate agreement."]),
        mcq("t53-m05", "t53-s2", "easy", "Sourcing",
          "Which statement best describes Grant's opinion of the war?",
          ["It was unjust because a strong nation took land from a weak one", "It was necessary to defend Texas against a Mexican invasion of its soil", "It was justified by Mexico's refusal to pay its debts to Americans", "It was a fair contest between two nations of equal strength"],
          ["Correct. Grant called it \"one of the most unjust ever waged by a stronger against a weaker nation.\"", "That was Polk's claim; Grant doubted it and saw the war as one of conquest.", "Polk cited unpaid claims, but Grant did not make that argument in the excerpt.", "He described Mexico as the weaker nation."]),
        mcq("t53-m06", "t53-s2", "moderate", "Causation",
          "According to Grant, why were army regiments sent to the Louisiana border?",
          ["To threaten Mexico while Texas annexation was pending", "To stop Mexican troops from crossing into Louisiana", "To help the Texan government fight a civil war", "To protect Louisiana ports from a British attack"],
          ["Correct. Grant says the move was officially to prevent filibustering but \"really as a menace to Mexico.\"", "The excerpt describes no Mexican move into Louisiana.", "The excerpt describes no civil war in Texas.", "Britain is not mentioned in the excerpt."]),
        mcq("t53-m07", "t53-s2", "difficult", "Sourcing",
          "Which fact most affects how historians use this excerpt as evidence of attitudes during the war?",
          ["Grant wrote it about forty years after the events", "Grant wrote it while serving as an officer in the Mexican army", "Grant had never served in the army during the war with Mexico", "Grant wrote it before Texas was annexed to the Union"],
          ["Correct. The memoirs appeared in 1885 and 1886, so Grant's memory and later views, including his Civil War career, may shape his judgment.", "Grant was a U.S. Army officer in the war.", "Grant fought in the Mexican War, including at Monterrey and Mexico City.", "The memoirs were written long after annexation in 1845."]),
        mcq("t53-m08", "t53-s2", "moderate", "Comparison",
          "Which group in Congress most closely shared Grant's criticism of the war?",
          ["Whigs such as Lincoln, who questioned Polk's reasons for war", "Southern Democrats who saw the new land as a gain for slavery", "Texans who wanted the Rio Grande as their boundary", "Members of Polk's cabinet who helped plan the war"],
          ["Correct. Whigs, including Representative Abraham Lincoln, whose Spot Resolutions of 1847 challenged Polk's claim that Mexico shed American blood on American soil, criticized the war.", "Many Southern Democrats supported the war and welcomed new territory.", "Texans claimed the Rio Grande as their boundary and supported the war.", "Polk's cabinet backed the war he led."]),
        { id: "t53-q1a", skill: "u5", type: "fr", set: "t53-s3", part: "SAQ 2", sub: "a", topic: "5.3",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Describe ONE promise that the United States made to Mexico in Article XI of the treaty.",
          earns: "Describes a promise from the excerpt, such as restraining incursions by Native peoples into Mexico by force, or punishing them and exacting satisfaction when they could not be prevented.",
          yes: ["The United States promised to forcibly restrain Native raids into Mexico from the land it gained.", "The United States promised to punish raiders and to see that satisfaction was made when raids could not be prevented."],
          no: ["The United States gained land (not a promise in the article).", "The United States promised to pay $15 million (a different article)."],
          example: "In Article XI the United States promised to use force to stop Native peoples in the territory it gained from raiding into Mexico, and to punish raids that could not be prevented.",
          notExample: "The treaty ended the war." },
        { id: "t53-q1b", skill: "u5", type: "fr", set: "t53-s3", part: "SAQ 2", sub: "b", topic: "5.3",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE reason that the United States found it difficult to keep the promise in Article XI.",
          earns: "Explains a reason, such as the small army spread across a huge area, the strength and mobility of Native nations such as the Apache and Comanche, or the movement of settlers into the Southwest.",
          yes: ["The army was small and had to cover a huge area, and Native nations such as the Comanche and Apache were mobile and powerful.", "Americans moving west and gold seekers entering the Southwest brought more conflict, and the government had few troops to enforce the promise."],
          no: ["The war had ended (a fact that does not explain the difficulty).", "The treaty was too long (not a reason)."],
          example: "The United States gained a huge area that was home to powerful, mobile Native nations such as the Comanche and Apache. The army was small and spread thin, so it could not stop raids across the long border.",
          notExample: "The United States did not want to keep its promises." },
        { id: "t53-q1c", skill: "u5", type: "fr", set: "t53-s3", part: "SAQ 2", sub: "c", topic: "5.3",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that the new territory gained from Mexico in 1848 affected Native peoples of the West in the years from 1848 to 1877.",
          earns: "Explains an effect, such as more settlers and miners entering Native lands, the building of forts, treaties and reservations, or wars with Native nations.",
          yes: ["After the Gold Rush and the growth of California, more settlers and miners entered Native lands, which led to violence and the loss of land.", "The government built forts and made treaties that pushed Native nations onto reservations as settlers moved across the Southwest and the Plains."],
          no: ["Native peoples lived in the West (not an effect).", "Native peoples became citizens right away (not accurate for these years)."],
          example: "After 1848 settlers and miners poured into California and the Southwest, taking land that Native peoples used. The army built forts and the government made treaties that pushed Native nations onto smaller reservations.",
          notExample: "Native Americans had a hard time." },
      ] },
  ],
};
