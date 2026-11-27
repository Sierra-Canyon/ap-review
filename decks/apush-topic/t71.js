// AP U.S. History, Unit 7 topic quiz 7.1: Contextualizing the Period.
import { bars } from "../../plot.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.1", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t71-s1": {
    id: "t71-s1", name: "Americans who served in three wars", intro: "Use the chart below to answer the questions that follow.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["Spanish-American War", "World War I", "World War II"], values: [307, 4735, 16113], y: [0, 18000], step: 3000, yname: "Americans who served (thousands)", fmt: (v) => v.toLocaleString("en-US"), alt: "Bar chart of the number of Americans who served in three wars, in thousands: Spanish-American War 307, World War I 4,735, World War II 16,113.", width: 520 }), caption: "Total U.S. servicemembers worldwide, in thousands." },
      { table: { head: ["War", "Total U.S. servicemembers"], rows: [["Spanish-American War (1898 to 1902)", "306,760"], ["World War I (1917 to 1918)", "4,734,991"], ["World War II (1941 to 1945)", "16,112,566"]] } },
      { cite: "U.S. Department of Veterans Affairs, Office of Public Affairs, America's Wars (fact sheet, November 2023), \"Total U.S. Servicemembers (Worldwide).\" The chart rounds to thousands.", url: "https://www.va.gov/opa/publications/factsheets/fs_americas_wars.pdf", kind: "data" },
    ] }],
  },
  "t71-s2": {
    id: "t71-s2", name: "A nation transformed, 1890 to 1945", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Between 1890 and 1945, the United States changed at home and abroad. Industry and cities grew, and by 1920 more Americans lived in cities and towns than in the countryside. Reformers known as Progressives pressed governments to regulate business and protect workers and consumers. The Great Depression of the 1930s led the federal government to take on duties it had never held, from supervising banks to paying old-age pensions. Abroad, the war with Spain in 1898 brought the nation overseas territory, and two world wars made it a leading power. Many Americans questioned these changes, and the argument over how far the government and the nation should reach has never fully ended." },
      PRACTICE,
    ] }],
  },
  "t71-s3": {
    id: "t71-s3", name: "Holmes dissenting in Lochner v. New York, 1905", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "This case is decided upon an economic theory which a large part of the country does not entertain. ... The Fourteenth Amendment does not enact Mr. Herbert Spencer's Social Statics. ... Some of these laws embody convictions or prejudices which judges are likely to share. Some may not. But a constitution is not intended to embody a particular economic theory, whether of paternalism and the organic relation of the citizen to the State or of laissez faire. It is made for people of fundamentally differing views ..." },
      { cite: "Justice Oliver Wendell Holmes Jr., dissenting opinion, Lochner v. New York, 198 U.S. 45 (1905), which struck down a New York law limiting the hours bakers could work.", url: "https://en.wikisource.org/wiki/Lochner_v._New_York/Dissent_Holmes", kind: "primary" },
    ] }],
  },
  "t71-s4": {
    id: "t71-s4", name: "Radio stations on the air, 1921 to 1940", intro: "Use the chart below to answer all parts of the question that follows.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1921", "1922", "1923", "1925", "1927", "1930", "1935", "1940"], values: [5, 30, 556, 571, 681, 618, 585, 765], y: [0, 800], step: 200, yname: "Radio stations", alt: "Bar chart of the number of radio stations in the United States in selected years: 1921, 5; 1922, 30; 1923, 556; 1925, 571; 1927, 681; 1930, 618; 1935, 585; 1940, 765.", width: 560 }), caption: "Number of radio stations in the United States, selected years." },
      { table: { head: ["Year", "Stations"], rows: [["1921", "5"], ["1922", "30"], ["1923", "556"], ["1925", "571"], ["1927", "681"], ["1930", "618"], ["1935", "585"], ["1940", "765"]] } },
      { cite: "Carole E. Scott, \"The History of the Radio Industry in the United States to 1940,\" EH.Net Encyclopedia, Table 1, \"Number of Radio Stations in the US, 1921-1940\" (the table cites Sterling and Kittross, 1978, p. 510).", url: "https://eh.net/encyclopedia/the-history-of-the-radio-industry-in-the-united-states-to-1940/", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t71", name: "Topic 7.1 Quiz: Contextualizing the Period", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t71-m01", "t71-s1", "easy", "Continuity and Change", "Which conclusion about the years from 1898 to 1945 does the chart best support?",
          ["American military service grew sharply from one war to the next.", "Fewer Americans served in each war than in the one before.", "The United States relied on volunteers alone in all three of its wars.", "Military service stayed limited to a small professional army."],
          ["Correct. The bars rise from about 307,000 in the Spanish-American War to about 4.7 million in World War I and 16.1 million in World War II.", "This reverses the chart, which rises in every step.", "The chart does not show how troops were raised, and both world wars used a draft.", "The chart shows millions serving in the world wars, far beyond a small professional force."]),
        mcq("t71-m02", "t71-s1", "moderate", "Causation", "Which development most directly explains the rise from the first bar to the second?",
          ["The Selective Service Act of 1917 drafted millions of American men for the European war.", "The Roosevelt Corollary required large American garrisons across Latin America.", "The Open Door notes committed American troops to defend China's borders.", "The Neutrality Acts expanded the army to defend the Western Hemisphere."],
          ["Correct. The Selective Service Act of 1917 let the government draft men, so the army grew from a small force to millions within a year or two.", "The Roosevelt Corollary (1904) justified intervention in the Caribbean but did not create a mass army.", "The Open Door notes (1899 and 1900) were diplomatic statements and carried no troop commitment.", "The Neutrality Acts came in the 1930s, after World War I, and aimed to keep the nation out of war."]),
        mcq("t71-m03", "t71-s1", "difficult", "Causation", "The rise from the second bar to the third is best explained by",
          ["a two-front global war that brought a peacetime draft and total mobilization.", "the League of Nations' rule that members supply troops for collective security.", "a growing overseas empire that needed a garrison in every colony.", "a postwar Red Scare that led Congress to build a large standing army."],
          ["Correct. War in Europe and Asia led to the first peacetime draft in 1940 and, after Pearl Harbor in 1941, to mobilization of the whole economy.", "The United States never joined the League of Nations, which also had no troop rule of that kind.", "The overseas possessions won in 1898 were held by small forces and cannot account for 16 million service members.", "The Red Scare of 1919 and 1920 targeted radicals and did not produce a large standing army."]),
        mcq("t71-m04", "t71-s2", "easy", null, "Which law is the best example of the business regulation the passage describes?",
          ["The Meat Inspection Act of 1906", "The Homestead Act of 1862", "The Dawes Act of 1887", "The Pendleton Civil Service Act of 1883"],
          ["Correct. Progressives pushed Congress to pass the Meat Inspection Act (1906), which set federal standards for packing plants after Upton Sinclair's The Jungle.", "The Homestead Act (1862) gave western land to settlers and was not business regulation.", "The Dawes Act (1887) divided Native American lands into individual plots.", "The Pendleton Act (1883) created a merit system for federal jobs, before the period begins."]),
        mcq("t71-m05", "t71-s2", "moderate", null, "The overseas territory the passage mentions was gained mainly through",
          ["a war with Spain that ended with the Treaty of Paris of 1898.", "a purchase from Russia under the Alaska treaty of 1867.", "a treaty with Britain that settled the Oregon boundary in 1846.", "a purchase of land from France in the Louisiana Purchase."],
          ["Correct. The Treaty of Paris (1898) gave the United States Puerto Rico, Guam, and the Philippines.", "The purchase of Alaska (1867) came before the war with Spain and is not what the passage describes.", "The Oregon treaty (1846) divided a continental boundary and gained no overseas land.", "The Louisiana Purchase (1803) added land in North America, not overseas territory."]),
        mcq("t71-m06", "t71-s2", "difficult", "Continuity and Change", "Which statement best describes a continuity reflected in the passage's last sentence?",
          ["Americans repeatedly argued over how far their government should reach.", "Most Americans favored a larger federal government in every single decade.", "The argument over federal power ended once the Progressive Era was over.", "The debate over the nation's role abroad ended once the war with Spain was won."],
          ["Correct. Debates over regulation, relief, empire, and war continued from the Progressive Era through the New Deal and World War II.", "Support for federal power was not steady: the 1920s favored limited government and voters often resisted the New Deal.", "The argument continued in the 1930s over the New Deal, so it did not end with the Progressive Era.", "The debate over the nation's role abroad continued through the League fight, isolationism, and World War II."]),
        mcq("t71-m07", "t71-s3", "difficult", "Continuity and Change", "Which later development most clearly reflects the view Holmes expressed?",
          ["In 1937 the Court upheld a state minimum wage law in West Coast Hotel Co. v. Parrish.", "In 1935 the Court struck down the National Industrial Recovery Act in the Schechter case.", "In 1895 the Court limited the Sherman Act in United States v. E. C. Knight Co.", "In 1896 the Court upheld segregation in Plessy v. Ferguson."],
          ["Correct. In West Coast Hotel v. Parrish (1937) the Court accepted state economic regulation, as Holmes had urged in 1905.", "Schechter Poultry (1935) overturned a New Deal law, which is the kind of judicial limit on regulation Holmes opposed.", "E. C. Knight (1895) narrowed federal power over monopolies, which also ran against Holmes's view.", "Plessy (1896) concerned segregation and the Equal Protection Clause and is not about economic theory."]),
        mcq("t71-m08", "t71-s3", "moderate", "Comparison", "Which group would most likely have agreed with the dissent's conclusion?",
          ["Progressive reformers who backed state laws protecting workers", "Industrialists who opposed state limits on working hours", "Followers of the Social Darwinism of Herbert Spencer", "Judges who held that the Constitution required laissez faire"],
          ["Correct. Progressive reformers backed hours and wage laws, and the dissent says courts should not block them for reasons of economic theory.", "Industrialists favored the majority's result, which struck down a law limiting hours.", "Holmes names Spencer to criticize the idea that the Constitution adopts his economics.", "The dissent rejects the claim that the Constitution embodies laissez faire."]),
        { id: "t71-q1a", skill: "u7", type: "fr", set: "t71-s4", part: "SAQ 3", sub: "a", topic: "7.1",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Identify ONE historical development in the 1920s that the chart reflects.",
          earns: "Identifies a development the sharp rise after 1922 reflects, such as the rise of commercial radio broadcasting or a new consumer technology.",
          yes: ["The spread of commercial radio broadcasting in the early 1920s.", "A new mass communications technology that became a popular consumer product."],
          no: ["The Great Depression (it began in 1929, after the main rise).", "Radio is popular (does not name a development tied to the chart)."],
          example: "The chart reflects the rapid spread of commercial radio broadcasting, as stations went from a handful in 1921 to more than 500 by 1923.", notExample: "The chart shows that the Great Depression reduced the number of stations." },
        { id: "t71-q1b", skill: "u7", type: "fr", set: "t71-s4", part: "SAQ 3", sub: "b", topic: "7.1",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE way that radio affected American society in the 1920s and 1930s.",
          earns: "Explains an effect of radio, such as a shared national culture, a new medium for advertising, or a way for political leaders to reach voters directly.",
          yes: ["Radio carried the same programs, music, and news to listeners across the country, which helped build a shared national culture.", "Radio let President Franklin Roosevelt speak to millions of voters in his fireside chats, which changed how presidents communicated."],
          no: ["Radio was invented in the 1920s (not an effect).", "Many people owned radios (describes use, not an effect on society)."],
          example: "Radio created a shared national culture, because listeners in cities and on farms heard the same news, sports, and music at the same time.", notExample: "Radio was a new technology that many Americans bought." },
        { id: "t71-q1c", skill: "u7", type: "fr", set: "t71-s4", part: "SAQ 3", sub: "c", topic: "7.1",
          lead: "Use the chart below to answer all parts of the question that follows.",
          prompt: "Explain ONE way the federal government responded to the growth of radio.",
          earns: "Explains a federal response, such as the Radio Act of 1927 (Federal Radio Commission) or the Communications Act of 1934 (Federal Communications Commission).",
          yes: ["The Radio Act of 1927 created the Federal Radio Commission to assign wave frequencies so that stations would not interfere with one another.", "The Communications Act of 1934 created the Federal Communications Commission to regulate broadcasting in the public interest."],
          no: ["The government banned radio advertising (it did not).", "Radio was regulated (too general, names no action)."],
          example: "Congress passed the Radio Act of 1927, which created the Federal Radio Commission to license stations and assign frequencies because overlapping signals had made many broadcasts unusable.", notExample: "The government stayed out of radio completely." },
      ] },
  ],
};
