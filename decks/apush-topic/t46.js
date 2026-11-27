// AP U.S. History, Unit 4 topic quiz 4.6: Market Revolution: Society and Culture.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic: "4.6", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t46-s1": {
    id: "t46-s1", name: "Separate spheres", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "As work moved out of the household and into shops, mills, and offices, many middle-class families came to divide life into two spheres. Men were expected to earn wages in the world of business and politics, while women were expected to guard the moral life of the home and raise children. Magazines and advice books praised piety, purity, and domesticity as women's special strengths. Women also used these ideas to justify new public roles: they formed benevolent societies, taught school, and joined reform movements, arguing that their moral influence belonged beyond the home." },
      PRACTICE,
    ] }],
  },
  "t46-s2": {
    id: "t46-s2", name: "Immigration in the 1840s and 1850s", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the 1840s and 1850s, immigration to the United States rose sharply. A potato blight in Ireland, beginning in 1845, drove hundreds of thousands of Irish Catholics across the Atlantic, and political upheaval and poor harvests sent many Germans as well. Most settled in Northern port cities such as Boston and New York or along canals and railroads, where they took low-paid jobs. Many native-born Protestants feared that the Catholic newcomers would take jobs, raise taxes, and owe loyalty to the Pope. Anti-Catholic prejudice soon turned into organized political action." },
      PRACTICE,
    ] }],
  },
  "t46-s3": {
    id: "t46-s3", name: "Workers organize", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the 1820s and 1830s, skilled workers in cities such as Philadelphia and New York formed trade societies and workingmen's associations. They complained that employers who hired cheaper, less skilled labor and sold goods in distant markets were lowering wages and breaking the old bond between master and journeyman. Workers struck for higher pay and a shorter day, but courts often treated unions as criminal conspiracies. In Commonwealth v. Hunt (1842), the Massachusetts Supreme Judicial Court ruled that workers could organize and strike for lawful goals." },
      PRACTICE,
    ] }],
  },
  "t46-s4": {
    id: "t46-s4", name: "Shakers at worship, about 1830", label: "Image", intro: "Use the image below to answer all parts of the question that follows.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u4-shakers-mode-of-worship.jpg", alt: "A lithograph of a plain meeting room with tall windows. On the left, a long row of women in white caps and long white dresses face to the right. On the right, a row of men in shirtsleeves and vests face them. Both groups step forward with hands held out in front of them in a shuffling dance; the men and women stay apart. A few outside visitors watch from the lower left corner, one a woman in a bonnet, and a man's top hat rests on a bench at right.", caption: "A print from about 1830 of Shaker worship at their community near New Lebanon, New York. The Shakers lived in celibate, communal villages and worshiped through song and dance.", credit: "Library of Congress, Prints and Photographs Division, LC-DIG-pga-12720", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/00650589/" },
      { cite: "Unknown lithographer, \"Shakers near Lebanon state of N. York, their mode of worship,\" about 1830. Library of Congress.", url: "https://www.loc.gov/item/00650589/", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t46", name: "Topic 4.6 Quiz: Market Revolution: Society and Culture", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t46-m01", "t46-s1", "easy", null,
          "Which statement best expresses the main idea of the passage?",
          ["Economic change led to new roles for middle-class men and women", "Women won equal pay and equal political rights in the early 1800s", "Most American women worked in textile mills rather than at home", "Religion lost most of its influence over family and home life"],
          ["Correct. The passage links the move of work out of the home to a division between men's work for wages and women's care of the home.", "The passage describes women's moral influence and does not say they won equal pay or votes.", "The passage is about the middle class, and it does not say most women worked in mills.", "The passage says women's moral and religious role grew in importance."]),
        mcq("t46-m02", "t46-s1", "moderate", "Causation",
          "Which development most directly led to the idea of separate spheres?",
          ["The move of work out of the home to mills and offices", "The growth of plantation slavery in the Deep South", "The granting of the vote to women in several Northern states", "The end of religious revivals in the Northeast"],
          ["Correct. As the market revolution moved paid work outside the home, middle-class families came to see business as men's sphere and home as women's.", "Plantation slavery expanded in the South and did not shape this middle-class ideal.", "Women did not win the vote in several states in this period.", "Revivals continued during the Second Great Awakening and supported the idea of women's moral role."]),
        mcq("t46-m03", "t46-s1", "moderate", null,
          "Which group of women would have found it hardest to follow the ideal described in the passage?",
          ["Mill workers and domestic servants who needed wages", "Wives of successful Northern merchants and bankers", "Wives of Northern lawyers, doctors, and ministers", "Daughters of middle-class families in Boston and New York"],
          ["Correct. Women from poor and working families could not stay at home, because their wages were needed, so the ideal fit the middle class far better.", "Merchants' wives had enough income to run a home without paid work.", "The wives of lawyers and ministers belonged to the middle-class families the passage describes.", "Daughters of middle-class families were the group the ideal was written for."]),
        mcq("t46-m04", "t46-s2", "easy", "Causation",
          "Which event most directly caused the rise in Irish immigration described in the passage?",
          ["The potato blight in Ireland", "The Louisiana Purchase from France", "The Panic of 1819 in the United States", "The Mexican War of 1846 to 1848"],
          ["Correct. The blight that began in 1845 caused a famine in Ireland, and many Irish people left for the United States.", "The Louisiana Purchase of 1803 was long before this migration and had no effect on Ireland.", "The Panic of 1819 was an American economic downturn and did not drive Irish migration.", "The Mexican War of 1846 to 1848 was fought in Mexico and did not drive Irish migration."]),
        mcq("t46-m05", "t46-s2", "moderate", "Causation",
          "Why did few of the new immigrants settle in the South?",
          ["Slavery left fewer jobs and little industry there", "Southern states banned all immigration by 1840", "Southern farmland was too expensive for any newcomer", "Southern ports refused to accept European ships"],
          ["Correct. The Southern economy rested on plantations worked by enslaved people, so free immigrant laborers found fewer jobs than in Northern cities, canals, and mills.", "No Southern state banned immigration in the 1840s.", "Land costs did not stop all immigrants, but jobs in the Northern cities and Midwest were the main draw.", "Southern ports such as New Orleans did receive immigrant ships."]),
        mcq("t46-m06", "t46-s2", "moderate", "Causation",
          "The prejudice described in the passage most directly led to which development of the 1850s?",
          ["The rise of the American (Know-Nothing) Party", "The founding of the Liberty Party against slavery", "The formation of the Anti-Masonic Party against secret societies", "The creation of the Free Soil Party in 1848"],
          ["Correct. The American Party, nicknamed the Know-Nothings, grew in the early 1850s by calling for limits on immigrants and Catholic influence.", "The Liberty Party was founded in 1840 to oppose slavery.", "The Anti-Masonic Party arose around 1828 against secret societies.", "The Free Soil Party was founded in 1848 to oppose the spread of slavery."]),
        mcq("t46-m07", "t46-s3", "easy", "Causation",
          "According to the passage, why did skilled workers form trade societies?",
          ["Cheaper labor and distant markets were lowering their wages", "Employers were raising wages faster than prices rose", "Factories had stopped using machines and returned to hand work", "The federal government required skilled workers to join societies"],
          ["Correct. The passage says workers feared that cheaper, less skilled labor and sales in distant markets were lowering their wages.", "The passage says wages were falling, not rising.", "The passage does not say that factories stopped using machines.", "Workers organized on their own, and the passage does not mention a federal requirement."]),
        mcq("t46-m08", "t46-s3", "difficult", null,
          "What was the significance of Commonwealth v. Hunt (1842)?",
          ["It said workers could lawfully organize and strike", "It banned all strikes by workers across Massachusetts", "It created a ten-hour workday for all Massachusetts workers", "It created a national board to settle labor disputes"],
          ["Correct. Chief Justice Lemuel Shaw's opinion rejected the idea that a union was a criminal conspiracy, which made it easier for workers to organize.", "The ruling did the opposite and protected the right to strike for lawful goals.", "The Court did not set work hours, and the ten-hour day came later by state and federal laws.", "A national labor board, the National Labor Relations Board, was created in 1935."]),
        { id: "t46-q1a", skill: "u4", type: "fr", set: "t46-s4", part: "SAQ 1", sub: "a", topic: "4.6",
          lead: "Use the image below to answer all parts of the question that follows.",
          prompt: "Identify ONE feature of Shaker worship or community life that is shown in or described by the image.",
          earns: "Identifies a feature, such as worship through dance and song, separate lines of men and women, or celibate communal living.",
          yes: ["The Shakers worshiped through a group dance in which men and women stayed in separate rows.", "The Shakers lived in communal villages and did not marry, as the caption says."],
          no: ["The people are in a room (does not identify a Shaker feature).", "The Shakers were Puritans (inaccurate)."],
          example: "The image shows the Shakers worshiping by dancing in two separate lines, one of women and one of men, which shows their practice of worship through movement and their separation of the sexes.",
          notExample: "Some visitors are watching the people dance." },
        { id: "t46-q1b", skill: "u4", type: "fr", set: "t46-s4", part: "SAQ 1", sub: "b", topic: "4.6",
          lead: "Use the image below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that the religious revivals of the early 1800s contributed to the growth of communities like this one.",
          earns: "Explains a connection between the Second Great Awakening and utopian or communal sects, such as new interest in religious experiment or the belief that people could perfect themselves and society.",
          yes: ["The Second Great Awakening stirred interest in religion and led many people to try new forms of worship, and the Shakers gained members in the early 1800s as a result.", "Revival preaching taught that people could take charge of their own salvation and perfect their lives, which encouraged communities built around a strict religious way of life."],
          no: ["People were religious (too general).", "The Shakers disliked revivals (inaccurate and not an explanation)."],
          example: "The Second Great Awakening spread the belief that people could work toward spiritual perfection. This made many Americans open to sects such as the Shakers, which organized whole villages around worship and a strict way of life.",
          notExample: "The Shakers were a religious group in New York." },
        { id: "t46-q1c", skill: "u4", type: "fr", set: "t46-s4", part: "SAQ 1", sub: "c", topic: "4.6",
          lead: "Use the image below to answer all parts of the question that follows.",
          prompt: "Explain ONE other way that Americans responded to rapid economic and social change by forming utopian communities or reform movements between 1820 and 1848.",
          earns: "Names a specific utopian community or reform movement from 1820 to 1848 and explains how it responded to economic or social change.",
          yes: ["Robert Owen's community at New Harmony, Indiana, in 1825 tried to replace competition with shared work and property, in response to the inequality of the new market economy.", "Brook Farm, founded in 1841, tried to combine manual work with study and shared living, as a reaction to the competition of the market economy.", "Temperance societies tried to reduce drinking, which many reformers saw as a source of poverty and family trouble in a changing society."],
          no: ["Some Americans wanted change (too general).", "The Pilgrims came to Plymouth for religious freedom (outside the dates)."],
          example: "Brook Farm, a community near Boston begun in 1841, asked members to share labor and learning. Its founders believed that the competition of the market economy hurt people, and they hoped a cooperative village would be a better way to live.",
          notExample: "Many people lived in communities in the 1830s." },
      ] },
  ],
};
