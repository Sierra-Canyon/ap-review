// AP U.S. History, Unit 8 topic quiz 8.11: The Civil Rights Movement Expands.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.11", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u8", type: "fr", set, part, sub: "abc"[i], topic: "8.11", lead, ...p }));

export const sets = {
  "t811-s1": {
    id: "t811-s1", name: "Nixon on Indian affairs, 1970", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The first Americans--the Indians-are the most deprived and most isolated minority group in our nation. On virtually every scale of measurement--employment, income, education, health--the condition of the Indian people ranks at the bottom. This condition is the heritage of centuries of injustice. ... It is long past time that the Indian policies of the Federal government began to recognize and build upon the capacities and insights of the Indian people. ... The time has come to break decisively with the past and to create the conditions for a new era in which the Indian future is determined by Indian acts and Indian decisions." },
      { cite: "Richard Nixon, Special Message to the Congress on Indian Affairs, July 8, 1970. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/special-message-the-congress-indian-affairs", kind: "primary" },
    ] }],
  },
  "t811-s2": {
    id: "t811-s2", name: "Lau v. Nichols, 1974", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1970, HEW issued clarifying guidelines, 35 Fed.Reg. 11595, which include the following: \"Where inability to speak and understand the English language excludes national origin minority group children from effective participation in the educational program offered by a school district, the district must take affirmative steps to rectify the language deficiency in order to open its instructional program to these students.\" ... Senator Humphrey, during the floor debates on the Civil Rights Act of 1964, said: \"Simple justice requires that public funds, to which all taxpayers of all races contribute, not be spent in any fashion which encourages, entrenches, subsidizes, or results in racial discrimination.\" We accordingly reverse the judgment of the Court of Appeals and remand the case for the fashioning of appropriate relief." },
      { cite: "U.S. Supreme Court, Lau v. Nichols, 414 U.S. 563 (1974), opinion of the Court.", url: "https://supreme.justia.com/cases/federal/us/414/563/", kind: "primary" },
    ] }],
  },
  "t811-s3": {
    id: "t811-s3", name: "The farmworkers' movement", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1965 Filipino and Mexican American farmworkers in Delano, California, struck the grape growers for higher wages. Cesar Chavez, who led the National Farm Workers Association, joined the strike, and the two groups later merged into the United Farm Workers. Farmworkers had been left out of the National Labor Relations Act of 1935 and had little legal protection when they organized. The union relied on marches, fasts, and a nationwide boycott of table grapes, and it won support from clergy, students, and civil rights activists. In 1970 many California growers signed contracts with the union." },
      PRACTICE,
    ] }],
  },
  "t811-s4": {
    id: "t811-s4", name: "Two views of the women's movement", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The women's movement of the 1960s and 1970s was above all a movement for legal and economic equality. Frustrated that the Equal Employment Opportunity Commission did little to enforce the ban on sex discrimination in the Civil Rights Act of 1964, activists founded the National Organization for Women in 1966. NOW and allied groups lobbied Congress for the Equal Rights Amendment and for laws against discrimination in education and credit. Their greatest successes were laws and court rulings that opened jobs, schools, and professional programs to women." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The women's movement was as much a cultural revolution as a legal one. Younger activists in women's liberation groups formed small consciousness raising circles, where women discussed marriage, sexuality, housework, and work, and concluded that the personal was political. They protested the 1968 Miss America pageant and built health clinics, rape crisis centers, and shelters. Changes in everyday attitudes about family roles, the body, and women's place at home and work, they argued, mattered as much as any statute." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t811", name: "Topic 8.11 Quiz: The Civil Rights Movement Expands", group: "Unit 8: 1945 to 1980",
      items: [
        mcq("t811-m01", "t811-s1", "easy", null, "The excerpt calls for a change in federal policy that would",
          ["give Indians more control over their own future", "move Indian families from reservations to large cities", "end all federal programs that serve Indian communities", "require tribes to give up their treaty claims to land"],
          ["Correct. Nixon calls for a new era in which 'the Indian future is determined by Indian acts and Indian decisions.'", "Relocation to cities was a policy of the 1950s that Indian leaders criticized, not the change Nixon proposes.", "Nixon says the condition of Indians is the heritage of injustice and calls for better policies, not an end to federal help.", "Nixon does not ask tribes to give up claims and says the government should recognize Indian capacities and insights."]),
        mcq("t811-m02", "t811-s1", "moderate", "Causation", "Which development most directly pressed the federal government toward the policy change in the excerpt?",
          ["Red Power activism, such as the 1969 occupation of Alcatraz","the farmworkers' grape boycott led by Cesar Chavez in California","the first Earth Day and the rise of the environmental movement","the growth of the antiwar movement on college campuses"],
          ["Correct. Native activists, including those who occupied Alcatraz in 1969 and later formed the American Indian Movement, demanded self-determination and an end to termination.", "The farmworkers' movement sought union contracts for agricultural workers, not a change in Indian policy.", "Earth Day marked the rise of the environmental movement and did not concern Indian policy.", "The antiwar movement opposed the Vietnam War and was not tied to Indian policy."]),
        mcq("t811-m03", "t811-s1", "difficult", "Comparison", "The federal policy of termination in the 1950s, which the Nixon administration rejected, is most similar to which earlier federal policy?",
          ["the Dawes Act of 1887, which split up tribal lands to assimilate Indians","the Indian Removal Act of 1830, which moved eastern tribes west","the Indian Reorganization Act of 1934, which revived tribal government","the Proclamation of 1763, which barred colonial settlement in the West"],
          ["Correct. Like the Dawes Act, termination aimed to dissolve tribes as legal groups, divide their property, and assimilate individual Indians into American society.", "Removal relocated tribes as groups and did not aim to end their legal status.", "The Indian Reorganization Act reversed assimilation by encouraging tribal governments, so it is the opposite policy.", "The Proclamation of 1763 was a British measure to limit settlement and had no assimilation goal."]),
        mcq("t811-m04", "t811-s2", "easy", null, "The guideline quoted in the excerpt rests on the principle that",
          ["equal treatment may require special help for non-English speakers","schools must teach every subject in English only, with no exceptions","states may place students in separate schools by native language","children have no constitutional right to a public education at all"],
          ["Correct. The Court held that giving non-English speakers the same classes as everyone else did not give them equal educational opportunity.", "The Court said identical English instruction was not enough for students who could not understand it.", "The Court did not approve separating students by language.", "The Court noted that children in California were subject to compulsory education and had a stake in meaningful schooling."]),
        mcq("t811-m05", "t811-s2", "difficult", "Comparison", "The Court's reasoning in this case is most similar to the reasoning in which earlier Supreme Court decision?",
          ["Brown v. Board of Education (1954), which found separate schools unequal","Plessy v. Ferguson (1896), which allowed separate but equal facilities","Engel v. Vitale (1962), which ruled against school-sponsored prayer","Gideon v. Wainwright (1963), which required lawyers for poor defendants"],
          ["Correct. Brown rejected the idea that identical buildings and resources were enough, and Lau likewise found that identical classes did not provide equal education.", "Plessy held that equal facilities satisfied the Constitution, the view that Lau rejects.", "Engel concerned the Establishment Clause and prayer in schools.", "Gideon concerned the right to counsel in criminal trials."]),
        mcq("t811-m06", "t811-s2", "moderate", "Causation", "The Court decided Lau v. Nichols mainly on the basis of which law?",
          ["the Civil Rights Act of 1964, which barred bias in federally funded programs","the Voting Rights Act of 1965, which protected the right to vote of all citizens","the Immigration Act of 1924, which set quotas by nationality of origin","the Education Amendments of 1972, which banned sex discrimination in schools"],
          ["Correct. The Court held that the school district's practices violated the Civil Rights Act of 1964 and did not reach the Equal Protection argument.", "The Voting Rights Act concerned elections and was not the basis of the ruling.", "The 1924 act limited immigration and had no bearing on school language policy.", "The Education Amendments of 1972 included Title IX, which addresses sex discrimination, not language."]),
        mcq("t811-m07", "t811-s3", "moderate", "Causation", "Which fact most directly explains why farmworkers had little legal protection when they tried to organize?",
          ["the National Labor Relations Act of 1935 left out farm workers","the Taft-Hartley Act of 1947 outlawed strikes in all industries","the Supreme Court ruled farm unions unconstitutional in the 1950s","the Civil Rights Act of 1964 excluded Mexican American workers"],
          ["Correct. The Wagner Act of 1935 left out farm and domestic workers, so growers did not have to bargain with farmworker unions.", "Taft-Hartley restricted some union practices but did not ban all strikes.", "The Court never ruled farm unions unconstitutional.", "The Civil Rights Act of 1964 protected all Americans and did not exclude Mexican Americans."]),
        mcq("t811-m08", "t811-s3", "difficult", "Continuity and Change", "The farmworkers' use of marches and a national boycott most clearly shows that",
          ["other groups borrowed the civil rights movement's nonviolent tactics","labor unions had given up strikes in favor of lobbying Congress","Mexican American leaders refused help from other organizations","the federal government had begun to organize unions for workers"],
          ["Correct. The United Farm Workers drew on the civil rights movement's marches, fasts, and appeals to conscience, and won support from civil rights activists.", "The farmworkers themselves used strikes, so unions had not abandoned them.", "The union relied on support from clergy, students, and civil rights activists, not isolation.", "The farmworkers organized themselves, and the government did not create the union."]),
        ...saq("t811-q1", "t811-s4", "SAQ 1", "Use the passages below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE major difference between the interpretation of the women's movement in Passage 1 and the interpretation in Passage 2.",
            earns: "Describes a difference: Passage 1 stresses legal and economic equality won through laws and courts, and Passage 2 stresses cultural change in attitudes and personal life.",
            yes: ["Passage 1 says the movement was mainly about legal and economic equality, while Passage 2 says it was as much a cultural revolution.", "Passage 1 stresses lobbying for laws such as the Equal Rights Amendment, while Passage 2 stresses consciousness raising and changes in everyday attitudes."],
            no: ["Both passages discuss women (a similarity).", "Passage 2 mentions clinics (names a detail without a contrast)."],
            example: "Passage 1 argues that the movement was mainly a drive for legal and economic equality that succeeded through laws and court rulings. Passage 2 argues that it was equally a cultural revolution that changed attitudes about marriage, family, and women's place.",
            notExample: "The passages disagree about the women's movement." },
          { prompt: "Explain ONE piece of evidence from 1963 to 1980, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
            earns: "Names specific legal or economic evidence and explains how it supports the claim that the movement won equality through law.",
            yes: ["Title IX of the Education Amendments of 1972 banned sex discrimination in federally funded schools, which opened more opportunities for women in colleges and sports.", "Congress passed the Equal Rights Amendment in 1972 and sent it to the states, showing the success of the legal campaign.", "The Equal Credit Opportunity Act of 1974 barred lenders from discriminating on the basis of sex or marital status."],
            no: ["Many women joined the movement (too general).", "Roe v. Wade was decided in 1973 (a court ruling, but the explanation must tie it to legal and economic equality)."],
            example: "Title IX of the Education Amendments of 1972 banned sex discrimination in schools that received federal money. It opened athletic programs and professional schools to women, which supports Passage 1's claim that the movement's greatest successes came through law.",
            notExample: "Women got more rights in the 1970s." },
          { prompt: "Explain ONE piece of evidence from 1963 to 1980, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
            earns: "Names specific evidence of cultural or personal change and explains how it supports the claim that the movement was a cultural revolution.",
            yes: ["Betty Friedan's The Feminine Mystique (1963) questioned the idea that women should find fulfillment only as homemakers and changed attitudes among many readers.", "The women's health movement, including the Boston Women's Health Book Collective's 1971 guide to women's bodies, challenged how doctors and society treated women's bodies.", "Rising numbers of women in jobs and professions in the 1970s reflected changing ideas about women's roles."],
            no: ["The movement was popular (too general).", "Congress passed the Equal Rights Amendment in 1972 (supports Passage 1, not Passage 2)."],
            example: "Betty Friedan's The Feminine Mystique, published in 1963, argued that many women felt trapped by the role of full-time homemaker. Its wide readership changed attitudes about women's roles, which supports the claim that the movement was a cultural revolution.",
            notExample: "Women changed their attitudes." },
        ]),
      ] },
  ],
};
