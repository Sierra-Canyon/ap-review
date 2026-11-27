// AP U.S. History, Unit 7 topic quiz 7.4: The Progressives.
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.4", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t74-s1": {
    id: "t74-s1", name: "Next!, Puck, 1904", intro: "Use the image below to answer the questions that follow.", label: "Image",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u7-next-octopus.jpg", alt: "A two-page color cartoon. A huge green octopus whose head is a round red oil storage tank marked Standard Oil sits in the middle of the map of the country, its eyes glaring. Its tentacles wrap around the dome of the United States Capitol, a state house, and other industries; in the lower right a small man in a suit is crushed to the ground in its coils. The labels on the tentacles are too small to read at page width. Another long tentacle stretches across open ground toward the White House in the lower left, which it has not yet reached. An oil derrick stands beside the tank. The title, Next!, implies the White House is the octopus's next target.",
        caption: "A Puck centerfold by Udo Keppler, published in September 1904 during the presidential campaign, two years after Ida Tarbell began her magazine exposé of John D. Rockefeller's Standard Oil Company.",
        credit: "Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-25884", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2001695241/" },
      { cite: "Udo J. Keppler, \"Next!,\" Puck, vol. 56, no. 1436, September 7, 1904, centerfold. Library of Congress.", url: "https://www.loc.gov/item/2001695241/", kind: "primary" },
    ] }],
  },
  "t74-s2": {
    id: "t74-s2", name: "Sinclair's The Jungle, 1906", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "There would be meat that had tumbled out on the floor, in the dirt and sawdust, where the workers had tramped and spit uncounted billions of consumption germs. There would be meat stored in great piles in rooms; and the water from leaky roofs would drip over it, and thousands of rats would race about on it. It was too dark in these storage places to see well, but a man could run his hand over these piles of meat and sweep off handfuls of the dried dung of rats. These rats were nuisances, and the packers would put poisoned bread out for them; they would die, and then rats, bread, and meat would go into the hoppers together. This is no fairy story and no joke; the meat would be shovelled into carts ..." },
      { cite: "Upton Sinclair, The Jungle (New York: Doubleday, Page, 1906), chapter 14, as published on Wikisource.", url: "https://en.wikisource.org/wiki/The_Jungle/Chapter_14", kind: "primary" },
    ] }],
  },
  "t74-s3": {
    id: "t74-s3", name: "Steffens on city government, 1904", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "But no one class is at fault, nor any one breed, nor any particular interest or group of interests. The misgovernment of the American people is misgovernment by the American people. ... The “foreign element” excuse is one of the hypocritical lies that save us from the clear sight of ourselves. ... The typical business man is a bad citizen; he is busy. ... I found him buying boodlers in St. Louis, defending grafters in Minneapolis, originating corruption in Pittsburgh, sharing with bosses in Philadelphia, deploring reform in Chicago, and beating good government with corruption funds in New York." },
      { cite: "Lincoln Steffens, The Shame of the Cities (New York: McClure, Phillips, 1904), \"Introduction; and Some Conclusions,\" as published on Wikisource.", url: "https://en.wikisource.org/wiki/The_Shame_of_the_Cities/Introduction", kind: "primary" },
    ] }],
  },
  "t74-s4": {
    id: "t74-s4", name: "Group of spinners in Elk Cotton Mills, 1910", intro: "Use the image below to answer all parts of the question that follows.", label: "Image",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u7-hine-elk-cotton-mills.jpg", alt: "A sepia photograph of about twenty children and teenagers posed on and beside the wooden steps of a brick mill building. Most are girls in plain, worn work dresses and aprons, some barefoot; the oldest look about sixteen and the youngest in front look no older than seven or eight. Two small boys in caps and work clothes stand at the ends of the front row, one in overalls and one in knee pants with suspenders. None of the children smile. Dirt and scraps of cotton lie on the bare ground in front.",
        caption: "A photograph taken by Lewis Hine in November 1910 at a cotton mill in Fayetteville, Tennessee, for the National Child Labor Committee. Hine's caption notes that the youngest girl hardly knew her name and that the youngest boy earned ten cents a day per side of spinning frame he tended.",
        credit: "Library of Congress, Prints and Photographs Division, National Child Labor Committee Collection, LC-DIG-nclc-01899", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2018673892/" },
      { cite: "Lewis W. Hine, \"Group of spinners in Elk Cotton Mills. Youngest girl hardly knew her name. Youngest boy runs two sides at ten cents each a day. Location: Fayetteville, Tennessee,\" National Child Labor Committee, November 1910. Library of Congress.", url: "https://www.loc.gov/item/2018673892/", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t74", name: "Topic 7.4 Quiz: The Progressives", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t74-m01", "t74-s1", "easy", null, "Which group of reformers most shared the concern shown in the cartoon?",
          ["Muckrakers such as Ida Tarbell, who exposed Standard Oil's power", "Settlement-house workers such as Jane Addams, who aided immigrants", "Temperance leaders, who sought a ban on alcohol", "Conservationists such as Gifford Pinchot, who sought to protect forests"],
          ["Correct. Tarbell's 1902 to 1904 magazine series on Standard Oil helped fuel public alarm about trusts, and the cartoon voices that alarm.", "Addams and other settlement workers focused on urban poverty and immigrants.", "Temperance leaders campaigned against alcohol, not against the power of business.", "Pinchot and other conservationists worked on land and forest policy."]),
        mcq("t74-m02", "t74-s1", "moderate", "Causation", "Which later federal action was aimed most directly at the corporate size and power that the cartoon attacks?",
          ["The 1911 Supreme Court order breaking up Standard Oil under the Sherman Act", "The 1887 law creating the Interstate Commerce Commission to oversee railroads", "The 1913 law creating the Federal Reserve System to supervise banks", "The 1906 law setting federal standards for the safety of foods and drugs"],
          ["Correct. In 1911 the Court upheld a lower court and ordered Standard Oil dissolved into separate companies under the Sherman Antitrust Act, which the Roosevelt and Taft administrations enforced.", "The Interstate Commerce Act came in 1887, long before the cartoon.", "The Federal Reserve Act (1913) reformed banking and was not aimed at a single trust.", "The Pure Food and Drug Act (1906) addressed unsafe products, not corporate size."]),
        mcq("t74-m03", "t74-s1", "difficult", "Comparison", "Which statement best compares the cartoon's concern with that of the Populists of the 1890s?",
          ["Both feared that concentrated economic power threatened democratic government.", "The cartoon favored breaking up trusts, while the Populists opposed all regulation.", "Both defended trusts as a benefit to consumers.", "The cartoon wanted business free of regulation, while the Populists wanted government action."],
          ["Correct. Populists attacked railroads and banks and Keppler attacks Standard Oil, both warning that great wealth could capture the government.", "The Populists called for federal action, including regulation of railroads, so they did not oppose all regulation.", "Neither the cartoonist nor the Populists defended trusts.", "This reverses the groups: the cartoon criticizes a trust, and the Populists wanted government action."]),
        mcq("t74-m04", "t74-s2", "easy", "Causation", "Which result most directly followed the public reaction to this book?",
          ["Congress passed the Meat Inspection Act and the Pure Food and Drug Act.", "Congress broke up the large meatpacking companies under the Sherman Act.", "Congress required state governments to inspect all meat sold in the country.", "Meatpacking workers won the right to join unions in every state."],
          ["Correct. Sinclair's novel, published in 1906, added pressure on Congress, which passed both laws on June 30, 1906.", "The packers were not broken up in 1906, and the government dealt with them through inspection.", "The Meat Inspection Act created federal inspection, not state inspection.", "Workers in meatpacking did not gain a nationwide union right in 1906."]),
        mcq("t74-m05", "t74-s2", "moderate", "Comparison", "Sinclair, a socialist, wrote the novel mainly to",
          ["expose the harsh conditions faced by immigrant packinghouse workers.", "persuade Congress to pass a federal food inspection law for consumers.", "defend the meatpacking companies against unfair criticism from the press.", "promote the conservation of western lands, forests, and rivers."],
          ["Correct. Sinclair meant the book to show the suffering of immigrant workers and to win support for socialism.", "Federal inspection was the result readers demanded, not Sinclair's chief aim.", "The excerpt condemns the packers' methods.", "Conservation of western lands was a separate Progressive cause."]),
        mcq("t74-m06", "t74-s2", "difficult", "Causation", "Which statement best explains why the novel led to federal laws even though Sinclair wrote it to promote socialism?",
          ["Readers reacted mostly to the danger to their food, not to the workers' plight.", "President Roosevelt shared Sinclair's socialism and endorsed it in Congress.", "Congress accepted Sinclair's argument for public ownership of the packing industry.", "The book was first issued as an official report of a government agency."],
          ["Correct. Many readers were alarmed about the safety of their food, and that public alarm moved Congress to regulate the industry.", "Roosevelt favored regulation, not socialism, and he sent investigators to check Sinclair's claims.", "Congress passed inspection laws and did not bring the industry under public ownership.", "The Jungle was a novel published by a private press, not a government report."]),
        mcq("t74-m07", "t74-s3", "moderate", "Comparison", "The excerpt most directly rejects the explanation that city corruption was caused by",
          ["immigrant voters in the big cities.", "big business leaders in the cities.", "the American people as a whole.", "bosses and boodlers in city halls."],
          ["Correct. Steffens calls the \"foreign element\" excuse one of the \"hypocritical lies\" and says the misgovernment is by the American people.", "Steffens names the big business man as a leading source of corruption, so he does not reject that explanation.", "Steffens argues the blame belongs to the American people in general.", "Steffens describes business men buying, defending, and sharing with bosses and boodlers."]),
        mcq("t74-m08", "t74-s3", "difficult", "Continuity and Change", "Which Progressive reform most directly responded to the problem Steffens describes?",
          ["Commission and city manager forms of city government", "The Seventeenth Amendment's direct election of senators", "The Sixteenth Amendment's authorization of an income tax", "The Pendleton Civil Service Act's merit system for federal jobs"],
          ["Correct. Progressives in cities such as Galveston and Dayton replaced the old machine-run councils with commissions and city managers, aiming at honest and efficient city government.", "The Seventeenth Amendment (1913) addressed how senators were chosen, not city governments.", "The Sixteenth Amendment (1913) concerned federal taxation.", "The Pendleton Act (1883) concerned federal jobs and came before the Progressive Era."]),
        { id: "t74-q1a", skill: "u7", type: "fr", set: "t74-s4", part: "SAQ 3", sub: "a", topic: "7.4",
          lead: "Use the image below to answer all parts of the question that follows.",
          prompt: "Identify ONE reform that the photograph was meant to support.",
          earns: "Identifies a reform such as laws that banned or limited child labor.",
          yes: ["Laws that banned child labor.", "State or federal limits on the hours and ages of working children."],
          no: ["Higher wages for mill owners (opposite of the photograph's purpose).", "Photography is a way of seeing history (does not name a reform)."],
          example: "The photograph was meant to support laws that would ban or limit child labor in factories and mills.", notExample: "The photograph was meant to support lower taxes for mill owners." },
        { id: "t74-q1b", skill: "u7", type: "fr", set: "t74-s4", part: "SAQ 3", sub: "b", topic: "7.4",
          lead: "Use the image below to answer all parts of the question that follows.",
          prompt: "Explain ONE way, other than photography, that Progressive reformers worked to end child labor between 1900 and 1920.",
          earns: "Explains an action such as lobbying state legislatures for child labor laws, forming the National Child Labor Committee, or winning the Keating-Owen Act of 1916.",
          yes: ["Reformers lobbied state legislatures, and many states passed laws setting a minimum working age.", "Reformers in the National Child Labor Committee pressed Congress, which passed the Keating-Owen Act of 1916 to bar goods made by children from interstate commerce."],
          no: ["Reformers took photographs (the question asks for something other than photography).", "Reformers wanted children to go to school (a goal, not an action)."],
          example: "Reformers in the National Child Labor Committee lobbied Congress, and in 1916 Congress passed the Keating-Owen Act, which barred the interstate sale of goods made by young children.", notExample: "Reformers took more photographs of children at work." },
        { id: "t74-q1c", skill: "u7", type: "fr", set: "t74-s4", part: "SAQ 3", sub: "c", topic: "7.4",
          lead: "Use the image below to answer all parts of the question that follows.",
          prompt: "Explain ONE reason that efforts to end child labor met resistance or had limited success before 1920.",
          earns: "Explains a reason such as the Supreme Court's decision in Hammer v. Dagenhart (1918), employers' wish for cheap labor, or poor families' need for children's wages.",
          yes: ["In Hammer v. Dagenhart (1918) the Supreme Court struck down the Keating-Owen Act, which limited the federal government's power to act.", "Many poor families depended on their children's wages, and mill owners wanted cheap labor, so some people opposed the laws."],
          no: ["Reformers did not care about the issue (false).", "The laws were not popular (does not give a reason)."],
          example: "In Hammer v. Dagenhart (1918), the Supreme Court struck down the Keating-Owen Act and ruled that Congress could not use its power over interstate commerce to ban goods made by child labor.", notExample: "Child labor ended in 1900 so there was no resistance." },
      ] },
  ],
};
