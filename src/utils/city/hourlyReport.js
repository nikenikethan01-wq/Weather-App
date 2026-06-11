// Get 24hr report of the city
export default function hourlyReport(hoursArray) {
  return hoursArray.map((hour) => {
    return {
      temp: `${Math.floor(hour.temp)}°`,
      icon: hour.icon,
      time: hour.datetime.slice(0, 5),
    }
  })
}
