const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "04682349f6225223e96efa19b879b62c";

const cityName = document.querySelector(".cityName");
const tempDisplay = document.querySelector(".tempDisplay");
const humidityDisplay = document.querySelector(".humidityDisplay");
const descDisplay = document.querySelector(".descDisplay");
const weatherEmoji = document.querySelector(".weatherEmoji");

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        try {
            const data = await getWeatherData(city);
            displayWeatherInfo(data);
        } catch (error) {
            displayError(error.message);
        }
    }
});

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error("Failed to fetch weather data");
    }
    const data = await response.json();
    console.log(data);
    return data;
}

function displayWeatherInfo(data) {
    const { name: city,sys:{ country }, main: { temp, humidity }, weather: [{ description, id }] } = data;

    
    card.style.display = "flex";

    cityName.textContent = `${city}, ${country}`;
    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);
    document.querySelector(".errorDisplay").textContent = "";
}

function getWeatherEmoji(weatherId) {
    if (weatherId >= 200 && weatherId < 300) return "⛈️";
    if (weatherId >= 300 && weatherId < 600) return "🌧️";
    if (weatherId >= 600 && weatherId < 700) return "❄️";
    if (weatherId >= 700 && weatherId < 800) return "🌫️";
    if (weatherId === 800) return "☀️";
    return "🌤️";
}

function displayError(message) {
    card.style.display = "flex";

    cityName.textContent = "";
    tempDisplay.textContent = "";
    humidityDisplay.textContent ="";
    descDisplay.textContent = "";
    weatherEmoji.textContent ="";

    document.querySelector(".errorDisplay").textContent = message;
}

cityInput.addEventListener("input", () => {
    if (cityInput.value.trim() === "") {
        card.style.display = "none";
    }
});