//clean user input city
export function formatInput(city) {
  const toogleSwitch = document.getElementById("toogleSwitch")
  const metric = toogleSwitch.checked ? "us" : "uk"
  const cityName = city.trim()
  if (!cityName) {
    const error = new Error("Input Empty")
    error.type = "EMPTY INPUT"
    throw error
  }
  return {
    name: cityName,
    units: metric,
  }
}

export function showLoading() {
  if (document.querySelector(".loading-screen")) return

  const template = document.querySelector("#loading-template")
  const loading = template.content.cloneNode(true)

  document.getElementById("app").appendChild(loading)
}

export function hideLoading() {
  document.querySelector(".loading-screen")?.remove()
}
