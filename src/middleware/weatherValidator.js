const Joi = require("joi");

/**
 * Joi schema for validating the query parameters of the weather forecast endpoint.
 */
const forecastQuerySchema = Joi.object({
  latitude: Joi.number().min(-90).max(90).required().messages({
    "number.base": `"latitude" must be a number.`,
    "number.min": `"latitude" must be greater than or equal to -90.`,
    "number.max": `"latitude" must be less than or equal to 90.`,
    "any.required": `"latitude" is a required query parameter.`,
  }),
  longitude: Joi.number().min(-180).max(180).required().messages({
    "number.base": `"longitude" must be a number.`,
    "number.min": `"longitude" must be greater than or equal to -180.`,
    "number.max": `"longitude" must be less than or equal to 180.`,
    "any.required": `"longitude" is a required query parameter.`,
  }),
});

module.exports = {
  forecastQuerySchema,
};