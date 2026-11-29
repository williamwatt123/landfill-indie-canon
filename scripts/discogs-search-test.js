const axios = require("axios");

const TOKEN = "TNLUWqIprPewgelfzTnMEODFDXkZGpZGqhcAeoLq";

async function searchBand(name) {

  const response = await axios.get(
    "https://api.discogs.com/database/search",
    {
      params: {
        q: name,
        type: "artist"
      },
      headers: {
        Authorization: `Discogs token=${TOKEN}`,
        "User-Agent":
          "LandfillIndieCanon/1.0"
      }
    }
  );

  console.log(
    response.data.results.slice(0, 5)
  );
}

searchBand("Bombay Bicycle Club");