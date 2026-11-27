// AP U.S. History, Unit 7 topic quiz 7.8: 1920s: Cultural and Political Controversies.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.8", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t78-s1": {
    id: "t78-s1", name: "Ku Klux Klan parade, Washington, D.C., 1926", intro: "Use the image below to answer the questions that follow.", label: "Image",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u7-klan-parade-1926.jpg", alt: "A black and white photograph taken from high above Pennsylvania Avenue. Long columns of marchers in white robes and pointed hoods fill the center of the wide avenue, stretching from the foreground far back toward the domed United States Capitol at the end of the street. Some groups march in formation shapes. Crowds of spectators line both sidewalks under the trees, and office buildings and a corner hotel stand along the route.",
        caption: "A news photograph of a march by the Ku Klux Klan, a white supremacist and nativist organization, down Pennsylvania Avenue in Washington, D.C., in September 1926. It was the second such parade in the capital in two years, taken when the revived Klan claimed millions of members.",
        credit: "Library of Congress, Prints and Photographs Division, LC-USZ62-93080", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/93513529/" },
      { cite: "National Photo Company, \"Ku Klux Klan parade, Washington, D.C., Sept. 13, 1926.\" Library of Congress.", url: "https://www.loc.gov/item/93513529/", kind: "primary" },
    ] }],
  },
  "t78-s2": {
    id: "t78-s2", name: "The indictment of John Scopes, 1925", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "That John Thomas Scopes, heretofore on the 24th day of April, 1925, in the county aforesaid, then and there, unlawfully did wilfully teach in the public schools of Rhea county, Tennessee, which said public schools are supported in part and in whole by the public school fund of the state, a certain theory and theories that deny the story of the divine creation of man as taught in the Bible, and did teach instead thereof that man has descended from a lower order of animals, he, the said John Thomas Scopes, being at the time, or prior thereto, a teacher in the public schools of Rhea county, Tennessee, aforesaid, against the peace and dignity of the state." },
      { cite: "Indictment of John Thomas Scopes, Rhea County Circuit Court, Tennessee, July Special Term, 1925, as printed in The World's Most Famous Court Trial (1925), Day 2, on Wikisource.", url: "https://en.wikisource.org/wiki/The_World%27s_Most_Famous_Court_Trial/Day_2", kind: "primary" },
    ] }],
  },
  "t78-s3": {
    id: "t78-s3", name: "Marcus Garvey on race and nations, 1923", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The world does not count races and nations that have nothing. Point me to a weak nation and I will show you a people oppressed, abused, taken advantage of by others. Show me a weak race and I will show you a people reduced to serfdom, peonage and slavery. Show me a well organized nation, and I will show you a people and a nation respected by the world. The battles of the future, whether they be physical or mental, will be fought on scientific lines, and the race that is able to produce the highest scientific development, is the race that will ultimately rule. Let us prepare today." },
      { cite: "Marcus Garvey, in Philosophy and Opinions of Marcus Garvey, compiled by Amy Jacques-Garvey (New York: Universal Publishing House, 1923), as published on Wikisource.", url: "https://en.wikisource.org/wiki/Philosophy_and_Opinions_of_Marcus_Garvey", kind: "primary" },
    ] }],
  },
  "t78-s4": {
    id: "t78-s4", name: "The 1920s: two interpretations of cultural conflict", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The cultural conflicts of the 1920s came mainly from a clash between rural, traditional America and urban, modern America. Small-town Protestants saw the growing cities, new entertainment, and scientific ideas as threats to their way of life. They won laws such as Prohibition and state limits on teaching evolution, while city dwellers resisted them. The decade's great quarrels, from the Scopes trial to the presidential campaign of 1928, followed this line between country and city." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The cultural conflicts of the 1920s came mainly from fear of immigrants and of racial and religious change, and not simply from a split between country and city. The revived Ku Klux Klan drew millions of members, including many in cities and in the North and Midwest, who feared Catholics, Jews, immigrants, and Black migrants. Congress reflected the same fear when it set immigration quotas in 1924 that favored northern and western Europeans." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t78", name: "Topic 7.8 Quiz: 1920s: Cultural and Political Controversies", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t78-m01", "t78-s1", "easy", "Causation", "Which development best explains the growth of the Klan in the 1920s?",
          ["Nativism and fear of change, including hostility to immigrants and Catholics", "Opposition to the Treaty of Versailles and the League of Nations", "Lasting anger at the policies of Reconstruction in the 1860s", "Support for the League of Nations among Protestant ministers"],
          ["Correct. The revived Klan drew on nativism, anti-Catholicism, and fear of social change, and grew rapidly after 1920.", "The Klan's growth was not about the treaty, though many of its members opposed the League.", "Reconstruction fueled the first Klan, but the 1920s Klan responded to the postwar world.", "Most Klan members opposed the League, and the Klan did not rise out of support for it."]),
        mcq("t78-m02", "t78-s1", "moderate", "Comparison", "How did the Klan of the 1920s differ from the Klan of Reconstruction?",
          ["It drew members across the nation, including the North, and marched openly.", "It focused only on stopping Black Southerners from voting in elections.", "It remained a secret society limited to former Confederate soldiers.", "It was banned by Congress in 1920 before it gained many members."],
          ["Correct. The 1920s Klan claimed millions of members in many states, and its public parades, such as the one in Washington in 1926, were a sign of its reach.", "The Klan of the 1920s also targeted Catholics, Jews, and immigrants, not only Black voters.", "The Reconstruction Klan was secret and Southern, but the 1920s Klan was national and open.", "Congress did not ban the Klan, and it declined later in the 1920s because of scandals."]),
        mcq("t78-m03", "t78-s1", "difficult", "Causation", "Which federal law of the 1920s reflected views closest to the Klan's nativism?",
          ["The Immigration Act of 1924, with national quotas favoring northern Europeans", "The Volstead Act, which enforced the ban on alcohol under Prohibition", "The Nineteenth Amendment, which guaranteed women the right to vote", "The Fordney-McCumber Tariff, which raised duties on imported goods"],
          ["Correct. The Immigration Act of 1924 cut immigration from southern and eastern Europe and barred most Asians, a policy that matched nativist views.", "The Volstead Act (1919) enforced Prohibition, which some Klan members backed, but it was not a law about immigrants.", "The Nineteenth Amendment (1920) concerned women's suffrage.", "The Fordney-McCumber Tariff (1922) was an economic measure about trade."]),
        mcq("t78-m04", "t78-s2", "easy", null, "The indictment reflects which conflict of the 1920s?",
          ["Fundamentalists against supporters of modern science", "Nativists against recent immigrants to the cities", "Labor unions against employers in the factories", "Isolationists against internationalists in the Senate"],
          ["Correct. The law that Scopes was accused of breaking barred teaching evolution, which many fundamentalists believed contradicted the Bible.", "Nativism led to the 1924 immigration law and was not the issue in this case.", "The case did not involve unions or employers.", "The case did not concern foreign policy."]),
        mcq("t78-m05", "t78-s2", "moderate", "Causation", "Which group most strongly supported laws like the one Scopes was accused of breaking?",
          ["Protestant fundamentalists who read the Bible literally", "Progressive reformers who wanted a scientific school curriculum", "Writers of the Harlem Renaissance", "Business leaders who sought mass consumption"],
          ["Correct. Fundamentalists, strongest in the South and rural areas, pushed for state laws against teaching evolution, and William Jennings Bryan helped lead the effort.", "Progressives and educators favored teaching science and opposed such laws.", "The Harlem Renaissance was an arts movement unconnected to this issue.", "Business leaders did not lead the effort against evolution."]),
        mcq("t78-m06", "t78-s2", "difficult", "Continuity and Change", "Which statement best describes the outcome and significance of the Scopes trial?",
          ["Scopes was convicted and fined, but the trial's publicity hurt the fundamentalist cause.", "Scopes was acquitted, and Tennessee repealed its law the following year.", "The Supreme Court ruled that laws against teaching evolution were unconstitutional.", "Scopes was convicted and sent to prison for a year, which ended the debate over evolution."],
          ["Correct. A jury convicted Scopes and the judge fined him $100, but the trial, with Clarence Darrow and William Jennings Bryan, drew national mockery of anti-evolution forces.", "Scopes was convicted, and Tennessee kept its law until 1967.", "The Supreme Court did not strike down such laws until Epperson v. Arkansas in 1968.", "Scopes was fined, not imprisoned, and the debate over evolution in schools continued."]),
        mcq("t78-m07", "t78-s3", "moderate", "Causation", "Which development most helped Garvey's movement gain followers in northern cities?",
          ["The Great Migration and disappointment that the war brought few gains", "The end of Prohibition and a return to legal alcohol in the cities", "The growth of the labor movement under the American Federation of Labor", "The success of the Scopes trial in changing state laws on teaching"],
          ["Correct. Many Black Southerners moved to northern cities, then met discrimination and violence, and Garvey's call for pride and self-reliance appealed to them.", "Prohibition ended in 1933, long after Garvey's movement had peaked.", "The AFL mostly excluded Black workers and was not the source of Garvey's following.", "The Scopes trial (1925) did not concern Black Americans."]),
        mcq("t78-m08", "t78-s3", "difficult", "Comparison", "How did Garvey's approach differ from that of the NAACP in the 1920s?",
          ["Garvey urged Black pride and separation, while the NAACP sought equal rights in the United States.", "Garvey favored integration into white institutions in the cities, while the NAACP favored separation.", "Garvey worked mainly through the federal courts, while the NAACP built Black-owned businesses.", "Both groups urged Black Americans to move to Africa and build a new nation there."],
          ["Correct. Garvey's Universal Negro Improvement Association promoted Black self-help and a return to Africa, while the NAACP worked for civil rights, including through the courts and against lynching.", "This reverses them: the NAACP favored integration, and Garvey favored separation.", "The NAACP used lawsuits and lobbying, while the UNIA built businesses such as the Black Star Line.", "The NAACP did not urge a move to Africa."]),
        { id: "t78-q1a", skill: "u7", type: "fr", set: "t78-s4", part: "SAQ 1", sub: "a", topic: "7.8",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the interpretation in Passage 1 and the interpretation in Passage 2 of the main source of cultural conflict in the 1920s.",
          earns: "Describes a difference: Passage 1 stresses a clash between rural tradition and urban modernity, and Passage 2 stresses fear of immigrants and of racial and religious change.",
          yes: ["Passage 1 says the main conflict was between the country and the city, while Passage 2 says it was fear of immigrants and racial and religious change.", "Passage 1 treats the Scopes trial and Prohibition as the center of conflict, while Passage 2 treats nativism and the Klan as central."],
          no: ["Both passages describe conflict in the 1920s (a similarity).", "Passage 2 discusses the Klan (names only one side)."],
          example: "Passage 1 argues that the main conflict was between rural, traditional Americans and urban, modern Americans. Passage 2 argues that fear of immigrants and of racial and religious change was the main source, and that the conflict was not simply between country and city.", notExample: "Both passages say that Americans disagreed in the 1920s." },
        { id: "t78-q1b", skill: "u7", type: "fr", set: "t78-s4", part: "SAQ 1", sub: "b", topic: "7.8",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE historical event or development in the 1920s that supports the interpretation in Passage 1.",
          earns: "Explains an event such as the Scopes trial (1925), the passage of Prohibition (the Eighteenth Amendment and Volstead Act), or the 1928 presidential campaign of Al Smith.",
          yes: ["In the Scopes trial of 1925, rural supporters of a Tennessee law against teaching evolution faced lawyers and journalists from the cities, which fits a rural against urban clash.", "Prohibition, which small-town Protestants strongly backed, was resisted by many city dwellers, and widely violated in cities."],
          no: ["The stock market rose in the 1920s (not about cultural conflict).", "Many Americans owned radios (not a conflict)."],
          example: "In the Scopes trial of 1925, a Tennessee law against teaching evolution, backed mainly by rural fundamentalists, was challenged by lawyers and journalists from the cities. This supports Passage 1's claim of a clash between rural tradition and urban modernity.", notExample: "The 1920s economy grew quickly." },
        { id: "t78-q1c", skill: "u7", type: "fr", set: "t78-s4", part: "SAQ 1", sub: "c", topic: "7.8",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain ONE historical event or development in the 1920s that supports the interpretation in Passage 2.",
          earns: "Explains an event such as the Immigration Act of 1924, the Klan's growth in northern and midwestern cities, the Red Scare of 1919 to 1920, or the Sacco and Vanzetti case.",
          yes: ["The Immigration Act of 1924 set national origins quotas that sharply cut immigration from southern and eastern Europe, reflecting fear of immigrants.", "The Ku Klux Klan grew to millions of members, many in northern and midwestern cities, by attacking Catholics, Jews, immigrants, and Black Americans."],
          no: ["Radio programs reached many listeners (not about fear of change).", "Henry Ford sold millions of cars (not a conflict)."],
          example: "The Immigration Act of 1924 set quotas that sharply cut immigration from southern and eastern Europe, which supports Passage 2's claim that fear of immigrants drove the decade's conflicts.", notExample: "Henry Ford built many cars in the 1920s." },
      ] },
  ],
};
