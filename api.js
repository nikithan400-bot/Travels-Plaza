
/* =====================================
   TRAVELS PLAZA
   TASK 5 - WEATHER API INTEGRATION
   API: OPEN-METEO
===================================== */

// Destination coordinates
const destinations = [
    {
        name: "Paris",
        country: "France",
        latitude: 48.8566,
        longitude: 2.3522
    },
    {
        name: "Bali",
        country: "Indonesia",
        latitude: -8.6500,
        longitude: 115.2167
    },
    {
        name: "Zurich",
        country: "Switzerland",
        latitude: 47.3769,
        longitude: 8.5417
    }
];

// HTML elements
const weatherContainer =
    document.getElementById("weatherContainer");

const loadingMessage =
    document.getElementById("loadingMessage");

const errorMessage =
    document.getElementById("errorMessage");


// Convert weather codes into descriptions
function getWeatherDescription(code) {

    const weatherConditions = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Depositing Rime Fog",
        51: "Light Drizzle",
        53: "Moderate Drizzle",
        55: "Heavy Drizzle",
        61: "Slight Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        71: "Slight Snow",
        73: "Moderate Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Moderate Rain Showers",
        82: "Heavy Rain Showers",
        95: "Thunderstorm"
    };

    return weatherConditions[code] || "Weather Information";
}


// Create a detail row safely
function createWeatherDetail(label, value) {

    const paragraph = document.createElement("p");

    const strong = document.createElement("strong");
    strong.textContent = label + ": ";

    const span = document.createElement("span");
    span.textContent = value;

    paragraph.append(strong, span);

    return paragraph;
}


// Fetch weather information
async function fetchWeather(destination) {

    const params = new URLSearchParams({
        latitude: destination.latitude,
        longitude: destination.longitude,
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
        temperature_unit: "celsius",
        wind_speed_unit: "kmh",
        timezone: "auto"
    });

    const apiURL =
        `https://api.open-meteo.com/v1/forecast?${params}`;

    const response = await fetch(apiURL);

    if (!response.ok) {
        throw new Error("Weather API request failed.");
    }

    return await response.json();
}


// Display weather cards
function displayWeather(destination, data) {

    const current = data.current;

    const card = document.createElement("article");
    card.className = "weather-card";

    const heading = document.createElement("h3");
    heading.textContent =
        destination.name + ", " + destination.country;

    const condition = document.createElement("p");
    condition.className = "weather-condition";
    condition.textContent =
        getWeatherDescription(current.weather_code);

    const temperature = document.createElement("div");
    temperature.className = "weather-temperature";
    temperature.textContent =
        Math.round(current.temperature_2m) + "°C";

    const feelsLike = createWeatherDetail(
        "Feels Like",
        current.apparent_temperature + "°C"
    );

    const humidity = createWeatherDetail(
        "Humidity",
        current.relative_humidity_2m + "%"
    );

    const wind = createWeatherDetail(
        "Wind Speed",
        current.wind_speed_10m + " km/h"
    );

    const updated = createWeatherDetail(
        "Local Time",
        current.time.replace("T", " ")
    );

    card.append(
        heading,
        condition,
        temperature,
        feelsLike,
        humidity,
        wind,
        updated
    );

    weatherContainer.appendChild(card);
}


// Load weather for all destinations
async function loadDestinationWeather() {

    loadingMessage.hidden = false;
    errorMessage.hidden = true;

    try {

        const weatherResults = await Promise.all(
            destinations.map(destination =>
                fetchWeather(destination)
            )
        );

        weatherContainer.replaceChildren();

        destinations.forEach((destination, index) => {
            displayWeather(
                destination,
                weatherResults[index]
            );
        });

        loadingMessage.hidden = true;

    } catch (error) {

        loadingMessage.hidden = true;
        errorMessage.hidden = false;

        errorMessage.textContent =
            "Unable to load weather information. Please check your internet connection and try again.";

        console.error("Weather API Error:", error);

    }
}


// Start API integration
loadDestinationWeather();
