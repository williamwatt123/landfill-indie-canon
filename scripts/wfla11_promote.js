const fs = require("fs");
const path = require("path");

const ROOT_DIR =
  path.join(__dirname, "..");

// =====================================
// SOURCES
// =====================================

const STAGING_JSON_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "staging"
  );

const BAND_PHOTOS_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "band-photos"
  );

const LOGO_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "logo-artwork"
  );

const TRACK_ARTWORK_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "track-artwork"
  );

const ALBUM_ARTWORK_DIR =
  path.join(
    ROOT_DIR,
    "temp-assets",
    "album-artwork"
  );

// ================