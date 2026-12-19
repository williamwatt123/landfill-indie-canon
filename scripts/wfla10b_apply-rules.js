const fs = require("fs");
const path = require("path");

// ======================================================
// CONFIG
// ======================================================

const ROOT_DIR =
  path.join(__dirname, "..");

const STAGING_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "staging"
  );

const GENRE_RULES_FILE =
  path.join(
    ROOT_DIR,
    "config",
    "genre-rules.json"
  );

const LABEL_RULES_FILE =
  path.join(
    ROOT_DIR,
    "config",
    "label-rules.json"
  );

// ======================================================

function dedupe(values) {

  return [...new Set(values)];

}

function applyGenreRules(
  genres,
  rules
) {

  if (!Array.isArray(genres)) {
    return [];
  }

  const results = [];

  for (let genre of genres) {

    // Remove suffixes

    for (
      const suffix of rules.removeSuffixes || []
    ) {

      if (
        genre.endsWith(suffix)
      ) {

        genre =
          genre.slice(
            0,
            -suffix.length
          );

      }

    }

    // Skip mappings

    if (
      (rules.skipMappings || [])
        .includes(genre)
    ) {

      continue;

    }

    // Exact mappings

    if (
      rules.exactMappings &&
      rules.exactMappings[genre]
    ) {

      genre =
        rules.exactMappings[
          genre
        ];

    }

    results.push(
      genre
    );

  }

  return dedupe(results);

}

function applyLabelRules(
  labels,
  rules
) {

  if (!Array.isArray(labels)) {
    return [];
  }

  const results = [];

  for (let label of labels) {

    if (
      rules.exactMappings &&
      rules.exactMappings[label]
    ) {

      label =
        rules.exactMappings[
          label
        ];

    }

    results.push(
      label
    );

  }

  return dedupe(results);

}

// ======================================================

function main() {

  const genreRules =
    JSON.parse(
      fs.readFileSync(
        GENRE_RULES_FILE,
        "utf8"
      )
    );

  const labelRules =
    JSON.parse(
      fs.readFileSync(
        LABEL_RULES_FILE,
        "utf8"
      )
    );

  const files =
    fs.readdirSync(
      STAGING_DIR
    )
    .filter(
      file =>
        file.endsWith(".json")
    );

  let filesProcessed = 0;
  let filesChanged = 0;

  let genreChanges = 0;
  let labelChanges = 0;

  for (
    const file of files
  ) {

    const filePath =
      path.join(
        STAGING_DIR,
        file
      );

    const json =
      JSON.parse(
        fs.readFileSync(
          filePath,
          "utf8"
        )
      );

    let changed = false;

    // ==================
    // GENRES
    // ==================

    if (
      Array.isArray(
        json.genre
      )
    ) {

      const originalGenres =
        [...json.genre];

      const updatedGenres =
        applyGenreRules(
          json.genre,
          genreRules
        );

      if (
        JSON.stringify(
          originalGenres
        ) !==
        JSON.stringify(
          updatedGenres
        )
      ) {

        changed = true;

        genreChanges++;

        console.log("");
        console.log(
          `GENRE UPDATE: ${file}`
        );

        console.log(
          `  ${originalGenres.join(", ")}`
        );

        console.log(
          `  -> ${updatedGenres.join(", ")}`
        );

        json.genre =
          updatedGenres;

      }

    }

    // ==================
    // LABELS
    // ==================

    if (
      Array.isArray(
        json.label
      )
    ) {

      const originalLabels =
        [...json.label];

      const updatedLabels =
        applyLabelRules(
          json.label,
          labelRules
        );

      if (
        JSON.stringify(
          originalLabels
        ) !==
        JSON.stringify(
          updatedLabels
        )
      ) {

        changed = true;

        labelChanges++;

        console.log("");

        console.log(
          `LABEL UPDATE: ${file}`
        );

        console.log(
          `  ${originalLabels.join(", ")}`
        );

        console.log(
          `  -> ${updatedLabels.join(", ")}`
        );

        json.label =
          updatedLabels;

      }

    }

    // ==================
    // SAVE
    // ==================

    if (
      changed
    ) {

      fs.writeFileSync(
        filePath,
        JSON.stringify(
          json,
          null,
          2
        ),
        "utf8"
      );

      filesChanged++;

      console.log(
        `UPDATED: ${file}`
      );

    }

    filesProcessed++;

  }

  console.log("");
  console.log("==========");

  console.log(
    `Files processed: ${filesProcessed}`
  );

  console.log(
    `Files changed: ${filesChanged}`
  );

  console.log(
    `Genre corrections: ${genreChanges}`
  );

  console.log(
    `Label corrections: ${labelChanges}`
  );

  console.log("==========");

}

main();