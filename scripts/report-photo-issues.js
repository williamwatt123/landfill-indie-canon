const fs = require("fs");
const path = require("path");

const bandsFolder = path.join(__dirname, "../_data/bands");
const photosFolder = path.join(__dirname, "../images/bands");

const jsonFiles = fs.readdirSync(bandsFolder)
  .filter(f => f.endsWith(".json"));

const photoFiles = fs.readdirSync(photosFolder)
  .filter(f => f.toLowerCase().endsWith(".jpg"));

console.log("\n=== PHOTO AUDIT ===\n");

for (const file of jsonFiles) {

  const slug = path.parse(file).name;

  const exact = photoFiles.find(
    p => path.parse(p).name.toLowerCase() === slug.toLowerCase()
  );

  if (!exact) {
    console.log(`❌ ${slug}`);
  }
}

console.log("\nDone.");
