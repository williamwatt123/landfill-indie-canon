const path = require("path");
const { execSync } = require("child_process");
const ExcelJS = require("exceljs");

async function main() {

  const workbook =
    new ExcelJS.Workbook();

  const filePath =
    path.join(
      __dirname,
      "../exports/New_Candidates.xlsx"
    );

  await workbook.xlsx.readFile(
    filePath
  );

  const sheet =
    workbook.getWorksheet(
      "New Candidates AI pass 2"
    );

  if (!sheet) {

    throw new Error(
      "Sheet not found: New Candidates AI pass 2"
    );

  }

  // =====================================
  // FIND COLUMNS
  // =====================================

  const headerRow =
    sheet.getRow(1);

  const columns = {};

  headerRow.eachCell(
    (cell, colNumber) => {

      const header =
        String(
          cell.value || ""
        )
        .trim()
        .toLowerCase();

      columns[header] =
        colNumber;

    }
  );

  const slugCol =
    columns["slug"];

  const bandCol =
    columns["band"];

  const trackCol =
    columns["track"];

  if (
    !slugCol ||
    !bandCol ||
    !trackCol
  ) {

    throw new Error(
      "Required columns missing: slug, band, track"
    );

  }

  // =====================================
  // ADD YOUTUBE COLUMN IF REQUIRED
  // =====================================

  let youtubeCol =
    columns["youtube"];

  if (!youtubeCol) {

    youtubeCol =
      headerRow.cellCount + 1;

    headerRow
      .getCell(youtubeCol)
      .value = "youtube";

  }

  // =====================================
  // PROCESS ROWS
  // =====================================

  let updated = 0;
  let failed = 0;

  for (
    let rowNum = 2;
    rowNum <= sheet.rowCount;
    rowNum++
  ) {

    const row =
      sheet.getRow(rowNum);

    const slug =
      String(
        row.getCell(
          slugCol
        ).value || ""
      ).trim();

    const band =
      String(
        row.getCell(
          bandCol
        ).value || ""
      ).trim();

    const track =
      String(
        row.getCell(
          trackCol
        ).value || ""
      ).trim();

    if (
      !slug ||
      !band ||
      !track
    ) {

      continue;

    }

    const existing =
      String(
        row.getCell(
          youtubeCol
        ).value || ""
      ).trim();

    if (existing) {

      continue;

    }

    const query =
      `${band} ${track} official`;

    console.log(
      `Searching: ${query}`
    );

    try {

      const command =
        `python -m yt_dlp --print "%(id)s" "ytsearch1:${query}"`;

      const videoId =
        execSync(
          command,
          {
            encoding: "utf8"
          }
        )
        .trim()
        .split("\n")
        .pop();

      const embedUrl =
        `https://www.youtube.com/embed/${videoId}`;

      row.getCell(
        youtubeCol
      ).value = embedUrl;

      updated++;

      console.log(
        `FOUND: ${band}`
      );

    }
    catch (err) {

      failed++;

      console.log(
        `FAILED: ${band}`
      );

    }

  }

  await workbook.xlsx.writeFile(
    filePath
  );

  console.log("");
  console.log("==========");
  console.log(
    `Updated: ${updated}`
  );
  console.log(
    `Failed: ${failed}`
  );
  console.log("==========");

}

main().catch(console.error);