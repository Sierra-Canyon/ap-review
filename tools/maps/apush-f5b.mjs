// Map specs for AP U.S. History Unit 5 forms (quizzes 5.7 to 5.12 and the Unit 5 test), drawn by tools/build-maps.mjs apush.
// Coordinates are [longitude, latitude].

const battles = {
  id: "f5b-battles",
  caption: "Six turning points of the Civil War, 1861 to 1865 (present-day state lines shown)",
  alt: "Map of the eastern United States with present-day state lines. Six places are marked with battle symbols and dates: Fort Sumter in Charleston Harbor, South Carolina, April 1861; Antietam near Sharpsburg, Maryland, September 1862; Gettysburg, Pennsylvania, July 1863; Vicksburg, Mississippi, July 1863; Atlanta, Georgia, September 1864; and Appomattox Court House, Virginia, April 1865.",
  bbox: [-95, 28, -72, 41.5], width: 660, height: 460,
  states: true,
  places: [
    { name: "Fort Sumter, Apr. 1861", at: [-79.87, 32.75], kind: "battle", label: "right" },
    { name: "Antietam, Sept. 1862", at: [-77.74, 39.47], kind: "battle", label: [-8, -10] },
    { name: "Gettysburg, July 1863", at: [-77.23, 39.83], kind: "battle", label: "right" },
    { name: "Vicksburg, July 1863", at: [-90.88, 32.35], kind: "battle", label: "right" },
    { name: "Atlanta, Sept. 1864", at: [-84.39, 33.75], kind: "battle", label: "left" },
    { name: "Appomattox Court House, Apr. 1865", at: [-78.8, 37.38], kind: "battle", label: "left" },
  ],
  legend: [{ kind: "battle", text: "Battle, siege, or surrender" }],
  legendAt: "bottom-right",
  checked: ["American Battlefield Trust, battle pages for Fort Sumter, Antietam, Gettysburg, Vicksburg, Atlanta, and Appomattox Court House", "National Park Service, park pages for Fort Sumter, Antietam, Gettysburg, Vicksburg, Appomattox Court House, and the Chickamauga and Chattanooga account of Atlanta's capture"],
};

const districts = {
  id: "f5b-districts",
  caption: "The five military districts under the First Reconstruction Act, March 2, 1867 (present-day state lines shown; numbers give the district)",
  alt: "Map of the southern United States with present-day state lines. Ten former Confederate states are shaded solid and marked with the number of their military district: Virginia 1; North Carolina and South Carolina 2; Georgia, Alabama, and Florida 3; Mississippi and Arkansas 4; Louisiana and Texas 5. Tennessee is shaded gray and left without a number.",
  bbox: [-106.8, 24.5, -73.5, 40.8], width: 660, height: 440,
  states: true,
  fill: [
    { kind: "a", states: ["Virginia", "North Carolina", "South Carolina", "Georgia", "Alabama", "Florida", "Mississippi", "Arkansas", "Louisiana", "Texas"] },
    { kind: "c", states: ["Tennessee"] },
  ],
  regions: [
    { name: "1", at: [-78.6, 37.6], size: 15 }, { name: "2", at: [-79.9, 35.5], size: 15 }, { name: "2", at: [-80.9, 33.9], size: 15 },
    { name: "3", at: [-83.4, 32.7], size: 15 }, { name: "3", at: [-86.8, 32.8], size: 15 }, { name: "3", at: [-82.3, 28.3], size: 15 },
    { name: "4", at: [-89.7, 32.7], size: 15 }, { name: "4", at: [-92.4, 34.8], size: 15 },
    { name: "5", at: [-92.1, 31.0], size: 15 }, { name: "5", at: [-99.3, 31.4], size: 15 },
  ],
  legend: [{ kind: "a", text: "Placed in a military district" }, { kind: "c", text: "Tennessee, not placed in a district" }],
  legendAt: "bottom-right", legendWidth: 230,
  checked: ["Statutes at Large, 14 Stat. 428, \"An act to provide for the more efficient government of the rebel States,\" March 2, 1867 (govinfo.gov)", "National Park Service, Andrew Johnson National Historic Site, \"Congressional Reconstruction\""],
};

export const maps = [battles, districts];
