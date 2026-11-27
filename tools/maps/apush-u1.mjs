// AP U.S. History Unit 1 maps (review bank, decks/apush/u1.js). Spec format: tools/build-maps.mjs. HANDOFF.md, section 2e.

const entradas = {
  id: "u1-entradas",
  caption: "Three Spanish expeditions into North America, 1528 to 1543 (routes approximate; present-day state lines shown)",
  alt: "Map of the southern part of present-day United States and northern Mexico, with present-day state lines. A dashed line traces the Narvaez expedition of 1528 from Tampa Bay along the Gulf coast to Galveston Island. A solid line traces Hernando de Soto's expedition from Tampa Bay in 1539 through northern Florida to Mabila in Alabama in 1540 and west to the Mississippi River in 1541; a point marks the Panuco River in Mexico, where survivors arrived in 1543. A second solid line traces Francisco Vazquez de Coronado's expedition of 1540 to 1542 from the Zuni town of Hawikuh, which the Spanish called Cibola, to the Tiguex pueblos and on to Quivira in present-day Kansas. St. Augustine, founded in 1565, is also marked.",
  bbox: [-112, 17, -77, 40], width: 720, height: 470, states: true,
  regions: [
    { name: "Gulf of Mexico", at: [-90.5, 25.2], size: 12 },
    { name: "Atlantic Ocean", at: [-78.2, 28.5], size: 10 },
    { name: "Coronado, 1540 to 1542", at: [-110.5, 38.3], size: 11 },
    { name: "De Soto, 1539 to 1543", at: [-86.2, 36.6], size: 11 },
    { name: "Narváez, 1528", at: [-94.2, 27.4], size: 10 },
  ],
  routes: [
    // Narvaez: Tampa Bay along the Gulf coast to Galveston Island (approximate)
    { kind: "route2", through: [[-82.6, 27.9], [-83.0, 29.0], [-84.3, 30.0], [-85.6, 29.7], [-87.5, 30.2], [-89.4, 30.0], [-91.5, 29.4], [-93.6, 29.6], [-94.8, 29.25]] },
    // De Soto: Tampa Bay, northern Florida, Mabila, the Mississippi River (approximate)
    { kind: "route", through: [[-82.6, 27.9], [-84.3, 30.45], [-87.6, 31.9], [-90.4, 34.6]] },
    // Coronado: Hawikuh, Tiguex, Quivira (approximate)
    { kind: "route", through: [[-108.9, 35.0], [-106.55, 35.3], [-98.2, 38.3]] },
  ],
  places: [
    { name: "Tampa Bay", at: [-82.6, 27.9], label: "right" },
    { name: "Galveston Island", at: [-94.8, 29.25], label: [-6, -8] },
    { name: "Mabila, 1540", at: [-87.6, 31.9], kind: "battle", label: "left" },
    { name: "Mississippi River, 1541", at: [-90.4, 34.6], label: [-10, -12] },
    { name: "Pánuco, 1543", at: [-97.9, 22.1], label: "left" },
    { name: "Hawikuh (Cíbola)", at: [-108.9, 35.0], label: "left" },
    { name: "Tiguex pueblos", at: [-106.55, 35.3], label: [4, -8] },
    { name: "Quivira", at: [-98.2, 38.3], label: "right" },
    { name: "St. Augustine, 1565", at: [-81.31, 29.9], kind: "major", label: "right" },
  ],
  legend: [{ kind: "route", text: "De Soto and Coronado" }, { kind: "route2", text: "Narváez" }, { kind: "battle", text: "Battle" }],
  legendAt: "bottom-left", legendWidth: 220,
  checked: ["National Park Service, De Soto National Memorial brochure (2023), and Coronado National Memorial brochure (2019) and \"History & Culture\" page","Encyclopaedia Britannica, \"Álvar Núñez Cabeza de Vaca\"; Texas Beyond History, \"Learning From Cabeza de Vaca\"; Alabama Legacy, \"Battle of Mabila\"; Texas State Historical Association, Handbook of Texas, \"Moscoso Expedition\"; National Park Service, Lower Mississippi Delta, \"De Soto Expedition, 1539 to 1542\"; National Park Service, Timucuan Ecological and Historic Preserve, \"Chronology of Fort Caroline\" (for St. Augustine) and Castillo de San Marcos"],
};

const footholds = {
  id: "u1-footholds",
  caption: "Some European colonies and settlements in North America north of Mexico, 1564 to 1608, with the European power and the year founded (present-day state lines shown)",
  alt: "Map of eastern and southwestern North America with present-day state lines. Places founded by Spain: St. Augustine in Florida, 1565, which lasted; and the colony of New Mexico on the upper Rio Grande, 1598, which lasted. Places founded by France: Fort Caroline in Florida, 1564, destroyed by Spain in 1565; and Quebec on the St. Lawrence River, 1608, which lasted. Places founded by England: Roanoke on the North Carolina coast, 1585 and 1587, abandoned and lost by 1590; and Jamestown in Virginia, 1607, which lasted.",
  bbox: [-110, 25, -60, 49], width: 720, height: 430, states: true,
  regions: [
    { name: "Atlantic Ocean", at: [-68.5, 33.5], size: 12 },
    { name: "Gulf of Mexico", at: [-86.5, 26.4], size: 11 },
    { name: "Rio Grande", at: [-104.4, 32.1], size: 9 },
    { name: "St. Lawrence River", at: [-66.5, 49.3], size: 9 },
  ],
  places: [
    { name: "St. Augustine (Spain) 1565", at: [-81.31, 29.9], kind: "major", label: "left" },
    { name: "Fort Caroline (France) 1564", at: [-81.5, 30.39], label: [7, 2] },
    { name: "Jamestown (England) 1607", at: [-76.78, 37.21], kind: "major", label: "left" },
    { name: "Roanoke (England) 1585, 1587", at: [-75.66, 35.9], label: "right" },
    { name: "New Mexico (Spain) 1598", at: [-106.07, 36.05], kind: "major", label: "right" },
    { name: "Quebec (France) 1608", at: [-71.21, 46.81], kind: "major", label: "left" },
  ],
  legend: [{ kind: "major", text: "Still held by its founders in 1610" }, { kind: "city", text: "Abandoned or destroyed by 1610" }],
  legendAt: "bottom-left", legendWidth: 260,
  checked: ["National Park Service, Timucuan Ecological and Historic Preserve, \"Chronology of Fort Caroline\" and \"Colony and Conflict\"; National Park Service, Castillo de San Marcos National Monument; National Park Service, Fort Raleigh National Historic Site, \"1587: The Lost Colony\" and \"History & Culture\"; National Park Service, Historic Jamestowne, \"First Permanent English Settlement\" and \"The First Residents of Jamestown\"","National Park Service, El Camino Real de Tierra Adentro timeline; Encyclopaedia Britannica, \"Juan de Oñate\" and \"Samuel de Champlain\"; The Canadian Encyclopedia, \"Champlain and the Founding of Quebec\""],
};

const exchange = {
  id: "u1-exchange",
  caption: "Some plants, animals, and diseases carried across the Atlantic Ocean after 1492",
  alt: "Map of the Atlantic world: the Americas on the left, Europe and Africa on the right. An arrow line crosses the ocean from the Americas to Europe and Africa, labeled with plants first grown in the Americas: maize (corn), potatoes, cassava (manioc), tomatoes, peanuts, and tobacco. A second line crosses from Europe and Africa to the Americas, labeled with plants, animals, and diseases from the Eastern Hemisphere: wheat, sugar, rice, bananas, horses, cattle, pigs, sheep, smallpox, measles, and malaria.",
  bbox: [-110, -25, 30, 55], width: 720, height: 460,
  regions: [
    { name: "THE AMERICAS", at: [-95, 40], size: 12 },
    { name: "EUROPE", at: [12, 50], size: 12 },
    { name: "AFRICA", at: [18, 8], size: 12 },
    { name: "Atlantic Ocean", at: [-38, 30], size: 11 },
    { name: "To Europe, Africa, and Asia:", at: [-38, 51.5], size: 11 },
    { name: "maize (corn), potatoes, cassava,", at: [-38, 48.6], size: 11 },
    { name: "tomatoes, peanuts, tobacco", at: [-38, 45.7], size: 11 },
    { name: "To the Americas:", at: [-25, 3], size: 11 },
    { name: "wheat, sugar, rice, bananas;", at: [-25, 0], size: 11 },
    { name: "horses, cattle, pigs, sheep;", at: [-25, -3], size: 11 },
    { name: "smallpox, measles, malaria", at: [-25, -6], size: 11 },
  ],
  routes: [
    { kind: "route", through: [[-75, 36], [-55, 38], [-35, 37], [-18, 38], [-9, 40]] },
    { kind: "route2", through: [[-12, 18], [-25, 11], [-40, 9], [-55, 12], [-62, 14]] },
  ],
  legend: [{ kind: "route", text: "From the Americas" }, { kind: "route2", text: "To the Americas" }],
  legendAt: "bottom-left", legendWidth: 190,
  checked: ["Encyclopaedia Britannica, \"Columbian Exchange\" (J. R. McNeill)","Britannica Kids, \"Columbian Exchange\" (Students)"],
};

const maize = {
  id: "u1-maize",
  caption: "Some large Native centers north of the Valley of Mexico before 1492, with approximate dates (present-day state lines shown)",
  alt: "Map of present-day United States and Mexico with present-day state lines. Marked places: Tenochtitlan, the Mexica capital in the Valley of Mexico; Chaco Canyon in present-day New Mexico, a center of Ancestral Puebloan great houses from about 850 to about 1150; the Mesa Verde cliff dwellings in present-day Colorado, built about 1180 to 1300; and Cahokia near the Mississippi River in present-day Illinois, at its largest about 1050 to 1150. The Great Basin in present-day Nevada and Utah and the Great Plains are labeled with no farming centers marked.",
  bbox: [-118, 16, -70, 45], width: 720, height: 470, states: true,
  regions: [
    { name: "Great Basin", at: [-116.6, 40.3], size: 11 },
    { name: "Great Plains", at: [-100.5, 41.6], size: 11 },
    { name: "Gulf of Mexico", at: [-90.5, 25.2], size: 11 },
  ],
  places: [
    { name: "Tenochtitlan (Mexica capital)", at: [-99.13, 19.43], kind: "major", label: "right" },
    { name: "Chaco Canyon, from c. 850", at: [-107.96, 36.06], kind: "major", label: [-8, 14] },
    { name: "Mesa Verde", at: [-108.49, 37.18], kind: "major", label: "left" },
    { name: "Cahokia, largest c. 1050 to 1150", at: [-90.06, 38.66], kind: "major", label: [-8, -8] },
  ],
  legend: [{ kind: "major", text: "Large center" }],
  legendAt: "bottom-left", legendWidth: 200,
  checked: ["National Park Service, Chaco Culture National Historical Park, \"History & Culture\"; Encyclopaedia Britannica, \"Chaco Culture National Historical Park\" and \"Mesa Verde National Park\"; National Park Service, Mesa Verde National Park, \"History & Culture\"","UNESCO World Heritage Centre, \"Cahokia Mounds State Historic Site\"; University of Illinois, Mythic Mississippi, \"Ancient Cahokia and the Mississippian Culture\"; Encyclopaedia Britannica, \"Tenochtitlan\" and \"Hernán Cortés\""],
};

export const maps = [entradas, footholds, exchange, maize];
