const { getWeatherForecast } = require('../controllers/weatherController');
const weatherService = require('../services/weatherService');
const { sendSuccessResponse } = require('../utils/responseHandler');
const { ServiceUnavailableError } = require('../utils/customErrors');

// Mock the service and response handler modules
jest.mock('../services/weatherService');
jest.mock('../utils/responseHandler');

describe('Weather Controller', () => {
  // Clear all mocks before each test to ensure a clean slate
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call weatherService and send a success response on the happy path', async () => {
    // Arrange: Set up mock request and response objects
    const req = {
      query: { latitude: '38.8899', longitude: '-77.0091' },
    };
    const res = {}; // Mock response object (doesn't need methods because we mocked the handler)
    const next = jest.fn(); // Mock the 'next' function
    const mockWeatherData = { shortForecast: 'Sunny', weatherForcast: 'hot' };

    // Mock the implementation of weatherService to return our test data
    weatherService.getForecast.mockResolvedValue(mockWeatherData);

    // Act: Call the wrapped controller function
    await getWeatherForecast(req, res, next);

    // Assert: Verify that our mocks were called correctly
    expect(weatherService.getForecast).toHaveBeenCalledWith('38.8899', '-77.0091');
    expect(sendSuccessResponse).toHaveBeenCalledWith(res, { weatherData: mockWeatherData });
    // The 'next' function should not be called on success
    expect(next).not.toHaveBeenCalled();
  });

  it('should call the next function with an error if the service fails', (done) => {
    // Arrange
    const req = {
      query: { latitude: '38.8899', longitude: '-77.0091' },
    };
    const res = {};
    const errorMessage = 'API is down';
    const mockError = new Error(errorMessage);
    weatherService.getForecast.mockRejectedValue(mockError);

    // The 'next' function will be our test's assertion block.
    const next = (err) => {
      expect(err).toBe(mockError);
      done(); // Signal to Jest that the async test is complete.
    };

    // Act
    getWeatherForecast(req, res, next);
  });
});
