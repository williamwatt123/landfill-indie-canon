const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

// ======================================
// CONFIG
// ======================================

const bandsFolder = path.join(
  __dirname,
  "../_data/bands"
);

const outputPath = path.join(
  __dirname,
  "../exports/bands.xlsx"
);

// ======================================
// LOAD JSON FILES
// ======================================

const bands = fs
  .readdirSync(bandsFolder)
  .filter(file => file.endsWith(".json"))
  .map(file => {

    const fullPath =
      path.join(
        bandsFolder,
        file
      );

    return JSON.parse(
      fs.readFileSync(
        fullPath,
        "utf8"
      )
    );

  });

// ======================================
// FLATTEN JSON
// ======================================

function flatten(record) {

  const output = {};

  Object.entries(record).forEach(
    ([key, value]) => {

      if (Array.isArray(value)) {

        output[key] =
          value.join(" | ");

      } else {

        output[key] = value;

      }

    }
  );

  return output;
}

// ======================================
// PREPARE ROWS
// ======================================

const rows =
  bands.map(flatten);

// ======================================
// CREATE WORKBOOK
// ======================================

const worksheet =
  XLSX.utils.json_to_sheet(rows);

const workbook =
  XLSX.utils.book_new();

XLSX.utils.book_append_sheet(
  workbook,
  worksheet,
  "Bands"
);

// ======================================
// ENSURE EXPORT FOLDER EXISTS
// ======================================

fs.mkdirSync(
  path.join(
    __dirname,
    "../exports"
  ),
  {
    recursive: true
  }
);

// ======================================
// SAVE FILE
// ======================================

XLSX.writeFile(
  workbook,
  outputPath
);

console.log(
  `✅ Excel generated successfully (${rows.length} bands)`
);

console.log(outputPath);