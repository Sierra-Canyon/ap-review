// AP World History: Modern, Semester 1 Final, Practice Final A: DBQ (Unit 3, c. 1450 to c. 1750).
// Every quoted document was fetched and matched against the page named in its cite.

export const sets = {
  "fa-dbq": {
    id: "fa-dbq", name: "Rulers and Religious Minorities, c. 1450 to c. 1750", intro: "Use the documents below to answer the question that follows.",
    sources: [
      { title: "Document 1", blocks: [
        { p: `The way to the Holy Land lies open to you through turkey. Is it not better for you to live under Moselems than under Christians? Here every man may dwell at peace under his own vine and fig-tree. ... Here you are allowed to wear the most precious garments.` },
        { cite: "Isaac Zarfati, a rabbi who had moved from Germany to the Ottoman Empire, letter to the Jews of Swabia, the Rhineland, Styria, Moravia, and Hungary, usually dated c. 1454, soon after the Ottoman conquest of Constantinople (some scholars date it later), translated in Franz Kobler, ed., Letters of Jews Through the Ages, vol. 1 (1952), pp. 283 to 285, as posted on a University of Maryland course page. Spelling as in the translation.", url: "https://faculty.history.umd.edu/BCooperman/EarlyMod/Zarfati(1454).htm", kind: "primary" },
      ] },
      { title: "Document 2", blocks: [
        { p: `... to subvert and to steal faithful Christians from our holy Catholic faith and to separate them from it, and to draw them to themselves and subvert them to their own wicked belief and conviction ...` },
        { p: `... by which we order all Jews and Jewesses of whatever age they may be, ... that by the end of the month of July next of the present year, they depart from all of these our said realms and lordships ... they incur the penalty of death and the confiscation of all their possessions by our Chamber of Finance` },
        { cite: "Ferdinand and Isabella, King and Queen of Aragon and Castile, Edict of the Expulsion of the Jews (the Alhambra Decree), Granada, March 31, 1492, paragraphs 2 and 4, translated by Edward Peters, as published by the Center for Online Judaic Studies. The first paragraph describes what the monarchs said the Jews of their kingdoms were trying to do.", url: "https://cojs.org/Edict_of_the_Expulsion_of_the_Jews_from_Spain-_1492/", kind: "primary" },
      ] },
      { title: "Document 3", blocks: [
        { p: `VI. And in order to leave no occasion for troubles or differences between our subjects, we have permitted, and herewith permit, those of the said religion called Reformed [Protestant] to live and abide in all the cities and places of this our kingdom and countries of our sway, without being annoyed, molested, or compelled to do anything in the matter of religion contrary to their consciences, . . . upon conditions that they comport themselves in other respects according to that which is contained in this our present edict.` },
        { p: `XIV. It is forbidden as well to perform any function of the said religion on our court or retinue, or in our lands and territories beyond the mountains, or in our city of Paris, or within five leagues of the said city.` },
        { cite: "Henry IV, King of France, the Edict of Nantes, April 1598, Articles VI and XIV, in James Harvey Robinson, ed., Readings in European History, vol. 2 (Boston: Ginn, 1906), pp. 183 to 185, as published by Macmillan Learning. Henry IV had been a Protestant leader before he became a Catholic in 1593.", url: "https://digfir-published.macmillanusa.com/mckaywest11e/mckaywest11e_ch15_55.html", kind: "primary" },
      ] },
      { title: "Document 4", blocks: [
        { p: `[Jizyah] refers to what is taken from the Dhimmis, according to [what is stated in] al-Nihayah. ... it is imposed on the People of the Book (whether they are Arab, non-Arab, or Majians) ... no jizya is imposed upon their women, children, ill persons or the blind` },
        { cite: "Al-Fatawa al-Alamgiriyya, a collection of Islamic legal rulings compiled by Muslim scholars at the order of the Mughal emperor Aurangzeb (ruled 1658 to 1707) and completed in the 1670s, section on the jizya, translated by Anver Emon, as published by the UCLA Center for India and South Asia. Brackets are in the translation. Dhimmis: protected non-Muslim subjects of a Muslim ruler. Majians: Zoroastrians.", url: "https://southasia.ucla.edu/history-politics/mughals-and-medieval/aurangzeb/aurangzebs-fatwa-jizya", kind: "primary" },
      ] },
      { title: "Document 5", blocks: [
        { p: `And as in our residence of Moscow, the free exercise of religion of all other sects, although not agreeing with our church, is already allowed, so shall this be hereby confirmed anew in such wise that we, by the power granted to us by the Almighty, shall exercise no compulsion over the consciences of men, and shall gladly allow every Christian to care for his own salvation at his own risk.` },
        { cite: "Peter I (Peter the Great), Tsar of Russia, Decree on the Invitation to Foreigners, 1702, a decree inviting skilled foreigners to settle and serve in Russia, from L. Jay Oliva, ed., Peter the Great (Prentice-Hall, 1970), p. 44, as published in Oxford University Press document resources. The church of the tsar was the Russian Orthodox Church.", url: "https://learninglink.oup.com/access/content/von-sivers-3e-dashboard-resources/document-peter-the-great-decree-on-the-invitation-to-foreigners-1702", kind: "primary" },
      ] },
      { title: "Document 6", blocks: [
        { p: `The spring and autumn worship of Confucius, together with the worship of ancestors, is not allowed among Catholic converts. It is not allowed even though the converts appear in the ritual as bystanders, because to be a bystander in this ritual ...` },
        { cite: "Pope Clement XI, decree on Chinese rites, 1715, item II, sent to Catholic missionaries and converts in China, translated in Dan J. Li, China in Transition, 1517 to 1911 (New York: Van Nostrand Reinhold, 1969), pp. 22 to 24, as published in the Internet Modern History Sourcebook, Fordham University.", url: "https://sourcebooks.web.fordham.edu/mod/1715chineserites.asp", kind: "primary" },
      ] },
      { title: "Document 7", blocks: [
        { p: `Reading this proclamation, I have concluded that the Westerners are petty indeed. ... I have never seen a document which contains so much nonsense. From now on, Westerners should not be allowed to preach in China, to avoid further trouble.` },
        { cite: "The Kangxi Emperor of the Qing dynasty (ruled 1661 to 1722), comment written on a copy of Pope Clement XI's decree on Chinese rites, 1721, translated in Dan J. Li, China in Transition, 1517 to 1911 (New York: Van Nostrand Reinhold, 1969), p. 22, as published in the Internet Modern History Sourcebook, Fordham University.", url: "https://sourcebooks.web.fordham.edu/mod/1715chineserites.asp", kind: "primary" },
      ] },
    ],
  },
};

const rubricRow = (name, max, levels) => ({ name, max, levels });

export const items = [
  {
    id: "fa-dbq1", skill: "u3", type: "essay", kind: "dbq", set: "fa-dbq", topic: "3.2", reasoning: "Comparison",
    prompt: "Evaluate the extent to which rulers of states tolerated religious minorities in the period c. 1450 to c. 1750.",
    rows: [
      rubricRow("Thesis/Claim", 1, [
        "0 points: Restates the prompt, gives only a general statement, or does not say how far rulers tolerated religious minorities.",
        "1 point: Gives a historically defensible claim that sets up a line of reasoning, for example that many rulers tolerated minorities when toleration brought taxes, skilled subjects, or peace, but limited or ended that toleration when a minority seemed to threaten the ruler's faith or authority.",
      ]),
      rubricRow("Contextualization", 1, [
        "0 points: Does not describe a broader historical context, or only names the topic.",
        "1 point: Describes a broader context for the prompt, such as the growth of large land-based empires that ruled peoples of many faiths, the Protestant Reformation and the wars of religion in Europe, the Sunni and Shi'a rivalry between the Ottomans and Safavids, or the arrival of Catholic missionaries in Asia.",
      ]),
      rubricRow("Evidence", 3, [
        "0 points: Does not use the documents, or only names them without using their content.",
        "1 point: Uses the content of at least three documents to address the prompt.",
        "2 points: Uses the content of at least four documents to support an argument about how far rulers tolerated religious minorities.",
        "3 points: Supports the argument with at least four documents and also gives one specific piece of outside evidence, such as Akbar's end of the jizya in 1564, the Ottoman millet system, Aurangzeb's return of the jizya in 1679, or Louis XIV's revocation of the Edict of Nantes in 1685.",
      ]),
      rubricRow("Analysis and Reasoning", 2, [
        "0 points: Does not explain point of view, purpose, situation, or audience, and shows no complexity.",
        "1 point: For at least two documents, explains how point of view, purpose, historical situation, or audience is relevant to an argument, for example that Zarfati wanted German Jews to move to Ottoman lands, so he stressed Ottoman freedom, or that Peter promised religious freedom because he wanted skilled foreigners to come to Russia.",
        "2 points: Shows a complex understanding by qualifying or modifying the argument, for example by showing that toleration was usually a grant from the ruler that came with limits and could be taken back, or by explaining why rulers in different regions made different choices.",
      ]),
    ],
    docs: [
      "Document 1 (Zarfati, Ottoman Empire, c. 1454): a rabbi who moved to Ottoman lands tells German Jews they can live in peace and dress as they like there. Use it for Ottoman toleration of Jews as protected subjects, and for point of view and purpose, since he wanted to persuade Jews to move and contrasted Ottoman rule with Christian rule.",
      "Document 2 (Ferdinand and Isabella, Spain, 1492): the monarchs say Jews were drawing Christians away from the Catholic faith and order all Jews to leave by the end of July on pain of death. Use it for intolerance tied to building a united Catholic kingdom after the conquest of Granada, and for purpose, since the decree justifies itself as a defense of the faith.",
      "Document 3 (Henry IV, France, 1598): the king permits Protestants to live anywhere in France without being forced in matters of conscience, but forbids their worship at court and in and near Paris. Use it for limited toleration granted to end the French Wars of Religion, and for the point that the edict protected the king's peace while keeping Catholicism as the faith of the court and capital.",
      "Document 4 (Fatawa-i Alamgiri, Mughal Empire, 1670s): a legal collection made for Aurangzeb defines the jizya as a tax on protected non-Muslims and exempts women, children, the ill, and the blind. Use it for toleration inside Islamic law, where non-Muslims kept their faith but paid a tax that marked their lower status, and for change from Akbar's policy.",
      "Document 5 (Peter the Great, Russia, 1702): the tsar promises free exercise of religion and no compulsion of conscience to Christians of other churches who come to Russia. Use it for toleration as a tool of state building, and for purpose, since the decree was written to attract skilled foreigners, and for its limit to Christians.",
      "Document 6 (Pope Clement XI, 1715): the pope forbids Chinese Catholic converts to take part in the rites for Confucius and ancestors, even as bystanders. Use it to explain why the Qing view of Christianity changed, since the decree asked Chinese subjects to break with rituals the state treated as duties.",
      "Document 7 (Kangxi Emperor, Qing China, 1721): the emperor calls the pope's decree nonsense and bans Westerners from preaching in China. Use it for toleration that depended on loyalty to the ruler and to Confucian order, and for change, since Kangxi had allowed Christian preaching in his edict of 1692.",
    ],
    evidence: [
      "Akbar ended the jizya in 1564, married Hindu Rajput princesses, gave high posts to Hindus, and promoted sulh-i kul, or peace with all.",
      "Aurangzeb brought back the jizya in 1679 and destroyed some Hindu temples, which helped set off Rajput and Maratha revolts.",
      "Under the Ottoman millet system, Orthodox Christians, Armenians, and Jews ran their own religious and legal affairs and paid the jizya.",
      "Sultan Bayezid II welcomed Jews expelled from Spain after 1492, and many settled in Istanbul and Salonica.",
      "The Ottoman devshirme took Christian boys from the Balkans, converted them to Islam, and trained them as Janissaries and officials.",
      "Shah Ismail I made Twelver Shi'ism the official religion of the Safavid state after 1501 and pressed Sunnis to convert.",
      "The Spanish Inquisition, set up in 1478, investigated converts suspected of secretly practicing Judaism or Islam, and Spain expelled the Moriscos from 1609 to 1614.",
      "The Peace of Augsburg (1555) let each German prince choose Lutheranism or Catholicism for his lands.",
      "Louis XIV revoked the Edict of Nantes in 1685, and many Huguenots fled to England, the Netherlands, and Prussia.",
      "The Kangxi Emperor issued an edict of toleration in 1692 that allowed Christian churches and preaching in China.",
      "The Tokugawa shogunate banned Christianity in 1614 and crushed the Shimabara Rebellion in 1637 and 1638.",
    ],
    model: "Thesis: In the period c. 1450 to c. 1750, many rulers tolerated religious minorities when toleration brought taxes, skilled subjects, or peace, but this toleration was a grant from the ruler with clear limits, and rulers narrowed or ended it when a minority seemed to threaten the ruler's faith or authority. Outline: (1) Context: large land-based empires such as the Ottoman, Mughal, Qing, and Russian states ruled people of many faiths, while the Reformation split Christian Europe and set off wars of religion. (2) Toleration with benefits: Document 1 shows Jews welcomed in Ottoman lands, and Document 5 shows Peter the Great promising freedom of conscience to foreign Christians. Sourcing: Zarfati wanted German Jews to move, so he stressed the good side of Ottoman rule, and Peter wanted skilled foreigners, so his promise served his plans to modernize Russia. Outside evidence: Akbar ended the jizya in 1564 to win the loyalty of Hindu subjects. (3) Limited toleration: Document 3 lets French Protestants live freely but bans their worship at court and in Paris, and Document 4 shows that Mughal law protected non-Muslims while taxing them. (4) Intolerance when rulers felt threatened: Document 2 shows Spain expelling Jews in the name of Catholic unity, and Documents 6 and 7 show the Kangxi Emperor banning Christian preaching after the pope ordered Chinese converts to give up rites for Confucius and ancestors. Purpose: the Alhambra Decree justifies the expulsion as a defense of the faith. (5) Complexity: toleration could be taken back, as when Aurangzeb restored the jizya in 1679 and Louis XIV revoked the Edict of Nantes in 1685, which shows that toleration depended on the needs of the ruler more than on a principle of religious freedom.",
  },
];
