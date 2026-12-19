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
    "../config/label-rules.json"
  );

// ======================================
// LOAD EXISTING RULES
// ======================================

let rules = {
  exactMappings: {}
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

rules.exactMappings =
  rules.exactMappings || {};

// ======================================
// LOAD MAPPING SHEET
// ======================================

const workbook =
  XLSX.readFile(INPUT_FILE);

const worksheet =
  workbook.Sheets[
    "Proposed Label Mapping"
  ];

if (!worksheet) {

  console.error(
    "Sheet not found: Proposed Label Mapping"
  );

  process.exit(1);

}

const rows =
  XLSX.utils.sheet_to_json(
    worksheet,
    { defval: "" }
  );

// ======================================
// PROCESS
// ======================================

let mappingsAdded = 0;

rows.forEach(row => {

  const oldLabel =
    String(
      row["Label Old"] || ""
    ).trim();

  const suggestedLabel =
    String(
      row["Suggested Label"] || ""
    ).trim();

  const labelNew =
    String(
      row["Label New"] || ""
    ).trim();

  if (!oldLabel) {
    return;
  }

  let finalLabel = "";

  // Manual override wins

  if (labelNew) {

    finalLabel =
      labelNew;

  }

  // Otherwise accept suggestion

  else if (
    suggestedLabel
  ) {

    finalLabel =
      suggestedLabel;

  }

  // Neither supplied
  // No rule required

  else {

    return;

  }

  if (
    rules.exactMappings[
      oldLabel
    ] !== finalLabel
  ) {

    rules.exactMappings[
      oldLabel
    ] = finalLabel;

    mappingsAdded++;

  }

});

// ======================================
// SORT FOR READABILITY
// ======================================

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
  "Label Rules Updated"
);

console.log(
  "============================"
);

console.log(
  `Mappings added: ${mappingsAdded}`
);

console.log("");

console.log(
  RULE_FILE
);