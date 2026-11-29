const fs = require("fs");
const path = require("path");

const BANDS_FOLDER =
  path.join(__dirname, "../_data/bands");

const ARTWORK_FOLDER =
  path.join(__dirname, "../images/artwork");

const PLACEHOLDER_FOLDER =
  path.join(
    ARTWORK_FOLDER,
    "Placeholders"
  );

const DUMMY_FILE =
  path.join(
    PLACEHOLDER_FOLDER,
    "dummy.jpg"
  );

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function artworkExists(slug) {
  const extensions = [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp"
  ];

  return extensions.some(ext =>
    fs.existsSync(
      path.join(
        ARTWORK_FOLDER,
        slug + ext
      )
    )
  );
}

function placeholderExists(slug) {
  return fs.existsSync(
    path.join(
      PLACEHOLDER_FOLDER,
      slug + ".jpg"
    )
  );
}

let created = 0;
let skipped = 0;

const files = fs
  .readdirSync(BANDS_FOLDER)
  .filter(file => file.endsWith(".json"));

for (const file of files) {

  const json = JSON.parse(
    fs.readFileSync(
      path.join(
        BANDS_FOLDER,
        file
      ),
      "utf8"
    )
  );

  const slug =
    slugify(json.track);

  if (
    artworkExists(slug)
  ) {
    skipped++;
    continue;
  }

  if (
    placeholderExists(slug)
  ) {
    skipped++;
    continue;
  }

  const destination =
    path.join(
      PLACEHOLDER_FOLDER,
      `${slug}.jpg`
    );

  fs.copyFileSync(
    DUMMY_FILE,
    destination
  );

  created++;

  console.log(
    `Created: ${slug}.jpg`
  );
}

console.log("");
console.log("==========");
console.log(`Created: ${created}`);
console.log(`Skipped: ${skipped}`);
console.log("==========");