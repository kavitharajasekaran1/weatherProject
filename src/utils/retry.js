/**
 * @fileoverview Provides a generic retry mechanism for async functions.
 */

/**
 * Attempts to execute an async function multiple times with exponential backoff.
 * @param {function(): Promise<T>} fn The async function to execute.
 * @param {number} [retries=3] The total number of attempts.
 * @param {number} [delay=500] The initial delay in milliseconds between retries.
 * @returns {Promise<T>} A promise that resolves with the result of the function if it succeeds.
 * @template T
 */
const retry = async (fn, retries = 3, delay = 500) => {
  let lastError;

  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, delay * Math.pow(2, i)));
    }
  }

  throw lastError;
};

module.exports = retry;