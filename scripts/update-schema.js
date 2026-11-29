const fs = require("fs");
const path = require("path");

const bandsDir = "../_data/bands";
const backupDir = "../_data/bands_backup";

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

const files = fs.readdirSync(bandsDir)
  .filter(file => file.endsWith(".json"));

let updated = 0;

for (const file of files) {

  const sourcePath = path.join(bandsDir, file);
  const backupPath = path.join(backupDir, file);

  const raw = fs.readFileSync(sourcePath, "utf8");
  const band = JSON.parse(raw);

  // Backup original file once
  if (!fs.existsSync(backupPath)) {
    fs.writeFileSync(backupPath, raw);
  }

  // Remove category field
  delete band.category;

  // Add new fields only if missing
  if (!Object.prototype.hasOwnProperty.call(band, "track_commentary")) {
    band.track_commentary = "";
  }

  if (!Object.prototype.hasOwnProperty.call(band, "album_commentary")) {
    band.album_commentary = "";
  }

  if (!Object.prototype.hasOwnProperty.call(band, "influences")) {
    band.influences = [];
  }

  fs.writeFileSync(
    sourcePath,
    JSON.stringify(band, null, 2) + "\n"
  );

  updated++;
}

console.log(`Updated ${updated} files.`);
console.log(`Backups stored in ${backupDir}`);