// Assuming config file is one level up
const config = require("../config");
const characterizeTemperatureF = require("../utils/characterizeTemperatureF");
const requestProcessor = require("../utils/requestProcessor");

/**
 * Fetches and processes weather data from the weather.gov API.
 * @param {string} latitude - The latitude for the location.
 * @param {string} longitude - The longitude for the location.
 * @returns {Promise<object>} A promise that resolves to the weather data JSON.
 */
const weatherService = async (latitude, longitude) => {
  try {
    const apiUrl = config.WEATHER_URL;
    const weatherUrl = `${apiUrl}/${latitude},${longitude}`;
    const weatherResponse = await requestProcessor(weatherUrl);
    const forcastUrl = weatherResponse?.properties?.forecast;

    if (!forcastUrl) {
      return null;
    }

    // Fetch the detailed forecast using the URL from the first response
    const forecastResponse = await requestProcessor(forcastUrl);
    const periods = forecastResponse.properties?.periods;

    if (!periods || periods.length === 0) {
      return null; // No forecast periods available
    }

    const now = new Date();
    // Find the period where the current time is between the start and end times.
    let currentForecast = periods.find(period => {
      const startTime = new Date(period.startTime);
      const endTime = new Date(period.endTime);
      return now >= startTime && now <= endTime;
    });

    // If no current period is found (e.g., between forecast updates), default to the first one.
    if (!currentForecast) {
      currentForecast = periods[0];
    }

    return {
      shortForecast: currentForecast.shortForecast,
      weatherForcast: characterizeTemperatureF(currentForecast.temperature),
    };
  } catch (error) {
    throw new Error(`Failed to fetch weather data: ${error.message}`);
  }
};

module.exports = {
  weatherService,
};
