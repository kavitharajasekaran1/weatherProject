const express = require("express");
const {
  getWeatherForecast,
} = require("../controllers/weatherController");
const validate = require("../middleware/validationMiddleware");
const { forecastQuerySchema } = require("../middleware/weatherValidator");

const router = express.Router();

// Define the route for getting the weather forecast
// The validation middleware runs before the controller.
// It validates req.query against the forecastQuerySchema.
router.get("/forecast", validate(forecastQuerySchema), getWeatherForecast);

module.exports = router;