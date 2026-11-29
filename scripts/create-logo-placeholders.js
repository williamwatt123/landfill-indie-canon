const fs = require("fs");
const path = require("path");

const bandsFolder =
  path.join(__dirname, "../_data/bands");

const logosFolder =
  path.join(__dirname, "../images/logos");

const placeholderFolder =
  path.join(
    __dirname,
    "../temp-assets/logo-artwork"
  );

const dummyFile =
  path.join(
    placeholderFolder,
    "dummy.png"
  );

let created = 0;
let skipped = 0;

const files = fs
  .readdirSync(bandsFolder)
  .filter(file => file.endsWith(".json"));

for (const file of files) {

  const json = JSON.parse(
    fs.readFileSync(
      path.join(bandsFolder, file),
      "utf8"
    )
  );

  const slug = json.slug;

  if (!slug) continue;

  const logoPath =
    path.join(
      logosFolder,
      `${slug}.png`
    );

  const placeholderPath =
    path.join(
      placeholderFolder,
      `${slug}.png`
    );

  // Already have a logo
  if (fs.existsSync(logoPath)) {
    skipped++;
    continue;
  }

  // Placeholder already exists
  if (fs.existsSync(placeholderPath)) {
    skipped++;
    continue;
  }

  fs.copyFileSync(
    dummyFile,
    placeholderPath
  );

  created++;

  console.log(
    `Created: ${slug}.png`
  );
}

console.log("");
console.log(
  `Created: ${created}`
);

console.log(
  `Skipped: ${skipped}`
);