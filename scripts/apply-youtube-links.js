const fs = require("fs");
const path = require("path");
const ExcelJS = require("exceljs");

async function main() {

  const workbook = new ExcelJS.Workbook();

  await workbook.xlsx.readFile(
    path.join(
      __dirname,
      "../temp-assets/youtube-candidates.xlsx"
    )
  );

  const sheet = workbook.getWorksheet(1);

  const bandsFolder =
    path.join(
      __dirname,
      "../_data/bands"
    );

  const skip = new Set([
    "make-model",
    "neon-neon"
  ]);

  let updated = 0;
  let skipped = 0;

  for (
    let rowNum = 2;
    rowNum <= sheet.rowCount;
    rowNum++
  ) {

    const row = sheet.getRow(rowNum);

    const slug =
      String(
        row.getCell(1).value || ""
      ).trim();

    const embedUrl =
      String(
        row.getCell(6).value || ""
      ).trim();

    if (!slug || !embedUrl) {
      skipped++;
      continue;
    }

    if (skip.has(slug)) {

      console.log(
        `SKIP REVIEW: ${slug}`
      );

      skipped++;
      continue;
    }

    const jsonFile =
      path.join(
        bandsFolder,
        `${slug}.json`
      );

    if (
      !fs.existsSync(jsonFile)
    ) {

      console.log(
        `Missing JSON: ${slug}`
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

    json.youtube = embedUrl;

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
      `UPDATED: ${slug}`
    );
  }

  console.log("");
  console.log("==========");
  console.log(
    `Updated: ${updated}`
  );
  console.log(
    `Skipped: ${skipped}`
  );
  console.log("==========");
}

main().catch(console.error);