const characterizeTemperatureF = (tempFahrenheit) => {
  if (typeof tempFahrenheit !== "number") {
    return "Invalid input";
  }

  if (tempFahrenheit > 85) {
    return "hot";
  } else if (tempFahrenheit < 40) {
    return "cold";
  } else {
    return "moderate";
  }
};

module.exports = characterizeTemperatureF;
