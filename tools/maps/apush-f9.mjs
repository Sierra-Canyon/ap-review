// Map specs for the AP U.S. History Unit 9 topic quizzes and test (drawn by tools/build-maps.mjs apush).
const all48 = ["Alabama","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
const carter = ["Georgia","Maryland","Minnesota","Rhode Island","West Virginia"];
const reagan = all48.filter((s) => !carter.includes(s));

const election1980 = {
  id: "f9-election-1980",
  caption: "The presidential election of 1980 by state (present-day state lines shown; Alaska, which Reagan won, and Hawaii, which Carter won, are not shown; the District of Columbia, which Carter won, is too small to show)",
  alt: "Map of the 48 contiguous states with state lines. Forty-three of the states are shaded solid for Ronald Reagan, including every state in the West, the Great Plains, and the Southwest, every state from Texas east to the Atlantic except Georgia, and most of the Northeast and Midwest. Five states are hatched for Jimmy Carter: Georgia, Maryland, Minnesota, Rhode Island, and West Virginia.",
  bbox: [-124.8, 24.4, -66.9, 49.4], width: 680, height: 430,
  states: true,
  fill: [
    { kind: "a", states: reagan },
    { kind: "b", states: carter },
  ],
  places: [],
  legend: [
    { kind: "a", text: "Won by Ronald Reagan (Republican)" },
    { kind: "b", text: "Won by Jimmy Carter (Democrat)" },
  ],
  legendAt: "bottom-left", legendWidth: 230,
  checked: ["National Archives, U.S. Electoral College, 1980 Election Results", "The American Presidency Project, Election of 1980"],
};

export const maps = [election1980];
