/**
 * @fileoverview Defines custom error classes for the application.
 */

/**
 * Error for when a requested resource is not found.
 */
class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
    this.statusCode = 404;
  }
}

/**
 * Error for when a third-party service is unavailable.
 */
class ServiceUnavailableError extends Error {
  constructor(message) {
    super(message);
    this.name = "ServiceUnavailableError";
    this.statusCode = 503;
  }
}

module.exports = { NotFoundError, ServiceUnavailableError };
