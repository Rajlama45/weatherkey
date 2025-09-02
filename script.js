const apiKey = "c3dcaa6366b52d84ad7860bb95511624"; // paste your key here
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    weatherResult.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  // API URL
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  // Fetch data
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      // Extract needed info
      const cityName = data.name;
      const temp = Math.round(data.main.temp);
      const desc = data.weather[0].description;
      const humidity = data.main.humidity;
      const wind = data.wind.speed;
      const icon = data.weather[0].icon;

      // Update result box
      weatherResult.innerHTML = `
        <h2>📍 ${cityName}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${desc}">
        <p>🌡️ ${temp}°C</p>
        <p>☁️ ${desc}</p>
        <p>💧 Humidity: ${humidity}%</p>
        <p>💨 Wind: ${wind} m/s</p>
      `;
    })
    .catch(error => {
      weatherResult.innerHTML = `<p>${error.message}</p>`;
    });
});
