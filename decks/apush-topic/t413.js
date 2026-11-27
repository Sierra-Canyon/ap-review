// AP U.S. History, Unit 4 topic quiz 4.13: The Society of the South in the Early Republic.
import { lines } from "../../plot.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, topic, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic, difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, topic, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u4", type: "fr", set, part, sub: "abc"[i], topic, lead, ...p }));

const yrs = ["1800", "1810", "1820", "1830", "1840", "1850", "1860"];
const crop = [73, 178, 335, 732, 1348, 2136, 3841];

export const sets = {
  "t413-s1": {
    id: "t413-s1", name: "The cotton crop, 1800 to 1860", label: "Chart", intro: "Use the chart below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: lines({ labels: yrs, series: [{ name: "Cotton crop", values: crop }], y: [0, 4000], step: 1000, yname: "Thousands of bales", right: 24, alt: "Line chart of the United States cotton crop in thousands of 500-pound bales. The crop is 73 in 1800, 178 in 1810, 335 in 1820, 732 in 1830, 1,348 in 1840, 2,136 in 1850, and 3,841 in 1860, rising in every decade and most steeply after 1840." }), caption: "United States cotton crop, 1800 to 1860 (thousands of 500-pound bales, gross weight)" },
      { table: { head: ["Year", "Thousands of bales"], rows: [["1800", "73"], ["1810", "178"], ["1820", "335"], ["1830", "732"], ["1840", "1,348"], ["1850", "2,136"], ["1860", "3,841"]] } },
      { cite: "National Bureau of Economic Research, NBER Macrohistory Database, \"Cotton Crop for United States\" (series A01028USA558NNBR), annual, via FRED, Federal Reserve Bank of St. Louis.", url: "https://fred.stlouisfed.org/data/A01028USA558NNBR", kind: "data" },
    ] }],
  },
  "t413-s2": {
    id: "t413-s2", name: "White Southern society", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "By 1860 only about one in four white Southern families owned enslaved people, and most of those owned fewer than ten. A small group of large planters held much of the region's enslaved labor, land, and wealth, and they dominated state politics. Most white Southerners were yeoman farmers who raised food crops and some cotton on small farms, and below them were poor whites who rented land or worked for wages. From the 1830s, as abolitionism grew, Southern writers and politicians stopped calling slavery a necessary evil and began defending it as a positive good. Historians note that slavery shaped the whole society, including the many white families who did not own slaves." },
      PRACTICE,
    ] }],
  },
  "t413-s3": {
    id: "t413-s3", name: "Was Southern slavery capitalist?", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Planters in the Old South, in this interpretation, lived in a society that was different from the capitalist North. Their relations with enslaved people rested on a claim of personal mastery and paternal duty, and the planter's honor, family, and hospitality mattered as much as profit. Slaveholders defended their system as a society of mutual obligations, set against the wage labor and competition of Northern factories. Historians who take this view argue that the South had a distinct, largely precapitalist culture that clashed with the North." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "Slavery in the Old South, in this interpretation, was a thriving part of the modern capitalist economy. Planters borrowed money, bought and sold enslaved people for profit, and grew cotton for the textile mills of Britain and New England. Banks and merchants in New York and London financed plantations, and enslaved people were bought, sold, and mortgaged as property. Historians who take this view argue that slavery was a driving force of American economic growth, not a relic opposed to it." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t413", name: "Topic 4.13 Quiz: The Society of the South in the Early Republic", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t413-m01", "t413-s1", "4.13", "easy", null,
          "Which conclusion is best supported by the chart?",
          ["The crop grew in every decade shown", "The crop fell during the 1830s and rose again in the 1840s", "The crop stayed nearly level between 1840 and 1860", "The crop reached its largest size in 1850"],
          ["Correct. The crop rose from 73 thousand bales in 1800 to 3,841 thousand in 1860, with each decade higher than the last.", "The crop rose from 732 thousand bales in 1830 to 1,348 thousand in 1840.", "The crop grew from 1,348 thousand bales in 1840 to 3,841 thousand in 1860, which is nearly a threefold increase.", "The crop was 2,136 thousand bales in 1850 and 3,841 thousand in 1860, so 1860 was larger."]),
        mcq("t413-m02", "t413-s1", "4.13", "moderate", "Causation",
          "Which development most directly helps explain the rise in the crop between 1800 and 1820?",
          ["The cotton gin and the demand of British and New England textile mills", "The Embargo Act, which opened new markets for cotton in Europe", "The Missouri Compromise, which banned slavery north of 36°30′", "The Erie Canal, which carried Southern cotton to Northern ports"],
          ["Correct. Eli Whitney's cotton gin of 1793 made short-staple cotton profitable to process, and mills in Britain and New England created demand, so planting spread.", "The Embargo Act of 1807 cut off trade and reduced cotton exports for a time.", "The Missouri Compromise settled where slavery could expand and did not make cotton more profitable.", "The Erie Canal of 1825 served New York and the Great Lakes, not the cotton South."]),
        mcq("t413-m03", "t413-s1", "4.13", "moderate", "Causation",
          "Which government policy of the 1830s most directly opened land for the cotton expansion shown between 1830 and 1840?",
          ["The Indian Removal Act of 1830, which cleared Native nations from the Southeast", "The Homestead Act of 1862, which gave free land to settlers in the Great Plains and West", "The Land Ordinance of 1785, which surveyed the Northwest Territory", "The Kansas-Nebraska Act of 1854, which organized new territories"],
          ["Correct. The removal of the Cherokee, Creek, Choctaw, Chickasaw, and Seminole opened millions of acres in Georgia, Alabama, Mississippi, and Florida to white settlers and cotton planters.", "The Homestead Act of 1862 came after the period on the chart.", "The Land Ordinance of 1785 surveyed land north of the Ohio River and did not open the cotton South.", "The Kansas-Nebraska Act of 1854 applied to the Great Plains and came after the period."]),
        mcq("t413-m04", "t413-s1", "4.13", "difficult", "Causation",
          "Which long-term effect of the growth shown on the chart is most accurate?",
          ["A Southern economy tied closely to cotton exports and slave labor", "A Southern economy with more factories than the North by 1860", "A decline in the political power of slaveholders by 1850", "A growth in the share of white Southern families owning many slaves"],
          ["Correct. Cotton made up more than half of American exports by the 1850s, and Southern wealth, credit, and politics were closely bound to slave-grown cotton and to enslaved labor.", "The North had far more factories and railroads than the South in 1860.", "Slaveholders held strong political power through 1860, including influence in Congress and the Supreme Court.", "Most white Southern families owned no enslaved people, and the share of slaveholders did not grow."]),
        mcq("t413-m05", "t413-s2", "4.13", "easy", null,
          "Which statement best summarizes the passage?",
          ["Slavery shaped Southern society, though most white families owned no slaves", "Slavery had little effect on white Southerners who did not own enslaved people", "Most white Southern families owned large numbers of enslaved people", "Large planters had little influence on politics in the South"],
          ["Correct. The passage says only about one in four white families owned enslaved people, yet slavery shaped the whole society.", "The passage says slavery shaped the whole society, including families who did not own slaves.", "The passage says most owners held fewer than ten, and most families owned none.", "The passage says large planters dominated state politics."]),
        mcq("t413-m06", "t413-s2", "4.13", "moderate", null,
          "According to the passage, which group made up most white Southerners?",
          ["Yeoman farmers who owned few or no enslaved people", "Large planters who held many enslaved people", "Urban merchants who traded cotton with Europe and the North", "Poor whites who owned small shops"],
          ["Correct. The passage says most white Southerners were yeoman farmers raising food crops and some cotton on small farms.", "The passage says large planters were a small group.", "The passage does not describe urban merchants as most white Southerners.", "The passage says poor whites rented land or worked for wages and were below the yeomen."]),
        mcq("t413-m07", "t413-s2", "4.13", "difficult", "Causation",
          "The shift from calling slavery a necessary evil to calling it a positive good was most directly a response to",
          ["the rise of immediate abolitionism in the 1830s", "the end of the Atlantic slave trade in 1808", "the Compromise of 1850 and the Fugitive Slave Act", "the Mexican War and the Wilmot Proviso"],
          ["Correct. Garrison's Liberator began in 1831, Nat Turner's revolt came the same year, and Southern leaders such as Calhoun answered abolitionist attacks by defending slavery as beneficial.", "The end of the Atlantic slave trade in 1808 did not lead to a defense of slavery as a positive good.", "The Compromise of 1850 came after the shift, which began in the 1830s.", "The Wilmot Proviso was proposed in 1846, well after the shift began."]),
        mcq("t413-m08", "t413-s2", "4.13", "difficult", "Causation",
          "Which statement best explains why many yeoman farmers supported slavery even though they owned few or no enslaved people?",
          ["They hoped to become slaveholders and gained status from the racial order", "They earned most of their income as wage workers on the large plantations of their neighbors", "They controlled the state legislatures and wrote most of the slave codes themselves", "They sold most of their cotton crops directly to buyers in Europe and Britain"],
          ["Correct. Many yeomen hoped to rise into the slaveholding class and benefited from the racial order, which gave poor whites status above enslaved people.", "Most yeomen worked their own land and did not depend on planters for wages.", "Planters, not yeomen, dominated the legislatures.", "Cotton planters, not most yeomen, sold large crops to Europe through merchants."]),
        ...saq("t413-q1", "t413-s3", "SAQ 1", "4.13", "Use the passages below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE major difference between the interpretation of Southern slavery in Passage 1 and the interpretation in Passage 2.",
            earns: "Describes a difference: Passage 1 says the South was a distinct, largely precapitalist society, and Passage 2 says slavery was part of modern capitalism.",
            yes: ["Passage 1 says Southern planters lived in a paternalistic society unlike the capitalist North, while Passage 2 says slavery was part of the capitalist economy.", "Passage 1 stresses honor and personal obligation, while Passage 2 stresses profit, credit, and markets."],
            no: ["Both passages discuss planters (a similarity).", "Passage 2 is about cotton (names a topic without a contrast)."],
            example: "Passage 1 argues that the Old South was a precapitalist society built on personal mastery and honor. Passage 2 argues that slavery was a driving force of modern capitalism, tied to banks, credit, and cotton mills.",
            notExample: "Passage 1 and Passage 2 describe the South." },
          { prompt: "Explain ONE piece of evidence from 1800 to 1848, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
            earns: "Names specific evidence that Southern society rested on honor, paternalism, or a distinct culture and explains how it supports Passage 1.",
            yes: ["Southern writers defended slavery in the 1830s as a positive good that bound masters and slaves in a relationship of mutual duty, unlike Northern wage labor.", "Southern planters were drawn to ideals of honor, such as dueling, that did not belong to Northern commercial culture.", "Southern states relied more on farming and less on factories and cities than the North did, which shows a distinct economy."],
            no: ["The South had slavery (too general).", "The South seceded in 1861 (outside the period)."],
            example: "In the 1830s, Southerners such as Calhoun defended slavery as a positive good that created obligations between master and slave. Comparing it favorably with Northern wage labor supports Passage 1's claim that planters saw their society as different from capitalism.",
            notExample: "Southerners owned enslaved people." },
          { prompt: "Explain ONE piece of evidence from 1800 to 1848, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
            earns: "Names specific evidence linking slavery to markets, credit, or industry and explains how it supports Passage 2.",
            yes: ["The cotton gin and the cotton boom made enslaved labor central to raw cotton that fed textile mills in Britain and New England.", "The internal slave trade of the early 1800s turned enslaved people into goods bought and sold in markets across states.", "Northern shippers, merchants, and bankers in New York handled the cotton trade, which tied Northern profit to slavery."],
            no: ["Planters grew rich (too general).", "Slaves worked on plantations (does not show a link to markets)."],
            example: "The cotton boom made raw cotton the country's leading export by the 1830s, and mills in Lowell and Britain bought it. That shows enslaved labor was part of a market economy, which supports Passage 2.",
            notExample: "The South made money." },
        ]),
      ] },
  ],
};
