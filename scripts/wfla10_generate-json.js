const fs = require("fs");
const path = require("path");
const ExcelJS = require("exceljs");

const APPLY_NEW_TAG = true;
const REMOVE_EXISTING_NEW_TAGS = true;

const ROOT_DIR =
  path.join(__dirname, "..");

const EXCEL_FILE =
  path.join(
    ROOT_DIR,
    "exports",
    "New_Candidates.xlsx"
  );

const PASS1_SHEET =
  "New Candidates AI pass 1";

const PASS2_SHEET =
  "New Candidates AI pass 2";

const STAGING_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "staging"
  );

const PRODUCTION_DIR =
  path.join(
    ROOT_DIR,
    "_data",
    "bands"
  );
  
  
  function parseArray(value) {

  if (!value) {
    return [];
  }

  const seen =
    new Set();

  return String(value)
    .split("|")
    .map(x => x.trim())
    .filter(Boolean)
    .filter(item => {

      if (
        seen.has(item)
      ) {

        return false;

      }

      seen.add(item);

      return true;

    });

}
async function main() {
fs.mkdirSync(
  STAGING_DIR,
  { recursive: true }
);

const workbook =
  new ExcelJS.Workbook();

await workbook.xlsx.readFile(
  EXCEL_FILE
);

const pass1 =
  workbook.getWorksheet(
    PASS1_SHEET
  );

const pass2 =
  workbook.getWorksheet(
    PASS2_SHEET
  );
  
  function getHeaders(sheet) {

  const headers = {};

  sheet.getRow(1)
    .eachCell(
      (cell, col) => {

        headers[
          String(
            cell.value || ""
          )
            .trim()
            .toLowerCase()
        ] = col;

      }
    );

  return headers;

}

const pass1Headers =
  getHeaders(pass1);

const pass2Headers =
  getHeaders(pass2);
const pass1Lookup =
  new Map();

for (
  let rowNum = 2;
  rowNum <= pass1.rowCount;
  rowNum++
) {

  const row =
    pass1.getRow(
      rowNum
    );

  const slug =
    String(
      row.getCell(
        pass1Headers["slug"]
      ).value || ""
    ).trim();

  if (
    slug
  ) {

    pass1Lookup.set(
      slug,
      row
    );

  }

}


function getValue(
  row,
  headers,
  column
) {

  const col =
    headers[
      column.toLowerCase()
    ];

  if (!col) {
    return "";
  }

  return String(
    row.getCell(col)
      .value || ""
  ).trim();

}

function jsonExists(
  slug
) {

  return fs.existsSync(
    path.join(
      PRODUCTION_DIR,
      `${slug}.json`
    )
  );

}
function removeNewTag(
  tags
) {

  return tags.filter(
    tag => tag !== "New"
  );

}
let created = 0;
let skipped = 0;

for (
  let rowNum = 2;
  rowNum <= pass2.rowCount;
  rowNum++
) {

  const pass2Row =
    pass2.getRow(
      rowNum
    );

  const slug =
    getValue(
      pass2Row,
      pass2Headers,
      "slug"
    );

  if (!slug) {
    continue;
  }

  const pass1Row =
    pass1Lookup.get(
      slug
    );

  if (!pass1Row) {

    console.log(
      `Missing Pass1: ${slug}`
    );

    continue;

  }

  if (
    jsonExists(slug)
  ) {

    console.log(
      `SKIP EXISTING: ${slug}.json`
    );

    skipped++;

    continue;

  }

const json = {

  slug,

  band: getValue(
    pass2Row,
    pass2Headers,
    "band"
  ),

  logo: getValue(
    pass2Row,
    pass2Headers,
    "logo_path"
  ),

  track: getValue(
    pass2Row,
    pass2Headers,
    "track"
  ),

  country: parseArray(
    getValue(
      pass2Row,
      pass2Headers,
      "country"
    )
  ),

  city: getValue(
    pass2Row,
    pass2Headers,
    "city"
  ),

  start_year: getValue(
    pass2Row,
    pass2Headers,
    "start_year"
  ),

  end_year: getValue(
    pass2Row,
    pass2Headers,
    "end_year"
  ),

  label: parseArray(
    getValue(
      pass1Row,
      pass1Headers,
      "label"
    )
  ),

  scene: parseArray(
    getValue(
      pass1Row,
      pass1Headers,
      "scene"
    )
  ),

  description: getValue(
    pass1Row,
    pass1Headers,
    "description"
  ),

  photo: getValue(
    pass2Row,
    pass2Headers,
    "artist_photo_path"
  ),

  artwork: getValue(
    pass2Row,
    pass2Headers,
    "track_artwork_path"
  ),

  wikipedia: getValue(
    pass2Row,
    pass2Headers,
    "wikipedia"
  ),

  discogs: getValue(
    pass2Row,
    pass2Headers,
    "discogs"
  ),

  bandcamp: getValue(
    pass2Row,
    pass2Headers,
    "bandcamp"
  ),

  website: getValue(
    pass2Row,
    pass2Headers,
    "website"
  ),

  youtube: getValue(
    pass2Row,
    pass2Headers,
    "youtube"
  ),

  key_tracks: parseArray(
    getValue(
      pass2Row,
      pass2Headers,
      "key_tracks"
    )
  ),

  key_album: getValue(
    pass2Row,
    pass2Headers,
    "key_album"
  ),

  key_album_discogs: getValue(
    pass2Row,
    pass2Headers,
    "key_album_discogs"
  ),

  key_track_discogs: getValue(
    pass2Row,
    pass2Headers,
    "key_track_discogs"
  ),

  similar_artists: parseArray(
    getValue(
      pass2Row,
      pass2Headers,
      "similar_artists"
    )
  ),

  member_projects: parseArray(
    getValue(
      pass2Row,
      pass2Headers,
      "member_projects"
    )
  ),

  commentary: getValue(
    pass1Row,
    pass1Headers,
    "commentary"
  ),

  genre: parseArray(
    getValue(
      pass1Row,
      pass1Headers,
      "genre"
    )
  ),

  track_commentary: getValue(
    pass1Row,
    pass1Headers,
    "track_commentary"
  ),

  album_commentary: getValue(
    pass1Row,
    pass1Headers,
    "album_commentary"
  ),

  influences: parseArray(
    getValue(
      pass1Row,
      pass1Headers,
      "influences"
    )
  ),

  confidence: getValue(
    pass1Row,
    pass1Headers,
    "confidence"
  )

};

if (
  getValue(
    pass2Row,
    pass2Headers,
    "album_artwork_status"
  ) === "N/A"
) {

  json.album_artwork = "";

} else {

  json.album_artwork =
    getValue(
      pass2Row,
      pass2Headers,
      "album_artwork_path"
    );

}

if (
  APPLY_NEW_TAG
) {

  json.tags = ["New"];

}

const outputFile =
  path.join(
    STAGING_DIR,
    `${slug}.json`
  );

fs.writeFileSync(
  outputFile,
  JSON.stringify(
    json,
    null,
    2
  ),
  "utf8"
);

created++;

console.log(
  `CREATED: ${slug}.json`
);


}  
 
console.log("");
console.log("==========");
console.log(
  `Created: ${created}`
);
console.log(
  `Skipped: ${skipped}`
);
console.log("=========="); 
}

main().catch(
  console.error
);
  
  
  
  