// Part E: PlantPal Group App Data (5 plant objects)
export const plants = [
  { id: 1, name: "Monstera", location: "Living Room", daysSinceWater: 6, every: 7, sunlight: "Indirect" },
  { id: 2, name: "Snake Plant", location: "Bedroom", daysSinceWater: 10, every: 14, sunlight: "Low" },
  { id: 3, name: "Peace Lily", location: "Bathroom", daysSinceWater: 4, every: 4, sunlight: "Low" },
  { id: 4, name: "Fiddle Leaf Fig", location: "Living Room", daysSinceWater: 8, every: 7, sunlight: "Bright" },
  { id: 5, name: "Pothos", location: "Bedroom", daysSinceWater: 3, every: 7, sunlight: "Indirect" },
];


// Question 1 (map): What are the care status labels for each plant in the app?
const careLabels = plants.map(
  (plant) => `${plant.name} (${plant.location}) — ${plant.daysSinceWater}/${plant.every} days since water`
);
console.log("1. Plant Care Labels:", careLabels);

// Question 2 (filter): Which plants are overdue or due for watering today?
const plantsToWater = plants.filter((plant) => plant.daysSinceWater >= plant.every);
console.log("2. Plants Due for Watering Today:", plantsToWater);

// Question 3 (reduce): What is the average watering interval (in days) across all our plants?
const totalIntervalDays = plants.reduce((sum, plant) => sum + plant.every, 0);
const avgInterval = (totalIntervalDays / plants.length).toFixed(1);
console.log(`3. Average Watering Schedule: Every ${avgInterval} days`);