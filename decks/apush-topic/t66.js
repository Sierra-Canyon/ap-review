// AP U.S. History, Unit 6 topic quiz 6.6: The Rise of Industrial Capitalism.
import { bars } from "../../plot.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.6", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t66-s1": {
    id: "t66-s1", name: "American steel production, 1870 to 1900", label: "Chart", intro: "Use the chart below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1870", "1875", "1880", "1885", "1890", "1895", "1900"],
        values: [69, 390, 1247, 1712, 4277, 6115, 10188],
        y: [0, 12000], step: 2000, yname: "Thousands of long tons", fmt: (v) => v.toLocaleString("en-US"),
        alt: "Bar chart of U.S. steel ingots and castings produced, in thousands of long tons: 69 in 1870, 390 in 1875, 1,247 in 1880, 1,712 in 1885, 4,277 in 1890, 6,115 in 1895, and 10,188 in 1900." }),
        caption: "U.S. production of steel ingots and castings, 1870 to 1900 (thousands of long tons)" },
      { table: { head: ["Year", "1870", "1875", "1880", "1885", "1890", "1895", "1900"], rows: [
        ["Thousands of long tons", "69", "390", "1,247", "1,712", "4,277", "6,115", "10,188"],
      ] } },
      { cite: "National Bureau of Economic Research, NBER Macrohistory Database, \"Steel Ingots and Castings Production for United States,\" series A01208, annual data in thousands of long tons, via the Federal Reserve Bank of St. Louis (FRED).", url: "https://fred.stlouisfed.org/data/A01208USA576NNBR", kind: "data" },
    ] }],
  },
  "t66-s2": {
    id: "t66-s2", name: "Two ways of building a giant company", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the late 1800s, the owners of the largest companies looked for ways to cut costs and beat competitors. Andrew Carnegie bought iron ore fields, coke ovens, ships, and railroads that served his steel mills, so that he controlled each step from the raw material to the finished rail. John D. Rockefeller took a different course. His Standard Oil Company bought or squeezed out rival refineries until it controlled most of the oil refining in the country. In 1882 its owners joined their companies in a trust, a legal arrangement in which a board of trustees ran many firms as one. Critics said that such firms could set prices and treat workers as they pleased." },
      PRACTICE,
    ] }],
  },
  "t66-s3": {
    id: "t66-s3", name: "Defending great fortunes", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Many writers of the late 1800s defended the new fortunes. Some Social Darwinists applied the idea of survival of the fittest to society and argued that competition rewarded the ablest people, so government should not interfere. In 1889 Andrew Carnegie wrote that the wealthy had a duty to give away their surplus money for the public good, and he gave millions to build libraries and schools. Horatio Alger wrote popular stories of poor boys who rose by hard work and luck. These writers differed on the duties of the rich, but all treated the success of business leaders as the reward of talent and effort." },
      PRACTICE,
    ] }],
  },
  "t66-s4": {
    id: "t66-s4", name: "Lloyd on combinations, 1884", label: "Source", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "[In 1875, the president of the Reading Railroad told a committee of the Pennsylvania legislature:] \"Every pound of rope we buy for our vessels or for our mines is bought at a price fixed by a committee of the rope manufacturers of the United States. Every keg of nails, every paper of tacks, all our screws and wrenches and hinges, the boiler flues for our locomotives, are never bought except at the price fixed by the representatives of the mills that manufacture them. Iron beams for your houses or your bridges can be had only at the prices agreed upon by a combination of those who produce them.\"" },
      { cite: "Henry Demarest Lloyd, \"The Lords of Industry,\" North American Review, June 1884, quoting Franklin B. Gowen, president of the Reading Railroad. Fordham University Internet Modern History Sourcebook.", url: "https://sourcebooks.web.fordham.edu/mod/1884hdlloyd.asp", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t66", name: "Topic 6.6 Quiz: The Rise of Industrial Capitalism", group: "Unit 6: 1865 to 1898", items: [
      mcq("t66-m01", "t66-s1", "easy", null,
        "Which statement about steel production is best supported by the chart?",
        ["It rose much faster in the years after 1885 than it had before 1885.", "It fell in the early 1890s during a time of low demand.", "It was greater in 1880 than in 1890.", "It grew most between 1870 and 1875."],
        ["Correct. Output rose by about 1.7 million tons from 1870 to 1885 but by about 8.5 million tons from 1885 to 1900.", "The chart shows output higher in each later year, with no fall in the 1890s.", "The chart shows 1,247 thousand tons in 1880 and 4,277 thousand in 1890.", "The gain from 1870 to 1875 was about 321 thousand tons, which is smaller than any later gain."]),
      mcq("t66-m02", "t66-s1", "moderate", "Causation",
        "Which development most directly explains the growth shown in the chart?",
        ["Demand from railroads and buildings, and the Bessemer process", "Federal ownership of steel mills, which set output goals for each year", "A shift of the economy from manufacturing to farming in the Midwest", "The spread of small local forges across Southern villages and towns"],
        ["Correct. Railroads, bridges, and tall buildings created large markets, and the Bessemer process made large amounts of steel at a lower cost.", "Steel mills were privately owned, and the federal government did not set output goals.", "The economy was shifting from farming toward manufacturing in these years.", "Output came from large mills in places such as Pittsburgh, not from small local forges."]),
      mcq("t66-m03", "t66-s1", "moderate", null,
        "The trend shown in the chart is best understood as evidence of which broader change?",
        ["The rise of an industrial economy led by large corporations", "The growth of federal control over private business", "A decline in the use of immigrant labor in factories", "A shift toward services as the largest part of the national economy"],
        ["Correct. Steel was made by large corporations such as Carnegie Steel, and the growth of the industry reflects the country's move toward industry.", "Federal regulation of business was limited in these years, and steel mills stayed under private control.", "Mills hired many immigrant workers, and that number grew in these years.", "A shift toward services came after the Second World War, and 1900 was a time of industrial growth."]),
      mcq("t66-m04", "t66-s2", "easy", null,
        "Carnegie's strategy of buying the suppliers and shippers for his mills is called",
        ["vertical integration", "horizontal integration", "scientific management", "collective bargaining"],
        ["Correct. Vertical integration means controlling each step from raw materials to the finished product, as Carnegie did.", "Horizontal integration means buying or squeezing out competitors in the same line of business, as Rockefeller did.", "Scientific management is a method of studying work, associated with Frederick Taylor and later years.", "Collective bargaining is the way a union negotiates with an employer."]),
      mcq("t66-m05", "t66-s2", "moderate", "Causation",
        "Which result of Standard Oil's actions is best supported by the passage?",
        ["Standard Oil controlled most oil refining and could shape prices in the market.", "Standard Oil lost control of refining after it formed the trust.", "The federal government broke up Standard Oil in the 1880s.", "Standard Oil's workers formed a union that took over the refineries."],
        ["Correct. The passage says Standard Oil bought or squeezed out rivals until it controlled most of the refining, and critics said such firms could set prices.", "The trust of 1882 joined companies under a board and gave the owners more control.", "The Supreme Court ordered Standard Oil broken up in 1911.", "The passage does not mention a union, and no union took over the refineries."]),
      mcq("t66-m06", "t66-s2", "difficult", "Comparison",
        "Which statement best compares Carnegie's approach with Rockefeller's?",
        ["Carnegie controlled each step of one product, and Rockefeller most of one stage.", "Carnegie bought out rival steel mills, while Rockefeller bought the railroads that served his refineries.", "Carnegie formed a trust of competing firms, while Rockefeller stayed independent of other firms.", "Carnegie relied on workers' unions, while Rockefeller relied on government contracts."],
        ["Correct. Carnegie linked ore, coke, shipping, and mills, while Rockefeller bought or squeezed out rival refiners.", "This reverses the two men's methods, since Carnegie's approach was to control suppliers and shippers.", "The 1882 trust was formed by Standard Oil, not by Carnegie.", "Neither man relied on a union, and the passage describes private control of the market."]),
      mcq("t66-m07", "t66-s3", "easy", null,
        "Which belief did all the writers in the passage share?",
        ["Business success was the reward of talent and effort.", "Government should break up the largest companies.", "Wealthy people should share control of their firms with workers.", "Government aid was the best way to help the poor."],
        ["Correct. The passage says that they all treated the success of business leaders as the reward of talent and effort.", "The passage does not say that any of them favored breaking up large companies.", "None of these writers called for workers to share control of firms.", "Social Darwinists opposed government aid, and Carnegie favored private giving by the rich."]),
      mcq("t66-m08", "t66-s3", "moderate", null,
        "Which group would most likely have rejected the views in the passage?",
        ["Populist and labor leaders who attacked corporate power", "Industrial leaders who wanted lower taxes on business", "Writers who told stories of poor boys who rose through effort", "Social Darwinists who opposed government help for the poor"],
        ["Correct. Populists and labor leaders said that wealth came from special advantages given to large companies and that workers and farmers were treated unfairly.", "Industrial leaders were the group the passage describes as defended by these writers.", "Alger's stories are one of the views described in the passage.", "Social Darwinists are one of the groups described in the passage."]),
      { id: "t66-q1a", skill: "u6", type: "fr", set: "t66-s4", part: "SAQ 1", sub: "a", topic: "6.6",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Describe ONE business practice that the excerpt shows was common in the 1870s.",
        earns: "Describes a practice: manufacturers in many industries agreed on prices through committees or combinations instead of competing.",
        yes: ["Manufacturers joined together to set the price of goods such as rope, nails, and iron beams.", "Producers formed combinations or committees that fixed prices, which kept buyers from getting lower prices from competing firms."],
        no: ["Railroads carried goods (not a business practice shown).", "Companies bought rope (names a purchase, not the practice)."],
        example: "The excerpt shows that producers of goods such as rope, nails, and iron beams formed committees or combinations that fixed prices. Buyers such as railroads had to pay the agreed price, since no producer would sell for less.",
        notExample: "Railroads bought many goods." },
      { id: "t66-q1b", skill: "u6", type: "fr", set: "t66-s4", part: "SAQ 1", sub: "b", topic: "6.6",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE reason, not mentioned in the excerpt, that business leaders formed combinations such as pools and trusts between 1865 and 1898.",
        earns: "Names a specific reason and explains how it led business leaders to combine.",
        yes: ["Competition among firms with expensive factories drove prices down, so owners combined to protect profits.", "The Panic of 1873 and the long downturn that followed hurt many firms, which led owners to agree on prices.", "Large companies saved money by producing in bulk, so owners combined to control more of the market."],
        no: ["Some businesses were large (no reason).", "The government wanted trusts (inaccurate)."],
        example: "In the 1870s many industries such as railroads and oil refining had built expensive plants, and competition forced prices down. Owners formed pools and trusts so that they could agree on prices and protect their profits.",
        notExample: "Business owners were greedy." },
      { id: "t66-q1c", skill: "u6", type: "fr", set: "t66-s4", part: "SAQ 1", sub: "c", topic: "6.6",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE way that Americans or their government responded to the growth of combinations and monopolies between 1865 and 1898.",
        earns: "Names a specific response and explains how it addressed combinations or monopolies.",
        yes: ["The Sherman Antitrust Act of 1890 declared trusts and combinations in restraint of trade illegal.", "The Interstate Commerce Act of 1887 tried to control railroad rates, which responded to complaints about unfair prices.", "The Populist Party's Omaha Platform of 1892 called for government ownership of railroads and the telegraph."],
        no: ["Some people disliked monopolies (no specific response).", "The Federal Reserve Act of 1913 (outside the period)."],
        example: "In 1890 Congress passed the Sherman Antitrust Act, which declared any combination in restraint of trade illegal. This was a direct response to public anger at trusts, although the courts used it only weakly against business at first.",
        notExample: "The government did nothing." },
    ] },
  ],
};
