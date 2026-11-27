// AP U.S. History, Unit 9 Test (9.1 to 9.7): 20 multiple choice, two short-answer questions, and one long essay question.
import { lines } from "../../plot.js";
import { maps } from "../apush/maps.js";

const ID = "h9a";
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";
const m = (n, set, topic, diff, question, choices, why, reasoning) => ({ id: `${ID}-m${String(n).padStart(2, "0")}`, skill: "u9", type: "mcq", set: `${ID}-s${set}`, topic, difficulty: diff, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

const YEARS = Array.from({ length: 36 }, (_, i) => String(1980 + i));
const UNEMP = [7.2, 7.6, 9.7, 9.6, 7.5, 7.2, 7.0, 6.2, 5.5, 5.3, 5.6, 6.9, 7.5, 6.9, 6.1, 5.6, 5.4, 4.9, 4.5, 4.2, 4.0, 4.7, 5.8, 6.0, 5.5, 5.1, 4.6, 4.6, 5.8, 9.3, 9.6, 8.9, 8.1, 7.4, 6.2, 5.3];

export const sets = {
  "h9a-s1": {
    id: "h9a-s1", name: "The unemployment rate, 1980 to 2015", intro: "Use the chart below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: lines({ labels: YEARS, series: [{ name: "", values: UNEMP }], y: [0, 12], step: 2, yname: "Percent of the labor force", labelEvery: 5, right: 30, alt: "Line chart of the annual average unemployment rate in the United States, 1980 to 2015. The rate is 7.2 percent in 1980, rises to 9.7 percent in 1982, falls to 5.3 percent in 1989, rises to 7.5 percent in 1992, falls to 4.0 percent in 2000, rises to 6.0 percent in 2003, falls to 4.6 percent in 2006 and 2007, rises to 9.3 percent in 2009 and 9.6 percent in 2010, and falls to 5.3 percent in 2015." }), caption: "U.S. civilian unemployment rate, annual averages, 1980 to 2015" },
      { table: { head: ["Year", "Unemployment rate (%)"], rows: YEARS.map((y, i) => [y, UNEMP[i].toFixed(1)]) } },
      { cite: "U.S. Bureau of Labor Statistics and Federal Reserve Bank of St. Louis, Unemployment Rate (series UNRATE), FRED, annual averages of monthly data, rounded to one decimal.", url: "https://fred.stlouisfed.org/series/UNRATE", kind: "data" },
    ] }],
  },
  "h9a-s2": {
    id: "h9a-s2", name: "The presidential election of 1980", intro: "Use the map below to answer the questions that follow.",
    sources: [{ title: "Map", blocks: [
      { svg: maps["f9-election-1980"], caption: "The presidential election of 1980 by state (present-day state lines shown; Alaska, which Reagan won, and Hawaii, which Carter won, are not shown; the District of Columbia, which Carter won, is too small to show)" },
      { cite: "Map drawn for this review from Natural Earth land outlines and U.S. Census Bureau state boundaries (public domain). Results checked against National Archives, U.S. Electoral College, 1980 Election Results, and The American Presidency Project, Election of 1980.", kind: "map" },
    ] }],
  },
  "h9a-s3": {
    id: "h9a-s3", name: "Median household income, 1984 to 2015", intro: "Use the table below to answer the questions that follow.",
    sources: [{ title: "Table", blocks: [
      { table: { head: ["Year", "Median household income (in 2025 dollars)"], rows: [["1984", "61,910"], ["1990", "67,050"], ["1995", "66,990"], ["2000", "73,560"], ["2005", "72,810"], ["2010", "70,110"], ["2015", "74,590"]] } },
      { cite: "U.S. Census Bureau and Federal Reserve Bank of St. Louis, Real Median Household Income in the United States (series MEHOINUSA672N), FRED, selected years, in 2025 dollars (adjusted with the C-CPI-U for 2000 and after and the R-CPI-U-RS before 2000), as published in 2026.", url: "https://fred.stlouisfed.org/series/MEHOINUSA672N", kind: "data" },
    ] }],
  },
  "h9a-s4": {
    id: "h9a-s4", name: "Reagan at West Point, October 1987", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "Yet NATO held firm. And, yes, it was when we showed strength that, if need be, we would ensure the credibility of our deterrent posture by meeting force with force that the Soviets, after first walking out of the negotiations, eventually returned and began to talk seriously about the possibility of withdrawing their own INF missiles. ... The zero-option calls very simply for the elimination of this entire class of U.S. and Soviet INF missiles. ... Any treaty that I agree to must provide for effective verification, including on-site inspection of facilities before and during reductions and short-notice inspections afterwards." },
      { cite: "Ronald Reagan, Remarks at the United States Military Academy in West Point, New York, October 28, 1987.", url: "https://www.presidency.ucsb.edu/documents/remarks-the-united-states-military-academy-west-point-new-york-0", kind: "primary" },
    ] }],
  },
  "h9a-s5": {
    id: "h9a-s5", name: "A historian on conservatives and the courts", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "President Reagan appointed Sandra Day O'Connor to the Supreme Court in 1981 and Antonin Scalia in 1986. Conservative lawyers organized the Federalist Society in 1982 to promote a narrow reading of the Constitution. Yet the Court did not overturn Roe v. Wade. In Planned Parenthood v. Casey (1992), it reaffirmed the core of Roe while allowing states to place more limits on abortion. Conservative activists continued to work to shape the choice of judges." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "h9a-s6": {
    id: "h9a-s6", name: "A historian on the response to September 11", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "After the attacks of September 11, 2001, Congress quickly passed the USA PATRIOT Act. In 2002 it created the Department of Homeland Security, which brought together twenty-two agencies, and the new Transportation Security Administration took over airport screening. The government also expanded surveillance, including National Security Agency programs that collected telephone records. Supporters said these steps helped prevent new attacks. Critics said they threatened privacy and civil liberties, and the debate over the balance between security and liberty continued through the 2010s." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "h9a-s7": {
    id: "h9a-s7", name: "Two historians on the divisions in American society since 1970", intro: "Use the passages below to answer all parts of the question that follows.",
    sources: [
      { title: "Passage A", blocks: [
        { p: "Beginning in the 1970s, Americans became deeply divided over questions of family, religion, and personal freedom. Fights over abortion, the Equal Rights Amendment, school prayer, and gay rights separated religious conservatives from social liberals, and each side organized in political groups and in the two parties. These conflicts were real and lasting, and they shaped elections and court appointments for decades." },
        { cite: PRACTICE, kind: "practice" },
      ] },
      { title: "Passage B", blocks: [
        { p: "The idea of a nation split into two camps is overstated. Most Americans held moderate views on abortion, gay rights, and the role of religion, and survey results changed little across these years. What did change was that party leaders, activists, and media outlets grew more extreme and sorted themselves more sharply into two parties, which made the country look more divided than ordinary voters were." },
        { cite: PRACTICE, kind: "practice" },
      ] },
    ],
  },
  "h9a-s8": {
    id: "h9a-s8", name: "Obama signs the Dodd-Frank Act, 2010", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "Over the past 2 years, we have faced the worst recession since the Great Depression. Eight million people lost their jobs. Tens of millions saw the value of their homes and retirement savings plummet. ... Now, while a number of factors led to such a severe recession, the primary cause was a breakdown in our financial system. It was a crisis born of a failure of responsibility, from certain corners of Wall Street to the halls of power in Washington. For years, our financial sector was governed by antiquated and poorly enforced rules that allowed some to game the system and take risks that endangered the entire economy." },
      { cite: "Barack Obama, Remarks on Signing the Dodd-Frank Wall Street Reform and Consumer Protection Act, July 21, 2010.", url: "https://www.presidency.ucsb.edu/documents/remarks-signing-the-dodd-frank-wall-street-reform-and-consumer-protection-act", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "h9a", name: "Unit 9 Test", group: "Unit 9: 1980 to the Present",
      items: [
        // Set 1: unemployment chart
        m(1, 1, "9.2", "easy", "Which development most directly explains the rise in unemployment from 1981 to 1983?",
          ["high interest rates set to bring down inflation", "the bursting of the national housing bubble", "the end of the long Vietnam War in the 1970s", "the passage of the North American Free Trade Agreement"],
          ["Correct. Chairman Paul Volcker's high interest rates broke the inflation of the 1970s but caused a deep recession in 1981 and 1982, with unemployment near 10 percent.", "The housing bubble burst in 2007 and 2008.", "The Vietnam War ended in 1975.", "NAFTA took effect in 1994."], "Causation"),
        m(2, 1, "9.4", "moderate", "Which development best explains the fall in unemployment from 1992 to 2000?",
          ["an expansion tied to computers, the internet, and trade", "a rapid rise in union membership across industry", "a large increase in federal spending on Great Society programs", "a federal ban on imports of all foreign goods"],
          ["Correct. The expansion of the 1990s was driven by new technology and the growth of trade, which raised productivity and created jobs.", "Union membership fell in the 1990s.", "Great Society spending peaked in the 1960s.", "The United States lowered trade barriers in the 1990s and did not ban imports."], "Causation"),
        m(3, 1, "9.6", "moderate", "Which event best explains the rise in unemployment from 2008 to 2010?",
          ["the housing collapse and the financial crisis", "the terrorist attacks of September 11, 2001", "Hurricane Katrina and the flooding of New Orleans", "the Gulf War and the oil price rise of 1991"],
          ["Correct. The collapse of the housing bubble in 2007 and 2008 brought down major financial firms and led to the Great Recession.", "The 2001 attacks came during a smaller rise in unemployment, in 2001 to 2003.", "Hurricane Katrina struck the Gulf Coast in 2005 and did not cause a national recession.", "The Gulf War of 1991 came before the period of the rise."], "Causation"),
        m(4, 1, "9.7", "difficult", "Which statement about the chart is best supported by the data?",
          ["The annual rate in 2009 and 2010 was close to the rate in 1982 and 1983.", "The annual rate in every year of the 1990s was higher than in every year of the 1980s.", "The annual rate fell steadily from 1980 to 2015.", "The annual rate stayed below 5 percent in every year after 1995."],
          ["Correct. The rate was 9.7 and 9.6 percent in 1982 and 1983, and 9.3 and 9.6 percent in 2009 and 2010.", "The rate was 7.2 percent in 1980 and 7.5 percent in 1984, higher than in the late 1990s.", "The rate rose in the early 1980s, the early 1990s, the early 2000s, and from 2008 to 2010.", "The rate was above 5 percent in 2002 to 2005 and 2008 to 2015."], "Comparison"),
        // Set 2: 1980 election map
        m(5, 2, "9.2", "easy", "Which statement is supported by the map?",
          ["Reagan carried states in every region of the country.", "Carter carried the entire South.", "Carter carried most states of the Northeast.", "Reagan carried only states west of the Mississippi River."],
          ["Correct. Reagan carried states in the West, the Great Plains, the Midwest, the South, and the Northeast.", "Carter carried only Georgia among the Southern states shown, along with Maryland and West Virginia, which are sometimes counted as Southern.", "Carter carried only Rhode Island in the Northeast.", "Reagan also carried states east of the Mississippi River, such as Florida and New York."]),
        m(6, 2, "9.1", "moderate", "Which developments of the late 1970s most help explain Carter's loss in 1980?",
          ["high inflation and unemployment and the Iran hostage crisis of 1979", "a booming economy and rapidly falling oil prices", "the end of the Cold War and the collapse of the Soviet Union", "the passage of the Voting Rights Act and the Civil Rights Act"],
          ["Correct. Stagflation, long gas lines, and the seizure of American hostages in Tehran in November 1979 weakened Carter's standing.", "The late 1970s saw high inflation and oil price shocks.", "The Soviet Union collapsed in 1991.", "Those laws were passed in 1965 and 1964."], "Causation"),
        m(7, 2, "9.5", "difficult", "Which long-term trend, reflected in the states Reagan won in the South and West, helped the Republican Party in later elections?",
          ["Sun Belt population growth that added House seats and electoral votes", "a steady decline of the Sun Belt's population after 1970", "the move of most Black voters to the Republican Party", "the rapid growth of manufacturing in the Northeast"],
          ["Correct. Because the Sun Belt grew faster than other regions, its states gained House seats and electoral votes after each census.", "The Sun Belt's population grew after 1970.", "Most Black voters remained loyal to the Democratic Party.", "Manufacturing in the Northeast declined after 1970."], "Causation"),
        m(8, 2, "9.7", "difficult", "Which result most directly followed from the 1980 election?",
          ["Republicans took the Senate for the first time in decades", "Republicans won full control of the House in a huge landslide", "Congress passed a constitutional balanced budget amendment", "Congress repealed key parts of the Voting Rights Act"],
          ["Correct. Republicans gained twelve seats and took control of the Senate in 1981, though Democrats kept the House.", "Democrats kept control of the House of Representatives.", "No balanced budget amendment was approved.", "Congress renewed the Voting Rights Act in 1982."], "Causation"),
        // Set 3: income table
        m(9, 3, "9.4", "easy", "Which conclusion is best supported by the table?",
          ["Income rose overall but fell between 2000 and 2010.", "Income fell overall during the years from 1984 to 2015.", "Income more than doubled between 1984 and 2015.", "Income rose in every one of the periods shown."],
          ["Correct. The table shows a rise from 61,910 to 74,590 over the whole period, with lower figures in 2005 and 2010 than in 2000.", "Income was higher in 2015 than in 1984.", "Income rose by about one fifth, not twofold.", "Income fell from 2000 to 2005 and from 2005 to 2010, and was nearly flat from 1990 to 1995."]),
        m(10, 3, "9.4", "moderate", "Which development most directly helps explain why incomes grew slowly for many workers?",
          ["the decline of well-paid manufacturing and union jobs", "a rapid rise in union membership", "an increase in tariffs on most foreign goods", "the expansion of Great Society job programs"],
          ["Correct. Factory jobs, which had paid well and often came with union contracts, shrank, and many new jobs paid less.", "Union membership fell in these years.", "Tariffs were lowered in the 1990s through NAFTA and the WTO.", "Great Society programs were cut in the 1980s."], "Causation"),
        m(11, 3, "9.1", "difficult", "Which later political development did these economic trends most help to fuel?",
          ["the 2011 Occupy Wall Street protests", "the Reagan Revolution and election of 1980", "the Watergate investigation of 1973 and 1974", "the Contract with America election of 1994"],
          ["Correct. Slow income growth and the effects of the 2008 crisis led to wider public attention to inequality, including the Occupy Wall Street protests.", "The Reagan Revolution came before most of the period in the table.", "Watergate came before the period in the table.", "The Contract with America in 1994 was a Republican plan that focused on taxes, welfare, and the size of government."], "Continuity and Change"),
        // Set 4: Reagan at West Point
        m(12, 4, "9.3", "moderate", "According to the excerpt, which action brought the Soviets back to the negotiating table on missiles in Europe?",
          ["NATO's firm response with its own missiles", "Reagan's decision to cancel the Strategic Defense Initiative", "the Soviet withdrawal from Afghanistan", "the fall of the Berlin Wall"],
          ["Correct. Reagan says that NATO held firm and showed strength, and the Soviets returned to talk about removing their missiles.", "Reagan continued the Strategic Defense Initiative.", "The Soviets left Afghanistan in 1989, after this speech.", "The Berlin Wall fell in 1989, after this speech."], "Causation"),
        m(13, 4, "9.3", "easy", "What would the \"zero-option\" mentioned in the excerpt do?",
          ["remove a whole class of American and Soviet intermediate-range missiles", "freeze the number of missiles held by both sides", "end all nuclear weapons held anywhere in the world", "ban all missile tests in the atmosphere and in space"],
          ["Correct. Reagan describes the plan as eliminating the whole class of intermediate-range missiles on both sides, which the INF Treaty did in December 1987.", "A freeze would keep existing weapons, and Reagan opposed a freeze.", "The zero-option covered only intermediate-range missiles.", "The ban on atmospheric tests was the Limited Test Ban Treaty of 1963."]),
        m(14, 4, "9.3", "difficult", "Reagan's demand for on-site inspection most directly reflects which lesson?",
          ["Past Soviet violations of treaties called for caution.", "The Soviet Union had already destroyed all its missiles.", "The United States planned to withdraw its forces from NATO.", "Congress had banned arms control talks with the Soviets."],
          ["Correct. Reagan notes the Soviets' record of breaking past agreements, so he insists on stringent verification.", "The excerpt describes missiles still to be destroyed.", "Reagan praises the strength of NATO.", "Congress did not ban the talks, and Reagan was negotiating."], "Causation"),
        m(15, 4, "9.3", "moderate", "How did the agreement described in the excerpt differ from the SALT I agreement of 1972?",
          ["It eliminated a class of weapons, while SALT I only limited their number.", "It limited the number of weapons, while SALT I eliminated a class of weapons.", "It banned weapons in space, while SALT I banned weapons on land.", "It involved China, while SALT I involved only the United States."],
          ["Correct. The INF Treaty of 1987 destroyed an entire class of missiles, and SALT I of 1972 set limits on the number of missiles.", "This reverses the two agreements.", "Neither agreement banned weapons in space.", "SALT I and the INF Treaty were both between the United States and the Soviet Union."], "Comparison"),
        // Set 5: conservatives and the courts
        m(16, 5, "9.2", "moderate", "Which conclusion does the passage best support?",
          ["Conservative justices did not end the right to abortion.", "The Court overturned Roe v. Wade after the appointments of 1986.", "The Court struck down all state limits on abortion in 1992.", "Reagan was unable to appoint any justices to the Court."],
          ["Correct. In Casey the Court kept the core of Roe and allowed more limits, so conservatives did not reach all their goals.", "Roe v. Wade was not overturned until 2022.", "Casey allowed states more room to limit abortion.", "Reagan appointed O'Connor, Scalia, and Kennedy."]),
        m(17, 5, "9.2", "easy", "Which group most strongly supported the effort to overturn Roe v. Wade?",
          ["evangelical Christians and other social conservatives", "labor unions and the AFL-CIO leadership", "environmental groups such as the Sierra Club", "the National Organization for Women and allies"],
          ["Correct. The Moral Majority and other social conservatives made opposition to Roe v. Wade a central goal.", "Labor unions focused mainly on wages and workplace rights.", "Environmental groups focused on conservation and pollution.", "The National Organization for Women supported the ruling."]),
        // Set 6: response to September 11
        m(18, 6, "9.6", "easy", "According to the passage, which agency took over airport screening after the attacks?",
          ["the Transportation Security Administration", "the Federal Aviation Administration", "the Immigration and Naturalization Service office", "the United States Customs Service"],
          ["Correct. The Transportation Security Administration was created in 2001 and took over airport screening.", "The Federal Aviation Administration regulates aircraft and air traffic, and screening moved to the new agency.", "The Immigration and Naturalization Service handled immigration and was folded into the Department of Homeland Security in 2003.", "The Customs Service inspected goods at the border and did not screen airline passengers."]),
        m(19, 6, "9.6", "moderate", "Which concern did critics raise about the government's response?",
          ["that surveillance threatened privacy and civil liberties", "that the Department of Homeland Security had too few agencies", "that Congress had refused to act after the attacks", "that airports had become far too safe to travel through"],
          ["Correct. Critics said that collecting records and expanding surveillance threatened the rights of ordinary Americans.", "The department combined twenty-two agencies.", "Congress passed the Patriot Act quickly.", "Critics did not complain that airports were too safe."], "Causation"),
        m(20, 6, "9.6", "difficult", "The debate described in the passage is most similar to the debate over which earlier action?",
          ["the Sedition Act of 1918 during World War I", "the Emancipation Proclamation of 1863 during the Civil War", "the Compromise of 1850 over slavery in the territories", "the Marshall Plan of 1948 to rebuild Western Europe"],
          ["Correct. In both cases Americans argued over whether wartime security justified limits on free speech and other civil liberties.", "The Emancipation Proclamation freed enslaved people in rebel states.", "The Compromise of 1850 settled disputes over slavery in the new territories.", "The Marshall Plan gave aid to rebuild Europe."], "Comparison"),
        // Free response
        { id: "h9a-q1a", skill: "u9", type: "fr", set: "h9a-s7", part: "SAQ 1", sub: "a", topic: "9.2",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Describe ONE major difference between the two historians' views of the divisions in American society since 1970.",
          earns: "States that Passage A sees deep and real divisions among Americans, while Passage B argues that ordinary Americans were less divided than parties, activists, and the media were.",
          yes: ["A says Americans were deeply divided over social questions, but B says most Americans held moderate views and the elites were the ones who grew more extreme.", "A treats the divisions as real conflicts between groups of citizens, while B treats them as exaggerated."], no: ["They both discuss abortion. (Only A names it.)", "A is about the 1970s and B is about the 1980s. (Not accurate.)"],
          example: "Historian A argues that Americans were deeply divided over issues such as abortion and school prayer. Historian B argues that most voters held moderate views and that party leaders, activists, and the media made the country look more divided.",
          notExample: "Historian A and Historian B discuss the American people." },
        { id: "h9a-q1b", skill: "u9", type: "fr", set: "h9a-s7", part: "SAQ 1", sub: "b", topic: "9.2",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain how ONE specific historical development from 1970 to 2015 supports Passage A's interpretation.",
          earns: "Names a specific development, such as the fight over the Equal Rights Amendment, the founding of the Moral Majority, or Roe v. Wade, and links it to organized conflict over social issues.",
          yes: ["The founding of the Moral Majority in 1979 brought religious conservatives into politics to oppose abortion and the ERA.", "The campaign led by Phyllis Schlafly against the Equal Rights Amendment divided women and organized conservatives and liberals into opposing groups."], no: ["The Internet grew in the 1990s. (Not tied to social divisions.)", "Americans disagreed about politics. (Too general.)"],
          example: "The founding of the Moral Majority in 1979 supports Passage A. Evangelical leaders organized voters to oppose abortion and the Equal Rights Amendment, while social liberals organized to defend those causes, which made the divisions lasting political conflicts.",
          notExample: "People held different beliefs about religion." },
        { id: "h9a-q1c", skill: "u9", type: "fr", set: "h9a-s7", part: "SAQ 1", sub: "c", topic: "9.2",
          lead: "Use the passages below to answer all parts of the question that follows.",
          prompt: "Explain how ONE specific historical development from 1970 to 2015 supports Passage B's interpretation.",
          earns: "Names a specific development, such as the growth of cable news and talk radio, the rise of partisan primaries, or the sorting of voters into parties, and links it to the claim that elites and media increased the sense of division.",
          yes: ["The spread of cable news and talk radio in the 1990s let partisan media reach large audiences and emphasize conflict.", "The sorting of conservatives into the Republican Party and liberals into the Democratic Party made the parties more extreme, even when many voters stayed moderate."], no: ["Reagan won in 1980. (Does not support the claim.)", "The ERA failed. (Supports Passage A.)"],
          example: "The rise of cable news and talk radio supports Passage B. Programs that attracted audiences by stressing conflict made differences between the parties seem larger than the views of ordinary Americans, who often held moderate positions.",
          notExample: "Passage B is right because most Americans are moderate." },
        { id: "h9a-q2a", skill: "u9", type: "fr", set: "h9a-s8", part: "SAQ 2", sub: "a", topic: "9.6",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Identify ONE cause of the recession that Obama names in the excerpt.",
          earns: "Identifies a cause named in the excerpt, such as a breakdown of the financial system, failures of responsibility, or outdated and poorly enforced rules.",
          yes: ["A breakdown in the financial system.", "Antiquated and poorly enforced rules that let some take risks that endangered the economy."], no: ["The September 11 attacks. (Not named.)", "Eight million people lost their jobs. (An effect.)"],
          example: "Obama names a breakdown in the financial system, which was governed by antiquated and poorly enforced rules.",
          notExample: "Obama says the recession was the worst since the Great Depression." },
        { id: "h9a-q2b", skill: "u9", type: "fr", set: "h9a-s8", part: "SAQ 2", sub: "b", topic: "9.6",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain how the speaker's position as a Democratic president in 2010 shaped his view of the causes of the recession.",
          earns: "Explains that a Democratic president promoting new regulation would stress weak rules and Wall Street's failures as causes, to justify a law that expanded oversight.",
          yes: ["Obama was signing a law to regulate the financial system, so he stressed old and weak rules and the failures of Wall Street as causes.", "As a Democrat who favored more government oversight, he blamed too little regulation, which supported the law he was signing."], no: ["He was president, so he was right. (No reasoning.)", "He was a Republican. (Inaccurate.)"],
          example: "Obama was signing a law that added regulation of banks and consumer lending. As a Democrat who favored more oversight, he stressed that old and poorly enforced rules had let Wall Street take risks, which made the case for the new law.",
          notExample: "Obama was the president in 2010 and he spoke about the recession." },
        { id: "h9a-q2c", skill: "u9", type: "fr", set: "h9a-s8", part: "SAQ 2", sub: "c", topic: "9.6",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE specific government action before 2008, NOT mentioned in the excerpt, that critics said helped cause the financial crisis.",
          earns: "Names a specific action, such as the repeal of parts of the Glass-Steagall Act in 1999 or the low interest rates of the early 2000s, and explains how critics linked it to the crisis.",
          yes: ["The Gramm-Leach-Bliley Act of 1999 repealed parts of Glass-Steagall and let banks combine with investment firms, which critics said increased risk.", "The Federal Reserve kept interest rates low in the early 2000s, which critics said fueled the housing bubble."], no: ["The Dodd-Frank Act. (After the crisis.)", "Banks lent money. (No specific government action.)"],
          example: "The Gramm-Leach-Bliley Act of 1999 repealed parts of the Glass-Steagall Act, which had separated commercial banks from investment banks. Critics said that this let large firms take greater risks with deposits, which helped cause the crisis.",
          notExample: "The government did not do enough in 2008." },
        { id: "h9a-leq1", skill: "u9", type: "essay", kind: "leq", topic: "9.4", reasoning: "Continuity and Change",
          prompt: "Since 1980, the United States has become more closely tied to the world economy through trade agreements, new technology, and immigration. Evaluate the extent to which the growth of the global economy changed American society in the period from 1980 to 2016. You may focus on any example(s) of changes in work, politics, or daily life. You are not expected to address the entire period.",
          rows: [
            { name: "Thesis/Claim", max: 1, levels: ["Does not respond to the prompt, or restates it without a claim about how much American society changed.", "Makes a defensible claim that evaluates the extent of change, such as that globalization changed work and politics greatly but left some parts of American life unchanged."] },
            { name: "Contextualization", max: 1, levels: ["Does not describe a broader historical context.", "Describes a broader context, such as the stagflation of the 1970s, the end of the Cold War, or the growth of digital technology in the 1980s and 1990s, and links it to the topic."] },
            { name: "Evidence", max: 2, levels: ["Provides no specific evidence.", "Provides two specific examples, such as NAFTA, the loss of manufacturing jobs, or immigration after 1965.", "Uses at least two specific examples to support an argument, such as NAFTA and the decline of manufacturing employment, the growth of immigration from Latin America and Asia, and the growth of technology jobs."] },
            { name: "Analysis and Reasoning", max: 2, levels: ["Does not use historical reasoning.", "Uses continuity and change to describe how some features of American life changed and others did not.", "Shows a complex understanding, for example by weighing the gains of consumers and technology workers against the losses of factory workers, or by comparing the effects on different regions, or by noting the role of technology as well as trade."] },
          ],
          evidence: ["NAFTA (1994), which lowered trade barriers with Canada and Mexico", "Permanent normal trade relations with China and China's entry into the WTO (2000 to 2001)", "The decline of manufacturing employment and of union membership", "The PATCO strike of 1981 and its effect on organized labor", "The growth of the internet economy and the dot-com boom of the 1990s", "Immigration after the Immigration and Nationality Act of 1965 and the Immigration Act of 1990", "Growth of the Sun Belt and of cities with technology and service jobs", "Cheaper consumer goods from overseas and the growth of large retailers", "The financial crisis of 2008 as a global event", "Widening income inequality and slow growth in median household income"],
          model: "Thesis: The growth of the global economy changed American work and politics greatly, but it changed other parts of American life much less, because many changes were gradual and many Americans kept the same communities and values. Outline: Contextualization: the stagflation of the 1970s and the spread of computers pushed firms to look overseas. Body 1: Work changed greatly. NAFTA and trade with China lowered barriers, manufacturing jobs fell, and union membership shrank, while technology and service jobs grew. Body 2: Politics changed. Debates over trade and jobs divided both parties, and workers in older industrial regions grew angry, while immigration from Latin America and Asia changed communities and led to debates such as Proposition 187 in 1994. Body 3: Continuity. Many Americans still lived in the same regions and the middle class kept its place in political rhetoric, and gains for consumers from cheaper goods were broad but small. Complexity: weigh gains and losses by region and by workers' education, and note that technology, not only trade, drove many of the changes." },
      ] },
  ],
};
