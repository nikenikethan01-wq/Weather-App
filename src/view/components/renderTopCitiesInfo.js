import getIcon from "../../icons/iconMap.js"
export default function renderTopCitiesInfo(data) {
  const topCitiesContainer = document.getElementById("top-cities")
  const fragment = document.createDocumentFragment()
  data.cities.forEach((city) => {
    const template = document.querySelector(".top-cities-template")
    const container = template.content.firstElementChild.cloneNode(true)
    const img = container.querySelector("img")
    img.src = getIcon(city.icon)
    img.setAttribute("alt", `${city.icon} icon`)
    container.querySelector("h2").textContent = city.cityName
    container.querySelector("p").textContent =
      `Max ${city.tempmax} | Min ${city.tempmin}`
    container.querySelector("span").textContent = city.conditions
    fragment.append(container)
  })
  topCitiesContainer.innerHTML = ""
  topCitiesContainer.append(fragment)
}
