const { getWeatherForecast } = require('../controllers/weatherController');
const { weatherService } = require('../services/weatherService');
const { sendSuccessResponse, sendErrorResponse } = require('../utils/responseHandler');

// Mock the service and response handler modules
jest.mock('../services/weatherService');
jest.mock('../utils/responseHandler');

describe('getWeatherForecast Controller', () => {

  // Clear all mocks before each test to ensure a clean slate
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call weatherService and send a success response when latitude and longitude are provided', async () => {
    // Arrange: Set up mock request and response objects
    const req = {
      query: { latitude: '38.8899', longitude: '-77.0091' },
    };
    const res = {}; // Mock response object (doesn't need methods because we mocked the handler)
    const mockWeatherData = { shortForecast: 'Sunny', weatherForcast: 'hot' };

    // Mock the implementation of weatherService to return our test data
    weatherService.mockResolvedValue(mockWeatherData);

    // Act: Call the controller function
    await getWeatherForecast(req, res);

    // Assert: Verify that our mocks were called correctly
    expect(weatherService).toHaveBeenCalledWith('38.8899', '-77.0091');
    expect(sendSuccessResponse).toHaveBeenCalledWith(res, { weatherData: mockWeatherData });
    expect(sendErrorResponse).not.toHaveBeenCalled();
  });

  it('should send a 400 error response if latitude is missing', async () => {
    // Arrange
    const req = {
      query: { longitude: '-77.0091' },
    };
    const res = {};

    // Act
    await getWeatherForecast(req, res);

    // Assert
    expect(weatherService).not.toHaveBeenCalled();
    expect(sendErrorResponse).toHaveBeenCalledWith(res, 'Latitude and longitude are required.', 400);
  });

  it('should send a 500 error response if the weatherService throws an error', async () => {
    // Arrange
    const req = {
      query: { latitude: '38.8899', longitude: '-77.0091' },
    };
    const res = {};
    const errorMessage = 'API is down';
    weatherService.mockRejectedValue(new Error(errorMessage));

    // Act
    await getWeatherForecast(req, res);

    // Assert
    expect(weatherService).toHaveBeenCalledWith('38.8899', '-77.0091');
    expect(sendErrorResponse).toHaveBeenCalledWith(res, errorMessage, 500);
  });
});
