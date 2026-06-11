import hourlyReport from "./hourlyReport.js"
import weeklyReport from "./weeklyReport.js"
import currentConditionsReport from "./currentConditionsReport.js"

//Clean API returned data
export default function processCityApiData(data) {
  const processedData = {}
  const name = data.address
  processedData.cityName = `${name.charAt(0).toUpperCase()}${name.slice(1)}`
  processedData.description = data.days[0].description
  processedData.date = new Date().toDateString()
  processedData.latitude = data.latitude
  processedData.longitude = data.longitude
  processedData.temp = `${Math.floor(data.days[0].temp)}°`
  processedData.tempMax = `${Math.floor(data.days[0].tempmax)}°`
  processedData.tempMin = `${Math.floor(data.days[0].tempmin)}°`
  processedData.feelsLike = `${Math.floor(data.days[0].feelslike)}°`
  processedData.hourlyReport = hourlyReport(data.days[0].hours)
  processedData.weeklyReport = weeklyReport(data.days)
  processedData.currentCondition = currentConditionsReport(data.days[0])
  return processedData
}
