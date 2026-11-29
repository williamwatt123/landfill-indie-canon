const fs = require("fs");
const path = require("path");
const axios = require("axios");
const ExcelJS = require("exceljs");

const TOKEN = "TNLUWqIprPewgelfzTnMEODFDXkZGpZGqhcAeoLq";

const bandsFolder = path.join(__dirname, "../_data/bands");

const headers = {
  Authorization: `Discogs token=${TOKEN}`,
  "User-Agent": "LandfillIndieCanon/1.0"
};

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function searchArtist(bandName) {

  try {

    const response = await axios.get(
      "https://api.discogs.com/database/search",
      {
        params: {
          q: bandName,
          type: "artist"
        },
        headers
      }
    );

    const result = response.data.results?.[0];

    if (!result) {
      return {};
    }

    return {
      artistId: result.id,
      artistTitle: result.title,
      artistUrl: result.uri
        ? `https://www.discogs.com${result.uri}`
        : ""
    };

  } catch (err) {

    return {};
  }
}

async function searchAlbum(bandName, albumName) {

  if (!albumName) {
    return {};
  }

  try {

    const response = await axios.get(
      "https://api.discogs.com/database/search",
      {
        params: {
          release_title: albumName,
          artist: bandName,
          type: "master"
        },
        headers
      }
    );

    const result = response.data.results?.[0];

    if (!result) {
      return {};
    }

    return {
      albumId: result.id,
      albumTitle: result.title,
      albumUrl: result.uri
        ? `https://www.discogs.com${result.uri}`
        : "",
      artworkUrl: result.cover_image || ""
    };

  } catch (err) {

    return {};
  }
}

async function run() {

  const files = fs.readdirSync(bandsFolder)
    .filter(f => f.endsWith(".json"));

  console.log(`Found ${files.length} bands`);

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Discogs");

  sheet.columns = [
    { header: "Slug", key: "slug", width: 25 },
    { header: "Band", key: "band", width: 30 },
    { header: "Track", key: "track", width: 35 },
    { header: "Key Album", key: "keyAlbum", width: 40 },

    { header: "Current Artist URL", key: "currentArtist", width: 50 },
    { header: "Suggested Artist URL", key: "suggestedArtist", width: 50 },

    { header: "Current Album URL", key: "currentAlbum", width: 50 },
    { header: "Suggested Album URL", key: "suggestedAlbum", width: 50 },

    { header: "Album Artwork URL", key: "artwork", width: 60 }
  ];

  for (const file of files) {

    const band = JSON.parse(
      fs.readFileSync(
        path.join(bandsFolder, file),
        "utf8"
      )
    );

    console.log(`Searching ${band.band}`);

    const artistInfo =
      await searchArtist(band.band);

    await sleep(1100);

    const albumInfo =
      await searchAlbum(
        band.band,
        band.key_album
      );

    await sleep(1100);

    sheet.addRow({
      slug: band.slug,
      band: band.band,
      track: band.track,
      keyAlbum: band.key_album,

      currentArtist: band.discogs || "",
      suggestedArtist:
        artistInfo.artistUrl || "",

      currentAlbum:
        band.key_album_discogs || "",

      suggestedAlbum:
        albumInfo.albumUrl || "",

      artwork:
        albumInfo.artworkUrl || ""
    });
  }

  const exportsFolder =
    path.join(__dirname, "../exports");

  fs.mkdirSync(
    exportsFolder,
    { recursive: true }
  );

  const outputFile =
    path.join(
      exportsFolder,
      "discogs-enrichment.xlsx"
    );

  await workbook.xlsx.writeFile(outputFile);

  console.log("");
  console.log("✅ Complete");
  console.log(outputFile);
}

run();