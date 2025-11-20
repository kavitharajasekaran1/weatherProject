const characterizeTemperatureF = require('../utils/characterizeTemperatureF');

describe('characterizeTemperatureF', () => {
  // Test case for "hot" temperatures
  test('should return "hot" for temperatures above 85', () => {
    expect(characterizeTemperatureF(90)).toBe('hot');
    expect(characterizeTemperatureF(105)).toBe('hot');
  });

  // Test case for "cold" temperatures
  test('should return "cold" for temperatures below 40', () => {
    expect(characterizeTemperatureF(30)).toBe('cold');
    expect(characterizeTemperatureF(-5)).toBe('cold');
  });

  // Test case for "moderate" temperatures
  test('should return "moderate" for temperatures between 40 and 85', () => {
    expect(characterizeTemperatureF(65)).toBe('moderate');
    expect(characterizeTemperatureF(50)).toBe('moderate');
  });

  // Test edge cases (boundaries)
  test('should return "moderate" for a temperature of exactly 85', () => {
    expect(characterizeTemperatureF(85)).toBe('moderate');
  });

  test('should return "moderate" for a temperature of exactly 40', () => {
    expect(characterizeTemperatureF(40)).toBe('moderate');
  });

  // Test invalid inputs
  test('should return "Invalid input" for non-numeric values', () => {
    expect(characterizeTemperatureF('a string')).toBe('Invalid input');
    expect(characterizeTemperatureF(null)).toBe('Invalid input');
    expect(characterizeTemperatureF(undefined)).toBe('Invalid input');
    expect(characterizeTemperatureF({})).toBe('Invalid input');
    expect(characterizeTemperatureF([])).toBe('Invalid input');
  });
});
