/**
 * Calculate the "feels like" temperature using wind chill and heat index formulas
 * @param temperature - Temperature in Celsius
 * @param humidity - Relative humidity as percentage (0-100)
 * @param windSpeed - Wind speed in km/h
 * @returns Feels like temperature in Celsius
 */
export function calculateFeelsLike(
  temperature: number,
  humidity: number,
  windSpeed: number
): number {
  // Convert temperature to Fahrenheit for calculations
  const tempF = (temperature * 9) / 5 + 32;

  // Convert wind speed to mph
  const windMph = windSpeed * 0.621371;

  let feelsLikeF: number;

  if (tempF <= 50 && windMph > 3) {
    // Wind chill formula (for temperatures below 50°F and wind speeds above 3 mph)
    feelsLikeF =
      35.74 +
      0.6215 * tempF -
      35.75 * Math.pow(windMph, 0.16) +
      0.4275 * tempF * Math.pow(windMph, 0.16);
  } else if (tempF >= 80) {
    // Heat index formula (for temperatures above 80°F)
    // Simplified heat index calculation
    const humidityDecimal = humidity / 100;
    feelsLikeF =
      tempF +
      0.348444 * humidityDecimal +
      0.000009 * tempF * tempF * humidityDecimal -
      0.0000001 * tempF * tempF * tempF * humidityDecimal;
  } else {
    // For moderate temperatures, use the actual temperature
    feelsLikeF = tempF;
  }

  // Convert back to Celsius
  const feelsLikeC = ((feelsLikeF - 32) * 5) / 9;

  return Math.round(feelsLikeC);
}
