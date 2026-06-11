import getIcon from "../../icons/iconMap.js"
export default function renderHourlyInfo(data) {
  const hourlyContainer = document.getElementById("hourly")
  const fragment = document.createDocumentFragment()
  data.city.hourlyReport.forEach((hour) => {
    const hourlyTemplate = document.querySelector(".hourly-template")
    const container = hourlyTemplate.content.firstElementChild.cloneNode(true)
    const img = container.querySelector("img")
    img.src = getIcon(hour.icon)
    img.setAttribute("alt", `${hour.icon} icon`)
    container.querySelector("h2").textContent = hour.time
    container.querySelector("p").textContent = hour.temp
    fragment.append(container)
  })
  hourlyContainer.innerHTML = ""
  hourlyContainer.append(fragment)
}
