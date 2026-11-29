const fs = require("fs");
const path = require("path");

const JSON_FOLDER =
  "C:/Users/willi/landfill-indie-canon/_data/bands";

const GENRE_MAP = {
  "Chamber Pop": "Baroque Pop"
};

const files = fs
  .readdirSync(JSON_FOLDER)
  .filter(file => file.endsWith(".json"));

let updated = 0;

for (const file of files) {

  const jsonPath =
    path.join(JSON_FOLDER, file);

  const json =
    JSON.parse(
      fs.readFileSync(
        jsonPath,
        "utf8"
      )
    );

  if (!Array.isArray(json.genre)) {
    continue;
  }

  const original =
    JSON.stringify(json.genre);

  json.genre = json.genre.map(
    genre => GENRE_MAP[genre] || genre
  );

  json.genre = [
    ...new Set(json.genre)
  ];

  const revised =
    JSON.stringify(json.genre);

  if (original !== revised) {

    fs.writeFileSync(
      jsonPath,
      JSON.stringify(
        json,
        null,
        2
      ),
      "utf8"
    );

    updated++;

    console.log(`✓ ${json.slug}`);
  }
}

console.log(`Updated: ${updated}`);