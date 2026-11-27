// AP U.S. History, Unit 8 topic quiz 8.8: The Vietnam War.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.8", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t88-s1": {
    id: "t88-s1", name: "The March on the Pentagon, 1967", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { img: "images/apush/u8-pentagon-march-war-criminal.jpg", alt: "A vertical black and white photograph with film edges showing. A dense crowd of young protesters, mostly young men with short hair, fills the bottom half. Above them a man raises a tall placard on a pole: a large drawing of President Lyndon B. Johnson's face, grinning and wearing a wide-brimmed hat, above the words War Criminal in bold letters. A young man sits on another's shoulders in the middle of the crowd. Other smaller signs rise over the heads, including one at the right reading Ohio State. Trees line the horizon.", caption: "A photograph by Marion S. Trikosko for U.S. News & World Report at the March on the Pentagon, October 21, 1967, when tens of thousands of demonstrators rallied in Washington and marched to the Pentagon to protest the Vietnam War.", credit: "Library of Congress, Prints and Photographs Division, U.S. News & World Report Magazine Photograph Collection, LC-DIG-ppmsca-89501", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2024640715/" },
      { cite: "Marion S. Trikosko, [Large crowd of anti-Vietnam War protesters with signs, one depicting President Lyndon B. Johnson, near the Pentagon during the March on the Pentagon, October 21, 1967], U.S. News & World Report. Library of Congress.", url: "https://www.loc.gov/item/2024640715/", kind: "primary" },
    ] }],
  },
  "t88-s2": {
    id: "t88-s2", name: "Nixon on Cambodia, 1970", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "For 5 years, neither the United States nor South Vietnam has moved against these enemy sanctuaries because we did not wish to violate the territory of a neutral nation. Even after the Vietnamese Communists began to expand these sanctuaries 4 weeks ago, we counseled patience to our South Vietnamese allies and imposed restraints on our own commanders. ... Our third choice is to go to the heart of the trouble. That means cleaning out major North Vietnamese and Vietcong occupied territories--these sanctuaries which serve as bases for attacks on both Cambodia and American and South Vietnamese forces in South Vietnam. Some of these, incidentally, are as close to Saigon as Baltimore is to Washington." },
      { cite: "Richard Nixon, Address to the Nation on the Situation in Southeast Asia, April 30, 1970. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/address-the-nation-the-situation-southeast-asia-1", kind: "primary" },
    ] }],
  },
  "t88-s3": {
    id: "t88-s3", name: "New York Times Co. v. United States, 1971", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "We granted certiorari in these cases in which the United States seeks to enjoin the New York Times and the Washington Post from publishing the contents of a classified study entitled \"History of U.S. Decision-Making Process on Viet Nam Policy.\" ... \"Any system of prior restraints of expression comes to this Court bearing a heavy presumption against its constitutional validity.\" ... The Government \"thus carries a heavy burden of showing justification for the imposition of such a restraint.\" ... The District Court for the Southern District of New York, in the New York Times case, and the District Court for the District of Columbia and the Court of Appeals for the District of Columbia Circuit, in the Washington Post case, held that the Government had not met that burden. We agree." },
      { cite: "Supreme Court of the United States, New York Times Co. v. United States, 403 U.S. 713 (1971), per curiam opinion.", url: "https://supreme.justia.com/cases/federal/us/403/713/", kind: "primary" },
    ] }],
  },
  "t88-s4": {
    id: "t88-s4", name: "The War Powers Resolution, 1973", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "It is the purpose of this joint resolution to fulfill the intent of the framers of the Constitution of the United States and insure that the collective judgement of both the Congress and the President will apply to the introduction of United States Armed Forces into hostilities, or into situations where imminent involvement in hostilities is clearly indicated by the circumstances, and to the continued use of such forces in hostilities or in such situations. ... The constitutional powers of the President as Commander-in-Chief to introduce United States Armed Forces into hostilities, or into situations where imminent involvement in hostilities is clearly indicated by the circumstances, are exercised only pursuant to (1) a declaration of war, (2) specific statutory authorization, or (3) a national emergency created by attack upon the United States, its territories or possessions, or its armed forces." },
      { cite: "War Powers Resolution, Public Law 93-148, Section 2, November 7, 1973. The Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/20th_century/warpower.asp", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t88", name: "Topic 8.8 Quiz: The Vietnam War", group: "Unit 8: 1945 to 1980",
      items: [
      mcq("t88-m01", "t88-s1", "easy", "Causation",
        "The protest shown was most directly a response to which development?",
        ["the growth of American combat forces in Vietnam", "the Soviet invasion of Hungary in 1956", "President Truman's dismissal of General MacArthur", "the Cuban Missile Crisis of 1962"],
        ["Correct. By October 1967 the United States had nearly half a million troops in Vietnam, and the march was organized to protest the war.", "The Hungarian invasion took place in 1956 and led to no mass protest in Washington over American policy.", "Truman dismissed MacArthur in 1951, during the Korean War.", "The Cuban Missile Crisis took place in 1962."]),
      mcq("t88-m02", "t88-s1", "moderate", "Continuity and Change",
        "The sign calling President Johnson a \"War Criminal\" best reflects which change in the antiwar movement by 1967?",
        ["growing willingness to attack the president personally", "a decline in the number of young people willing to protest", "general agreement with the administration's war goals", "a shift of the main protests to foreign capitals"],
        ["Correct. Earlier dissent had often been polite, and by 1967 some protesters accused Johnson himself of wrongdoing.", "The photograph shows a dense crowd of young people, and the march drew tens of thousands.", "The sign shows opposition to the administration, not agreement.", "The photograph shows a protest in Washington."]),
      mcq("t88-m03", "t88-s1", "difficult", "Comparison",
        "The protesters' purpose is most similar to that of which earlier group?",
        ["the Anti-Imperialist League, which opposed the American war in the Philippines", "the America First Committee, which opposed entering World War II", "the Committee on Public Information, which promoted American entry into World War I", "the Women's Christian Temperance Union, which campaigned against alcohol"],
        ["Correct. Like the protesters in 1967, the Anti-Imperialists demanded an end to a war already under way, around 1899.", "America First sought to keep the country out of a war before the United States had entered it.", "The Committee on Public Information produced propaganda in favor of the war.", "The temperance movement concerned alcohol, not war."]),
      mcq("t88-m04", "t88-s2", "moderate", "Causation",
        "Which goal did Nixon give for the attacks on the sanctuaries?",
        ["to destroy enemy bases threatening American and South Vietnamese forces", "to form a formal military alliance with the Cambodian government", "to begin a bombing campaign against Hanoi and Haiphong", "to end the war quickly by invading North Vietnam itself"],
        ["Correct. He describes the sanctuaries as bases for attacks on American and South Vietnamese forces and says they must be cleaned out.", "He says aid to Cambodia would be limited and does not announce an alliance.", "The bombing of North Vietnam had begun in 1965 and is not the subject of this excerpt.", "The attacks described were on the Cambodian-Vietnam border, not an invasion of North Vietnam."]),
      mcq("t88-m05", "t88-s2", "moderate", "Causation",
        "Which result followed most directly from Nixon's announcement?",
        ["campus protests, including the shootings at Kent State", "the passage of the Gulf of Tonkin Resolution by Congress", "the end of the draft and the start of an all-volunteer force", "the election of Nixon as president on a peace platform"],
        ["Correct. The announcement set off protests across the country, and on May 4, 1970, National Guard troops killed four students at Kent State.", "The Gulf of Tonkin Resolution was passed in 1964.", "The draft ended in 1973, three years later.", "Nixon was elected in 1968, before this speech."]),
      mcq("t88-m06", "t88-s2", "difficult", "Causation",
        "Which later action by Congress was most directly a response to presidential decisions like this one?",
        ["the War Powers Resolution of 1973", "the Gulf of Tonkin Resolution of 1964", "the Twenty-sixth Amendment of 1971", "the Paris Peace Accords of 1973"],
        ["Correct. Many members of Congress believed Nixon had widened the war without their approval, and in 1973 they passed the resolution over his veto to limit such actions.", "The Tonkin Resolution gave the president broad authority in 1964 and came before this speech.", "The Twenty-sixth Amendment lowered the voting age to 18, and it was a response to the draft age, not to presidential war powers.", "The Paris Accords were an agreement with North Vietnam and were not an act of Congress."]),
      mcq("t88-m07", "t88-s3", "easy", "",
        "The study that the newspapers wanted to publish became known as which of the following?",
        ["the Pentagon Papers", "the Tonkin Gulf Resolution", "the Domino Theory", "the Port Huron Statement"],
        ["Correct. The Defense Department's secret history of the war was leaked by Daniel Ellsberg and published in 1971.", "The Tonkin Gulf Resolution was a law passed by Congress in 1964.", "The domino theory was an idea about the spread of communism.", "The Port Huron Statement was a founding document of Students for a Democratic Society in 1962."]),
      mcq("t88-m08", "t88-s3", "difficult", "Comparison",
        "Which earlier Supreme Court decision also limited a president's claim of wartime power?",
        ["Youngstown v. Sawyer, which blocked Truman's seizure of the steel mills", "Korematsu v. United States, which upheld the internment of Japanese Americans", "Schenck v. United States, which upheld a conviction for antiwar leaflets", "Plessy v. Ferguson, which upheld separate but equal facilities"],
        ["Correct. In 1952 the Court ruled that Truman had no authority to seize the mills, a limit on presidential power in wartime.", "Korematsu (1944) supported the government's wartime claim.", "Schenck (1919) upheld restrictions on speech during World War I.", "Plessy (1896) concerned segregation and was not a wartime case."]),
      { id: "t88-q2a", skill: "u8", type: "fr", set: "t88-s4", part: "SAQ 2", sub: "a", topic: "8.8",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Describe ONE argument the authors make about who should decide whether American forces enter hostilities.",
        earns: "Describes an argument: the decision belongs to Congress and the president together, as the framers intended, and the president may act alone only in limited cases.",
        yes: ["The authors argue that the framers intended Congress and the president to decide together on sending forces into hostilities.", "The authors say the president can use forces only after a declaration of war, specific authorization by Congress, or a national emergency created by an attack.", "The authors argue that Congress must also have a say in the continued use of forces, not only in their first use."],
        no: ["The authors support the Vietnam War (the excerpt does not discuss the war's merits).", "The president is Commander-in-Chief (a fact in the text, not the argument about who decides)."],
        example: "The authors argue that the framers meant for both Congress and the president to share the decision to send forces into hostilities. They say the president may act alone only after a declaration of war, specific authorization from Congress, or an attack on the United States.",
        notExample: "The president has the sole power to use the military." },
      { id: "t88-q2b", skill: "u8", type: "fr", set: "t88-s4", part: "SAQ 2", sub: "b", topic: "8.8",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE development from 1964 to 1973 that led Congress to pass the War Powers Resolution.",
        earns: "Names a specific development and explains how it led Congress to try to limit the president's war powers.",
        yes: ["Presidents Johnson and Nixon relied on the Gulf of Tonkin Resolution of 1964 to expand the war without a declaration, and many in Congress came to feel they had given up their role.", "Nixon's secret bombing of Cambodia, which began in 1969, and his invasion of Cambodia in 1970 showed that a president could widen the war without Congress's approval.", "The publication of the Pentagon Papers in 1971 showed that officials had misled the public and Congress about the war."],
        no: ["The war was unpopular (no specific development).", "The antiwar movement protested (no link to Congress's action)."],
        example: "In 1964 Congress passed the Gulf of Tonkin Resolution, which Presidents Johnson and Nixon later treated as authority for a huge war without a declaration. By 1973 many in Congress believed they had given the president too much power, so they passed the War Powers Resolution.",
        notExample: "The war went badly for the United States." },
      { id: "t88-q2c", skill: "u8", type: "fr", set: "t88-s4", part: "SAQ 2", sub: "c", topic: "8.8",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE effect of the Vietnam War on American society or government from 1965 to 1980, other than the passage of the War Powers Resolution.",
        earns: "Names a specific effect of the war and explains how it changed American society or government.",
        yes: ["The war increased public distrust of the government, because officials' claims of progress, such as before the Tet Offensive, were contradicted by events.", "The Twenty-sixth Amendment lowered the voting age to 18 in 1971, in part because young men could be drafted to fight but could not vote.", "The draft ended in 1973 and the country moved to an all-volunteer army after the war's draft system became widely unpopular.", "The antiwar movement divided the Democratic Party and helped lead to Johnson's decision not to seek reelection in 1968."],
        no: ["Many Americans died (a fact, not an effect on society or government).", "The war ended in 1975 (an event, not an effect)."],
        example: "The Vietnam War deepened public distrust of the government. Officials had promised that the war was being won, but the Tet Offensive in 1968 and the release of the Pentagon Papers in 1971 showed otherwise, so many Americans stopped trusting what leaders said.",
        notExample: "The United States lost the war." },
      ] },
  ],
};
