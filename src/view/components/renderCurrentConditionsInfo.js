import getIcon from "../../icons/iconMap.js"
export default function renderCurrentConditionsInfo(data) {
  const currentConditionsContainer =
    document.getElementById("current-conditions")
  const fragment = document.createDocumentFragment()
  data.city.currentCondition.forEach((item) => {
    const template = document.querySelector(".conditions-template")
    const container = template.content.firstElementChild.cloneNode(true)
    const img = container.querySelector("img")
    img.src = getIcon(item.icon)
    img.setAttribute("alt", `${item.icon} icon`)
    container.querySelector("h2").textContent = item.name
    container.querySelector("h3").textContent = item.value
    item.message
      ? (container.querySelector("p").textContent = item.message)
      : (container.querySelector("p").textContent = `Dew : ${item.dew}`)

    fragment.append(container)
  })
  currentConditionsContainer.innerHTML = ""
  currentConditionsContainer.append(fragment)
}
