// Topic 5.5 Quiz: Technology of the Industrial Age
// Sources: every stimulus this quiz uses, keyed by id. Written only for this quiz: no source or item here is in review or a unit assessment.
import { maps } from "../whap/maps.js";
const MAP = "Map drawn for this review from Natural Earth land outlines (public domain). Places, dates, and routes checked against ";
const map = (id, caption, refs) => [{ svg: maps[id], caption }, { cite: MAP + refs + ".", kind: "map" }];
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const ONE = "Use the source below to answer the questions that follow.";
const SAQ = "Use the passage below to answer all parts of the question that follows.";
const M = (n, set, reasoning, question, choices, why, difficulty) => ({ id: "t55-m0" + n, skill: "u5", type: "mcq", set, topic: "5.5", reasoning, question, choices, why, difficulty, answer: 0 });
const Q = (sub, prompt, earns, yes, no, example, notExample) => ({ id: "t55-q1" + sub, skill: "u5", type: "fr", set: "t55-s3", part: "SAQ 1", sub, topic: "5.5", lead: SAQ, prompt, earns, yes, no, example, notExample });

export const sets = {
  "t55-s1": {
    id: "t55-s1", name: "Fanny Kemble rides with George Stephenson, 1830", intro: ONE,
    sources: [{ title: "Source", blocks: [
      { p: "We were introduced to the little engine which was to drag us along the rails. She (for they make these curious little fire-horses all mares) consisted of a boiler, a stove, a small platform, a bench, and behind the bench a barrel containing enough water to prevent her being thirsty for fifteen miles,—the whole machine not bigger than a common fire-engine. ... The coals, which are its oats, were under the bench ..." },
      { p: "... You can't imagine how strange it seemed to be journeying on thus, without any visible cause of progress other than the magical machine, with its flying white breath and rhythmical, unvarying pace ... and when I reflected that these great masses of stone had been cut asunder to allow our passage thus far below the surface of the earth, I felt as if no fairy tale was ever half so wonderful as what I saw." },
      { p: "... the carriage was placed behind it, for it cannot turn, and was set off at its utmost speed, thirty-five miles an hour, swifter than a bird flies (for they tried the experiment with a snipe). You cannot conceive what that sensation of cutting the air was; the motion is as smooth as possible, too. I could either have read or written ..." },
      { cite: "Frances Anne (Fanny) Kemble, English actress, letter to a friend written in August 1830 after riding on the Liverpool and Manchester Railway with its engineer, George Stephenson, a few weeks before the line opened to the public on September 15, 1830, published in her memoir Record of a Girlhood (London, 1878), as published by Project Gutenberg.", url: "https://www.gutenberg.org/files/16478/16478-h/16478-h.htm", kind: "primary" },
    ] }],
  },
  "t55-s2": {
    id: "t55-s2", name: "Telegraph cables to India, Asia, and Australia", intro: "Use the map below to answer the questions that follow.", label: "Map",
    sources: [{ title: "Map", blocks: map("u5-cables", "Undersea telegraph cables from Britain to India, Southeast Asia, Hong Kong, and Australia, 1870 to 1872, with the year this cable route reached each place (routes approximate)", "\"The Silver Jubilee of the Eastern Telegraph Company\" (1894) and the British-Indian Submarine Telegraph history on atlantic-cable.com, and the PK Porthcurno museum, \"Porthcurno to Port Darwin\"") }],
  },
  "t55-s3": {
    id: "t55-s3", name: "Railways in British India", intro: SAQ,
    sources: [{ title: "Source", blocks: [
      { p: "Many historians argue that railways in British India served the empire first and Indians second. The first passenger train ran from Bombay to Thane in 1853, and by 1900 India had about 25,000 miles of track. British companies built most of the early lines, and the colonial government guaranteed their investors a fixed profit, paid from taxes collected in India. Lines were planned to carry raw cotton, wheat, and other goods to the ports and to move soldiers quickly, especially after the great revolt of 1857. Yet Indians used the railways in huge numbers. Cheap third-class tickets carried pilgrims, migrant workers, and traders, and the railways helped people from distant regions meet. Indian nationalists criticized the guarantees and the drain of profits to Britain, even as they used the trains to organize across the country." },
      PRACTICE,
    ] }],
  },
};

export default {
  forms: [
    { id: "t55", name: "Topic 5.5 Quiz: Technology of the Industrial Age", group: "Unit 5: Revolutions",
      items: [
        // ===== Set 1: Kemble =====
        M(1, "t55-s1", "Sourcing and situation", "Kemble's comparisons of the engine to a horse (\"fire-horses,\" \"coals, which are its oats\") were most likely intended to",
          ["help readers picture a new machine through a familiar animal", "show that horses still pulled the trains on part of the line", "criticize the railway for replacing horses and their drivers", "explain how the boiler worked in technical engineering terms"],
          ["Correct. Railways were so new that she described the locomotive in terms of the horse it was replacing.",
            "She describes a steam engine pulling the carriage, with coal as its \"oats.\"",
            "She praises the ride as more wonderful than any fairy tale.",
            "She uses everyday images, not technical terms."], "easy"),
        M(2, "t55-s1", "Claims and evidence in sources", "Which statement from the source best supports the claim that railways changed people's sense of speed and distance?",
          ["\"thirty-five miles an hour, swifter than a bird flies\"", "\"the whole machine not bigger than a common fire-engine\"", "\"I could either have read or written\"", "\"a barrel containing enough water to prevent her being thirsty for fifteen miles\""],
          ["Correct. Travel faster than a galloping horse was new to almost everyone in 1830.",
            "This describes the engine's size, not its speed.",
            "This describes how smooth the ride was, not how fast it went.",
            "This describes the engine's water supply."], "moderate"),
        M(3, "t55-s1", "Causation", "Railways like the one Kemble describes most directly led to which economic effect?",
          ["Lower costs for moving coal, raw materials, and goods", "The end of the cotton trade between Liverpool and Manchester", "A fall in demand for coal as engines grew more efficient", "The replacement of steam by electric power in the 1830s"],
          ["Correct. The Liverpool and Manchester line linked a port with the cotton mills and cut transport costs, which helped industry grow.",
            "The line was built to serve that trade, not to end it.",
            "Locomotives burned coal, so railways raised the demand for it.",
            "Electric power came into wide use only late in the 1800s."], "easy"),
        M(4, "t55-s1", "Sourcing and situation", "A historian should consider which limitation of this source for studying the effects of railways?",
          ["It records one exciting ride, not the railway's lasting effects.", "It comes from a traveler who never actually rode on the new line.", "It was written decades after railways had gone out of use.", "It is a government report made up mostly of freight statistics."],
          ["Correct. It shows the wonder of a new technology before the line opened but not, for example, its effects on workers or trade.",
            "Kemble rode on the railway herself, with its engineer.",
            "She wrote the letter in 1830, as railways began.",
            "It is a personal letter, not a report."], "moderate"),
        // ===== Set 2: Telegraph cables (map) =====
        M(5, "t55-s2", "Developments and processes", "The map best illustrates which development of the industrial age?",
          ["A communication network linking Britain with Asia and Australia", "Railways across Africa carrying raw materials to the coast", "Sailing routes that followed the Indian Ocean monsoon winds", "Overland Silk Road caravan routes between China and Europe"],
          ["Correct. The map traces telegraph cables from Porthcurno in Britain to Bombay, Singapore, Hong Kong, and Australia, opened between 1870 and 1872, so a message that took weeks by ship could arrive in hours.",
            "The lines on the map are telegraph cables and land lines, mostly under the sea, and none crosses Africa.",
            "The map shows wires laid on the sea floor, not sailing routes.",
            "The map's lines run by sea from Britain around Europe and across the Indian Ocean, not overland through Central Asia."], "easy"),
        M(6, "t55-s2", "Contextualization", "The route of the cable from Suez down the Red Sea to Aden and Bombay followed the same path as which other development of 1869?",
          ["The opening of the Suez Canal through Egypt", "The first railway across the United States", "The opening of the Trans-Siberian Railway", "The founding of the Indian National Congress"],
          ["Correct. The canal opened in 1869, the year before this cable; both made the Red Sea route through Egypt the main link between Britain and India.",
            "The American transcontinental railway was also finished in 1869, but it is far from the route on the map.",
            "The Trans-Siberian Railway crossed Russia, far from the Red Sea, and was begun only in 1891.",
            "The Indian National Congress was founded in 1885, and it was not a route between Britain and India."], "difficult"),
        M(7, "t55-s2", "Claims and evidence in sources", "Many of the places where the cable came ashore between Britain and Bombay, such as Gibraltar, Malta, and Aden, had which feature in common?",
          ["They were British-held ports on the route to India.", "They were capitals of kingdoms that sold cable landing rights.", "They were the empire's main cotton-growing regions.", "They were inland cities reached only by railway lines."],
          ["Correct. Britain held Gibraltar from 1713, Malta from 1800, and Aden from 1839, so its cables could touch land in British hands on the way to India.",
            "Gibraltar, Malta, and Aden were British possessions, not independent kingdoms.",
            "These were small naval and coaling ports; cotton for British mills came mainly from the United States, India, and Egypt.",
            "The map shows each of them on the coast, where cables came ashore."], "difficult"),
        M(8, "t55-s2", "Continuity and change", "Compared with the period before 1870, the links shown on the map most likely changed the British Empire in which way?",
          ["London could exchange messages with Bombay in hours, not weeks.", "Goods could travel from Britain to India by wire instead of ship.", "Britain no longer needed a navy to guard its routes to Asia.", "India and Australia gained control of their own foreign policy."],
          ["Correct. Before the cables, a letter to India went by ship and took weeks, and the older overland telegraph through the Ottoman Empire and Persia was slow and unreliable; the telegraph let governments direct colonial officials and let traders follow markets almost at once.",
            "The telegraph carried messages, not goods; cargo still went by ship.",
            "Britain kept and expanded its navy, which protected both shipping and the cable stations.",
            "Faster messages tightened London's control; they did not give these colonies their own foreign policy."], "moderate"),
        // ===== SAQ: Railways in British India =====
        Q("a", "Identify ONE way, described in the passage, that railways in India served British imperial interests.",
          "The response names one way from the passage.",
          ["They carried raw cotton, wheat, and other goods to the ports for export.", "They moved soldiers quickly, especially after the revolt of 1857.", "British investors received a guaranteed profit paid from Indian taxes."],
          ["\"Indians rode the trains.\" This shows how Indians used them, not imperial interests.", "\"The first train ran in 1853.\" This is a fact from the passage but not an imperial interest.", "\"The railways were built to help Indian factories compete with Britain.\" The passage does not say this."],
          "The passage says lines were planned to carry raw cotton and wheat to the ports, which supplied British mills and markets with raw materials from India.",
          "Railways were useful."),
        Q("b", "Explain ONE way Indians used or responded to the railways in a way the British did not intend.",
          "The response explains a specific use or response by Indians and why it was unintended.",
          ["Indian nationalists traveled by train to meet and organize across regions, which helped build a movement against British rule.", "Cheap third-class tickets let pilgrims and migrant workers travel long distances, mixing people from different regions.", "Nationalists such as Dadabhai Naoroji pointed to the railway guarantees as part of a drain of wealth from India to Britain."],
          ["\"Indians liked the trains.\" This is vague and explains nothing.", "\"Indians built the railways to carry cotton to Britain.\" This repeats the British purpose.", "\"Indians banned the railways.\" This is false."],
          "Indian nationalists used the trains the British had built to carry goods and soldiers. Leaders from different provinces could travel to meetings of the Indian National Congress, founded in 1885, which helped them build a movement that reached across the whole country.",
          "Indians used trains."),
        Q("c", "Explain ONE way a technology of the industrial age, other than the railway, helped European states expand their power in Asia or Africa in the period 1750 to 1900.",
          "The response names a specific technology and explains how it helped European expansion.",
          ["Steamships could travel up rivers and keep schedules regardless of wind, which helped Europeans move troops and goods into the interior of Africa and Asia.", "The telegraph let colonial governments send orders and news quickly between London and India, tightening control over distant colonies.", "Breech-loading rifles and machine guns such as the Maxim gun gave European armies a large advantage in battles against African and Asian forces."],
          ["\"Railways helped Europeans.\" The prompt asks for a technology other than the railway.", "\"Europeans had technology.\" This names no specific technology.", "\"The printing press let Europeans conquer India in 1900.\" This does not explain a link and is inaccurate."],
          "The telegraph allowed messages to travel between Britain and India in hours instead of weeks after cables were laid in the 1860s and 1870s. Officials in London could direct colonial governments and send troops quickly, which made it easier to control a large empire.",
          "Technology helped Europe."),
      ] },
  ],
};
