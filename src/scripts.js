import "./styles.css"
import app from "./app.js"
import getCurrentLocationCoordinates from "./api/locationApi/getCurrentLocationCoordinates.js"
import getCurrentLocationName from "./api/locationApi/getCurrentLocationName.js"
import rederLocationName from "./view/renderLocationName.js"
import render from "./view/render.js"
document.addEventListener("click", async (ev) => {
  if (ev.target.matches(".search-btn")) {
    ev.preventDefault()
    const renderData = await app()
    if (!renderData) return
    render(renderData)
  }

  if (ev.target.matches("#toogleSwitch")) {
    const cityName = document.querySelector(".user-input").value
    if (!cityName) {
      ev.preventDefault()
      alert("City cannot be empty")
      return
    }
    const renderData = await app()
    if (!renderData) return
    render(renderData)
  }

  if (ev.target.closest(".location-btn")) {
    ev.preventDefault()
    try {
      const coordinates = await getCurrentLocationCoordinates()
      const locationName = await getCurrentLocationName(coordinates)
      rederLocationName(locationName)
      const renderData = await app()
      if (!renderData) return
      render(renderData)
    } catch (error) {
      console.log(error)
      alert("Denied Geolocation")
      return
    }
  }

  if (ev.target.matches(".fa-x")) {
    console.log("hello")
    const input = document.querySelector(".user-input")
    input.value = ""
  }
})
