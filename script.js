const API_KEY = "1a6571acbe31339dec91515eef8f9d0d";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherInfoDiv = document.getElementById("weather-info");
const errorMessageDiv = document.getElementById("error-message");
const loadingMessageDiv = document.getElementById("loading-message");
const weatherEffectsDiv = document.getElementById("weather-effects");

const cityNameElem = document.getElementById("city-name");
const tempElem = document.getElementById("temp");
const descElem = document.getElementById("description");
const humidityElem = document.getElementById("humidity");
const windSpeedElem = document.getElementById("wind-speed");

const body = document.body;

function hideAllSections() {
  weatherInfoDiv.style.display = "none";
  errorMessageDiv.style.display = "none";
  loadingMessageDiv.style.display = "none";
  body.className = "";
  weatherEffectsDiv.className = "";
  weatherEffectsDiv.innerHTML = "";
}

/**
 * Fetches weather data for a given city from the OpenWeatherMap API.
 * @param {string} city - The name of the city.
 */
async function getWeatherData(city) {
  if (API_KEY === "YOUR_API_KEY_HERE") {
    hideAllSections();
    errorMessageDiv.textContent =
      'Please replace "YOUR_API_KEY_HERE" with your actual OpenWeatherMap API key.';
    errorMessageDiv.style.display = "block";
    return;
  }

  if (city.trim() === "") {
    hideAllSections();
    errorMessageDiv.textContent = "Please enter a city name.";
    errorMessageDiv.style.display = "block";
    return;
  }

  hideAllSections();
  loadingMessageDiv.style.display = "block";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      hideAllSections();
      errorMessageDiv.textContent = `City not found. On which planet do you live?`;
      errorMessageDiv.style.display = "block";
    } else {
      const sunrise = data.sys.sunrise * 1000;
      const sunset = data.sys.sunset * 1000;
      const currentTime = Date.now();
      const isNight = currentTime < sunrise || currentTime > sunset;

      cityNameElem.textContent = data.name;
      tempElem.textContent = Math.round(data.main.temp);
      descElem.textContent =
        data.weather[0].description.charAt(0).toUpperCase() +
        data.weather[0].description.slice(1);
      humidityElem.textContent = data.main.humidity;
      windSpeedElem.textContent = (data.wind.speed * 3.6).toFixed(1); // Convert from m/s to km/h

      const weatherMain = data.weather[0].main.toLowerCase();

      if (isNight) {
        weatherEffectsDiv.innerHTML = "";
      } else if (weatherMain.includes("clear")) {
        weatherEffectsDiv.innerHTML = '<div class="effect-sun"></div>';
      } else if (weatherMain.includes("clouds")) {
        weatherEffectsDiv.innerHTML = '<div class="effect-clouds"></div>';
      } else if (
        weatherMain.includes("rain") ||
        weatherMain.includes("drizzle")
      ) {
        weatherEffectsDiv.innerHTML = '<div class="effect-rain"></div>';
      } else if (weatherMain.includes("snow")) {
        weatherEffectsDiv.innerHTML = "";
      } else {
        weatherEffectsDiv.innerHTML = "";
      }

      hideAllSections();
      weatherInfoDiv.style.display = "block";
    }
  } catch (error) {
    console.error("Error fetching weather data:", error);
    hideAllSections();
    errorMessageDiv.textContent =
      "An error occurred while fetching the data. Please check your network connection.";
    errorMessageDiv.style.display = "block";
  }
}

searchBtn.addEventListener("click", () => {
  getWeatherData(cityInput.value);
});

cityInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    getWeatherData(cityInput.value);
  }
});
