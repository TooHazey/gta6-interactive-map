// Sample locations for GTA 6 / Leonida map
// Coordinates are approximate pixel positions on the map image (x, y)
// Scale: map is roughly 1600x2200 for the overlay

const locations = [
  // Missions / Story related
  { name: "Starlet Motel", category: "mission", x: 480, y: 780, region: "Kelly County / Port Gellhorn", description: "Early story location. Missing persons posters in the office start the serial killer side quest. Chapter 2 area." },
  { name: "Key Lento Safehouse", category: "mission", x: 620, y: 1850, region: "Mariana County / Leonida Keys", description: "Jason's starting safehouse area. Prologue and Chapter 1 take place around the Keys." },
  { name: "Vice City Downtown", category: "mission", x: 1050, y: 980, region: "Vice-Dale County", description: "Major story hub in Chapters 3-4. Safehouses, banks, and key missions." },
  { name: "Y Hotel Safehouse", category: "mission", x: 1080, y: 920, region: "Vice City", description: "Later safehouse unlocked in Chapter 4." },

  // Secrets & Easter Eggs
  { name: "UFO Abduction Spot", category: "secret", x: 520, y: 720, region: "Kelly County", description: "Road northwest of Starlet Motel. Night event after 2 AM, alone. Trophy + permanent boosts." },
  { name: "Skunk Ape / Bigfoot", category: "secret", x: 450, y: 1100, region: "Grassrivers / Mariana", description: "Swamps south of Hamlet around Cottonmouth Lake. Night hunts. Starts from flyers." },
  { name: "President Russo's Bunkers", category: "secret", x: 1100, y: 850, region: "Downtown Vice City", description: "Starts with old man at Friends of Freedom memorial. Unique weapons and rewards." },
  { name: "Four Horsemen / Tallaloko", category: "secret", x: 680, y: 420, region: "Lummox / Leonard", description: "Underwater facility then Poppers store. Ritual room reward." },
  { name: "Hyde Island", category: "secret", x: 380, y: 180, region: "North Leonida", description: "Northern islands hunt. Secret area." },

  // Cars / Vehicles
  { name: "Randy's Cars Spawn", category: "car", x: 900, y: 1050, region: "Vice City area", description: "Specific rare cars that always spawn in fixed spots. Check community lists for exact models." },
  { name: "Paul Walker Eclipse Easter Egg", category: "car", x: 1150, y: 880, region: "Vespucci Island / Vice Beach", description: "Fast & Furious tribute vehicle spawn near Vice Beach." },
  { name: "Mod Shop / Moses", category: "car", x: 500, y: 760, region: "Port Gellhorn", description: "Car registration and sales location. Important for vehicle ownership." },

  // Collectibles (sample)
  { name: "Cocaine Flamingo Cluster", category: "collectible", x: 1020, y: 1000, region: "Vice City", description: "One of many flamingo collectibles. 125 total in the game." },
  { name: "Collectible Card Hotspot", category: "collectible", x: 600, y: 1600, region: "Leonida Keys", description: "Hard-to-reach cards often require boat or helicopter. 480 total cards." },
  { name: "WAiNK Scan Location", category: "collectible", x: 750, y: 1400, region: "Various", description: "QR/scan collectibles scattered across Leonida." },

  // Points of Interest
  { name: "Vice City International Airport (VCIA)", category: "poi", x: 850, y: 1050, region: "Vice-Dale County", description: "Major landmark and transportation hub." },
  { name: "Mount Kalaga National Park", category: "poi", x: 550, y: 300, region: "Lummox County", description: "Northern wilderness area. Hunting, hiking, secrets." },
  { name: "Port Gellhorn", category: "poi", x: 420, y: 700, region: "Kelly County", description: "Western town. Starlet Motel, garages, early story." },
  { name: "Ambrosia", category: "poi", x: 700, y: 500, region: "Leonard County", description: "Sugar mill town. Raceway nearby." },
  { name: "Grassrivers", category: "poi", x: 500, y: 1300, region: "Mariana County", description: "Swamp region with airboats, alligators, and Kingfishers gang." },
  { name: "Leonida Keys Bridge", category: "poi", x: 700, y: 1700, region: "Mariana County", description: "Long bridge connecting the Keys. Scenic and strategic." }
];
