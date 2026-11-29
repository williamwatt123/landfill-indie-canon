const fs = require("fs");
const path = require("path");

const bandsDir = "C:/Users/willi/landfill-indie-canon/_data/bands";

function splitToArray(value) {
  if (!value || typeof value !== "string") {
    return [];
  }

  return value
    .split("/")
    .map(item => item.trim())
    .filter(Boolean);
}

function categoryToGenre(category) {
  if (!category || typeof category !== "string") {
    return [];
  }

  return [
    category
      .replace(/-/g, " ")
      .trim()
  ];
}

const files = fs
  .readdirSync(bandsDir)
  .filter(file => file.endsWith(".json"));

console.log(`Found ${files.length} files`);

for (const file of files) {
  const filePath = path.join(bandsDir, file);

  try {
    const band = JSON.parse(
      fs.readFileSync(filePath, "utf8")
    );

    // Country -> array
    if (typeof band.country === "string") {
      band.country = splitToArray(band.country);
    }

    // Label -> array
    if (typeof band.label === "string") {
      band.label = splitToArray(band.label);
    }

    // Add genre field from category
    if (!band.genre) {
      band.genre = categoryToGenre(band.category);
    }

    // Reset scene
    band.scene = [];

    // Add empty tag field
    if (!band.tag) {
      band.tag = [];
    }

    fs.writeFileSync(
      filePath,
      JSON.stringify(band, null, 2),
      "utf8"
    );

    console.log(`Updated ${file}`);

  } catch (err) {
    console.error(`Failed: ${file}`);
    console.error(err.message);
  }
}

console.log("Done.");