const axios = require("axios");

const UNSPLASH_KEY = process.env.UNSPLASH_KEY;

async function getCityPhotos(city) {
  const response = await axios.get(
    "https://api.unsplash.com/search/photos",
    {
      params: {
        query: city,
        per_page: 6
      },
      headers: {
        Authorization: `Client-ID ${UNSPLASH_KEY}`
      }
    }
  );

  return response.data.results;
}

module.exports = getCityPhotos;