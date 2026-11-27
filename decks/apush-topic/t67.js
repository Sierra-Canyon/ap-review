// AP U.S. History, Unit 6 topic quiz 6.7: Labor in the Gilded Age.
import { bars } from "../../plot.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.7", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t67-s1": {
    id: "t67-s1", name: "In re Debs, 1895", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "... we hold that the government of the United States is one having jurisdiction over every foot of soil within its territory, and acting directly upon each citizen; that, while it is a government of enumerated powers, it has within the limits of those powers all the attributes of sovereignty; that to it is committed power over interstate commerce and the transmission of the mail; ... that, while it may be competent for the government ... to forcibly remove all such obstructions, it is equally within its competency to appeal to the civil courts for an inquiry and determination as to the existence and character of any alleged obstructions, and if such are found to exist, or threaten to occur, to invoke the powers of those courts to remove or restrain such obstructions;" },
      { cite: "Justice David J. Brewer, opinion of the Court, In re Debs, 158 U.S. 564 (1895), upholding the injunction used against Eugene V. Debs and the American Railway Union in the Pullman strike of 1894. Legal Information Institute, Cornell Law School.", url: "https://www.law.cornell.edu/supremecourt/text/158/564", kind: "primary" },
    ] }],
  },
  "t67-s2": {
    id: "t67-s2", name: "The Haymarket affair, 1886", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the spring of 1886, workers across the country struck for an eight-hour day. On May 3, police killed strikers outside the McCormick reaper works in Chicago. The next evening, workers gathered at Haymarket Square to protest, and as the police moved to break up the meeting, someone threw a bomb. The explosion and the gunfire that followed killed several police officers and some civilians. Chicago police arrested a group of anarchist leaders, and four were hanged, though no evidence showed who threw the bomb. The Knights of Labor, which had grown quickly in 1886, lost members and public support. Many Americans began to link unions with foreign radicals and violence." },
      PRACTICE,
    ] }],
  },
  "t67-s3": {
    id: "t67-s3", name: "The Homestead strike, 1892", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1892 the Carnegie Steel Company's plant at Homestead, Pennsylvania, employed thousands of skilled and unskilled workers. When the company's manager, Henry Clay Frick, would not renew the contract with the union of skilled workers on terms the union accepted, he locked workers out and brought in 300 armed guards from the Pinkerton detective agency. Workers fought the guards at the river landing, and several people on both sides were killed. The governor of Pennsylvania then sent about 8,000 state militia to the town, and the plant reopened with nonunion workers. The union lost its power in the mill." },
      PRACTICE,
    ] }],
  },
  "t67-s4": {
    id: "t67-s4", name: "Strikes in the United States, 1881 to 1890", label: "Chart", intro: "Use the chart below to answer all parts of the question that follows.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1881", "1882", "1883", "1884", "1885", "1886", "1887", "1888", "1889", "1890"],
        values: [477, 476, 506, 485, 695, 1572, 1503, 946, 1111, 1897],
        y: [0, 2000], step: 500, yname: "Number of strikes", fmt: (v) => v.toLocaleString("en-US"),
        alt: "Bar chart of the number of strikes in the United States each year: 477 in 1881; 476 in 1882; 506 in 1883; 485 in 1884; 695 in 1885; 1,572 in 1886; 1,503 in 1887; 946 in 1888; 1,111 in 1889; 1,897 in 1890." }),
        caption: "Number of strikes in the United States each year, 1881 to 1890" },
      { table: { head: ["Year", "Strikes"], rows: [["1881", "477"], ["1882", "476"], ["1883", "506"], ["1884", "485"], ["1885", "695"], ["1886", "1,572"], ["1887", "1,503"], ["1888", "946"], ["1889", "1,111"], ["1890", "1,897"]] } },
      { cite: "Florence Peterson, Strikes in the United States, 1880 to 1936, U.S. Bureau of Labor Statistics Bulletin No. 651 (1937), Table 1, \"Number of strikes and workers involved.\" Federal Reserve Bank of St. Louis, FRASER.", url: "https://fraser.stlouisfed.org/title/strikes-united-states-1880-1936-4164/fulltext", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t67", name: "Topic 6.7 Quiz: Labor in the Gilded Age", group: "Unit 6: 1865 to 1898", items: [
      mcq("t67-m01", "t67-s1", "easy", null,
        "The excerpt best supports which conclusion about the powers of the federal government?",
        ["It could use the courts to end a strike that blocked the mail.", "It could not act against a strike unless the state asked for help.", "It had to leave labor disputes to the railroads and the unions.", "It could order railroads to recognize unions as bargaining agents."],
        ["Correct. The Court said the government may go to the civil courts to remove or restrain obstructions to interstate commerce and the mail.", "The Court said the national government acts directly on each citizen and did not require a request from a state.", "The Court said the national government had a duty to protect interstate commerce and the mail.", "The opinion does not say that railroads must recognize a union."]),
      mcq("t67-m02", "t67-s1", "moderate", "Causation",
        "The decision most directly weakened the labor movement by",
        ["giving employers a strong court tool for ending strikes", "banning all unions on railroads that crossed state lines", "requiring unions to accept arbitration of every dispute", "making the American Federation of Labor an illegal group"],
        ["Correct. After In re Debs, courts could issue injunctions against strikes that were said to block commerce or the mail, which made strikes harder to win.", "The Court did not ban unions, and the injunction was aimed at the strike's actions.", "The Court did not require arbitration.", "The AFL stayed legal and kept growing in the 1890s."]),
      mcq("t67-m03", "t67-s1", "difficult", null,
        "The case arose directly from which event?",
        ["The Pullman strike of 1894", "The Homestead strike of 1892", "The Haymarket affair of 1886", "The Great Railroad Strike of 1877"],
        ["Correct. Debs and the American Railway Union boycotted Pullman cars in 1894, and the government's injunction to end it led to the Court's decision.", "The Homestead strike was at a steel mill in Pennsylvania and did not involve the railroad mail.", "The Haymarket affair of 1886 began in Chicago's labor protests for an eight-hour day.", "The Great Railroad Strike of 1877 came earlier and was not the source of this case."]),
      mcq("t67-m04", "t67-s2", "easy", null,
        "The workers' protest at Haymarket Square began as a response to",
        ["police killings of strikers in the campaign for an eight-hour day", "a wage cut at the Pullman Palace Car Company near Chicago", "the arrest of Eugene Debs on a charge of obstructing the United States mail", "the firing of union members at a steel mill in Pennsylvania"],
        ["Correct. Police killed strikers at the McCormick works on May 3, 1886, and the rally the next day was called to protest.", "The Pullman strike came in 1894.", "Debs was arrested in 1894 and jailed in 1895 after the Pullman strike.", "The steel mill lockout at Homestead came in 1892."]),
      mcq("t67-m05", "t67-s2", "easy", null,
        "Which effect of Haymarket on the labor movement is best supported by the passage?",
        ["The Knights of Labor lost members and public support.", "The Knights of Labor won a federal eight-hour day.", "Unions became more popular with middle-class Americans.", "Congress banned strikes in all industries."],
        ["Correct. The passage says that the Knights lost members and support after Haymarket.", "The passage does not say that any law set an eight-hour day for workers.", "The passage says many Americans linked unions with radicals and violence.", "The passage does not say Congress banned strikes."]),
      mcq("t67-m06", "t67-s2", "moderate", "Causation",
        "Which attitude did the aftermath of Haymarket most strengthen?",
        ["Fear that unions were tied to foreign radicals", "Belief that employers should be required to bargain with unions", "Support for a national strike by all workers", "Confidence that police should not act against public meetings"],
        ["Correct. The bomb and the trial of anarchists, many of them immigrants, led many Americans to link labor protest with foreign radicalism.", "Haymarket made many employers more opposed to bargaining.", "The bombing hurt the labor movement's reputation, so national strikes had less support.", "Many Americans supported the police in this period."]),
      mcq("t67-m07", "t67-s3", "easy", null,
        "What was the outcome of the Homestead strike described in the passage?",
        ["The mill reopened with nonunion workers and the union lost its power.", "The company agreed to the union's terms after the governor's action.", "The federal Army took over the mill and ran it for the workers.", "Congress passed a law that gave steelworkers the right to organize."],
        ["Correct. The passage says that the plant reopened with nonunion workers and that the union lost its power in the mill.", "The governor sent troops that helped the company, and the union did not win.", "The passage says the state militia, not the federal Army, entered Homestead.", "The passage describes no law in favor of organizing."]),
      mcq("t67-m08", "t67-s3", "moderate", null,
        "Which role of government in labor disputes is best supported by the passage?",
        ["State troops helped a company reopen its mill.", "Federal courts ordered both sides to accept arbitration.", "The governor kept the militia out of the dispute.", "The federal government prevented the use of private guards."],
        ["Correct. The governor sent about 8,000 militia, and the plant reopened with nonunion workers.", "The passage does not mention courts or arbitration.", "The passage says that the governor sent militia to the town.", "The passage says the company brought in Pinkerton guards."]),
      { id: "t67-q1a", skill: "u6", type: "fr", set: "t67-s4", part: "SAQ 1", sub: "a", topic: "6.7",
        lead: "Use the chart below to answer all parts of the question that follows.",
        prompt: "Describe ONE trend shown in the chart in the number of strikes between 1881 and 1890.",
        earns: "Describes a trend: strikes stayed near 500 a year until 1885, then rose to more than 1,500 in 1886 and 1887, fell in 1888, and rose to their highest point in 1890.",
        yes: ["The number of strikes was about 500 a year from 1881 to 1884 and then jumped to 1,572 in 1886.", "Strikes rose sharply from 1885 to 1886, fell in 1888, and reached a peak of 1,897 in 1890.", "The number of strikes in 1890 was about four times the number in 1881."],
        no: ["Workers went on strike (no trend).", "Strikes were violent (not shown in the chart)."],
        example: "The chart shows that strikes were fairly steady, near 500 a year, from 1881 to 1884. The number then rose sharply to 1,572 in 1886, dropped to 946 in 1888, and reached its highest point of 1,897 in 1890.",
        notExample: "Many workers belonged to unions." },
      { id: "t67-q1b", skill: "u6", type: "fr", set: "t67-s4", part: "SAQ 1", sub: "b", topic: "6.7",
        lead: "Use the chart below to answer all parts of the question that follows.",
        prompt: "Explain ONE reason, not shown in the chart, that the number of strikes rose in the mid-1880s.",
        earns: "Names a specific development of the mid-1880s and explains how it led to more strikes.",
        yes: ["The Knights of Labor grew quickly in 1885 and 1886 and led strikes, such as the strike against Jay Gould's southwestern railroads, which gave workers a national organization.", "Workers across the country took part in a movement for an eight-hour day in 1886, which led to many strikes on and around May 1.", "Machines and cuts in pay reduced the power of skilled workers, which led them to strike over wages and working conditions."],
        no: ["The workers were angry (no specific reason).", "The government used troops in the strikes of 1877 (outside the mid-1880s)."],
        example: "In 1886 unions and the Knights of Labor led a national campaign for an eight-hour day. Tens of thousands of workers went on strike around May 1, which helped raise the number of strikes that year.",
        notExample: "There were more factories." },
      { id: "t67-q1c", skill: "u6", type: "fr", set: "t67-s4", part: "SAQ 1", sub: "c", topic: "6.7",
        lead: "Use the chart below to answer all parts of the question that follows.",
        prompt: "Explain ONE way that employers or governments responded to strikes between 1865 and 1898.",
        earns: "Names a specific response and explains how it was used against strikes.",
        yes: ["President Hayes sent federal troops to end the Great Railroad Strike of 1877, which shows the government backing railroad owners.", "Federal courts issued injunctions during the Pullman strike of 1894, and the Supreme Court upheld them in In re Debs.", "Employers hired Pinkerton guards and replacement workers, as at Homestead in 1892, to break strikes."],
        no: ["Employers disliked strikes (no specific response).", "Workers formed unions (a response of workers, not employers or governments)."],
        example: "In 1894 federal courts issued an injunction against the Pullman strike, and President Cleveland sent troops to Chicago. The Supreme Court upheld the injunction in In re Debs, which gave employers a strong way to end strikes.",
        notExample: "Employers fired workers who complained about low pay." },
    ] },
  ],
};
