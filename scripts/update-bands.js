const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

// ======================================
// CONFIG
// ======================================

const JSON_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands";

const EXCEL_FILE =
  "C:/Users/willi/landfill-indie-canon/exports/bands_for_update.xlsx";

const BACKUP_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands_backup";

// ======================================
// SETUP
// ======================================

console.log(`Using spreadsheet: ${EXCEL_FILE}`);

if (!fs.existsSync(EXCEL_FILE)) {
  console.error("Spreadsheet not found.");
  process.exit(1);
}

if (!fs.existsSync(BACKUP_FOLDER)) {
  fs.mkdirSync(BACKUP_FOLDER, { recursive: true });
}

// ======================================
// HELPERS
// ======================================

function splitMultiValue(value) {
  if (!value) return [];

  return String(value)
    .split("|")
    .map((v) => v.trim())
    .filter(Boolean);
}

function updateTextField(row, columnName, json) {
  const value = row[columnName];

  if (
    value !== undefined &&
    value !== null &&
    String(value).trim() !== ""
  ) {
    json[columnName] = String(value).trim();
  }
}

// ======================================
// READ EXCEL
// ======================================

const workbook = XLSX.readFile(EXCEL_FILE);

const worksheet =
  workbook.Sheets[workbook.SheetNames[0]];

const rows = XLSX.utils.sheet_to_json(
  worksheet,
  { defval: "" }
);

// ======================================
// PROCESS
// ======================================

let updatedCount = 0;
let missingFiles = [];

for (const row of rows) {
  const slug = String(row.slug || "").trim();

  if (!slug) continue;

  const jsonPath = path.join(
    JSON_FOLDER,
    `${slug}.json`
  );

  if (!fs.existsSync(jsonPath)) {
    missingFiles.push(slug);
    continue;
  }

  try {
    // Backup first
    fs.copyFileSync(
      jsonPath,
      path.join(BACKUP_FOLDER, `${slug}.json`)
    );

    const json = JSON.parse(
      fs.readFileSync(jsonPath, "utf8")
    );

    // ==========================
    // ARRAY FIELDS
    // ==========================

    if (row.label) {
      json.label = splitMultiValue(row.label);
    }

    if (row.scene) {
      json.scene = splitMultiValue(row.scene);
    }

    if (row.genre) {
      json.genre = splitMultiValue(row.genre);
    }

    if (row.influences) {
      json.influences = splitMultiValue(
        row.influences
      );
    }

    // ==========================
    // TEXT FIELDS
    // ==========================

    updateTextField(
      row,
      "description",
      json
    );

    updateTextField(
      row,
      "commentary",
      json
    );

    updateTextField(
      row,
      "track_commentary",
      json
    );

    updateTextField(
      row,
      "album_commentary",
      json
    );

    // ==========================
    // SAVE
    // ==========================

    fs.writeFileSync(
      jsonPath,
      JSON.stringify(json, null, 2),
      "utf8"
    );

    updatedCount++;

    console.log(`✓ Updated ${slug}`);
  } catch (err) {
    console.error(
      `✗ Error updating ${slug}`,
      err.message
    );
  }
}

// ======================================
// SUMMARY
// ======================================

console.log("");
console.log("=======================");
console.log(`Updated: ${updatedCount}`);
console.log("=======================");

if (missingFiles.length) {
  console.log("");
  console.log("Missing JSON files:");

  missingFiles.forEach((slug) =>
    console.log(` - ${slug}`)
  );
}