import getIcon from "../../icons/iconMap.js"
export default function renderWeeklyInfo(data) {
  const weeklyContainer = document.getElementById("weekly")
  const fragment = document.createDocumentFragment()
  data.city.weeklyReport.forEach((day) => {
    const weeklyTemplate = document.querySelector(".weekly-template")
    const container = weeklyTemplate.content.firstElementChild.cloneNode(true)
    const imgSrc = getIcon(day.icon)
    const img = container.querySelector("img")
    img.src = imgSrc
    img.setAttribute("alt", `${day.icon} icon`)
    container.querySelector(".week-day h2").textContent = day.weekday
    container.querySelector(".week-day span").textContent = day.date
    container.querySelector(".week-report p").textContent =
      `Max ${day.tempmax} | Min ${day.tempmin}`
    container.querySelector(".week-report span").textContent = day.conditions
    fragment.append(container)
  })
  weeklyContainer.innerHTML = ""
  weeklyContainer.append(fragment)
}
