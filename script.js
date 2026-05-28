const cityInput =
  document.getElementById("city-input");

const searchBtn =
  document.getElementById("search-btn");

const weatherCard =
  document.getElementById("weather-card");

const errorMessage =
  document.getElementById("error-message");

/* WEATHER ELEMENTS */

const cityName =
  document.getElementById("city-name");

const temperature =
  document.getElementById("temperature");

const humidity =
  document.getElementById("humidity");

const windSpeed =
  document.getElementById("wind-speed");

const weatherCondition =
  document.getElementById("weather-condition");

/* API KEY */

const API_KEY =
  "YOUR_API_KEY";

/* =========================
   FETCH WEATHER
========================= */

async function fetchWeather(city) {

  try {

    errorMessage.textContent = "";

    weatherCard.classList.add("hidden");

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    /* ERROR HANDLING */

    if (!response.ok) {

      throw new Error(
        "City not found"
      );

    }

    /* JSON DATA */

    const data =
      await response.json();

    /* RENDER DATA */

    displayWeather(data);

  }

  catch (error) {

    errorMessage.textContent =
      error.message;

  }

}

/* =========================
   DISPLAY WEATHER
========================= */

function displayWeather(data) {

  /* NESTED JSON PARSING */

  cityName.textContent =
    `${data.name}, ${data.sys.country}`;

  temperature.textContent =
    `🌡 Temperature: ${data.main.temp}°C`;

  humidity.textContent =
    `💧 Humidity: ${data.main.humidity}%`;

  windSpeed.textContent =
    `🌬 Wind Speed: ${data.wind.speed} m/s`;

  weatherCondition.textContent =
    `☁ Condition: ${data.weather[0].main}`;

  weatherCard.classList.remove("hidden");

}

/* =========================
   SEARCH BUTTON
========================= */

searchBtn.addEventListener(
  "click",
  () => {

    const city =
      cityInput.value.trim();

    if (city) {

      fetchWeather(city);

    }

  }
);

/* ENTER KEY SUPPORT */

cityInput.addEventListener(
  "keypress",
  e => {

    if (e.key === "Enter") {

      const city =
        cityInput.value.trim();

      if (city) {

        fetchWeather(city);

      }

    }

  }
);