const fs = require("fs");
const path = require("path");
const axios = require("axios");
const ExcelJS = require("exceljs");

const TOKEN = "TNLUWqIprPewgelfzTnMEODFDXkZGpZGqhcAeoLq";

const headers = {
  Authorization: `Discogs token=${TOKEN}`,
  "User-Agent": "LandfillIndieCanon/1.0"
};

const bandsFolder = path.join(
  __dirname,
  "../_data/bands"
);

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function searchTrack(band, track) {

  try {

    const response = await axios.get(
      "https://api.discogs.com/database/search",
      {
        params: {
          track: track,
          artist: band
        },
        headers
      }
    );

    const result =
      response.data.results?.[0];

    if (!result) {
      return {};
    }

    return {
      title: result.title || "",
      type: result.type || "",
      url: result.uri
        ? `https://www.discogs.com${result.uri}`
        : "",
      artwork: result.cover_image || ""
    };

  } catch (err) {

    return {};
  }
}

async function main() {

  const workbook =
    new ExcelJS.Workbook();

  const sheet =
    workbook.addWorksheet(
      "Canonical Artwork"
    );

  sheet.columns = [
    { header: "Band", key: "band", width: 30 },
    { header: "Track", key: "track", width: 40 },
    { header: "Album", key: "album", width: 40 },

    { header: "Release Found", key: "title", width: 60 },

    { header: "Type", key: "type", width: 15 },

    { header: "Discogs URL", key: "url", width: 60 },

    { header: "Artwork URL", key: "artwork", width: 80 }
  ];

  const files =
    fs.readdirSync(bandsFolder)
      .filter(f => f.endsWith(".json"));

  for (const file of files) {

    const bandData =
      JSON.parse(
        fs.readFileSync(
          path.join(
            bandsFolder,
            file
          ),
          "utf8"
        )
      );

    console.log(
      `Searching ${bandData.band} - ${bandData.track}`
    );

    const result =
      await searchTrack(
        bandData.band,
        bandData.track
      );

    sheet.addRow({
      band: bandData.band,
      track: bandData.track,
      album: bandData.key_album,

      title: result.title || "",
      type: result.type || "",
      url: result.url || "",
      artwork: result.artwork || ""
    });

    await sleep(1100);
  }

  fs.mkdirSync(
    path.join(__dirname, "../exports"),
    { recursive: true }
  );

  await workbook.xlsx.writeFile(
    path.join(
      __dirname,
      "../exports",
      "canonical-track-artwork.xlsx"
    )
  );

  console.log("Done");
}

main();