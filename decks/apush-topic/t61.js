// AP U.S. History, Unit 6 topic quiz 6.1: Contextualizing the Period.
import { bars } from "../../plot.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.1", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t61-s1": {
    id: "t61-s1", name: "Three Midwestern cities, 1860 to 1900", label: "Chart", intro: "Use the chart below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1860", "1880", "1890", "1900"],
        series: [{ name: "Chicago", values: [112, 503, 1100, 1699] }, { name: "St. Louis", values: [161, 351, 452, 575] }, { name: "Cincinnati", values: [161, 255, 297, 326] }],
        y: [0, 1800], step: 300, yname: "Population (thousands)",
        alt: "Grouped bar chart of the population of three cities in thousands. Chicago: 112 in 1860, 503 in 1880, 1,100 in 1890, 1,699 in 1900. St. Louis: 161, 351, 452, 575. Cincinnati: 161, 255, 297, 326." }),
        caption: "Population of Chicago, St. Louis, and Cincinnati at four censuses, 1860 to 1900 (thousands, rounded)" },
      { table: { head: ["City", "1860", "1880", "1890", "1900"], rows: [
        ["Chicago", "112,172", "503,185", "1,099,850", "1,698,575"],
        ["St. Louis", "160,773", "350,518", "451,770", "575,238"],
        ["Cincinnati", "161,044", "255,139", "296,908", "325,902"],
      ] } },
      { cite: "U.S. Census Bureau, Decennial Census Historical Facts, \"10 Largest Urban Places\" for 1860, 1880, 1890, and 1900. The 1860 page.", url: "https://www.census.gov/programs-surveys/decennial-census/decade/decennial-facts.1860.html", kind: "data" },
      { cite: "The 1880 page.", url: "https://www.census.gov/programs-surveys/decennial-census/decade/decennial-facts.1880.html", kind: "data" },
      { cite: "The 1890 page.", url: "https://www.census.gov/programs-surveys/decennial-census/decade/decennial-facts.1890.html", kind: "data" },
      { cite: "The 1900 page.", url: "https://www.census.gov/programs-surveys/decennial-census/decade/decennial-facts.1900.html", kind: "data" },
    ] }],
  },
  "t61-s2": {
    id: "t61-s2", name: "Lazarus, \"The New Colossus,\" 1883", intro: "Use the poem below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Not like the brazen giant of Greek fame,\nWith conquering limbs astride from land to land;\nHere at our sea-washed, sunset gates shall stand\nA mighty woman with a torch, whose flame\nIs the imprisoned lightning, and her name\nMother of Exiles. From her beacon-hand\nGlows world-wide welcome; her mild eyes command\nThe air-bridged harbor that twin cities frame.\n\"Keep, ancient lands, your storied pomp!\" cries she\nWith silent lips. \"Give me your tired, your poor,\nYour huddled masses yearning to breathe free,\nThe wretched refuse of your teeming shore.\nSend these, the homeless, tempest-tost to me,\nI lift my lamp beside the golden door!\"" },
      { cite: "Emma Lazarus, \"The New Colossus,\" November 2, 1883, written for the pedestal of the Statue of Liberty. National Park Service.", url: "https://www.nps.gov/stli/learn/historyculture/colossus.htm", kind: "primary" },
    ] }],
  },
  "t61-s3": {
    id: "t61-s3", name: "Parties and the economy after Reconstruction", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the decades after Reconstruction, the Republican and Democratic parties were closely matched. Presidential elections were often decided by narrow margins, and in 1876 and 1888 the candidate who won the most popular votes lost the presidency. Turnout was high, and the parties kept their workers loyal by handing out government jobs. At the same time, railroads, steel mills, and oil refineries changed the economy, and millions of immigrants and farm families moved to cities. National government did little to manage these changes, and its leaders spoke more often of tariffs and the currency than of the new corporations. Many Americans came to believe that government had fallen behind the problems it faced." },
      PRACTICE,
    ] }],
  },
  "t61-s4": {
    id: "t61-s4", name: "Two views of Gilded Age politics", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "Politics in the Gilded Age served the parties and their donors more than the public. Presidents were chosen from a narrow field of party loyalists, and Congress passed few laws to deal with the new corporations. Parties paid for campaigns with money from businessmen and repaid their workers with government jobs, so that officeholders owed more to bosses than to voters. Scandals reached the White House, the Congress, and the great city machines. The reform movements of the 1880s and 1890s began because ordinary Americans lost faith that the old system could answer the problems of an industrial nation." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "Politics in the Gilded Age was serious and widely shared. Voters turned out in large numbers, and the parties argued over real questions: the tariff, the currency, civil service, and how far government should regulate business. Citizens did not simply watch while corporations grew. Farmers and workers organized, states passed laws on railroad rates, and by 1890 Congress had passed laws on railroads and monopolies. These laws were weak at first, but they began the national government's role as a regulator of the economy." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t61", name: "Topic 6.1 Quiz: Contextualizing the Period", group: "Unit 6: 1865 to 1898", items: [
      mcq("t61-m01", "t61-s1", "easy", null,
        "Which statement about the three cities is best supported by the chart?",
        ["Chicago grew far more than St. Louis or Cincinnati between 1860 and 1900.", "St. Louis was larger than Chicago in every census year shown.", "Cincinnati lost population after 1880 as workers moved west.", "The three cities grew at nearly the same rate from 1860 to 1900."],
        ["Correct. Chicago rose from 112,172 to 1,698,575, while St. Louis and Cincinnati grew by smaller amounts.", "St. Louis was larger in 1860 but Chicago passed it by 1880.", "Cincinnati's population rose at every census shown, from 161,044 to 325,902.", "Chicago's growth far outpaced the other two, so the rates were not alike."]),
      mcq("t61-m02", "t61-s1", "moderate", "Causation",
        "Which development most directly explains the difference between Chicago's growth and Cincinnati's growth?",
        ["Railroads that made the city a hub between the West and the East", "A large movement of formerly enslaved people to Chicago in the 1860s", "Federal grants of free farmland to anyone who settled inside the city", "A sharp drop in immigration to the Midwest after the year 1880"],
        ["Correct. Lines from the East and the West met in Chicago, which made it the market for grain, cattle, and lumber and drew factories and workers.", "The large Black migration to Northern cities came after 1910, not in the 1860s.", "The Homestead Act gave farmland to settlers in the countryside, not to people in cities.", "Immigration to the Midwest rose sharply in the 1880s, so the choice is reversed."]),
      mcq("t61-m03", "t61-s1", "difficult", null,
        "The growth shown in the chart most directly led to which response in the 1880s and 1890s?",
        ["Reformers pushed for better housing, sanitation, and honest city government in large cities.", "Populists built a political party whose strength lay in large industrial cities.", "Federal officials passed laws to keep new immigrants out of Midwestern cities.", "Labor unions lost members as workers returned to farms in large numbers."],
        ["Correct. Rapid city growth strained housing and services, and reformers such as Jane Addams and Jacob Riis pushed for change.", "The People's Party drew its strength from farmers in the South and the Plains, not from large cities.", "Congress limited some immigration, but it did not pass laws aimed at keeping people out of particular cities.", "Union membership grew in the 1880s with the Knights of Labor, and workers were not moving back to farms."]),
      mcq("t61-m04", "t61-s2", "easy", null,
        "The poem most directly reflects which development in the United States in the 1880s?",
        ["Large-scale immigration from Europe", "The expansion of settlement onto the Plains", "The growth of the labor movement", "The rise of overseas empire"],
        ["Correct. Lazarus wrote of \"the homeless, tempest-tost\" arriving by sea, at a time when millions of Europeans were coming to the United States.", "Plains settlement was happening, but the poem is about people arriving across the sea.", "The poem says nothing about workers or unions.", "The United States did not take overseas colonies until 1898."]),
      mcq("t61-m05", "t61-s2", "moderate", null,
        "Which law from the years just before the poem was written most clearly shows that Americans disagreed about the welcome it describes?",
        ["The Chinese Exclusion Act of 1882", "The Homestead Act of 1862", "The Pendleton Civil Service Act of 1883", "The Dawes Act of 1887"],
        ["Correct. In 1882 Congress barred Chinese laborers from entering the country, so many Americans were already closing the door the poem celebrates.", "The Homestead Act of 1862 offered land to immigrants who had declared an intent to become citizens, so it fits the poem.", "The Pendleton Act of 1883 dealt with federal jobs, not immigration.", "The Dawes Act of 1887 dealt with Native American land and came after the poem."]),
      mcq("t61-m06", "t61-s3", "easy", null,
        "Which belief best explains why national government did little about the new corporations?",
        ["Many leaders held that government should leave the economy alone.", "Most voters believed corporations were harmless and needed no laws.", "The Constitution forbade Congress from passing any law about business.", "Both parties were controlled by owners of Southern plantations."],
        ["Correct. Laissez-faire ideas, backed by Social Darwinism, led most leaders to say that markets should settle economic questions.", "Many voters were angry at corporations, as the Grange and the Populists showed.", "Congress could regulate interstate commerce, and it later passed the Interstate Commerce Act of 1887.", "Plantation owners did not control either party, and the economic changes in the passage were centered in the North."]),
      mcq("t61-m07", "t61-s3", "moderate", "Causation",
        "Which statement about the period is best supported by the passage?",
        ["Narrow election results reflected two evenly matched parties.", "Low turnout let party bosses choose the presidents.", "The national government led the effort to manage industrial growth.", "Voters rejected both parties in favor of new third parties."],
        ["Correct. The passage says the parties were closely matched and that elections were often decided by narrow margins.", "The passage says that turnout was high.", "The passage says the national government did little to manage these changes.", "The passage says nothing about voters leaving the two major parties for third parties."]),
      mcq("t61-m08", "t61-s3", "difficult", null,
        "A historian who argued that the federal government did more for business than the passage suggests would most likely cite which evidence?",
        ["Land grants to railroads and tariffs that shielded American industry", "Strict enforcement of laws that broke up large trusts in the 1890s", "Federal ownership of the telegraph network after the Civil War", "Laws that set maximum hours for factory workers in all states"],
        ["Correct. Congress gave railroads millions of acres and passed high tariffs that protected manufacturers, which was active help for business.", "The Sherman Antitrust Act of 1890 was weakly enforced against trusts and was used against unions.", "The telegraph stayed in private hands, led by Western Union.", "Congress passed no national hours law for factory workers in this period."]),
      { id: "t61-q1a", skill: "u6", type: "fr", set: "t61-s4", part: "SAQ 1", sub: "a", topic: "6.1",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of politics in the Gilded Age.",
        earns: "Describes a difference: Passage 1 says politics served parties and donors and failed the public, while Passage 2 says politics was active and began to produce regulation.",
        yes: ["Passage 1 says politics was dominated by bosses, donors, and scandal, while Passage 2 says it was a serious contest over real issues.", "Passage 1 says Congress did little about the corporations, while Passage 2 says laws on railroads and monopolies began a regulatory role.", "Passage 1 says the public lost faith in the system, while Passage 2 says citizens organized and took part."],
        no: ["Both passages are about the Gilded Age (a similarity, not a difference).", "Passage 1 mentions scandal (names only one side)."],
        example: "Passage 1 argues that politics served the parties and their donors, with officeholders owing more to bosses than to voters. Passage 2 argues that politics was serious and widely shared, with voters arguing over the tariff and regulation and with Congress passing its first laws on railroads and monopolies.",
        notExample: "Both passages say the Gilded Age came after the Civil War." },
      { id: "t61-q1b", skill: "u6", type: "fr", set: "t61-s4", part: "SAQ 1", sub: "b", topic: "6.1",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1865 to 1898, not mentioned in the passages, that supports the interpretation in Passage 1.",
        earns: "Names specific evidence from 1865 to 1898 of corruption, patronage, or bosses and explains how it supports the claim that politics served parties and donors.",
        yes: ["The Credit Mobilier scandal of the early 1870s showed that members of Congress took shares from a company that profited from railroad contracts.", "Tammany Hall under Boss Tweed took millions from New York City in the early 1870s, which shows machines enriching insiders.", "Garfield's assassination by a disappointed office seeker in 1881 showed how the spoils system had warped politics, and it led to the Pendleton Act."],
        no: ["Congress passed the Interstate Commerce Act in 1887 (supports Passage 2, not Passage 1).", "Many people voted in elections (supports Passage 2)."],
        example: "The Credit Mobilier scandal of 1872 revealed that officials in Congress had received shares in a company that profited from the building of the Union Pacific. This supports Passage 1 because it shows officeholders serving donors and insiders instead of the public.",
        notExample: "The country grew rapidly in this period." },
      { id: "t61-q1c", skill: "u6", type: "fr", set: "t61-s4", part: "SAQ 1", sub: "c", topic: "6.1",
        lead: "Use the passages below to answer all parts of the question that follows.",
        prompt: "Explain ONE piece of evidence from 1865 to 1898, not mentioned in the passages, that supports the interpretation in Passage 2.",
        earns: "Names specific evidence from 1865 to 1898 of citizen action, public debate, or early regulation and explains how it supports the claim that politics was active and began to regulate.",
        yes: ["The Grange won state laws on railroad and grain elevator rates in the 1870s, which shows organized citizens shaping policy.", "The People's Party ran a national campaign in 1892 with a platform calling for a new currency and government control of railroads, which shows ordinary voters pressing real issues.", "The Pendleton Civil Service Act of 1883 created a merit system for some federal jobs, which shows reformers changing the system."],
        no: ["Boss Tweed stole from New York City (supports Passage 1).", "Presidents were chosen from party loyalists (supports Passage 1)."],
        example: "In the 1870s the Grange, a farmers' group, won laws in several Midwestern states that set maximum rates for railroads and grain elevators. This supports Passage 2 because it shows ordinary citizens organizing and using politics to regulate business.",
        notExample: "Some voters were unhappy with the parties." },
    ] },
  ],
};
