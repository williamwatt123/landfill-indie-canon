const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

// ======================================
// CONFIG
// ======================================

const JSON_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands";

const EXCEL_FILE =
  "C:/Users/willi/landfill-indie-canon/exports/metadata_updates.xlsx";

const BACKUP_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands_backup_metadata";

// ======================================
// SETUP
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
// LOAD WORKBOOK
// ======================================

const workbook =
  XLSX.readFile(EXCEL_FILE);

const worksheet =
  workbook.Sheets["data"];

if (!worksheet) {
  console.error(
    "Worksheet 'data' not found."
  );
  process.exit(1);
}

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
let warnings = [];

for (const row of rows) {

  const slug =
    String(row.slug || "")
      .trim();

  const field =
    String(row.field || "")
      .trim();

  const value =
    String(row.value || "")
      .trim();

  const action =
    String(row.Action || "")
      .trim()
      .toUpperCase();

  if (!slug || !field || !action) {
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

    // Backup file

    fs.copyFileSync(
      jsonPath,
      path.join(
        BACKUP_FOLDER,
        `${slug}.json`
      )
    );

    const json =
      JSON.parse(
        fs.readFileSync(
          jsonPath,
          "utf8"
        )
      );

    const fieldExists =
      Object.prototype.hasOwnProperty.call(
        json,
        field
      );

    if (!fieldExists) {

      warnings.push(
        `${slug}: field '${field}' not found`
      );

      continue;
    }

    const isArray =
      Array.isArray(
        json[field]
      );

    // ======================================
    // ADD
    // ======================================

    if (action === "A") {

      if (!isArray) {

        warnings.push(
          `${slug}: cannot ADD to non-array field '${field}'`
        );

        continue;
      }

      if (
        !json[field].includes(value)
      ) {

        json[field].push(value);

        console.log(
          `✓ Added '${value}' to ${field} (${slug})`
        );

      } else {

        console.log(
          `- Skipped '${value}' (already exists) (${slug})`
        );

      }

    }

    // ======================================
    // CLEAR
    // ======================================

    else if (action === "C") {

      if (isArray) {

        json[field] =
          json[field].filter(
            item => item !== value
          );

        console.log(
          `✓ Removed '${value}' from ${field} (${slug})`
        );

      } else {

        json[field] = "";

        console.log(
          `✓ Cleared ${field} (${slug})`
        );

      }

    }

    // ======================================
    // REPLACE
    // ======================================

    else if (action === "R") {

      if (isArray) {

        json[field] = [value];

      } else {

        json[field] = value;

      }

      console.log(
        `✓ Replaced ${field} (${slug})`
      );

    }

    else {

      warnings.push(
        `${slug}: unknown action '${action}'`
      );

      continue;
    }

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

  }

  catch (err) {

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

if (warnings.length) {

  console.log("");
  console.log("Warnings:");

  warnings.forEach(
    warning =>
      console.log(` - ${warning}`)
  );
}

console.log("");
console.log("Finished.");