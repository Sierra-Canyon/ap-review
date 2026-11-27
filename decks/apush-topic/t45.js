// AP U.S. History, Unit 4 topic quiz 4.5: Market Revolution: Industrialization.
import { bars } from "../../plot.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic: "4.5", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

const RAIL_YEARS = ["1835", "1836", "1837", "1838", "1839", "1840", "1841", "1842", "1843", "1844", "1845", "1846", "1847", "1848", "1849", "1850"];
const RAIL_MILES = [465, 175, 224, 416, 389, 516, 717, 491, 159, 192, 256, 297, 668, 398, 1369, 1656];

export const sets = {
  "t45-s1": {
    id: "t45-s1", name: "The Times, 1837", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u4-the-times-1837.jpg", alt: "A crowded street scene of hard times. A flag reads \"July 4th 1837, 61st Anniversary of our Independence.\" The Custom House sign says \"All Bonds must be paid in Specie,\" and the Mechanics Bank sign says \"No Specie payments made here,\" while a crowd presses at the bank door. In front, a ragged woman and child beg, a barefoot sailor and idle workmen stand by posters offering \"Monky to loan\" at high interest, and a drunk man lies in the gutter outside a liquor store and a pawnshop. A barrel marked \"Flour $12 per bbl\" stands at right. In the sky, Jackson's hat and spectacles glow with the word \"Glory.\"", caption: "An anti-Jackson cartoon by Edward Williams Clay, published in New York in July 1837 during the Panic of 1837.", credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ds-04507", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2008661304/" },
      { cite: "Edward Williams Clay, artist, \"The times,\" New York: Henry R. Robinson, 1837. Library of Congress.", url: "https://www.loc.gov/item/2008661304/", kind: "primary" },
    ] }],
  },
  "t45-s2": {
    id: "t45-s2", name: "Factories in the Northeast", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Between 1800 and 1840, factories changed how goods were made in the Northeast. Samuel Slater built a water-powered spinning mill in Rhode Island in the 1790s, and in 1813 the Boston Manufacturing Company at Waltham combined spinning and weaving under one roof. Later, mills at Lowell, Massachusetts, hired young farm women and housed them in company boardinghouses. Factory owners bought most of their raw cotton from the South, where enslaved people grew the crop. Manufacturers also gained when the embargo and then the War of 1812 made British goods hard to get, and they gained again from the tariffs that followed." },
      PRACTICE,
    ] }],
  },
  "t45-s3": {
    id: "t45-s3", name: "The Erie Canal", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The Erie Canal opened in 1825 and linked Lake Erie at Buffalo to the Hudson River and New York City. Hauling a ton of freight from Buffalo to New York had cost about $100 by wagon, and by canal it cost under $10. Farmers in the Great Lakes region began to ship grain east instead of floating it down the Mississippi River to New Orleans, and New York City grew into the nation's busiest port. Other states copied New York with canal projects of their own, and many were paid for with money borrowed by state governments." },
      PRACTICE,
    ] }],
  },
  "t45-s4": {
    id: "t45-s4", name: "Railroad miles built each year, 1835 to 1850", label: "Chart", intro: "Use the chart below to answer all parts of the question that follows.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: RAIL_YEARS, values: RAIL_MILES, y: [0, 1800], step: 300, yname: "Miles of railroad added", width: 680,
          alt: "Bar chart of miles of railroad added in the United States each year: 1835, 465; 1836, 175; 1837, 224; 1838, 416; 1839, 389; 1840, 516; 1841, 717; 1842, 491; 1843, 159; 1844, 192; 1845, 256; 1846, 297; 1847, 668; 1848, 398; 1849, 1,369; 1850, 1,656." }),
        caption: "Miles of railroad added in the United States each year, 1835 to 1850." },
      { table: { head: ["Year", "Miles added", "Year", "Miles added"], rows: [
        ["1835", "465", "1843", "159"], ["1836", "175", "1844", "192"], ["1837", "224", "1845", "256"], ["1838", "416", "1846", "297"],
        ["1839", "389", "1847", "668"], ["1840", "516", "1848", "398"], ["1841", "717", "1849", "1,369"], ["1842", "491", "1850", "1,656"],
      ] } },
      { cite: "National Bureau of Economic Research, NBER Macrohistory Database, \"Increases in Railroad Mileage for United States,\" annual, in miles, via FRED, Federal Reserve Bank of St. Louis.", url: "https://fred.stlouisfed.org/data/A02082USA374NNBR", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t45", name: "Topic 4.5 Quiz: Market Revolution: Industrialization", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t45-m01", "t45-s1", "moderate", null,
          "The signs about \"Specie\" in the cartoon most directly criticize which Jacksonian policy?",
          ["The demand for gold and silver in payment for public land", "The protective tariff first passed in 1828", "The creation of a new national bank in 1836 to replace the old one", "Federal spending on canals, roads, and harbors"],
          ["Correct. Jackson's Specie Circular of 1836 required gold or silver for public land, and critics blamed it and his war on the national bank for bank failures and the Panic of 1837.", "The Tariff of 1828 was passed before Jackson took office and concerned import duties.", "Jackson's opponents had lost the fight over the Second Bank, and no new national bank was chartered in 1836.", "Jackson vetoed the Maysville Road bill in 1830 and was known for limiting federal spending on local roads."]),
        mcq("t45-m02", "t45-s1", "easy", "Sourcing",
          "The cartoonist's point of view is best described as that of",
          ["a Whig critic who blames Jackson for hard times", "a Jackson supporter who praises the end of the national bank", "a banker who defends the state banks", "a Southern planter who defends cotton exports"],
          ["Correct. Clay, a Whig cartoonist, shows suffering in the city and Jackson's hat glowing with \"Glory\" in the sky, which mocks Jackson for the Panic of 1837.", "A supporter would not show the hardship as the result of Jackson's choices or mock his \"Glory.\"", "The cartoon shows bank doors closed and no specie payments, which does not defend the banks.", "The cartoon is set in a Northern city street and has nothing about cotton or the South."]),
        mcq("t45-m03", "t45-s1", "difficult", "Causation",
          "Which broader context best explains the hardship shown in the cartoon?",
          ["A boom built on easy credit and land speculation collapsed", "A loss of overseas markets for cotton after the Embargo of 1807", "Heavy federal spending on the Mexican War and its debts", "A shortage of public land for sale to Western settlers"],
          ["Correct. In the mid-1830s state banks lent freely and speculators bought public land, and when credit tightened in 1837 banks failed and workers lost jobs, a swing common in the market economy.", "The Embargo of 1807 was thirty years earlier and has no link to the scene of 1837.", "The Mexican War began in 1846, nine years after the cartoon.", "The 1830s saw heavy land sales, and the problem was speculation, not a shortage of land."]),
        mcq("t45-m04", "t45-s2", "easy", null,
          "Which economic link between regions does the passage describe?",
          ["Northern mills relied on cotton grown by enslaved people", "Southern mills made cloth that Northern farms depended on", "Western farmers supplied the raw cotton to Northern mills", "Northern plantations shipped cotton directly to Britain"],
          ["Correct. The passage says mill owners bought most of their raw cotton from the South, where enslaved people grew the crop.", "The passage describes mills in the Northeast, not in the South.", "Cotton came from the South, not from Western farms.", "Plantations were in the South, and the passage places the mills in the North."]),
        mcq("t45-m05", "t45-s2", "moderate", "Causation",
          "Which development most directly helped New England manufacturing grow between 1807 and 1815?",
          ["The embargo and the war cut off British goods", "The opening of the Erie Canal in New York state", "The end of the Atlantic slave trade in 1808 by Congress", "The Louisiana Purchase of western land in 1803"],
          ["Correct. When British goods were scarce because of the Embargo Act of 1807 and the War of 1812, merchants put money into American mills, and the Waltham mill began in 1813.", "The Erie Canal opened in 1825, after this period.", "The end of the slave trade in 1808 did not change the supply of British goods or New England's mills.", "The Louisiana Purchase added land and did not lead directly to factory growth."]),
        mcq("t45-m06", "t45-s2", "moderate", "Continuity and Change",
          "The hiring of young farm women at Lowell most directly shows",
          ["a move from home production to factory wage work", "a decline in the national demand for cloth and clothing", "the use of enslaved labor in Northern mills", "the end of child labor in the textile industry"],
          ["Correct. Lowell hired women who left farms to earn wages in mills, which marked a move from making cloth at home to working in factories.", "Demand for cloth was growing, which is why mills expanded.", "The workers at Lowell were hired for wages, and enslaved labor was not used in these mills.", "Children also worked in mills in this period, so child labor did not end."]),
        mcq("t45-m07", "t45-s3", "moderate", "Causation",
          "Which change in trade did the canal most directly cause?",
          ["Farm goods from the Great Lakes flowed east to New York, not south", "Southern cotton moved north through the canal to Boston mills", "Trade with Europe through American ports stopped for a decade", "Western settlers lost their access to Eastern markets and cities"],
          ["Correct. Cheap canal freight pulled the trade of the Great Lakes region toward New York and tied the Northwest to the Northeast.", "Cotton continued to move by river and sea from Southern ports, and the Erie Canal ran across New York.", "The canal increased trade through New York, including trade with Europe.", "The canal gave Western farmers a cheaper way to reach Eastern markets."]),
        mcq("t45-m08", "t45-s3", "easy", null,
          "According to the passage, which city gained the most from the canal?",
          ["New York City on the Hudson", "New Orleans on the Mississippi", "Philadelphia on the Delaware", "Charleston on the Atlantic coast"],
          ["Correct. The passage says New York City grew into the nation's busiest port.", "New Orleans lost some of the grain trade that had floated down the Mississippi.", "Philadelphia is not mentioned in the passage and lost ground to New York.", "Charleston is not mentioned and was a Southern port that did not benefit."]),
        { id: "t45-q1a", skill: "u4", type: "fr", set: "t45-s4", part: "SAQ 1", sub: "a", topic: "4.5",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Identify ONE trend shown in the chart for the years from 1835 to 1850.",
          earns: "Identifies a trend visible in the chart, such as low construction in 1836 to 1837 and 1843 to 1846, or a sharp rise in 1849 and 1850.",
          yes: ["Railroad building rose sharply at the end of the period, reaching 1,369 miles in 1849 and 1,656 miles in 1850.", "Railroad construction fell in the early 1840s, with the lowest year in 1843 at 159 miles.", "Construction was uneven, with a peak in 1835, a drop in 1836, and growth again after 1846."],
          no: ["Railroads were built (too general and not a trend).", "Railroads replaced canals (not shown in the chart)."],
          example: "The chart shows that railroad construction was low from 1843 to 1846, with fewer than 300 miles added each year, and then rose to 1,656 miles in 1850.",
          notExample: "The chart is about railroads." },
        { id: "t45-q1b", skill: "u4", type: "fr", set: "t45-s4", part: "SAQ 1", sub: "b", topic: "4.5",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE reason that railroad construction slowed in the late 1830s and early 1840s.",
          earns: "Explains how the Panic of 1837 and the depression that followed, or the collapse of credit and state finances, reduced railroad building.",
          yes: ["The Panic of 1837 led to bank failures and a depression, so investors and banks had less money to lend for new railroads.", "Several states that had borrowed heavily for transportation projects defaulted on debts in the early 1840s, which made it hard to raise money for more railroads."],
          no: ["Railroads cost a lot (too general and not tied to the period).", "The Mexican War used the money (the war began in 1846, after the slowdown)."],
          example: "The Panic of 1837 caused many banks to fail and began a depression that lasted into the 1840s. Investors had little money to put into new railroads, and construction fell to only 159 miles in 1843.",
          notExample: "Not many people used railroads at first." },
        { id: "t45-q1c", skill: "u4", type: "fr", set: "t45-s4", part: "SAQ 1", sub: "c", topic: "4.5",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that the growth of railroads changed the economy of the United States by 1850.",
          earns: "Explains a specific economic effect of railroads, such as lower transportation costs, links between the Northeast and the Midwest, or the growth of markets and cities.",
          yes: ["Railroads lowered the cost and time of shipping goods, which tied farms in the Midwest to Eastern cities and widened markets.", "Railroads gave cities away from rivers and canals a way to reach distant markets, so towns grew along new lines.", "Railroads began to take freight from canals and steamboats, which shifted trade patterns and created demand for iron and machinery."],
          no: ["Railroads were new technology (too general).", "Railroads made the Civil War possible (outside the dates and not an economic change)."],
          example: "Railroads cut the time and cost of moving crops and goods over land. By 1850 they linked Midwestern farms to Eastern cities, which widened the national market and encouraged farmers to grow crops for sale.",
          notExample: "People enjoyed riding on trains." },
      ] },
  ],
};
