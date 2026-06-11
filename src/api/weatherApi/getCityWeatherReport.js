export default async function getCityWeatherReport(cityData) {
  const APIkey = "UJ2DMYAAA4NDRXUM27FMPZKXT"
  const APIResponse = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityData.name}?key=${APIkey}&unitGroup=${cityData.units}`,
  )
  if (!APIResponse.ok) {
    const error = new Error("API ERROR")
    error.type = "API ERROR"
    error.status = APIResponse.status
    throw error
  }

  return APIResponse.json()
}
