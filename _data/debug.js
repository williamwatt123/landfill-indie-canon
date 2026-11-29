module.exports = (data) => {
  return {
    bandsExists: typeof data.bands !== "undefined",
    bandsType: typeof data.bands,
    bandsLength: data.bands ? data.bands.length : 0,
    root: process.cwd(),
    dataFolderExists: require("fs").existsSync("_data"),
    bandsFolderExists: require("fs").existsSync("_data/bands"),
    filesInBands: require("fs").existsSync("_data/bands")
      ? require("fs").readdirSync("_data/bands")
      : []
  };
};
