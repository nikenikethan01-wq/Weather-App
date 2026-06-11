import { formatInput } from "../../utils/utils.js"
import getCityWeatherReport from "./getCityWeatherReport.js"

export default async function getCitiesWeatherReport() {
  const cities = ["New York", "London", "Beijing"]
  const apiResponse = cities.map(async (city) => {
    try {
      const cityData = formatInput(city)
      const response = await getCityWeatherReport(cityData)
      return response
    } catch (error) {
      if (error.type === "API ERROR")
        console.log("API ERROR - Returning default values.")
      return {
        address: `${city}`,
        days: [
          {
            temp: 0,
            tempmax: 0,
            tempmin: 0,
            conditions: "error",
            icon: "default icon",
          },
        ],
      }
    }
  })

  return Promise.allSettled(apiResponse)
}
