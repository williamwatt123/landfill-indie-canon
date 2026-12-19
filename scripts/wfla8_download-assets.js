const fs = require("fs");
const path = require("path");
const axios = require("axios");
const ExcelJS = require("exceljs");
const sharp = require("sharp");

// ======================================================
// CONFIG
// ======================================================

const ROOT_DIR =
  path.join(__dirname, "..");

const EXCEL_FILE =
  path.join(
    ROOT_DIR,
    "exports",
    "New_Candidates.xlsx"
  );

const SHEET_NAME =
  "New Candidates AI pass 2";

const BAND_PHOTOS_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "band-photos"
  );

const ALBUM_ARTWORK_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "album-artwork"
  );

const TRACK_ARTWORK_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "track-artwork"
  );

// ======================================================
// FOLDERS
// ======================================================

[
  BAND_PHOTOS_DIR,
  ALBUM_ARTWORK_DIR,
  TRACK_ARTWORK_DIR
].forEach(folder => {

  fs.mkdirSync(
    folder,
    { recursive: true }
  );

});

// ======================================================
// HELPERS
// ======================================================

function slugify(text) {

  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

}

function fileExists(filepath) {

  return fs.existsSync(filepath);

}

async function downloadImage(
  url,
  outputFile
) {

  const response =
    await axios.get(
      url,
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
    .toFile(
      outputFile
    );

}

async function sleep(ms) {

  return new Promise(
    resolve =>
      setTimeout(
        resolve,
        ms
      )
  );

}

// ======================================================
// MAIN
// ======================================================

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
    .eachCell(
      (cell, col) => {

        headers[
          String(
            cell.value || ""
          )
            .trim()
            .toLowerCase()
        ] = col;

      }
    );

  const slugCol =
    headers["slug"];

  const trackCol =
    headers["track"];

  const albumCol =
    headers["key_album"];

  const artistImageCol =
    headers["discogs_artist_image"];

  const albumArtworkCol =
    headers[
      "discogs_album_artwork"
    ];

  const trackArtworkCol =
    headers[
      "discogs_track_artwork"
    ];

  let downloaded = 0;
  let skipped = 0;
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

    const slug =
      String(
        row.getCell(
          slugCol
        ).value || ""
      ).trim();

    const track =
      String(
        row.getCell(
          trackCol
        ).value || ""
      ).trim();

    const album =
      String(
        row.getCell(
          albumCol
        ).value || ""
      ).trim();

    const artistImage =
      String(
        row.getCell(
          artistImageCol
        ).value || ""
      ).trim();

    const albumArtwork =
      String(
        row.getCell(
          albumArtworkCol
        ).value || ""
      ).trim();

    let trackArtwork =
      String(
        row.getCell(
          trackArtworkCol
        ).value || ""
      ).trim();

    if (!slug) {
      continue;
    }

    console.log(
      `\n${slug}`
    );

    // ==================================
    // ARTIST PHOTO
    // ==================================

    if (artistImage) {

      const outputFile =
        path.join(
          BAND_PHOTOS_DIR,
          `${slug}.jpg`
        );

      if (
        fileExists(
          outputFile
        )
      ) {

        skipped++;

      } else {

        try {

          console.log(
            `Artist photo`
          );

          await downloadImage(
            artistImage,
            outputFile
          );

          downloaded++;

          await sleep(
            1000
          );

        } catch (err) {

          console.log(
            err.message
          );

          failed++;

        }

      }

    }

    // ==================================
    // ALBUM ARTWORK
    // ==================================

    if (
      album &&
      albumArtwork
    ) {

      const outputFile =
        path.join(
          ALBUM_ARTWORK_DIR,
          `${slug}-album-${slugify(album)}.jpg`
        );

      if (
        fileExists(
          outputFile
        )
      ) {

        skipped++;

      } else {

        try {

          console.log(
            `Album artwork`
          );

          await downloadImage(
            albumArtwork,
            outputFile
          );

          downloaded++;

          await sleep(
            1000
          );

        } catch (err) {

          console.log(
            err.message
          );

          failed++;

        }

      }

    }

    // ==================================
    // TRACK ARTWORK
    // ==================================

    if (
      !trackArtwork
    ) {

      trackArtwork =
        albumArtwork;

    }

    if (
      track &&
      trackArtwork
    ) {

      const outputFile =
        path.join(
          TRACK_ARTWORK_DIR,
          `${slug}-${slugify(track)}.jpg`
        );

      if (
        fileExists(
          outputFile
        )
      ) {

        skipped++;

      } else {

        try {

          console.log(
            `Track artwork`
          );

          await downloadImage(
            trackArtwork,
            outputFile
          );

          downloaded++;

          await sleep(
            1000
          );

        } catch (err) {

          console.log(
            err.message
          );

          failed++;

        }

      }

    }

  }

  console.log("");
  console.log(
    "===================="
  );

  console.log(
    `Downloaded: ${downloaded}`
  );

  console.log(
    `Skipped: ${skipped}`
  );

  console.log(
    `Failed: ${failed}`
  );

  console.log(
    "===================="
  );

}

main().catch(
  console.error
);