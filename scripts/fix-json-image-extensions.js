const fs = require("fs");
const path = require("path");

// Folders
const BANDS_DIR = "C:/Users/willi/landfill-indie-canon/_data/bands";
const IMAGES_DIR = "C:/Users/willi/landfill-indie-canon/images/bands";

// Convert band name to kebab-case filename
function safeFileName(name) {
    return name
        .toLowerCase()
        .trim()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function fixJsonFile(jsonPath) {
    const raw = fs.readFileSync(jsonPath, "utf8");
    const data = JSON.parse(raw);

    const bandName = data.band || data.name;
    if (!bandName) {
        console.log(`⚠ No band name in ${jsonPath}`);
        return;
    }

    const safeName = safeFileName(bandName);

    const jpgPath = path.join(IMAGES_DIR, `${safeName}.jpg`);
    const pngPath = path.join(IMAGES_DIR, `${safeName}.png`);

    let correctExt = null;

    if (fs.existsSync(jpgPath)) correctExt = "jpg";
    if (fs.existsSync(pngPath)) correctExt = "png";

    if (!correctExt) {
        console.log(`✖ No image found for ${bandName}`);
        return;
    }

    const correctPath = `/images/bands/${safeName}.${correctExt}`;

    if (data.photo !== correctPath) {
        console.log(`🔧 Fixing ${bandName}: ${data.photo} → ${correctPath}`);
        data.photo = correctPath;
        fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2));
    } else {
        console.log(`✔ Already correct: ${bandName}`);
    }
}

function main() {
    const files = fs.readdirSync(BANDS_DIR).filter(f => f.endsWith(".json"));

    console.log(`📂 Checking ${files.length} JSON files...\n`);

    for (const file of files) {
        const fullPath = path.join(BANDS_DIR, file);
        fixJsonFile(fullPath);
    }

    console.log("\n✅ Done.");
}

main();
