// Topic 1.1 Quiz: Ideals of Democracy
// Sources: four grievances from the Declaration of Independence (National Archives transcription) and a scenario.

export const sets = {
  "t11-s1": {
    id: "t11-s1", name: "Four more grievances in the Declaration of Independence", intro: "Use the passage below to answer the questions that follow.",
    sources: [
      { title: "Source", blocks: [
        { p: "He has refused his Assent to Laws, the most wholesome and necessary for the public good." },
        { p: "He has affected to render the Military independent of and superior to the Civil power." },
        { p: "... For depriving us in many cases, of the benefits of Trial by Jury:" },
        { p: "... For cutting off our Trade with all parts of the world:" },
        { cite: "Declaration of Independence, July 4, 1776, National Archives transcription. The four lines come from the list of grievances against King George III; the last two are among the acts of \"pretended Legislation\" by Parliament that the Declaration accuses the king of approving.", url: "https://www.archives.gov/founding-docs/declaration-transcript", kind: "primary" },
      ] },
    ],
  },
  "t11-s2": {
    id: "t11-s2", name: "A petition to change how districts are drawn", intro: "Use the scenario below to answer parts A, B, and C.",
    sources: [
      { title: "Scenario", blocks: [
        { p: "In a Midwestern state, the legislature draws the lines for its own districts. A citizens' group argues that legislators have drawn lines that protect themselves from real competition. After the legislature refuses to change the process, the group gathers more than 400,000 signatures to put a proposed amendment to the state constitution on the ballot. The amendment would give the job of drawing districts to a commission of citizens. Leaders of the legislature oppose the measure. They argue that elected lawmakers, who answer to voters at every election, should keep the job, and that a commission no one elects would answer to no one." },
        { cite: "Scenario written for this review.", kind: "scenario" },
      ] },
    ],
  },
};

const S = "u1", T = "1.1";

export default {
  forms: [
    { id: "t11", name: "Topic 1.1 Quiz: Ideals of Democracy", group: "Unit 1: Foundations of American Democracy",
      items: [
        { id: "t11-m01", skill: S, type: "mcq", set: "t11-s1", topic: T, difficulty: "difficult",
          question: "Which provision of the Constitution most directly answers the grievance about the \"benefits of Trial by Jury\"?",
          choices: [
            "The Sixth Amendment, which guarantees an impartial jury in criminal prosecutions",
            "The Eighth Amendment, which bars excessive bail and cruel and unusual punishments",
            "The Fourth Amendment, which requires warrants based on probable cause for searches",
            "The Fifth Amendment, which lets a person refuse to testify against himself or herself",
          ],
          why: [
            "Correct. The Sixth Amendment (1791) guarantees the accused a speedy, public trial by an impartial jury, answering the complaint that the king had denied jury trials.",
            "The Eighth Amendment limits bail and punishment. It does not guarantee a jury.",
            "The Fourth Amendment limits searches and seizures. It does not concern who decides guilt.",
            "The Fifth Amendment protects against self-incrimination, among other rights. The jury guarantee for criminal trials is in the Sixth.",
          ],
          answer: 0 },
        { id: "t11-m02", skill: S, type: "mcq", set: "t11-s1", topic: T, difficulty: "moderate",
          question: "The grievance about \"cutting off our Trade with all parts of the world\" was answered in the Constitution by",
          choices: [
            "giving Congress the power to regulate commerce with foreign nations and among the states",
            "letting each state make its own trade rules with foreign countries, free of national law",
            "giving the president sole power to set tariffs and make trade agreements with other nations",
            "allowing the Supreme Court to approve each trade rule before it takes effect",
          ],
          why: [
            "Correct. Article I, Section 8 gives Congress, an elected legislature, the power to regulate commerce with foreign nations and among the states.",
            "State-by-state trade rules were a problem under the Articles of Confederation. The Constitution gave the power to Congress.",
            "The Constitution gives the power to regulate trade to Congress, not to the president alone.",
            "The Court reviews laws after they are passed. It does not approve rules in advance.",
          ],
          answer: 0 },
        { id: "t11-m03", skill: S, type: "mcq", set: "t11-s1", topic: T, difficulty: "easy",
          question: "Taken together, the four grievances accuse the king of violating which ideal?",
          choices: ["Limited government", "Dual federalism", "Judicial review", "Pluralist democracy"],
          why: [
            "Correct. Each grievance describes the king acting beyond proper limits: blocking laws, placing the military above civil authority, denying jury trials, and cutting off trade. Limited government holds that rulers must stay within set bounds.",
            "Dual federalism describes national and state governments working in separate spheres. The grievances concern the king's abuse of power, not the division of power among levels of government.",
            "Judicial review is the power of courts to strike down laws. It was established in Marbury v. Madison (1803), long after 1776.",
            "Pluralist democracy describes competition among many groups for influence. The grievances do not describe group competition.",
          ],
          answer: 0 },
        { id: "t11-m04", skill: S, type: "mcq", topic: T, difficulty: "easy",
          question: "What was the main purpose of the Declaration of Independence (1776)?",
          choices: [
            "To justify the colonies' break from Great Britain",
            "To set up the structure of the first national government",
            "To list the rights later protected in the Bill of Rights",
            "To end the slave trade in the thirteen colonies",
          ],
          why: [
            "Correct. Thomas Jefferson's text states the ideals of natural rights and consent, lists the king's abuses, and declares the colonies free and independent states, explaining the break to the world.",
            "The Articles of Confederation, drafted in 1777 and ratified in 1781, set up the first national government. The Declaration created no institutions.",
            "The Bill of Rights was written by James Madison in 1789 and ratified in 1791. The Declaration names broad rights, not a list of protections.",
            "The Declaration did not end the slave trade. A passage condemning it was removed from Jefferson's draft.",
          ],
          answer: 0 },
        { id: "t11-m05", skill: S, type: "mcq", topic: T, difficulty: "easy",
          question: "Residents of a city elect a nine-member council. The council, not the residents, votes on each new ordinance, and members who displease voters can be replaced at the next election. This arrangement best reflects",
          choices: ["republicanism", "natural rights", "federalism", "the social contract"],
          why: [
            "Correct. Republicanism means that citizens elect representatives who make laws on their behalf and who must answer to voters at regular elections.",
            "Natural rights are rights people hold by nature, such as life and liberty. The scenario describes how laws are made, not which rights people hold.",
            "Federalism divides power between national and state governments. The scenario involves only one city government.",
            "The social contract is the agreement that creates government in exchange for protecting rights. The scenario describes the way an existing government makes laws.",
          ],
          answer: 0 },
        { id: "t11-m06", skill: S, type: "mcq", topic: T, difficulty: "difficult",
          question: "The Declaration states that \"all men are created equal.\" Which provision of the original Constitution of 1787 is most clearly at odds with that ideal?",
          choices: [
            "The clause requiring states to return people who escaped from slavery",
            "The clause requiring that members of the House be chosen by the people",
            "The clause forbidding any religious test for holding federal office",
            "The clause forbidding the United States to grant titles of nobility",
          ],
          why: [
            "Correct. Article IV, Section 2 required that a person \"held to Service or Labour\" who escaped to another state be delivered up to the enslaver. It protected slavery, which denied the equality the Declaration proclaimed.",
            "Election of the House by the people (Article I, Section 2) fits the Declaration's ideal of consent of the governed.",
            "The ban on religious tests (Article VI) treats citizens of every faith alike, which supports equality rather than undercutting it.",
            "The ban on titles of nobility (Article I, Section 9) rejects a hereditary ruling class, which supports equality.",
          ],
          answer: 0 },
        { id: "t11-m07", skill: S, type: "mcq", topic: T, difficulty: "moderate",
          question: "The Declaration claims that when a government fails to protect rights, the people may \"alter\" it. Which part of the Constitution gives this idea a peaceful, legal form?",
          choices: [
            "Article V, which sets out how amendments are proposed and ratified",
            "Article VI, which makes the Constitution the supreme law of the land",
            "Article III, which gives federal courts power over cases under the Constitution",
            "Article I, Section 8, which lets Congress make all necessary and proper laws",
          ],
          why: [
            "Correct. Article V lets the people, through Congress and the states, change the Constitution itself. It turns the right to alter government into a lawful process rather than a revolution.",
            "The Supremacy Clause settles conflicts between federal and state law. It does not provide a way to change the government.",
            "Article III creates the judicial power. Courts apply the Constitution; they do not give the people a way to alter it.",
            "The Necessary and Proper Clause lets Congress carry out its listed powers. It does not let the people change the form of government.",
          ],
          answer: 0 },
        { id: "t11-m08", skill: S, type: "mcq", topic: T, difficulty: "moderate",
          question: "Which statement expresses the idea of the social contract rather than natural rights alone?",
          choices: [
            "People agree to obey a government in return for its protection of their rights",
            "People hold rights to life and liberty by nature, before any government exists",
            "People have rights that no government may take away, whatever the majority wants",
            "People are born equal and have rights that come from their Creator, not from rulers",
          ],
          why: [
            "Correct. The social contract, as John Locke described it, is an agreement: people consent to a government, and it holds power on the condition that it protects their rights.",
            "This states natural rights theory: rights exist before government. It does not describe the agreement that creates government.",
            "This describes unalienable rights and limits on majority rule. It names no bargain between the people and a government.",
            "This restates the Declaration's view of equality and natural rights. It does not describe the people's consent to a government.",
          ],
          answer: 0 },
        { id: "t11-ca1a", skill: S, type: "fr", set: "t11-s2", part: "Concept application", sub: "A", topic: T,
          lead: "Use the scenario to answer parts A, B, and C.",
          prompt: "Describe the democratic ideal reflected in the citizens' effort to place the amendment on the ballot.",
          earns: "Names popular sovereignty (or consent of the governed) and describes it as the idea that government's authority comes from the people, shown by citizens deciding the question themselves.",
          yes: [
            "Popular sovereignty: the people are the source of government's power, so citizens can vote directly on how their state is run.",
            "Consent of the governed: the group asks voters, not lawmakers, to decide how districts are drawn, because government rests on the people's approval.",
          ],
          no: [
            "\"Popular sovereignty.\" (Names the ideal without describing it.)",
            "\"Federalism, because it is a state issue.\" (Federalism divides power between levels of government; it is not the ideal behind citizens voting on the measure.)",
          ],
          example: "The effort reflects popular sovereignty, the idea that the people are the ultimate source of government's authority. By gathering signatures and putting the amendment on the ballot, citizens are deciding for themselves how their government will be organized instead of leaving the choice to officials.",
          notExample: "The citizens are mad at the legislature and want a change." },
        { id: "t11-ca1b", skill: S, type: "fr", set: "t11-s2", part: "Concept application", sub: "B", topic: T,
          lead: "Use the scenario to answer parts A, B, and C.",
          prompt: "Explain how the citizens' group could use the Declaration of Independence to support its effort.",
          earns: "Uses a specific idea from the Declaration (governments derive power from the consent of the governed, or the people may alter a government that fails them) and explains how it supports letting voters change the districting process.",
          yes: [
            "The Declaration says governments get \"their just powers from the consent of the governed,\" so the group can argue that voters, not self-interested lawmakers, should decide how districts are drawn.",
            "The Declaration says the people may \"alter\" a government that fails to serve them; the group can argue that the amendment alters a process that has stopped answering to voters.",
          ],
          no: [
            "\"The Declaration is about freedom.\" (Too vague; no idea from the document is tied to the scenario.)",
            "\"The Declaration created the right to a ballot initiative.\" (Inaccurate; the Declaration created no such process.)",
          ],
          example: "The Declaration states that governments derive \"their just powers from the consent of the governed\" and that the people may alter a government that fails them. The group could argue that when legislators draw lines to protect themselves, elections no longer express real consent, so the people are entitled to change the process through the amendment.",
          notExample: "The group could say the Declaration of Independence is an important document." },
        { id: "t11-ca1c", skill: S, type: "fr", set: "t11-s2", part: "Concept application", sub: "C", topic: T,
          lead: "Use the scenario to answer parts A, B, and C.",
          prompt: "Explain how legislative leaders could use the ideal of republicanism to argue against the amendment.",
          earns: "Defines republicanism as government by elected representatives who answer to voters and explains how that supports keeping districting with elected lawmakers rather than an unelected commission.",
          yes: [
            "In a republic, elected representatives make decisions and face voters; lawmakers can argue a commission no one elects cannot be held accountable at the ballot box.",
            "Republicanism trusts elected officials to weigh competing interests; leaders can say districting should stay with representatives voters can remove.",
          ],
          no: [
            "\"Republicanism means the Republican Party should decide.\" (Confuses the ideal with a political party.)",
            "\"The commission would be unconstitutional.\" (An assertion with no link to republicanism.)",
          ],
          example: "Republicanism means that the people govern through elected representatives who must answer to voters. Legislative leaders could argue that districting should stay with lawmakers because voters can punish them at the next election, while members of an appointed commission never face the voters, so the change would weaken accountability.",
          notExample: "Legislators like their jobs and do not want to lose power." },
      ] },
  ],
};
