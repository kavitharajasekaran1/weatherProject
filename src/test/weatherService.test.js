const { weatherService } = require('../services/weatherService');
const requestProcessor = require('../utils/requestProcessor');
const characterizeTemperatureF = require('../utils/characterizeTemperatureF');

// Mock all dependencies of the weatherService
jest.mock('../utils/requestProcessor');
jest.mock('../utils/characterizeTemperatureF');
jest.mock('../config', () => ({
  WEATHER_URL: 'https://api.test.com/points'
}));

describe('weatherService', () => {

  beforeEach(() => {
    jest.clearAllMocks();
    // Restore real timers after each test
    jest.useRealTimers();
  });

  it('should select the forecast period that matches the current time', async () => {
    // Arrange
    jest.useFakeTimers();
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
    characterizeTemperatureF.mockReturnValue('moderate');

    // Act
    const result = await weatherService(latitude, longitude);

    // Assert
    expect(requestProcessor).toHaveBeenCalledTimes(2);
    // Should use the temperature from the 'Tonight' forecast, as it matches the mocked current time
    expect(characterizeTemperatureF).toHaveBeenCalledWith(mockPeriods[1].temperature);
    expect(result).toEqual({
      shortForecast: mockPeriods[1].shortForecast,
      weatherForcast: 'moderate',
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
    characterizeTemperatureF.mockReturnValue('cold');

    // Act
    const result = await weatherService(latitude, longitude);

    // Assert
    // Should use the temperature from the first forecast period as a fallback
    expect(characterizeTemperatureF).toHaveBeenCalledWith(mockPeriods[0].temperature);
    expect(result).toEqual({
      shortForecast: mockPeriods[0].shortForecast,
      weatherForcast: 'cold',
    });
  });

  it('should return null if the initial weather response does not contain a forecast URL', async () => {
    // Arrange
    requestProcessor.mockResolvedValueOnce({ properties: {} });

    // Act
    const result = await weatherService('38.8', '-77.1');

    // Assert
    expect(result).toBeNull();
    expect(requestProcessor).toHaveBeenCalledTimes(1);
    expect(characterizeTemperatureF).not.toHaveBeenCalled();
  });

  it('should return null if the forecast response contains no periods', async () => {
    // Arrange
    const forecastUrl = 'https://api.test.com/forecast';
    requestProcessor.mockResolvedValueOnce({ properties: { forecast: forecastUrl } });
    requestProcessor.mockResolvedValueOnce({ properties: { periods: [] } }); // Empty periods array

    // Act
    const result = await weatherService('38.8', '-77.1');

    // Assert
    expect(result).toBeNull();
    expect(requestProcessor).toHaveBeenCalledTimes(2);
    expect(characterizeTemperatureF).not.toHaveBeenCalled();
  });

  it('should throw an error if requestProcessor fails', async () => {
    // Arrange
    const errorMessage = 'Network Failure';
    requestProcessor.mockRejectedValue(new Error(errorMessage));

    // Act & Assert
    await expect(weatherService('38.8', '-77.1')).rejects.toThrow(`Failed to fetch weather data: ${errorMessage}`);
  });
});
