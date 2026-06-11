export default async function getCurrentLocationName(coordinates) {
  const lat = coordinates.latitude
  const lon = coordinates.longtitude
  const response = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`,
  )

  const data = await response.json()
  return data.city
}
