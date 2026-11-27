// AP U.S. History, Unit 7 topic quiz 7.6: World War I: Home Front.
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u7", type: "mcq", set, topic: "7.6", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t76-s1": {
    id: "t76-s1", name: "Silent protest parade, New York, 1917", intro: "Use the image below to answer the questions that follow.", label: "Image",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u7-silent-protest-parade.jpg", alt: "A black and white photograph of a city avenue lined with tall buildings hung with American flags. Rows of African American women and children dressed all in white march down the middle of the street toward the camera, filling it back to the far distance; men in dark suits march farther behind. A man in a dark suit at the right edge of the column carries a placard that reads The first blood for American independence was shed by a Negro, Crispus Attucks. Spectators watch from the sidewalks.",
        caption: "A photograph of the Silent Protest Parade on Fifth Avenue in New York City in July 1917, organized by the NAACP after white mobs killed dozens of Black residents in East St. Louis, Illinois. About ten thousand people marched without speaking, to muffled drums.",
        credit: "Library of Congress, Prints and Photographs Division, NAACP Records, LC-DIG-ds-00894", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/95517074/" },
      { cite: "Underwood & Underwood, \"Silent protest parade in New York [City] against the East St. Louis riots,\" July 28, 1917. NAACP Records. Library of Congress.", url: "https://www.loc.gov/item/95517074/", kind: "primary" },
    ] }],
  },
  "t76-s2": {
    id: "t76-s2", name: "Bourne on war and the State, 1918", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The triumphant orthodoxy of the State is shown at its apex perhaps when Christian preachers lose their pulpits for taking in more or less literal terms the Sermon on the Mount, and Christian zealots are sent to prison for twenty years for distributing tracts which argue that war is unscriptural. War is the health of the State. It automatically sets in motion throughout society those irresistible forces for uniformity, for passionate cooperation with the Government in coercing into obedience the minority groups and individuals which lack the larger herd sense. The machinery of government sets and enforces the drastic penalties. The minorities are either intimidated into silence, or brought slowly around by subtle process of persuasion which may seem to them really to be converting them." },
      { cite: "Randolph Bourne, \"The State,\" an unfinished essay written in 1918 and published after his death in 1919, as published on Wikisource.", url: "https://en.wikisource.org/wiki/The_State_(Bourne)", kind: "primary" },
    ] }],
  },
  "t76-s3": {
    id: "t76-s3", name: "The Lever Act, 1917", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "That by reason of the existence of a state of war, it is essential to the national security and defense, for the successful prosecution of the war, and for the support and maintenance of the Army and Navy, to assure an adequate supply and equitable distribution, and to facilitate the movement, of foods, feeds, fuel including fuel oil and natural gas ... hereafter in this Act called necessaries; to prevent, locally or generally, scarcity, monopolization, hoarding, injurious speculation, manipulations, and private controls, affecting such supply, distribution, and movement; and to establish and maintain governmental control of such necessaries during the war." },
      { cite: "Food and Fuel Control Act (the Lever Act), Section 1, August 10, 1917, United States Statutes at Large, vol. 40, chap. 53, as published on Wikisource.", url: "https://en.wikisource.org/wiki/United_States_Statutes_at_Large/Volume_40/65th_Congress/1st_Session/Chapter_53", kind: "primary" },
    ] }],
  },
  "t76-s4": {
    id: "t76-s4", name: "Debs at Canton, Ohio, 1918", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "And that is war in a nutshell. The master class has always declared the wars; the subject class has always fought the battles. The master class has had all to gain and nothing to lose, while the subject class has had nothing to gain and all to lose ... They have always taught and trained you to believe it to be your patriotic duty to go to war and to have yourselves slaughtered at their command. But in all the history of the world you, the people, have never had a voice in declaring war, and strange as it certainly appears, no war by any nation in any age has ever been declared by the people." },
      { cite: "Eugene V. Debs, speech at Canton, Ohio, June 16, 1918, the speech for which he was convicted under the Espionage Act, as amended by the Sedition Act of 1918, as published on Wikisource.", url: "https://en.wikisource.org/wiki/Debs%27_Speech_of_Sedition", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t76", name: "Topic 7.6 Quiz: World War I: Home Front", group: "Unit 7: 1890 to 1945",
      items: [
        mcq("t76-m01", "t76-s1", "easy", "Causation", "The violence that prompted this protest was most directly linked to",
          ["competition for wartime jobs after many Black Southerners moved north.", "widespread opposition to the draft among workers in northern cities.", "fear of German spies and saboteurs in northern war factories.", "anger over the new federal immigration law passed in early 1917."],
          ["Correct. The Great Migration brought Black workers to northern war industries, and in East St. Louis in 1917 white mobs attacked them amid job competition.", "The riots were not draft riots, though some cities saw antiwar protests.", "The violence was aimed at Black residents, not at suspected spies.", "The immigration law of 1917 added a literacy test but did not cause the violence."]),
        mcq("t76-m02", "t76-s1", "moderate", "Comparison", "The protesters' argument is best described as",
          ["Black Americans had earned full citizenship by service and sacrifice.", "The United States should stay out of the war then raging in Europe.", "Black Americans should leave the United States and settle in Africa.", "Racial violence in the North was caused mainly by labor unions."],
          ["Correct. The placard recalls Crispus Attucks, who died in the Boston Massacre, to show that Black Americans had given their lives for the nation since its start.", "The marchers were protesting violence at home and did not oppose the war.", "Marcus Garvey's movement urged return to Africa, but the NAACP marchers sought rights in the United States.", "The marchers named white mobs as the cause, not unions."]),
        mcq("t76-m03", "t76-s1", "difficult", "Comparison", "The method of this protest is most similar to which later event?",
          ["The March on Washington for civil rights in 1963", "Coxey's Army's march on Washington for jobs in 1894", "The Bonus Army's camp in Washington in the summer of 1932", "The Lawrence textile strike of 1912 in Massachusetts"],
          ["Correct. Like the 1963 March on Washington, the parade used a large, peaceful, public march to demand equal rights for Black Americans.", "Coxey's Army (1894) marched to demand jobs for the unemployed, not equal rights.", "The Bonus Army (1932) sought early payment of a veterans' bonus.", "The Lawrence strike (1912) was a labor strike over wages, not a march for civil rights."]),
        mcq("t76-m04", "t76-s2", "moderate", "Causation", "Bourne's concern most directly reflects which wartime policy?",
          ["Prosecution of antiwar speech under the Espionage and Sedition Acts of Congress", "Rationing of food and fuel by the Food Administration in 1917 and 1918", "The drafting of millions of young men under the Selective Service Act", "The sale of war bonds to the public in the Liberty Loan drives"],
          ["Correct. The Espionage Act (1917) and Sedition Act (1918) led to prison terms for antiwar speech, which matches Bourne's examples of preachers and tract distributors.", "The Food Administration asked for voluntary conservation and does not match the punishment of dissent.", "The draft raised an army, and Bourne is writing about suppression of opinion.", "Liberty Loan drives sold bonds, and he is writing about coercion of opinion."]),
        mcq("t76-m05", "t76-s2", "difficult", "Comparison", "Which statement best compares Bourne's view of the war with Wilson's?",
          ["Bourne said war endangers freedom at home, while Wilson said it would secure democracy abroad.", "Bourne and Wilson both said that war would strengthen democratic freedoms at home and abroad.", "Bourne said the war would spread democracy abroad, while Wilson said it would end all conflict.", "Bourne favored limits on dissent, while Wilson opposed every such limit on speech in wartime."],
          ["Correct. Bourne warned that war brings pressure for conformity, while in 1917 Wilson called the war a fight to make the world safe for democracy.", "Bourne rejects that claim and says war weakens freedom at home.", "Bourne does not argue that the war would spread democracy.", "Bourne criticizes limits on dissent, and Wilson's administration enforced them."]),
        mcq("t76-m06", "t76-s2", "easy", null, "Bourne's point of view is best described as",
          ["critical of wartime government efforts to limit dissent.", "supportive of loyalty campaigns against war critics.", "uninterested in civil liberties during war.", "convinced that the government should draft more soldiers."],
          ["Correct. He describes preachers losing pulpits and zealots going to prison, and he says minorities are forced into silence.", "He criticizes loyalty campaigns and treats them as coercion.", "He is deeply concerned with civil liberties in wartime.", "The excerpt does not discuss the draft."]),
        mcq("t76-m07", "t76-s3", "moderate", "Causation", "Which agency was created under this law to manage the food supply?",
          ["The Food Administration, led by Herbert Hoover", "The Federal Trade Commission, created in 1914", "The War Industries Board, created in 1917", "The Committee on Public Information, led by George Creel"],
          ["Correct. The Lever Act created the Food Administration, and Herbert Hoover used it to promote voluntary conservation and set prices.", "The Federal Trade Commission was created in 1914 to oversee business competition.", "The War Industries Board (1917) directed industrial production rather than food.", "The Committee on Public Information (1917) produced war propaganda."]),
        mcq("t76-m08", "t76-s3", "difficult", "Continuity and Change", "Which statement best describes the relationship between this law and Progressive ideas?",
          ["It applied the Progressive idea of active government, now in the name of war.", "It rejected Progressive regulation of business in favor of laissez faire economics.", "It transferred control of the food supply to the state governments.", "It was struck down by the Supreme Court as an unconstitutional power."],
          ["Correct. The law gave the president wide powers to control prices and supply, which extended the Progressive idea of active government into wartime.", "The law expanded federal control and so cannot reflect laissez faire.", "The law centered power in the president and federal agencies, not the states.", "The Supreme Court did not strike down the Lever Act's food and fuel controls during the war."]),
        { id: "t76-q1a", skill: "u7", type: "fr", set: "t76-s4", part: "SAQ 2", sub: "a", topic: "7.6",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Identify ONE group that Debs says fights wars but has no voice in declaring them.",
          earns: "Identifies the working class, the subject class, or the people.",
          yes: ["The working class.", "The people, or the subject class."],
          no: ["The capitalists (Debs says they declare the wars).", "The feudal barons (they are part of the master class)."],
          example: "Debs says that the working class, which he calls the subject class, fights all the battles but has never had a voice in declaring war.", notExample: "Debs says the master class fights all the battles." },
        { id: "t76-q1b", skill: "u7", type: "fr", set: "t76-s4", part: "SAQ 2", sub: "b", topic: "7.6",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way the federal government limited criticism of the war like Debs's during World War I.",
          earns: "Explains a limit such as the Espionage Act of 1917, the Sedition Act of 1918, prosecutions of antiwar speakers, or the censorship of the mail.",
          yes: ["The Sedition Act of 1918, added to the Espionage Act, made abusive language about the government a crime, and Debs was convicted for his Canton speech and sentenced to ten years in prison.", "The Espionage Act of 1917 let the Post Office ban antiwar newspapers from the mail."],
          no: ["The government drafted men (not a limit on criticism).", "The government sold Liberty Bonds (not a limit on criticism)."],
          example: "Congress passed the Sedition Act of 1918, which added to the Espionage Act and punished speech that criticized the war effort or the government. Debs was convicted for his Canton speech and sentenced to ten years in prison.", notExample: "The government drafted more soldiers into the army." },
        { id: "t76-q1c", skill: "u7", type: "fr", set: "t76-s4", part: "SAQ 2", sub: "c", topic: "7.6",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way the Supreme Court responded to wartime limits on speech in 1919.",
          earns: "Explains a response, such as the decisions in Schenck v. United States and Debs v. United States (1919), which upheld convictions and set out the clear and present danger test.",
          yes: ["In Schenck v. United States (1919) the Court upheld a conviction under the Espionage Act and ruled that speech creating a clear and present danger could be punished.", "In Debs v. United States (1919) the Court upheld Debs's conviction."],
          no: ["The Court struck down the Espionage Act (it did not).", "The Court ruled for free speech in all wartime cases (it did not)."],
          example: "In Schenck v. United States (1919), the Supreme Court upheld a conviction for urging resistance to the draft, ruling that speech that created a clear and present danger could be punished in wartime.", notExample: "The Supreme Court ended the Espionage Act in 1919." },
      ] },
  ],
};
