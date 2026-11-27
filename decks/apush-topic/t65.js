// AP U.S. History, Unit 6 topic quiz 6.5: Technological Innovation.
import { bars } from "../../plot.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.5", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t65-s1": {
    id: "t65-s1", name: "Edison on the phonograph, 1878", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Among the more important may be mentioned: Letter-writing and other forms of dictation, books, education, reader, music, family record; and such electrotype applications as books, musical boxes, toys clocks advertising and signaling apparatus, speeches, etc., etc. ... The main utility of the phonograph, however, being for the purpose of letter-writing and other forms of dictation, the design is made with a view to its utility for that purpose. ... A sheet of foil is placed in the phonograph, the clock-work set in motion, and the matter dictated into the mouth-piece without other effort than when dictating to a stenographer. It is then removed, placed in a suitable form of envelope, and sent through the ordinary channels to the correspondent for whom designed." },
      { cite: "Thomas A. Edison, \"The Phonograph and its Future,\" North American Review, No. 126 (May to June 1878), pp. 527 to 536, as transcribed by the Phonozoic Text Archive.", url: "https://phonozoic.net/primtexts/n0020.htm", kind: "primary" },
    ] }],
  },
  "t65-s2": {
    id: "t65-s2", name: "Electric power and the city", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1882 Thomas Edison's company opened a power station on Pearl Street in New York City that supplied electric light to nearby offices and homes. Within a few years, electric streetcars appeared in cities such as Richmond, Virginia, and they were faster and cheaper than horse-drawn cars. Steel frames and safe passenger elevators let builders in Chicago and New York put up office buildings of ten or more floors. By the 1890s many factories ran their machines with electric motors instead of steam engines. These changes drew workers and businesses into crowded city centers, even as streetcar lines let some families live farther away." },
      PRACTICE,
    ] }],
  },
  "t65-s3": {
    id: "t65-s3", name: "Steel and the railroads", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Until the 1860s, American railroads used iron rails, which wore out quickly under heavy trains. Steel was stronger, but it was costly to make until the Bessemer process, which blew air through melted iron to remove impurities, allowed mills to make large amounts of steel quickly. In the 1870s Andrew Carnegie built a Bessemer steel mill near Pittsburgh and cut his costs by using the newest machines and keeping a close watch on the price of every step. Steel rails lasted much longer than iron rails and could carry heavier trains. By 1900 American mills made more steel than any other country's mills." },
      PRACTICE,
    ] }],
  },
  "t65-s4": {
    id: "t65-s4", name: "Railroad construction, 1880 to 1890", label: "Chart", intro: "Use the chart below to answer all parts of the question that follows.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1880", "1881", "1882", "1883", "1884", "1885", "1886", "1887", "1888", "1889", "1890"],
        values: [6706, 9846, 11569, 6745, 3923, 2975, 8018, 12876, 6900, 5162, 5427],
        y: [0, 14000], step: 2000, yname: "Miles of railroad built", fmt: (v) => v.toLocaleString("en-US"),
        alt: "Bar chart of miles of railroad built in the United States each year: 6,706 in 1880; 9,846 in 1881; 11,569 in 1882; 6,745 in 1883; 3,923 in 1884; 2,975 in 1885; 8,018 in 1886; 12,876 in 1887; 6,900 in 1888; 5,162 in 1889; 5,427 in 1890." }),
        caption: "Miles of railroad built in the United States each year, 1880 to 1890" },
      { table: { head: ["Year", "1880", "1881", "1882", "1883", "1884", "1885", "1886", "1887", "1888", "1889", "1890"], rows: [
        ["Miles built", "6,706", "9,846", "11,569", "6,745", "3,923", "2,975", "8,018", "12,876", "6,900", "5,162", "5,427"],
      ] } },
      { cite: "National Bureau of Economic Research, NBER Macrohistory Database, \"Increases in Railroad Mileage for United States,\" series A02082, annual data in miles, via the Federal Reserve Bank of St. Louis (FRED).", url: "https://fred.stlouisfed.org/data/A02082USA374NNBR", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t65", name: "Topic 6.5 Quiz: Technological Innovation", group: "Unit 6: 1865 to 1898", items: [
      mcq("t65-m01", "t65-s1", "easy", null,
        "According to the excerpt, Edison expected the main use of the phonograph to be",
        ["letter-writing and dictation", "recording music for family parties", "making toys and clocks for children", "teaching reading in public schools"],
        ["Correct. Edison writes that the main utility is letter-writing and dictation, and he designed the machine for that purpose.", "Music appears in his list, but he does not name it as the main use.", "Toys and clocks appear in his list of uses requiring a special form of matrix, not as the main use.", "Education is on his list, but he does not make it the main use."]),
      mcq("t65-m02", "t65-s1", "moderate", null,
        "Edison's description of the phonograph most clearly assumes that its first customers would be",
        ["offices and businesses with much correspondence", "farm families who lived far from any town or railroad", "public schools that wanted a cheap way to teach pupils", "the Army, which needed to send secret orders and messages"],
        ["Correct. Comparing the machine to a stenographer and stressing letters shows he saw it as an office tool.", "The excerpt does not mention farm families.", "Education is one use on his list but is not the main focus.", "The excerpt does not mention the Army or secret messages."]),
      mcq("t65-m03", "t65-s1", "moderate", null,
        "Edison's laboratory at Menlo Park, New Jersey, is best seen as an example of",
        ["organized research aimed at new inventions to sell to the public", "government research that was paid for by Congress", "the work of individual inventors who worked alone on farms", "a shift of American research to European universities"],
        ["Correct. Menlo Park, opened in 1876, was a laboratory with a staff and equipment where Edison worked to turn out marketable inventions such as the phonograph and the electric light.", "Edison's lab was privately funded by investors and by his own earnings.", "Menlo Park had a staff of workers and machinists, and it was not a lone inventor's workshop.", "American research did not move to European universities, and Edison's team worked in New Jersey."]),
      mcq("t65-m04", "t65-s2", "easy", null,
        "Which effect of electric streetcars is best supported by the passage?",
        ["They let some families live farther from downtown.", "They ended the use of steam engines in American cities.", "They made it unnecessary to build tall office buildings.", "They reduced the number of workers in downtown areas."],
        ["Correct. The passage says streetcar lines let some families live farther away from the crowded center.", "The passage says that steam engines were replaced by electric motors only in many factories, not in all cities.", "The passage says that steel frames and elevators made tall buildings possible, not that streetcars ended them.", "The passage says these changes drew workers and businesses into city centers."]),
      mcq("t65-m05", "t65-s2", "moderate", "Causation",
        "Which two developments most directly made office buildings of ten or more floors possible?",
        ["Steel frames and safe passenger elevators", "Brick walls and horse-drawn cranes for lifting", "Electric motors and telephone lines in offices", "Streetcar lines and gas lighting"],
        ["Correct. Steel frames carried the weight of the building, and elevators let people reach the upper floors.", "Brick walls could not carry the weight of tall buildings, and cranes alone did not solve the problem.", "Electric motors and telephones helped offices but did not support a tall building's weight.", "Streetcars and gas lights helped city life but did not lift people or hold up walls."]),
      mcq("t65-m06", "t65-s2", "difficult", "Continuity and Change",
        "Compared with the railroads of the 1860s, the changes described in the passage are best understood as",
        ["a new wave of technology built on the industry and cities railroads created", "a replacement of railroads by electric systems that ended long-distance shipping", "a change that affected mainly farms in the Midwest and the Great Plains", "an effort by the federal government to direct the growth of cities and industry"],
        ["Correct. Cheap steel, large cities, and national markets built with railroads made new technologies such as electric power and tall buildings possible.", "Railroads kept carrying long-distance freight and grew through the 1890s.", "The passage describes changes in cities and factories, not farms.", "The passage describes private companies, and it says nothing about federal direction of city growth."]),
      mcq("t65-m07", "t65-s3", "easy", null,
        "Which statement about railroads is best supported by the passage?",
        ["Steel rails lasted longer and carried heavier trains.", "Iron rails were stronger than steel and cost less to make.", "Railroads stopped using rails made of iron before the Civil War.", "Carnegie built the first railroads in the United States."],
        ["Correct. The passage says steel rails lasted much longer and could carry heavier trains.", "The passage says steel was stronger and that iron rails wore out quickly.", "The passage says railroads used iron rails until the 1860s, so they did not stop before the Civil War.", "Railroads existed before Carnegie's mill, as the passage's reference to iron rails shows."]),
      mcq("t65-m08", "t65-s3", "moderate", "Causation",
        "Which development most directly lowered the cost of making steel in the 1870s?",
        ["The Bessemer process, which let mills make large amounts of steel quickly", "The Homestead Act, which gave farms to families who filed claims", "The Pendleton Act, which created a merit system for federal jobs", "The invention of the telephone, which let managers speak by wire"],
        ["Correct. Blowing air through melted iron removed impurities in minutes, which made steel cheap enough for rails.", "The Homestead Act of 1862 dealt with land and had no effect on steel costs.", "The Pendleton Act of 1883 dealt with federal jobs and had no effect on steel costs.", "The telephone helped communication, but the passage ties costs to the Bessemer process."]),
      { id: "t65-q1a", skill: "u6", type: "fr", set: "t65-s4", part: "SAQ 1", sub: "a", topic: "6.5",
        lead: "Use the chart below to answer all parts of the question that follows.",
        prompt: "Describe ONE trend shown in the chart in the amount of railroad built between 1880 and 1890.",
        earns: "Describes a trend: building rose to a peak in 1882, fell to a low in 1885, and then rose to a new peak in 1887 before falling again.",
        yes: ["The miles of railroad built rose from 1880 to 1882 and then fell sharply through 1885.", "Railroad building was highest in 1887, at nearly 13,000 miles, after a low in 1885.", "Building rose and fell in cycles in the 1880s instead of growing steadily."],
        no: ["Railroads were built (no trend).", "Railroads carried goods (not shown in the chart)."],
        example: "The chart shows that railroad building in the 1880s rose and fell in cycles. It reached more than 11,000 miles in 1882, fell below 3,000 miles in 1885, and then rose to its highest point, nearly 13,000 miles, in 1887.",
        notExample: "Railroads were important to the economy." },
      { id: "t65-q1b", skill: "u6", type: "fr", set: "t65-s4", part: "SAQ 1", sub: "b", topic: "6.5",
        lead: "Use the chart below to answer all parts of the question that follows.",
        prompt: "Explain ONE way that the building of railroads, not shown in the chart, contributed to economic growth in the United States from 1865 to 1898.",
        earns: "Names a specific way railroad building helped the economy and explains the link.",
        yes: ["Railroads created a national market by carrying goods cheaply across the country, which let factories sell far from where they were made.", "Railroad companies bought huge amounts of steel, coal, and lumber, which helped create industries such as steel.", "Railroads brought farmers' crops and ranchers' cattle to Eastern cities, which opened the Plains to commercial farming and ranching."],
        no: ["Railroads were fast (no link to growth).", "Railroad builders were paid (no economic effect described)."],
        example: "Railroad building created a huge demand for steel rails, which helped the steel industry grow in the 1870s and 1880s. Carnegie and other makers expanded their mills to supply the railroads, and the industry then supplied builders and machine makers.",
        notExample: "Railroads were built in the 1880s." },
      { id: "t65-q1c", skill: "u6", type: "fr", set: "t65-s4", part: "SAQ 1", sub: "c", topic: "6.5",
        lead: "Use the chart below to answer all parts of the question that follows.",
        prompt: "Explain ONE problem that the growth of the railroads caused for Americans from 1865 to 1898.",
        earns: "Names a specific problem and explains how railroad growth caused it.",
        yes: ["Railroads charged farmers high rates on routes with no competition, and farmers formed the Grange and the Alliances to demand regulation.", "Railroad companies took bribes and gave shares to officials, as in the Credit Mobilier scandal, which weakened trust in government.", "Overbuilding and debt helped cause financial panics such as the Panic of 1893, which closed railroads and banks and threw many people out of work."],
        no: ["Railroads were noisy (not a historical problem).", "Railroads moved people west (a result, not a problem)."],
        example: "Railroads often charged farmers high rates on lines that had no competition. Farmers in the Grange and later the Farmers' Alliances blamed the railroads for their debts and pushed for laws to regulate the rates.",
        notExample: "Railroads crossed the continent." },
    ] },
  ],
};
