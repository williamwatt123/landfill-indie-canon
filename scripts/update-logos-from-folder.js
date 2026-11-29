const fs = require("fs");
const path = require("path");

const logosFolder =
  path.join(__dirname, "../images/logos");

const bandsFolder =
  path.join(__dirname, "../_data/bands");

let updated = 0;
let skipped = 0;

const logoFiles =
  fs.readdirSync(logosFolder)
    .filter(file =>
      file.toLowerCase().endsWith(".png")
    );

for (const logoFile of logoFiles) {

  const slug =
    path.basename(
      logoFile,
      ".png"
    );

  const jsonFile =
    path.join(
      bandsFolder,
      `${slug}.json`
    );

  if (!fs.existsSync(jsonFile)) {

    console.log(
      `No JSON found: ${slug}`
    );

    skipped++;
    continue;
  }

  const json =
    JSON.parse(
      fs.readFileSync(
        jsonFile,
        "utf8"
      )
    );

  json.logo =
    `/images/logos/${logoFile}`;

  fs.writeFileSync(
    jsonFile,
    JSON.stringify(
      json,
      null,
      2
    ) + "\n"
  );

  updated++;

  console.log(
    `Updated: ${slug}`
  );
}

console.log("");
console.log("==========");
console.log(`Updated: ${updated}`);
console.log(`Skipped: ${skipped}`);
console.log("==========");