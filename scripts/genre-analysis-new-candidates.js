const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

// ======================================
// CONFIG
// ======================================

const INPUT_FILE =
  path.join(
    __dirname,
    "../exports/New_Candidates.xlsx"
  );

const SOURCE_SHEET =
  "New Candidates AI pass 1";

const JSON_FOLDER =
  path.join(
    __dirname,
    "../_data/bands"
  );

const GENRE_RULES =
  require("../config/genre-rules.json");

const OUTPUT_FILE =
  path.join(
    __dirname,
    "../exports/metadata-control.xlsx"
  );

// ======================================
// LOAD CANDIDATE DATA
// ======================================

const workbook =
  XLSX.readFile(INPUT_FILE);

const worksheet =
  workbook.Sheets[SOURCE_SHEET];

const candidates =
  XLSX.utils.sheet_to_json(
    worksheet,
    { defval: "" }
  );

// ======================================
// LOAD EXISTING ARCHIVE
// ======================================

const archiveBands = fs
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
// ARCHIVE GENRES
// ======================================

const archiveGenreCounts = {};

archiveBands.forEach(band => {

  if (
    !Array.isArray(band.genre)
  ) return;

  band.genre.forEach(genre => {

    const clean =
      genre.trim();

    archiveGenreCounts[clean] =
      (archiveGenreCounts[clean] || 0) + 1;

  });

});

const archiveGenreSummary =
  Object.entries(
    archiveGenreCounts
  )
  .map(([Genre, Count]) => ({
    Genre,
    Count
  }))
  .sort(
    (a, b) =>
      b.Count - a.Count
  );

const archiveGenres =
  new Set(
    Object.keys(
      archiveGenreCounts
    )
  );

// ======================================
// PROCESS CANDIDATES
// ======================================

const candidateGenreCounts = {};
const genreDetails = [];
const reviewGenres = {};
const impactAnalysis = [];
const artistsWithNoGenres = [];

candidates.forEach(row => {

  const artist =
    row.Artist || "";

  const slug =
    row.slug || "";

  const genres =
    String(row.genre || "")
      .split("|")
      .map(g => g.trim())
      .filter(Boolean);

  let resolvedGenres = [];

  genres.forEach(original => {

   let genre = original;

// ======================================
// SKIP RULES
// ======================================

if (
  GENRE_RULES.skipMappings &&
  GENRE_RULES.skipMappings.includes(
    genre
  )
) {

  return;

}

// ======================================
// EXACT MAPPINGS
// ======================================

if (
  GENRE_RULES.exactMappings &&
  GENRE_RULES.exactMappings[genre]
) {

  genre =
    GENRE_RULES.exactMappings[
      genre
    ];

}

    // suffix removals

    if (
      GENRE_RULES.removeSuffixes
    ) {

      GENRE_RULES.removeSuffixes
        .forEach(
          suffix => {

            if (
              genre.endsWith(
                suffix
              )
            ) {

              genre =
                genre.replace(
                  suffix,
                  ""
                )
                .trim();

            }

          }
        );

    }

    resolvedGenres.push(
      genre
    );

    // review list

    if (
      !archiveGenres.has(
        genre
      )
    ) {

      reviewGenres[genre] =
        (reviewGenres[
          genre
        ] || 0) + 1;

      impactAnalysis.push({

        Genre: genre,
        Artist: artist,
        Slug: slug

      });

    }

  });

  resolvedGenres =
    [...new Set(
      resolvedGenres
    )];

  if (
    resolvedGenres.length === 0
  ) {

    artistsWithNoGenres.push({

      Artist: artist,
      Slug: slug,
      "Original Genres":
        genres.join(
          " | "
        )

    });

  }

  genres.forEach(genre => {

    candidateGenreCounts[
      genre
    ] =
      (candidateGenreCounts[
        genre
      ] || 0) + 1;

    genreDetails.push({

      Genre: genre,
      Artist: artist,
      Slug: slug

    });

  });

});

// ======================================
// REVIEW REQUIRED
// ======================================

const reviewRequired =
  Object.entries(
    reviewGenres
  )
  .map(([Genre, Count]) => ({
    Genre,
    Count
  }))
  .sort(
    (a, b) =>
      b.Count - a.Count
  );

const proposedMapping =
  reviewRequired.map(
    row => ({

      "Genre Old":
        row.Genre,

      "Genre New":
        ""

    })
  );

// ======================================
// DUPLICATES
// ======================================

const duplicateArtists = [];

const slugLookup =
  new Map();

const nameLookup =
  new Map();

archiveBands.forEach(band => {

  slugLookup.set(
    band.slug.toLowerCase(),
    band.band
  );

  nameLookup.set(
    band.band.toLowerCase(),
    band.slug
  );

});

candidates.forEach(candidate => {

  const slug =
    String(
      candidate.slug || ""
    )
    .trim()
    .toLowerCase();

  const artist =
    String(
      candidate.Artist || ""
    )
    .trim()
    .toLowerCase();

  if (
    slugLookup.has(slug)
  ) {

    duplicateArtists.push({

      "Candidate Artist":
        candidate.Artist,

      "Candidate Slug":
        candidate.slug,

      "Existing Artist":
        slugLookup.get(slug),

      "Existing Slug":
        slug,

      "Match Type":
        "Slug"

    });

  }

  if (
    nameLookup.has(artist)
  ) {

    duplicateArtists.push({

      "Candidate Artist":
        candidate.Artist,

      "Candidate Slug":
        candidate.slug,

      "Existing Artist":
        candidate.Artist,

      "Existing Slug":
        nameLookup.get(
          artist
        ),

      "Match Type":
        "Artist"

    });

  }

});

// ======================================
// OUTPUT
// ======================================

const out =
  XLSX.utils.book_new();

function addSheet(
  name,
  data
) {

  XLSX.utils.book_append_sheet(
    out,
    XLSX.utils.json_to_sheet(
      data
    ),
    name
  );

}

addSheet(
  "Current Archive Genres",
  archiveGenreSummary
);

addSheet(
  "Candidate Genre Summary",
  Object.entries(
    candidateGenreCounts
  )
  .map(
    ([Genre, Count]) => ({
      Genre,
      Count
    })
  )
);

addSheet(
  "Candidate Genre Detail",
  genreDetails
);

addSheet(
  "Review Required Genres",
  reviewRequired
);

addSheet(
  "Genre Impact Analysis",
  impactAnalysis
);

addSheet(
  "Proposed Genre Mapping",
  proposedMapping
);

addSheet(
  "Bands With No Genres",
  artistsWithNoGenres
);

addSheet(
  "Possible Duplicate Artists",
  duplicateArtists
);

XLSX.writeFile(
  out,
  OUTPUT_FILE
);

console.log(
  "✅ Metadata Control Report Generated"
);

console.log(
  OUTPUT_FILE
);