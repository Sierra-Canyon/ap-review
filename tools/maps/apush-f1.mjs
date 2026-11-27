// AP U.S. History Unit 1 maps for the topic quizzes and unit test (decks/apush-topic/t1*.js, decks/apush-mocks/h1a.js). Spec format: tools/build-maps.mjs.

const cortes = {
  id: "f1-cortes",
  caption: "The route of Hernán Cortés from Cuba to Tenochtitlan, 1519 (routes approximate)",
  alt: "Map of the Gulf of Mexico coast and central Mexico, with the western end of Cuba. A dashed sea route runs from western Cuba to the island of Cozumel off the Yucatan coast, then west along the Gulf coast to the Tabasco coast and north to Veracruz. A solid land route runs from Veracruz inland to Tlaxcala, Cholula, and Tenochtitlan, the Mexica capital in the Valley of Mexico.",
  bbox: [-102, 17.2, -83.5, 22.6], width: 720, height: 260,
  regions: [{ name: "Gulf of Mexico", at: [-91.5, 22.2], size: 12 }, { name: "Cuba", at: [-84.4, 22.9], size: 10 }],
  routes: [
    { kind: "sea", through: [[-84.95, 21.85], [-86.4, 21.0], [-86.8, 20.4], [-88.5, 21.4], [-90.5, 20.9], [-92.0, 19.2], [-92.7, 18.6], [-94.5, 18.9], [-96.1, 19.2]] },
    { kind: "route", through: [[-96.1, 19.2], [-96.4, 19.45], [-97.4, 19.35], [-98.2, 19.3], [-98.3, 19.06], [-99.0, 19.35], [-99.13, 19.43]] },
  ],
  places: [
    { name: "Cozumel", at: [-86.8, 20.4], label: "left" },
    { name: "Tabasco coast", at: [-92.7, 18.6], label: "below" },
    { name: "Veracruz", at: [-96.1, 19.2], label: [8, 14] },
    { name: "Tlaxcala", at: [-98.2, 19.3], label: [8, -12] },
    { name: "Cholula", at: [-98.3, 19.06], label: [4, 14] },
    { name: "Tenochtitlan", at: [-99.13, 19.43], kind: "major", label: [-4, -12] },
  ],
  legend: [{ kind: "sea", text: "By sea" }, { kind: "route", text: "On land" }],
  legendAt: "bottom-left", legendWidth: 120,
  checked: ["Encyclopaedia Britannica, \"Hernán Cortés\"", "The Mariners' Museum, Ages of Exploration, \"Hernando Cortés\"", "Encyclopedia.com, \"Hernán Cortés\"", "University of South Florida, Educational Technology Clearinghouse, \"Cortes in Mexico, 1519\""],
};

const voyages = {
  id: "f1-voyages",
  caption: "Three voyages to North America, 1497 to 1524 (routes approximate; Cabot's landfall is debated)",
  alt: "Map of the North Atlantic Ocean between Europe and North America. A solid line runs from Bristol, England, west across the northern Atlantic to a debated landfall in Newfoundland or Labrador, marked as John Cabot for England in 1497. A dashed line runs from Puerto Rico northwest to the east coast of Florida, marked as Juan Ponce de Leon for Spain in 1513. A second dashed line runs along the coast from North Carolina near Cape Fear north along the coast past New York Bay to Newfoundland, marked as Giovanni da Verrazzano for France in 1524.",
  bbox: [-88, 15, 4, 60], width: 720, height: 470,
  regions: [{ name: "Atlantic Ocean", at: [-40, 33], size: 14 }, { name: "Cabot, for England, 1497", at: [-30, 54.6], size: 11 }, { name: "Verrazzano, for France, 1524", at: [-45, 29.5], size: 11 }, { name: "Ponce de León, for Spain, 1513", at: [-67, 23], size: 11 }],
  routes: [
    { kind: "route", through: [[-2.6, 51.45], [-12, 52.5], [-25, 51.5], [-40, 49.5], [-52.7, 48.0]] },
    { kind: "route2", through: [[-66.1, 18.4], [-69.5, 20.5], [-74, 24.5], [-79, 27], [-80.9, 28.6]] },
    { kind: "sea", through: [[-77.9, 33.9], [-76, 36.5], [-74, 40.6], [-71.4, 41.5], [-67, 44.5], [-60, 46], [-53.5, 47.5]] },
  ],
  places: [
    { name: "Bristol", at: [-2.6, 51.45], label: "above" },
    { name: "Landfall, debated (Newfoundland or Labrador)", at: [-52.7, 48.0], label: [8, -8] },
    { name: "Cape Fear area", at: [-77.9, 33.9], label: [-6, 14] },
    { name: "New York Bay", at: [-74, 40.6], label: [-6, -8] },
    { name: "Puerto Rico", at: [-66.1, 18.4], label: "below" },
    { name: "Florida", at: [-80.9, 28.6], label: [-6, 14] },
  ],
  legend: [{ kind: "route", text: "England" }, { kind: "route2", text: "Spain" }, { kind: "sea", text: "France" }],
  legendAt: "bottom-right", legendWidth: 120,
  checked: ["Encyclopaedia Britannica, \"Giovanni da Verrazzano,\" and Britannica Kids, \"Giovanni da Verrazzano\"", "The Canadian Encyclopedia, \"John Cabot,\" and Heritage Newfoundland and Labrador, \"Evidence for a Northern Landfall\"", "World History Encyclopedia, \"Juan Ponce de León,\" and the Florida Historical Society, Florida Frontiers, \"Ponce de León Landed HERE!!\""],
};

const atlantic = {
  id: "f1-atlantic",
  caption: "Places in the Spanish and Portuguese Atlantic world, about 1500 to 1600 (routes approximate)",
  alt: "Map of the Atlantic Ocean with Europe, western Africa, the Caribbean, Mexico, and South America. Marked places include Seville in Iberia, the fort of Elmina on the Gold Coast, the island of Sao Tome, Luanda in Angola, Havana, Veracruz, Salvador in Brazil, and Potosi in the Andes. A solid line runs from Seville across the Atlantic and the Caribbean to Veracruz, and returns from Veracruz by way of Havana to Seville. A dashed line runs from Luanda to Salvador.",
  bbox: [-100, -23, 18, 44], width: 720, height: 500,
  regions: [{ name: "Atlantic Ocean", at: [-42, 8], size: 14 }, { name: "Caribbean Sea", at: [-78, 14.5], size: 10 }, { name: "Africa", at: [14, 12], size: 11 }],
  routes: [
    { kind: "route", through: [[-6.0, 37.4], [-15, 29], [-30, 22], [-50, 19], [-65, 18.3], [-75, 18.8], [-82, 20], [-96.1, 19.2]] },
    { kind: "route", through: [[-96.1, 19.2], [-90, 22.5], [-82.4, 23.1], [-75, 28], [-50, 38], [-20, 39], [-6.0, 37.4]] },
    { kind: "route2", through: [[13.2, -8.8], [-10, -10], [-38.5, -13.0]] },
  ],
  places: [
    { name: "Seville", at: [-6.0, 37.4], label: "right" },
    { name: "Elmina", at: [-1.35, 5.08], label: [-6, 12] },
    { name: "São Tomé", at: [6.7, 0.3], label: [-4, 12] },
    { name: "Luanda", at: [13.2, -8.8], label: [-6, 12] },
    { name: "Havana", at: [-82.4, 23.1], label: [-4, -8] },
    { name: "Veracruz", at: [-96.1, 19.2], label: "below" },
    { name: "Salvador", at: [-38.5, -13.0], label: "left" },
    { name: "Potosí", at: [-65.75, -19.6], label: "left" },
  ],
  legend: [{ kind: "route", text: "Spanish fleets" }, { kind: "route2", text: "Voyages carrying enslaved Africans" }],
  legendAt: "bottom-left", legendWidth: 230,
  checked: ["Encyclopaedia Britannica, \"Casa de Contratación,\" \"Spanish treasure fleet,\" \"Havana,\" \"Veracruz,\" \"Potosí,\" \"Elmina,\" \"Luanda,\" \"Salvador,\" and \"Sao Tome and Principe: History\"", "UNESCO World Heritage Centre, pages for Seville (Alcázar, Cathedral and Archivo de Indias), Old Havana, Potosí, Salvador de Bahia, and the Forts and Castles of Ghana", "In Motion: The African-American Migration Experience, \"The Transatlantic Slave Trade\" (Schomburg Center, New York Public Library)"],
};

const tordesillas = {
  id: "f1-tordesillas",
  caption: "Portuguese and Spanish voyages, 1492 to 1500, and the line agreed at Tordesillas in 1494 (routes approximate)",
  alt: "Map of the Atlantic Ocean, Africa, and the Indian Ocean. A north-south line in the Atlantic, west of the Cape Verde Islands and crossing the eastern part of South America, is marked as the Tordesillas line of 1494. A solid line shows Columbus sailing from Spain to the Bahamas in 1492. A dashed line shows Vasco da Gama sailing from Lisbon around Africa to Calicut in India in 1497 to 1498. A second dashed line shows Pedro Alvares Cabral sailing from Lisbon southwest to Brazil in 1500.",
  bbox: [-85, -38, 85, 48], width: 720, height: 430,
  regions: [{ name: "Atlantic Ocean", at: [-40, 12], size: 13 }, { name: "Indian Ocean", at: [68, -14], size: 12 }, { name: "Africa", at: [20, 4], size: 12 }],
  routes: [
    { kind: "route2", through: [[-46.6, 46], [-46.6, 30], [-46.6, 10], [-46.6, -10], [-46.6, -30], [-46.6, -38]] },
    { kind: "route", through: [[-6.9, 37.2], [-25, 28], [-50, 25], [-74.5, 24.1]] },
    { kind: "sea", through: [[-9.1, 38.7], [-18, 15], [-20, -5], [-5, -28], [18.5, -34.8], [34, -26], [40.5, -10], [45, 2], [60, 8], [75.8, 11.25]] },
    { kind: "sea", through: [[-9.1, 38.7], [-26, 15], [-36, -8], [-39, -16.4]] },
  ],
  places: [
    { name: "Lisbon", at: [-9.1, 38.7], label: "above" },
    { name: "Bahamas, 1492", at: [-74.5, 24.1], label: "above" },
    { name: "Brazil, 1500", at: [-39, -16.4], label: "right" },
    { name: "Cape of Good Hope", at: [18.5, -34.4], label: [-6, 12] },
    { name: "Calicut, 1498", at: [75.8, 11.25], label: "above" },
  ],
  legend: [{ kind: "route", text: "Columbus, 1492" }, { kind: "sea", text: "da Gama (1497) and Cabral (1500)" }, { kind: "route2", text: "Tordesillas line, 1494" }],
  legendAt: "bottom-left", legendWidth: 270,
  checked: ["Avalon Project, Treaty between Spain and Portugal concluded at Tordesillas, June 7, 1494", "UNESCO Memory of the World Register, Treaty of Tordesillas", "Encyclopaedia Britannica, \"Vasco da Gama\" and \"Pedro Álvares Cabral\"", "Britannica Kids, \"Vasco da Gama,\" \"Pedro Álvares Cabral,\" and \"Christopher Columbus\""],
};

const caribbean = {
  id: "f1-caribbean",
  caption: "Some Spanish settlements founded in the Caribbean and Mexico, 1493 to 1521 (Hispaniola dates are approximate) (present-day coastlines)",
  alt: "Map of the Caribbean Sea, the Gulf of Mexico, and the Isthmus of Panama. Marked places with the year the Spanish founded them: La Isabela on Hispaniola, 1493; Santo Domingo on Hispaniola, 1496 to 1498; Puerto Rico, 1508; Havana in western Cuba, 1519; Veracruz on the Gulf coast of Mexico, 1519; Panama City, 1519; and Mexico City on the site of Tenochtitlan, 1521. The settlements form a chain moving west from Hispaniola across the Caribbean to Mexico and Panama.",
  bbox: [-106, 7, -60, 27], width: 720, height: 400,
  regions: [{ name: "Caribbean Sea", at: [-80, 14], size: 12 }, { name: "Gulf of Mexico", at: [-91, 25], size: 11 }],
  places: [
    { name: "La Isabela, 1493", at: [-71.0, 19.9], label: [4, -12] },
    { name: "Santo Domingo, 1496 to 1498", at: [-69.9, 18.5], label: [-6, 16] },
    { name: "Puerto Rico, 1508", at: [-66.1, 18.4], label: [4, -12] },
    { name: "Havana, 1519", at: [-82.4, 23.1], label: [0, -10] },
    { name: "Veracruz, 1519", at: [-96.1, 19.2], label: [-6, 16] },
    { name: "Panama City, 1519", at: [-79.5, 8.97], label: "right" },
    { name: "Mexico City, 1521", at: [-99.13, 19.43], kind: "major", label: [-4, -12] },
  ],
  checked: ["Encyclopaedia Britannica, \"Isabella,\" \"Santo Domingo,\" \"Havana,\" \"Veracruz,\" \"Mexico City,\" and \"Hernán Cortés\"", "UNESCO World Heritage Centre, pages for the Colonial City of Santo Domingo, Old Havana, and Panamá Viejo, and the UNESCO article on La Isabela", "National Park Service, San Juan National Historic Site, history; Britannica Kids, \"Panama City\"; World History Encyclopedia, \"Juan Ponce de León\""],
};

export const maps = [cortes, voyages, atlantic, tordesillas, caribbean];
