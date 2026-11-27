// Map specs for AP U.S. History Unit 6 topic quizzes and test (6.8 to 6.14), drawn by tools/build-maps.mjs apush.
const C84 = ["Alabama","Arkansas","Connecticut","Delaware","Florida","Georgia","Indiana","Kentucky","Louisiana","Maryland","Mississippi","Missouri","New Jersey","New York","North Carolina","South Carolina","Tennessee","Texas","Virginia","West Virginia"];
const B84 = ["California","Colorado","Illinois","Iowa","Kansas","Maine","Massachusetts","Michigan","Minnesota","Nebraska","Nevada","New Hampshire","Ohio","Oregon","Pennsylvania","Rhode Island","Vermont","Wisconsin"];
const C88 = C84.filter((s) => s !== "Indiana" && s !== "New York");
const H88 = [...B84, "Indiana", "New York"];
const BBOX = [-124.8, 24.5, -66.9, 49.4];

const e1884 = {
  id: "f6b-election-1884",
  caption: "The presidential election of 1884 by state (present-day state lines shown; the Dakotas, Montana, Idaho, Wyoming, Washington, Utah, Oklahoma, Arizona, and New Mexico were territories and cast no electoral votes, so they are unshaded)",
  alt: "Map of the contiguous United States with present-day state lines. States shaded solid gave their electoral votes to Grover Cleveland, the Democrat: the whole South from Virginia and Kentucky to Texas, plus Missouri, Indiana, West Virginia, Maryland, Delaware, New Jersey, Connecticut, and New York. Hatched states gave theirs to James G. Blaine, the Republican: New England except Connecticut, Pennsylvania, Ohio, Michigan, Illinois, Wisconsin, Minnesota, Iowa, Kansas, Nebraska, Colorado, Nevada, California, and Oregon. The Mountain West and the Dakotas are unshaded.",
  bbox: BBOX, width: 680, height: 430, states: true,
  fill: [ { kind: "a", states: C84 }, { kind: "b", states: B84 } ],
  legend: [ { kind: "a", text: "Cleveland (Democrat), 219 electoral votes" }, { kind: "b", text: "Blaine (Republican), 182" } ],
  legendAt: "bottom-left", legendWidth: 270,
  checked: [
    "National Archives, \"1884 Electoral College Results\" (archives.gov/electoral-college/1884)",
    "The American Presidency Project, UC Santa Barbara, \"1884\" election, state-by-state results (presidency.ucsb.edu/statistics/elections/1884)",
  ],
};

const e1888 = {
  id: "f6b-election-1888",
  caption: "The presidential election of 1888 by state (present-day state lines shown; the Dakotas, Montana, Idaho, Wyoming, Washington, Utah, Oklahoma, Arizona, and New Mexico were territories and cast no electoral votes, so they are unshaded)",
  alt: "Map of the contiguous United States with present-day state lines. States shaded solid gave their electoral votes to Grover Cleveland, the Democrat: the South from Virginia and Kentucky to Texas, plus Missouri, West Virginia, Maryland, Delaware, New Jersey, and Connecticut. Hatched states gave theirs to Benjamin Harrison, the Republican: New England except Connecticut, New York, Pennsylvania, Ohio, Indiana, Michigan, Illinois, Wisconsin, Minnesota, Iowa, Kansas, Nebraska, Colorado, Nevada, California, and Oregon. The Mountain West and the Dakotas are unshaded.",
  bbox: BBOX, width: 680, height: 430, states: true,
  fill: [ { kind: "a", states: C88 }, { kind: "b", states: H88 } ],
  legend: [ { kind: "a", text: "Cleveland (Democrat), 168 electoral votes" }, { kind: "b", text: "Harrison (Republican), 233" } ],
  legendAt: "bottom-left", legendWidth: 270,
  checked: [
    "National Archives, \"1888 Electoral College Results\" (archives.gov/electoral-college/1888)",
    "The American Presidency Project, UC Santa Barbara, \"1888\" election, state-by-state results (presidency.ucsb.edu/statistics/elections/1888)",
  ],
};

const suffrage = {
  id: "f6b-suffrage-1898",
  caption: "States where women could vote in all elections in 1898 (present-day state lines shown; Wyoming and Utah gave women the vote as territories, in 1869 and 1870; Utah's women lost it in 1887 and regained it at statehood in 1896)",
  alt: "Map of the contiguous United States with present-day state lines. Four adjoining Western states are shaded solid: Wyoming, Colorado, Utah, and Idaho. Every other state is unshaded.",
  bbox: BBOX, width: 680, height: 430, states: true,
  fill: [ { kind: "a", states: ["Wyoming", "Colorado", "Utah", "Idaho"] } ],
  legend: [ { kind: "a", text: "Women could vote in all elections, 1898" } ],
  legendAt: "bottom-left", legendWidth: 300,
  checked: [
    "National Park Service, \"Woman Suffrage in the West\" (nps.gov/articles/woman-suffrage-in-the-west.htm)",
    "Crusade for the Vote, \"Western Suffrage\" (crusadeforthevote.org/western-suffrage)",
  ],
};

export const maps = [e1884, e1888, suffrage];
