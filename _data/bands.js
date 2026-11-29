const fs = require("fs");
const path = require("path");

module.exports = () => {

  const folder = path.join(__dirname, "bands");
  const files = fs.readdirSync(folder);

  const items = files
    .filter(f => f.endsWith(".json"))
    .map(f =>
      JSON.parse(
        fs.readFileSync(
          path.join(folder, f),
          "utf-8"
        )
      )
    );

  items.sort((a, b) => {

    const aSort =
      a.band.replace(/^The\s+/i, "");

    const bSort =
      b.band.replace(/^The\s+/i, "");

    return aSort.localeCompare(
      bSort,
      undefined,
      { sensitivity: "base" }
    );

  });

  return items;

};