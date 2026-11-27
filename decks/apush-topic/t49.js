// AP U.S. History, Unit 4 topic quiz 4.9: The Development of an American Culture.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, topic, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic, difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, topic, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u4", type: "fr", set, part, sub: "abc"[i], topic, lead, ...p }));

export const sets = {
  "t49-s1": {
    id: "t49-s1", name: "A British critic on American books, 1820", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the four quarters of the globe, who reads an American book? or goes to an American play? or looks at an American picture or statue? What does the world yet owe to American physicians or surgeons? What new substances have their chemists discovered? or what old ones have they analyzed? What new constellations have been discovered by the telescopes of Americans?—what have they done in the mathematics? Who drinks out of American glasses? or eats from American plates? or wears American coats or gowns? or sleeps in American blankets?" },
      { cite: "Sydney Smith, article in the Edinburgh Review, January 1820, as reprinted in Great Epochs in American History.", url: "https://usgennet.org/usa/topic/preservation/epochs/vol5/pg144.htm", kind: "primary" },
    ] }],
  },
  "t49-s2": {
    id: "t49-s2", name: "Thomas Cole on American scenery, 1836", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "... yet the most distinctive, and perhaps the most impressive, characteristic of American scenery is its wildness. It is the most distinctive, because in civilized Europe the primitive features of scenery have long since been destroyed or modified–the extensive forests that once overshadowed a great part of it have been felled–rugged mountains have been smoothed, and impetuous rivers turned from their courses to accommodate the tastes and necessities of a dense population–the once tangled wood is now a grassy lawn; the turbulent brook a navigable stream–..." },
      { cite: "Thomas Cole, \"Essay on American Scenery,\" The American Monthly Magazine, January 1836, as reproduced in American Literature, edited by Joel Gladd (College of Western Idaho).", url: "https://cwi.pressbooks.pub/americanliterature/chapter/thomas-cole/", kind: "primary" },
    ] }],
  },
  "t49-s3": {
    id: "t49-s3", name: "Noah Webster on American words, 1828", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "But the principal differences between the people of this country and of all others, arise from different forms of government, different laws, institutions and customs. Thus the practice of hawking and hunting, the institution of heraldry, and the feudal system of England originated terms which formed, and some of which now form, a necessary part of the language of that country; but, in the United States, many of these terms are no part of our present language, — and they cannot be, for the things which they express do not exist in this country." },
      { cite: "Noah Webster, Preface to An American Dictionary of the English Language, 1828.", url: "https://webstersdictionary1828.com/Preface", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t49", name: "Topic 4.9 Quiz: The Development of an American Culture", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t49-m01", "t49-s1", "4.9", "easy", null,
          "Which statement best describes the author's point of view in the excerpt?",
          ["A British critic doubting that Americans had a distinctive culture", "An American patriot who urged American writers to copy British models", "A Federalist editor who attacked Jefferson's taste in art", "A Canadian merchant who hoped to trade American goods"],
          ["Correct. Smith, writing in a leading British review, mocks American claims by asking what Americans had contributed to books, art, science, and manufactures.", "The excerpt scorns American achievements and does not come from an American patriot urging imitation.", "The excerpt is about the country as a whole and has no connection to Federalist attacks on Jefferson.", "The author writes about American cultural achievement and does not discuss trade as a merchant."]),
        mcq("t49-m02", "t49-s1", "4.9", "moderate", "Causation",
          "Which development of the 1820s and 1830s most directly answered the kind of criticism in the excerpt?",
          ["The rise of American writers such as Washington Irving and Cooper", "The Missouri Compromise's limit on slavery in the Louisiana Purchase", "Jackson's removal of federal deposits from the Second Bank", "The Monroe Doctrine's warning against new European colonies"],
          ["Correct. Irving and Cooper wrote about American settings and history and found readers at home and in Europe, which supported hopes for a national literature.", "The Missouri Compromise was a political settlement over slavery and did not address cultural criticism.", "The removal of deposits was a financial action of 1833 and was unrelated to literature.", "The Monroe Doctrine of 1823 was a statement of foreign policy, not a cultural response."]),
        mcq("t49-m03", "t49-s1", "4.9", "moderate", null,
          "Smith's questions about American glasses, plates, and coats most directly suggest that in 1820 the United States was",
          ["still importing many manufactured goods from Britain", "already the leading exporter of textiles to Europe", "dependent on Native nations for household goods", "unable to feed its own growing population"],
          ["Correct. Americans still bought much of their cloth and tableware from British manufacturers, which was a basis for Smith's sneer.", "American textile exports to Europe were small, and the market revolution in manufacturing was only beginning.", "Settlers bought most goods from American and British makers and not from Native nations.", "The United States produced a large food surplus, and Smith does not question its food supply."]),
        mcq("t49-m04", "t49-s1", "4.9", "difficult", "Continuity and Change",
          "Which later development best challenges the claim made in the first question of the excerpt?",
          ["Cooper's novels selling widely in Europe", "The passage of the Tariff of Abominations by Congress in 1828", "The founding of the Whig Party in the early 1830s", "The annexation of Texas by the United States in 1845"],
          ["Correct. Cooper's Leatherstocking novels, such as The Last of the Mohicans (1826), sold widely in Britain and Europe, so people did read American books.", "The Tariff of 1828 was a trade law and says nothing about whether American books were read.", "The Whig Party was a political organization and is not evidence of readers abroad.", "The annexation of Texas was a territorial event and does not answer the cultural claim."]),
        mcq("t49-m05", "t49-s2", "4.9", "easy", null,
          "According to the excerpt, what made American scenery distinctive?",
          ["Its wildness, which Europe's settled landscape had lost", "Its dense population, which had reshaped every river", "Its ancient castles, which marked the land with history", "Its navigable streams, which carried trade inland"],
          ["Correct. Cole says American scenery is distinctive because wildness remains, while in Europe forests, mountains, and rivers have been changed.", "Cole says a dense population changed European scenery, not American.", "The excerpt does not mention castles; it contrasts American wildness with Europe's altered land.", "Cole lists the navigable stream as a European change, made by altering a turbulent brook."]),
        mcq("t49-m06", "t49-s2", "4.9", "easy", null,
          "Cole is most closely associated with which American art movement?",
          ["The Hudson River School", "The Ashcan School", "Abstract Expressionism of the 1940s", "The Harlem Renaissance"],
          ["Correct. Thomas Cole founded the Hudson River School, which painted romantic landscapes of the Catskills, the Hudson Valley, and other American scenery.", "The Ashcan School painted city life in the early 1900s.", "Abstract Expressionism emerged in the 1940s.", "The Harlem Renaissance was a Black literary and artistic movement of the 1920s."]),
        mcq("t49-m07", "t49-s2", "4.9", "moderate", null,
          "Cole's praise of wild landscape most clearly reflects which broader influence on American culture in the 1830s?",
          ["Romanticism, which found moral and spiritual truth in nature", "Social Darwinism, which ranked nations by their strength", "The Social Gospel, which urged churches to reform cities", "Realism, which described the poverty of factory towns"],
          ["Correct. Romantic writers and painters, including the Transcendentalists and the Hudson River painters, saw nature as a source of inspiration and as a basis for national pride.", "Social Darwinism arose in the late 1800s.", "The Social Gospel was a late-1800s Protestant movement.", "Realism in literature and art became prominent after the Civil War and focused on ordinary social conditions."]),
        mcq("t49-m08", "t49-s2", "4.9", "moderate", "Comparison",
          "Which statement describes a difference between Cole's view of the wilderness and the view of many farmers moving west?",
          ["Cole valued it for its beauty, while many farmers saw land to clear and plant", "Cole urged that settlement stop at once, while farmers favored settlement", "Cole thought Europe's landscape grander, while farmers thought America's grander", "Cole wanted the federal government to sell wild land, while farmers wanted it kept"],
          ["Correct. Cole painted and wrote about wild land as a source of beauty and meaning, while settlers cut forests and plowed fields to make farms.", "Cole feared the loss of wildness but did not call for settlement to stop, so this overstates his view.", "Cole argues that American scenery has a distinctive wildness that Europe lacks, so he did not rank Europe higher.", "Cole's essay does not discuss selling federal land, and farmers wanted cheap land opened for sale."]),
        ...saq("t49-q1", "t49-s3", "SAQ 1", "4.9", "Use the excerpt below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE way Webster says people in the United States differ from people in England.",
            earns: "Describes a difference Webster names: forms of government, laws, institutions, or customs, such as the absence of heraldry or the feudal system in the United States.",
            yes: ["Webster says the United States has different forms of government, laws, institutions, and customs.", "Webster says the United States has no heraldry or feudal system, so English terms for them are not part of American language."],
            no: ["Webster says Americans speak English (not a difference he names).", "Webster says Americans were more religious (not in the excerpt)."],
            example: "Webster says Americans live under different forms of government and laws. For example, England has heraldry and a feudal system that created its terms, but those things do not exist in the United States.",
            notExample: "Webster wrote a dictionary." },
          { prompt: "Explain ONE way that Webster's purpose in writing an American dictionary reflects a broader cultural development in the United States in the early 1800s.",
            earns: "Connects the purpose of the dictionary to a development such as a growing sense of American identity and cultural independence, with an example.",
            yes: ["Webster's dictionary reflects cultural nationalism, the effort after the Revolution to create American books, schools, and language independent of Britain.", "It parallels writers such as Irving and Cooper and painters such as Cole, who used American subjects to build a national culture."],
            no: ["Dictionaries are useful (too general).", "Webster was from Connecticut (not a cultural development)."],
            example: "Webster wanted a dictionary that recorded American usage and did not treat English practice as the standard. That goal reflects cultural nationalism, the same impulse that led writers like Irving and painters like Cole to use American settings.",
            notExample: "Webster wanted to make money from dictionaries." },
          { prompt: "Explain ONE development in the United States between 1800 and 1848, not mentioned in the excerpt, that made American institutions different from England's.",
            earns: "Names a specific American institution or practice of 1800 to 1848 that differed from England's and explains how.",
            yes: ["States dropped property requirements for white men to vote in the 1820s and 1830s, which gave ordinary men a larger share in politics than in England.", "States ended tax support for established churches, the last being Massachusetts in 1833, so American churches depended on voluntary support.", "Americans chose presidents through elections and party conventions, not through a hereditary monarch."],
            no: ["The United States had a Constitution (too general and not tied to 1800 to 1848).", "The United States had slavery (a real difference from England after 1833, but not explained as an institution or tied to Webster's point without more)."],
            example: "Between the 1820s and 1830s, states removed property requirements for white men to vote. That gave American politics a mass electorate and a party system that did not exist in England, where a monarchy and a limited electorate still shaped government.",
            notExample: "America had different institutions from England." },
        ]),
      ] },
  ],
};
