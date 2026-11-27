// AP U.S. History, Unit 4 topic quiz 4.10: The Second Great Awakening.
const PRACTICE = { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" };
const mcq = (id, set, topic, difficulty, reasoning, question, choices, why) => ({ id, skill: "u4", type: "mcq", set, topic, difficulty, ...(reasoning ? { reasoning } : {}), question, choices, why, answer: 0 });
const saq = (id, set, part, topic, lead, parts) => parts.map((p, i) => ({ id: id + "abc"[i], skill: "u4", type: "fr", set, part, sub: "abc"[i], topic, lead, ...p }));

export const sets = {
  "t410-s1": {
    id: "t410-s1", name: "Barton W. Stone on the falling exercise", intro: "Use the excerpt below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "The falling exercise was very common among all classes, the saints and sinners of every age and of every grace, from the philosopher to the clown. The subject of this exercise would, generally, with a piercing scream, fall like a log on the floor, earth, or mud, and appear as dead. Of thousands of similar cases, I will mention one. At a meeting, two gay young ladies, sisters, were standing together attending to the exercises and preaching at the time. Instantly they both fell, with a shriek of distress, and lay for more than an hour apparently in a lifeless state." },
      { cite: "Barton W. Stone, A Short History of the Life of Barton W. Stone, Written by Himself, Cincinnati, 1847.", url: "https://webfiles.acu.edu/departments/Library/HR/restmov_nov11/www.mun.ca/rels/restmov/texts/bstone/barton.html", kind: "primary" },
    ] }],
  },
  "t410-s2": {
    id: "t410-s2", name: "Revivals and reform in western New York", intro: "Use the passage below to answer the questions that follow.",
    sources: [{ title: "Source", blocks: [
      { p: "Historians often link the Second Great Awakening to the rise of reform movements in the North. Revivals led by ministers such as Charles Grandison Finney in western New York in the 1820s and 1830s taught that sin was a choice and that converts should work to perfect themselves and their society. Along the Erie Canal, where markets and migration were changing family and community life, women made up a majority of converts. Many of them joined temperance, antislavery, and moral reform societies, which gave them a public role even though they could not vote. The region became known as the Burned-over District because revival fires swept through it again and again." },
      PRACTICE,
    ] }],
  },
  "t410-s3": {
    id: "t410-s3", name: "Tocqueville on religion in America, 1835", intro: "Use the excerpt below to answer all parts of the question that follows.",
    sources: [{ title: "Source", blocks: [
      { p: "Religion in America takes no direct part in the government of society, but it must nevertheless be regarded as the foremost of the political institutions of that country ... The sects which exist in the United States are innumerable. They all differ in respect to the worship which is due from man to his Creator; but they all agree in respect to the duties which are due from man to man. Each sect adores the Deity in its own peculiar manner; but all the sects preach the same moral law in the name of God." },
      { cite: "Alexis de Tocqueville, Democracy in America, Volume 1, chapter 17 (1835), translated by Henry Reeve. Wikisource.", url: "https://en.wikisource.org/wiki/Democracy_in_America_(Reeve)/Chapter_17", kind: "primary" },
    ] }],
  },
};

export default {
  forms: [
    { id: "t410", name: "Topic 4.10 Quiz: The Second Great Awakening", group: "Unit 4: 1800 to 1848",
      items: [
        mcq("t410-m01", "t410-s1", "4.10", "easy", null,
          "The scene described most likely took place at which kind of event?",
          ["A frontier camp meeting during the Second Great Awakening", "A town meeting in colonial Massachusetts", "A Quaker meeting in Pennsylvania in the 1680s", "A Transcendentalist lecture in Concord, Massachusetts, in the 1840s"],
          ["Correct. Stone describes the emotional responses at camp meetings, such as the Cane Ridge revival in Kentucky in 1801, that marked the Second Great Awakening.", "A colonial town meeting was a political gathering, and the excerpt describes a religious revival.", "Quaker meetings stressed silent waiting, not screams and falling to the ground, and the 1680s are too early.", "Transcendentalist lectures were intellectual gatherings of the 1830s and 1840s, not mass revivals."]),
        mcq("t410-m02", "t410-s1", "4.10", "moderate", "Causation",
          "Which condition on the early 1800s frontier most helped camp meetings draw thousands of people?",
          ["Settlers lived far from established churches and welcomed traveling preachers", "State governments required families to attend a single established church", "Railroads carried worshipers to large revival grounds in a few hours", "Catholic bishops organized the meetings to win Protestant converts"],
          ["Correct. On the frontier there were few settled ministers and churches, so large outdoor meetings with circuit riders and itinerant preachers filled a need and gave isolated families a social gathering.", "By the early 1800s most states had ended or were ending tax support for established churches, and none required attendance.", "Railroads were not yet built in most frontier regions and did not carry revival crowds in the early 1800s.", "Revival meetings were organized by Protestant groups such as Methodists, Baptists, and Presbyterians."]),
        mcq("t410-m03", "t410-s1", "4.10", "moderate", null,
          "Stone's statement that the falling exercise affected \"all classes\" most directly reflects which feature of the revivals?",
          ["An emotional, personal religion open to people of every rank", "A reliance on educated clergy and formal church ritual", "A strict belief that God had chosen the saved before birth", "A rule that men and women should worship apart"],
          ["Correct. Revival preaching appealed to feelings and stressed personal conversion, which drew rich and poor, learned and unschooled, in the same meetings.", "Revivals often relied on traveling preachers with little formal training and downplayed formal ritual.", "Revival leaders stressed that individuals could choose salvation, a break from strict predestination.", "Camp meetings generally brought men and women together, as the excerpt's mixed gathering shows."]),
        mcq("t410-m04", "t410-s1", "4.10", "difficult", "Comparison",
          "Compared with the First Great Awakening of the 1730s and 1740s, the Second Great Awakening more strongly stressed that",
          ["individuals could choose salvation by their own efforts", "God had chosen the saved before they were born", "religion should be guided by reason instead of emotion", "Anglican bishops should lead the revivals"],
          ["Correct. Leaders of the Second Great Awakening, such as Finney, preached that people had free will and could choose to be saved, which moved away from strict Calvinist predestination.", "Predestination was a central Calvinist teaching of the earlier Awakening and of many colonial ministers.", "Deists and Enlightenment thinkers stressed reason, while the Second Great Awakening stressed feeling and conversion.", "Anglican bishops did not lead either Awakening, and the revivals gained strength among Baptists and Methodists."]),
        mcq("t410-m05", "t410-s2", "4.10", "easy", null,
          "Which statement best summarizes the passage?",
          ["Revivals taught that people could choose salvation and join reforms", "Revivals declined as markets and canals led people away from religious life", "Revivals strengthened state governments by teaching obedience to public officials", "Revivals appealed mostly to wealthy men who held high public offices"],
          ["Correct. The passage says revivals taught that sin was a choice and that converts should perfect themselves and society, and many joined reform societies.", "The passage says revivals swept through the canal region, so religion grew in an area of market change.", "The passage links revivals to reform societies and does not say they taught obedience to officials.", "The passage says women made up a majority of converts, and it does not describe wealthy officeholders."]),
        mcq("t410-m06", "t410-s2", "4.10", "moderate", "Causation",
          "Which factor does the passage suggest helped make western New York a center of revivals?",
          ["Rapid change from canals, markets, and migration", "Strong state support for a single church", "A decline in farming and a move to the cities", "Fear of invasion after the War of 1812"],
          ["Correct. The passage says markets and migration along the Erie Canal were changing family and community life in the region.", "The passage says nothing about a state-supported church, and New York did not have one.", "The passage does not say farming declined, and the region's growth came with new farm markets and towns.", "The passage does not connect the revivals to the War of 1812."]),
        mcq("t410-m07", "t410-s2", "4.10", "moderate", null,
          "Which development best illustrates the public role for women described in the passage?",
          ["The Grimké sisters speaking and writing against slavery in the 1830s", "Abigail Adams urging her husband John Adams to remember the ladies in 1776", "The ratification of the Nineteenth Amendment in 1920", "The founding of Mount Holyoke by Mary Lyon in 1837"],
          ["Correct. The Grimké sisters, raised in a slaveholding South Carolina family and drawn into the antislavery movement through religious conviction, spoke to public audiences in the 1830s, which was unusual for women.", "Abigail Adams's letter of 1776 came long before the Second Great Awakening and was a private appeal.", "The Nineteenth Amendment gave women the vote in 1920 and is outside the period.", "Mount Holyoke was an educational institution for women and not an example of women joining reform societies."]),
        mcq("t410-m08", "t410-s2", "4.10", "moderate", null,
          "The nickname \"Burned-over District\" for western New York refers to",
          ["the repeated waves of revival that swept through the region", "the fires set during the Anti-Rent riots against landlords", "the destruction of Native villages during the Revolution", "the damage done by factory fires in Rochester and Buffalo"],
          ["Correct. The phrase described a region where revivals had passed so often that it seemed to have no one left to convert, and it became a center of reform and new religious movements.", "The Anti-Rent disturbances occurred in the Hudson Valley in the 1840s and are not the source of the nickname.", "The Sullivan campaign burned Iroquois towns in 1779, but the nickname refers to the later revivals.", "The nickname is not about factory fires, and the revival fires in the phrase are figurative."]),
        ...saq("t410-q1", "t410-s3", "SAQ 1", "4.10", "Use the excerpt below to answer all parts of the question that follows.", [
          { prompt: "Describe ONE point Tocqueville makes about religion in the United States.",
            earns: "Describes a point from the excerpt: religion is the foremost political institution without taking a direct role in government, there are many sects, or the sects share one moral law.",
            yes: ["Tocqueville says religion takes no direct part in government but is the foremost of the country's political institutions.", "Tocqueville says the United States has innumerable sects that differ in worship but agree on duties to others."],
            no: ["Tocqueville visited America (not a point about religion).", "Tocqueville says Americans were Protestant (not stated in the excerpt)."],
            example: "Tocqueville says that although religion does not take part in governing, it is the foremost political institution because all the many sects teach the same moral law.",
            notExample: "Tocqueville wrote about religion." },
          { prompt: "Explain ONE development in American religion between 1800 and 1848 that helps account for the many sects Tocqueville describes.",
            earns: "Names a specific development, such as disestablishment or revivalism, and explains how it produced a variety of denominations.",
            yes: ["States ended tax support for established churches, the last being Massachusetts in 1833, so churches competed for members and many denominations grew.", "Second Great Awakening revivals created new denominations and gave Baptists and Methodists large followings because they stressed personal conversion.", "New religious groups, such as the Shakers, Mormons, and Millerites, arose in the burned-over region as people searched for religious meaning."],
            no: ["Many people immigrated (too general without a link to sects).", "The First Great Awakening split congregations (before 1800)."],
            example: "The Second Great Awakening spread Baptist and Methodist churches on the frontier and led to new groups such as the Mormons. Because the government did not support any church, these groups competed for members, which produced the many sects Tocqueville describes.",
            notExample: "There were many religions in America." },
          { prompt: "Explain ONE way that religious revivalism in the period between 1800 and 1848 influenced reform movements, a point not stated in the excerpt.",
            earns: "Explains a specific link between revival beliefs and a reform movement such as temperance, abolition, or women's rights.",
            yes: ["Revivals taught that people could choose to reject sin, which led many converts to join temperance societies and give up alcohol.", "Evangelical ministers such as Finney urged converts to oppose slavery as a sin, which strengthened the abolitionist movement.", "Women active in church groups moved into moral reform and antislavery work, which led some of them toward women's rights."],
            no: ["Religion influenced many people (too general).", "Reformers wanted to change society (no link to revivalism)."],
            example: "Revival preachers taught that sin was a choice and that converts must act against it. Many converts therefore joined temperance societies, which tried to end drunkenness, so revivalism fed the temperance movement.",
            notExample: "People who were religious wanted to help others." },
        ]),
      ] },
  ],
};
