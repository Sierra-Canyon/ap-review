// Map specs for AP World History Practice Exam 1 (decks/whap-exams/e1.js), tag e1. Drawn by tools/build-maps.mjs.
// Coordinates are [longitude, latitude]. Routes are approximate lines, and the legends say so.

const partition = {
  id: "e1-partition",
  caption: "The partition of British India, August 1947: the two new states and some of their cities (borders not drawn). Lahore and Amritsar, about 50 kilometers apart, ended up in different states.",
  alt: "Map of South Asia in 1947. The region marked WEST PAKISTAN holds Karachi and Lahore. The region marked INDIA holds New Delhi, Amritsar, and Calcutta. The region marked EAST PAKISTAN, in eastern Bengal, holds Dhaka, and it lies far to the east of West Pakistan with India between them. Lahore, in West Pakistan, and Amritsar, in India, are close together in the Punjab.",
  bbox: [60, 6, 96, 38], width: 640, height: 560,
  regions: [
    { name: "WEST PAKISTAN", at: [67.5, 29.5], size: 12 },
    { name: "INDIA", at: [79, 21.5], size: 15 },
    { name: "EAST PAKISTAN", at: [91.3, 24.9], size: 10 },
    { name: "Arabian Sea", at: [66.5, 14], size: 11 },
    { name: "Bay of Bengal", at: [88.5, 14], size: 11 },
  ],
  places: [
    { name: "Karachi", at: [67.01, 24.86], label: "right" },
    { name: "Lahore", at: [74.35, 31.55], label: "left" },
    { name: "Amritsar", at: [74.87, 31.63], label: "right" },
    { name: "New Delhi", at: [77.21, 28.61], kind: "major", label: "right" },
    { name: "Calcutta", at: [88.36, 22.57], kind: "major", label: "left" },
    { name: "Dhaka", at: [90.41, 23.81], kind: "major", label: "right" },
  ],
  legend: [{ kind: "major", text: "Capital or large city" }, { kind: "city", text: "Other city" }],
  legendAt: "bottom-left", legendWidth: 250,
  checked: [
    "Wikipedia, \"Partition of India\" (independence on August 14 and 15, 1947; West Punjab and East Punjab; Calcutta in India) and \"East Pakistan\" (Dhaka its capital)",
    "Wikipedia, \"Karachi\" and \"Lahore\" (cities in Pakistan's west) and \"Amritsar\" (a city in the Indian Punjab)",
  ],
};

const suez = {
  id: "e1-suez",
  caption: "Two sea routes from London to Bombay after the Suez Canal opened in 1869 (routes approximate)",
  alt: "Map from Britain to India. One line runs south from London along the Atlantic coast of Africa, around the Cape of Good Hope, and northeast across the Indian Ocean to Bombay. A second, much shorter line runs from London through the Strait of Gibraltar and the Mediterranean to Port Said, through the Suez Canal to Suez, down the Red Sea past Aden, and across the Arabian Sea to Bombay.",
  bbox: [-20, -38, 80, 56], width: 640, height: 600,
  regions: [
    { name: "AFRICA", at: [20, 8], size: 14 },
    { name: "Atlantic Ocean", at: [-15, -15], size: 11 },
    { name: "Indian Ocean", at: [62, -22], size: 11 },
    { name: "Arabian Sea", at: [64, 10], size: 10 },
    { name: "Mediterranean Sea", at: [17, 34.5], size: 9 },
  ],
  routes: [
    { kind: "route2", through: [[-0.12, 51.5], [1.4, 51.2], [-1, 49.6], [-6, 47], [-10, 40], [-12, 32], [-18.5, 21], [-19, 14.7], [-17, 9.5], [-13, 5.5], [-6, 3.2], [1, 3.6], [6, 2], [7.8, -1], [10.3, -6], [11.4, -12], [10.4, -18], [12.4, -24], [15, -30], [18, -35.5], [27, -35.5], [40, -34], [52, -28], [58, -18], [62, -5], [67, 8], [72, 17.5]] },
    { kind: "route", through: [[-0.12, 51.5], [1.4, 51.2], [-1, 49.6], [-6, 47], [-9.5, 43], [-9.8, 37], [-6.5, 35.9], [-5.35, 35.95], [0, 37.4], [8, 38.3], [11.5, 37.7], [13, 36.6], [15.5, 35.3], [20, 34.5], [25, 33.6], [30, 33], [32.3, 31.6], [32.3, 31.26], [32.55, 30.0], [32.7, 29.6], [33.3, 28.3], [34.3, 27.6], [35.6, 25], [37.6, 21], [40, 17], [42, 14.2], [43.4, 12.7], [45, 12.3], [52, 13], [60, 15], [67, 17], [72, 18.3]] },
  ],
  places: [
    { name: "London", at: [-0.12, 51.5], kind: "major", label: "left" },
    { name: "Gibraltar", at: [-5.35, 36.14], label: "below" },
    { name: "Port Said", at: [32.3, 31.26], kind: "major", label: "right" },
    { name: "Suez", at: [32.55, 29.97], kind: "major", label: "right" },
    { name: "Aden", at: [45.03, 12.78], label: "above" },
    { name: "Bombay", at: [72.83, 18.97], kind: "major", label: "above" },
    { name: "Cape Town", at: [18.42, -33.92], label: "right" },
  ],
  legend: [{ kind: "route2", text: "Route around Africa" }, { kind: "route", text: "Route through the Suez Canal" }, { kind: "major", text: "Port or capital" }, { kind: "city", text: "Other port" }],
  legendAt: "bottom-left", legendWidth: 230,
  checked: [
    "Wikipedia, \"Suez Canal\" (opened November 17, 1869; Port Said and Suez at its ends; the canal avoids the voyage around the Cape of Good Hope)",
    "Wikipedia, \"Aden\" (a British port and coaling station on the route to India) and \"Cape Town\" and \"Gibraltar\"",
  ],
};

export const maps = [partition, suez];
