const { weatherService } = require("../services/weatherService");
const {
  sendSuccessResponse,
  sendErrorResponse,
} = require("../utils/responseHandler");

/**
 * Controller to get the weather forecast for a given location.
 * @param {object} req - The Express request object.
 * @param {object} res - The Express response object.
 */
const getWeatherForecast = async (req, res) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    return sendErrorResponse(res, "Latitude and longitude are required.", 400);
  }

  try {
    // Fetch weather data from the service
    const weatherData = await weatherService(latitude, longitude);
    sendSuccessResponse(res, { weatherData: weatherData });
  } catch (error) {
    sendErrorResponse(
      res,
      error.message || "Failed to get weather forecast.",
      500
    );
  }
};

module.exports = {
  getWeatherForecast,
};
