// Assuming config file is one level up
const config = require("../config");
const characterizeTemperatureF = require("../utils/characterizeTemperatureF");
const {
  NotFoundError,
  ServiceUnavailableError,
} = require("../utils/customErrors");
const requestProcessor = require("../utils/requestProcessor");
const retry = require("../utils/retry");

/**
 * Service class to handle weather-related operations.
 */
class WeatherService {
  /**
   * @param {object} options - Dependencies for the service.
   * @param {function} options.requestProcessor - The function to make HTTP requests.
   * @param {function} options.retry - The retry utility function.
   */
  constructor({ requestProcessor, retry }) {
    this.requestProcessor = requestProcessor;
    this.retry = retry;
  }

  /**
   * Fetches and processes weather data from the weather.gov API.
   * @param {string} latitude - The latitude for the location.
   * @param {string} longitude - The longitude for the location.
   * @returns {Promise<object>} A promise that resolves to the weather data JSON.
   */
  async getForecast(latitude, longitude) {
    try {
      const apiUrl = config.WEATHER_URL;
      const weatherUrl = `${apiUrl}/${latitude},${longitude}`;
      const weatherResponse = await this.retry(() => this.requestProcessor(weatherUrl));
      const forcastUrl = weatherResponse?.properties?.forecast;

      if (!forcastUrl) {
        throw new NotFoundError(`Forecast URL not found for the given coordinates.`);
      }

      // Fetch the detailed forecast using the URL from the first response
      const forecastResponse = await this.retry(() => this.requestProcessor(forcastUrl));
      const periods = forecastResponse.properties?.periods;

      if (!periods || periods.length === 0) {
        throw new NotFoundError(`No forecast periods found for the given coordinates.`);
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
      // If it's already one of our custom errors, re-throw it.
      if (error.statusCode) throw error;
      // Otherwise, wrap it in a ServiceUnavailableError.
      throw new ServiceUnavailableError(`Failed to fetch weather data: ${error.message}`);
    }
  }
}



// Create a singleton instance of the service with its dependencies injected.
const weatherServiceInstance = new WeatherService({ requestProcessor, retry });

module.exports = weatherServiceInstance;

// Export the class for testing purposes
module.exports.WeatherService = WeatherService;
