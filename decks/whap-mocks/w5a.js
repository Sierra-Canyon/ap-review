// AP World History: Modern, Unit 5 Assessment (form w5a), Unit 5: Revolutions, c. 1750 to c. 1900
// Sources: every stimulus this form uses, keyed by id.
import { bars } from "../../plot.js";

// Bairoch's estimates of each country's share of world manufacturing output (percent), for the chart in set 3
const mfg = {
  years: ["1750", "1800", "1860", "1880", "1900"],
  places: ["China", "South Asia", "Britain", "France", "Germany", "Russia", "United States", "Japan"],
  shares: [[32.8, 33.3, 19.7, 12.5, 6.2], [24.5, 19.7, 8.6, 2.8, 1.7], [1.9, 4.3, 19.9, 22.9, 18.5], [4.0, 4.2, 7.9, 7.8, 6.8],
    [2.9, 3.5, 4.9, 8.5, 13.2], [5.0, 5.6, 7.0, 7.6, 8.8], [0.1, 0.8, 7.2, 14.7, 23.6], [3.8, 3.5, 2.6, 2.4, 2.4]],
};

export const sets = {
  "w5a-s1": {
    id: "w5a-s1", name: "Paine on the origin of government", intro: "Use the source below to answer the questions that follow.",
    sources: [
      { title: "Source", blocks: [
        { p: "Man did not enter into society to become worse than he was before, nor to have fewer rights than he had before, but to have those rights better secured. His natural rights are the foundation of all his civil rights. ..." },
        { p: "It has been thought a considerable advance towards establishing the principles of Freedom to say that Government is a compact between those who govern and those who are governed; but this cannot be true, because it is putting the effect before the cause; for as man must have existed before governments existed, there necessarily was a time when governments did not exist, and consequently there could originally exist no governors to form such a compact with." },
        { p: "The fact therefore must be that the individuals themselves, each in his own personal and sovereign right, entered into a compact with each other to produce a government: and this is the only mode in which governments have a right to arise, and the only principle on which they have a right to exist." },
        { cite: "Thomas Paine, English-born writer who had supported the American Revolution, Rights of Man, Part I, 1791. Text from The Writings of Thomas Paine, vol. 2, edited by Moncure Daniel Conway (1894 to 1896), Project Gutenberg eBook #3742.", url: "https://www.gutenberg.org/cache/epub/3742/pg3742-images.html", kind: "primary" },
      ] },
    ],
  },
  "w5a-s2": {
    id: "w5a-s2", name: "Mazzini on the peoples of Europe", intro: "Use the source below to answer the questions that follow.",
    sources: [
      { title: "Source", blocks: [
        { p: "It was not for a material interest that the people of Vienna fought in 1848; in weakening the empire they could only lose power. It was not for an increase of wealth that the people of Lombardy fought in the same year; ... They struggled, they still struggle, as do Poland, Germany, and Hungary, for country and liberty; for a word inscribed upon a banner, proclaiming to the world that they also live, think, love, and labour for the benefit of all. They speak the same language, they bear about them the impress of consanguinity, they kneel beside the same tombs, they glory in the same tradition; and they demand to associate freely, without obstacles, without foreign domination, in order to elaborate and express their idea; to contribute their stone also to the great pyramid of history." },
        { cite: "Giuseppe Mazzini, Italian nationalist, \"Europe: Its Condition and Prospects,\" 1852, in Essays: Selected from the Writings, Literary, Political, and Religious, of Joseph Mazzini, edited by William Clark (London: Walter Scott, 1880), translator not named by the source. As excerpted in the Internet Modern History Sourcebook, Fordham University.", url: "https://sourcebooks.web.fordham.edu/mod/1852mazzini.asp", kind: "primary" },
      ] },
    ],
  },
  "w5a-s3": {
    id: "w5a-s3", name: "Shares of world manufacturing, 1750 to 1900", intro: "Use the charts and table below to answer the questions that follow.", label: "Chart",
    sources: [
      { title: "Chart", blocks: [
        { svg: bars({ labels: mfg.places, values: mfg.shares.map((r) => r[0]), y: [0, 35], step: 5, yname: "Percent of world output", fmt: (v) => v.toFixed(1), width: 600, height: 300,
          alt: "Bar chart of estimated shares of world manufacturing output in 1750, in percent: " + mfg.places.map((c, i) => `${c}, ${mfg.shares[i][0].toFixed(1)}`).join("; ") + "." }),
          caption: "Estimated share of the world's manufacturing output, 1750 (percent)" },
        { svg: bars({ labels: mfg.places, values: mfg.shares.map((r) => r[4]), y: [0, 35], step: 5, yname: "Percent of world output", fmt: (v) => v.toFixed(1), width: 600, height: 300,
          alt: "Bar chart of estimated shares of world manufacturing output in 1900, in percent: " + mfg.places.map((c, i) => `${c}, ${mfg.shares[i][4].toFixed(1)}`).join("; ") + "." }),
          caption: "Estimated share of the world's manufacturing output, 1900 (percent)" },
        { table: { head: ["Country or region", ...mfg.years], rows: mfg.places.map((c, i) => [c, ...mfg.shares[i].map((v) => v.toFixed(1))]) } },
        { cite: "Paul Bairoch, \"International Industrialization Levels from 1750 to 1980,\" Journal of European Economic History 11 (1982), as reprinted in Paul Kennedy, The Rise and Fall of the Great Powers (1987), table 6, and in Robert W. Strayer, Ways of the World, \"Snapshot: The Industrial Revolution and the Global Divide.\" Estimates; Britain is the United Kingdom, and South Asia is present-day India, Pakistan, and Bangladesh.", url: "https://digfir-published.macmillanusa.com/strayersources3ehs/asset/snapshot/snapshot_the_industrial_revolution_and_the_global_divide.html", kind: "data" },
      ] },
    ],
  },
  "w5a-s4": {
    id: "w5a-s4", name: "Hamilton's Report on Manufactures", intro: "Use the source below to answer the questions that follow.",
    sources: [
      { title: "Source", blocks: [
        { p: "But the greatest obstacle of all to the successful prosecution of a new branch of industry in a country, in which it was before unknown, consists ... in the bounties premiums and other aids which are granted, in a variety of cases, by the nations, in which the establishments to be imitated are previously introduced. It is well known ... that certain nations grant bounties on the exportation of particular commodities, to enable their own workmen to undersell and supplant all competitors, in the countries to which those commodities are sent. Hence the undertakers of a new manufacture have to contend not only with the natural disadvantages of a new undertaking, but with the gratuities and remunerations which other governments bestow. To be enabled to contend with success, it is evident, that the interference and aid of their own government are indispensible." },
        { cite: "Alexander Hamilton, United States Secretary of the Treasury, Report on the Subject of Manufactures, communicated to the House of Representatives, December 5, 1791. Text from Founders Online, National Archives.", url: "https://founders.archives.gov/documents/Hamilton/01-10-02-0001-0007", kind: "primary" },
      ] },
    ],
  },
  "w5a-s5": {
    id: "w5a-s5", name: "The Chartists' National Petition", intro: "Use the two sources below to answer the questions that follow.",
    sources: [
      { title: "Source 1", blocks: [
        { p: "We tell your Honourable House that the capital of the master must no longer be deprived of its due reward; that the laws which make food dear, and those which by making money scarce, make labour cheap, must be abolished; that taxation must be made to fall on property, not on industry; that the good of the many, as it is the only legitimate end, so must it be the sole study of the Government. ..." },
        { p: "Required as we are, universally, to support and obey the laws, nature and reason entitle us to demand, that in the making of the laws, the universal voice shall be implicitly listened to. We perform the duties of freemen; we must have the privileges of freemen." },
        { p: "WE DEMAND UNIVERSAL SUFFRAGE." },
        { cite: "The National Petition of the Chartist movement, a British working-class reform movement, adopted in 1838 and presented to the House of Commons in 1839. Text from The Life and Struggles of William Lovett (New York: Knopf, 1920), as excerpted in the Internet Modern History Sourcebook, Fordham University.", url: "https://sourcebooks.web.fordham.edu/mod/1838chartism.asp", kind: "primary" },
      ] },
      { title: "Source 2", blocks: [
        { p: "Many historians argue that the Chartist movement failed in the short run but succeeded in the long run. Parliament rejected the Chartists' petitions in 1839, 1842, and 1848, and the movement faded after 1848. But five of the six demands in the People's Charter later became law in Britain. The property qualification for members of Parliament ended in 1858, the secret ballot came in 1872, payment for members of Parliament came in 1911, and votes for all men over the age of twenty-one came in 1918. Districts of more equal size came gradually, through redistribution laws such as the one of 1885. Only the demand for annual elections to Parliament was never adopted. Historians also note that the large Chartist meetings taught workers to organize and helped win later reforms in working conditions." },
        { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" },
      ] },
    ],
  },
  "w5a-s6": {
    id: "w5a-s6", name: "Independence in Spanish America", intro: "Use the passage below to answer all parts of the question that follows.",
    sources: [
      { title: "Source", blocks: [
        { p: "The independence movements that ended Spanish rule in most of Latin America between 1808 and 1826 were led mainly by creoles, people of European descent born in the Americas. Creole leaders such as Simón Bolívar used Enlightenment ideas about liberty and self-government, and they resented that the highest offices went to officials born in Spain. Napoleon's invasion of Spain in 1808 gave them their opening. Yet the new republics changed less than their constitutions promised. Creole landowners and military leaders kept most land and power, many Indigenous and mixed-race people stayed poor and landless, and slavery lasted for decades in several new states. For most people, independence replaced Spanish rulers with local elites rather than overturning the colonial social order." },
        { cite: "Practice passage written for this review, summarizing an interpretation held by many historians.", kind: "practice" },
      ] },
    ],
  },
};

export default {
  forms: [
    { id: "w5a", name: "Unit 5 Assessment", group: "Unit 5: Revolutions",
      items: [
        // ---------- Set 1: Paine ----------
        { id: "w5a-m01", skill: "u5", type: "mcq", set: "w5a-s1", topic: "5.2", reasoning: "Causation",
          question: "Which of the following best explains the historical context in which Paine wrote the excerpt?",
          choices: [
            "The French Revolution's attack on absolute monarchy in the name of rights",
            "The Protestant Reformation's challenge to the authority of the pope",
            "Socialist criticism of the factory system and calls for workers' control",
            "The restoration of European monarchs at the Congress of Vienna",
          ],
          why: [
            "Correct. Paine wrote Rights of Man in 1791 to defend the French Revolution against critics such as Edmund Burke, and he built on Enlightenment ideas that rights come from human nature.",
            "The Protestant Reformation began in the sixteenth century and was about religious authority, not the political question of how governments arise.",
            "Socialist critiques of factories came in the nineteenth century, after industrialization spread; Paine wrote before the factory system took hold.",
            "The Congress of Vienna met in 1814 and 1815, more than twenty years after the excerpt was written.",
          ],
          difficulty: "moderate",
          answer: 0 },
        { id: "w5a-m02", skill: "u5", type: "mcq", set: "w5a-s1", topic: "5.1", reasoning: "Causation",
          question: "Which of the following best describes Paine's argument in the excerpt?",
          choices: [
            "Governments are legitimate when people agree to create them.",
            "Governments are legitimate when God chooses a hereditary ruler.",
            "People would be better off leaving society to live with no government.",
            "Rulers should be chosen by examinations in the classical texts.",
          ],
          why: [
            "Correct. Paine says individuals \"entered into a compact with each other to produce a government,\" and that people joined society \"to have those rights better secured.\"",
            "This is the theory of divine right, which the excerpt rejects; Paine bases government on an agreement among individuals, not on God's choice of a king.",
            "Paine says people entered society to have their rights \"better secured,\" so he defends government built on a compact, not the absence of government.",
            "Selecting officials by examination describes the civil service system of imperial China, not anything in the excerpt.",
          ],
          difficulty: "easy",
          answer: 0 },
        { id: "w5a-m03", skill: "u5", type: "mcq", set: "w5a-s1", topic: "5.2", reasoning: "Causation",
          question: "Which of the following later developments most directly reflected ideas like those in the excerpt?",
          choices: [
            "The Haitian Revolution's claim to the rights proclaimed in France",
            "The return of the Bourbon monarchy to the French throne in 1814",
            "The Meiji Restoration of power to the Japanese emperor in 1868",
            "The British Navigation Acts requiring trade on English ships",
          ],
          why: [
            "Correct. Leaders of the Haitian Revolution, such as Toussaint Louverture, used the revolutionary idea that all people hold natural rights that no government may take away to demand freedom for the enslaved and, in the end, independence.",
            "The Bourbon restoration brought back hereditary monarchy, the opposite of government created by a compact among individuals.",
            "The Meiji Restoration based authority on the emperor rather than on an agreement among the people, so it does not reflect the excerpt's main idea.",
            "The Navigation Acts were seventeenth-century mercantilist trade laws, passed before the excerpt, and had nothing to do with where political authority comes from.",
          ],
          difficulty: "moderate",
          answer: 0 },

        // ---------- Set 2: Mazzini ----------
        { id: "w5a-m04", skill: "u5", type: "mcq", set: "w5a-s2", topic: "5.2", reasoning: "Causation",
          question: "The excerpt is best understood in the context of which of the following?",
          choices: [
            "The revolutions of 1848 against conservative monarchies and empires",
            "The Congress of Vienna's decision to draw borders around nations",
            "The completion of Italian and German unification by 1871",
            "The growth of socialist parties calling for workers' control",
          ],
          why: [
            "Correct. Mazzini writes in 1852 about the fighting of 1848 in Vienna, Lombardy, Hungary, and elsewhere, when nationalists and liberals tried to win freedom from Austrian rule and other conservative governments.",
            "The Congress of Vienna (1814 to 1815) restored monarchs and largely ignored national feeling, which is why nationalists such as Mazzini opposed its settlement.",
            "Italy was not unified until 1861 to 1870 and Germany until 1871, well after this 1852 essay.",
            "Mazzini says these peoples did not fight \"for a material interest\" or \"for an increase of wealth,\" and large socialist parties mostly formed later in the century.",
          ],
          difficulty: "easy",
          answer: 0 },
        { id: "w5a-m05", skill: "u5", type: "mcq", set: "w5a-s2", topic: "5.2", reasoning: "Causation",
          question: "According to the excerpt, the peoples of Europe fought mainly for",
          choices: [
            "freedom and unity for people who share a language and traditions",
            "higher wages and shorter working hours in the new factories",
            "the return of hereditary monarchs removed by the French Revolution",
            "the right to practice faiths other than their state's official church",
          ],
          why: [
            "Correct. Mazzini says these peoples \"speak the same language,\" share \"consanguinity\" (common ancestry) and \"the same tradition,\" and want to unite \"without foreign domination,\" which is the core idea of nationalism.",
            "Mazzini directly rejects material goals, saying they did not fight \"for an increase of wealth.\"",
            "The excerpt calls for \"country and liberty,\" not the restoration of old ruling families.",
            "Shared tombs and traditions point to a common national identity; the excerpt does not discuss religious toleration.",
          ],
          difficulty: "easy",
          answer: 0 },
        { id: "w5a-m06", skill: "u5", type: "mcq", set: "w5a-s2", topic: "5.2", reasoning: "Comparison",
          question: "The unification of Germany in 1871 differed from the kind of national movement Mazzini praises in the excerpt mainly because German unification",
          choices: [
            "was won through Prussia's wars rather than a popular rising",
            "brought German-speaking Austria into the new German state",
            "created a republic in which all adult men and women could vote",
            "was opposed by most German nationalists, who wanted many states",
          ],
          why: [
            "Correct. Mazzini praises peoples who rise up for their own freedom, while Germany was united from above by Prussia's king and chancellor Bismarck through wars with Denmark, Austria, and France.",
            "Austria was left out of the new Germany after Prussia defeated it in the Austro-Prussian War of 1866.",
            "The new Germany was an empire ruled by the Prussian king as kaiser, and women could not vote in national elections.",
            "Most German nationalists welcomed unification in 1871, even though it came through Prussian power rather than popular revolution.",
          ],
          difficulty: "difficult",
          answer: 0 },

        // ---------- Set 3: Shares of world manufacturing (chart) ----------
        { id: "w5a-m07", skill: "u5", type: "mcq", set: "w5a-s3", topic: "5.3", reasoning: "Continuity and change", difficulty: "easy",
          question: "Each of the following is supported by the charts and table for the years 1750 to 1900 EXCEPT",
          choices: [
            "China's share of world manufacturing rose each period.",
            "Britain's share of world manufacturing grew from 1750 to 1860.",
            "Germany's share of world manufacturing grew in every period shown.",
            "South Asia's share of world manufacturing fell in every period shown.",
          ],
          why: [
            "Correct as the exception. China's share fell from 32.8 percent in 1750 to 6.2 percent in 1900, so it did not rise each period.",
            "Britain's share rose from 1.9 percent in 1750 to 19.9 percent in 1860, so this is supported.",
            "Germany's share rose from 2.9 percent in 1750 to 13.2 percent in 1900 with no fall between, so this is supported.",
            "South Asia's share fell from 24.5 percent in 1750 to 1.7 percent in 1900 at every step, so this is supported.",
          ],
          answer: 0 },
        { id: "w5a-m08", skill: "u5", type: "mcq", set: "w5a-s3", topic: "5.5", reasoning: "Causation",
          question: "Which of the following most directly explains the rise in Britain's share of world manufacturing between 1750 and 1860 shown in the table?",
          choices: [
            "Water-powered and then steam-powered machines in factories",
            "The Bessemer steel process and electric power stations",
            "Indian weavers who brought hand-loom methods to Britain",
            "Laws that kept British factories from selling goods abroad",
          ],
          why: [
            "Correct. Britain's share rose from 1.9 to 19.9 percent as spinning machines, power looms, and steam engines let a few workers in a mill make far more cloth and iron than hand workers could.",
            "The Bessemer process dates from 1856 and power stations from the 1880s, too late to explain a rise that the table shows was already under way by 1800 and large by 1860; Germany and the United States led much of the steel and electrical industries.",
            "Britain's mills replaced hand weaving with machines; they did not depend on hand-loom weavers from India, whose own share of output fell.",
            "British factories sold huge amounts of cloth abroad, including in India, which helps explain South Asia's falling share in the table.",
          ],
          difficulty: "difficult",
          answer: 0 },
        { id: "w5a-m09", skill: "u5", type: "mcq", set: "w5a-s3", topic: "5.4", reasoning: "Comparison",
          question: "Which of the following comparisons of the period 1880 to 1900 is best supported by the table?",
          choices: [
            "Germany and the United States gained share while Britain's fell.",
            "Japan's share grew fastest as the state built model factories.",
            "Russia's share fell as its government stopped building railways.",
            "France and Britain both gained share faster than the United States.",
          ],
          why: [
            "Correct. Germany rose from 8.5 to 13.2 percent and the United States from 14.7 to 23.6 percent, while Britain fell from 22.9 to 18.5 percent; Britain still grew, but other countries grew faster.",
            "Japan's share stayed at 2.4 percent; its Meiji factories were only beginning to show in world totals by 1900.",
            "Russia's share rose from 7.6 to 8.8 percent, and the government pushed railway building in the 1890s, including the Trans-Siberian Railway.",
            "France's share fell from 7.8 to 6.8 percent and Britain's from 22.9 to 18.5 percent, while the United States' share rose.",
          ],
          difficulty: "moderate",
          answer: 0 },

        // ---------- Set 4: Hamilton ----------
        { id: "w5a-m10", skill: "u5", type: "mcq", set: "w5a-s4", topic: "5.6", reasoning: "Causation", difficulty: "moderate",
          question: "Hamilton's purpose in the excerpt was most likely to",
          choices: [
            "persuade Congress to aid new manufacturers, because other nations paid bounties to their own producers",
            "argue that markets work best without government, because bounties raise prices for consumers",
            "call on Congress to ban European imports, because European goods were poorly made",
            "warn that factory work would harm workers, because European factories had harmed theirs",
          ],
          why: [
            "Correct. Writing as Secretary of the Treasury, Hamilton argues that because other nations pay bounties to their own producers, \"the interference and aid of their own government are indispensible\" for new American manufacturers.",
            "This is the laissez-faire position, which Hamilton's call for government \"interference and aid\" rejects.",
            "Hamilton asks for government aid to help American producers compete; the excerpt does not call for banning imports or judge their quality.",
            "The excerpt is about competition with foreign producers, not the health of workers.",
          ],
          answer: 0 },
        { id: "w5a-m11", skill: "u5", type: "mcq", set: "w5a-s4", topic: "5.4", reasoning: "Comparison",
          question: "The argument in the excerpt is most similar to the reasoning behind which of the following?",
          choices: [
            "The Meiji state's funding of railways and model factories",
            "The Qing restriction of European merchants to the port of Canton",
            "The French revolutionaries' abolition of the craft guilds",
            "The emancipation of the serfs in the Russian Empire in 1861",
          ],
          why: [
            "Correct. Like Hamilton, Meiji leaders believed a late-industrializing country could not catch up with established industrial nations unless its government actively helped build new industries.",
            "The Canton system limited contact with foreign traders; it was not a plan to build up manufacturing with state aid.",
            "Abolishing the guilds removed old regulations; it did not give government aid to new industries as Hamilton proposes.",
            "Emancipation changed the legal status of peasants and did not, by itself, provide aid to manufacturers.",
          ],
          difficulty: "moderate",
          answer: 0 },
        { id: "w5a-m12", skill: "u5", type: "mcq", set: "w5a-s4", topic: "5.7", reasoning: "Comparison",
          question: "A nineteenth-century economist who followed the ideas of Adam Smith would most likely have criticized the excerpt for",
          choices: [
            "favoring government aid that interferes with free competition",
            "ignoring the need for workers to own the factories they work in",
            "relying too heavily on trade with other countries for growth",
            "proposing that the government own and run every new factory",
          ],
          why: [
            "Correct. Smith and his followers supported laissez-faire and opposed bounties and other government favors to particular industries, arguing that free competition used resources best.",
            "Calling for workers to own the means of production was a socialist idea, not one held by followers of Smith.",
            "Followers of Smith favored free trade between countries, so they would not criticize Hamilton for depending on trade; in fact Hamilton worries about foreign competition.",
            "Hamilton asks for government aid to private manufacturers, not government ownership, so this criticism would misread the excerpt.",
          ],
          difficulty: "difficult",
          answer: 0 },

        // ---------- Set 5: Chartist petition ----------
        { id: "w5a-m13", skill: "u5", type: "mcq", set: "w5a-s5", topic: "5.8", reasoning: "Causation",
          question: "The petition is best understood as an example of which response to industrialization?",
          choices: [
            "Working people seeking a voice in Parliament through the vote",
            "Workers destroying new machines that threatened their jobs",
            "Revolutionaries calling for an end to private ownership of factories",
            "Factory owners organizing to block limits on working hours",
          ],
          why: [
            "Correct. The Chartists, mostly British working people, petitioned Parliament for the vote because they believed laws such as those that \"make food dear\" and \"make labour cheap\" would change only if they had a say in making them.",
            "Machine breaking describes the Luddites of 1811 to 1816; the petition seeks change through voting and Parliament.",
            "The petition says \"the capital of the master must no longer be deprived of its due reward,\" so it accepts private ownership rather than calling for its end.",
            "The petitioners speak for working people, not factory owners, and they demand political rights rather than freedom from regulation.",
          ],
          difficulty: "easy",
          answer: 0 },
        { id: "w5a-m14", skill: "u5", type: "mcq", set: "w5a-s5", topic: "5.7", reasoning: "Continuity and change", difficulty: "difficult",
          question: "Source 2 best supports which conclusion about the demands in Source 1?",
          choices: [
            "Most of the demands were adopted by Parliament, but only decades later.",
            "None of the demands was ever adopted, because Parliament rejected every petition.",
            "All of the demands were adopted in 1839 when Parliament accepted the petition.",
            "The demands ended after 1848 because workers no longer wanted the vote.",
          ],
          why: [
            "Correct. Source 2 says that Parliament rejected the petitions at the time, but five of the six demands of the People's Charter became law between 1858 and 1918.",
            "Source 2 says five of the six demands later became law, so the claim that none was adopted is wrong.",
            "Source 2 says Parliament rejected the petitions of 1839, 1842, and 1848.",
            "Source 2 says the movement faded after 1848, but it says most demands later became law and does not say workers stopped wanting the vote.",
          ],
          answer: 0 },
        { id: "w5a-m15", skill: "u5", type: "mcq", set: "w5a-s5", topic: "5.2", reasoning: "Continuity and change",
          question: "The petition's demand for universal suffrage shows continuity with which earlier development?",
          choices: [
            "Revolutionary claims that government rests on the people's will",
            "Arguments that kings ruled by divine right and answered only to God",
            "Mercantilist policies that used colonies to build up stores of gold",
            "The Reformation's call for people to read the Bible in their own tongue",
          ],
          why: [
            "Correct. The petition's appeal to \"nature and reason\" and to \"the universal voice\" continues Enlightenment and revolutionary arguments, such as those of the American and French revolutions, that legitimate government comes from the people. (By \"universal suffrage\" the Chartists meant votes for all adult men.)",
            "Divine right is the opposite of the petition's claim that the people must have a voice in making laws.",
            "Mercantilism was an economic policy and had nothing to do with who should vote.",
            "The Reformation was about religious authority, while the petition is about political rights.",
          ],
          difficulty: "easy",
          answer: 0 },

        // ---------- SAQ 1: Latin American independence (practice passage) ----------
        { id: "w5a-q1a", skill: "u5", type: "fr", set: "w5a-s6", part: "SAQ 1", sub: "a", topic: "5.2",
          lead: "Use the passage below to answer all parts of the question that follows.",
          prompt: "Describe ONE claim the passage makes about the results of independence in Spanish America.",
          earns: "The answer accurately describes, in your own words, a claim the passage makes about what independence did or did not change.",
          yes: [
            "The passage claims that independence left the colonial social order mostly in place, because creole elites replaced Spanish officials at the top.",
            "The passage claims that creole landowners and military leaders kept most of the land and power after independence.",
            "The passage claims that Indigenous and mixed-race people gained little, since many stayed poor and landless and slavery continued for decades in several new states.",
          ],
          no: [
            "\"Bolívar was a creole.\" This is a fact from the passage, not a claim about the results of independence.",
            "\"Independence gave everyone equal rights.\" This is the opposite of what the passage argues.",
            "\"Napoleon invaded Spain.\" This is a cause in the passage, not a result.",
          ],
          example: "The passage claims that independence changed who ruled more than how society was organized: creole landowners and generals took the place of Spanish officials, while most Indigenous and mixed-race people stayed poor and landless.",
          notExample: "The passage is about Latin America." },
        { id: "w5a-q1b", skill: "u5", type: "fr", set: "w5a-s6", part: "SAQ 1", sub: "b", topic: "5.2",
          lead: "Use the passage below to answer all parts of the question that follows.",
          prompt: "Explain how ONE piece of historical evidence not mentioned in the passage supports the argument that independence did little to change the social order in Latin America.",
          earns: "The answer gives a specific piece of evidence not in the passage and explains how it shows that elites kept power or that social hierarchies continued after independence.",
          yes: [
            "In Mexico, the 1810 revolt led by Miguel Hidalgo drew in many Indigenous and mestizo peasants but was crushed; independence came in 1821 under the conservative creole officer Agustín de Iturbide, who protected the interests of the elite and the Church.",
            "After independence, military strongmen called caudillos, such as Antonio López de Santa Anna in Mexico, often seized power, so ordinary people gained little real political voice.",
            "Brazil became independent in 1822 as a monarchy under Pedro I, a member of the Portuguese royal family, and kept slavery until 1888, showing that independence could leave the old social order in place.",
          ],
          no: [
            "\"Slavery continued in some places.\" This repeats the passage rather than adding new evidence.",
            "\"The Haitian Revolution ended slavery.\" This is accurate, but it shows a radical change and does not support the argument.",
            "\"Bolívar was a great leader.\" This is an opinion, not evidence about the social order.",
          ],
          example: "In Mexico, Miguel Hidalgo's 1810 revolt of Indigenous and mestizo peasants was defeated, and independence was finally won in 1821 by the creole officer Agustín de Iturbide, who wanted to protect the power of wealthy creoles and the Church. This supports the argument because the movement that succeeded kept the elite on top rather than overturning the social order.",
          notExample: "Things stayed the same in Latin America after independence." },
        { id: "w5a-q1c", skill: "u5", type: "fr", set: "w5a-s6", part: "SAQ 1", sub: "c", topic: "5.2",
          lead: "Use the passage below to answer all parts of the question that follows.",
          prompt: "Explain ONE way the independence movements described in the passage were similar to the American Revolution (1775 to 1783).",
          earns: "The answer names a specific similarity between the Spanish American independence movements and the American Revolution and explains it with accurate detail.",
          yes: [
            "Both were led by elites born in the colonies, creoles in Spanish America and wealthy colonists such as George Washington in British North America, who resented control by officials and laws from Europe.",
            "Both drew on Enlightenment ideas, such as natural rights and government by consent, to justify breaking away from a European empire.",
            "Both left existing social hierarchies largely in place, since slavery continued in the United States after independence just as it lasted for decades in several Spanish American states.",
          ],
          no: [
            "\"Both were revolutions.\" This is too general to show a specific similarity.",
            "\"Both were led by Simón Bolívar.\" This is false; Bolívar fought in South America, not in the American Revolution.",
            "\"Both ended slavery right away.\" This is false for both.",
          ],
          example: "Both movements were led by colonial-born elites who resented rule from Europe. Just as creoles such as Bolívar resented that top offices went to men born in Spain, wealthy colonists in British North America objected to taxes and laws passed by a Parliament in which they had no representatives.",
          notExample: "The American Revolution happened first." },

        // ---------- SAQ 2: no source ----------
        { id: "w5a-q2a", skill: "u5", type: "fr", part: "SAQ 2", sub: "a", topic: "5.8",
          lead: "Answer all parts of the question that follows.",
          prompt: "Identify ONE way that workers in industrializing societies organized to improve their working or living conditions in the period c. 1750 to c. 1900.",
          earns: "The answer names a specific, accurate form of workers' organization or collective action from this period.",
          yes: [
            "Workers formed labor unions, such as the American Federation of Labor in the United States (1886), to bargain with employers for higher pay and shorter hours.",
            "Workers went on strike, refusing to work until employers met their demands.",
            "Workers formed political parties, such as Germany's Social Democratic Party, to win reforms through elections.",
          ],
          no: [
            "\"Workers worked harder.\" This is not a form of organization.",
            "\"Factory owners built more factories.\" This describes employers, not workers.",
            "\"Workers joined the Communist Party of the Soviet Union.\" This is outside the period.",
          ],
          example: "Workers formed labor unions that bargained with employers and organized strikes to win higher wages and shorter hours.",
          notExample: "Workers were unhappy with their jobs." },
        { id: "w5a-q2b", skill: "u5", type: "fr", part: "SAQ 2", sub: "b", topic: "5.8",
          lead: "Answer all parts of the question that follows.",
          prompt: "Describe ONE reform that the government of the Ottoman Empire or of Qing China carried out in response to the industrial and military power of Western states in the period c. 1750 to c. 1900.",
          earns: "The answer names a specific reform in the Ottoman Empire or Qing China and describes what it changed.",
          yes: [
            "In the Ottoman Empire, the Tanzimat reforms (1839 to 1876) reorganized the army, set up new schools and law codes on European models, and declared all subjects equal before the law regardless of religion.",
            "In Qing China, the Self-Strengthening Movement (c. 1861 to 1895) built modern arsenals and shipyards, such as the Jiangnan Arsenal in Shanghai, to produce Western-style weapons and steamships.",
            "In 1876 the Ottoman sultan issued a constitution that created an elected parliament.",
          ],
          no: [
            "\"Japan built railways.\" Japan is neither the Ottoman Empire nor Qing China.",
            "\"China fought the Opium War.\" This is an event, not a reform.",
            "\"The Ottomans changed things.\" This does not describe a specific reform.",
          ],
          example: "During the Self-Strengthening Movement, Qing officials built modern arsenals and shipyards, such as the Jiangnan Arsenal, so that China could make its own Western-style guns and steamships.",
          notExample: "China tried to be stronger." },
        { id: "w5a-q2c", skill: "u5", type: "fr", part: "SAQ 2", sub: "c", topic: "5.8",
          lead: "Answer all parts of the question that follows.",
          prompt: "Explain ONE reason that reform efforts in the Ottoman Empire or Qing China in the period c. 1750 to c. 1900 had limited success.",
          earns: "The answer gives a specific, accurate reason and explains how it limited the reforms.",
          yes: [
            "Conservative officials and elites in Qing China opposed deeper changes to Confucian government and society, so the Self-Strengthening Movement adopted Western weapons and machines without changing the political system, and China lost the Sino-Japanese War of 1894 to 1895.",
            "Qing reforms were led mostly by provincial officials, such as Li Hongzhang, rather than by a central plan, so projects were scattered and poorly coordinated.",
            "The Ottoman government borrowed heavily from European lenders and declared bankruptcy in 1875, and in 1881 European creditors took control of key Ottoman revenues through the Ottoman Public Debt Administration.",
            "Sultan Abdülhamid II suspended the Ottoman constitution and parliament in 1878, ending the most far-reaching political reforms.",
          ],
          no: [
            "\"The reforms did not work.\" This restates the prompt without giving a reason.",
            "\"China was too small.\" This is false.",
            "\"The Ottomans lost the First World War.\" This is outside the period.",
          ],
          example: "The Self-Strengthening Movement had limited success because conservative Qing officials accepted Western weapons and factories but opposed changes to the Confucian political system. As a result, China gained some modern arsenals but not the broader reforms that made Japan strong, and Japan defeated China in the war of 1894 to 1895.",
          notExample: "Reform is hard." },

        // ---------- Section II: Long essay ----------
        { id: "w5a-leq", skill: "u5", type: "essay", kind: "leq", topic: "5.9", reasoning: "Continuity and change",
          prompt: "In the period c. 1750 to c. 1900, industrialization transformed economies in western Europe, the United States, and Japan. Develop an argument that evaluates the extent to which industrialization changed social hierarchies in industrializing societies in this period.",
          rows: [
            { name: "Thesis/Claim", max: 1, levels: [
              "0 points: no claim, a claim that only restates the prompt or is too vague to take a position (for example, \"Industrialization changed society in many ways\"), or a claim that is not historically defensible.",
              "1 point: a historically defensible claim about how much industrialization changed social hierarchies, with a line of reasoning, such as arguing that industrialization created new classes based on wealth from industry, while older inequalities of gender, race, and landed wealth largely continued.",
            ] },
            { name: "Contextualization", max: 1, levels: [
              "0 points: no relevant broader context, or only a passing phrase.",
              "1 point: describes a broader context relevant to the prompt, such as the hierarchies of the period before industrialization, when most people were peasants and landed nobles held power, or the spread of Enlightenment ideas about equality and rights that shaped how new classes made demands.",
            ] },
            { name: "Evidence", max: 2, levels: [
              "0 points: no specific examples, or examples unrelated to social hierarchies in industrializing societies.",
              "1 point: provides two specific examples relevant to the topic, such as the growth of Manchester's factory workforce and the Factory Act of 1833.",
              "2 points: uses specific and relevant examples, such as the rise of the industrial middle class, the Chartist movement, middle-class ideals of separate spheres for women, or the Meiji abolition of samurai privileges, to support an argument about the extent of change.",
            ] },
            { name: "Analysis and Reasoning", max: 2, levels: [
              "0 points: lists changes or examples without connecting them to the question of continuity and change.",
              "1 point: uses continuity and change to frame the argument, explaining how at least one social hierarchy changed or stayed the same because of industrialization.",
              "2 points: shows complex understanding, for example by explaining both change and continuity, by showing that the effects differed by class or gender (middle-class women were pushed toward the home while working-class women and children took factory jobs), or by comparing how industrialization reshaped hierarchies in two societies such as Britain and Japan.",
            ] },
          ],
          evidence: [
            "A new industrial middle class of factory owners, merchants, bankers, and professionals gained wealth and status based on business rather than birth.",
            "Britain's Reform Act of 1832 gave the vote to many middle-class men but not to most workers.",
            "A large industrial working class grew in cities such as Manchester; by 1851 more than half of Britain's people lived in towns and cities.",
            "Working-class housing was crowded and unsanitary, as Edwin Chadwick's 1842 report on sanitary conditions described, and outbreaks of cholera struck industrial cities.",
            "Women and children worked in textile mills and mines; the Factory Act of 1833 limited child labor in textile mills, and the Mines Act of 1842 barred women and girls, and boys under ten, from underground work.",
            "Middle-class ideals of separate spheres and domesticity expected women to stay home while men earned wages, a new marker of class status.",
            "The Lowell mills in Massachusetts hired young unmarried women as wage workers from the 1820s.",
            "Workers organized unions, strikes, and movements such as Chartism (1838 to 1848) to challenge their place in the hierarchy; later Reform Acts of 1867 and 1884 extended the vote to many working men.",
            "Karl Marx and Friedrich Engels described society as divided into the bourgeoisie and the proletariat in The Communist Manifesto (1848).",
            "Landed aristocrats kept great wealth and political power in Britain, through the House of Lords, and in Germany, where the Junkers dominated the army and government.",
            "In Japan, the Meiji government abolished the legal privileges of the samurai in the 1870s, while young women from farm families made up much of the workforce in the new silk and cotton mills.",
            "Slavery in the southern United States supplied cotton for industrial mills until 1865, and racial hierarchies continued after emancipation.",
          ],
          model: "Thesis: Industrialization greatly changed social hierarchies by creating a powerful middle class and a large urban working class whose places depended on wealth from industry rather than birth, but older hierarchies of gender, race, and landed aristocracy largely continued, and new ideals often reinforced them. Outline: (1) Context: before industrialization, most people in Europe and Japan were peasants, and nobles or samurai held power and status by birth, while Enlightenment ideas had begun to challenge inherited privilege. (2) Change: factory owners, merchants, and professionals formed a new middle class that won the vote in Britain in 1832, while millions of wage workers crowded into cities such as Manchester and organized unions and the Chartist movement. (3) Change in Japan: the Meiji government ended samurai privileges in the 1870s as it built railways and mills, opening status to new business leaders. (4) Continuity: landed elites such as British aristocrats and Prussian Junkers kept great power, enslaved people grew the cotton for industrial mills until 1865, and patriarchy continued as middle-class ideals of separate spheres kept women out of public life. Complexity: industrialization changed the basis of hierarchy from birth to wealth more than it reduced inequality, and its effects differed by gender, since working-class women and children entered factories while middle-class women were pushed toward the home.",
        },
      ] },
  ],
};
