const apiKey = "e8da967435a32c0c8e1f511a8e83996d"; // Replace with your own API key if needed

async function checkWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherBox = document.getElementById("weather");

  if (city === "") {
    weatherBox.innerHTML = "<p>Please enter a city name!</p>";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      weatherBox.innerHTML = "<p>❌ City not found</p>";
    } else if (data.cod === 401) {
      weatherBox.innerHTML = "<p>⚠️ Invalid API Key</p>";
    } else {
      weatherBox.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>☁️ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
      `;
    }
  } catch (error) {
    weatherBox.innerHTML = "<p>⚠️ Error fetching data. Try again.</p>";
    console.error("Error:", error);
  }
}
