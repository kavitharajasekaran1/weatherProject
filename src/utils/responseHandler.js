/**
 * @fileoverview This module provides standardized success and error response handlers for the Express application.
 */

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

module.exports = {
  sendSuccessResponse,
  sendErrorResponse,
};
