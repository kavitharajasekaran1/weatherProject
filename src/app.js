const express = require("express");
const cors = require("cors");
const weatherRoutes = require("./routes/weatherRoutes");
//creating express application
const app = express();
// Parsing incoming JSON requests
app.use(express.json());
// Parsing the URL-encoded data
app.use(express.urlencoded({ extended: false }));
// Enabling CORS for cross-origin requests
app.use(cors());
// --- Routes ---
app.use("/api/weather", weatherRoutes);

module.exports = app;
