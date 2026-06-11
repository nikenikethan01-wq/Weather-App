import { formatInput } from "./utils/utils.js"
import getCityWeatherReport from "./api/weatherApi/getCityWeatherReport.js"
import processCityApiData from "./utils/city/processCityApiData.js"
import getCitiesWeatherReport from "./api/weatherApi/getCitiesWeatherReport.js"
import processCitiesApiData from "./utils/cities/processCitiesApiData.js"
import { showLoading } from "./utils/utils.js"
import { hideLoading } from "./utils/utils.js"

export default async function app() {
  const cityName = document.querySelector(".user-input").value
  try {
    showLoading()
    const cityData = formatInput(cityName)
    const cityWeatherData = await getCityWeatherReport(cityData)
    const processedCityData = processCityApiData(cityWeatherData)
    const citiesWeatherData = await getCitiesWeatherReport()
    const processedCitiesData = processCitiesApiData(citiesWeatherData)
    return {
      city: processedCityData,
      cities: processedCitiesData,
    }
  } catch (error) {
    if (error.type === "API ERROR") {
      if (error.status === 401) {
        console.log("API key error")
        alert("Sorry! we are facing some technical issues.")
        return
      }
      if (error.status === 400 || error.status === 404) {
        console.log("Invalid City Name")
        alert("Enter a valid city Name")
        return
      }
    }
    if (error.type === "EMPTY INPUT") {
      console.log("Empty Input Field!")
      alert("City name cannot be empty")
      return
    }
  } finally {
    hideLoading()
  }
}
