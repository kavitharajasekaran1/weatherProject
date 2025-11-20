const weatherService = require("../services/weatherService");
const { sendSuccessResponse } = require("../utils/responseHandler");
const controllerWrapper = require("../utils/controllerWrapper");

/**
 * Controller to get the weather forecast for a given location.
 * @param {object} req - The Express request object.
 * @param {object} res - The Express response object.
 */
const getWeatherForecastHandler = async (req, res) => {
  const { latitude, longitude } = req.query;

  const weatherData = await weatherService.getForecast(latitude, longitude);
  sendSuccessResponse(res, { weatherData: weatherData });
};

module.exports = {
  getWeatherForecast: controllerWrapper(getWeatherForecastHandler),
};
