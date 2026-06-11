export default function processCitiesApiData(citiesArray) {
  const data = citiesArray.map((city) => {
    return {
      cityName: city.value.address,
      temp: `${Math.floor(city.value.days[0].temp)}°`,
      tempmax: `${Math.floor(city.value.days[0].tempmax)}°`,
      tempmin: `${Math.floor(city.value.days[0].tempmin)}°`,
      icon: city.value.days[0].icon,
      conditions: city.value.days[0].conditions,
    }
  })
  return data
}
