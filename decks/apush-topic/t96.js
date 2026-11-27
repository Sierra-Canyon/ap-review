// AP U.S. History, Topic 9.6 quiz (Challenges of the 21st Century): 8 multiple choice and one short-answer question on a primary text.
const ID = "t96";
const PRACTICE = "Practice passage written for this review, summarizing an interpretation held by many historians.";
const m = (n, set, diff, question, choices, why, reasoning) => ({ id: `${ID}-m0${n}`, skill: "u9", type: "mcq", set: `${ID}-s${set}`, topic: "9.6", difficulty: diff, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t96-s1": {
    id: "t96-s1", name: "Bush on Iraq, March 2003", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "We are now acting because the risks of inaction would be far greater. In 1 year, or 5 years, the power of Iraq to inflict harm on all free nations would be multiplied many times over. ... We choose to meet that threat now, where it arises, before it can appear suddenly in our skies and cities. ... Terrorists and terror states do not reveal these threats with fair notice, in formal declarations. And responding to such enemies only after they have struck first is not self-defense; it is suicide." },
      { cite: "George W. Bush, Address to the Nation on Iraq, March 17, 2003.", url: "https://www.presidency.ucsb.edu/documents/address-the-nation-iraq", kind: "primary" },
    ] }],
  },
  "t96-s2": {
    id: "t96-s2", name: "Obama in Cairo, 2009", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "Let me also address the issue of Iraq. Unlike Afghanistan, Iraq was a war of choice that provoked strong differences in my country and around the world. Although I believe that the Iraqi people are ultimately better off without the tyranny of Saddam Hussein, I also believe that events in Iraq have reminded America of the need to use diplomacy and build international consensus to resolve our problems whenever possible. ... Today, America has a dual responsibility to help Iraq forge a better future and to leave Iraq to Iraqis. And I have made it clear to the Iraqi people that we pursue no bases and no claim on their territory or resources. Iraq's sovereignty is its own." },
      { cite: "Barack Obama, Remarks in Cairo, June 4, 2009.", url: "https://www.presidency.ucsb.edu/documents/remarks-cairo", kind: "primary" },
    ] }],
  },
  "t96-s3": {
    id: "t96-s3", name: "A historian on climate treaties", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Passage", blocks: [
      { p: "In 1997, many nations signed the Kyoto Protocol, which set limits on greenhouse gas emissions for wealthy countries but not for developing ones such as China and India. Before the treaty was signed, the Senate voted 95 to 0 for a resolution saying that the United States should not agree to a treaty that exempted developing countries or that harmed the American economy. President Clinton signed the protocol but never sent it to the Senate for approval, and in 2001 President George W. Bush announced that the United States would not support it. In 2015, the Paris Agreement took a different approach by asking each nation to set its own targets." },
      { cite: PRACTICE, kind: "practice" },
    ] }],
  },
  "t96-s4": {
    id: "t96-s4", name: "Obama at West Point, 2009", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Excerpt", blocks: [
      { p: "Then, in early 2003, the decision was made to wage a second war, in Iraq. The wrenching debate over the Iraq war is well known and need not be repeated here. It's enough to say that for the next 6 years, the Iraq war drew the dominant share of our troops, our resources, our diplomacy, and our national attention, and that the decision to go into Iraq caused substantial rifts between America and much of the world. ... But while we've achieved hard-earned milestones in Iraq, the situation in Afghanistan has deteriorated. After escaping across the border into Pakistan in 2001 and 2002, Al Qaida's leadership established a safe haven there." },
      { cite: "Barack Obama, Remarks at the United States Military Academy at West Point, December 1, 2009.", url: "https://www.presidency.ucsb.edu/documents/remarks-the-united-states-military-academy-west-point-new-york-1", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t96", name: "Topic 9.6 Quiz: Challenges of the 21st Century", group: "Unit 9: 1980 to the Present",
      items: [
        m(1, 1, "moderate", "Which policy does the speaker defend in the excerpt?",
          ["acting against a threat before it attacks", "containing a threat through alliances over many years", "relying on deterrence by nuclear weapons", "waiting for approval from the United Nations"],
          ["Correct. The speaker argues that waiting for terrorists or terror states to strike first is \"suicide,\" which is the logic of preemptive war known as the Bush Doctrine.", "Containment was the Cold War policy, and the speaker rejects waiting.", "The excerpt does not rely on nuclear deterrence.", "The speech said the Security Council had not lived up to its duties, and the United States chose to act."]),
        m(2, 1, "moderate", "Which event most shaped the concern for security that the speaker describes?",
          ["the September 11 attacks of 2001", "the collapse of the Soviet Union in 1991", "the Iranian hostage crisis of 1979 and 1980", "the Gulf War against Iraq in 1991"],
          ["Correct. After the attacks of September 11, 2001, the Bush administration argued that the United States could not wait to be struck before acting.", "The collapse of the Soviet Union ended the Cold War and did not lead to this argument.", "The hostage crisis was in 1979 and concerned Iran.", "The Gulf War was fought with a United Nations coalition to free Kuwait."], "Causation"),
        m(3, 1, "difficult", "Which later development most directly followed the policy described in the excerpt?",
          ["a long occupation of Iraq and an insurgency", "an immediate end to the American war on terrorism", "a Soviet withdrawal from the countries of Eastern Europe", "a treaty banning all weapons of mass destruction"],
          ["Correct. The invasion of Iraq began in March 2003, and American troops fought an insurgency until the last combat troops left at the end of 2011.", "The war on terrorism continued for many years.", "The Soviet Union had dissolved in 1991.", "No such treaty was signed."], "Causation"),
        m(4, 2, "moderate", "Why does Obama contrast Iraq with Afghanistan in the excerpt?",
          ["The war in Afghanistan followed the September 11 attacks on the United States.", "The war in Iraq followed an Iraqi attack on American troops.", "The war in Afghanistan was fought without any allies at all.", "The war in Iraq was approved by a vote of every nation."],
          ["Correct. Obama calls Afghanistan a war of necessity because al Qaeda, which attacked the United States on September 11, was based there under the Taliban's protection.", "The Iraq war was not started in response to an attack by Iraq.", "A coalition of allied nations joined the Afghan war.", "The Iraq war divided many nations and lacked broad approval."], "Comparison"),
        m(5, 2, "easy", "What was one purpose of Obama's speech in Cairo?",
          ["to improve relations with Muslims worldwide", "to announce the start of a new war in the Middle East", "to end the American alliance with Israel and Egypt", "to ask Egypt to join the NATO alliance as a member"],
          ["Correct. Obama said he came to seek a new beginning between the United States and Muslims around the world after years of tension.", "Obama spoke about ending wars, not starting one.", "He said the bond with Israel is unbreakable.", "Egypt was not asked to join NATO."]),
        m(6, 2, "difficult", "Which later event fulfilled the promise in the excerpt to \"leave Iraq to Iraqis\"?",
          ["the end of the American military presence in Iraq", "the troop surge in Iraq ordered by Bush in 2007", "the vote in Congress to authorize force in Iraq in 2002", "the Iraqi invasion of Kuwait that began in 1990"],
          ["Correct. The last American troops left Iraq in December 2011, after the agreement with Iraq's government that Obama mentions.", "The surge in 2007 increased American troops before Obama's speech.", "The 2002 vote authorized the war and came before the speech.", "The invasion of Kuwait in 1990 led to the Gulf War."], "Continuity and Change"),
        m(7, 3, "moderate", "Why did the Senate oppose the Kyoto Protocol in 1997?",
          ["It exempted developing nations and might hurt the economy.", "It required the United States to use only nuclear power.", "It gave the United Nations control of American factories.", "It was signed by Congress before the Senate voted on it."],
          ["Correct. The Senate voted 95 to 0 against any treaty that left developing nations free of limits or that harmed the American economy.", "The treaty did not require nuclear power.", "The treaty did not give the United Nations control of factories.", "The Senate voted before the protocol was signed, and Congress did not sign it."], "Causation"),
        m(8, 3, "difficult", "Which earlier event is most similar to the Senate's response to the Kyoto Protocol?",
          ["the Senate's refusal to approve the Treaty of Versailles", "the Senate's approval of the Louisiana Purchase Treaty in 1803", "the Senate's approval of Jay's Treaty with Britain in 1795", "the Senate's approval of the North Atlantic Treaty in 1949"],
          ["Correct. In both cases the Senate refused to join an international agreement negotiated by the president, because of fears about limits on American freedom of action.", "The Senate approved the Louisiana Purchase Treaty.", "The Senate approved Jay's Treaty, though narrowly.", "The Senate approved the North Atlantic Treaty and the United States joined NATO."], "Comparison"),
        { id: "t96-q1a", skill: "u9", type: "fr", set: "t96-s4", part: "SAQ 2", sub: "a", topic: "9.6",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Describe ONE criticism that Obama makes of the way the United States fought its wars after 2001.",
          earns: "Describes a criticism from the excerpt, such as the Iraq war drawing resources away from Afghanistan or causing rifts with other nations.",
          yes: ["He says the Iraq war took most of the country's troops, resources, and attention for six years, so Afghanistan was neglected.", "He says the decision to invade Iraq caused rifts between America and much of the world."], no: ["He says the wars were fought. (No criticism.)", "He says Al Qaida attacked the United States. (A fact, not a criticism.)"],
          example: "Obama says that the Iraq war drew the dominant share of American troops, resources, and attention for six years, while the situation in Afghanistan got worse.",
          notExample: "Obama gave a speech at West Point." },
        { id: "t96-q1b", skill: "u9", type: "fr", set: "t96-s4", part: "SAQ 2", sub: "b", topic: "9.6",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain how the decision to go to war in Iraq affected the relationship of the United States with other countries.",
          earns: "Explains that the war divided the United States from allies who did not support it, such as France and Germany, or reduced international support.",
          yes: ["Allies such as France and Germany opposed the invasion without further approval from the Security Council, which strained alliances.", "The war was unpopular in much of the world, which hurt the American reputation and made cooperation harder."], no: ["The war made the United States stronger. (Contradicts the excerpt.)", "The war ended the United Nations. (Inaccurate.)"],
          example: "The invasion divided the United States from some of its closest allies. France and Germany, for example, wanted more time for weapons inspections and opposed the use of force without a new United Nations resolution, which strained NATO ties.",
          notExample: "The United States had a war in Iraq and other countries watched." },
        { id: "t96-q1c", skill: "u9", type: "fr", set: "t96-s4", part: "SAQ 2", sub: "c", topic: "9.6",
          lead: "Use the excerpt below to answer all parts of the question that follows.",
          prompt: "Explain ONE way the attacks of September 11, 2001, changed federal policy at home, NOT mentioned in the excerpt.",
          earns: "Names a specific domestic change, such as the USA PATRIOT Act, the Department of Homeland Security, or the Transportation Security Administration, and explains it.",
          yes: ["The USA PATRIOT Act of 2001 gave law enforcement wider power to conduct surveillance of suspected terrorists.", "Congress created the Department of Homeland Security in 2002 to coordinate efforts against terrorism."], no: ["The country was at war. (Not a domestic policy.)", "The Social Security Act was passed. (Wrong period.)"],
          example: "Congress passed the USA PATRIOT Act in October 2001. It gave the government wider powers for surveillance and information sharing in terrorism cases, which later drew criticism from civil liberties groups.",
          notExample: "The attacks changed the way people felt." },
      ] },
  ],
};
