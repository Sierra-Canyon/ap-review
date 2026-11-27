// AP U.S. History, Unit 4 topic quiz 4.14: Causation in the Period.
import { maps } from "../apush/maps.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, topic, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic, difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, topic, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u4", type: "fr", set, part, sub: "abc"[i], topic, lead, ...p }));

export const sets = {
  "t414-s1": {
    id: "t414-s1", name: "The election of 1848", label: "Map", intro: "Use the map below to answer the questions that follow.",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f4b-election1848"], caption: "Electoral votes by state in the presidential election of 1848 (present-day state lines shown; Virginia then included present-day West Virginia, which is shaded with it; Texas is shaded as a whole although its 1848 boundaries differed; territories are not shaded). Martin Van Buren, the Free Soil candidate, won no electoral votes." },
      { cite: "Map drawn for this review from Natural Earth land outlines and U.S. Census Bureau state boundaries (public domain). Results checked against the American Presidency Project, \"Election of 1848\" and the National Archives, Electoral College results, 1848.", kind: "map" },
    ] }],
  },
  "t414-s2": {
    id: "t414-s2", name: "The Specie Circular, 1836", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In consequence of complaints which have been made of frauds, speculations, and monopolies in the purchase of the public lands, and the aid which is said to be given to effect these objects by excessive bank credits and dangerous, if not partial, facilities through bank drafts and bank deposits, ... the President of the United States has given directions, and you are hereby instructed, after the 15th day of August next, to receive in payment of the public lands nothing except what is directed by the existing laws, viz, gold and silver, ..." },
      { cite: "Levi Woodbury, Secretary of the Treasury, Circular from the Secretary of the Treasury to Receivers of Public Money and to the Deposit Banks (the Specie Circular), July 11, 1836. The American Presidency Project, University of California, Santa Barbara.", url: "https://www.presidency.ucsb.edu/documents/circular-from-the-secretary-the-treasury-receivers-public-money-and-the-deposit-banks", kind: "primary" },
    ] }],
  },
  "t414-s3": {
    id: "t414-s3", name: "The formation of the Whig Party", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the 1830s opponents of Andrew Jackson joined to form the Whig Party. The Whigs included National Republicans who favored Henry Clay's American System, Southern supporters of states' rights who feared Jackson's use of force against nullification, and Anti-Masons from New York who had already held a national nominating convention. They shared a charge that Jackson acted like a king by vetoing bills and removing deposits from the Second Bank of the United States. The name Whig recalled the British and American opponents of royal power." },
      PRACTICE,
    ] }],
  },
  "t414-s4": {
    id: "t414-s4", name: "Why were the Cherokee and other nations removed?", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The removal of the Southeastern Native nations in the 1830s, in this interpretation, was driven mainly by land hunger and the cotton economy. After the invention of the cotton gin, white settlers and planters in Georgia, Alabama, and Mississippi wanted the fertile lands held by the Cherokee, Creek, Choctaw, and Chickasaw. The discovery of gold in Georgia in 1829 added to the pressure. State governments extended their laws over Native land, and the federal government supported them. Historians who take this view stress the economic interests of settlers and speculators." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The removal of the Southeastern Native nations in the 1830s, in this interpretation, was driven mainly by ideas about race and national power. Many white Americans believed that Native peoples were inferior and could not live beside a growing republic, and Andrew Jackson presented removal as the only way to keep Native nations from being destroyed. Leaders also wanted secure borders and a unified nation under federal control, free of independent Native governments inside state lines. Historians who take this view stress the role of racial ideology and political aims." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t414", name: "Topic 4.14 Quiz: Causation in the Period", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t414-m01", "t414-s1", "4.14", "easy", null,
          "Which statement is supported by the map?",
          ["Each major candidate won states in both the North and the South", "Zachary Taylor won every state in which slavery was legal", "Lewis Cass won every state that had abolished slavery", "Martin Van Buren won New York's electoral votes"],
          ["Correct. Taylor won Northern states such as New York and Pennsylvania and Southern states such as Georgia and Louisiana, while Cass won Northern states such as Ohio and Southern states such as Virginia and Alabama.", "Cass won Virginia, South Carolina, Alabama, Mississippi, Arkansas, and Texas, which were slave states.", "Taylor won New York, Pennsylvania, Massachusetts, and other free states.", "The caption says Van Buren won no electoral votes, and Taylor carried New York."]),
        mcq("t414-m02", "t414-s1", "4.14", "moderate", "Causation",
          "Which development most directly led to the Free Soil candidacy of Martin Van Buren in 1848?",
          ["The debate over banning slavery in land taken from Mexico", "Jackson's removal of federal deposits from the Second Bank", "The Missouri Compromise of 1820", "The Nullification Crisis of 1832 and 1833"],
          ["Correct. Northern opponents of slavery's expansion formed the Free Soil Party in 1848, after the Wilmot Proviso of 1846 set off a fight over slavery in the Mexican Cession.", "The removal of the deposits in 1833 concerned banking and not the territories.", "The Missouri Compromise of 1820 was an earlier settlement, and the party arose from the new territory taken from Mexico.", "The Nullification Crisis concerned the tariff and states' rights, not the territories."]),
        mcq("t414-m03", "t414-s1", "4.14", "difficult", "Causation",
          "Why did the Whig Party nominate Zachary Taylor, a slaveholder and war hero, in 1848?",
          ["He could appeal to voters in both sections and avoided the slavery question", "He had led the effort to pass the Wilmot Proviso in the House of Representatives", "He had a long record in Congress as a defender of the tariff", "He had pledged to join the Free Soil Party after the election"],
          ["Correct. Taylor was a hero of the Mexican War with no strong party record, and Whig leaders hoped he could hold Northern and Southern votes while the party avoided taking a stand on slavery in the territories.", "Taylor was a general and had never served in Congress, and the Wilmot Proviso was introduced by David Wilmot, a Democrat.", "Taylor had no record in Congress on the tariff because he had never served there.", "Taylor ran as a Whig and had no ties to the Free Soil Party."]),
        mcq("t414-m04", "t414-s2", "4.14", "easy", null,
          "According to the excerpt, what would the circular require after August 15?",
          ["Payment for public land in gold or silver", "Payment for public land in bank notes", "Free grants of public land to settlers", "A ban on all sales of public land"],
          ["Correct. The circular instructs land officers to accept only what existing law directed, gold and silver, in payment for public land.", "The circular's purpose was to stop payment in bank paper, which it blames for abuses.", "The circular does not provide free land, and free land was not granted until the Homestead Act of 1862.", "The circular changes the form of payment and does not end sales."]),
        mcq("t414-m05", "t414-s2", "4.14", "moderate", "Causation",
          "Which condition most directly led to the circular?",
          ["Speculators buying public land with credit and paper money from banks", "Falling cotton prices that left Southern planters unable to pay their debts", "A shortage of land that caused settlers to leave the West", "A federal budget deficit that required new revenue from land sales"],
          ["Correct. Land sales boomed in the mid-1830s as speculators borrowed from state banks and bought land with paper notes, and Jackson's government tried to curb it by requiring hard money.", "Cotton prices fell in 1837 and after, so they were an effect of the panic and not a cause of the circular.", "Land was plentiful, and sales soared in the mid-1830s.", "The federal government had a large surplus in the 1830s, partly from land sales, and it paid off the national debt in 1835."]),
        mcq("t414-m06", "t414-s2", "4.14", "difficult", "Causation",
          "Which was a long-term effect of the circular?",
          ["It weakened confidence in bank notes and helped bring on the Panic of 1837", "It ended federal sales of public land in the western states", "It restored the charter of the Second Bank of the United States", "It lowered tariff rates so that Eastern banks could resume specie payments soon"],
          ["Correct. The demand for gold and silver drained specie from Eastern banks to the West, and banks soon suspended payments in May 1837, which was part of the Panic of 1837.", "Land sales continued, and they fell in the depression that followed.", "The Second Bank's federal charter ended in 1836, and it was not restored.", "The circular did not change tariff rates, which were set by Congress."]),
        mcq("t414-m07", "t414-s3", "4.14", "moderate", "Causation",
          "Which statement best explains why the Whig Party formed?",
          ["Groups with different goals united in opposition to Jackson's use of power", "Supporters of Jackson wanted to restore the caucus system of nominating candidates", "Federalists revived their old party to take control of Congress", "Southern planters wanted to end Northern control of Congress"],
          ["Correct. The passage says National Republicans, Southern states' rights supporters, and Anti-Masons joined together over a shared charge that Jackson acted like a king.", "Jackson's supporters formed the Democratic Party and used nominating conventions.", "The Federalist Party had faded after the Hartford Convention, and the Whigs were a new coalition.", "The passage does not describe the Whigs as Southern planters seeking control of Congress."]),
        mcq("t414-m08", "t414-s3", "4.14", "difficult", "Continuity and Change",
          "Which earlier group, mentioned in the passage, introduced a method that the major parties later adopted?",
          ["The Anti-Masons, who held a national nominating convention", "The National Republicans, who used a congressional caucus", "The Federalists, who held the Hartford Convention", "The Nullifiers, who called a state convention in South Carolina"],
          ["Correct. The Anti-Masonic Party held the first national nominating convention in 1831, and the Democrats and Whigs soon used conventions too.", "The caucus was the older method that the National Republicans had used, and conventions replaced it.", "The Hartford Convention of 1814 was a meeting of New England Federalists to discuss grievances, not a nominating convention.", "The South Carolina convention of 1832 nullified the tariffs and did not nominate candidates."]),
        ...saq("t414-q1", "t414-s4", "SAQ 1", "4.14", "Use the passages below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE major difference between the explanation of Indian removal in Passage 1 and the explanation in Passage 2.",
            earns: "Describes a difference: Passage 1 stresses economic causes (land, cotton, gold), and Passage 2 stresses racial ideas and national political aims.",
            yes: ["Passage 1 says removal was driven by settlers' desire for land and cotton, while Passage 2 says it was driven by racial ideas and national power.", "Passage 1 stresses economic interests, while Passage 2 stresses ideology and political goals."],
            no: ["Both passages are about the Southeast (a similarity).", "Passage 1 mentions gold (names a detail without a contrast)."],
            example: "Passage 1 argues that removal came mainly from the wish of settlers and planters for fertile land and gold. Passage 2 argues that it came mainly from white beliefs in racial inferiority and from leaders' political goals.",
            notExample: "The passages explain removal." },
          { prompt: "Explain ONE piece of evidence from 1800 to 1848, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
            earns: "Names specific economic evidence linking removal to land and cotton and explains how it supports Passage 1.",
            yes: ["Cotton planting spread across the Deep South in the 1820s and 1830s, which raised the value of Native land in Georgia, Alabama, and Mississippi.", "Georgia held a land lottery for Cherokee land in 1832, which shows that white settlers expected to take the land as soon as it was open.", "The Treaty of Dancing Rabbit Creek of 1830 gave Choctaw land in Mississippi to the United States and opened it to white settlement."],
            no: ["Settlers wanted land (restates the passage).", "Jackson was a slaveholder (not evidence about land)."],
            example: "In 1832 Georgia held a lottery to distribute Cherokee land to white settlers even before the Cherokee had left. That shows the removal was tied to the demand for land and supports Passage 1.",
            notExample: "People wanted money." },
          { prompt: "Explain ONE piece of evidence from 1800 to 1848, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
            earns: "Names specific evidence of racial ideas or political aims behind removal and explains how it supports Passage 2.",
            yes: ["In his 1830 message to Congress, Jackson said Native peoples should move west and could not live beside white settlements, which shows the belief that they could not coexist with the republic.", "The federal government refused to enforce the Supreme Court's decision in Worcester v. Georgia (1832), which shows a political aim of denying Native governments independent standing.", "Supporters of removal argued that Native peoples were savages unfit for citizenship, which reflects racial thinking."],
            no: ["The Cherokee lost their land (an outcome, not evidence for the claim).", "Jackson wanted land for cotton (supports Passage 1)."],
            example: "Jackson's 1830 message to Congress said that Native nations should move west of the Mississippi because they could not survive beside white settlements. This shows ideas about race and national power as a cause of removal, as Passage 2 argues.",
            notExample: "The Cherokee were removed on the Trail of Tears." },
        ]),
      ] },
  ],
};
