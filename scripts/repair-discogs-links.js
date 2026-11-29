const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

// ======================================
// CONFIG
// ======================================

const JSON_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands";

const EXCEL_FILE =
  "C:/Users/willi/landfill-indie-canon/exports/track_metadata_update.xlsx";

const BACKUP_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands_backup_track_metadata";

// ======================================
// VALIDATION
// ======================================

if (!fs.existsSync(EXCEL_FILE)) {
  console.error("Spreadsheet not found.");
  process.exit(1);
}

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
// LOAD EXCEL
// ======================================

const workbook =
  XLSX.readFile(EXCEL_FILE);

const worksheet =
  workbook.Sheets[
    workbook.SheetNames[0]
  ];

const rows =
  XLSX.utils.sheet_to_json(
    worksheet,
    {
      defval: ""
    }
  );

// ======================================
// PROCESS
// ======================================

let updated = 0;
let missing = [];
let errors = [];

for (const row of rows) {

  const slug =
    String(
      row["slug"] || ""
    ).trim();

  if (!slug) {
    continue;
  }

  const jsonPath =
    path.join(
      JSON_FOLDER,
      `${slug}.json`
    );

  if (!fs.existsSync(jsonPath)) {
    missing.push(slug);
    continue;
  }

  try {

    // Backup original file

    fs.copyFileSync(
      jsonPath,
      path.join(
        BACKUP_FOLDER,
        `${slug}.json`
      )
    );

    // Load JSON

    const json =
      JSON.parse(
        fs.readFileSync(
          jsonPath,
          "utf8"
        )
      );

    // Spreadsheet values

    const confidence =
      String(
        row["confidence"] || ""
      ).trim();

    const trackDiscogs =
      String(
        row["Discogs URL"] || ""
      ).trim();

    // Update fields

    if (confidence) {
      json.confidence =
        confidence;
    }

    if (trackDiscogs) {
      json.key_track_discogs =
        trackDiscogs;
    }

    // Ensure fields exist even if blank

    if (
      !Object.hasOwn(
        json,
        "confidence"
      )
    ) {
      json.confidence = "";
    }

    if (
      !Object.hasOwn(
        json,
        "key_track_discogs"
      )
    ) {
      json.key_track_discogs = "";
    }

    // Save JSON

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
      `✓ Updated ${slug}`
    );

  } catch (err) {

    errors.push(slug);

    console.error(
      `✗ ${slug}`,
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

if (missing.length) {

  console.log("");
  console.log("Missing JSON files:");

  missing.forEach(
    slug =>
      console.log(` - ${slug}`)
  );
}

if (errors.length) {

  console.log("");
  console.log("Files with errors:");

  errors.forEach(
    slug =>
      console.log(` - ${slug}`)
  );
}

console.log("");
console.log("Finished.");
