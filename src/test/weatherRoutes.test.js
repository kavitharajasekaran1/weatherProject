const request = require('supertest');
const app = require('../app'); // Import the Express application
const { weatherService } = require('../services/weatherService');

// Mock the entire weatherService module
jest.mock('../services/weatherService');

describe('Weather Routes Integration Test', () => {

  // Clear mocks before each test to ensure a clean state
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/weather/forecast', () => {

    it('should return 200 with weather data for a valid request', async () => {
      // Arrange: Mock the service to return successful data
      const mockWeatherData = { shortForecast: 'Mostly Sunny', weatherForcast: 'hot' };
      weatherService.mockResolvedValue(mockWeatherData);

      // Act: Make a request to the endpoint using supertest
      const response = await request(app)
        .get('/api/weather/forecast?latitude=38.8&longitude=-77.1')
        .expect('Content-Type', /json/)
        .expect(200);

      // Assert: Check the response body and that the service was called
      expect(response.body.status).toBe('success');
      expect(response.body.data).toEqual({ weatherData: mockWeatherData });
      expect(weatherService).toHaveBeenCalledWith('38.8', '-77.1');
      expect(weatherService).toHaveBeenCalledTimes(1);
    });

    it('should return 400 if latitude or longitude is missing', async () => {
      // Act: Make a request with a missing query parameter
      const response = await request(app)
        .get('/api/weather/forecast?latitude=38.8')
        .expect('Content-Type', /json/)
        .expect(400);

      // Assert: Check the error message
      expect(response.body.status).toBe('error');
      expect(response.body.message).toBe('Latitude and longitude are required.');
      expect(weatherService).not.toHaveBeenCalled();
    });

    it('should return 500 if the weather service fails', async () => {
      // Arrange: Mock the service to throw an error
      const errorMessage = 'External API is down';
      weatherService.mockRejectedValue(new Error(errorMessage));

      // Act: Make a valid request that will trigger the service error
      const response = await request(app)
        .get('/api/weather/forecast?latitude=38.8&longitude=-77.1')
        .expect('Content-Type', /json/)
        .expect(500);

      // Assert: Check the error response
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain(errorMessage);
    });
  });
});
