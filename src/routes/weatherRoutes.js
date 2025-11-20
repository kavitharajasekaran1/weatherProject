const express = require("express");
const { getWeatherForecast } = require("../controllers/weatherController");

const router = express.Router();

// GET /api/weather/forecast?latitude=38.98&longitude=-76.93
router.get("/forecast", getWeatherForecast);

module.exports = router;
