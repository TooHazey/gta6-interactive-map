// Community database schema for Leonida Explorer.
// Only reviewed, evidence-backed entries should be added to these collections.
// Coordinates are pixel positions on the currently configured community map image.
window.explorerDatabase = {
  vehicles: [],      // {id,name,vehicleType,region,x,y,description,evidence,status}
  missions: [],      // {id,name,missionType,region,x,y,walkthrough,evidence,status}
  collectibles: [],  // {id,name,collectibleType,region,x,y,steps,evidence,status}
  secrets: [],       // {id,name,region,x,y,discovery,requirements,evidence,status}
  activities: [],
  districts: []
};
window.explorerDatabaseEntries = [
  ...window.explorerDatabase.vehicles.map(v=>({...v,category:"vehicle"})),
  ...window.explorerDatabase.missions.map(v=>({...v,category:"mission"})),
  ...window.explorerDatabase.collectibles.map(v=>({...v,category:"collectible"})),
  ...window.explorerDatabase.secrets.map(v=>({...v,category:"secret"})),
  ...window.explorerDatabase.activities.map(v=>({...v,category:"activity"})),
  ...window.explorerDatabase.districts.map(v=>({...v,category:"region"}))
];
