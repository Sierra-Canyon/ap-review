// AP U.S. History, Unit 8 topic quiz 8.6: Early Steps in the Civil Rights Movement, 1940s and 1950s.
import { maps } from "../apush/maps.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.6", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t86-s1": {
    id: "t86-s1", name: "The Southern Manifesto, 1956", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "We regard the decisions of the Supreme Court in the school cases as a clear abuse of judicial power. It climaxes a trend in the Federal Judiciary undertaking to legislate, in derogation of the authority of Congress, and to encroach upon the reserved rights of the States and the people. ... We commend the motives of those States which have declared the intention to resist forced integration by any lawful means. ... We pledge ourselves to use all lawful means to bring about a reversal of this decision which is contrary to the Constitution and to prevent the use of force in its implementation." },
      { cite: "Declaration of Constitutional Principles (the Southern Manifesto), presented in the U.S. Senate by Walter F. George, March 12, 1956, as printed in the Congressional Record and reproduced by Wikisource.", url: "https://en.wikisource.org/wiki/Southern_Manifesto", kind: "primary" },
    ] }],
  },
  "t86-s2": {
    id: "t86-s2", name: "School segregation laws, 1954", label: "Map", intro: "Use the map below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { svg: maps["f8a-school-laws-1954"], caption: "State laws on segregated public schools when Brown v. Board of Education was decided, 1954 (present-day state lines shown). The District of Columbia also required segregated schools." },
      { cite: "Map drawn for this review from Natural Earth land outlines and U.S. Census Bureau state boundaries (public domain). States checked against the National Archives, Prologue, \"Brown v. Board of Education of Topeka,\" and HISTORY, \"8 Things You Should Know About Brown v. Board of Education.\"", url: "https://www.archives.gov/publications/prologue/2004/spring/brown-v-board-1.html", kind: "map" },
    ] }],
  },
  "t86-s3": {
    id: "t86-s3", name: "Paths to change before 1956", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the 1940s and 1950s civil rights groups pursued change through the courts and through protest. The NAACP, with Thurgood Marshall as its leading lawyer, won cases against all-white primaries in Smith v. Allwright (1944) and against restrictive housing covenants in Shelley v. Kraemer (1948), and then argued Brown v. Board of Education. A. Philip Randolph's threat of a march on Washington in 1941 led President Roosevelt to ban discrimination in defense industries, and in 1947 Jackie Robinson broke baseball's color line with the Brooklyn Dodgers. In 1955 and 1956 the Montgomery Bus Boycott showed that ordinary Black residents could sustain a mass protest, and it made Martin Luther King Jr. a national leader." },
      PRACTICE,
    ] }],
  },
  "t86-s4": {
    id: "t86-s4", name: "Brown v. Board of Education II, 1955", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "These cases were decided on May 17, 1954. The opinions of that date, declaring the fundamental principle that racial discrimination in public education is unconstitutional, are incorporated herein by reference. All provisions of federal, state, or local law requiring or permitting such discrimination must yield to this principle. There remains for consideration the manner in which relief is to be accorded. ... Full implementation of these constitutional principles may require solution of varied local school problems. School authorities have the primary responsibility for elucidating, assessing, and solving these problems; courts will have to consider whether the action of school authorities constitutes good faith implementation of the governing constitutional principles." },
      { cite: "Supreme Court of the United States, Brown v. Board of Education of Topeka (Brown II), 349 U.S. 294 (1955), opinion of the Court.", url: "https://supreme.justia.com/cases/federal/us/349/294/", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t86", name: "Topic 8.6 Quiz: Early Steps in the Civil Rights Movement, 1940s and 1950s", group: "Unit 8: 1945 to 1980",
      items: [
      mcq("t86-m01", "t86-s1", "easy", "Causation",
        "The declaration was most directly a response to which event?",
        ["the Supreme Court's decision in Brown v. Board", "President Truman's order to integrate the armed forces", "the Civil Rights Act of 1964 banning public segregation", "the March on Washington for Jobs and Freedom in 1963"],
        ["Correct. The authors attack \"the decisions of the Supreme Court in the school cases,\" which means Brown, decided in 1954.", "Truman's order came in 1948 and concerned the military, not schools.", "The Civil Rights Act was passed in 1964, eight years after the declaration.", "The March on Washington took place in 1963, after the declaration."]),
      mcq("t86-m02", "t86-s1", "moderate", "",
        "Which argument do the authors make about the Supreme Court?",
        ["It had overstepped its role and invaded the states' powers.", "It had failed to act quickly enough to end segregation.", "It had been ordered by the president to rule on schools.", "It had ignored an act of Congress that required integration."],
        ["Correct. They accuse the Court of an \"abuse of judicial power\" that encroached on \"the reserved rights of the States.\"", "The authors oppose the ruling and do not think it was too slow.", "The excerpt does not say the president directed the Court.", "No act of Congress required integrated schools in 1956."]),
      mcq("t86-m03", "t86-s1", "difficult", "Comparison",
        "The authors' argument is most similar to the argument of which earlier group?",
        ["South Carolina leaders who argued in 1832 that states could resist federal law", "Federalists who argued in 1788 for a stronger national government", "Abraham Lincoln in 1861, when he said no state could lawfully leave the Union", "Progressives in 1912 who sought more federal regulation of big business"],
        ["Correct. Like the supporters of nullification, the authors argue that federal power has overreached and that states may resist it.", "The Federalists wanted to expand national power, the opposite of the authors' aim.", "Lincoln argued for the supremacy of the federal government over the states.", "Progressives asked for greater federal power, and the authors seek to limit it."]),
      mcq("t86-m04", "t86-s2", "moderate", "",
        "Which statement about school segregation in 1954 is best supported by the map?",
        ["Some states outside the Confederacy required segregated schools.", "Only states that seceded in 1861 required segregated schools.", "No state in the West permitted or required segregated schools.", "Every state east of the Mississippi River required segregated schools."],
        ["Correct. Missouri, Kentucky, West Virginia, Maryland, and Delaware are shaded solid, and none of them was a Confederate state.", "The map shades Missouri, Kentucky, Maryland, and Delaware, which stayed in the Union in 1861.", "Arizona, New Mexico, and Wyoming are hatched, which means they permitted segregated schools.", "Many states east of the Mississippi, such as New York and Illinois, are unshaded."]),
      mcq("t86-m05", "t86-s2", "easy", "Causation",
        "Why did the Brown decision of 1954 have a direct effect on the shaded states?",
        ["Their laws required or permitted school segregation, now unconstitutional.", "Their legislatures had asked the Court to strike down all racial laws.", "Their schools had already been desegregated by order of Congress.", "Their governors had agreed in advance to follow the decision."],
        ["Correct. Brown struck down school segregation, so laws that required or permitted it in these states could no longer stand.", "Most of these states opposed the case, and none asked the Court to end racial laws.", "Congress had not ordered desegregation of any state's schools by 1954.", "Most governors of these states opposed the decision, as the Southern Manifesto of 1956 later showed."]),
      mcq("t86-m06", "t86-s2", "moderate", "Causation",
        "The Montgomery Bus Boycott of 1955 and 1956 took place in a state shaded solid on the map. Which fact best explains why segregation was so widespread there?",
        ["Alabama's laws and city rules required segregation in many public places.", "Alabama's courts had ruled that Brown did not apply to city buses.", "The federal government had ordered segregated buses during World War II.", "The Fourteenth Amendment allowed states to segregate public transportation."],
        ["Correct. Alabama required segregated schools, and Montgomery's bus rules also separated riders by race, which the boycott challenged.", "Brown was decided in 1954, and the boycott began in December 1955, so no such ruling is involved in the fact.", "The federal government did not order segregated buses during the war.", "The Fourteenth Amendment guarantees equal protection and does not permit segregation by law."]),
      mcq("t86-m07", "t86-s3", "moderate", "Comparison",
        "Which statement best compares the methods described in the passage?",
        ["The NAACP relied on lawsuits, while Randolph and the boycotters used mass pressure.", "The NAACP relied on boycotts, while Randolph and Robinson relied on lawsuits.", "All of these groups relied mainly on armed resistance to segregation.", "All of these groups waited for Congress to pass new civil rights laws."],
        ["Correct. The NAACP argued cases in court, and Randolph's march threat and the boycott put pressure on officials through large numbers of people.", "The passage describes the NAACP's court victories, not boycotts.", "None of the actions described was violent.", "The groups acted through courts and protest, not by waiting for Congress."]),
      mcq("t86-m08", "t86-s3", "difficult", "Causation",
        "Which development of World War II most directly encouraged the movement described in the passage?",
        ["the Double V campaign linking victory abroad to equality at home", "the desegregation of the armed forces by Roosevelt in 1942", "the Supreme Court's ending of school segregation in 1944", "the internment of Japanese Americans in 1942 on the West Coast"],
        ["Correct. Black newspapers and leaders urged victory over fascism abroad and over racism at home, and many returning veterans joined the movement.", "The armed forces remained segregated during the war and were not desegregated until after Truman's 1948 order.", "The Court's school ruling came in 1954, not 1944.", "The internment of Japanese Americans was a wartime denial of rights, and it did not by itself spur the Black freedom movement."]),
      { id: "t86-q2a", skill: "u8", type: "fr", set: "t86-s4", part: "SAQ 2", sub: "a", topic: "8.6",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Describe ONE way the Court's decision in this excerpt shaped how school desegregation would be carried out.",
        earns: "Describes a way the decision shaped desegregation: local school authorities had the first responsibility, and courts would judge whether their plans were carried out in good faith.",
        yes: ["The Court gave local school authorities the main responsibility for solving the problems of desegregation.", "The Court said courts would have to decide whether the actions of school authorities were a good faith effort to follow the 1954 ruling.", "The Court held that laws requiring or permitting segregated schools must give way to the 1954 principle, and it turned to how that would be carried out."],
        no: ["The Court said segregation was unconstitutional (the 1954 holding, not how it would be carried out).", "The Court wanted schools integrated (no specific way described)."],
        example: "The Court left the first responsibility for desegregation to local school authorities. It said that courts would then judge whether those authorities were acting in good faith to carry out the 1954 principle.",
        notExample: "The Court said that segregated schools were wrong." },
      { id: "t86-q2b", skill: "u8", type: "fr", set: "t86-s4", part: "SAQ 2", sub: "b", topic: "8.6",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE example of resistance to school desegregation from 1955 to 1960.",
        earns: "Names a specific example of resistance and explains how it opposed desegregation.",
        yes: ["In the Southern Manifesto of 1956, nineteen senators and seventy-seven representatives pledged to use all lawful means to reverse Brown.", "In 1957 Governor Orval Faubus used the Arkansas National Guard to keep nine Black students out of Central High School in Little Rock.", "Virginia officials practiced massive resistance, and in 1959 Prince Edward County closed its public schools rather than integrate them.", "White Citizens' Councils organized in the South to pressure officials and punish supporters of integration."],
        no: ["Some southerners disliked the decision (no specific example).", "The NAACP filed lawsuits (an action for desegregation, not resistance)."],
        example: "In 1957 Governor Orval Faubus of Arkansas ordered the National Guard to keep nine Black students from entering Central High School in Little Rock. This was open resistance by a state official to a federal court order to desegregate.",
        notExample: "Southern states did not like Brown." },
      { id: "t86-q2c", skill: "u8", type: "fr", set: "t86-s4", part: "SAQ 2", sub: "c", topic: "8.6",
        lead: "Use the excerpt below to answer all parts of the question that follows.",
        prompt: "Explain ONE way the federal government responded to resistance to school desegregation from 1957 to 1964.",
        earns: "Names a specific federal action and explains how it responded to resistance.",
        yes: ["In 1957 President Eisenhower sent the 101st Airborne Division to Little Rock to enforce a court order and protect the Black students at Central High School.", "In 1962 President Kennedy sent federal marshals and troops to the University of Mississippi to enforce the admission of James Meredith.", "Title VI of the Civil Rights Act of 1964 allowed the government to cut off federal funds to schools that discriminated."],
        no: ["Congress passed civil rights laws (no specific law or link).", "The Supreme Court decided Brown (the decision being resisted, not a response)."],
        example: "In 1957 President Eisenhower sent the 101st Airborne Division to Little Rock and federalized the Arkansas National Guard. This enforced a federal court order and allowed the nine Black students to attend Central High School.",
        notExample: "The federal government wanted schools to be integrated." },
      ] },
  ],
};
