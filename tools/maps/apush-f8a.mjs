// Map specs for AP U.S. History Unit 8 topic quizzes 8.1 to 8.8 (forms writer f8a). Coordinates are [longitude, latitude].

const alliances = {
  id: "f8a-alliances-1955",
  caption: "Capitals of NATO and Warsaw Pact members in Europe, May 1955",
  alt: "Map of Europe and the Mediterranean marking capital cities. Ten capitals of NATO members in western and southern Europe are marked as one kind of point: London, Paris, Brussels, Bonn, Oslo, Copenhagen, Lisbon, Rome, Athens, and Ankara. Eight capitals of Warsaw Pact members in the east are marked as a second kind: Moscow, Warsaw, East Berlin, Prague, Budapest, Bucharest, Sofia, and Tirana.",
  bbox: [-12, 34, 42, 62], width: 720, height: 520,
  places: [
    { name: "London", at: [-0.13, 51.51], kind: "major", label: [-8, -12] },
    { name: "Paris", at: [2.35, 48.86], kind: "major", label: "left" },
    { name: "Brussels", at: [4.35, 50.85], kind: "major", label: [4, -12] },
    { name: "Bonn", at: [7.1, 50.73], kind: "major", label: "right" },
    { name: "Oslo", at: [10.75, 59.91], kind: "major", label: "above" },
    { name: "Copenhagen", at: [12.57, 55.68], kind: "major", label: "left" },
    { name: "Lisbon", at: [-9.14, 38.72], kind: "major", label: "right" },
    { name: "Rome", at: [12.5, 41.9], kind: "major", label: "left" },
    { name: "Athens", at: [23.73, 37.98], kind: "major", label: "below" },
    { name: "Ankara", at: [32.85, 39.93], kind: "major", label: "below" },
    { name: "Moscow", at: [37.62, 55.75], kind: "battle", label: "above" },
    { name: "Warsaw", at: [21.01, 52.23], kind: "battle", label: "right" },
    { name: "East Berlin", at: [13.4, 52.52], kind: "battle", label: "above" },
    { name: "Prague", at: [14.42, 50.09], kind: "battle", label: "below" },
    { name: "Budapest", at: [19.04, 47.5], kind: "battle", label: "right" },
    { name: "Bucharest", at: [26.1, 44.43], kind: "battle", label: "right" },
    { name: "Sofia", at: [23.32, 42.7], kind: "battle", label: "right" },
    { name: "Tirana", at: [19.82, 41.33], kind: "battle", label: "right" },
  ],
  routes: [],
  regions: [{ name: "Atlantic Ocean", at: [-9, 46], size: 11 }, { name: "Mediterranean Sea", at: [16, 35.8], size: 11 }, { name: "Black Sea", at: [34, 43.2], size: 10 }],
  legend: [
    { kind: "major", text: "Capital of a NATO member, 1955" },
    { kind: "battle", text: "Capital of a Warsaw Pact member, 1955" },
  ],
  checked: ["U.S. Department of State, Office of the Historian, \"North Atlantic Treaty Organization (NATO), 1949\" (history.state.gov/milestones/1945-1952/nato)", "Encyclopaedia Britannica, \"North Atlantic Treaty Organization\" and \"Warsaw Pact\" (britannica.com); U.S. Department of State, Office of the Historian, \"The Warsaw Treaty Organization, 1955\" (history.state.gov/milestones/1953-1960/warsaw-treaty)"],
};

const segregation = {
  id: "f8a-school-laws-1954",
  caption: "State laws on segregated public schools when Brown v. Board of Education was decided, 1954 (present-day state lines shown). The District of Columbia also required segregated schools.",
  alt: "Map of the 48 contiguous states with present-day state lines. Seventeen states that required segregated public schools are shaded solid: Texas, Oklahoma, Missouri, Arkansas, Louisiana, Mississippi, Alabama, Georgia, Florida, South Carolina, North Carolina, Tennessee, Kentucky, Virginia, West Virginia, Maryland, and Delaware. Four states that permitted but did not require segregated schools are hatched: Kansas, Arizona, New Mexico, and Wyoming. All other states are unshaded.",
  bbox: [-124.8, 24.5, -66.9, 49.4], width: 680, height: 430,
  states: true,
  fill: [
    { kind: "a", states: ["Texas", "Oklahoma", "Missouri", "Arkansas", "Louisiana", "Mississippi", "Alabama", "Georgia", "Florida", "South Carolina", "North Carolina", "Tennessee", "Kentucky", "Virginia", "West Virginia", "Maryland", "Delaware"] },
    { kind: "b", states: ["Kansas", "Arizona", "New Mexico", "Wyoming"] },
  ],
  places: [],
  legend: [
    { kind: "a", text: "Required segregated schools (17 states)" },
    { kind: "b", text: "Permitted segregated schools (4 states)" },
  ],
  legendAt: "bottom-left", legendWidth: 260,
  checked: ["National Archives, Prologue, \"Brown v. Board of Education of Topeka\" (archives.gov/publications/prologue/2004/spring/brown-v-board-1.html)", "HISTORY, \"8 Things You Should Know About Brown v. Board of Education\" (history.com/articles/10-things-you-should-know-about-brown-v-board-of-education)"],
};

export const maps = [alliances, segregation];
