// AP U.S. History, Unit 8 topic quiz 8.13: The Environment and Natural Resources from 1968 to 1980.
import { bars } from "../../plot.js";

const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.13", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u8", type: "fr", set, part, sub: "abc"[i], topic: "8.13", lead, ...p }));

export const sets = {
  "t813-s1": {
    id: "t813-s1", name: "U.S. imports of crude oil, 1970 to 1980", label: "Chart", intro: "Use the chart below to answer the questions that follow.",
    sources: [{ title: "Chart", blocks: [
      { svg: bars({ labels: ["1970", "1971", "1972", "1973", "1974", "1975", "1976", "1977", "1978", "1979", "1980"], values: [1.3, 1.7, 2.2, 3.2, 3.5, 4.1, 5.3, 6.6, 6.4, 6.5, 5.3], y: [0, 8], step: 2, yname: "Million barrels per day", fmt: (v) => String(v), alt: "Bar chart of U.S. imports of crude oil in millions of barrels per day: 1.3 in 1970, 1.7 in 1971, 2.2 in 1972, 3.2 in 1973, 3.5 in 1974, 4.1 in 1975, 5.3 in 1976, 6.6 in 1977, 6.4 in 1978, 6.5 in 1979, and 5.3 in 1980." }), caption: "U.S. imports of crude oil, millions of barrels per day (rounded to the nearest tenth)" },
      { table: { head: ["Year", "Million barrels per day"], rows: [["1970", "1.3"], ["1971", "1.7"], ["1972", "2.2"], ["1973", "3.2"], ["1974", "3.5"], ["1975", "4.1"], ["1976", "5.3"], ["1977", "6.6"], ["1978", "6.4"], ["1979", "6.5"], ["1980", "5.3"]] } },
      { cite: "U.S. Energy Information Administration, U.S. Imports of Crude Oil (thousand barrels per day), annual, 1970 to 1980, converted to millions of barrels and rounded.", url: "https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=MCRIMUS2&f=A", kind: "data" },
    ] }],
  },
  "t813-s2": {
    id: "t813-s2", name: "Nixon proposes the Environmental Protection Agency, 1970", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The Government's environmentally related activities have grown up piecemeal over the years. The time has come to organize them rationally and systematically. ... Our national government today is not structured to make a coordinated attack on the pollutants which debase the air we breathe, the water we drink, and the land that grows our food. Indeed, the present governmental structure for dealing with environmental pollution often defies effective and concerted action. ... Despite its complexity, for pollution control purposes the environment must be perceived as a single, interrelated system. Present assignments of departmental responsibilities do not reflect this interrelatedness." },
      { cite: "Richard Nixon, Special Message to the Congress About Reorganization Plans To Establish the Environmental Protection Agency and the National Oceanic and Atmospheric Administration, July 9, 1970. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/special-message-the-congress-about-reorganization-plans-establish-the-environmental", kind: "primary" },
    ] }],
  },
  "t813-s3": {
    id: "t813-s3", name: "The rise of environmental protection", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In 1962 Rachel Carson's Silent Spring warned that pesticides such as DDT were poisoning wildlife and people, and many readers began to see pollution as a threat to public health. Oil spills, such as the one off Santa Barbara in 1969, and the burning of the Cuyahoga River in Ohio the same year, drew national attention. On April 22, 1970, about twenty million Americans took part in the first Earth Day. In the next few years Congress passed the Clean Air Act, the Clean Water Act, and the Endangered Species Act, and the Environmental Protection Agency began enforcing them. By the late 1970s, however, inflation and high energy prices led many business leaders and political conservatives to complain that environmental rules raised costs and slowed growth." },
      PRACTICE,
    ] }],
  },
  "t813-s4": {
    id: "t813-s4", name: "Carter on the energy problem, 1977", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "Tonight I want to have an unpleasant talk with you about a problem that is unprecedented in our history. With the exception of preventing war, this is the greatest challenge that our country will face during our lifetime. ... The energy crisis has not yet overwhelmed us, but it will if we do not act quickly. ... Because we are now running out of gas and oil, we must prepare quickly for a third change--to strict conservation and to the renewed use of coal and to permanent renewable energy sources like solar power. ... Each American uses the energy equivalent of 60 barrels of oil per person each year. Ours is the most wasteful nation on Earth. We waste more energy than we import." },
      { cite: "Jimmy Carter, Address to the Nation on Energy, April 18, 1977. The American Presidency Project.", url: "https://www.presidency.ucsb.edu/documents/address-the-nation-energy", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t813", name: "Topic 8.13 Quiz: The Environment and Natural Resources from 1968 to 1980", group: "Unit 8: 1945 to 1980",
      items: [
        mcq("t813-m01", "t813-s1", "easy", null, "Which conclusion is best supported by the chart?",
          ["Crude oil imports rose sharply during the 1970s, then fell.","Crude oil imports fell in every year after the 1973 embargo.","Crude oil imports in 1970 were higher than imports in 1979.","Crude oil imports stayed nearly the same through the decade."],
          ["Correct. Imports rose from 1.3 million barrels a day in 1970 to 6.6 million in 1977 and were 5.3 million in 1980.", "Imports rose after 1973, from 3.2 million to 4.1 million barrels a day in 1975 and more after that.", "Imports were 1.3 million in 1970 and 6.5 million in 1979, so 1970 was lower.", "Imports rose about fivefold from 1970 to 1977."]),
        mcq("t813-m02", "t813-s1", "difficult", "Causation", "Which development most directly explains the rise in imports from 1970 to 1972, before the OPEC embargo?",
          ["rising demand for oil as U.S. production declined after 1970","the Arab oil embargo that began in October 1973 and ended in 1974","the Iranian Revolution of 1979 and the second oil price shock","the creation of the Department of Energy and its conservation rules"],
          ["Correct. American oil use kept growing while domestic production peaked in 1970 and then declined, so the country imported more.", "The embargo began in late 1973, after the rise from 1970 to 1972 shown in the chart.", "The Iranian Revolution occurred in 1979 and came long after this rise.", "The Department of Energy was created in 1977 and did not cause the earlier rise."]),
        mcq("t813-m03", "t813-s1", "difficult", "Causation", "The fall in imports between 1979 and 1980 is best explained by",
          ["a recession and higher prices that reduced demand for oil","the end of the Arab oil embargo that had begun in 1973","the success of Project Independence in ending oil imports","the repeal of the national 55 mile per hour speed limit"],
          ["Correct. Prices jumped after the Iranian Revolution of 1979 and the economy fell into recession in 1980, and Americans used less oil.", "The embargo ended in March 1974, and the chart shows imports kept rising afterward.", "Project Independence set a goal of energy self-sufficiency and did not end imports, which stayed above 5 million barrels a day.", "The 55 mile per hour limit stayed in place until 1995."]),
        mcq("t813-m04", "t813-s2", "easy", null, "The excerpt reflects Nixon's belief that environmental problems required",
          ["one federal agency to coordinate pollution control","action by individual states acting on their own","voluntary effort by private industry without new rules","the transfer of pollution control to the military"],
          ["Correct. Nixon proposed to pull scattered federal activities together in one Environmental Protection Agency.", "Nixon described a national problem that needed a coordinated federal attack.", "The excerpt describes a need for government organization and does not rely on voluntary action.", "The excerpt does not mention the military."]),
        mcq("t813-m05", "t813-s2", "difficult", "Causation", "Which development most directly pushed Nixon to propose the agency in 1970?",
          ["public concern, shown by the first Earth Day in April 1970","the Arab oil embargo of October 1973 and the gas lines","the accident at the Three Mile Island reactor in 1979","the publication of Rachel Carson's Silent Spring in 1962"],
          ["Correct. Earth Day, with about twenty million participants, showed Nixon and Congress that voters wanted action on pollution.", "The embargo occurred in 1973, three years after the proposal.", "The Three Mile Island accident occurred in 1979, nine years later.", "Silent Spring helped start the movement in 1962 but was a more distant cause than the mass protests of 1970."]),
        mcq("t813-m06", "t813-s2", "moderate", "Continuity and Change", "Which statement about environmental policy in the early 1970s is most accurate?",
          ["A Republican president and Democratic Congress backed new environmental laws.","Major environmental laws were passed only after Jimmy Carter took office.","Congress blocked every environmental law that the president proposed.","The Supreme Court wrote the first federal clean air standards itself."],
          ["Correct. Nixon, a Republican, signed the Clean Air Act of 1970 and created the EPA, and a Democratic Congress passed the Clean Water Act in 1972 and the Endangered Species Act in 1973.", "The key laws of the early 1970s predate Carter, who took office in 1977.", "Congress passed the laws that Nixon signed, so it did not oppose them.", "Congress, not the Court, wrote the Clean Air Act."]),
        mcq("t813-m07", "t813-s3", "moderate", "Causation", "How did the events of 1969 described in the passage most directly affect environmental policy?",
          ["They showed that pollution was a visible danger and built support for laws.","They led the Supreme Court to set national pollution standards for industry.","They led Congress to ban all offshore drilling for oil permanently.","They ended the use of chemical pesticides in all American agriculture."],
          ["Correct. The Santa Barbara spill and the Cuyahoga River fire gave the public striking proof of pollution and helped build support for the laws of 1970 to 1973.", "The Court did not create national standards, which were set by Congress and the EPA.", "Congress did not ban offshore drilling, and drilling continued.", "DDT was banned for most uses in 1972, but pesticides were not ended in agriculture."]),
        mcq("t813-m08", "t813-s3", "difficult", "Continuity and Change", "The complaint at the end of the passage most directly foreshadows which later development?",
          ["Reagan's 1980 campaign call for less federal regulation","the creation of the Department of Energy under Carter","the passage of the Wilderness Act of 1964 on federal land","the oil embargo imposed by Arab nations in 1973"],
          ["Correct. Reagan campaigned in 1980 on cutting the burden of federal regulation, which drew on complaints that rules such as environmental standards raised costs.", "The Department of Energy was created to coordinate energy policy and did not cut regulation.", "The Wilderness Act of 1964 came before the period described.", "The embargo occurred in 1973, before the late 1970s complaints."]),
        ...saq("t813-q1", "t813-s4", "SAQ 1", "Use the excerpt below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE claim Carter makes about the energy problem.",
            earns: "Describes a claim, such as that the energy crisis is the greatest challenge since the prevention of war, that supplies of oil and gas are running out, that Americans waste a great deal of energy, or that the country must turn to conservation, coal, and renewable energy.",
            yes: ["Carter claims that the energy problem is the greatest challenge the country will face except for preventing war.", "Carter claims that the country is running out of oil and gas and must prepare for a change.", "Carter claims that the country must turn to conservation and sources such as coal and solar power."],
            no: ["Carter gave a speech (not a claim).", "Carter says energy supplies are unlimited (false)."],
            example: "Carter claims that the energy crisis is the greatest challenge the country will face in his lifetime, except for preventing war, and that Americans must act quickly because oil and gas are running out.",
            notExample: "Carter talks about energy." },
          { prompt: "Explain ONE development between 1968 and 1977, not mentioned in the excerpt, that contributed to the energy problem Carter describes.",
            earns: "Explains how a specific development, such as the 1973 OPEC embargo, rising oil imports, or the peak of U.S. oil production, contributed to the energy problem.",
            yes: ["The Arab oil embargo of 1973 and 1974 cut supplies, caused long gas lines, and showed how dependent the United States had become on foreign oil.", "American oil production peaked in 1970 and then fell, so the country imported more and more oil.", "OPEC's sharp price increases of 1973 and 1974 raised the cost of energy and contributed to inflation."],
            no: ["There was an energy shortage (restates the problem).", "The Iranian Revolution of 1979 (after the date of the speech)."],
            example: "The Arab oil embargo of 1973 and 1974 cut off oil from the Middle East, caused long lines at gas stations, and showed that the United States depended on imports.",
            notExample: "People used a lot of energy." },
          { prompt: "Explain ONE way that the federal government or Americans responded to energy shortages between 1973 and 1980.",
            earns: "Explains a specific response, such as the 55 mile per hour limit, the Department of Energy, the Strategic Petroleum Reserve, fuel economy standards, or conservation by consumers.",
            yes: ["Congress set a national speed limit of 55 miles per hour in 1974 to save fuel.", "Carter created the Department of Energy in 1977 to coordinate energy policy.", "Congress set fuel economy standards for new cars in 1975, and Americans began buying smaller and more fuel-efficient cars."],
            no: ["The government did something (too general).", "Congress ended all oil imports (false)."],
            example: "In 1975 Congress required automakers to meet fuel economy standards, and many Americans bought smaller, more efficient foreign cars. These steps aimed to cut the nation's use of oil.",
            notExample: "People saved gas." },
        ]),
      ] },
  ],
};
