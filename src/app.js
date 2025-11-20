const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { randomUUID } = require("crypto");
const weatherRoutes = require("./routes/weatherRoutes");
const { handleGlobalError } = require("./utils/responseHandler");
const logger = require("./utils/logger");
//creating express application
const app = express();
// Parsing incoming JSON requests
app.use(express.json());
// Parsing the URL-encoded data
app.use(express.urlencoded({ extended: false }));
// Enabling CORS for cross-origin requests
app.use(cors());

// --- Logging & Tracing Middleware ---

// Assign a unique traceId to each request
app.use((req, res, next) => {
  req.traceId = randomUUID();
  next();
});

// Configure morgan to use our winston logger
morgan.token("traceId", (req) => req.traceId);
app.use(
  morgan(':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" [TraceID: :traceId]', {
    stream: { write: (message) => logger.info(message.trim()) },
  })
);

// --- Routes ---
app.use("/api/weather", weatherRoutes);

// Global error handling middleware.
// This should be the last middleware added.
app.use((err, req, res, next) => {  
  handleGlobalError(err, res, req.traceId);
});

module.exports = app;
