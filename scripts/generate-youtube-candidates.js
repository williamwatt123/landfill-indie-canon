const path = require("path");
const { execSync } = require("child_process");
const ExcelJS = require("exceljs");

async function main() {

  const inputFile = path.join(
    __dirname,
    "../temp-assets/missing-youtube.xlsx"
  );

  const outputFile = path.join(
    __dirname,
    "../temp-assets/youtube-candidates.xlsx"
  );

  const inputWorkbook = new ExcelJS.Workbook();
  await inputWorkbook.xlsx.readFile(inputFile);

  const inputSheet =
    inputWorkbook.getWorksheet(1);

  const outputWorkbook =
    new ExcelJS.Workbook();

  const outputSheet =
    outputWorkbook.addWorksheet(
      "Candidates"
    );

  outputSheet.columns = [
    {
      header: "Slug",
      key: "slug",
      width: 30
    },
    {
      header: "Band",
      key: "band",
      width: 30
    },
    {
      header: "Track",
      key: "track",
      width: 40
    },
    {
      header: "Video ID",
      key: "videoId",
      width: 20
    },
    {
      header: "Title",
      key: "title",
      width: 80
    },
    {
      header: "Embed URL",
      key: "embed",
      width: 50
    }
  ];

  for (
    let rowNum = 2;
    rowNum <= inputSheet.rowCount;
    rowNum++
  ) {

    const row =
      inputSheet.getRow(rowNum);

    const slug =
      String(
        row.getCell(1).value || ""
      ).trim();

    const band =
      String(
        row.getCell(2).value || ""
      ).trim();

    const track =
      String(
        row.getCell(3).value || ""
      ).trim();

    const query =
      `${band} ${track} official`;

    console.log(
      `Searching: ${query}`
    );

    try {

      const command =
        `python -m yt_dlp --print "%(id)s|%(title)s" "ytsearch1:${query}"`;

      const output =
        execSync(command, {
          encoding: "utf8"
        });

      const lines =
        output.trim().split("\n");

      const result =
        lines[lines.length - 1];

      const firstPipe =
        result.indexOf("|");

      if (firstPipe === -1) {
        throw new Error(
          "Unexpected result format"
        );
      }

      const videoId =
        result.substring(
          0,
          firstPipe
        );

      const title =
        result.substring(
          firstPipe + 1
        );

      outputSheet.addRow({
        slug,
        band,
        track,
        videoId,
        title,
        embed:
          `https://www.youtube.com/embed/${videoId}`
      });

    } catch (err) {

      console.log(
        `FAILED: ${band} - ${track}`
      );

      outputSheet.addRow({
        slug,
        band,
        track,
        videoId: "",
        title: "FAILED",
        embed: ""
      });
    }
  }

  await outputWorkbook.xlsx.writeFile(
    outputFile
  );

  console.log("");
  console.log(
    `Created: ${outputFile}`
  );
}

main().catch(console.error);