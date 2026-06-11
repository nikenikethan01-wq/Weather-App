export default function renderCityInfo(data) {
  document.querySelector(".city-info h1").textContent =
    `${data.city.cityName} Weather`
  document.querySelector(".city-info p").textContent = data.city.description
  document.querySelector(".city-info span").textContent = data.city.date
  document.querySelector(".city-temp h2").textContent = data.city.temp
  document.querySelector(".city-temp p").textContent =
    `Max ${data.city.tempMax} | Min ${data.city.tempMin}`
  document.querySelector(".city-temp span").textContent =
    `Feels like ${data.city.feelsLike}`
}
