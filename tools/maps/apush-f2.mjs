// AP U.S. History Unit 2 topic quizzes and unit test maps (decks/apush-topic/t2*.js, decks/apush-mocks/h2a.js). Spec format: tools/build-maps.mjs.
// Each place, date, and shading is confirmed on two fetched pages, named in `checked` and in the deck citation.

const economies = {
  id: "f2-economies",
  caption: "The main commercial activities of the four colonial regions in the mid-1700s (present-day state lines shown; only the states of the thirteen colonies are shaded, except North Carolina, which is left blank)",
  alt: "Map of the eastern United States with present-day state lines. Virginia and Maryland are shaded solid and labeled tobacco. South Carolina and Georgia are hatched and labeled rice and indigo, and North Carolina is left blank. New York, New Jersey, Pennsylvania, and Delaware are dotted and labeled wheat and flour. Massachusetts, Connecticut, Rhode Island, and New Hampshire are gray and labeled shipbuilding and trade.",
  bbox: [-86, 30, -66, 47], width: 720, height: 520, states: true,
  fill: [
    { kind: "a", states: ["Virginia", "Maryland"] },
    { kind: "b", states: ["South Carolina", "Georgia"] },
    { kind: "c", states: ["Massachusetts", "Connecticut", "Rhode Island", "New Hampshire"] },
    { kind: "d", states: ["New York", "New Jersey", "Pennsylvania", "Delaware"] },
  ],
  legend: [
    { kind: "a", text: "Chesapeake: tobacco" },
    { kind: "b", text: "Lower South: rice and indigo" },
    { kind: "d", text: "Middle colonies: wheat and flour" },
    { kind: "c", text: "New England: shipbuilding and trade" },
  ],
  regions: [{ name: "Atlantic Ocean", at: [-69.5, 33.5], size: 12 }],
  checked: ["Library of Congress Research Guides, \"Colonies in America: Commerce, Business, and the Economy,\" Pennsylvania, Maryland, and Virginia, and New England pages","American History Central, \"Agriculture in Colonial America\"","George Mason University Roy Rosenzweig Center for History and New Media, \"Differences among colonial regions\""],
};

const kpw = {
  id: "f2-kpw",
  caption: "Some places in King Philip's War, 1675 to 1676 (present-day state lines shown)",
  alt: "Map of southern New England with present-day state lines. Swansea, Massachusetts, near the head of Narragansett Bay, is marked 1675. The Great Swamp in southern Rhode Island, near present West Kingston, is marked 1675. Providence at the head of Narragansett Bay is marked 1676.",
  bbox: [-73.4, 40.9, -69.8, 42.9], width: 720, height: 460, states: true,
  regions: [{ name: "Narragansett Bay", at: [-71.0, 41.28], size: 10 }, { name: "Atlantic Ocean", at: [-70.4, 40.98], size: 11 }],
  places: [
    { name: "Swansea, 1675", at: [-71.19, 41.75], label: "right", kind: "battle" },
    { name: "Great Swamp, 1675", at: [-71.54, 41.48], label: "left", kind: "battle" },
    { name: "Providence, 1676", at: [-71.41, 41.82], label: "left", kind: "battle" },
  ],
  legend: [{ kind: "battle", text: "Place and year of an attack or battle" }],
  checked: ["National Park Service, Roger Williams National Memorial, \"King Philip's War\"", "Encyclopaedia Britannica, \"Great Swamp Fight\"; Rhode Island Historical Society, \"The Great Swamp Massacre\"", "Colonial Society of Massachusetts, \"King Philip's War, 1675 to 1676\"; Mass Moments, \"King Philip's War Breaks Out\"; Sowams Early History, \"The Burning of Providence in March, 1676\""],
};

const towns = {
  id: "f2-towns",
  caption: "Some English colonial towns and the year each was founded (Charles Town's year is that of the first settlement, 1670)",
  alt: "Map of the Atlantic coast of North America from Georgia to Massachusetts with present-day state lines. Marked with founding years: Jamestown 1607 in Virginia, Plymouth 1620, Boston 1630, Charles Town 1670 in South Carolina, Philadelphia 1682, and Savannah 1733 in Georgia.",
  bbox: [-84, 30.5, -66.5, 43.5], width: 720, height: 540, states: true,
  regions: [{ name: "Atlantic Ocean", at: [-70.0, 34.5], size: 12 }],
  places: [
    { name: "Jamestown, 1607", at: [-76.78, 37.21], label: "right", kind: "city" },
    { name: "Plymouth, 1620", at: [-70.67, 41.96], label: "right", kind: "city" },
    { name: "Boston, 1630", at: [-71.06, 42.36], label: "above", kind: "city" },
    { name: "Charles Town, 1670", at: [-79.93, 32.78], label: "left", kind: "city" },
    { name: "Philadelphia, 1682", at: [-75.16, 39.95], label: "left", kind: "city" },
    { name: "Savannah, 1733", at: [-81.09, 32.08], label: "left", kind: "city" },
  ],
  checked: ["National Park Service, Historic Jamestowne, \"First Permanent English Settlement\" and \"The First Residents of Jamestown\"", "Encyclopaedia Britannica, \"Plymouth\" and \"Charleston\" and \"Savannah\"; Pilgrim Hall Museum, \"Plymouth Colony\"", "Boston 400, \"1633-1652 Boston, New England\" and American Name Society, \"How Boston Got Its Name\"; South Carolina Encyclopedia, \"Charleston\"; Pennsylvania Heritage, \"William Penn Plans His City\" and National Park Service, Independence National Historical Park; New Georgia Encyclopedia, \"Savannah\""],
};

const govern = {
  id: "f2-govern",
  caption: "How the thirteen colonies were governed in 1754 (present-day state lines shown; only the states of the thirteen colonies are shaded, and Massachusetts and Delaware are left blank because the references do not classify them the same way)",
  alt: "Map of the eastern United States with present-day state lines. Solid: royal colonies governed by a governor the king appointed, namely New Hampshire, New York, New Jersey, Virginia, North Carolina, South Carolina, and Georgia. Hatched: proprietary colonies governed under a family's charter, namely Pennsylvania and Maryland. Massachusetts and Delaware are left blank. Dotted: self-governing charter colonies whose voters elected the governor, namely Connecticut and Rhode Island.",
  bbox: [-86, 30, -66, 47], width: 720, height: 520, states: true,
  fill: [
    { kind: "a", states: ["New Hampshire", "New York", "New Jersey", "Virginia", "North Carolina", "South Carolina", "Georgia"] },
    { kind: "b", states: ["Pennsylvania", "Maryland"] },
    { kind: "d", states: ["Connecticut", "Rhode Island"] },
  ],
  legend: [
    { kind: "a", text: "Royal colony" },
    { kind: "b", text: "Proprietary colony" },
    { kind: "d", text: "Self-governing charter colony" },
  ],
  regions: [{ name: "Atlantic Ocean", at: [-69.5, 33.5], size: 12 }],
  checked: ["Encyclopaedia Britannica, \"American colonies: Imperial organization\"", "Universidad Carlos III de Madrid OpenCourseWare, \"The Colonial Origins of American Constitutionalism,\" chapter 1", "Encyclopedia.com, \"Royal Colonies\""],
};

const colleges = {
  id: "f2-colleges",
  caption: "Colleges founded in British North America, 1636 to 1754, with the year of founding or charter (present-day state lines shown; each college is shown at its present-day site)",
  alt: "Map of the northeastern and mid-Atlantic United States with present-day state lines. Marked: Cambridge, Massachusetts, 1636; Williamsburg, Virginia, 1693; New Haven, Connecticut, 1701; Princeton, New Jersey, 1746; New York City, 1754.",
  bbox: [-79.5, 36.5, -69.5, 43.5], width: 720, height: 520, states: true,
  regions: [{ name: "Atlantic Ocean", at: [-71.6, 38.3], size: 12 }],
  places: [
    { name: "Harvard, 1636 (Cambridge)", at: [-71.12, 42.37], label: "above", kind: "city" },
    { name: "William and Mary, 1693 (Williamsburg)", at: [-76.7, 37.27], label: "above", kind: "city" },
    { name: "Yale, 1701 (New Haven)", at: [-72.93, 41.31], label: "left", kind: "city" },
    { name: "College of New Jersey, 1746 (Princeton)", at: [-74.66, 40.35], label: "left", kind: "city" },
    { name: "King's College, 1754 (New York)", at: [-74.01, 40.71], label: "right", kind: "city" },
  ],
  checked: ["Harvard University, \"Harvard history,\" and Encyclopaedia Britannica, \"Harvard University\"", "William & Mary, \"History,\" and Encyclopaedia Britannica, \"College of William and Mary\"", "Encyclopaedia Britannica, \"Yale University,\" and Yale University, \"About Yale\"", "Princeton University, \"History,\" and Encyclopaedia Britannica, \"Princeton University\"", "Columbia University, \"History,\" and Encyclopaedia Britannica, \"Columbia University\""],
};

export const maps = [economies, kpw, towns, govern, colleges];
