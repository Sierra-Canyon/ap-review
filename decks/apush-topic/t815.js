// AP U.S. History, Unit 8 topic quiz 8.15: Continuity and Change during the Period.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.15", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u8", type: "fr", set, part, sub: "abc"[i], topic: "8.15", lead, ...p }));

export const sets = {
  "t815-s1": {
    id: "t815-s1", name: "Two statements on relations with the Soviet Union, 1963 and 1972", intro: "Use the excerpts below to answer the questions that follow.",
    sources: [
      { title: "Source 1", blocks: [
        { p: "In short, both the United States and its allies, and the Soviet Union and its allies, have a mutually deep interest in a just and genuine peace and in halting the arms race. Agreements to this end are in the interests of the Soviet Union as well as ours--and even the most hostile nations can be relied upon to accept and keep those treaty obligations, and only those treaty obligations, which are in their own interest. So, let us not be blind to our differences-but let us also direct attention to our common interests and to the means by which those differences can be resolved." },
        { cite: "John F. Kennedy, Commencement Address at American University, June 10, 1963. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/commencement-address-american-university-washington", kind: "primary" },
      ] },
      { title: "Source 2", blocks: [
        { p: "First. They will proceed from the common determination that in the nuclear age there is no alternative to conducting their mutual relations on the basis of peaceful coexistence. Differences in ideology and in the social systems of the USA and the USSR are not obstacles to the bilateral development of normal relations based on the principles of sovereignty, equality, non-interference in internal affairs and mutual advantage. Second. The USA and the USSR attach major importance to preventing the development of situations capable of causing a dangerous exacerbation of their relations. Therefore, they will do their utmost to avoid military confrontations and to prevent the outbreak of nuclear war." },
        { cite: "United States and Soviet Union, Basic Principles of Relations Between the United States of America and the Union of Soviet Socialist Republics, Moscow, May 29, 1972. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/text-the-basic-principles-relations-between-the-united-states-america-and-the-union-soviet", kind: "primary" },
      ] },
    ],
  },
  "t815-s2": {
    id: "t815-s2", name: "Johnson on signing the Civil Rights Act, 1964", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "We believe that all men are created equal. Yet many are denied equal treatment. We believe that all men have certain unalienable rights. Yet many Americans do not enjoy those rights. We believe that all men are entitled to the blessings of liberty. Yet millions are being deprived of those blessings--not because of their own failures, but because of the color of their skin. ... But it cannot continue. Our Constitution, the foundation of our Republic, forbids it. The principles of our freedom forbid it. Morality forbids it. And the law I will sign tonight forbids it. ... The purpose of the law is simple. It does not restrict the freedom of any American, so long as he respects the rights of others." },
      { cite: "Lyndon B. Johnson, Radio and Television Remarks Upon Signing the Civil Rights Bill, July 2, 1964. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/radio-and-television-remarks-upon-signing-the-civil-rights-bill", kind: "primary" },
    ] }],
  },
  "t815-s3": {
    id: "t815-s3", name: "The American economy, 1945 to 1980", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the years after World War II, the American economy grew rapidly. Between 1945 and 1973 wages rose, home ownership spread to millions of families through the GI Bill and low-cost mortgages, and many workers belonged to unions that won pensions and health benefits. After 1973 the picture changed. The oil embargo raised energy prices, and the country suffered stagflation, a mix of high inflation and slow growth. Foreign competition hurt the steel and auto industries in the Northeast and Midwest, while many Americans and jobs moved to the South and West, the region called the Sunbelt." },
      PRACTICE,
    ] }],
  },
  "t815-s4": {
    id: "t815-s4", name: "Two views of the era's politics", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage 1", blocks: [
        { p: "From the late 1940s to the mid-1960s, American politics rested on a broad consensus. Most leaders of both parties accepted the New Deal's expansion of the federal government and agreed that the United States must contain communism. The Great Society extended this consensus by using federal power to fight poverty, protect civil rights, and provide health care. In this view, the period's main story is the continued growth of liberal government and a shared sense of national purpose." },
        PRACTICE,
      ] },
      { title: "Passage 2", blocks: [
        { p: "After 1965 the consensus broke down. The Vietnam War, urban unrest, and the Watergate scandal weakened Americans' trust in their government, and inflation and slow growth in the 1970s made many doubt that federal programs could solve social problems. A new conservative movement gained strength by attacking big government, high taxes, and changes in social values. In this view, the period's main story is the collapse of liberal confidence and the rise of the right." },
        PRACTICE,
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "t815", name: "Topic 8.15 Quiz: Continuity and Change during the Period", group: "Unit 8: 1945 to 1980",
      items: [
        mcq("t815-m01", "t815-s1", "moderate", "Comparison", "Which statement best describes what the two sources have in common?",
          ["Both urge the superpowers to reduce the danger of nuclear war.","Both demand that the Soviet Union give up communism at once.","Both announce the withdrawal of American forces from Europe.","Both end the arms race through treaties that ban nuclear weapons."],
          ["Correct. Source 1 and Source 2 both stress common interests in peace and the avoidance of nuclear war while accepting differences between the two systems.", "Neither source demands that the Soviet Union change its system, and Source 2 says ideology is not an obstacle.", "Neither source mentions withdrawing troops from Europe.", "Neither source bans nuclear weapons, and the arms race continued."]),
        mcq("t815-m02", "t815-s1", "moderate", "Causation", "Which development most directly made the agreement in Source 2 possible?",
          ["Nixon's policy of détente toward the Soviet Union","the collapse of the Warsaw Pact in Eastern Europe","the Soviet adoption of free-market economic reforms","the withdrawal of American forces from West Germany"],
          ["Correct. Nixon and his adviser Henry Kissinger pursued détente, and the Moscow summit of 1972 produced agreements on arms limits and relations.", "The Warsaw Pact ended in 1991, long after 1972.", "Soviet market reforms came under Gorbachev in the late 1980s.", "American forces stayed in West Germany throughout the Cold War."]),
        mcq("t815-m03", "t815-s1", "difficult", "Continuity and Change", "At the Moscow summit where Source 2 was signed, the two nations also signed",
          ["the SALT I treaty and the Anti-Ballistic Missile Treaty","the Limited Test Ban Treaty banning atmospheric tests","the Intermediate-Range Nuclear Forces Treaty of 1987","the Helsinki Accords on borders and human rights"],
          ["Correct. In May 1972 Nixon and Brezhnev signed SALT I and the ABM Treaty, which were the first major limits on nuclear arms.", "The Nuclear Test Ban Treaty was signed in 1963, soon after Source 1.", "The Intermediate-Range Nuclear Forces Treaty was signed in 1987 by Reagan and Gorbachev.", "The Helsinki Accords were signed in 1975."]),
        mcq("t815-m04", "t815-s2", "easy", null, "The first sentences of the excerpt echo which earlier document?",
          ["the Declaration of Independence","the Mayflower Compact of 1620","the Monroe Doctrine of 1823","the Emancipation Proclamation of 1863"],
          ["Correct. Johnson's phrases 'all men are created equal' and 'unalienable rights' come from the Declaration of Independence.", "The Mayflower Compact of 1620 was an agreement to form a government in Plymouth.", "The Monroe Doctrine of 1823 concerned European colonization in the Americas.", "The Emancipation Proclamation of 1863 freed slaves in Confederate-held areas."]),
        mcq("t815-m05", "t815-s2", "moderate", "Continuity and Change", "Which statement best describes a change in federal civil rights policy between 1954 and 1964?",
          ["Washington moved from court rulings to broad laws against discrimination.","Washington moved from passing laws to relying on court rulings alone.","Washington moved from enforcing civil rights to leaving it to the states.","Washington moved from supporting segregation to opposing desegregation."],
          ["Correct. After Brown in 1954 and limited laws in 1957 and 1960, the Civil Rights Act of 1964 banned segregation in public accommodations and discrimination in employment.", "This reverses the order, since the broad law came after the rulings.", "The 1964 law increased federal enforcement and did not return the issue to the states.", "Federal policy moved toward desegregation, and the government had not supported segregation in the years described."]),
        mcq("t815-m06", "t815-s2", "difficult", "Comparison", "Which group in Congress most strongly opposed the law described in the excerpt?",
          ["southern Democratic senators who used a filibuster", "most Republican senators, who voted against ending debate", "northern Democratic senators who wanted a weaker law", "members of Congress who belonged to civil rights groups"],
          ["Correct. Southern Democrats filibustered for weeks in 1964 before the Senate voted to end debate and pass the bill.", "A majority of Republican senators voted for ending debate, and their votes were needed to pass the bill.", "Northern Democrats generally supported the bill and wanted it passed.", "Civil rights groups lobbied for the bill and did not oppose it."]),
        mcq("t815-m07", "t815-s3", "moderate", "Continuity and Change", "Which change is described in the passage?",
          ["a shift from postwar growth to inflation and slow growth","a shift from a depression in 1945 to a boom in the 1950s","a shift from the decline of unions to their rapid growth","a shift from industry in the South to the Northeast"],
          ["Correct. The passage describes rising wages and home ownership until 1973 and stagflation afterward.", "The passage places the boom directly after the war and does not describe a depression in 1945.", "The passage describes strong unions in the postwar years and does not describe their rapid growth after 1973.", "The passage says people and jobs moved from the Northeast and Midwest to the South and West."]),
        mcq("t815-m08", "t815-s3", "difficult", "Causation", "The economic troubles of the late 1970s most directly helped which political development?",
          ["Reagan's 1980 promise of tax cuts and smaller government","Johnson's 1964 proposal of a Great Society to end poverty","Truman's 1949 proposal of the Fair Deal for American workers","Roosevelt's creation of Social Security during the Depression"],
          ["Correct. Inflation and slow growth under Carter helped Reagan win in 1980 on a promise to cut taxes and reduce federal regulation.", "The Great Society was proposed in a time of growth, before the troubles of the 1970s.", "The Fair Deal came in 1949, during the postwar boom.", "Social Security was created in 1935, during the Great Depression."]),
        ...saq("t815-q1", "t815-s4", "SAQ 1", "Use the passages below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE major difference between the interpretation of the period in Passage 1 and the interpretation in Passage 2.",
            earns: "Describes a difference: Passage 1 stresses a broad consensus and the growth of liberal government, and Passage 2 stresses the breakdown of that consensus and the rise of conservatism after 1965.",
            yes: ["Passage 1 says a consensus supported expanding federal government, while Passage 2 says trust in government and the consensus collapsed.", "Passage 1 stresses the growth of liberalism, while Passage 2 stresses the rise of a conservative movement."],
            no: ["Both passages discuss politics (a similarity).", "Passage 2 mentions Watergate (names a detail without a contrast)."],
            example: "Passage 1 argues that the period was marked by a broad consensus that supported a larger federal government and the Cold War. Passage 2 argues that after 1965 this consensus collapsed and conservatives gained strength by attacking big government.",
            notExample: "The passages disagree about the period." },
          { prompt: "Explain ONE piece of evidence from 1945 to 1968, not mentioned in Passage 1, that supports the interpretation in Passage 1.",
            earns: "Names specific evidence of consensus or growth of liberal government and explains how it supports Passage 1.",
            yes: ["Eisenhower, a Republican, accepted Social Security and signed the Federal-Aid Highway Act of 1956, which showed that the New Deal's role for government had bipartisan support.", "Congress passed the Civil Rights Act of 1964 and the Voting Rights Act of 1965 with votes from both parties, which showed support for federal action on equality.", "Medicare and Medicaid were created in 1965 by large Democratic majorities, which showed the growth of the federal role."],
            no: ["Many people agreed with each other (too general).", "Reagan was elected in 1980 (supports Passage 2)."],
            example: "President Eisenhower, a Republican, signed the Federal-Aid Highway Act of 1956, which created the interstate system with federal money. This supports Passage 1 because it shows that even Republicans accepted an active federal role.",
            notExample: "Both parties agreed on government." },
          { prompt: "Explain ONE piece of evidence from 1965 to 1980, not mentioned in Passage 2, that supports the interpretation in Passage 2.",
            earns: "Names specific evidence of declining trust or rising conservatism and explains how it supports Passage 2.",
            yes: ["The Watergate scandal, which led to Nixon's resignation in 1974, lowered public trust in the presidency and the federal government.", "The founding of the Moral Majority in 1979 and Phyllis Schlafly's campaign against the Equal Rights Amendment showed the strength of a new conservative movement.", "California's Proposition 13 in 1978 cut property taxes and showed voter anger about taxes and government."],
            no: ["People were unhappy (too general).", "The Great Society passed in 1965 (supports Passage 1)."],
            example: "The Watergate scandal led to Nixon's resignation in 1974, and many Americans came to distrust the government. This supports Passage 2's claim that trust in government fell after 1965.",
            notExample: "The government got worse." },
        ]),
      ] },
  ],
};
