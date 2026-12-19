const fs = require("fs");
const path = require("path");
const ExcelJS = require("exceljs");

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

const LOGO_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "logo-artwork"
  );

const DUMMY_JPG =
  path.join(
    ROOT_DIR,
    "dummy.jpg"
  );

const DUMMY_PNG =
  path.join(
    ROOT_DIR,
    "dummy.png"
  );

// ======================================================

function slugify(text) {

  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

}

function ensureFolder(folder) {

  fs.mkdirSync(
    folder,
    { recursive: true }
  );

}

function copyIfMissing(
  source,
  destination
) {

  if (
    !fs.existsSync(destination)
  ) {

    fs.copyFileSync(
      source,
      destination
    );

    return "Placeholder";

  }

  return "Existing";

}

// ======================================================

async function main() {

  ensureFolder(
    LOGO_DIR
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

  const headers = {};

  sheet.getRow(1)
    .eachCell(
      (cell, col) => {

        headers[
          String(cell.value || "")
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

  // Existing

  const slugCol =
    headers["slug"];

  const trackCol =
    headers["track"];

  const albumCol =
    headers["key_album"];

  // New

  const artistStatusCol =
    getOrCreateColumn(
      "artist_photo_status"
    );

  const albumStatusCol =
    getOrCreateColumn(
      "album_artwork_status"
    );

  const trackStatusCol =
    getOrCreateColumn(
      "track_artwork_status"
    );

  const logoStatusCol =
    getOrCreateColumn(
      "logo_status"
    );

  const artistFileCol =
    getOrCreateColumn(
      "artist_photo_file"
    );

  const albumFileCol =
    getOrCreateColumn(
      "album_artwork_file"
    );

  const trackFileCol =
    getOrCreateColumn(
      "track_artwork_file"
    );

  const logoFileCol =
    getOrCreateColumn(
      "logo_file"
    );

  const artistPathCol =
    getOrCreateColumn(
      "artist_photo_path"
    );

  const albumPathCol =
    getOrCreateColumn(
      "album_artwork_path"
    );

  const trackPathCol =
    getOrCreateColumn(
      "track_artwork_path"
    );

  const logoPathCol =
    getOrCreateColumn(
      "logo_path"
    );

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
        row.getCell(slugCol)
          .value || ""
      ).trim();

    const track =
      String(
        row.getCell(trackCol)
          .value || ""
      ).trim();

    const album =
      String(
        row.getCell(albumCol)
          .value || ""
      ).trim();

    if (!slug) {
      continue;
    }

    console.log(
      `Checking ${slug}`
    );

    // ==================================
    // ARTIST PHOTO
    // ==================================

    const artistFile =
      `${slug}.jpg`;

    const artistFullPath =
      path.join(
        BAND_PHOTOS_DIR,
        artistFile
      );

    const artistStatus =
      copyIfMissing(
        DUMMY_JPG,
        artistFullPath
      );

    row.getCell(
      artistStatusCol
    ).value =
      artistStatus;

    row.getCell(
      artistFileCol
    ).value =
      artistFile;

    row.getCell(
      artistPathCol
    ).value =
      `/images/bands/${artistFile}`;

    // ==================================
    // TRACK ARTWORK
    // ==================================

    const trackFile =
      `${slug}-${slugify(track)}.jpg`;

    const trackFullPath =
      path.join(
        TRACK_ARTWORK_DIR,
        trackFile
      );

    const trackStatus =
      copyIfMissing(
        DUMMY_JPG,
        trackFullPath
      );

    row.getCell(
      trackStatusCol
    ).value =
      trackStatus;

    row.getCell(
      trackFileCol
    ).value =
      trackFile;

    row.getCell(
      trackPathCol
    ).value =
      `/images/artwork/${trackFile}`;

    // ==================================
    // ALBUM ARTWORK
    // ==================================

    if (album) {

      const albumFile =
        `${slug}-album-${slugify(album)}.jpg`;

      const albumFullPath =
        path.join(
          ALBUM_ARTWORK_DIR,
          albumFile
        );

      const albumStatus =
        copyIfMissing(
          DUMMY_JPG,
          albumFullPath
        );

      row.getCell(
        albumStatusCol
      ).value =
        albumStatus;

      row.getCell(
        albumFileCol
      ).value =
        albumFile;

      row.getCell(
        albumPathCol
      ).value =
        `/images/artwork/${albumFile}`;

    } else {

      row.getCell(
        albumStatusCol
      ).value =
        "N/A";

      row.getCell(
        albumFileCol
      ).value =
        "";

      row.getCell(
        albumPathCol
      ).value =
        "";

    }

    // ==================================
    // LOGO
    // ==================================

    const logoFile =
      `${slug}.png`;

    const logoFullPath =
      path.join(
        LOGO_DIR,
        logoFile
      );

    const logoStatus =
      copyIfMissing(
        DUMMY_PNG,
        logoFullPath
      );

    row.getCell(
      logoStatusCol
    ).value =
      logoStatus;

    row.getCell(
      logoFileCol
    ).value =
      logoFile;

    row.getCell(
      logoPathCol
    ).value =
      `/images/logos/${logoFile}`;

  }

  await workbook.xlsx.writeFile(
    EXCEL_FILE
  );

  console.log("");
  console.log(
    "wfla9 complete"
  );

}

main().catch(
  console.error
);