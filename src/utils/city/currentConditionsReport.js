// Get Current Conditions of the City
export default function currentConditionsReport(day) {
  const windValue = day.windspeed
  const wind = {
    name: "Wind Speed",
    icon: "windsock",
    value: windValue,
    message:
      windValue <= 19
        ? "Low"
        : windValue <= 49
          ? "Moderate"
          : windValue <= 120
            ? "High"
            : "Very High",
  }

  const humidity = {
    name: "Humidity",
    icon: "humidity",
    value: `${Math.floor(day.humidity)}%`,
    dew: day.dew,
  }
  const uvValue = day.uvindex
  const uvIndex = {
    name: "UV Index",
    icon: "uv",
    value: uvValue,
    message:
      uvValue <= 2
        ? "Low"
        : uvValue <= 5
          ? "Moderate"
          : uvValue <= 7
            ? "High"
            : uvValue <= 10
              ? "Very High"
              : "Extreme",
  }
  const pValue = day.pressure
  const pressure = {
    name: "Pressure",
    icon: "pressure",
    value: pValue,
    message:
      pValue < 1000
        ? "Low"
        : pValue <= 1020
          ? "Moderate"
          : pValue <= 1030
            ? "High"
            : "Very High",
  }

  return [wind, humidity, uvIndex, pressure]
}
