const { WeatherService } = require('../services/weatherService');
const requestProcessor = require('../utils/requestProcessor');
const retry = require('../utils/retry');
const { NotFoundError, ServiceUnavailableError } = require('../utils/customErrors');

// Mock all dependencies of the weatherService
jest.mock('../utils/requestProcessor');
jest.mock('../utils/retry');
jest.mock('../config', () => ({
  WEATHER_URL: 'https://api.test.com/points',
  // We mock other config properties as well to ensure a clean test environment
  API_KEY: 'test-api-key'
}));

describe('weatherService', () => {
  let weatherService;

  beforeEach(() => {
    jest.resetAllMocks();
    // Mock retry to simply execute the function once without any delay or retries.
    retry.mockImplementation(fn => fn());
    // Create a new service instance for each test with mocked dependencies
    weatherService = new WeatherService({ requestProcessor, retry });
  });

  afterEach(() => {
    // Restore real timers if fake timers were used
    jest.useRealTimers();
  });

  it('should select the forecast period that matches the current time', async () => {
    // Arrange
    jest.useFakeTimers(); // Use fake timers to control `new Date()`
    // Set a specific time that falls within the second period
    const mockNow = new Date('2025-11-20T20:00:00-05:00');
    jest.setSystemTime(mockNow);

    const latitude = '38.8';
    const longitude = '-77.1';
    const forecastUrl = 'https://api.test.com/forecast';
    const mockPeriods = [
      { name: 'Today', temperature: 75, shortForecast: 'Sunny', startTime: '2025-11-20T06:00:00-05:00', endTime: '2025-11-20T18:00:00-05:00' },
      { name: 'Tonight', temperature: 55, shortForecast: 'Clear', startTime: '2025-11-20T18:00:00-05:00', endTime: '2025-11-21T06:00:00-05:00' }
    ];

    requestProcessor.mockResolvedValueOnce({
      properties: { forecast: forecastUrl }
    });
    requestProcessor.mockResolvedValueOnce({
      properties: { periods: mockPeriods }
    });

    // Act
    const result = await weatherService.getForecast(latitude, longitude);

    // Assert
    expect(requestProcessor).toHaveBeenCalledTimes(2);
    expect(retry).toHaveBeenCalledTimes(2);
    expect(result).toEqual({
      shortForecast: mockPeriods[1].shortForecast,
      weatherForcast: 'moderate', // characterizeTemperatureF(55) -> 'moderate'
    });
  });

  it('should fall back to the first forecast period if no period matches the current time', async () => {
    // Arrange
    jest.useFakeTimers();
    // Set a time that is before any forecast period starts
    const mockNow = new Date('2025-11-20T04:00:00-05:00');
    jest.setSystemTime(mockNow);

    const latitude = '38.8';
    const longitude = '-77.1';
    const forecastUrl = 'https://api.test.com/forecast';
    const mockPeriods = [
      { name: 'Today', temperature: 75, shortForecast: 'Sunny', startTime: '2025-11-20T06:00:00-05:00', endTime: '2025-11-20T18:00:00-05:00' },
      { name: 'Tonight', temperature: 55, shortForecast: 'Clear', startTime: '2025-11-20T18:00:00-05:00', endTime: '2025-11-21T06:00:00-05:00' }
    ];

    requestProcessor.mockResolvedValueOnce({
      properties: { forecast: forecastUrl }
    });
    requestProcessor.mockResolvedValueOnce({
      properties: { periods: mockPeriods }
    });

    // Act
    const result = await weatherService.getForecast(latitude, longitude);

    // Assert
    // Should use the temperature from the first forecast period as a fallback
    expect(result).toEqual({
      shortForecast: mockPeriods[0].shortForecast,
      weatherForcast: 'moderate', // characterizeTemperatureF(75) -> 'hot'
    });
  });

  it('should throw NotFoundError if the initial weather response does not contain a forecast URL', async () => {
    // Arrange
    requestProcessor.mockResolvedValueOnce({ properties: {} });

    // Act & Assert
    await expect(weatherService.getForecast('38.8', '-77.1')).rejects.toThrow(NotFoundError);
    expect(requestProcessor).toHaveBeenCalledTimes(1);
  });

  it('should throw NotFoundError if the forecast response contains no periods', async () => {
    // Arrange
    const forecastUrl = 'https://api.test.com/forecast';
    requestProcessor.mockResolvedValueOnce({ properties: { forecast: forecastUrl } });
    requestProcessor.mockResolvedValueOnce({ properties: { periods: [] } }); // Empty periods array

    // Act & Assert
    await expect(weatherService.getForecast('38.8', '-77.1')).rejects.toThrow(NotFoundError);
    expect(requestProcessor).toHaveBeenCalledTimes(2);
  });

  it('should throw ServiceUnavailableError if requestProcessor fails', async () => {
    // Arrange
    const errorMessage = 'Network Failure';
    requestProcessor.mockRejectedValue(new Error(errorMessage));

    // Act & Assert
    await expect(weatherService.getForecast('38.8', '-77.1')).rejects.toThrow(ServiceUnavailableError);
  });
});
