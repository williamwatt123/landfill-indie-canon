const fs = require("fs");
const path = require("path");
const ExcelJS = require("exceljs");

// ======================================
// CONFIG
// ======================================

const EXCEL_FILE = path.join(
  __dirname,
  "../exports/New_Candidates.xlsx"
);

const SHEET_NAME =
  "New Candidates AI pass 2";

const TEMP_DIR = path.join(
  __dirname,
  "../temp-band-photos"
);

// ======================================
// MAIN
// ======================================

async function main() {

  const workbook =
    new ExcelJS.Workbook();

  await workbook.xlsx.readFile(
    EXCEL_FILE
  );

  const sheet =
    workbook.getWorksheet(
      SHEET_NAME
    );

  if (!sheet) {

    throw new Error(
      `Worksheet not found: ${SHEET_NAME}`
    );

  }

  const headers = {};

  sheet.getRow(1)
    .eachCell((cell, col) => {

      headers[
        String(cell.value)
          .trim()
          .toLowerCase()
      ] = col;

    });

  const slugCol =
    headers["slug"];

  if (!slugCol) {

    throw new Error(
      "Slug column not found"
    );

  }

  // ======================================
  // CREATE MISSING COLUMNS
  // ======================================

  let foundCol =
    headers[
      "serpi_artist_photo_found"
    ];

  let confidenceCol =
    headers[
      "serpi_artist_photo_confidence"
    ];

  let pathCol =
    headers[
      "serpi_artist_photo_path"
    ];

  let nextCol =
    sheet.getRow(1).cellCount + 1;

  if (!foundCol) {

    foundCol = nextCol++;

    sheet.getRow(1)
      .getCell(foundCol)
      .value =
      "serpi_artist_photo_found";

  }

  if (!confidenceCol) {

    confidenceCol =
      nextCol++;

    sheet.getRow(1)
      .getCell(confidenceCol)
      .value =
      "serpi_artist_photo_confidence";

  }

  if (!pathCol) {

    pathCol = nextCol++;

    sheet.getRow(1)
      .getCell(pathCol)
      .value =
      "serpi_artist_photo_path";

  }

  // ======================================
  // RECOVER RESULTS
  // ======================================

  let recovered = 0;

  for (
    let rowNum = 2;
    rowNum <= sheet.rowCount;
    rowNum++
  ) {

    const row =
      sheet.getRow(rowNum);

    const slug =
      String(
        row.getCell(
          slugCol
        ).value || ""
      ).trim();

    if (!slug) {
      continue;
    }

    const imageFile =
      path.join(
        TEMP_DIR,
        `${slug}.jpg`
      );

    if (
      fs.existsSync(
        imageFile
      )
    ) {

      const stats =
        fs.statSync(
          imageFile
        );

      const sizeKb =
        stats.size / 1024;

      row.getCell(
        foundCol
      ).value = "Y";

      row.getCell(
        confidenceCol
      ).value =
        sizeKb > 50
          ? "High"
          : "Medium";

      row.getCell(
        pathCol
      ).value =
        `images/bands/${slug}.jpg`;

      recovered++;

      console.log(
        `Recovered: ${slug}`
      );

    }

  }

  await workbook.xlsx.writeFile(
    EXCEL_FILE
  );

  console.log("");
  console.log(
    "====================="
  );
  console.log(
    `Recovered: ${recovered}`
  );
  console.log(
    "====================="
  );

}

main().catch(
  console.error
);