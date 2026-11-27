// Practice Exam 2 map specs (decks/whap-exams/e2.js, set whe2-s14). Format: see the top of tools/build-maps.mjs.

const korea = {
  id: "e2-korea",
  caption: "The Korean War, 1950 to 1953: the 38th parallel, key places, and the year and month of each event (routes approximate)",
  alt: "Map of the Korean peninsula. A dashed line runs across the peninsula along the 38th parallel, the line between the Soviet and American occupation zones set in 1945 and the border between North and South Korea. In the south, Busan, the port where United Nations forces held the Pusan Perimeter in the summer of 1950, and Incheon, where United Nations forces landed in September 1950. North of the line, Pyongyang, the North Korean capital, taken by United Nations forces in October 1950, and Hungnam on the east coast, from which United Nations forces were evacuated in December 1950. At the Yalu River on the Chinese border, Sinuiju, near where Chinese forces crossed into Korea in October 1950. Seoul, the South Korean capital, is also marked, and Panmunjom, near the 38th parallel, is where the armistice was signed in July 1953. The label CHINA covers the land north of the Yalu River.",
  bbox: [123.6, 33.2, 131.4, 41.6], width: 520, height: 620,
  regions: [
    { name: "CHINA", at: [126.2, 41.25], size: 12 }, { name: "NORTH KOREA", at: [127.0, 39.55], size: 11 },
    { name: "SOUTH KOREA", at: [127.9, 36.4], size: 11 }, { name: "Yellow Sea", at: [124.4, 36.8], size: 10 },
    { name: "Sea of Japan", at: [130.2, 39.3], size: 10 },
  ],
  routes: [
    // the 38th parallel (the line between the occupation zones of 1945)
    { kind: "route2", through: [[124.6, 38.0], [127.0, 38.0], [129.5, 38.0]] },
  ],
  places: [
    { name: "Sinuiju: Chinese forces cross the Yalu River, October 1950", at: [124.4, 40.1], kind: "battle", label: "right" },
    { name: "Pyongyang: taken by United Nations forces, October 1950", at: [125.75, 39.02], kind: "major", label: "right" },
    { name: "Hungnam: United Nations evacuation, December 1950", at: [127.62, 39.83], kind: "battle", label: "right" },
    { name: "Panmunjom: armistice signed, July 1953", at: [126.68, 37.96], label: [8, -14] },
    { name: "Seoul", at: [126.98, 37.57], kind: "major", label: "right" },
    { name: "Incheon: landing, September 1950", at: [126.7, 37.46], kind: "battle", label: "left" },
    { name: "Busan: Pusan Perimeter held, summer 1950", at: [129.08, 35.18], kind: "battle", label: "left" },
  ],
  legend: [{ kind: "route2", text: "38th parallel" }, { kind: "major", text: "Capital" }, { kind: "battle", text: "Landing, crossing, or evacuation" }, { kind: "city", text: "Armistice site" }],
  legendAt: "bottom-right", legendWidth: 210,
  checked: [
    "Wikipedia, \"Korean War\" (invasion of June 25, 1950; Inchon landing, September 15, 1950; Pyongyang taken October 19, 1950, the day Chinese forces began crossing the Yalu; evacuation from Hungnam by December 24, 1950; Pusan Perimeter), checked against its cited sources",
    "Wikipedia, \"Korean Armistice Agreement\" (signed at Panmunjom, July 27, 1953; Military Demarcation Line and Demilitarized Zone near the 38th parallel), checked against its cited sources",
  ],
};

export const maps = [korea];
