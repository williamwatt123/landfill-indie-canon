const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

const bandsFolder = path.join(__dirname, "../_data/bands");

const workbook = XLSX.readFile(
  path.join(
    __dirname,
    "../exports/discogs-enrichment.xlsx"
  )
);

const sheet = workbook.Sheets["Discogs"];

const rows = XLSX.utils.sheet_to_json(sheet);

const manualArtistOverrides = {
  "Captain":
    "https://www.discogs.com/artist/290521-Captain",

  "Mew":
    "https://www.discogs.com/artist/262995-Mew",

  "Neon Neon":
    "https://www.discogs.com/artist/888538-Neon-Neon",

  "The Stills":
    "https://www.discogs.com/artist/189130-The-Stills",

  "HAL":
    "https://www.discogs.com/artist/126118-Hal-5"
};

let updated = 0;
let skipped = 0;

for (const row of rows) {

  const slug = row["Slug"];

  if (!slug) {
    skipped++;
    continue;
  }

  const filePath = path.join(
    bandsFolder,
    `${slug}.json`
  );

  if (!fs.existsSync(filePath)) {

    console.log(
      `⚠ Missing JSON: ${slug}`
    );

    skipped++;
    continue;
  }

  const json = JSON.parse(
    fs.readFileSync(filePath, "utf8")
  );

  const band = row["Band"];

  //
  // Artist URL
  //

  if (manualArtistOverrides[band]) {

    json.discogs =
      manualArtistOverrides[band];

  } else if (row["Suggested Artist URL"]) {

    json.discogs =
      row["Suggested Artist URL"];
  }

  //
  // Album URL
  //

  if (row["Suggested Album URL"]) {

    json.key_album_discogs =
      row["Suggested Album URL"];
  }

  fs.writeFileSync(
    filePath,
    JSON.stringify(
      json,
      null,
      2
    ) + "\n"
  );

  updated++;

  console.log(
    `✅ Updated: ${band}`
  );
}

console.log("");
console.log("=================================");
console.log(`Updated: ${updated}`);
console.log(`Skipped: ${skipped}`);
console.log("=================================");
console.log("Done.");