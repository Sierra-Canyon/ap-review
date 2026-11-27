// AP U.S. History, Unit 8 topic quiz 8.3: The Red Scare.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.3", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t83-s1": {
    id: "t83-s1", name: "Eisenhower at Dartmouth, 1953", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Don't join the book burners. Don't think you are going to conceal faults by concealing evidence that they ever existed. Don't be afraid to go in your library and read every book, as long as that document does not offend our own ideas of decency. That should be the only censorship. How will we defeat communism unless we know what it is, and what it teaches, and why does it have such an appeal for men, why are so many people swearing allegiance to it? ... And we have got to fight it with something better, not try to conceal the thinking of our own people. They are part of America. And even if they think ideas that are contrary to ours, their right to say them, their right to record them, and their right to have them at places where they are accessible to others is unquestioned, or it isn't America." },
      { cite: "Dwight D. Eisenhower, Remarks at the Dartmouth College Commencement Exercises, Hanover, New Hampshire, June 14, 1953. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/remarks-the-dartmouth-college-commencement-exercises-hanover-new-hampshire", kind: "primary" },
    ] }],
  },
  "t83-s2": {
    id: "t83-s2", name: "The second Red Scare", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The second Red Scare of the late 1940s and early 1950s grew out of events that seemed to show communism advancing. The Soviet Union tested an atomic bomb in 1949, communists won the civil war in China that same year, and fighting began in Korea in 1950. Spy cases, such as those of Alger Hiss and Julius and Ethel Rosenberg, made the danger seem real. The government responded in several ways. President Truman created a loyalty program for federal employees in 1947. The House Un-American Activities Committee questioned film writers, teachers, and others about their politics. Under the Smith Act, the government prosecuted leaders of the Communist Party. Many Americans lost jobs because of accusations, even when no crime had been proved. Senator Joseph McCarthy became the best-known figure of the period, but the fear began before him and outlasted his fall." },
      PRACTICE,
    ] }],
  },
  "t83-s3": {
    id: "t83-s3", name: "Hollywood and the blacklist", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In October 1947 the House Un-American Activities Committee held hearings on communist influence in the film industry. Ten writers and directors, later called the Hollywood Ten, refused to say whether they had been members of the Communist Party, arguing that the First Amendment protected their silence. Congress cited them for contempt, and they served prison terms of up to a year. After the hearings, studio executives announced that they would not employ the Ten and then adopted an informal blacklist of others suspected of communist sympathies. Blacklisted writers lost their jobs or worked under false names, while some people kept their careers by naming colleagues to the committee." },
      PRACTICE,
    ] }],
  },
  "t83-s4": {
    id: "t83-s4", name: "Yates v. United States, 1957", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "The jury was never told that the Smith Act does not denounce advocacy in the sense of preaching abstractly the forcible overthrow of the Government. We think that the trial court's statement that the proscribed advocacy must include the \"urging,\" \"necessity,\" and \"duty\" of forcible overthrow, and not merely its \"desirability\" and \"propriety,\" may not be regarded as a sufficient substitute for charging that the Smith Act reaches only advocacy of action for the overthrow of government by force and violence. The essential distinction is that those to whom the advocacy is addressed must be urged to do something, now or in the future, rather than merely to believe in something." },
      { cite: "Supreme Court of the United States, Yates v. United States, 354 U.S. 298 (1957), opinion of the Court.", url: "https://supreme.justia.com/cases/federal/us/354/298/", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t83", name: "Topic 8.3 Quiz: The Red Scare", group: "Unit 8: 1945 to 1980",
      items: [
      mcq("t83-m01", "t83-s1", "easy", "Causation",
        "Eisenhower's remarks were most directly a response to which development of the early 1950s?",
        ["congressional hearings on communists and library books", "the Supreme Court's order to desegregate public schools in 1954", "the Soviet launch of the first artificial satellite", "the signing of the Korean War armistice at Panmunjom"],
        ["Correct. In 1953 Senator McCarthy's committee was attacking the State Department's overseas libraries, and some books by suspected communists were pulled from shelves.", "The Court decided Brown v. Board of Education in 1954, a year after this speech.", "The Soviet Union launched Sputnik in 1957.", "The armistice ending the Korean War was signed in July 1953, after this speech."]),
      mcq("t83-m02", "t83-s1", "moderate", "",
        "Which statement best summarizes Eisenhower's argument about how to defeat communism?",
        ["Americans should answer communism with better ideas.", "The government should remove communist books from every library.", "Colleges should stop teaching about the Soviet Union.", "Communism can be defeated only by military force and spying."],
        ["Correct. He urges students to read every book and to fight communism \"with something better,\" not by hiding it.", "He tells the graduates not to join the book burners.", "Eisenhower wants people to understand communism, which requires learning about it.", "The excerpt is about ideas and free expression, not military force."]),
      mcq("t83-m03", "t83-s1", "difficult", "Causation",
        "Which later event most directly reflected growing opposition to the tactics Eisenhower criticizes?",
        ["the Senate's censure of Joseph McCarthy in 1954", "the McCarran Internal Security Act of 1950", "the conviction of the Rosenbergs in 1951", "the creation of the loyalty program in 1947"],
        ["Correct. After the televised Army-McCarthy hearings, the Senate voted in December 1954 to censure McCarthy for his conduct.", "The McCarran Act came in 1950, three years before the speech, and was part of the anticommunist campaign.", "The Rosenbergs were convicted in 1951, before the speech, and the verdict reflected anticommunist fear.", "Truman created the loyalty program in 1947, so it came before the speech."]),
      mcq("t83-m04", "t83-s2", "easy", "",
        "Which action described in the passage applied specifically to employees of the federal government?",
        ["the loyalty program created by Truman in 1947", "the prosecution of Communist Party leaders under the Smith Act", "the questioning of film writers by the House committee", "the trials of Hiss and the Rosenbergs"],
        ["Correct. The loyalty program required federal workers to be investigated for disloyalty.", "The Smith Act prosecutions targeted leaders of the Communist Party, not federal workers as a group.", "The House committee questioned people in the film industry, which was private.", "Hiss and the Rosenbergs were tried as individuals accused of espionage."]),
      mcq("t83-m05", "t83-s2", "moderate", "",
        "Which issue did the government actions described in the passage raise most directly?",
        ["balancing national security with free speech", "how to divide power between state and federal courts", "whether the president could veto a treaty", "whether the Senate had to approve cabinet members"],
        ["Correct. Loyalty reviews, hearings, and prosecutions for beliefs and associations raised First Amendment questions about free speech and association.", "The actions were federal and did not turn on the division of authority between state and federal courts.", "Treaty vetoes were not at issue in these programs.", "Cabinet confirmation was not at issue in these programs."]),
      mcq("t83-m06", "t83-s2", "difficult", "Causation",
        "Which development of the late 1950s most directly limited prosecutions under the Smith Act?",
        ["the Supreme Court's decision in Yates v. United States in 1957", "the Supreme Court's decision in Dennis v. United States in 1951", "the Supreme Court's decision in Engel v. Vitale in 1962", "the Supreme Court's decision in Gideon v. Wainwright in 1963"],
        ["Correct. Yates ruled that the Smith Act did not reach teaching or advocating revolution as an abstract idea, which made convictions much harder to win.", "Dennis upheld the convictions of Communist Party leaders in 1951, so it supported such prosecutions.", "Engel v. Vitale (1962) ended official school prayer and had no bearing on the Smith Act.", "Gideon v. Wainwright (1963) guaranteed lawyers to poor defendants in felony cases and did not address the Smith Act."]),
      mcq("t83-m07", "t83-s3", "moderate", "Causation",
        "Which broader development most directly explains why the House committee investigated Hollywood in 1947?",
        ["growing fear of communist influence as the Cold War began", "the spread of television into American homes", "the passage of laws limiting the working hours of film crews", "a decline in movie attendance after the war"],
        ["Correct. As tension with the Soviet Union grew, many leaders feared that communists were spreading ideas through film and other institutions.", "Television spread in the 1950s and was not the reason for the hearings.", "No such law was the cause, and the hearings were about politics.", "Falling attendance came later and was a business problem, not a political one."]),
      mcq("t83-m08", "t83-s3", "difficult", "Comparison",
        "How did the Hollywood blacklist differ from the prosecutions of Communist Party leaders under the Smith Act?",
        ["It was carried out by private employers, while prosecutions came from the government.", "It targeted foreign-born residents only, while the prosecutions targeted citizens.", "It punished acts of spying, while the prosecutions punished speech and membership.", "It was struck down by the Supreme Court in 1951, while the prosecutions continued."],
        ["Correct. Studios decided on their own whom to hire, so the blacklist worked without a trial, while the Smith Act cases went through federal courts.", "The Hollywood Ten and many other blacklisted people were American citizens, so the blacklist did not target foreign-born residents only.", "The blacklist was based on suspected beliefs and associations, not on proof of spying.", "The Supreme Court did not strike down the blacklist, which was private; the Court upheld the Smith Act convictions in 1951."]),
      { id: "t83-q2a", skill: "u8", type: "fr", set: "t83-s4", part: "SAQ 2", sub: "a", topic: "8.3",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Describe ONE argument the Court makes about the limits of the Smith Act.",
        earns: "Describes an argument: the Smith Act covers advocacy of action to overthrow the government, not the teaching or discussion of revolution as an abstract idea.",
        yes: ["The Court says the Smith Act does not forbid preaching abstractly that the government should be overthrown.", "The Court argues the law punishes only those who urge people to take action, not those who merely ask others to believe in something.", "The Court says the trial judge's instructions to the jury did not make the difference between belief and action clear."],
        no: ["The Court says the Smith Act is unconstitutional (the excerpt reads the law narrowly and does not strike it down).", "The Court says communists were convicted (does not describe an argument about limits)."],
        example: "The Court argues that the Smith Act punishes advocacy of action to overthrow the government by force, but not teaching or preaching the idea in the abstract. The jury must be told that the people addressed were urged to do something, not just to believe something.",
        notExample: "The Court was concerned about communists in the government." },
      { id: "t83-q2b", skill: "u8", type: "fr", set: "t83-s4", part: "SAQ 2", sub: "b", topic: "8.3",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE development from 1945 to 1951 that led to prosecutions under the Smith Act.",
        earns: "Names a specific development and explains how it led the government to prosecute Communist Party leaders.",
        yes: ["The Soviet Union's takeover of Eastern Europe and its atomic bomb test in 1949 increased fear of communism, which led the Justice Department to prosecute party leaders in 1948 and 1949.", "The Communist victory in China in 1949 added to fears of communist expansion, which pushed officials to act against the American party.", "Spy cases such as that of Alger Hiss increased public fear of communist subversion and support for prosecutions."],
        no: ["The Smith Act was passed in 1940 (a date, not a development that led to prosecutions after 1945).", "Many Americans were afraid (no specific development)."],
        example: "In 1949 the Soviet Union tested an atomic bomb and communists won power in China. These events made many Americans fear communist expansion and led the government to prosecute leaders of the American Communist Party under the Smith Act, in a trial that ended in convictions in 1949.",
        notExample: "The government wanted to punish communists." },
      { id: "t83-q2c", skill: "u8", type: "fr", set: "t83-s4", part: "SAQ 2", sub: "c", topic: "8.3",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE way that political developments between 1953 and 1957 help explain why the Court limited the Smith Act in this decision.",
        earns: "Names a specific development between 1953 and 1957 and explains how it made the Court more willing to protect speech.",
        yes: ["The Army-McCarthy hearings and McCarthy's censure in 1954 reduced public support for aggressive anticommunist tactics, which made courts more willing to protect civil liberties.", "The death of Stalin in 1953 and the end of the Korean War eased some of the fear that had supported earlier convictions.", "Earl Warren became Chief Justice in 1953, and the Court under him gave more weight to individual rights."],
        no: ["The Court ruled in Brown in 1954 (does not link to the Smith Act).", "Americans became less afraid (no specific development)."],
        example: "In 1954 the Senate censured Joseph McCarthy after the televised Army-McCarthy hearings. This showed that many Americans had grown tired of aggressive anticommunist tactics, which made it easier for the Court in 1957 to protect speech and narrow the Smith Act.",
        notExample: "The Court did not like the Smith Act." },
      ] },
  ],
};
