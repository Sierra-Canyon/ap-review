// AP U.S. History Unit 8 maps (second half) for the topic quizzes and unit test (decks/apush-topic/t89 to t815, decks/apush-mocks/h8a.js). Spec format: tools/build-maps.mjs.

const ALL = ["Alabama","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
const not = (list) => ALL.filter((s) => !list.includes(s));

const h68 = ["Connecticut", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "New York", "Pennsylvania", "Rhode Island", "Texas", "Washington", "West Virginia"];
const w68 = ["Alabama", "Arkansas", "Georgia", "Louisiana", "Mississippi"];
const e1968 = {
  id: "f8b-election1968",
  caption: "Electoral votes by state in the presidential election of 1968 (contiguous states shown with present-day state lines; Nixon also carried Alaska, Humphrey carried Hawaii and the District of Columbia, and these are too small or distant to show). Nixon won 301 electoral votes, Humphrey 191, and Wallace 46.",
  alt: "Map of the contiguous United States with state lines. States won by Richard Nixon are shaded solid: most of the West, the Great Plains, the Midwest outside Michigan and Minnesota, the border states, Virginia, the Carolinas, Tennessee, Florida, New Jersey, New Hampshire, and Vermont. States won by Hubert Humphrey are hatched: Washington, Texas, Minnesota, Michigan, West Virginia, Pennsylvania, New York, Connecticut, Rhode Island, Massachusetts, Maine, and Maryland. States won by George Wallace are gray: Arkansas, Louisiana, Mississippi, Alabama, and Georgia.",
  bbox: [-126, 23.5, -65.5, 50], width: 700, height: 430,
  states: true,
  fill: [
    { kind: "a", states: not([...h68, ...w68]) },
    { kind: "b", states: h68 },
    { kind: "c", states: w68 },
  ],
  legend: [
    { kind: "a", text: "Nixon (Republican), 301" },
    { kind: "b", text: "Humphrey (Democrat), 191" },
    { kind: "c", text: "Wallace (American Independent), 46" },
  ],
  legendAt: "bottom-left", legendWidth: 240,
  checked: ["the American Presidency Project, \"Election of 1968\"", "the National Archives, 1968 Electoral College results"],
};

const c76 = ["Alabama", "Arkansas", "Delaware", "Florida", "Georgia", "Kentucky", "Louisiana", "Maryland", "Massachusetts", "Minnesota", "Mississippi", "Missouri", "New York", "North Carolina", "Ohio", "Pennsylvania", "Rhode Island", "South Carolina", "Tennessee", "Texas", "West Virginia", "Wisconsin"];
const e1976 = {
  id: "f8b-election1976",
  caption: "Electoral votes by state in the presidential election of 1976 (contiguous states shown with present-day state lines; Carter also carried Hawaii and the District of Columbia, and Ford carried Alaska, which are too small or distant to show). Carter won 297 electoral votes and Ford 240.",
  alt: "Map of the contiguous United States with state lines. States won by Jimmy Carter are shaded solid: the South from Texas to the Carolinas and Florida, plus Kentucky, West Virginia, Missouri, Ohio, Pennsylvania, New York, Massachusetts, Rhode Island, Delaware, Maryland, Wisconsin, and Minnesota. States won by Gerald Ford are hatched: the West, the Great Plains, most of the Midwest, Virginia, New Jersey, Connecticut, and most of New England.",
  bbox: [-126, 23.5, -65.5, 50], width: 700, height: 430,
  states: true,
  fill: [
    { kind: "a", states: c76 },
    { kind: "b", states: not(c76) },
  ],
  legend: [
    { kind: "a", text: "Carter (Democrat), 297" },
    { kind: "b", text: "Ford (Republican), 240" },
  ],
  legendAt: "bottom-left", legendWidth: 220,
  checked: ["the American Presidency Project, \"Election of 1976\"", "the National Archives, 1976 Electoral College results"],
};

const c80 = ["Georgia", "Maryland", "Minnesota", "Rhode Island", "West Virginia"];
const e1980 = {
  id: "f8b-election1980",
  caption: "Electoral votes by state in the presidential election of 1980 (contiguous states shown with present-day state lines; Carter also carried Hawaii and the District of Columbia, and Reagan carried Alaska, which are too small or distant to show). Reagan won 489 electoral votes and Carter 49.",
  alt: "Map of the contiguous United States with state lines. Nearly every state is shaded solid for Ronald Reagan. Five states are hatched for Jimmy Carter: Georgia, Maryland, West Virginia, Minnesota, and Rhode Island.",
  bbox: [-126, 23.5, -65.5, 50], width: 700, height: 430,
  states: true,
  fill: [
    { kind: "a", states: not(c80) },
    { kind: "b", states: c80 },
  ],
  legend: [
    { kind: "a", text: "Reagan (Republican), 489" },
    { kind: "b", text: "Carter (Democrat), 49" },
  ],
  legendAt: "bottom-left", legendWidth: 220,
  checked: ["the American Presidency Project, \"Election of 1980\"", "the National Archives, 1980 Electoral College results"],
};

export const maps = [e1968, e1976, e1980];
