const fs = require("fs");
const path = require("path");

// ======================================
// CONFIG
// ======================================

const JSON_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands";

const BACKUP_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands_backup_tags";

// ======================================
// SETUP
// ======================================

if (!fs.existsSync(JSON_FOLDER)) {
  console.error("JSON folder not found.");
  process.exit(1);
}

if (!fs.existsSync(BACKUP_FOLDER)) {
  fs.mkdirSync(
    BACKUP_FOLDER,
    { recursive: true }
  );
}

// ======================================
// PROCESS
// ======================================

const files = fs
  .readdirSync(JSON_FOLDER)
  .filter(file => file.endsWith(".json"));

let updated = 0;

for (const file of files) {

  const jsonPath =
    path.join(JSON_FOLDER, file);

  try {

    // Backup original file

    fs.copyFileSync(
      jsonPath,
      path.join(
        BACKUP_FOLDER,
        file
      )
    );

    const json =
      JSON.parse(
        fs.readFileSync(
          jsonPath,
          "utf8"
        )
      );

    const oldTags =
      Array.isArray(json.tag)
        ? json.tag
        : [];

    const newTags =
      Array.isArray(json.tags)
        ? json.tags
        : [];

    // Merge both arrays and remove duplicates

    json.tags = [
      ...new Set([
        ...newTags,
        ...oldTags
      ])
    ];

    // Remove old field

    delete json.tag;

    fs.writeFileSync(
      jsonPath,
      JSON.stringify(
        json,
        null,
        2
      ),
      "utf8"
    );

    updated++;

    console.log(
      `✓ Updated ${json.slug || file}`
    );

  } catch (err) {

    console.error(
      `✗ ${file}`,
      err.message
    );

  }
}

// ======================================
// SUMMARY
// ======================================

console.log("");
console.log("=======================");
console.log(`Updated: ${updated}`);
console.log("=======================");
console.log("Finished.");