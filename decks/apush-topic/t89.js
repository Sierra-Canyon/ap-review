// AP U.S. History, Unit 8 topic quiz 8.9: The Great Society.
import { bars } from "../../plot.js";

const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.9", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u8", type: "fr", set, part, sub: "abc"[i], topic: "8.9", lead, ...p }));

export const sets = {
  "t89-s1": {
    id: "t89-s1", name: "The Poor People's Campaign, 1968", label: "Image", intro: "Use the image below to answer the questions that follow.",
    sources: [{ title: "Image", blocks: [
      { img: "images/apush/u8-poor-peoples-march-1968.jpg", alt: "A black and white photograph with the film frame and frame numbers showing at the edges. A crowd of marchers, Black, white, and Latino, men and women, young and old, fills a downtown Washington street lined with office buildings, walking toward the camera. In front, an older Black woman in a flowered dress and head scarf and a young man in a light shirt clap as they walk. Many marchers carry identical small placards; two in front read Mas Dinero Ahora, Spanish for more money now. A white man in a suit and a photographer with a camera and wide hat watch at the right.", caption: "A photograph by Warren K. Leffler for U.S. News & World Report of the Poor People's Campaign marching in Washington, D.C., in June 1968. Martin Luther King Jr. had planned the campaign before his assassination in April, and it brought poor Americans of all races to camp in the capital and demand jobs and income.", credit: "Library of Congress, Prints and Photographs Division, U.S. News & World Report Magazine Photograph Collection, LC-DIG-ppmsca-04302", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2003688169/" },
      { cite: "Warren K. Leffler, Poor People's March at Lafayette Park and on Connecticut Avenue, U.S. News & World Report, June 18, 1968. Library of Congress.", url: "https://www.loc.gov/item/2003688169/", kind: "primary" },
    ] }],
  },
  "t89-s2": {
    id: "t89-s2", name: "Johnson signs the Elementary and Secondary Education Act, 1965", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "From our very beginnings as a nation, we have felt a fierce commitment to the ideal of education for everyone. It fixed itself into our democratic creed. ... Since 1946 Congress tried repeatedly, and failed repeatedly, to enact measures for elementary and secondary education. Now, within the past 3 weeks, the House of Representatives, by a vote of 263 to 153, and the Senate, by a vote of 73 to 18, have passed the most sweeping educational bill ever to come before Congress. It represents a major new commitment of the Federal Government to quality and equality in the schooling that we offer our young 'people." },
      { cite: "Lyndon B. Johnson, Remarks in Johnson City, Tex., Upon Signing the Elementary and Secondary Education Bill, April 11, 1965. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/remarks-johnson-city-tex-upon-signing-the-elementary-and-secondary-education-bill", kind: "primary" },
    ] }],
  },
  "t89-s3": {
    id: "t89-s3", name: "Johnson signs Medicare, 1965", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "It was a generation ago that Harry Truman said, and I quote him: \"Millions of our citizens do not now have a full measure of opportunity to achieve and to enjoy good health. Millions do not now have protection or security against the economic effects of sickness. And the time has now arrived for action to help them attain that opportunity and to help them get that protection.\" Well, today, Mr. President, and my fellow Americans, we are taking such action--20 years later. ... Because the need for this action is plain; and it is so clear indeed that we marvel not simply at the passage of this bill, but what we marvel at is that it took so many years to pass it." },
      { cite: "Lyndon B. Johnson, Remarks With President Truman at the Signing in Independence of the Medicare Bill, July 30, 1965. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/remarks-with-president-truman-the-signing-independence-the-medicare-bill", kind: "primary" },
    ] }],
  },
  "t89-s4": {
    id: "t89-s4", name: "Poverty rates, 1959 to 1980", label: "Chart", intro: "Use the chart below to answer all parts of the question that follows.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1959", "1966", "1970", "1973", "1980"], series: [{ name: "All people", values: [22.4, 14.7, 12.6, 11.1, 13.0] }, { name: "Black people", values: [55.1, 41.8, 33.5, 31.4, 32.5] }], y: [0, 60], step: 10, yname: "Percent of people below the poverty line", fmt: (v) => String(v), alt: "Grouped bar chart of the percent of people below the poverty line in five years. All people: 22.4 percent in 1959, 14.7 in 1966, 12.6 in 1970, 11.1 in 1973, and 13.0 in 1980. Black people: 55.1 percent in 1959, 41.8 in 1966, 33.5 in 1970, 31.4 in 1973, and 32.5 in 1980." }), caption: "Percent of people below the official poverty line, all people and Black people, selected years" },
      { table: { head: ["Year", "All people (%)", "Black people (%)"], rows: [["1959", "22.4", "55.1"], ["1966", "14.7", "41.8"], ["1970", "12.6", "33.5"], ["1973", "11.1", "31.4"], ["1980", "13.0", "32.5"]] } },
      { cite: "U.S. Census Bureau, Historical Poverty Tables: People and Families, Table 2, Poverty Status of People by Family Relationship, Race, and Hispanic Origin, 1959 to 2025 (all races; Black).", url: "https://www.census.gov/data/tables/time-series/demo/income-poverty/historical-poverty-people.html", kind: "data" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t89", name: "Topic 8.9 Quiz: The Great Society", group: "Unit 8: 1945 to 1980",
      items: [
        mcq("t89-m01", "t89-s1", "moderate", "Causation", "The marchers in the photograph were most directly protesting the fact that",
          ["federal programs had not yet ended poverty among Americans of every race","the Civil Rights Act of 1964 had left segregation legal in public places","the War on Poverty had led the government to spend too much on the poor","Medicare had failed to bring health coverage to older Americans"],
          ["Correct. The Poor People's Campaign demanded jobs and income because the Economic Opportunity Act and other Great Society programs had not ended poverty, and its marchers came from every racial group.", "The Civil Rights Act of 1964 had already outlawed segregation in public accommodations four years before this march.", "The marchers wanted more federal spending on the poor, not less, so this reverses their position.", "Medicare began in 1965 and was not the subject of this march, whose signs asked for money and jobs."]),
        mcq("t89-m02", "t89-s1", "easy", null, "The march in the photograph took place soon after which event of 1968?",
          ["the assassination of Martin Luther King Jr.", "the signing of the Voting Rights Act", "the Supreme Court decision in Brown v. Board of Education", "the passage of the Gulf of Tonkin Resolution"],
          ["Correct. King had planned the campaign, and he was assassinated in Memphis in April 1968, two months before this march.", "The Voting Rights Act was signed in August 1965.", "Brown v. Board of Education was decided in 1954.", "Congress passed the Gulf of Tonkin Resolution in August 1964."]),
        mcq("t89-m03", "t89-s1", "difficult", "Causation", "Which development most directly limited the money Congress was willing to spend on antipoverty programs by 1968?",
          ["the growing cost of fighting the war in Vietnam","a deep recession that followed the 1964 tax cut","a Court ruling that struck down the antipoverty law","the repeal of Medicare by Congress in 1967"],
          ["Correct. By 1967 and 1968 the war's cost and growing public opposition to federal spending made it harder for Johnson to fund the War on Poverty at a higher level.", "The tax cut of 1964 was followed by strong growth, not a deep recession, in the late 1960s.", "No ruling struck down the Economic Opportunity Act, and Congress kept funding its programs.", "Congress did not repeal Medicare, which kept growing."]),
        mcq("t89-m04", "t89-s2", "moderate", "Causation", "Which kind of dispute most often blocked bills for federal aid to schools before 1965?",
          ["disputes over aid to church schools and over segregation", "arguments over how to pay for the growing war in Vietnam", "Supreme Court rulings against all federal school spending", "the refusal of northern Democrats to back any school aid"],
          ["Correct. From 1946 on, school aid bills stalled over whether money could go to church-related schools and over whether segregated schools should receive federal funds, and the 1965 law avoided the first problem by aiding children rather than schools.", "The war in Vietnam grew only in 1965, after nineteen years of failed bills.", "The Court never ruled against all federal school spending.", "Northern Democrats generally favored school aid, and the obstacles came from other disputes and from Southern opposition."]),
        mcq("t89-m05", "t89-s2", "moderate", "Causation", "Which development most helped end the congressional stalemate that Johnson describes in the excerpt?",
          ["the Democratic landslide of 1964 and its large majorities in Congress","the Soviet launching of Sputnik and the resulting space race","a Supreme Court order that required Congress to fund schools","the ratification of the Twenty-fourth Amendment banning poll taxes"],
          ["Correct. Johnson's 1964 victory brought many new northern Democrats to Congress, and in 1965 they passed the Elementary and Secondary Education Act by wide margins.", "Sputnik led to the National Defense Education Act of 1958 but did not end the later stalemate over general school aid.", "The Court cannot order Congress to appropriate money, and no such order was issued.", "The Twenty-fourth Amendment banned poll taxes in federal elections and did not concern schools."]),
        mcq("t89-m06", "t89-s2", "moderate", "Continuity and Change", "Which statement best describes the effect of the law on the federal role in education?",
          ["Washington began paying large sums to schools that districts still ran.","Washington took over the hiring of teachers in poor districts.","Washington required every state to adopt a national curriculum.","Washington replaced state boards of education with federal agencies."],
          ["Correct. The Elementary and Secondary Education Act of 1965 greatly increased federal funding, especially for poor districts, without giving Washington day-to-day control.", "Teachers continued to be hired by local districts.", "Curriculum remained a state and local matter.", "State boards of education continued to exist, and the law worked through them."]),
        mcq("t89-m07", "t89-s3", "moderate", "Continuity and Change", "Johnson's reference to action '20 years later' most directly recalls which earlier effort?",
          ["Truman's 1945 request that Congress create national health insurance","Franklin Roosevelt's inclusion of health insurance in Social Security","Dwight Eisenhower's support for a medical plan for the elderly","John Kennedy's 1961 call for a Peace Corps of overseas volunteers"],
          ["Correct. Truman asked Congress for national health insurance in 1945, and Johnson signed Medicare at the Truman Library with Truman present.", "Roosevelt left health insurance out of the Social Security Act of 1935 to avoid defeat of the bill.", "Eisenhower did not propose a federal medical plan for the elderly of this kind.", "The Peace Corps sent volunteers abroad and had nothing to do with health insurance."]),
        mcq("t89-m08", "t89-s3", "moderate", null, "Which group most strongly opposed the passage of Medicare in the early 1960s?",
          ["the American Medical Association, which feared federal control","the AFL-CIO, which wanted its members to keep private health plans","civil rights groups, which wanted the money spent on schools instead","the Democratic platform committee, which dropped health care in 1964"],
          ["Correct. The American Medical Association lobbied against Medicare as 'socialized medicine' and a step toward federal control of doctors.", "Organized labor was a leading supporter of Medicare.", "Civil rights groups generally backed Medicare and Medicaid.", "The Democratic platform of 1964 endorsed health care for the elderly through Social Security."]),
        ...saq("t89-q1", "t89-s4", "SAQ 1", "Use the chart below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE trend in the percent of Americans below the poverty line shown in the chart.",
            earns: "Describes a trend shown in the chart, such as a decline in poverty from 1959 to 1973, a higher rate for Black Americans than for all Americans in every year, or a rise from 1973 to 1980.",
            yes: ["The poverty rate for all Americans fell from 22.4 percent in 1959 to 11.1 percent in 1973.", "The poverty rate for Black Americans was much higher than the rate for all Americans in every year shown.", "The poverty rate for all Americans rose slightly between 1973 and 1980."],
            no: ["The chart shows poverty (too general).", "Poverty ended in 1973 (false)."],
            example: "The percent of all Americans below the poverty line fell by about half between 1959 and 1973, from 22.4 percent to 11.1 percent.",
            notExample: "The chart is about poverty." },
          { prompt: "Explain ONE development from 1960 to 1973, not shown in the chart, that contributed to the decline in the poverty rate.",
            earns: "Explains how a specific development, such as the Great Society, economic growth, or expanded Social Security, helped lower poverty.",
            yes: ["The Economic Opportunity Act of 1964 created job training and community programs that helped some poor Americans find work.", "Medicare, Medicaid, and food stamps in the Great Society reduced the hardships of poverty, and higher Social Security benefits lifted many elderly people above the line.", "Strong economic growth in the 1960s created jobs and raised incomes."],
            no: ["The government helped poor people (too general).", "The Vietnam War lowered poverty (does not explain)."],
            example: "Economic growth in the 1960s created many jobs, and Great Society programs such as food stamps and Medicaid gave added help to poor families. Higher Social Security benefits also moved many older Americans above the poverty line.",
            notExample: "Poverty went down because the country got better." },
          { prompt: "Explain ONE reason the poverty rate for Black Americans remained far higher than the rate for all Americans between 1959 and 1980.",
            earns: "Explains a specific reason, such as discrimination in jobs and housing, the legacy of segregation and unequal schools, or the loss of urban industrial jobs.",
            yes: ["Discrimination in hiring and housing kept many Black workers in low-paying jobs and in poor neighborhoods.", "Generations of segregation and unequal schooling left many Black families with less education and wealth.", "Many Black workers lived in northern cities, where factory jobs began to disappear in the 1970s."],
            no: ["Black Americans did not want to work (false).", "The Great Society failed (does not explain a reason)."],
            example: "Discrimination in employment and housing kept many Black workers in low-wage jobs, and the effects of segregated and unequal schools meant that fewer had the training for better jobs.",
            notExample: "Black Americans were poorer." },
        ]),
      ] },
  ],
};
