// Map specs for AP U.S. History Unit 4 forms (quizzes 4.8 to 4.14 and the unit test), writer f4b. Drawn by tools/build-maps.mjs apush.
// Coordinates are [longitude, latitude]. Shading uses present-day state lines; captions say where the lines differ.

const e1836 = {
  id: "f4b-election1836",
  caption: "Electoral votes by state in the presidential election of 1836 (present-day state lines shown; Virginia then included present-day West Virginia, which is shaded with it; Florida and Wisconsin were territories and are not shaded)",
  alt: "Map of the eastern and central United States with present-day state lines, showing the 26 states of 1836. States whose electoral votes went to Martin Van Buren are shaded solid: Maine, New Hampshire, Connecticut, Rhode Island, New York, Pennsylvania, Virginia with West Virginia, North Carolina, Alabama, Mississippi, Louisiana, Arkansas, Missouri, Illinois, and Michigan. States that went to William Henry Harrison are hatched: Vermont, New Jersey, Delaware, Maryland, Ohio, Indiana, and Kentucky. Georgia and Tennessee (Hugh White) and Massachusetts (Daniel Webster) are gray. South Carolina, whose legislature chose electors who voted for Willie P. Mangum, is dotted.",
  bbox: [-98, 26, -66, 48.5], width: 620, height: 430,
  states: true,
  fill: [
    { kind: "a", states: ["Maine", "New Hampshire", "Connecticut", "Rhode Island", "New York", "Pennsylvania", "Virginia", "West Virginia", "North Carolina", "Alabama", "Mississippi", "Louisiana", "Arkansas", "Missouri", "Illinois", "Michigan"] },
    { kind: "b", states: ["Vermont", "New Jersey", "Delaware", "Maryland", "Ohio", "Indiana", "Kentucky"] },
    { kind: "c", states: ["Georgia", "Tennessee", "Massachusetts"] },
    { kind: "d", states: ["South Carolina"] },
  ],
  legend: [
    { kind: "a", text: "Van Buren (Democrat), 170 votes" },
    { kind: "b", text: "Harrison (Whig), 73" },
    { kind: "c", text: "White (GA, TN), 26; Webster (MA), 14" },
    { kind: "d", text: "Mangum (S.C. legislature), 11" },
  ],
  legendAt: "bottom-right", legendWidth: 290,
  checked: ["the American Presidency Project, \"Election of 1836\"", "the National Archives, Electoral College results, 1836"],
};

const e1844 = {
  id: "f4b-election1844",
  caption: "Electoral votes by state in the presidential election of 1844 (present-day state lines shown; Virginia then included present-day West Virginia, which is shaded with it; Texas, Florida, Iowa, and Wisconsin were not yet states and are not shaded)",
  alt: "Map of the eastern and central United States with present-day state lines, showing the 26 states of 1844. States won by James K. Polk are shaded solid: Maine, New Hampshire, New York, Pennsylvania, Virginia with West Virginia, South Carolina, Georgia, Alabama, Mississippi, Louisiana, Arkansas, Missouri, Illinois, Indiana, and Michigan. States won by Henry Clay are hatched: Vermont, Massachusetts, Rhode Island, Connecticut, New Jersey, Delaware, Maryland, North Carolina, Tennessee, Kentucky, and Ohio.",
  bbox: [-98, 26, -66, 48.5], width: 620, height: 430,
  states: true,
  fill: [
    { kind: "a", states: ["Maine", "New Hampshire", "New York", "Pennsylvania", "Virginia", "West Virginia", "South Carolina", "Georgia", "Alabama", "Mississippi", "Louisiana", "Arkansas", "Missouri", "Illinois", "Indiana", "Michigan"] },
    { kind: "b", states: ["Vermont", "Massachusetts", "Rhode Island", "Connecticut", "New Jersey", "Delaware", "Maryland", "North Carolina", "Tennessee", "Kentucky", "Ohio"] },
  ],
  legend: [
    { kind: "a", text: "Polk (Democrat), 170 votes" },
    { kind: "b", text: "Clay (Whig), 105" },
  ],
  legendAt: "bottom-right", legendWidth: 200,
  checked: ["the American Presidency Project, \"Election of 1844\"", "the National Archives, Electoral College results, 1844"],
};

const e1848 = {
  id: "f4b-election1848",
  caption: "Electoral votes by state in the presidential election of 1848 (present-day state lines shown; Virginia then included present-day West Virginia, which is shaded with it; Texas is shaded as a whole although its 1848 boundaries differed; territories are not shaded). Martin Van Buren, the Free Soil candidate, won no electoral votes.",
  alt: "Map of the eastern and central United States with present-day state lines, showing the 30 states of 1848. States won by Zachary Taylor are shaded solid: Vermont, Massachusetts, Rhode Island, Connecticut, New York, New Jersey, Pennsylvania, Delaware, Maryland, North Carolina, Georgia, Florida, Kentucky, Tennessee, and Louisiana. States won by Lewis Cass are hatched: Maine, New Hampshire, Virginia with West Virginia, South Carolina, Alabama, Mississippi, Arkansas, Texas, Missouri, Ohio, Indiana, Illinois, Michigan, Wisconsin, and Iowa.",
  bbox: [-100, 25.5, -66, 48.5], width: 640, height: 430,
  states: true,
  fill: [
    { kind: "a", states: ["Vermont", "Massachusetts", "Rhode Island", "Connecticut", "New York", "New Jersey", "Pennsylvania", "Delaware", "Maryland", "North Carolina", "Georgia", "Florida", "Kentucky", "Tennessee", "Louisiana"] },
    { kind: "b", states: ["Maine", "New Hampshire", "Virginia", "West Virginia", "South Carolina", "Alabama", "Mississippi", "Arkansas", "Texas", "Missouri", "Ohio", "Indiana", "Illinois", "Michigan", "Wisconsin", "Iowa"] },
  ],
  legend: [
    { kind: "a", text: "Taylor (Whig), 163 votes" },
    { kind: "b", text: "Cass (Democrat), 127" },
  ],
  legendAt: "bottom-right", legendWidth: 200,
  checked: ["the American Presidency Project, \"Election of 1848\"", "the National Archives, Electoral College results, 1848"],
};

const war = {
  id: "f4b-war1812",
  caption: "Selected battles and events of the War of 1812, 1812 to 1815 (present-day state lines shown)",
  alt: "Map of the eastern United States and the Great Lakes region with present-day state lines. Crossed swords mark eight places: Detroit, August 1812; western Lake Erie, September 1813; the Thames River in Upper Canada, October 1813; Horseshoe Bend in Alabama, March 1814; Washington, August 1814; Baltimore and Fort McHenry, September 1814; Plattsburgh in New York, September 1814; and New Orleans, January 1815.",
  bbox: [-97, 28, -66, 47], width: 640, height: 450,
  states: true,
  places: [
    { name: "Detroit, Aug. 1812", at: [-83.05, 42.33], kind: "battle", label: [-12, -20] },
    { name: "Lake Erie, Sept. 1813", at: [-82.8, 41.65], kind: "battle", label: [10, -2] },
    { name: "Thames River, Oct. 1813", at: [-81.97, 42.55], kind: "battle", label: [-10, 12] },
    { name: "Horseshoe Bend, Mar. 1814", at: [-85.74, 32.98], kind: "battle", label: "left" },
    { name: "Washington, Aug. 1814", at: [-77.04, 38.9], kind: "battle", label: [-8, 16] },
    { name: "Baltimore, Sept. 1814", at: [-76.62, 39.29], kind: "battle", label: [10, -6] },
    { name: "Plattsburgh, Sept. 1814", at: [-73.45, 44.7], kind: "battle", label: [-8, -8] },
    { name: "New Orleans, Jan. 1815", at: [-90.0, 29.94], kind: "battle", label: [10, 16] },
  ],
  legend: [{ kind: "battle", text: "Battle or capture" }],
  legendAt: "bottom-right", legendWidth: 190,
  checked: ["the American Battlefield Trust, \"War of 1812 Timeline\"", "1812history.com, \"Major Battles of the War of 1812\""],
};

const transport = {
  id: "f4b-transport",
  caption: "The Erie Canal and the National Road in the early 1800s (present-day state lines shown)",
  alt: "Map of the northeastern and central United States with present-day state lines. A line marks the Erie Canal from Albany, New York, west to Buffalo, on Lake Erie. A line along the Hudson River joins Albany to New York City. A second line marks the National Road from Cumberland, Maryland, west to Wheeling on the Ohio River and on across Ohio and Indiana to Vandalia, Illinois.",
  bbox: [-92, 37, -72, 45], width: 640, height: 420,
  states: true,
  places: [
    { name: "New York", at: [-74.0, 40.71], kind: "major", label: "right" },
    { name: "Albany", at: [-73.76, 42.65], kind: "city", label: [8, -6] },
    { name: "Buffalo", at: [-78.88, 42.89], kind: "city", label: [-8, -8] },
    { name: "Cumberland", at: [-78.76, 39.65], kind: "city", label: [8, 14] },
    { name: "Wheeling", at: [-80.72, 40.07], kind: "city", label: [-8, -8] },
    { name: "Vandalia", at: [-89.1, 38.96], kind: "city", label: [0, 16] },
  ],
  routes: [
    { kind: "route", through: [[-73.76, 42.65], [-75.45, 43.2], [-76.15, 43.05], [-77.6, 43.15], [-78.88, 42.89]] },
    { kind: "sea", through: [[-74.0, 40.71], [-73.95, 41.5], [-73.76, 42.65]] },
    { kind: "route2", through: [[-78.76, 39.65], [-80.72, 40.07], [-83.0, 39.96], [-85.2, 39.8], [-87.4, 39.45], [-89.1, 38.96]] },
  ],
  legend: [
    { kind: "route", text: "Erie Canal, 1817 to 1825" },
    { kind: "sea", text: "Hudson River" },
    { kind: "route2", text: "National Road, 1811 to 1837" },
  ],
  legendAt: "bottom-right", legendWidth: 230,
  checked: ["Encyclopaedia Britannica, \"Erie Canal\" and \"Cumberland Road\"", "the National Park Service, \"The Erie Canal\" and \"The National Road\""],
};

export const maps = [e1836, e1844, e1848, war, transport];
