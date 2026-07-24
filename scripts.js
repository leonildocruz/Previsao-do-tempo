const search = document.querySelector("#search")
const cityName = document.querySelector("#city-name")

search.addEventListener("submit", async (event) => {
  event.preventDefault()
  const city = cityName.value

  if (!city) {
    return showAlert("Digite uma cidade!!")
  }

  const apiKey = "8a60b2de14f7a17c7a11706b2cfcd87c"
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=pt_br`
  const results = await fetch(apiUrl)
  const json = await results.json()

  if (json.cod === 200) {
    showInfo({
      city: json.name,
      country: json.sys.country,
      temp: json.main.temp,
      tempMax: json.main.temp_max,
      tempMin: json.main.temp_min,
      description: json.weather[0].description,
      tempIcon: json.weather[0].icon,
      windSpeed: json.wind.speed,
      humidity: json.main.humidity,
    })
  } else {
    showAlert("Não foi possivel localizar...")
  }
})

function showInfo(json) {
  showAlert("")
  const dislay = document.querySelector("#info-container")
  dislay.classList.add("show")
  document.querySelector("#title").innerHTML = `${json.city}, ${json.country}`
  //   document.querySelector("#temp-img").innerHTML = `src="${json.}"`
  document.querySelector("#temp-value").innerHTML = `${json.temp}<sup>C°</sup>`
  document.querySelector("#tem-description").innerHTML = `${json.description}`
  document.querySelector("#temp_max").innerHTML = `${json.tempMax}<sup>C°</sup>`
  document.querySelector("#temp_min").innerHTML = `${json.tempMin}<sup>C°</sup>`
  document.querySelector("#humidity").innerHTML = `${json.humidity}%`
  document.querySelector("#wind").innerHTML = `${json.windSpeed}Km/h>`
}

function showAlert(msg) {
  const msgAlert = document.querySelector("#alert")
  msgAlert.textContent = msg
}
