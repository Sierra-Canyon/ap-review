// AP U.S. History, Unit 8 topic quiz 8.14: Society in Transition.
import { maps } from "../apush/maps.js";

const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.14", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u8", type: "fr", set, part, sub: "abc"[i], topic: "8.14", lead, ...p }));
const mapCite = (a, b) => ({ cite: `Map drawn for this review from Natural Earth land outlines and U.S. Census Bureau state boundaries (public domain). Places and dates checked against ${a} and ${b}.`, kind: "map" });

export const sets = {
  "t814-s1": {
    id: "t814-s1", name: "President Carter on the ERA extension, 1978", label: "Primary source", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "I am delighted by today's passage of the Senate resolution extending the time for the States to ratify the equal rights amendment to the Constitution." },
      { p: "Our concern for human rights must begin at home, and the rights of citizenship must be protected, regardless of sex. I believe it is past time for that protection to be written into the Constitution of the United States. ..." },
      { p: "I hope that States which have not yet ratified the amendment will now take speedy advantage of this additional opportunity to do so." },
      { cite: "Jimmy Carter, Equal Rights Amendment and Humphrey-Hawkins Full Employment Legislation Statement on Senate Action on the ERA Extension Resolution and a White House Task Force on the Employment Legislation, October 6, 1978. The American Presidency Project, UC Santa Barbara.", url: "https://www.presidency.ucsb.edu/documents/equal-rights-amendment-and-humphrey-hawkins-full-employment-legislation-statement-senate", kind: "primary" },
    ] }],
  },
  "t814-s2": {
    id: "t814-s2", name: "Ford pardons Nixon, 1974", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "After years of bitter controversy and divisive national debate, I have been advised, and I am compelled to conclude that many months and perhaps more years will have to pass before Richard Nixon could obtain a fair trial by jury in any jurisdiction of the United States under governing decisions of the Supreme Court. ... But it is not the ultimate fate of Richard Nixon that most concerns me, though surely it deeply troubles every decent and every compassionate person. My concern is the immediate future of this great country. ... As President, my primary concern must always be the greatest good of all the people of the United States whose servant I am." },
      { cite: "Gerald R. Ford, Remarks on Signing a Proclamation Granting Pardon to Richard Nixon, September 8, 1974. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/remarks-signing-proclamation-granting-pardon-richard-nixon", kind: "primary" },
    ] }],
  },
  "t814-s3": {
    id: "t814-s3", name: "United States v. Nixon, 1974", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The impediment that an absolute, unqualified privilege would place in the way of the primary constitutional duty of the Judicial Branch to do justice in criminal prosecutions would plainly conflict with the function of the courts under Art. III. In designing the structure of our Government and dividing and allocating the sovereign power among three co-equal branches, the Framers of the Constitution sought to provide a comprehensive system, but the separate powers were not intended to operate with absolute independence. ... Since we conclude that the legitimate needs of the judicial process may outweigh Presidential privilege, it is necessary to resolve those competing interests in a manner that preserves the essential functions of each branch." },
      { cite: "U.S. Supreme Court, United States v. Nixon, 418 U.S. 683 (1974), opinion of the Court.", url: "https://supreme.justia.com/cases/federal/us/418/683/", kind: "primary" },
    ] }],
  },
  "t814-s4": {
    id: "t814-s4", name: "The presidential election of 1976", label: "Map", intro: "Use the map below to answer all parts of the question that follows.",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f8b-election1976"], caption: "Electoral votes by state in the presidential election of 1976 (contiguous states shown with present-day state lines; Carter also carried Hawaii and the District of Columbia, and Ford carried Alaska, which are too small or distant to show). Carter won 297 electoral votes and Ford 240." },
      mapCite("the American Presidency Project, \"Election of 1976\"", "the National Archives, 1976 Electoral College results"),
    ] }],
  },
};

export default {
  forms: [
    { id: "t814", name: "Topic 8.14 Quiz: Society in Transition", group: "Unit 8: 1945 to 1980",
      items: [
        mcq("t814-m01", "t814-s1", "easy", null, "Carter issued the statement in the excerpt to welcome which action?",
          ["a Senate vote to give the states more time to ratify the Equal Rights Amendment","a Supreme Court ruling that struck down the Equal Rights Amendment","a vote by Congress to repeal the Civil Rights Act of 1964","the ratification of the amendment by the last of the 50 states"],
          ["Correct. The first sentence welcomes the Senate resolution extending the time for the states to ratify the amendment.", "The excerpt describes a vote in the Senate, and no Court ruling.", "The excerpt concerns the equal rights amendment, not the Civil Rights Act of 1964.", "Carter urges states that have not ratified to do so, so ratification was not complete."]),
        mcq("t814-m02", "t814-s1", "moderate", null, "Which argument does Carter make in support of the amendment?",
          ["Protection of citizens' rights regardless of sex belongs in the Constitution","The states, and not Congress, should decide the rights of women","The amendment would protect traditional roles for homemakers","The amendment would end the need for the Nineteenth Amendment"],
          ["Correct. Carter says the rights of citizenship must be protected regardless of sex and that the protection should be written into the Constitution.", "Carter asks the states to ratify a constitutional amendment, which would give the national government a role.", "Protecting traditional roles was an argument of opponents, such as Phyllis Schlafly, and Carter does not make it.", "The Nineteenth Amendment gave women the vote, and the excerpt does not mention it."]),
        mcq("t814-m03", "t814-s1", "difficult", "Causation", "Which situation most directly led supporters to seek the extension described in the excerpt?",
          ["The amendment had won ratification in 35 states, three short of the 38 needed, and its deadline was near","Congress had refused to send the amendment to the states, and supporters hoped to start again","The Supreme Court had ruled that the amendment could not take effect until 1982","Most states had rejected the amendment, and supporters wanted to repeal their votes"],
          ["Correct. Congress sent the amendment to the states in 1972, and by 1978 only 35 had ratified, with the seven-year deadline set to expire in March 1979.", "Congress had passed the amendment in 1972, and it went to the states.", "The Court never set a date for the amendment to take effect, and Congress, not the Court, changed the deadline.", "Many states had ratified, and the extension gave more time to the states that had not."]),
        mcq("t814-m04", "t814-s1", "difficult", "Causation", "Which statement best describes the result of the extension Carter welcomed?",
          ["No further state ratified, and the extended deadline of 1982 passed three states short","Three more states ratified, and the amendment took effect in 1979","The Supreme Court ruled the extension void, and the amendment died in 1978","Congress sent the amendment to the states again, and it was ratified by 1985"],
          ["Correct. Congress extended the deadline to June 30, 1982, but no state ratified after 1977, and the amendment stayed at 35 of the 38 states needed.", "No additional state ratified, and the amendment never took effect.", "The Court did not void the extension, which ended when the 1982 deadline passed.", "The amendment was never ratified by the needed 38 states."]),
        mcq("t814-m05", "t814-s2", "moderate", null, "Ford's main reason for the pardon, as stated in the excerpt, was that",
          ["a fair trial would take years and the nation came first", "the Supreme Court had ordered him to issue the pardon in 1974", "the evidence against Nixon was too weak to win a conviction", "Congress had formally asked him to end the investigation"],
          ["Correct. Ford says that a fair trial of Nixon could be long delayed and that his chief concern is 'the immediate future of this great country.'", "No court ordered the pardon, which was Ford's own decision.", "Ford did not say that the evidence was weak.", "Congress did not ask for the pardon, and many members criticized it."]),
        mcq("t814-m06", "t814-s2", "moderate", "Causation", "Which was a direct effect of the pardon?",
          ["It hurt Ford's popularity and added to distrust of government.","It led the House of Representatives to vote to impeach Ford.","It ended all criminal cases against Watergate officials.","It caused Nixon to be convicted in a federal trial in 1975."],
          ["Correct. Many Americans suspected a deal, and Ford's approval fell sharply, which hurt him in the 1976 election.", "Ford was never impeached.", "Many aides of Nixon were tried and convicted, and the pardon covered only Nixon.", "Nixon was never tried or convicted because the pardon prevented prosecution."]),
        mcq("t814-m07", "t814-s3", "easy", null, "The Court's reasoning in the excerpt most directly limited",
          ["the president's claim to absolute executive privilege","the power of Congress to declare war on other nations","the right of newspapers to publish government documents","the authority of the states to run their own elections"],
          ["Correct. The Court ruled that a general claim of confidentiality could not defeat a subpoena for evidence in a criminal trial.", "The case did not concern the power to declare war.", "The press freedom case about leaked documents was the Pentagon Papers decision of 1971.", "The case did not concern state election authority."]),
        mcq("t814-m08", "t814-s3", "moderate", "Causation", "Which event followed within weeks of the decision in the excerpt?",
          ["Richard Nixon's resignation from the presidency in August 1974","the Saturday Night Massacre, which fired the special prosecutor","the passage of the War Powers Act over a presidential veto","the election of Jimmy Carter as president in November 1976"],
          ["Correct. The Court ruled on July 24, 1974, Nixon was forced to release tapes that showed his role in the cover-up, and he resigned on August 9.", "The Saturday Night Massacre occurred in October 1973, before the decision.", "The War Powers Act was passed in November 1973, before the decision.", "Carter was elected in November 1976, more than two years later."]),
        ...saq("t814-q1", "t814-s4", "SAQ 1", "Use the map below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE pattern shown on the map of the election of 1976.",
            earns: "Describes a pattern, such as Carter winning most of the South and several northeastern and midwestern states, or Ford winning most of the West.",
            yes: ["Carter won nearly every state of the South from Texas to the Carolinas.", "Ford won most of the states in the West and the Great Plains.", "Carter also carried several states of the Northeast and Midwest, such as New York, Pennsylvania, and Ohio."],
            no: ["The map shows an election (restates the map).", "Carter won every state (false)."],
            example: "Carter, a Democrat from Georgia, won almost every southern state, while Ford, the Republican, won most states in the West and Great Plains.",
            notExample: "The map shows who won." },
          { prompt: "Explain ONE development from 1972 to 1976, not shown on the map, that contributed to Carter's victory.",
            earns: "Explains how a specific development, such as Watergate, the pardon of Nixon, economic troubles, or Carter's southern background and outsider image, helped Carter.",
            yes: ["The Watergate scandal and Nixon's resignation weakened public trust in the Republican Party, and Carter ran as an outsider who promised honesty.", "Ford's pardon of Nixon in 1974 angered many voters and hurt Ford's campaign.", "High inflation and unemployment after the recession of 1973 and 1975 hurt the party that held the White House."],
            no: ["Carter was popular (too general).", "The Iranian hostage crisis of 1979 (after 1976)."],
            example: "The Watergate scandal and Ford's pardon of Nixon in 1974 damaged public trust in the Republican Party. Carter ran as an honest outsider, and this helped him win in 1976.",
            notExample: "Carter ran a good campaign." },
          { prompt: "Explain ONE development from 1976 to 1980 that contributed to Republican gains among southern voters in later elections.",
            earns: "Explains how a specific development, such as the growth of the religious right, opposition to federal social policy, or Carter's difficulties, shifted southern voters toward Republicans.",
            yes: ["The Moral Majority, founded in 1979, mobilized evangelical Christians in the South behind conservative Republican candidates.", "Inflation, the energy crisis, and the Iranian hostage crisis weakened Carter, and Reagan's promise of lower taxes and a strong defense won southern voters.", "Many white southerners who opposed federal civil rights and social policies continued to move toward the Republican Party."],
            no: ["The South liked Reagan (too general).", "The Voting Rights Act of 1965 (before the period)."],
            example: "The Moral Majority, founded in 1979 by Jerry Falwell, brought many evangelical Christians in the South into politics, and they supported Ronald Reagan and other Republicans who spoke for traditional values.",
            notExample: "Things changed in the South." },
        ]),
      ] },
  ],
};
