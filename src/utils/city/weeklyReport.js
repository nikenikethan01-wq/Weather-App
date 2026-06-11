// Get Seven Day's Report of the city
export default function weeklyReport(daysArray) {
  return daysArray.slice(0, 7).map((day) => {
    const dayDate = new Date(`${day.datetime}`)
    return {
      weekday: dayDate.toLocaleDateString("en-IN", { weekday: "short" }),
      date: dayDate.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "2-digit",
      }),
      icon: day.icon,
      tempmin: `${Math.floor(day.tempmin)}°`,
      tempmax: `${Math.floor(day.tempmax)}°`,
      conditions: day.conditions,
    }
  })
}
