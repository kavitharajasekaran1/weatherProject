const { sendErrorResponse } = require("../utils/responseHandler");
const Joi = require("joi");

/**
 * Creates a validation middleware for Joi schemas.
 * @param {Joi.Schema} schema - The Joi schema to validate against.
 * @param {string} [source='query'] - The source of the data to validate ('body', 'query', 'params').
 * @returns {function} An Express middleware function.
 */
const validate = (schema, source = "query") => (req, res, next) => {
  const { error } = schema.validate(req[source]);

  if (error) {
    // Extract the first error message for a cleaner response
    const errorMessage = error.details[0].message;
    return sendErrorResponse(res, errorMessage, 400);
  }

  next();
};

module.exports = validate;