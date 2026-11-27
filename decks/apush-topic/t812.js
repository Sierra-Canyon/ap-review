// AP U.S. History, Unit 8 topic quiz 8.12: Youth Culture of the 1960s.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.12", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u8", type: "fr", set, part, sub: "abc"[i], topic: "8.12", lead, ...p }));

export const sets = {
  "t812-s1": {
    id: "t812-s1", name: "Tinker v. Des Moines, 1969", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In our system, state-operated schools may not be enclaves of totalitarianism. School officials do not possess absolute authority over their students. Students in school, as well as out of school, are \"persons\" under our Constitution. They are possessed of fundamental rights which the State must respect, just as they themselves must respect their obligations to the State. ... But, in our system, undifferentiated fear or apprehension of disturbance is not enough to overcome the right to freedom of expression." },
      { cite: "U.S. Supreme Court, Tinker v. Des Moines Independent Community School District, 393 U.S. 503 (1969), opinion of the Court.", url: "https://supreme.justia.com/cases/federal/us/393/503/", kind: "primary" },
    ] }],
  },
  "t812-s2": {
    id: "t812-s2", name: "Nixon appoints a commission on campus unrest, 1970", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "THE UNITED STATES has the greatest system of higher education ever developed by man. But in the past academic year, the integrity of this system-involving more than 2,500 colleges and universities and nearly 8,000,000 students--has been threatened. While the overwhelming majority of those who live and work in the academic community are dedicated to nonviolence, there have nevertheless been over 100 campuses on which violent acts have recently occurred. The tragic results have included loss of life, vast property damage, and serious disruption of the educational process. This situation is a matter of vital concern to all Americans." },
      { cite: "Richard Nixon, Statement on Establishing the President's Commission on Campus Unrest, June 13, 1970. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/statement-establishing-the-presidents-commission-campus-unrest", kind: "primary" },
    ] }],
  },
  "t812-s3": {
    id: "t812-s3", name: "The counterculture", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Beginning in the mid-1960s, many young Americans, often called hippies, rejected the values of their parents' middle-class world. They experimented with communal living, rock music, new styles of dress, and drugs, and they gathered in places such as the Haight-Ashbury district of San Francisco. Many were also drawn to Eastern religions and to the idea of dropping out of mainstream society. Critics saw the counterculture as irresponsible and a threat to traditional morals, while supporters believed it was a search for authenticity and community in an age of war and consumer culture." },
      PRACTICE,
    ] }],
  },
  "t812-s4": {
    id: "t812-s4", name: "Two views of the youth revolt of the 1960s", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "The student movements of the 1960s grew mainly out of political causes. Many young people were first drawn into activism by the civil rights movement, including the sit-ins and Freedom Summer, and then turned their organizing skills against the Vietnam War and the draft. Groups such as Students for a Democratic Society called for participatory democracy and challenged the power of universities and the government. In this view, the youth revolt was a serious political movement that tried to make American institutions live up to their ideals." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "The youth rebellion of the 1960s grew mainly out of a cultural break between generations. Raised in postwar affluence, the baby boom generation was larger and more prosperous than any before it, and it created its own world of rock music, clothing, and attitudes. Many young people rejected the conformity and consumerism of their parents' lives and sought personal freedom, new forms of community, and self-expression. In this view, politics was only one part of a broader change in values." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t812", name: "Topic 8.12 Quiz: Youth Culture of the 1960s", group: "Unit 8: 1945 to 1980",
      items: [
        mcq("t812-m01", "t812-s1", "easy", null, "The case from which the excerpt comes arose when students were suspended for",
          ["wearing black armbands to protest the Vietnam War","demanding an end to segregated schools in Des Moines","refusing to salute the flag because of their religion","publishing a school newspaper that supported the draft"],
          ["Correct. Three Des Moines students wore black armbands in December 1965 to protest the Vietnam War, and the school suspended them.", "The case did not involve segregation.", "The flag salute case, West Virginia v. Barnette, was decided in 1943.", "The students opposed the war, and the case did not involve a newspaper."]),
        mcq("t812-m02", "t812-s1", "moderate", null, "Which statement best summarizes the legal principle in the excerpt?",
          ["Student speech is protected unless it substantially disrupts school activities.","School officials may ban any speech that they fear could lead to disagreement.","Students' constitutional rights end when they enter the school building.","The First Amendment protects adult speech but gives no protection to minors."],
          ["Correct. The Court said that students are persons with fundamental rights and that officials need more than undifferentiated fear to ban speech.", "The Court rejected the idea that fear of disagreement is enough to ban speech.", "The Court said the opposite, that students possess fundamental rights.", "The Court said students are 'persons' under the Constitution."]),
        mcq("t812-m03", "t812-s1", "difficult", "Comparison", "The reasoning in the excerpt is most similar to the reasoning of which earlier decision?",
          ["West Virginia v. Barnette (1943), which barred forced flag salutes in school","Schenck v. United States (1919), which allowed punishment of antiwar speech","Plessy v. Ferguson (1896), which upheld segregated public facilities","Korematsu v. United States (1944), which upheld Japanese American internment"],
          ["Correct. Barnette ruled that public schools could not force students to express a belief, and Tinker likewise protected students' freedom of expression.", "Schenck allowed limits on antiwar speech under a clear and present danger test, so its result differs from Tinker.", "Plessy upheld segregation and did not concern student expression.", "Korematsu upheld a wartime government action against civil liberties, the opposite of this approach."]),
        mcq("t812-m04", "t812-s2", "moderate", "Causation", "Nixon issued this statement most directly after which events of spring 1970?",
          ["the invasion of Cambodia and the shootings at Kent State and Jackson State","the Tet Offensive and the disclosure of the My Lai massacre in Vietnam","the police clashes outside the 1968 Democratic convention in Chicago","the March on the Pentagon and the Berkeley Free Speech Movement"],
          ["Correct. Protests followed the invasion of Cambodia in late April 1970, and National Guard troops killed four students at Kent State on May 4, and police killed two at Jackson State later that month.", "The Tet Offensive was in January 1968, and My Lai occurred in March 1968.", "The Chicago convention violence took place in August 1968.", "The March on the Pentagon was in October 1967, and the Free Speech Movement began at Berkeley in 1964."]),
        mcq("t812-m05", "t812-s2", "moderate", null, "By appointing a commission, Nixon showed that he treated campus violence mainly as",
          ["a problem whose causes should be studied and addressed","a threat that required troops to occupy every campus","the result of a plot organized by foreign governments","a reason to end the draft and bring the troops home"],
          ["Correct. The commission, chaired by William Scranton, was asked to identify causes of campus violence and to suggest ways of resolving legitimate grievances.", "Nixon appointed a commission and did not order troops to every campus.", "The statement does not blame foreign governments.", "The statement says nothing about ending the draft."]),
        mcq("t812-m06", "t812-s2", "difficult", "Comparison", "Which group would most likely have criticized the excerpt for passing over the use of force against protesters?",
          ["student antiwar leaders who cited the shootings at Kent State","supporters of the Silent Majority who blamed campus radicals","members of the Young Americans for Freedom who backed Nixon","Cold War hawks in Congress who strongly favored the war"],
          ["Correct. The excerpt speaks of 'tragic results' but does not mention the killing of students by troops and police, which antiwar students stressed.", "Supporters of the Silent Majority blamed protesters for disorder and would likely welcome the statement.", "The Young Americans for Freedom were conservative and backed firm action against campus disorder.", "Hawks in Congress favored the war and tended to blame protesters."]),
        mcq("t812-m07", "t812-s3", "easy", null, "Members of the counterculture most directly criticized",
          ["the conformity and materialism of postwar middle-class life","the growth of the welfare state begun under the New Deal","the Supreme Court's school desegregation rulings of the 1950s","the growth of labor unions during the 1930s and 1940s"],
          ["Correct. The passage says they rejected the values of their parents' middle-class world and the 'consumer culture.'", "The passage does not connect the counterculture to criticism of the New Deal.", "The passage does not mention the Court's rulings, which many young people supported.", "The passage does not concern labor unions."]),
        mcq("t812-m08", "t812-s3", "moderate", "Causation", "Which later development was partly a reaction against the values of the counterculture?",
          ["the rise of the New Right and its appeal to family values","the passage of the Great Society programs in 1964 and 1965","the start of the Montgomery bus boycott in December 1955","the Marshall Plan's aid to rebuild Western Europe after the war"],
          ["Correct. Many conservatives, including Phyllis Schlafly and Jerry Falwell, built a movement in the 1970s on opposition to the moral changes associated with the 1960s.", "The Great Society came in 1964 and 1965, during the counterculture's rise, and was not a reaction to it.", "The Montgomery bus boycott began in 1955, before the counterculture.", "The Marshall Plan began in 1948 and concerned Europe's recovery."]),
        ...saq("t812-q1", "t812-s4", "SAQ 1", "Use the passages below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE major difference between the interpretation of the youth revolt in Passage 1 and the interpretation in Passage 2.",
            earns: "Describes a difference: Passage 1 says the revolt grew mainly from political causes such as civil rights and the war, and Passage 2 says it grew mainly from a cultural break between generations.",
            yes: ["Passage 1 says political causes such as civil rights and Vietnam drove the youth revolt, while Passage 2 says a generational break in values and culture drove it.", "Passage 1 treats the revolt as a political movement to improve institutions, while Passage 2 treats politics as only one part of a wider cultural change."],
            no: ["Both passages are about young people (a similarity).", "Passage 2 mentions rock music (names a detail without a contrast)."],
            example: "Passage 1 argues that the youth revolt was mainly a political movement that grew from civil rights activism and opposition to the Vietnam War. Passage 2 argues that it was mainly a cultural break between generations over values such as conformity and consumerism.",
            notExample: "The passages have different views about young people." },
          { prompt: "Explain ONE piece of evidence from 1960 to 1975, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
            earns: "Names specific evidence that political causes drove the youth revolt and explains how it supports Passage 1.",
            yes: ["The Port Huron Statement of 1962, written by Students for a Democratic Society, called for participatory democracy and criticized American institutions.", "The Free Speech Movement at Berkeley in 1964 began when students who had worked in the civil rights movement protested limits on political activity on campus.", "Student protests against the draft and the war, such as the Yale and Pentagon demonstrations of 1967 and 1968, were organized as political action."],
            no: ["Young people were angry (too general).", "Woodstock took place in 1969 (a cultural event that supports Passage 2)."],
            example: "The Free Speech Movement at Berkeley in 1964 began when students who had joined civil rights campaigns in the South protested the university's ban on political organizing on campus. This supports Passage 1 because it shows civil rights activism leading directly to student political protest.",
            notExample: "Students protested at colleges." },
          { prompt: "Explain ONE piece of evidence from 1960 to 1975, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
            earns: "Names specific evidence of a cultural break between generations and explains how it supports Passage 2.",
            yes: ["The Woodstock festival in 1969 drew hundreds of thousands of young people to a celebration of music, community, and personal freedom.", "The spread of rock music, long hair, and new styles of dress marked a generational divide in culture that went beyond politics.", "The hippie communities in Haight-Ashbury and rural communes rejected the consumer values of middle-class life."],
            no: ["The baby boom was large (does not tie to cultural break).", "Students protested the Vietnam War (supports Passage 1)."],
            example: "The Woodstock festival of 1969 brought together hundreds of thousands of young people for music, camping, and a spirit of freedom. This supports Passage 2 because it shows a shared youth culture that was based on values and style rather than on a political program.",
            notExample: "Young people had their own culture." },
        ]),
      ] },
  ],
};
