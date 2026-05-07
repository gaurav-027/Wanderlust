const axios = require("axios");

const WEATHER_KEY = process.env.WEATHERKEY;

async function getWeather(city) {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          units: "metric",
          appid: WEATHER_KEY
        }
      }
    );

    const data = response.data;

    return {
      temp: data.main.temp,
      condition: data.weather[0].description,
      high: data.main.temp_max,
      low: data.main.temp_min,
      clouds: data.clouds.all
    };

  } catch (error) {
    console.error("Weather fetch error:", error.message);
    return null;
  }
}

module.exports = getWeather;