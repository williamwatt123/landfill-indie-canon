const path = require("path");
const fs = require("fs");
const XLSX = require("xlsx");

// ======================================
// CONFIG
// ======================================

const INPUT_FILE =
  path.join(
    __dirname,
    "../exports/metadata-control.xlsx"
  );

const RULE_FILE =
  path.join(
    __dirname,
    "../config/genre-rules.json"
  );

// ======================================
// LOAD EXISTING RULES
// ======================================

let rules = {
  exactMappings: {},
  skipMappings: [],
  removeSuffixes: [
    " Revival"
  ]
};

if (
  fs.existsSync(RULE_FILE)
) {

  rules = JSON.parse(
    fs.readFileSync(
      RULE_FILE,
      "utf8"
    )
  );

}

// safety checks

rules.exactMappings =
  rules.exactMappings || {};

rules.skipMappings =
  rules.skipMappings || [];

rules.removeSuffixes =
  rules.removeSuffixes || [
    " Revival"
  ];

// ======================================
// LOAD MAPPING SHEET
// ======================================

const workbook =
  XLSX.readFile(INPUT_FILE);

const worksheet =
  workbook.Sheets[
    "Proposed Genre Mapping"
  ];

if (!worksheet) {

  console.error(
    "Sheet not found: Proposed Genre Mapping"
  );

  process.exit(1);

}

const rows =
  XLSX.utils.sheet_to_json(
    worksheet,
    {
      defval: ""
    }
  );

// ======================================
// PROCESS MAPPINGS
// ======================================

let mappingsAdded = 0;
let skipRulesAdded = 0;

rows.forEach(row => {

  const oldGenre =
    String(
      row["Genre Old"] || ""
    ).trim();

  const newGenre =
    String(
      row["Genre New"] || ""
    ).trim();

  if (!oldGenre) {
    return;
  }

  // Blank means:
  // accepted genre
  // no rule required

  if (!newGenre) {
    return;
  }

  // SKIP rule

  if (
    newGenre.toUpperCase() ===
    "SKIP"
  ) {

    if (
      !rules.skipMappings.includes(
        oldGenre
      )
    ) {

      rules.skipMappings.push(
        oldGenre
      );

      skipRulesAdded++;

    }

    return;
  }

  // Mapping rule

  if (
    rules.exactMappings[
      oldGenre
    ] !== newGenre
  ) {

    rules.exactMappings[
      oldGenre
    ] = newGenre;

    mappingsAdded++;

  }

});

// ======================================
// SORT FOR READABILITY
// ======================================

rules.skipMappings.sort();

rules.exactMappings =
  Object.fromEntries(

    Object.entries(
      rules.exactMappings
    )

    .sort(
      ([a], [b]) =>
        a.localeCompare(b)
    )

  );

// ======================================
// SAVE
// ======================================

fs.writeFileSync(
  RULE_FILE,
  JSON.stringify(
    rules,
    null,
    2
  ),
  "utf8"
);

// ======================================
// SUMMARY
// ======================================

console.log("");

console.log(
  "============================"
);

console.log(
  "Genre Rules Updated"
);

console.log(
  "============================"
);

console.log(
  `Mappings added: ${mappingsAdded}`
);

console.log(
  `Skip rules added: ${skipRulesAdded}`
);

console.log("");

console.log(
  RULE_FILE
);