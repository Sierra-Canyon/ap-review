// AP U.S. History, Unit 8 topic quiz 8.10: The African American Civil Rights Movement, 1960s.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.10", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u8", type: "fr", set, part, sub: "abc"[i], topic: "8.10", lead, ...p }));

export const sets = {
  "t810-s1": {
    id: "t810-s1", name: "Kennedy's report on civil rights, June 1963", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Now the time has come for this Nation to fulfill its promise. The events in Birmingham and elsewhere have so increased the cries for equality that no city or State or legislative body can prudently choose to ignore them. ... We face, therefore, a moral crisis as a country and as a people. It cannot be met by repressive police action. It cannot be left to increased demonstrations in the streets. It cannot be quieted by token moves or talk. It is a time to act in the Congress, in your State and local legislative body and, above all, in all of our daily lives. ... I am, therefore, asking the Congress to enact legislation giving all Americans the right to be served in facilities which are open to the public--hotels, restaurants, theaters, retail stores, and similar establishments." },
      { cite: "John F. Kennedy, Radio and Television Report to the American People on Civil Rights, June 11, 1963. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/radio-and-television-report-the-american-people-civil-rights", kind: "primary" },
    ] }],
  },
  "t810-s2": {
    id: "t810-s2", name: "Johnson signs the Voting Rights Act, 1965", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "This act flows from a clear and simple wrong. Its only purpose is to right that wrong. Millions of Americans are denied the right to vote because of their color. This law will ensure them the right to vote. The wrong is one which no American, in his heart, can justify. The right is one which no American, true to our principles, can deny. ... This law covers many pages. But the heart of the act is plain. Wherever, by clear and objective standards, States and counties are using regulations, or laws, or tests to deny the right to vote, then they will be struck down. If it is clear that State officials still intend to discriminate, then Federal examiners will be sent in to register all eligible voters." },
      { cite: "Lyndon B. Johnson, Remarks in the Capitol Rotunda at the Signing of the Voting Rights Act, August 6, 1965. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/remarks-the-capitol-rotunda-the-signing-the-voting-rights-act", kind: "primary" },
    ] }],
  },
  "t810-s3": {
    id: "t810-s3", name: "From integration to Black Power", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "By the mid-1960s, some younger activists had grown impatient with the pace of change. After Freedom Summer in 1964, and after the Democratic national convention that year refused to seat the Mississippi Freedom Democratic Party in place of the state's all-white delegation, many in the Student Nonviolent Coordinating Committee doubted that cooperation with white liberals and the federal government would be enough. In 1966 Stokely Carmichael, the new chairman of the committee, popularized the slogan Black Power, which urged Black Americans to build their own political and economic institutions and to control their own communities. Supporters said it expressed pride and self-determination. Critics, including many older leaders, feared it would divide the movement and cost it the support of white allies." },
      PRACTICE,
    ] }],
  },
  "t810-s4": {
    id: "t810-s4", name: "Johnson at Howard University, 1965", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "But for the great majority of Negro Americans-the poor, the unemployed, the uprooted, and the dispossessed--there is a much grimmer story. They still, as we meet here tonight, are another nation. Despite the court orders and the laws, despite the legislative victories and the speeches, for them the walls are rising and the gulf is widening. ... Thirty-five years ago the rate of unemployment for Negroes and whites was about the same. Tonight the Negro rate is twice as high. ... Of course Negro Americans as well as white Americans have shared in our rising national abundance. But the harsh fact of the matter is that in the battle for true equality too many--far too many--are losing ground every day." },
      { cite: "Lyndon B. Johnson, Commencement Address at Howard University: \"To Fulfill These Rights,\" June 4, 1965. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/commencement-address-howard-university-fulfill-these-rights", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t810", name: "Topic 8.10 Quiz: The African American Civil Rights Movement, 1960s", group: "Unit 8: 1945 to 1980",
      items: [
        mcq("t810-m01", "t810-s1", "moderate", "Causation", "Kennedy gave this address most directly in response to",
          ["the Birmingham protests and the violent reaction to them","the Supreme Court's decision in Brown v. Board of Education","the arrest of Rosa Parks and the Montgomery bus boycott","the standoff over missiles in Cuba in October 1962"],
          ["Correct. The Birmingham campaign of spring 1963 and the confrontation at the University of Alabama on the day of the speech pushed Kennedy to ask Congress for a civil rights law.", "Brown was decided in 1954, nine years before this address, and was not its immediate cause.", "Parks was arrested in 1955, and the Montgomery bus boycott ended in 1956.", "The Cuban Missile Crisis of October 1962 was resolved by a deal with the Soviet Union and had no link to this speech."]),
        mcq("t810-m02", "t810-s1", "moderate", null, "Kennedy's main purpose in this address was to",
          ["win support for a law against discrimination in public places","announce that federal troops were being sent to Birmingham","ask Congress for a constitutional amendment protecting the vote","persuade protesters to end the sit-ins and marches"],
          ["Correct. Kennedy asked Congress to guarantee service in hotels, restaurants, theaters, and stores, and the proposal became the Civil Rights Act of 1964.", "Troops were discussed in Kennedy's earlier telegram to Governor Wallace and are not the subject of this address.", "A voting rights law came in 1965, and Kennedy's request here is about public accommodations.", "Kennedy said the crisis could not be left to demonstrations but did not ask protesters to stop."]),
        mcq("t810-m03", "t810-s1", "moderate", "Causation", "Which law most directly carried out the request in the last sentence of the excerpt?",
          ["the Civil Rights Act of 1964","the Voting Rights Act of 1965 under Johnson","the Civil Rights Act of 1957 under Eisenhower","the Fair Housing Act of 1968 under Johnson"],
          ["Correct. Title II of the Civil Rights Act of 1964 banned discrimination in hotels, restaurants, theaters, and other public accommodations.", "The Voting Rights Act of 1965 dealt with discrimination in voting.", "The 1957 act created the Civil Rights Division and was passed before Kennedy took office.", "The Fair Housing Act of 1968 dealt with the sale and rental of housing."]),
        mcq("t810-m04", "t810-s2", "easy", null, "According to the excerpt, what would the law do where states or counties used tests to deny the vote?",
          ["strike down the tests and send in federal examiners","require every state to hold elections for federal judges","give Congress the power to choose each state's electors","suspend elections until the tests had been rewritten"],
          ["Correct. Johnson says such tests 'will be struck down' and that federal examiners will register eligible voters where officials still discriminate.", "The excerpt says nothing about elections for judges.", "The law did not change how electors are chosen.", "The law did not ban elections."]),
        mcq("t810-m05", "t810-s2", "difficult", "Causation", "Which event most directly led Johnson to press Congress for this law in early 1965?",
          ["the beating of marchers by Alabama state troopers at Selma", "the murder of three civil rights workers in Mississippi in 1964", "the March on Washington for Jobs and Freedom in 1963", "the bombing of a Birmingham church in September 1963"],
          ["Correct. Televised violence against marchers at Selma in March 1965 led Johnson to call for a voting rights bill in his March 1965 address to Congress.", "The 1964 murders drew national attention and helped pass the Civil Rights Act of 1964, but Selma was the direct spur to the voting law.", "The 1963 March on Washington helped build support for the Civil Rights Act of 1964.", "The 1963 church bombing in Birmingham also helped build support for the 1964 act."]),
        mcq("t810-m06", "t810-s2", "moderate", null, "The act in the excerpt most directly enforced rights promised by which constitutional amendment?",
          ["the Fifteenth Amendment", "the Fourteenth Amendment", "the Nineteenth Amendment", "the Twenty-fourth Amendment"],
          ["Correct. The Fifteenth Amendment, ratified in 1870, barred denying the vote because of race, and Johnson noted that 95 years had passed since then.", "The Fourteenth Amendment concerns citizenship and equal protection and does not directly address race and voting.", "The Nineteenth Amendment, ratified in 1920, gave women the vote.", "The Twenty-fourth Amendment, ratified in 1964, banned poll taxes in federal elections."]),
        mcq("t810-m07", "t810-s3", "moderate", "Causation", "Which development most directly contributed to the shift in strategy described in the passage?",
          ["disappointment over slow change after Freedom Summer and the 1964 convention","the Supreme Court's 1954 ruling that segregated schools were illegal","John F. Kennedy's election in 1960 with strong support from Black voters","the passage of the Civil Rights Act of 1964 by large majorities in Congress"],
          ["Correct. The refusal to seat the Mississippi Freedom Democratic Party in 1964 convinced many young activists that white liberals and the national party would not deliver real change.", "Brown was decided in 1954 and led to the early movement for integration, not to Black Power.", "Kennedy's election in 1960 preceded the sit-ins and Freedom Rides and does not explain the shift of 1966.", "Passage of the 1964 act was a victory, and the passage describes frustration after it."]),
        mcq("t810-m08", "t810-s3", "difficult", "Comparison", "The Black Power slogan was most similar to the message of which earlier leader or group?",
          ["Marcus Garvey and the Universal Negro Improvement Association","Booker T. Washington and the Tuskegee Institute in Alabama","William Lloyd Garrison and the abolitionists of the 1830s","Thaddeus Stevens and the Radical Republicans of Reconstruction"],
          ["Correct. Garvey's movement of the 1920s stressed racial pride, Black economic and political independence, and separation from white-led institutions.", "Washington urged Black Americans to accept segregation for the time being and to advance through vocational training, which differs from Black Power's demand for control.", "The abolitionists sought to end slavery through a movement with many white leaders and did not stress Black separatism.", "The Radical Republicans worked through federal law to protect freed slaves and were mostly white politicians."]),
        ...saq("t810-q1", "t810-s4", "SAQ 1", "Use the excerpt below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE argument Johnson makes about equality in the excerpt.",
            earns: "Describes an argument, such as that laws and court orders had not helped most poor Black Americans, that the gap in jobs between Black and white Americans was growing, or that many Black Americans were losing ground.",
            yes: ["Johnson argues that court orders and laws had not improved life for most poor Black Americans.", "Johnson argues that the unemployment gap between Black and white workers had grown wider since the 1930s.", "Johnson argues that a Black middle class was gaining while the poor majority was losing ground."],
            no: ["Johnson speaks at a university (not an argument).", "Johnson says the Civil Rights Act ended racism (the opposite of the excerpt)."],
            example: "Johnson argues that, despite court orders and new laws, most poor Black Americans were falling further behind, and he points out that their unemployment rate had grown to twice the rate for whites.",
            notExample: "Johnson thinks equality is good." },
          { prompt: "Explain ONE development from 1945 to 1965, not mentioned in the excerpt, that contributed to progress toward legal equality for African Americans.",
            earns: "Explains how a specific development, such as Brown v. Board, the Montgomery bus boycott, the sit-ins, or the Civil Rights Act of 1964, advanced legal equality.",
            yes: ["The Supreme Court's decision in Brown v. Board of Education (1954) declared school segregation unconstitutional and gave the movement a legal basis.", "The Civil Rights Act of 1964 banned segregation in public accommodations and discrimination in employment.", "The sit-ins and Freedom Rides of 1960 and 1961 forced national attention to segregation and led to desegregation of some facilities."],
            no: ["Black Americans protested (too general).", "The Voting Rights Act of 1965 (it was signed after the excerpt's date, June 1965)."],
            example: "The Montgomery bus boycott of 1955 and 1956 showed that Black communities could organize to challenge segregation, and it ended in a Supreme Court ruling that bus segregation was unconstitutional.",
            notExample: "Things got better over time." },
          { prompt: "Explain ONE way that federal action or social change between 1965 and 1980 responded to the concern Johnson raises about economic inequality.",
            earns: "Explains a specific response, such as affirmative action, the Fair Housing Act, or expanded federal antipoverty and education programs, and links it to reducing inequality.",
            yes: ["Executive Order 11246 in 1965 and later affirmative action programs required federal contractors to take steps to hire and promote minorities.", "The Fair Housing Act of 1968 banned discrimination in the sale and rental of housing, which widened access to better neighborhoods and schools.", "Great Society programs such as Head Start and the Elementary and Secondary Education Act aimed to give poor children, many of them Black, equal chances in school."],
            no: ["Civil rights leaders gave speeches (not federal action or social change that responded).", "Congress ended poverty in 1970 (false)."],
            example: "In 1965 President Johnson issued Executive Order 11246, which required federal contractors to take affirmative steps to hire and promote workers regardless of race. This was a response to the idea that opening the doors was not enough.",
            notExample: "The government did more." },
        ]),
      ] },
  ],
};
