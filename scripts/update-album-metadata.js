const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

// ======================================
// CONFIG
// ======================================

const JSON_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands";

const EXCEL_FILE =
  "C:/Users/willi/landfill-indie-canon/exports/album_metadata_update.xlsx";

const BACKUP_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands_backup";

// ======================================
// SETUP
// ======================================

console.log(`Using spreadsheet: ${EXCEL_FILE}`);

if (!fs.existsSync(EXCEL_FILE)) {
  console.error("Spreadsheet not found.");
  process.exit(1);
}

if (!fs.existsSync(BACKUP_FOLDER)) {
  fs.mkdirSync(BACKUP_FOLDER, {
    recursive: true,
  });
}

// ======================================
// HELPERS
// ======================================

function makeAnchor(value) {

  if (!value) return "";

  let url = String(value).trim();

  const hrefMatch =
    url.match(/href="([^"]+)"/);

  if (hrefMatch) {
    url = hrefMatch[1];
  }

  return `<a href="${url}" target="_blank" rel="noopener noreferrer" title="${url}">${url}</a>`;
}

// ======================================
// READ EXCEL
// ======================================

const workbook =
  XLSX.readFile(EXCEL_FILE);

const worksheet =
  workbook.Sheets[
    workbook.SheetNames[0]
  ];

const rows =
  XLSX.utils.sheet_to_json(
    worksheet,
    {
      defval: "",
    }
  );

// ======================================
// PROCESS
// ======================================

let updatedCount = 0;
let missingFiles = [];

for (const row of rows) {

  const slug =
    String(row["Slug"] || "")
      .trim();

  if (!slug) continue;

  const jsonPath =
    path.join(
      JSON_FOLDER,
      `${slug}.json`
    );

  if (!fs.existsSync(jsonPath)) {
    missingFiles.push(slug);
    continue;
  }

  try {

    // Backup
    fs.copyFileSync(
      jsonPath,
      path.join(
        BACKUP_FOLDER,
        `${slug}.json`
      )
    );

    const json =
      JSON.parse(
        fs.readFileSync(
          jsonPath,
          "utf8"
        )
      );

    const keyAlbum =
      String(
        row["Key Album"] || ""
      ).trim();

    const albumFile =
      String(
        row["album file"] || ""
      ).trim();

    const artistUrl =
      String(
        row["Suggested Artist URL"] || ""
      ).trim();

    const albumUrl =
      String(
        row["Suggested Album URL"] || ""
      ).trim();

    // ==========================
    // Discogs Artist URL
    // ==========================

    if (artistUrl) {
      json.discogs =
        makeAnchor(
          artistUrl
        );
    }

    // ==========================
    // Reviewed No Album
    // ==========================

    if (
      keyAlbum ===
      "#NO#ALBUM#"
    ) {

      json.key_album =
        "#NO#ALBUM#";

      json.key_album_discogs =
        "";

      json.album_artwork =
        "";

    } else {

      // ==========================
      // Album
      // ==========================

      if (keyAlbum) {
        json.key_album =
          keyAlbum;
      }

      // ==========================
      // Album Discogs URL
      // ==========================

      if (albumUrl) {
        json.key_album_discogs =
          makeAnchor(
            albumUrl
          );
      }

      // ==========================
      // Album Artwork
      // ==========================

      if (albumFile) {

        json.album_artwork =
          `/images/artwork/${albumFile}.jpg`;

      }
    }

    // ==========================
    // SAVE
    // ==========================

    fs.writeFileSync(
      jsonPath,
      JSON.stringify(
        json,
        null,
        2
      ),
      "utf8"
    );

    console.log(
      `✓ Updated ${slug}`
    );

    updatedCount++;

  } catch (err) {

    console.error(
      `✗ Error updating ${slug}`,
      err.message
    );
  }
}

// ======================================
// SUMMARY
// ======================================

console.log("");
console.log("=======================");
console.log(
  `Updated: ${updatedCount}`
);
console.log("=======================");

if (missingFiles.length) {

  console.log("");
  console.log(
    "Missing JSON files:"
  );

  missingFiles.forEach(
    (slug) =>
      console.log(
        ` - ${slug}`
      )
  );
}
