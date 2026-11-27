// AP U.S. History, Unit 6 topic quiz 6.13: Politics in the Gilded Age.
import { maps } from "../apush/maps.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.13", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t613-s1": {
    id: "t613-s1", name: "The election of 1884 by state", label: "Map", intro: "Use the map below to answer the questions that follow.",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f6b-election-1884"], caption: "The presidential election of 1884 by state (present-day state lines shown; the Dakotas, Montana, Idaho, Wyoming, Washington, Utah, Oklahoma, Arizona, and New Mexico were territories and cast no electoral votes, so they are unshaded)." },
      { cite: "Map drawn for this review from Natural Earth land outlines and U.S. Census Bureau state boundaries (public domain). Electoral votes checked against the National Archives, \"1884 Electoral College Results,\" and the American Presidency Project, \"1884\" election results by state.", kind: "map" },
    ] }],
  },
  "t613-s2": {
    id: "t613-s2", name: "The free silver jabberwock, 1896", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u6-free-silver-jabberwock.jpg",
        alt: "A color Puck cover. In a dark forest, a monster with bat wings, a long scaly tail, clawed hands, and the head of a wild-eyed old man with a long white beard and a hat lunges forward. Under one arm it clutches a rolled paper labeled \"Free Silver and Repudiation.\" Below it, a small young knight in a red tunic stands his ground and raises a long sword toward the beast; the blade carries a small label. The title \"The Free Silver Jabberwock\" is printed at the bottom over a few lines of verse that parody Lewis Carroll's poem \"Jabberwocky.\"",
        caption: "A cover by Udo J. Keppler in Puck, July 29, 1896, a few weeks after the Democratic convention adopted free coinage of silver and nominated William Jennings Bryan, who also won the Populist nomination.",
        credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-28928",
        license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2012648547/" },
      { cite: "Udo J. Keppler, The free silver jabberwock, Puck, July 29, 1896, cover. Library of Congress.", url: "https://www.loc.gov/item/2012648547/", kind: "primary" },
    ] }],
  },
  "t613-s3": {
    id: "t613-s3", name: "Two historians on Gilded Age politics", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Historian A", blocks: [
        { p: `National politics in the Gilded Age was dull and stalled. The two parties were so evenly matched that elections were close, and the presidents of these years had little power next to Congress and the party bosses. Jobs in the federal government were handed out as rewards for loyalty, and scandals such as the Crédit Mobilier showed how easily public business was mixed with private gain. Few leaders offered answers to the problems that came with industry and cities.` },
        PRACTICE,
      ] },
      { title: "Historian B", blocks: [
        { p: `National politics in the Gilded Age was lively and full of real choices. Turnout in presidential elections was among the highest in American history, and the parties argued over the tariff, the money supply, civil service, and railroads. Congress passed the Pendleton Act in 1883, the Interstate Commerce Act in 1887, and the Sherman Antitrust Act in 1890, and states and cities tried new rules for business and elections. Voters took politics seriously because the parties stood for different programs.` },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t613", name: "Topic 6.13 Quiz: Politics in the Gilded Age", group: "Unit 6: 1865 to 1898",
      items: [
        mcq("t613-m01", "t613-s1", "easy", null,
          "Which statement is supported by the map?",
          ["Cleveland carried New York and the former Confederate states", "Blaine carried New York, Indiana, and the Southern states", "Cleveland carried every state of the Midwest and the Northeast", "Blaine carried Texas, Florida, and the rest of the Deep South"],
          ["Correct. New York and every former Confederate state are shaded for Cleveland.", "New York, Indiana, and every Southern state are shaded for Cleveland.", "Blaine carried most Midwestern and New England states.", "Texas, Florida, and the Deep South are shaded for Cleveland."]),
        mcq("t613-m02", "t613-s1", "moderate", "Causation",
          "Which development best explains why Cleveland carried every Southern state?",
          ["White Democrats had retaken Southern state governments by 1877", "Federal troops enforced Republican rule across the South in 1884", "The Populist Party divided the Republican vote in Southern states", "Southern factory workers formed unions that backed the Democratic Party"],
          ["Correct. After Reconstruction ended in 1877, Southern Democrats held power in the states, and the region voted as a solid bloc.", "Federal troops had left the South by 1877.", "The Populist Party was formed in the 1890s.", "Unions of Southern factory workers were not a large force in 1884."]),
        mcq("t613-m03", "t613-s1", "difficult", "Causation",
          "Which factor most directly helped Cleveland win New York and the election?",
          ["Reform Republicans called Mugwumps distrusted Blaine and backed Cleveland", "Cleveland's call for higher tariffs won over New York manufacturers", "A third party of Populist farmers split the Republican vote in New York", "Western voters turned to Cleveland after the Chinese Exclusion Act"],
          ["Correct. Many reform-minded Republicans left their party over charges of corruption against Blaine, and New York decided the election.", "Cleveland favored lowering tariffs, and the tariff was not the main issue of 1884.", "The Populist Party was formed in the 1890s.", "California, Oregon, and Nevada are shaded for Blaine."]),
        mcq("t613-m04", "t613-s1", "moderate", "Continuity and Change",
          "Cleveland's victory made him the first Democrat elected president since",
          ["James Buchanan in 1856", "Franklin Pierce in 1852", "Andrew Johnson in the 1864 vote", "Samuel J. Tilden in 1876"],
          ["Correct. Buchanan was the last Democrat to win the presidency before the Civil War.", "Pierce was elected in 1852, but Buchanan won after him in 1856.", "Johnson was elected vice president in 1864 on the National Union ticket, and Lincoln was president.", "Tilden won the popular vote in 1876 but lost the electoral vote to Hayes."]),
        mcq("t613-m05", "t613-s2", "easy", null,
          "The cartoonist most likely wanted to persuade voters to",
          ["reject free coinage of silver", "accept an income tax on large fortunes", "support the breakup of trusts", "demand lower tariffs on imported goods"],
          ["Correct. Puck backed the gold standard and drew free silver as a monster whose aim was \"repudiation.\"", "The cartoon does not mention taxes.", "The cartoon does not mention trusts.", "The cartoon does not mention the tariff."]),
        mcq("t613-m06", "t613-s2", "moderate", "Causation",
          "Which groups most strongly supported the policy shown as the monster?",
          ["Western silver miners and indebted farmers", "Eastern bankers and creditors", "Northern factory owners who sold goods abroad", "Civil service reformers in the Northeast"],
          ["Correct. Miners wanted a higher price for silver, and farmers wanted rising prices that would ease their debts.", "Bankers and creditors preferred the gold standard, because cheaper money would reduce the value of their loans.", "Factory owners were mostly Republicans who favored the gold standard.", "Civil service reformers were concerned with patronage and did not make silver their main cause."]),
        mcq("t613-m07", "t613-s2", "easy", null,
          "Which law, passed after the election of 1896, confirmed the gold standard?",
          ["The Gold Standard Act of 1900", "The Bland-Allison Act of 1878", "The Sherman Silver Purchase Act of 1890", "The Pendleton Act of 1883"],
          ["Correct. McKinley won in 1896, and Congress made gold the standard of value in 1900.", "The Bland-Allison Act required the government to buy silver.", "The Sherman Silver Purchase Act of 1890 also increased silver purchases.", "The Pendleton Act dealt with the civil service."]),
        mcq("t613-m08", "t613-s2", "difficult", "Continuity and Change",
          "Which was a long-term effect of the election of 1896?",
          ["Republicans won most presidential elections for three decades", "The Populist Party replaced the Democratic Party as a major party", "The Democratic Party abandoned silver and won the next five elections", "Congress enacted a federal income tax within a year"],
          ["Correct. Republicans won the presidency in 1896, 1900, 1904, and 1908, and again from 1920 to 1928, while the Populists faded after joining Bryan's campaign.", "The Populists merged into Bryan's campaign and faded as a party.", "Democrats nominated Bryan again in 1900 and 1908 and lost.", "The income tax came with the Sixteenth Amendment, ratified in 1913."]),
        { id: "t613-q1a", skill: "u6", type: "fr", set: "t613-s3", part: "SAQ 1", sub: "a", topic: "6.13",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between Historian A's and Historian B's interpretations of national politics in the Gilded Age.",
          earns: "Describes a difference: A sees politics as stalled, corrupt, and without answers, while B sees it as lively, high in turnout, and able to pass real laws.",
          yes: ["Historian A sees Gilded Age politics as stalled and full of patronage, while Historian B sees it as lively with real debates and new laws.", "A says few leaders answered the problems of industry, while B says Congress passed major laws on civil service, railroads, and trusts."],
          no: ["Both historians discuss the parties (not a difference).", "Historian B is more positive (does not explain the difference in the claim)."],
          example: "Historian A argues that Gilded Age politics was stalled, with patronage and scandal and few answers to industrial problems. Historian B argues that it was lively, with high turnout and laws such as the Pendleton Act and the Interstate Commerce Act.",
          notExample: "Both historians write about the Gilded Age." },
        { id: "t613-q1b", skill: "u6", type: "fr", set: "t613-s3", part: "SAQ 1", sub: "b", topic: "6.13",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the period from 1865 to 1898 that is not mentioned in the passages and that supports Historian A's interpretation.",
          earns: "Explains evidence of corruption or stalemate, such as the Tweed Ring, the Whiskey Ring, the Star Route frauds, the spoils system, or close elections with little action on industrial problems.",
          yes: ["The Tweed Ring in New York City stole millions from the city through false contracts, which showed corruption in politics.", "The spoils system gave federal jobs to party supporters, which led to the assassination of President Garfield by a disappointed office seeker in 1881."],
          no: ["The Pendleton Act of 1883 reformed the civil service (supports B, not A).", "Politicians were not always honest (too general)."],
          example: "The Tweed Ring in New York City took millions of dollars from the city through false contracts and padded bills in the 1860s and 1870s. This supports Historian A, because it shows how political machines used public business for private gain.",
          notExample: "Some people disliked politics." },
        { id: "t613-q1c", skill: "u6", type: "fr", set: "t613-s3", part: "SAQ 1", sub: "c", topic: "6.13",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the period from 1865 to 1898 that is not mentioned in the passages and that supports Historian B's interpretation.",
          earns: "Explains evidence of lively politics, such as high voter turnout, the rise of the Populist Party and the election of 1896, the debate over free silver, or Greenback and labor parties.",
          yes: ["The Populist Party formed in 1892 and won over a million votes for its candidate, which showed that voters could choose new programs.", "The election of 1896 turned on the debate over free silver and drew a very high turnout."],
          no: ["The Tweed Ring stole from New York City (supports A).", "Presidents had little power (supports A)."],
          example: "The Populist Party formed in 1892 and its candidate, James Weaver, won more than a million votes and several states. This supports Historian B, because farmers and workers used elections to push for new policies such as railroad regulation and a looser money supply.",
          notExample: "People voted in elections." },
      ] },
  ],
};
