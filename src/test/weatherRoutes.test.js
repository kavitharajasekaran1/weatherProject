const request = require('supertest');
const app = require('../app'); // Import the Express application
const weatherService = require('../services/weatherService');
const { ServiceUnavailableError } = require('../utils/customErrors');

// Mock the entire weatherService module
jest.mock('../services/weatherService');

describe('Weather Routes', () => {
  // Clear mocks before each test to ensure a clean state
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/weather/forecast', () => {
    it('should return 200 with weather data for a valid request', async () => {
      // Arrange: Mock the service to return successful data
      const mockWeatherData = { shortForecast: 'Mostly Sunny', weatherForcast: 'hot' };
      weatherService.getForecast.mockResolvedValue(mockWeatherData);

      // Act: Make a request to the endpoint using supertest
      const response = await request(app)
        .get('/api/weather/forecast')
        .query({ latitude: 38.8, longitude: -77.1 });

      // Assert: Check the response body and that the service was called
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual({ weatherData: mockWeatherData });
      expect(weatherService.getForecast).toHaveBeenCalledWith('38.8', '-77.1');
      expect(weatherService.getForecast).toHaveBeenCalledTimes(1);
    });

    it('should return 400 if longitude is missing', async () => {
      // Act: Make a request with a missing query parameter
      const response = await request(app)
        .get('/api/weather/forecast')
        .query({ latitude: 38.8 });

      // Assert: Check the error message
      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toBe('"longitude" is a required query parameter.');
      expect(weatherService.getForecast).not.toHaveBeenCalled();
    });

    it('should return 400 if latitude is invalid', async () => {
      // Act: Make a request with an invalid latitude value
      const response = await request(app)
        .get('/api/weather/forecast')
        .query({ latitude: 100, longitude: -77.1 });

      // Assert: Check the error message from the Joi validation middleware
      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toBe('"latitude" must be less than or equal to 90.');
      expect(weatherService.getForecast).not.toHaveBeenCalled();
    });

    it('should return 503 if the weather service fails', async () => {
      // Arrange: Mock the service to throw an error
      const errorMessage = 'External API is down';
      // The service wraps errors in a ServiceUnavailableError
      weatherService.getForecast.mockRejectedValue(new ServiceUnavailableError(errorMessage));

      // Act: Make a valid request that will trigger the service error
      const response = await request(app)
        .get('/api/weather/forecast')
        .query({ latitude: 38.8, longitude: -77.1 });

      // Assert: Check the error response
      expect(response.status).toBe(503);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain(errorMessage);
    });
  });
});
