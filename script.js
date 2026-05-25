
const apiKey  = "b5c1dfe44da4d30bb539e8338cde4d1d";   
const apiUrl  = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const cityInput  = document.getElementById("cityInput");
const searchBtn  = document.getElementById("searchBtn");
const weatherDiv = document.getElementById("weather");
const errorDiv   = document.getElementById("error");
const weatherIcon= document.getElementById("weatherIcon");
const tempEl     = document.getElementById("temp");
const cityEl     = document.getElementById("city");
const humidityEl = document.getElementById("humidity");
const windEl     = document.getElementById("wind");


async function checkWeather(city) {
  try {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status === 404) {
      
      errorDiv.style.display   = "block";
      weatherDiv.style.display = "none";
      return;
    }

    const data = await response.json();


    cityEl.textContent     = data.name;
    tempEl.textContent     = Math.round(data.main.temp) + "°C";
    humidityEl.textContent = data.main.humidity + "%";
    windEl.textContent     = data.wind.speed + " km/h";

    
    const condition = data.weather[0].main;
    weatherIcon.src = getWeatherIcon(condition);

    
    weatherDiv.style.display = "block";
    errorDiv.style.display   = "none";

  } catch (err) {
    console.error("Error fetching weather:", err);
    errorDiv.style.display   = "block";
    weatherDiv.style.display = "none";
  }
}


function getWeatherIcon(condition) {
  const icons = {
    Clear:        "https://openweathermap.org/img/wn/01d@2x.png",
    Clouds:       "https://openweathermap.org/img/wn/03d@2x.png",
    Rain:         "https://openweathermap.org/img/wn/10d@2x.png",
    Drizzle:      "https://openweathermap.org/img/wn/09d@2x.png",
    Thunderstorm: "https://openweathermap.org/img/wn/11d@2x.png",
    Snow:         "https://openweathermap.org/img/wn/13d@2x.png",
    Mist:         "https://openweathermap.org/img/wn/50d@2x.png",
    Smoke:        "https://openweathermap.org/img/wn/50d@2x.png",
    Haze:         "https://openweathermap.org/img/wn/50d@2x.png",
    Fog:          "https://openweathermap.org/img/wn/50d@2x.png",
    Sand:         "https://openweathermap.org/img/wn/50d@2x.png",
    Dust:         "https://openweathermap.org/img/wn/50d@2x.png",
  };
  return icons[condition] || "https://openweathermap.org/img/wn/01d@2x.png";
}




searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") checkWeather(city);
});


cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    if (city !== "") checkWeather(city);
  }
});
