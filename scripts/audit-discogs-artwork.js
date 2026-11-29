const fs = require("fs");
const path = require("path");
const axios = require("axios");

const bandsFolder = path.join(__dirname, "../_data/bands");

async function checkUrl(url) {
  if (!url) return "MISSING";

  try {
    const response = await axios.get(url, {
      maxRedirects: 10,
      timeout: 10000,
      validateStatus: () => true,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    return response.status;
  } catch (err) {
    return "ERROR";
  }
}

(async () => {

  const files = fs.readdirSync(bandsFolder)
    .filter(f => f.endsWith(".json"));

  const report = [];

  for (const file of files) {

    const band = JSON.parse(
      fs.readFileSync(
        path.join(bandsFolder, file),
        "utf8"
      )
    );

    console.log(`Checking ${band.band}`);

    const artistStatus = await checkUrl(
      band.discogs
    );

    const albumStatus = await checkUrl(
      band.key_album_discogs
    );

    report.push({
      slug: band.slug,
      band: band.band,
      artist_url: band.discogs || "",
      artist_status: artistStatus,
      album_url: band.key_album_discogs || "",
      album_status: albumStatus
    });

    await new Promise(r => setTimeout(r, 500));
  }

  const output = [];

  output.push(
    "slug,band,artist_url,artist_status,album_url,album_status"
  );

  report.forEach(r => {
    output.push(
      [
        `"${r.slug}"`,
        `"${r.band}"`,
        `"${r.artist_url}"`,
        `"${r.artist_status}"`,
        `"${r.album_url}"`,
        `"${r.album_status}"`
      ].join(",")
    );
  });

  const reportFolder = path.join(
    __dirname,
    "../temp-assets/reports"
  );

  fs.mkdirSync(reportFolder, {
    recursive: true
  });

  fs.writeFileSync(
    path.join(
      reportFolder,
      "discogs-link-validation.csv"
    ),
    output.join("\n")
  );

  console.log("\n✅ Validation complete");
})();