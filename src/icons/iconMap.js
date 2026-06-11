const iconMap = {
  "clear-day": "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/clear-day.svg",
  "clear-night":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/clear-night.svg",

  "partly-cloudy-day":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/partly-cloudy-day.svg",
  "partly-cloudy-night":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/partly-cloudy-night.svg",

  cloudy: "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/overcast.svg",

  rain: "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/rain.svg",
  "showers-day":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/partly-cloudy-day-rain.svg",
  "showers-night":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/partly-cloudy-night-rain.svg",

  "thunder-rain":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/thunderstorms-rain.svg",
  "thunder-showers-day":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/thunderstorms-day.svg",
  "thunder-showers-night":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/thunderstorms-night.svg",

  snow: "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/snow.svg",
  "snow-showers-day":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/mostly-clear-day-snow.svg",
  "snow-showers-night":
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/mostly-clear-night-snow.svg",

  fog: "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/fog.svg",

  wind: "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/wind.svg",

  humidity: "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/humidity.svg",
  uv: "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/uv-index.svg",
  windsock: "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/windsock.svg",
  pressure:
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/thermometer-glass.svg",

  // fallback
  default: "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/not-available.svg",
}

export default function getIcon(icon) {
  return iconMap[icon] || iconMap.default
}
