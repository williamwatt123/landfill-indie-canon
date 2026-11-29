const fs = require("fs");
const path = require("path");
const axios = require("axios");
const ExcelJS = require("exceljs");
const sharp = require("sharp");

const EXISTING_DIR =
  path.join(
    __dirname,
    "../images/artwork"
  );

fs.mkdirSync(
  EXISTING_DIR,
  { recursive: true }
);

function slugify(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function artworkExists(filename) {

  const exts = [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp"
  ];

  return exts.some(ext =>
    fs.existsSync(
      path.join(
        EXISTING_DIR,
        `${filename}${ext}`
      )
    )
  );
}

async function main() {

  const workbook =
    new ExcelJS.Workbook();

  await workbook.xlsx.readFile(
    path.join(
      __dirname,
      "../exports/album_artwork.xlsx"
    )
  );

  const sheet =
    workbook.getWorksheet(1);

  let downloaded = 0;
  let skipped = 0;
  let failed = 0;

  for (
    let i = 2;
    i <= sheet.rowCount;
    i++
  ) {

    const row =
      sheet.getRow(i);

    const slug =
      row.getCell(1).value;

    const band =
      row.getCell(2).value;

    const album =
      row.getCell(4).value;

    const artworkUrl =
      row.getCell(9).value;

    if (
      !slug ||
      !album ||
      !artworkUrl
    ) {
      failed++;
      continue;
    }

    const filename =
      `album-${slugify(album)}`;

    if (
      artworkExists(filename)
    ) {

      console.log(
        `SKIP existing: ${filename}`
      );

      skipped++;
      continue;
    }

    const outputFile =
      path.join(
        EXISTING_DIR,
        `${filename}.jpg`
      );

    try {

      console.log(
        `Downloading ${band} - ${album}`
      );

      const response =
        await axios.get(
          artworkUrl,
          {
            responseType:
              "arraybuffer",
            headers: {
              "User-Agent":
                "Mozilla/5.0",
              "Referer":
                "https://www.discogs.com/"
            }
          }
        );

      await sharp(
        response.data
      )
        .jpeg({
          quality: 90
        })
        .toFile(outputFile);

      downloaded++;

    } catch (err) {

      console.log(
        `FAILED ${album}`
      );

      console.log(
        err.message
      );

      failed++;
    }
  }

  console.log("");
  console.log("==========");
  console.log(
    `Downloaded: ${downloaded}`
  );
  console.log(
    `Skipped: ${skipped}`
  );
  console.log(
    `Failed: ${failed}`
  );
  console.log("==========");
}

main();