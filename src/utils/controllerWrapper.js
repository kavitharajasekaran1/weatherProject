/**
 * @fileoverview This module provides a generic wrapper for async Express controllers
 * to handle promise rejections and pass them to the global error handler.
 */

/**
 * Wraps an async controller function to catch any errors and pass them to `next`.
 * @param {function} fn - The async controller function to wrap.
 * @returns {function} An Express middleware function with error handling.
 */
const controllerWrapper = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = controllerWrapper;