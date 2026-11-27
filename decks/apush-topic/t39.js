// AP U.S. History Unit 3 topic quiz 3.9: The Constitution (1754 to 1800).
import { bars } from "../../plot.js";
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u3", type: "mcq", set, topic: "3.9", difficulty, reasoning, question, choices, why, answer: 0 });
const fr = (id, sub, prompt, earns, yes, no, example, notExample) => ({ id, skill: "u3", type: "fr", set: "t39-s3", part: "SAQ 2", sub, topic: "3.9", lead: "Use the excerpt below to answer all parts of the question that follows.", prompt, earns, yes, no, example, notExample });

const seats = [["NH", "New Hampshire", 3], ["MA", "Massachusetts", 8], ["RI", "Rhode Island and Providence Plantations", 1], ["CT", "Connecticut", 5], ["NY", "New York", 6], ["NJ", "New Jersey", 4], ["PA", "Pennsylvania", 8], ["DE", "Delaware", 1], ["MD", "Maryland", 6], ["VA", "Virginia", 10], ["NC", "North Carolina", 5], ["SC", "South Carolina", 5], ["GA", "Georgia", 3]];

export const sets = {
  "t39-s1": { id: "t39-s1", name: "Two clauses of Article I", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Representatives and direct taxes shall be apportioned among the several States which may be included within this Union, according to their respective numbers, which shall be determined by adding the whole number of free persons, including those bound to service for a term of years, and excluding Indians not taxed, three-fifths of all other persons. ..." },
      { p: "The migration or importation of such persons as any of the states now existing shall think proper to admit, shall not be prohibited by the Congress prior to the year 1808, but a tax or duty may be imposed on such importations, not exceeding 10 dollars for each person." },
      { cite: "Constitution of the United States, signed September 17, 1787, Article I, Section 2 (first sentence of clause 3, as written in 1787) and Section 9, clause 1. Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/art1.asp", kind: "primary" },
    ] }] },
  "t39-s2": { id: "t39-s2", name: "Seats in the first House of Representatives", intro: "Use the chart and table below to answer the questions that follow.", label: "Chart",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: seats.map((s) => s[0]), values: seats.map((s) => s[2]), y: [0, 12], step: 2, yname: "Representatives", alt: "Bar chart of the number of representatives each state was allotted in the Constitution until a census was taken: New Hampshire 3, Massachusetts 8, Rhode Island 1, Connecticut 5, New York 6, New Jersey 4, Pennsylvania 8, Delaware 1, Maryland 6, Virginia 10, North Carolina 5, South Carolina 5, Georgia 3. The total is 65." }),
        caption: "Representatives allotted to each state in the Constitution of 1787 until a census could be taken (the Constitution lists the states from north to south, with Rhode Island and Providence Plantations as one state)" },
      { table: { head: ["State", "Representatives"], rows: [...seats.map((s) => [s[1], String(s[2])]), ["Total", "65"]] } },
      { cite: "Constitution of the United States, signed September 17, 1787, Article I, Section 2, the sentence allotting representatives until an enumeration. Avalon Project, Yale Law School. The total is added from the thirteen numbers.", url: "https://avalon.law.yale.edu/18th_century/art1.asp", kind: "data" },
    ] }] },
  "t39-s3": { id: "t39-s3", name: "Article V, the amending process", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "The Congress, whenever two-thirds of both houses shall deem it necessary, shall propose amendments to this constitution, or on the application of the legislatures of two-thirds of the several states, shall call a convention for proposing amendments, which, in either case, shall be valid to all intents and purposes, as part of this constitution, when ratified by the legislatures of three-fourths of the several states, or by conventions in three-fourths thereof, as the one or the other mode of ratification may be proposed by the Congress ..." },
      { cite: "Constitution of the United States, signed September 17, 1787, Article V (first part). Avalon Project, Yale Law School.", url: "https://avalon.law.yale.edu/18th_century/art5.asp", kind: "primary" },
    ] }] },
};

export default {
  forms: [
    { id: "t39", name: "Topic 3.9 Quiz: The Constitution", group: "Unit 3: 1754 to 1800", items: [
      mcq("t39-m01", "t39-s1", "moderate", undefined, "What was the most direct effect of the first clause in the excerpt?",
        ["Southern states gained extra House seats and electoral votes", "Enslaved people gained the right to vote for a representative", "Southern states had to free one in every five enslaved people", "Northern states were freed from direct taxes owed to the nation"],
        ["Correct. Counting three-fifths of enslaved people added to Southern population totals, raising representation in the House and, through it, in the Electoral College.", "Enslaved people had no vote; the clause only changed how a state's population was counted.", "The clause did not require any emancipation.", "The clause applied direct taxes to all states by the same count, so no region was exempt."]),
      mcq("t39-m02", "t39-s1", "moderate", undefined, "What did the second clause in the excerpt do?",
        ["It kept Congress from banning the importation of enslaved people until 1808", "It required each state to end the slave trade by the year 1808", "It protected slavery from amendment for as long as the Constitution lasted", "It let Congress regulate commerce among the states only after 1808"],
        ["Correct. Congress could not prohibit the importation of enslaved people before 1808, and it ended the trade in 1807, effective January 1, 1808.", "The clause limited Congress and did not order states to act; it left each state free to admit such persons until then.", "Article V protected this clause from amendment only until 1808.", "The clause concerns importing people, not commerce among the states."]),
      mcq("t39-m03", "t39-s1", "easy", "Causation", "Which delegates pressed hardest for the second clause at the Convention?",
        ["Delegates from South Carolina and Georgia", "Delegates from Pennsylvania and New York", "Delegates from New Jersey and Delaware", "Delegates from New Hampshire and Rhode Island"],
        ["Correct. Delegates from the Deep South said their states would not join the Union if the slave trade were barred, and the Convention compromised.", "Pennsylvania and New York delegates were more likely to oppose the trade, and Pennsylvania had begun gradual emancipation in 1780.", "New Jersey and Delaware delegates fought mainly over equal representation for small states.", "Rhode Island sent no delegates to the Convention, and New Hampshire's arrived late."]),
      mcq("t39-m04", "t39-s1", "easy", undefined, "Taken together, the two clauses show that the framers",
        ["avoided naming slavery while protecting it in the text", "banned slavery in all new national territories", "gave Congress full power to end slavery within the states", "required every state to abolish slavery by 1808"],
        ["Correct. The text says \"all other persons\" and \"such persons\" rather than slaves, yet it counts enslaved people for representation and protects the trade until 1808.", "The territorial ban came from the Northwest Ordinance of 1787, not from these clauses.", "The Constitution left slavery within states to the states.", "No clause required abolition in any state, and the date 1808 refers only to the importation of people."]),
      mcq("t39-m05", "t39-s2", "easy", undefined, "Which statement about the first House is supported by the chart?",
        ["Virginia was allotted the largest delegation, with Massachusetts and Pennsylvania next", "Every state was allotted the same number of representatives in the House", "The five Southern states together held a majority of all the seats", "New England held more seats than all the other regions combined"],
        ["Correct. Virginia had ten seats and Massachusetts and Pennsylvania eight each, well above Delaware and Rhode Island with one each.", "Seats ranged from one to ten, so states were not equal.", "The five Southern states held 29 of 65 seats, fewer than half.", "New England's states held 17 seats, far fewer than the other states together."]),
      mcq("t39-m06", "t39-s2", "moderate", "Comparison", "The chart reflects which compromise at the Constitutional Convention?",
        ["The Great Compromise, with House seats by population and equal Senate votes", "The Three-Fifths Compromise, with every state given the same number of seats", "The Commerce Compromise, with House seats set by each state's trade", "The New Jersey Plan, with one vote for each state in a single house"],
        ["Correct. Representation in the House by population paired with two senators per state resolved the dispute between large and small states.", "The Three-Fifths Compromise counted people for apportionment but did not give states equal seats.", "The commerce bargain over tariffs and the slave trade was a separate agreement.", "The New Jersey Plan was rejected; equal state votes were kept only for the Senate."]),
      mcq("t39-m07", "t39-s2", "moderate", undefined, "The Constitution said these numbers applied only until an enumeration was made. What did the framers require to change the numbers over time?",
        ["A census every ten years to reapportion the House seats", "A vote of the state legislatures each year on the number of seats", "A proclamation by the president after each election", "An amendment to Article I after each new state joined"],
        ["Correct. Article I required an enumeration within three years of the first Congress and every ten years after that, and the first census came in 1790.", "State legislatures were not given that role.", "The president had no power to set the number of seats.", "Reapportionment by census did not require amending the Constitution."]),
      mcq("t39-m08", "t39-s2", "difficult", "Comparison", "Compared with the Senate, the House as shown in the chart was designed to",
        ["give states power by population while the Senate treated them equally", "give every state equal power while the Senate gave power by population", "be chosen by state legislatures while the Senate was chosen by voters", "give the largest states a veto over every Senate decision"],
        ["Correct. The House was apportioned by population and the Senate gave two senators to each state, so large states led in one house and small states held equality in the other.", "This reverses the two houses.", "State legislatures chose senators and voters chose House members, so this reverses the two methods.", "The Constitution gave no state or group of states a veto over the Senate."]),
      fr("t39-q1a", "a", "Describe ONE way the amending process in Article V reflects federalism.",
        "Describes how the process gives the states a role alongside the national government.",
        ["Three-fourths of the states must ratify an amendment, so the states share in changing the Constitution.", "Two-thirds of the state legislatures can ask Congress to call a convention to propose amendments."],
        ["The president signs amendments (the president has no role in Article V).", "Amendments are easy to pass (does not describe a role for the states)."],
        "Article V requires that three-fourths of the states ratify an amendment, so the states hold a share of the power to change the Constitution, which reflects federalism.", "The Constitution can be amended."),
      fr("t39-q1b", "b", "Explain ONE way the amending process addressed a weakness of the Articles of Confederation.",
        "Explains a link between Article V and a weakness of the Articles, such as the need for every state to agree to a change.",
        ["Under the Articles, all thirteen states had to approve any amendment, so one state could block change, and Article V lowered the number to three-fourths.", "The Articles were nearly impossible to amend, and Article V gave the Constitution a workable way to change."],
        ["The Articles had no president (not about amendment).", "Congress could not tax under the Articles (not about amendment)."],
        "Under the Articles of Confederation, a change needed the approval of all thirteen states, so one state such as Rhode Island could block it, while Article V needs only three-fourths of the states.", "The Articles had weaknesses."),
      fr("t39-q1c", "c", "Explain ONE way that arguments during the ratification debates led to an amendment or amendments between 1788 and 1791.",
        "Explains a connection between ratification arguments and the Bill of Rights.",
        ["Antifederalists argued that the Constitution lacked a bill of rights, and several state conventions asked for amendments, so Congress proposed the Bill of Rights in 1789.", "Supporters in Massachusetts and Virginia promised amendments to win close votes, and James Madison then drafted amendments in the first Congress."],
        ["The Bill of Rights ended slavery (it did not).", "Amendments were added in 1865 (wrong period)."],
        "Antifederalists such as George Mason said the Constitution lacked a bill of rights, and supporters in states such as Massachusetts promised amendments to win ratification, which led Congress to propose the Bill of Rights in 1789.", "People wanted more rights."),
    ] },
  ],
};
