const apiKey = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key
const weatherDiv = document.getElementById('weather');
const cityInput = document.getElementById('cityInput');
const getWeatherBtn = document.getElementById('getWeatherBtn');

// Fetch weather data using async/await
async function fetchWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error('City not found');
    }

    const data = await response.json();
    displayWeather(data);
    localStorage.setItem('lastCity', city);
  } catch (error) {
    displayError(error.message);
  }
}

// Display weather data in the DOM
function displayWeather(data) {
  weatherDiv.innerHTML = `
    <h2>Weather in ${data.name}</h2>
    <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
    <p><strong>Condition:</strong> ${data.weather[0].description}</p>
  `;
}

// Display error message
function displayError(message) {
  weatherDiv.innerHTML = <p class="error">⚠ ${message}</p>;
}

// Event listener for button
getWeatherBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  } else {
    displayError('Please enter a city name');
  }
});

// Load last searched city on page load
window.addEventListener('DOMContentLoaded', () => {
  const lastCity = localStorage.getItem('lastCity');
  if (lastCity) {
    cityInput.value = lastCity;
    fetchWeather(lastCity);
  }
});