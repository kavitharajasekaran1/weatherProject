/**
 * @fileoverview This module provides standardized success and error response handlers for the Express application.
 */

const logger = require("./logger");
/**
 * Sends a standardized success JSON response.
 * @param {object} res - The Express response object.
 * @param {object|Array} data - The payload to send in the response data.
 * @param {number} [statusCode=200] - The HTTP status code. Defaults to 200.
 * @returns {void}
 */
const sendSuccessResponse = (res, data, statusCode = 200) => {
  res.status(statusCode).json({
    status: 'success',
    data,
  });
};
/**
 * Sends a standardized error JSON response.
 * @param {object} res - The Express response object.
 * @param {string} message - The error message to send.
 * @param {number} [statusCode=500] - The HTTP status code. Defaults to 500.
 * @returns {void}
 */
const sendErrorResponse = (res, message, statusCode = 500) => {
  res.status(statusCode).json({
    status: 'error',
    message,
  });
};

/**
 * Handles errors from the global error middleware, sending a standardized response.
 * It checks for custom errors with a `statusCode` property.
 * @param {object} err - The error object.
 * @param {object} res - The Express response object.
 * @param {string} traceId - The unique ID for the request.
 * @returns {void}
 */
const handleGlobalError = (err, res, traceId) => {
  // Log the error with context
  logger.error(err.message, { stack: err.stack, traceId });

  // Use the status code from our custom error, or default to 500
  const statusCode = err.statusCode || 500;
  const message = err.statusCode ? err.message : `An unexpected internal server error occurred. TraceID: ${traceId}`;

  sendErrorResponse(res, message, statusCode);
};

module.exports = {
  sendSuccessResponse,
  sendErrorResponse,
  handleGlobalError,
};
