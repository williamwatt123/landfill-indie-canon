const fs = require("fs");
const path = require("path");
const axios = require("axios");

// Hard‑coded SerpAPI key (safe for testing)
const SERPAPI_API_KEY = "3cb395c854499296ab87b8f0f7c130e447ed7dff8eb669df06623bfb97a096ea";

// Manual checkpoint folder (your curated images)
const EXISTING_DIR = "C:/Users/willi/landfill-indie-canon/images/bands";

// Temporary output folder (new downloads)
const TEMP_DIR = "C:/Users/willi/landfill-indie-canon/temp-band-photos";

// Ensure temp folder exists
if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR);

// Bands JSON folder
const BANDS_DIR = "C:/Users/willi/landfill-indie-canon/_data/bands";

// Helper: kebab‑case filename to match /images/bands/*.jpg
function safeFileName(name) {
    return name
        .toLowerCase()
        .trim()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")   // non‑alnum → hyphen
        .replace(/^-+|-+$/g, "");      // trim leading/trailing hyphens
}

// Helper: check if ANY extension exists
function fileExistsAnyExt(basePath) {
    const exts = [".jpg", ".jpeg", ".png", ".webp"];
    return exts.some(ext => fs.existsSync(basePath + ext));
}

// Fetch one valid image via SerpAPI
async function fetchBandPhoto(bandName) {
    const safeName = safeFileName(bandName);

    const tempBase = path.join(TEMP_DIR, safeName);
    const existingBase = path.join(EXISTING_DIR, safeName);

    // 1️⃣ Skip if already in your curated folder (any extension)
    if (fileExistsAnyExt(existingBase)) {
        console.log(`✔ Already exists (manual folder): ${bandName} → ${safeName}`);
        return;
    }

    // 2️⃣ Skip if already downloaded in temp folder (any extension)
    if (fileExistsAnyExt(tempBase)) {
        console.log(`✔ Already downloaded: ${bandName} → ${safeName}`);
        return;
    }

    // Output file will always be .jpg for consistency
    const outputFile = tempBase + ".jpg";

    console.log(`🔎 Searching image for: ${bandName} (${safeName})`);

    try {
        const serpParams = {
            api_key: SERPAPI_API_KEY,
            engine: "google",
            q: `${bandName} band photo`,
            tbm: "isch",
            num: 10
        };

        const serpResponse = await axios.get("https://serpapi.com/search", {
            params: serpParams,
            timeout: 10000
        });

        const images = serpResponse.data.images_results;
        if (!images || images.length === 0) {
            console.log(`✖ No image results for: ${bandName}`);
            return;
        }

        let saved = false;

        // Try multiple image URLs until one works
        for (const imgMeta of images) {
            const imageUrl =
                imgMeta.original ||
                imgMeta.thumbnail ||
                imgMeta.link;

            if (!imageUrl) continue;

            try {
                const imgResp = await axios.get(imageUrl, {
                    responseType: "arraybuffer",
                    timeout: 50000
                });

                const sizeKb = imgResp.data.length / 1024;

                // Skip tiny/junk images
                if (sizeKb < 5) {
                    console.log(`⚠ Too small (${sizeKb.toFixed(1)} KB), skipping: ${bandName}`);
                    continue;
                }

                fs.writeFileSync(outputFile, imgResp.data);
                console.log(`💾 Saved (${sizeKb.toFixed(1)} KB): ${outputFile}`);

                saved = true;
                break;

            } catch (e) {
                console.log(`⚠ Download error for ${bandName}: ${e.message}`);
            }
        }

        if (!saved) {
            console.log(`✖ Could not get a valid image for: ${bandName}`);
        }

    } catch (err) {
        console.log(`⚠ Search error for ${bandName}: ${err.message}`);
    }
}

// Main loop
async function main() {
    const files = fs.readdirSync(BANDS_DIR).filter(f => f.endsWith(".json"));

    console.log(`📂 Found ${files.length} band files`);

    for (const file of files) {
        const fullPath = path.join(BANDS_DIR, file);

        let json;
        try {
            json = JSON.parse(fs.readFileSync(fullPath, "utf8"));
        } catch (e) {
            console.log(`⚠ Cannot parse ${file}: ${e.message}`);
            continue;
        }

        const bandName = json.band || json.name;
        if (!bandName) {
            console.log(`⚠ No band name in ${file}`);
            continue;
        }

        await fetchBandPhoto(bandName);
    }

    console.log("✅ Done.");
}

main();