// json-to-excel.js
// Converts bands.json → bands.xlsx

const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

// 1. Load JSON
const jsonPath = path.join(__dirname, "_data", "bands.json");
const bands = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

// 2. Convert arrays → comma-separated strings for Excel
const flatten = (obj) => {
  const copy = { ...obj };

  ["key_tracks", "similar_artists", "member_projects"].forEach((field) => {
    if (Array.isArray(copy[field])) {
      copy[field] = copy[field].join(", ");
    }
  });

  return copy;
};

// 3. Flatten all band objects
const rows = bands.map(flatten);

// 4. Create worksheet + workbook
const worksheet = XLSX.utils.json_to_sheet(rows);
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, "Bands");

// 5. Write Excel file
const outputPath = path.join(__dirname, "bands.xlsx");
XLSX.writeFile(workbook, outputPath);

console.log("✔ bands.xlsx generated successfully!");
