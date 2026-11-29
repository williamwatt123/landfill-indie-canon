const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const folder = "C:/Users/willi/landfill-indie-canon/temp-band-photos";

async function convert() {
  const files = fs.readdirSync(folder)
    .filter(f => f.toLowerCase().endsWith(".webp"));

  console.log(`Found ${files.length} WEBP files`);

  for (const file of files) {
    const input = path.join(folder, file);
    const output = path.join(
      folder,
      path.basename(file, path.extname(file)) + ".jpg"
    );

    try {
      await sharp(input)
        .jpeg({ quality: 90 })
        .toFile(output);

      console.log(`✅ ${file} -> ${path.basename(output)}`);
    } catch (err) {
      console.log(`❌ Failed: ${file}`);
      console.log(err.message);
    }
  }

  console.log("Done.");
}

convert();