const fs = require("fs");
const path = require("path");

module.exports = () => {
  const folder = __dirname;
  const files = fs.readdirSync(folder);

  const items = files
    .filter(f => f.endsWith(".json"))
    .map(f => JSON.parse(fs.readFileSync(path.join(folder, f), "utf-8")));

  return { bands: items };
};
