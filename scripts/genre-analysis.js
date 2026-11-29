const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

// ======================================
// CONFIG
// ======================================

const JSON_FOLDER =
  path.join(
    __dirname,
    "../_data/bands"
  );

const OUTPUT_FILE =
  path.join(
    __dirname,
    "../exports/genre-analysis.xlsx"
  );

// ======================================
// LOAD BANDS
// ======================================

const bands = fs
  .readdirSync(JSON_FOLDER)
  .filter(file => file.endsWith(".json"))
  .map(file =>
    JSON.parse(
      fs.readFileSync(
        path.join(JSON_FOLDER, file),
        "utf8"
      )
    )
  );

// ======================================
// BUILD GENRE DATA
// ======================================

const genreCounts = {};
const genreDetails = [];

bands.forEach(band => {

  if (!Array.isArray(band.genre)) {
    return;
  }

  band.genre.forEach(genre => {

    const clean =
      String(genre).trim();

    if (!genreCounts[clean]) {
      genreCounts[clean] = {
        count: 0
      };
    }

    genreCounts[clean].count++;

    genreDetails.push({
      Genre: clean,
      Band: band.band,
      Slug: band.slug
    });

  });

});

// ======================================
// SUMMARY SHEET
// ======================================

const genreSummary =
  Object.entries(genreCounts)
    .map(([genre, data]) => ({
      Genre: genre,
      Count: data.count
    }))
    .sort(
      (a, b) =>
        b.Count - a.Count
    );

// ======================================
// DETAIL SHEET
// ======================================

genreDetails.sort((a, b) => {

  if (a.Genre < b.Genre) return -1;
  if (a.Genre > b.Genre) return 1;

  return a.Band.localeCompare(
    b.Band
  );

});

// ======================================
// CREATE WORKBOOK
// ======================================

const workbook =
  XLSX.utils.book_new();

const summarySheet =
  XLSX.utils.json_to_sheet(
    genreSummary
  );

const detailSheet =
  XLSX.utils.json_to_sheet(
    genreDetails
  );

XLSX.utils.book_append_sheet(
  workbook,
  summarySheet,
  "Genre Summary"
);

XLSX.utils.book_append_sheet(
  workbook,
  detailSheet,
  "Genre Detail"
);

// ======================================
// SAVE
// ======================================

fs.mkdirSync(
  path.dirname(
    OUTPUT_FILE
  ),
  {
    recursive: true
  }
);

XLSX.writeFile(
  workbook,
  OUTPUT_FILE
);

console.log(
  `✅ Genre analysis generated`
);

console.log(
  OUTPUT_FILE
);