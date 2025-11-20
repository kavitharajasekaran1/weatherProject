const winston = require("winston");
const config = require("../config");

const { combine, timestamp, json, errors } = winston.format;

const transports = [];

// In development, we want to log to the console with a simple, readable format.
if (config.ENVIRONMENT !== "production") {
  transports.push(
    new winston.transports.Console({
      format: combine(winston.format.colorize(), winston.format.simple()),
    })
  );
}

// In production, we log to files in a structured JSON format.
if (config.ENVIRONMENT === "production") {
  transports.push(
    new winston.transports.File({ filename: "logs/error.log", level: "error" }),
    new winston.transports.File({ filename: "logs/combined.log" })
  );
}

const logger = winston.createLogger({
  level: "info",
  format: combine(errors({ stack: true }), timestamp(), json()),
  transports,
  exitOnError: false, // Do not exit on handled exceptions
});

module.exports = logger;