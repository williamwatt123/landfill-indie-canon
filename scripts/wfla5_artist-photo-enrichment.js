const fs = require("fs");
const path = require("path");
const axios = require("axios");
const ExcelJS = require("exceljs");

// ======================================
// CONFIG
// ======================================

const SERPAPI_API_KEY =
  "3cb395c854499296ab87b8f0f7c130e447ed7dff8eb669df06623bfb97a096ea";

const EXCEL_FILE =
  path.join(
    __dirname,
    "../exports/New_Candidates.xlsx"
  );

const SHEET_NAME =
  "New Candidates AI pass 2";

const TEMP_DIR =
  path.join(
    __dirname,
    "../temp-band-photos"
  );

if (
  !fs.existsSync(TEMP_DIR)
) {

  fs.mkdirSync(
    TEMP_DIR,
    {
      recursive: true
    }
  );

}

// ======================================
// HELPERS
// ======================================

function safeFileName(
  name
) {

  return name
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(
      /[^a-z0-9]+/g,
      "-"
    )
    .replace(
      /^-+|-+$/g,
      ""
    );

}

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

  const headers = {};

  sheet.getRow(1)
    .eachCell(
      (
        cell,
        col
      ) => {

        headers[
          String(
            cell.value
          )
          .trim()
          .toLowerCase()
        ] = col;

      }
    );

  const slugCol =
    headers["slug"];

const artistCol =
  headers["artist"] ||
  headers["band"];

  if (
    !slugCol ||
    !artistCol
  ) {

    throw new Error(
      "Artist or slug column not found"
    );

  }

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
    sheet.getRow(1)
      .cellCount + 1;

  if (!foundCol) {

    foundCol =
      nextCol++;

    sheet
      .getRow(1)
      .getCell(
        foundCol
      )
      .value =
      "serpi_artist_photo_found";

  }

  if (
    !confidenceCol
  ) {

    confidenceCol =
      nextCol++;

    sheet
      .getRow(1)
      .getCell(
        confidenceCol
      )
      .value =
      "serpi_artist_photo_confidence";

  }

  if (!pathCol) {

    pathCol =
      nextCol++;

    sheet
      .getRow(1)
      .getCell(
        pathCol
      )
      .value =
      "serpi_artist_photo_path";

  }

  let success = 0;
  let failed = 0;

  for (
    let rowNum = 2;
    rowNum <= sheet.rowCount;
    rowNum++
  ) {

    const row =
      sheet.getRow(
        rowNum
      );

    const artist =
      String(
        row.getCell(
          artistCol
        ).value || ""
      ).trim();

    const slug =
      String(
        row.getCell(
          slugCol
        ).value || ""
      ).trim();

    if (
      !artist ||
      !slug
    ) {

      continue;

    }

    const alreadyFound =
      String(
        row.getCell(
          foundCol
        ).value || ""
      )
      .trim()
      .toUpperCase();

    if (
      alreadyFound ===
      "Y"
    ) {

      continue;

    }

    const outputFile =
      path.join(
        TEMP_DIR,
        `${slug}.jpg`
      );

    console.log(
      `Searching: ${artist}`
    );

    try {

      const search =
        await axios.get(
          "https://serpapi.com/search",
          {
            params: {
              api_key:
                SERPAPI_API_KEY,
              engine:
                "google",
              tbm:
                "isch",
              q:
                `${artist} band photo`,
              num: 10
            }
          }
        );

      const images =
        search.data
          .images_results;

      let saved =
        false;

      for (
        const image of images
      ) {

        try {

          const url =
            image.original ||
            image.thumbnail;

          if (
            !url
          )
            continue;

          const response =
            await axios.get(
              url,
              {
                responseType:
                  "arraybuffer",
                timeout:
                  30000
              }
            );

          const sizeKb =
            response.data
              .length /
            1024;

          if (
            sizeKb < 5
          ) {

            continue;

          }

          fs.writeFileSync(
            outputFile,
            response.data
          );

          row.getCell(
            foundCol
          ).value =
            "Y";

         row.getCell(
  pathCol
).value =
  `${slug}.jpg`;

          row.getCell(
            confidenceCol
          ).value =
            sizeKb > 50
              ? "High"
              : "Medium";

          success++;
          saved = true;

          break;

        }
        catch {

          continue;

        }

      }

      if (
        !saved
      ) {

        row.getCell(
          foundCol
        ).value =
          "N";

        row.getCell(
          confidenceCol
        ).value =
          "None";

        failed++;

      }

    }
    catch {

      row.getCell(
        foundCol
      ).value =
        "N";

      row.getCell(
        confidenceCol
      ).value =
        "None";

      failed++;

    }

  }

  await workbook.xlsx.writeFile(
    EXCEL_FILE
  );

  console.log("");
  console.log(
    "================"
  );

  console.log(
    `Success: ${success}`
  );

  console.log(
    `Failed: ${failed}`
  );

  console.log(
    "================"
  );

}

main().catch(
  console.error
);