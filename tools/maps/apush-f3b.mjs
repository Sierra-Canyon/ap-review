// AP U.S. History Unit 3 topic quizzes 3.8 to 3.13 and Unit 3 test: maps. Spec format: tools/build-maps.mjs.
// The Pinckney's Treaty map was checked against the Office of the Historian, U.S. Department of State ("Pinckney's Treaty, 1795")
// and Encyclopaedia Britannica ("Pinckney's Treaty"), both fetched: the southern boundary of the United States at 31 degrees north,
// free navigation of the Mississippi, and the right of deposit at New Orleans, then under Spanish control.

const pinckney = {
  id: "f3b-pinckney",
  caption: "The southern boundary of the United States set at 31 degrees north latitude by Pinckney's Treaty, 1795, between the Mississippi River and the Chattahoochee River (present-day state lines shown)",
  alt: "Map of the southern United States and the Gulf Coast with present-day state lines. A heavy line runs east and west along 31 degrees north from the Mississippi River to near the Georgia and Alabama border, labeled as the boundary set in 1795. New Orleans is marked on the Mississippi River south of the line, near the Gulf of Mexico. North of the line is labeled land claimed by the United States. South of the line is labeled Spanish Florida, and west of the Mississippi is labeled Spanish Louisiana.",
  bbox: [-95, 27.5, -80, 37.5], width: 720, height: 540, states: true,
  routes: [{ through: [[-91.63, 31.0], [-85.1, 31.0]], kind: "route" }],
  places: [
    { name: "New Orleans", at: [-90.07, 29.95], label: "right", kind: "city" },
  ],
  regions: [
    { name: "Land claimed by the United States", at: [-88.2, 33.8], size: 12 },
    { name: "Spanish Florida", at: [-86.6, 30.1], size: 12 },
    { name: "Spanish Louisiana", at: [-93.6, 31.8], size: 12 },
    { name: "Gulf of Mexico", at: [-89.5, 28.4], size: 12 },
  ],
  legend: [{ kind: "route", text: "Boundary at 31 degrees north, 1795" }, { kind: "city", text: "City" }],
  checked: ["Office of the Historian, U.S. Department of State, \"Pinckney's Treaty, 1795\"", "Encyclopaedia Britannica, \"Pinckney's Treaty\""],
};

export const maps = [pinckney];
