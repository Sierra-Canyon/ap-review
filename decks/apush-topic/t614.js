// AP U.S. History, Unit 6 topic quiz 6.14: Continuity and Change during the Period.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u6", type: "mcq", set, topic: "6.14", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t614-s1": {
    id: "t614-s1", name: "Grant's second inaugural address, 1873", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `The effects of the late civil strife have been to free the slave and make him a citizen. Yet he is not possessed of the civil rights which citizenship should carry with it. This is wrong, and should be corrected. To this correction I stand committed, so far as Executive influence can avail. ... and, by a humane course, to bring the aborigines of the country under the benign influences of education and civilization. It is either this or war of extermination ... Can not the Indian be made a useful and productive member of society by proper teaching and treatment? ... It has been, and is, my earnest desire to correct abuses that have grown up in the civil service of the country.` },
      { cite: "Ulysses S. Grant, Inaugural Address, March 4, 1873. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/inaugural-address-37", kind: "primary" },
    ] }],
  },
  "t614-s2": {
    id: "t614-s2", name: "Change and continuity, 1865 to 1898", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: `Between 1865 and 1898 the United States changed from a country of mostly farms and small towns into one with large factories, national railroad lines, and growing cities. Millions of immigrants and rural migrants took industrial jobs. Yet some beliefs lasted. Many Americans still prized self-reliance and thought government should do little, even as Congress gave land to railroads, set tariffs to protect manufacturers, and, late in the period, passed the Interstate Commerce Act and the Sherman Antitrust Act. Farmers and workers answered the changes by forming groups such as the Grange, the Farmers' Alliances, the Knights of Labor, and the American Federation of Labor.` },
      PRACTICE,
    ] }],
  },
  "t614-s3": {
    id: "t614-s3", name: "Two historians on the Gilded Age", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Historian A", blocks: [
        { p: `The decades after 1865 brought a revolution in everyday life. Railroads and telegraph lines tied the country into one market, the telephone and electric light appeared in cities, and giant factories made goods that had once been made by hand. Millions of people left farms and foreign villages to work for wages in cities. Americans in 1898 lived in a world that would have been hard to imagine in 1865.` },
        PRACTICE,
      ] },
      { title: "Historian B", blocks: [
        { p: `For most Americans, change in the Gilded Age was slower and more uneven than it appears. In 1900 farming was still the largest single occupation, and the majority of Americans still lived in rural areas. In the South, sharecropping and the crop lien kept many families tied to the land. Older ideas about work, family, and race lasted, and many people felt the new industrial order only at the edges of their lives.` },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t614", name: "Topic 6.14 Quiz: Continuity and Change during the Period", group: "Unit 6: 1865 to 1898",
      items: [
        mcq("t614-m01", "t614-s1", "easy", null,
          "Which amendment made formerly enslaved people citizens?",
          ["The Fourteenth Amendment", "The Thirteenth Amendment", "The Fifteenth Amendment", "The Nineteenth Amendment"],
          ["Correct. The Fourteenth Amendment, ratified in 1868, defined citizenship to include people born in the United States.", "The Thirteenth Amendment abolished slavery.", "The Fifteenth Amendment barred denying the vote because of race.", "The Nineteenth Amendment, in 1920, protected women's right to vote."]),
        mcq("t614-m02", "t614-s1", "moderate", "Continuity and Change",
          "Which later policy most closely continued the approach to Native Americans that Grant describes?",
          ["The Dawes Act of 1887, with its farm allotments", "The Indian Removal Act of 1830, with its forced moves", "The Indian Reorganization Act of 1934, with its tribal rule", "The Louisiana Purchase of 1803, with its new lands"],
          ["Correct. The Dawes Act aimed to turn Native Americans into farmers and citizens, through allotments of land and education.", "The Removal Act came decades before Grant's speech.", "The Indian Reorganization Act of 1934 ended allotment and supported tribal governments, which reversed the approach.", "The Louisiana Purchase was a land purchase from France and was not a Native policy."]),
        mcq("t614-m03", "t614-s1", "difficult", "Causation",
          "Which event most directly led Congress to pass a law that carried out the civil service reform Grant mentions?",
          ["The assassination of Garfield in 1881", "The Haymarket bombing in Chicago in 1886", "The Pullman Strike near Chicago in 1894", "The Crédit Mobilier railroad scandal of 1872"],
          ["Correct. Garfield was shot by a disappointed office seeker in 1881, which led to the Pendleton Act of 1883.", "The Haymarket bombing grew out of a labor dispute in Chicago.", "The Pullman Strike was a railroad strike, and it led to federal injunctions.", "The Crédit Mobilier scandal exposed corruption in the railroad business but came before Grant's speech and did not lead to a civil service law."]),
        mcq("t614-m04", "t614-s1", "moderate", "Continuity and Change",
          "Which statement best describes how federal protection of the rights of Black Americans changed from 1873 to 1898?",
          ["It weakened as courts limited federal power and Congress lost interest", "It expanded as Congress passed new enforcement laws every decade", "It stayed about the same under each president and Congress", "It passed to the states with federal money set aside to enforce it"],
          ["Correct. Decisions such as the Civil Rights Cases (1883) and Plessy v. Ferguson (1896) limited federal protection, and Congress did not act.", "The major enforcement laws were passed in 1870 and 1871, and later Congresses passed none of similar force.", "Federal protection changed greatly after Reconstruction ended in 1877.", "No federal funding program passed enforcement to the states."]),
        mcq("t614-m05", "t614-s2", "easy", "Continuity and Change",
          "Which was a change between 1865 and 1898?",
          ["A growing share of Americans lived in large cities", "Most Americans left farms for factory jobs", "The federal government stopped helping business", "Immigration to the United States came to an end"],
          ["Correct. Cities grew quickly as factories, railroads, and immigration drew people to them.", "Even in 1900, a majority of Americans lived in rural areas.", "The government continued to help business through tariffs and land grants.", "Immigration rose in the 1880s and continued afterward."]),
        mcq("t614-m06", "t614-s2", "moderate", "Continuity and Change",
          "Which was a continuity throughout the period?",
          ["Many Americans valued self-reliance and limited government", "The federal government set wages and hours for industrial workers", "The South ended its dependence on cotton agriculture", "State governments gave up all control of railroads"],
          ["Correct. The passage notes that many Americans still prized self-reliance and thought government should do little.", "The federal government did not set wages and hours for industrial workers in this period.", "The South remained dependent on cotton, through sharecropping and crop liens.", "States still regulated many railroad matters, as in the Granger laws."]),
        mcq("t614-m07", "t614-s2", "difficult", null,
          "Which statement best describes the role of the national government in the economy in this period?",
          ["It aided business with grants and tariffs, then began regulating", "It stayed out of the economy and left it to the market until 1898", "It owned the major railroads and ran them for the public", "It set the prices and wages paid in major industries"],
          ["Correct. Congress gave land to railroads and set protective tariffs, and then passed the Interstate Commerce Act and the Sherman Antitrust Act.", "This oversimplifies, since the government aided business throughout the period and began some regulation.", "The railroads stayed in private hands.", "The government did not set prices and wages for industrial goods."]),
        mcq("t614-m08", "t614-s2", "easy", null,
          "Which pair of organizations formed in response to the economic changes of the period?",
          ["The Grange and the Knights of Labor, both founded by 1870", "The NAACP and the Industrial Workers of the World", "The Federal Reserve and the Federal Trade Commission", "The Whig Party and the Free Soil Party"],
          ["Correct. Farmers formed the Grange in 1867 and workers built the Knights of Labor in the 1870s and 1880s.", "The NAACP (1909) and the IWW (1905) were founded after 1898.", "The Federal Reserve (1913) and the Federal Trade Commission (1914) were created in the Progressive Era.", "The Whig and Free Soil parties were earlier parties from the 1830s and 1840s."]),
        { id: "t614-q1a", skill: "u6", type: "fr", set: "t614-s3", part: "SAQ 1", sub: "a", topic: "6.14",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between Historian A's and Historian B's interpretations of change in the Gilded Age.",
          earns: "Describes a difference: A argues that the period brought a revolution in everyday life, while B argues that change was slower and more uneven for most Americans.",
          yes: ["Historian A says the Gilded Age was a revolution in daily life, while Historian B says that for most people change was slow and uneven.", "A stresses new technology and wage work, while B stresses that farming, rural life, and older ideas lasted."],
          no: ["Both historians write about railroads and farms (not a difference).", "Historian A is more positive (does not describe the claim)."],
          example: "Historian A argues that railroads, electric light, and giant factories brought a revolution in everyday life. Historian B argues that for most Americans change was slow and uneven, since farming and rural life remained common and older ideas lasted.",
          notExample: "The Gilded Age was a time of change." },
        { id: "t614-q1b", skill: "u6", type: "fr", set: "t614-s3", part: "SAQ 1", sub: "b", topic: "6.14",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the period from 1865 to 1898 that is not mentioned in the passages and that supports Historian A's interpretation.",
          earns: "Explains evidence of rapid change, such as the growth of Chicago and New York, the Bessemer process and steel, the standard time zones adopted by railroads in 1883, or the arrival of millions of immigrants.",
          yes: ["Railroads adopted standard time zones in 1883, which showed how a national rail system changed how Americans kept time.", "Cities such as Chicago grew from small towns into large industrial centers within a few decades."],
          no: ["Many farmers stayed on the land (supports B).", "Sharecropping spread in the South (supports B)."],
          example: "In 1883 the railroads adopted standard time zones for the whole country. This supports Historian A, because it shows that the national rail system changed even how Americans kept time.",
          notExample: "There were many changes." },
        { id: "t614-q1c", skill: "u6", type: "fr", set: "t614-s3", part: "SAQ 1", sub: "c", topic: "6.14",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE piece of evidence from the period from 1865 to 1898 that is not mentioned in the passages and that supports Historian B's interpretation.",
          earns: "Explains evidence of continuity, such as Jim Crow laws that kept racial hierarchy, the many Americans who still worked on farms, or a continuing belief in self-reliance and limited government.",
          yes: ["Southern states passed Jim Crow laws and the Supreme Court upheld segregation in Plessy v. Ferguson in 1896, which kept racial hierarchy in place.", "Most Americans still lived in rural areas and worked in farming in 1900, so their daily lives changed less."],
          no: ["Chicago grew rapidly (supports A).", "Electric lights spread in cities (supports A)."],
          example: "Southern states passed Jim Crow laws, and the Supreme Court upheld separate facilities in Plessy v. Ferguson in 1896. This supports Historian B, because older racial hierarchies lasted through the period.",
          notExample: "Some things stayed the same." },
      ] },
  ],
};
