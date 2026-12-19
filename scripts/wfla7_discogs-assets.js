const fs = require("fs");
const path = require("path");
const axios = require("axios");
const ExcelJS = require("exceljs");

// ======================================
// CONFIG
// ======================================

const TOKEN = "TNLUWqIprPewgelfzTnMEODFDXkZGpZGqhcAeoLq";

const EXCEL_FILE =
  path.join(
    __dirname,
    "../exports/New_Candidates.xlsx"
  );

const SHEET_NAME =
  "New Candidates AI pass 2";

const HEADERS = {
  Authorization:
    `Discogs token=${TOKEN}`,
  "User-Agent":
    "LandfillIndieCanon/1.0"
};

// ======================================
// HELPERS
// ======================================

function verifyExcelWritable(
  filePath
) {

  try {

    const temp =
      `${filePath}.locktest`;

    fs.copyFileSync(
      filePath,
      temp
    );

    fs.unlinkSync(
      temp
    );

  } catch {

    throw new Error(
      `Excel file appears to be open:\n${filePath}`
    );

  }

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

function extractId(url) {

  if (!url) {
    return null;
  }

  const match =
    String(url)
      .match(/\/(artist|master|release)\/(\d+)/i);

  return match
    ? match[2]
    : null;

}

function getType(url) {

  if (!url) {
    return null;
  }

  if (
    url.includes("/artist/")
  ) {
    return "artist";
  }

  if (
    url.includes("/master/")
  ) {
    return "master";
  }

  if (
    url.includes("/release/")
  ) {
    return "release";
  }

  return null;

}

// ======================================
// DISCOGS LOOKUPS
// ======================================

async function getArtistImage(
  artistId
) {

  try {

    const response =
      await axios.get(
        `https://api.discogs.com/artists/${artistId}`,
        {
          headers:
            HEADERS
        }
      );

    const images =
      response.data.images || [];

    if (
      !images.length
    ) {
      return "";
    }

    return (
      images[0].uri ||
      images[0].resource_url ||
      ""
    );

  } catch (err) {

    console.log(
      `Artist ${artistId}: ${err.message}`
    );

    return "";

  }

}

async function getMasterArtwork(
  masterId
) {

  try {

    const response =
      await axios.get(
        `https://api.discogs.com/masters/${masterId}`,
        {
          headers:
            HEADERS
        }
      );

    return (
      response.data
        ?.images?.[0]?.uri ||
      ""
    );

  } catch (err) {

    console.log(
      `Master ${masterId}: ${err.message}`
    );

    return "";

  }

}

async function getReleaseArtwork(
  releaseId
) {

  try {

    const response =
      await axios.get(
        `https://api.discogs.com/releases/${releaseId}`,
        {
          headers:
            HEADERS
        }
      );

    return (
      response.data
        ?.images?.[0]?.uri ||
      ""
    );

  } catch (err) {

    console.log(
      `Release ${releaseId}: ${err.message}`
    );

    return "";

  }

}

// ======================================
// MAIN
// ======================================

async function main() {

  verifyExcelWritable(
    EXCEL_FILE
  );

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

  const headers =
    {};

  sheet.getRow(1)
    .eachCell(
      (
        cell,
        col
      ) => {

        headers[
          String(
            cell.value || ""
          )
          .trim()
          .toLowerCase()
        ] = col;

      }
    );

  function getOrCreateColumn(
    name
  ) {

    let col =
      headers[
        name.toLowerCase()
      ];

    if (!col) {

      col =
        sheet.getRow(1)
          .cellCount + 1;

      sheet
        .getRow(1)
        .getCell(col)
        .value = name;

      headers[
        name.toLowerCase()
      ] = col;

    }

    return col;

  }

  const discogsCol =
    headers["discogs"];

  const albumCol =
    headers["key_album_discogs"];

  const trackCol =
    headers["key_track_discogs"];

  const artistImageCol =
    getOrCreateColumn(
      "discogs_artist_image"
    );

  const albumArtworkCol =
    getOrCreateColumn(
      "discogs_album_artwork"
    );

  const trackArtworkCol =
    getOrCreateColumn(
      "discogs_track_artwork"
    );

  let updated = 0;

  for (
    let rowNum = 2;
    rowNum <= sheet.rowCount;
    rowNum++
  ) {

    const row =
      sheet.getRow(
        rowNum
      );

    const artistUrl =
      String(
        row.getCell(
          discogsCol
        ).value || ""
      );

    const albumUrl =
      String(
        row.getCell(
          albumCol
        ).value || ""
      );

    const trackUrl =
      String(
        row.getCell(
          trackCol
        ).value || ""
      );

    if (
      !artistUrl &&
      !albumUrl &&
      !trackUrl
    ) {

      continue;

    }

    console.log(
      `Row ${rowNum}`
    );

    // ==============================
    // ARTIST IMAGE
    // ==============================

    if (
      !row.getCell(
        artistImageCol
      ).value
    ) {

      const artistId =
        extractId(
          artistUrl
        );

      if (
        artistId
      ) {

        row.getCell(
          artistImageCol
        ).value =
          await getArtistImage(
            artistId
          );

        await sleep(
          2000
        );

      }

    }

    // ==============================
    // ALBUM ARTWORK
    // ==============================

    let albumArtwork =
      row.getCell(
        albumArtworkCol
      ).value || "";

    if (
      !albumArtwork &&
      albumUrl
    ) {

      const albumId =
        extractId(
          albumUrl
        );

      const albumType =
        getType(
          albumUrl
        );

      if (
        albumId
      ) {

        if (
          albumType ===
          "master"
        ) {

          albumArtwork =
            await getMasterArtwork(
              albumId
            );

        } else {

          albumArtwork =
            await getReleaseArtwork(
              albumId
            );

        }

        row.getCell(
          albumArtworkCol
        ).value =
          albumArtwork;

        await sleep(
          2000
        );

      }

    }

    // ==============================
    // TRACK ARTWORK
    // ==============================

    if (
      !row.getCell(
        trackArtworkCol
      ).value
    ) {

      let trackArtwork =
        "";

      if (
        trackUrl
      ) {

        const trackId =
          extractId(
            trackUrl
          );

        const trackType =
          getType(
            trackUrl
          );

        if (
          trackId
        ) {

          if (
            trackType ===
            "master"
          ) {

            trackArtwork =
              await getMasterArtwork(
                trackId
              );

          }
          else {

            trackArtwork =
              await getReleaseArtwork(
                trackId
              );

          }

        }

      }

      // Fallback to album artwork

      if (
        !trackArtwork
      ) {

        trackArtwork =
          albumArtwork;

      }

      row.getCell(
        trackArtworkCol
      ).value =
        trackArtwork;

      await sleep(
        2000
      );

    }

    updated++;

  }

  await workbook.xlsx.writeFile(
    EXCEL_FILE
  );

  console.log("");
  console.log(
    "===================="
  );

  console.log(
    `Updated: ${updated}`
  );

  console.log(
    "===================="
  );

}

main().catch(
  console.error
);