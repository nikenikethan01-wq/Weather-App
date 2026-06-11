import renderCityInfo from "./components/rendercityInfo.js"
import renderHourlyInfo from "./components/renderHourlyInfo.js"
import renderWeeklyInfo from "./components/renderWeeklyInfo.js"
import renderCurrentConditionsInfo from "./components/renderCurrentConditionsInfo.js"
import renderTopCitiesInfo from "./components/renderTopCitiesInfo.js"
import app from "../app.js"

export default function render(data) {
  console.log(data)
  renderCityInfo(data)
  renderHourlyInfo(data)
  renderWeeklyInfo(data)
  renderCurrentConditionsInfo(data)
  renderTopCitiesInfo(data)
}

;(function () {
  const inputField = document.getElementById("user-input")
  inputField.value = "Sydney"
  app().then((data) => {
    if (data) render(data)
  })
})()
