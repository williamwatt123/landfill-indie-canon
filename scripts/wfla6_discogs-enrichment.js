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

function makeDiscogsUrl(
  uri
) {

  if (!uri) {
    return "";
  }

  return `https://www.discogs.com${uri}`;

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

// ======================================
// DISCOGS SEARCHES
// ======================================

async function searchAlbum(
  artist,
  album
) {

  try {

    const response =
      await axios.get(
        "https://api.discogs.com/database/search",
        {
          params: {
            artist,
            release_title:
              album,
            type:
              "master"
          },
          headers:
            HEADERS
        }
      );

    const result =
      response.data.results?.[0];

    if (!result) {
      return null;
    }

    return {
      masterId:
        result.master_id ||
        result.id,
      masterUrl:
        result.uri
          ? makeDiscogsUrl(
              result.uri
            )
          : "",
      confidence:
        "High"
    };

  } catch (err) {

    console.log(
      err.message
    );

    return null;

  }

}

async function getMasterDetails(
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

    const master =
      response.data;

    const artist =
      master.artists?.[0];

    if (!artist) {
      return {};
    }

    return {

artistUrl:
  artist.resource_url
    ? artist.resource_url
        .replace(
          "https://api.discogs.com/artists/",
          "https://www.discogs.com/artist/"
        )
    : "",

      artistName:
        artist.name || ""

    };

  } catch (err) {

    console.log(
      err.message
    );

    return {};

  }

}

async function searchTrack(
  artist,
  track
) {

  try {

    const response =
      await axios.get(
        "https://api.discogs.com/database/search",
        {
          params: {
            artist,
            track
          },
          headers:
            HEADERS
        }
      );

const results =
  response.data.results || [];

if (!results.length) {
  return "";
}

// Prefer master releases first
const masterMatch =
  results.find(
    r =>
      r.type === "master"
  );

if (masterMatch) {

  return masterMatch.uri
    ? makeDiscogsUrl(
        masterMatch.uri
      )
    : "";

}

// Fallback to first result
const result =
  results[0];

return result.uri
  ? makeDiscogsUrl(
      result.uri
    )
  : "";

  } catch {

    return "";

  }

}

async function searchArtistOnly(
  artist
) {

  try {

    const response =
      await axios.get(
        "https://api.discogs.com/database/search",
        {
          params: {
            q: artist,
            type:
              "artist"
          },
          headers:
            HEADERS
        }
      );

    const result =
      response.data.results?.[0];

    if (!result) {
      return null;
    }

    return {
      artistUrl:
        result.uri
          ? makeDiscogsUrl(
              result.uri
            )
          : "",
      confidence:
        "Low"
    };

  } catch {

    return null;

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
        .value =
          name;

      headers[
        name.toLowerCase()
      ] = col;

    }

    return col;

  }

  const bandCol =
    headers["band"];

  const trackCol =
    headers["track"];

  const albumCol =
    headers["key_album"];

  const discogsCol =
    getOrCreateColumn(
      "discogs"
    );

  const albumDiscogsCol =
    getOrCreateColumn(
      "key_album_discogs"
    );

  const trackDiscogsCol =
    getOrCreateColumn(
      "key_track_discogs"
    );

  const confidenceCol =
    getOrCreateColumn(
      "discogs_confidence"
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

    const band =
      String(
        row.getCell(
          bandCol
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

    if (!band) {
      continue;
    }

    console.log(
      `Searching: ${band}`
    );

    let confidence =
      "Not Found";

    // ==============================
    // PRIMARY ROUTE
    // Artist + Album
    // ==============================

    if (album) {

      const albumMatch =
        await searchAlbum(
          band,
          album
        );

      if (
        albumMatch
      ) {

        row.getCell(
          albumDiscogsCol
        ).value =
          albumMatch.masterUrl;

        const artistInfo =
          await getMasterDetails(
            albumMatch.masterId
          );
		  
		 await sleep(1500);

        if (
          artistInfo.artistUrl
        ) {

          row.getCell(
            discogsCol
          ).value =
            artistInfo.artistUrl;

        }

        confidence =
          "High";

      }

      await sleep(
        1100
      );

    }

    // ==============================
    // TRACK SEARCH
    // ==============================

    const trackUrl =
      await searchTrack(
        band,
        track
      );

    if (
      trackUrl
    ) {

      row.getCell(
        trackDiscogsCol
      ).value =
        trackUrl;

      if (
        confidence ===
        "Not Found"
      ) {

        confidence =
          "Medium";

      }

    }

    await sleep(
      2000
    );

    // ==============================
    // LAST RESORT
    // ==============================

    if (
      confidence ===
      "Not Found"
    ) {

      const artistMatch =
        await searchArtistOnly(
          band
        );

      if (
        artistMatch
      ) {

        row.getCell(
          discogsCol
        ).value =
          artistMatch.artistUrl;

        confidence =
          "Low";

      }

    }

    row.getCell(
      confidenceCol
    ).value =
      confidence;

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