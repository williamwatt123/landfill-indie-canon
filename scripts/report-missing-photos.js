const fs = require("fs");
const path = require("path");

const bandsFolder = path.join(__dirname, "../_data/bands");
const photosFolder = path.join(__dirname, "../images/bands");

const jsonFiles = fs.readdirSync(bandsFolder)
  .filter(f => f.endsWith(".json"));

const photoFiles = new Set(
  fs.readdirSync(photosFolder)
    .filter(f => f.toLowerCase().endsWith(".jpg"))
    .map(f => path.parse(f).name)
);

const missing = [];

for (const file of jsonFiles) {
  const slug = path.parse(file).name;

  if (!photoFiles.has(slug)) {
    missing.push(slug);
  }
}

console.log("");
console.log("=== MISSING PHOTOS ===");
console.log("");

if (missing.length === 0) {
  console.log("✅ No missing photos found");
} else {
  missing.forEach(x => console.log(x));
}

console.log("");
console.log(`JSON files: ${jsonFiles.length}`);
console.log(`Photos: ${photoFiles.size}`);
console.log(`Missing: ${missing.length}`);
console.log("");