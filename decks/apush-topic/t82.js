// AP U.S. History, Unit 8 topic quiz 8.2: The Cold War from 1945 to 1980.
import { maps } from "../apush/maps.js";
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, difficulty, reasoning, question, choices, why) => ({ id, skill: "u8", type: "mcq", set, topic: "8.2", difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });

export const sets = {
  "t82-s1": {
    id: "t82-s1", name: "Alliances in Europe, 1955", label: "Map", intro: "Use the map below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { svg: maps["f8a-alliances-1955"], caption: "Capitals of NATO and Warsaw Pact members in Europe, May 1955" },
      { cite: "Map drawn for this review from Natural Earth land outlines (public domain). Places and dates checked against the U.S. Department of State, Office of the Historian, \"North Atlantic Treaty Organization (NATO), 1949,\" and Encyclopaedia Britannica, \"North Atlantic Treaty Organization\"; and against the Office of the Historian, \"The Warsaw Treaty Organization, 1955,\" and Britannica, \"Warsaw Pact.\"", url: "https://history.state.gov/milestones/1953-1960/warsaw-treaty", kind: "map" },
    ] }],
  },
  "t82-s2": {
    id: "t82-s2", name: "Kennedy at American University, 1963", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "What kind of peace do I mean? What kind of peace do we seek? Not a Pax Americana enforced on the world by American weapons of war. Not the peace of the grave or the security of the slave. I am talking about genuine peace, the kind of peace that makes life on earth worth living, ... not merely peace in our time but peace for all time. ... Let us focus instead on a more practical, more attainable peace-- based not on a sudden revolution in human nature but on a gradual evolution in human institutions--on a series of concrete actions and effective agreements which are in the interest of all concerned." },
      { cite: "John F. Kennedy, Commencement Address at American University, Washington, D.C., June 10, 1963. John F. Kennedy Presidential Library and Museum.", url: "https://www.jfklibrary.org/archives/other-resources/john-f-kennedy-speeches/american-university-19630610", kind: "primary" },
    ] }],
  },
  "t82-s3": {
    id: "t82-s3", name: "Nixon, Kissinger, and détente", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "In the early 1970s, President Richard Nixon and his national security adviser, Henry Kissinger, changed the way the United States waged the Cold War. They concluded that the Soviet Union and China, once treated as a single communist bloc, were rivals that had fought border clashes in 1969. Nixon visited Beijing in February 1972 and Moscow three months later, where he signed the first Strategic Arms Limitation Treaty, known as SALT I. Supporters called the new approach détente, a relaxing of tensions through talks, trade, and arms agreements. Critics on the right said it accepted Soviet power and ignored the lack of freedom in communist states. Critics on the left said the administration did too little to end the war in Vietnam and still supported dictators abroad." },
      PRACTICE,
    ] }],
  },
  "t82-s4": {
    id: "t82-s4", name: "A cartoon of China and the Soviet Union, 1978", label: "Image", intro: "Use the image below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { img: "images/apush/u8-dragon-and-bear.jpg", alt: "A black and white pen and ink cartoon set among rocks and mountains. At right, a huge scaly dragon with spikes down its back has China written on its body along with a hammer and sickle. Its head is the face of a Chinese Communist leader with dark, swept-back hair (the Library's summary identifies him as Mao Zedong). He breathes a long stream of fire across the scene at a bear at left, which also bears a hammer and sickle on its chest, the symbol of the Soviet Union. The bear rears back, fur singed and smoking, with its mouth open in shock. The artist's signature and the year 78 are at lower right.", caption: "An editorial cartoon by Edmund Valtman, a refugee from Soviet-occupied Estonia who drew for the Hartford Times, dated August 1978, when Chinese leaders were openly denouncing the Soviet Union and moving toward full diplomatic relations with the United States.", credit: "Library of Congress, Prints and Photographs Division, Edmund S. Valtman Collection, LC-DIG-ppmsc-07964", license: "public domain, Library of Congress (no known restrictions on publication)", url: "https://www.loc.gov/item/2016687302/" },
      { cite: "Edmund S. Valtman, [Chinese dragon breathing fire on Soviet bear], editorial cartoon, August 24, 1978. Library of Congress.", url: "https://www.loc.gov/item/2016687302/", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t82", name: "Topic 8.2 Quiz: The Cold War from 1945 to 1980", group: "Unit 8: 1945 to 1980",
      items: [
      mcq("t82-m01", "t82-s1", "moderate", "Causation",
        "Which event of 1955 most directly led to the formation of the Warsaw Pact alliance whose capitals are marked in the east?",
        ["the admission of West Germany to NATO", "the Soviet explosion of an atomic bomb", "the Hungarian uprising against Soviet control", "the construction of the Berlin Wall"],
        ["Correct. West Germany joined NATO in May 1955, and the Soviet Union answered with the Warsaw Pact later that month.", "The Soviet atomic test came in 1949, years before the Pact was formed.", "The Hungarian uprising took place in 1956, after the Pact was formed, and Soviet troops crushed it.", "The Berlin Wall was built in 1961."]),
      mcq("t82-m02", "t82-s1", "easy", "",
        "Which conclusion about Europe in 1955 does the map best support?",
        ["Europe had divided into two opposing alliances.", "Soviet forces had withdrawn from all of Eastern Europe.", "Every nation of Western Europe had joined NATO by then.", "Germany had been reunited under a single government."],
        ["Correct. The map shows NATO capitals in the west and south and Warsaw Pact capitals in the east, with Germany split between Bonn and East Berlin.", "The Warsaw Pact kept Soviet influence and troops in Eastern Europe.", "Several Western European nations, such as Spain and Sweden, are not marked as NATO members.", "The map shows Bonn and East Berlin as capitals of two separate German states."]),
      mcq("t82-m03", "t82-s1", "difficult", "Comparison",
        "The pattern of alliances shown on the map most closely resembles which earlier arrangement?",
        ["the rival alliance blocs of Europe before World War I", "the Grand Alliance that defeated the Axis powers", "the Concert of Europe after the Napoleonic wars", "the League of Nations' system of collective security"],
        ["Correct. As before 1914, the great powers divided into two armed camps, each pledged to defend its members.", "The Grand Alliance joined the United States, Britain, and the Soviet Union on one side against a common enemy.", "The Concert of Europe was a cooperative arrangement among the great powers, not a pair of rival camps.", "The League of Nations aimed to include all nations in one system, and the United States never joined it."]),
      mcq("t82-m04", "t82-s2", "moderate", "Causation",
        "Kennedy's emphasis on peace was most directly a response to which development?",
        ["the nuclear danger of the Cuban Missile Crisis in 1962", "the Soviet launch of the Sputnik satellite in 1957", "the Soviet invasion of Czechoslovakia in August 1968", "the Berlin Airlift to West Berlin in 1948 and 1949"],
        ["Correct. The crisis of October 1962 brought the two powers close to nuclear war and led both leaders to look for ways to lower the danger.", "Sputnik raised fears of Soviet missiles in 1957, but the 1962 crisis was the more immediate cause.", "The invasion of Czechoslovakia took place in 1968, after Kennedy's speech and his death.", "The Berlin Airlift came fifteen years earlier."]),
      mcq("t82-m05", "t82-s2", "moderate", "Causation",
        "Which later development most directly followed the approach Kennedy describes?",
        ["the Limited Test Ban Treaty signed in 1963", "Reagan's Strategic Defense Initiative of 1983", "the creation of NATO in 1949", "the Eisenhower Doctrine of 1957"],
        ["Correct. Two months after the speech, the United States, Britain, and the Soviet Union agreed to ban nuclear tests in the atmosphere, in space, and underwater.", "The Strategic Defense Initiative was a plan for missile defense, announced twenty years later.", "NATO was created fourteen years before the speech.", "The Eisenhower Doctrine of 1957 promised aid to Middle Eastern nations against communism and came before the speech."]),
      mcq("t82-m06", "t82-s2", "difficult", "",
        "Kennedy's phrase \"Not a Pax Americana\" most directly challenges which view?",
        ["that the United States should impose peace by military dominance", "that the Soviet Union would agree to limits on nuclear weapons", "that economic aid was the best way to resist Soviet influence", "that nuclear weapons made a large war between the powers impossible"],
        ["Correct. A Pax Americana would be peace imposed by American power, and Kennedy rejects it in favor of agreements that serve all sides.", "Kennedy hopes the Soviet Union will accept agreements, so he does not challenge that view.", "The excerpt does not discuss economic aid.", "Kennedy warns that total war makes no sense, which is different from saying it cannot happen."]),
      mcq("t82-m07", "t82-s3", "moderate", "Causation",
        "Which development most directly made Nixon's opening to China possible?",
        ["the split between China and the Soviet Union", "the armistice that ended the Korean War in 1953", "the Soviet invasion of Afghanistan in December 1979", "China's entry into the Warsaw Pact in 1955"],
        ["Correct. Hostility between Beijing and Moscow, shown in the 1969 border clashes, gave the United States a chance to work with one against the other.", "The Korean War ended nearly twenty years earlier and left China and the United States hostile.", "The Soviet invasion of Afghanistan came in 1979, after the opening to China.", "China was never a member of the Warsaw Pact, which was a Soviet alliance of Eastern European states."]),
      mcq("t82-m08", "t82-s3", "difficult", "Continuity and Change",
        "Which statement best describes the relationship between détente and the earlier policy of containment?",
        ["Détente kept the aim of limiting Soviet power but relied more on talks.", "Détente ended American efforts to limit Soviet power in Europe and Asia.", "Détente replaced containment with a plan to roll back communism by force.", "Détente returned the United States to isolation from world affairs."],
        ["Correct. Nixon and Kissinger still sought to check Soviet influence, but they used negotiations, trade, and arms control as tools alongside military strength.", "Nixon and Kissinger did not give up on limiting Soviet influence, and the United States kept its alliances and forces.", "Rollback by force was never the policy; détente sought stability rather than confrontation.", "The United States remained deeply involved abroad, with troops in Vietnam until 1973 and alliances worldwide."]),
      { id: "t82-q1a", skill: "u8", type: "fr", set: "t82-s4", part: "SAQ 3", sub: "a", topic: "8.2",
        lead: "Use the image below to answer all parts of the question that follows.",
        prompt: "Describe ONE point of view about communism that is expressed in the cartoon.",
        earns: "Describes the cartoon's point of view: the two communist powers, China and the Soviet Union, were rivals and enemies, not a united bloc.",
        yes: ["The cartoon suggests that China and the Soviet Union, though both communist, were hostile to each other.", "The cartoonist argues that communism was not a single united movement and that China now threatened the Soviet Union.", "The cartoon shows the Soviet Union as weakened or alarmed by an aggressive China."],
        no: ["The cartoon shows a dragon and a bear (describes the drawing without a point of view).", "The cartoon shows that communism was spreading (the opposite of the image)."],
        example: "The cartoonist shows a Chinese dragon breathing fire on a startled Soviet bear, which suggests that the two communist powers were enemies. This challenges the idea of a single communist bloc.",
        notExample: "The cartoon shows China and the Soviet Union working together against the United States." },
      { id: "t82-q1b", skill: "u8", type: "fr", set: "t82-s4", part: "SAQ 3", sub: "b", topic: "8.2",
        lead: "Use the image below to answer all parts of the question that follows.",
        prompt: "Explain ONE development from 1945 to 1978 that contributed to the conflict between China and the Soviet Union shown in the cartoon.",
        earns: "Names a specific development and explains how it helped split the two communist powers.",
        yes: ["Khrushchev's 1956 criticism of Stalin and his policy of peaceful coexistence with the West angered Chinese leader Mao Zedong, who thought they weakened communism.", "The Soviet Union pulled its technical advisers out of China in 1960 during a dispute over policy, which deepened the split.", "Border clashes along the Ussuri River in 1969 brought the two nations close to war."],
        no: ["Both nations were communist (does not explain a conflict).", "The Korean War began in 1950 (not tied to the split)."],
        example: "In 1960 the Soviet Union withdrew its technical advisers from China after disputes over Soviet leadership of communism and relations with the West. This ended close cooperation and contributed to the rivalry the cartoon shows.",
        notExample: "China and the Soviet Union both opposed the United States." },
      { id: "t82-q1c", skill: "u8", type: "fr", set: "t82-s4", part: "SAQ 3", sub: "c", topic: "8.2",
        lead: "Use the image below to answer all parts of the question that follows.",
        prompt: "Explain ONE way that the situation shown in the cartoon affected United States foreign policy from 1969 to 1980.",
        earns: "Names a specific change in American policy and explains how the China-Soviet rivalry encouraged it.",
        yes: ["Nixon visited China in 1972 to improve relations, hoping to put pressure on the Soviet Union and win its cooperation on arms control.", "The United States followed a policy of triangular diplomacy, dealing separately with Beijing and Moscow and gaining leverage with both.", "President Carter formally recognized the People's Republic of China in 1979, in part to strengthen the United States against the Soviet Union."],
        no: ["The United States kept fighting in Vietnam (not tied to the cartoon's situation).", "The United States stayed hostile to both countries (the opposite of what happened)."],
        example: "President Nixon traveled to Beijing in 1972 to end two decades of hostility. He hoped that closer ties with China would give the United States leverage over the Soviet Union and make Moscow more willing to sign arms agreements.",
        notExample: "The United States opposed communism." },
      ] },
  ],
};
