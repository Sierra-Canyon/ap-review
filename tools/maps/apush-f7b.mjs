// Map specs for AP U.S. History Unit 7 topic quizzes and test (7.9 to 7.15), drawn by tools/build-maps.mjs apush.
export const maps = [
  {
    id: "f7b-manhattan",
    caption: "Main sites of the Manhattan Project in the United States, 1942 to 1945 (present-day state lines shown; the shaded states hold the three secret wartime communities and the first test site)",
    alt: "Map of the contiguous United States with present-day state lines. Washington, New Mexico, and Tennessee are shaded. Four places are marked: Hanford in south-central Washington, Los Alamos in north-central New Mexico, the Trinity test site in south-central New Mexico, and Oak Ridge in eastern Tennessee.",
    bbox: [-125, 24.5, -66.9, 49.4], width: 680, height: 430, states: true,
    fill: [{ kind: "a", states: ["Washington", "New Mexico", "Tennessee"] }],
    places: [
      { name: "Hanford", at: [-119.5, 46.5], label: "below", kind: "major" },
      { name: "Los Alamos", at: [-106.3, 35.9], label: "above", kind: "major" },
      { name: "Trinity site (test, July 16, 1945)", at: [-106.5, 33.7], label: "below", kind: "battle" },
      { name: "Oak Ridge", at: [-84.3, 36.0], label: "above", kind: "major" },
    ],
    legend: [
      { kind: "a", text: "State with a Manhattan Project site" },
      { kind: "major", text: "Wartime community built for the project" },
      { kind: "battle", text: "Site of the first atomic test" },
    ],
    legendAt: "bottom-left", legendWidth: 270,
    checked: [
      "National Park Service, Manhattan Project National Historical Park (nps.gov/mapr)",
      "Encyclopaedia Britannica, \"Manhattan Project\" and \"Alamogordo\" (britannica.com/event/Manhattan-Project, britannica.com/place/Alamogordo)",
    ],
  },
];
