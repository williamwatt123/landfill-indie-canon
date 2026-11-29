const fs = require("fs");
const path = require("path");
const axios = require("axios");
const ExcelJS = require("exceljs");
const sharp = require("sharp");

const EXISTING_DIR =
  path.join(__dirname, "../images/artwork");

const DOWNLOAD_DIR =
  path.join(
    __dirname,
    "../temp-assets/canonical-artwork"
  );

fs.mkdirSync(
  DOWNLOAD_DIR,
  { recursive: true }
);

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function artworkExists(slug) {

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
        `${slug}${ext}`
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
      "../exports/canonical-track-artwork.xlsx"
    )
  );

  const sheet =
    workbook.getWorksheet(
      "Canonical Artwork"
    );

  let downloaded = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 2; i <= sheet.rowCount; i++) {

    const row = sheet.getRow(i);

    const band =
      row.getCell(1).value;

    const track =
      row.getCell(2).value;

    const artworkUrl =
      row.getCell(7).value;

    if (!track || !artworkUrl) {
      failed++;
      continue;
    }

    if (
      artworkUrl.includes("spacer.gif")
    ) {
      failed++;
      continue;
    }

    const slug =
      slugify(track);

    if (
      artworkExists(slug)
    ) {

      console.log(
        `SKIP existing: ${slug}`
      );

      skipped++;
      continue;
    }

    const outputFile =
      path.join(
        DOWNLOAD_DIR,
        `${slug}.jpg`
      );

    try {

      console.log(
        `Downloading ${band} - ${track}`
      );

      const response =
  await axios.get(
    artworkUrl,
    {
      responseType: "arraybuffer",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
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
    `FAILED ${track}`
  );

  console.log(err.message);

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