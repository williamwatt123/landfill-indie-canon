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

const LABEL_RULES =
  require("../config/label-rules.json");

const OUTPUT_FILE =
  path.join(
    __dirname,
    "../exports/metadata-control.xlsx"
  );

// ======================================
// HELPERS
// ======================================

function addSheet(
  workbook,
  name,
  data
) {

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(
      data
    ),
    name
  );

}

function normalizeLabel(
  label
) {

  return String(label)
    .toLowerCase()
    .replace(
      /records?/g,
      ""
    )
    .replace(
      /recordings?/g,
      ""
    )
    .replace(
      /music/g,
      ""
    )
    .replace(
      /\s+/g,
      " "
    )
    .trim();

}

// ======================================
// LOAD CANDIDATE DATA
// ======================================

const workbook =
  XLSX.readFile(INPUT_FILE);

const worksheet =
  workbook.Sheets[
    SOURCE_SHEET
  ];

const candidates =
  XLSX.utils.sheet_to_json(
    worksheet,
    { defval: "" }
  );

// ======================================
// LOAD ARCHIVE
// ======================================

const archiveBands =
  fs.readdirSync(
    JSON_FOLDER
  )
  .filter(
    file =>
      file.endsWith(
        ".json"
      )
  )
  .map(file =>
    JSON.parse(
      fs.readFileSync(
        path.join(
          JSON_FOLDER,
          file
        ),
        "utf8"
      )
    )
  );

// ======================================
// ARCHIVE GENRES
// ======================================

const archiveGenreCounts =
  {};

archiveBands.forEach(
  band => {

    if (
      !Array.isArray(
        band.genre
      )
    )
      return;

    band.genre.forEach(
      genre => {

        const clean =
          genre.trim();

        archiveGenreCounts[
          clean
        ] =
          (
            archiveGenreCounts[
              clean
            ] || 0
          ) + 1;

      }
    );

  }
);

const archiveGenreSummary =
  Object.entries(
    archiveGenreCounts
  )
    .map(
      ([Genre, Count]) => ({
        Genre,
        Count
      })
    )
    .sort(
      (a, b) =>
        b.Count -
        a.Count
    );

const archiveGenres =
  new Set(
    Object.keys(
      archiveGenreCounts
    )
  );

// ======================================
// ARCHIVE LABELS
// ======================================

const archiveLabelCounts =
  {};

archiveBands.forEach(
  band => {

    if (
      !Array.isArray(
        band.label
      )
    )
      return;

    band.label.forEach(
      label => {

        const clean =
          label.trim();

        archiveLabelCounts[
          clean
        ] =
          (
            archiveLabelCounts[
              clean
            ] || 0
          ) + 1;

      }
    );

  }
);

const archiveLabelSummary =
  Object.entries(
    archiveLabelCounts
  )
    .map(
      ([Label, Count]) => ({
        Label,
        Count
      })
    )
    .sort(
      (a, b) =>
        b.Count -
        a.Count
    );

const archiveLabels =
  new Set(
    Object.keys(
      archiveLabelCounts
    )
  );

// ======================================
// GENRE PROCESSING
// ======================================

const candidateGenreCounts =
  {};

const genreDetails = [];

const reviewGenres = {};

const genreImpact = [];

const artistsWithNoGenres =
  [];

candidates.forEach(
  row => {

    const artist =
      row.Artist || "";

    const slug =
      row.slug || "";

    const genres =
      String(
        row.genre || ""
      )
        .split("|")
        .map(g =>
          g.trim()
        )
        .filter(Boolean);

    let resolvedGenres =
      [];

    genres.forEach(
      original => {

        let genre =
          original;

        if (
          GENRE_RULES.skipMappings &&
          GENRE_RULES.skipMappings.includes(
            genre
          )
        ) {
          return;
        }

        if (
          GENRE_RULES.exactMappings &&
          GENRE_RULES.exactMappings[
            genre
          ]
        ) {
          genre =
            GENRE_RULES.exactMappings[
              genre
            ];
        }

        if (
          GENRE_RULES.removeSuffixes
        ) {

          GENRE_RULES.removeSuffixes.forEach(
            suffix => {

              if (
                genre.endsWith(
                  suffix
                )
              ) {

                genre =
                  genre
                    .replace(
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

        if (
          !archiveGenres.has(
            genre
          )
        ) {

          reviewGenres[
            genre
          ] =
            (
              reviewGenres[
                genre
              ] || 0
            ) + 1;

          genreImpact.push(
            {
              Genre:
                genre,
              Artist:
                artist,
              Slug:
                slug
            }
          );

        }

      }
    );

    resolvedGenres =
      [
        ...new Set(
          resolvedGenres
        )
      ];

    if (
      resolvedGenres.length ===
      0
    ) {

      artistsWithNoGenres.push(
        {
          Artist:
            artist,
          Slug: slug,
          "Original Genres":
            genres.join(
              " | "
            )
        }
      );

    }

    genres.forEach(
      genre => {

        candidateGenreCounts[
          genre
        ] =
          (
            candidateGenreCounts[
              genre
            ] || 0
          ) + 1;

        genreDetails.push({
          Genre: genre,
          Artist: artist,
          Slug: slug
        });

      }
    );

  }
);

// ======================================
// LABEL PROCESSING
// ======================================

const candidateLabelCounts =
  {};

const labelDetails = [];

const reviewLabels = {};

const labelImpact =
  [];

const proposedLabelMappings =
  new Map();

const normalizedArchiveLabels =
  {};

Object.keys(
  archiveLabelCounts
).forEach(label => {

  normalizedArchiveLabels[
    normalizeLabel(
      label
    )
  ] = label;

});

candidates.forEach(
  row => {

    const artist =
      row.Artist || "";

    const slug =
      row.slug || "";

    const labels =
      String(
        row.label || ""
      )
        .split("|")
        .map(l =>
          l.trim()
        )
        .filter(Boolean);

    labels.forEach(
      label => {

        candidateLabelCounts[
          label
        ] =
          (
            candidateLabelCounts[
              label
            ] || 0
          ) + 1;

        labelDetails.push({

          Label: label,
          Artist: artist,
          Slug: slug

        });
// ======================================
// EXISTING LABEL RULES
// ======================================

if (
  LABEL_RULES.exactMappings &&
  LABEL_RULES.exactMappings[label]
) {

  return;

}
        if (
          archiveLabels.has(
            label
          )
        ) {
          return;
        }

        const normal =
          normalizeLabel(
            label
          );

        if (
          normalizedArchiveLabels[
            normal
          ]
        ) {

          const suggested =
            normalizedArchiveLabels[
              normal
            ];

         if (
  !proposedLabelMappings.has(
    label
  )
) {

  proposedLabelMappings.set(
    label,
    suggested
  );

}

        } else {

          reviewLabels[
            label
          ] =
            (
              reviewLabels[
                label
              ] || 0
            ) + 1;
if (
  !proposedLabelMappings.has(
    label
  )
) {

  proposedLabelMappings.set(
    label,
    ""
  );

}
          labelImpact.push(
            {
              Label:
                label,
              Artist:
                artist,
              Slug:
                slug
            }
          );

        }

      }
    );

  }
);

// ======================================
// DUPLICATES
// ======================================

const duplicateArtists =
  [];

const slugLookup =
  new Map();

const nameLookup =
  new Map();

archiveBands.forEach(
  band => {

    slugLookup.set(
      band.slug.toLowerCase(),
      band.band
    );

    nameLookup.set(
      band.band.toLowerCase(),
      band.slug
    );

  }
);

candidates.forEach(
  candidate => {

    const slug =
      String(
        candidate.slug || ""
      )
        .trim()
        .toLowerCase();

    const artist =
      String(
        candidate.Artist ||
          ""
      )
        .trim()
        .toLowerCase();

    if (
      slugLookup.has(slug)
    ) {

      duplicateArtists.push(
        {
          "Candidate Artist":
            candidate.Artist,
          "Candidate Slug":
            candidate.slug,
          "Existing Artist":
            slugLookup.get(
              slug
            ),
          "Existing Slug":
            slug,
          "Match Type":
            "Slug"
        }
      );

    }

    if (
      nameLookup.has(
        artist
      )
    ) {

      duplicateArtists.push(
        {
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
        }
      );

    }

  }
);

// ======================================
// BUILD OUTPUT
// ======================================

const out =
  XLSX.utils.book_new();

addSheet(
  out,
  "Current Archive Genres",
  archiveGenreSummary
);

addSheet(
  out,
  "Candidate Genre Summary",
  Object.entries(
    candidateGenreCounts
  ).map(
    ([Genre, Count]) => ({
      Genre,
      Count
    })
  )
);

addSheet(
  out,
  "Candidate Genre Detail",
  genreDetails
);

addSheet(
  out,
  "Review Required Genres",
  Object.entries(
    reviewGenres
  ).map(
    ([Genre, Count]) => ({
      Genre,
      Count
    })
  )
);

addSheet(
  out,
  "Genre Impact Analysis",
  genreImpact
);

addSheet(
  out,
  "Proposed Genre Mapping",
  Object.entries(
    reviewGenres
  ).map(
    ([Genre]) => ({
      "Genre Old":
        Genre,
      "Genre New":
        ""
    })
  )
);

addSheet(
  out,
  "Bands With No Genres",
  artistsWithNoGenres
);

addSheet(
  out,
  "Current Archive Labels",
  archiveLabelSummary
);

addSheet(
  out,
  "Candidate Label Summary",
  Object.entries(
    candidateLabelCounts
  ).map(
    ([Label, Count]) => ({
      Label,
      Count
    })
  )
);

addSheet(
  out,
  "Candidate Label Detail",
  labelDetails
);

addSheet(
  out,
  "Review Required Labels",
  Object.entries(
    reviewLabels
  ).map(
    ([Label, Count]) => ({
      Label,
      Count
    })
  )
);

addSheet(
  out,
  "Label Impact Analysis",
  labelImpact
);

addSheet(
  out,
  "Proposed Label Mapping",

  Array.from(
    proposedLabelMappings.entries()
  )
  .sort(
    ([a], [b]) =>
      a.localeCompare(b)
  )
  .map(
    ([oldLabel,
      suggested]) => ({

      "Label Old":
        oldLabel,

      "Suggested Label":
        suggested,

      "Label New":
        ""

    })
  )
);

addSheet(
  out,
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