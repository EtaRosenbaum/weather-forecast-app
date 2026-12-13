const weatherForm = document.getElementById("weather-form");
const placeInput = document.getElementById("place-input");
const searchButton = document.getElementById("search-button");
const message = document.getElementById("message");
const weatherResults = document.getElementById("weather-results");
const locationName = document.getElementById("location-name");
const locationDetails = document.getElementById("location-details");
const forecastContainer = document.getElementById("forecast-container");

// Convert Open-Meteo weather codes into descriptions
function getWeatherDescription(code) {
    const descriptions = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Slight snow",
        73: "Moderate snow",
        75: "Heavy snow",
        77: "Snow grains",
        80: "Rain showers",
        81: "Moderate rain showers",
        82: "Heavy rain showers",
        85: "Snow showers",
        86: "Heavy snow showers",
        95: "Thunderstorm",
        96: "Thunderstorm with hail",
        99: "Thunderstorm with heavy hail"
    };

    return descriptions[code] || "Unknown conditions";
}

// Format the forecast date
function formatDate(dateString) {
    const date = new Date(`${dateString}T12:00:00`);

    return date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric"
    });
}

// Display the five-day forecast
function displayForecast(weather) {
    locationName.textContent = weather.location.name;

    const details = [
        weather.location.state,
        weather.location.country
    ].filter(Boolean);

    locationDetails.textContent = details.join(", ");

    forecastContainer.replaceChildren();

    const daily = weather.forecast;

    daily.time.forEach((date, index) => {
        const card = document.createElement("div");
        card.className = "forecast-card";

        const day = document.createElement("h4");
        day.textContent = formatDate(date);

        const condition = document.createElement("div");
        condition.className = "condition";
        condition.textContent = getWeatherDescription(
            daily.weather_code[index]
        );

        const temperature = document.createElement("div");
        temperature.className = "temperature";
        temperature.textContent =
            `High: ${daily.temperature_2m_max[index]}°F`;

        const low = document.createElement("p");
        low.textContent =
            `Low: ${daily.temperature_2m_min[index]}°F`;

        const precipitation = document.createElement("p");
        const chance = daily.precipitation_probability_max[index];

        precipitation.textContent =
            `Precipitation: ${chance == null ? "Unavailable" : `${chance}%`}`;

        card.append(day, condition, temperature, low, precipitation);
        forecastContainer.appendChild(card);
    });

    weatherResults.hidden = false;
}

// Handle the search form
weatherForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const place = placeInput.value.trim();

    if (!place) {
        message.textContent = "Please enter a place name.";
        message.className = "message error";
        weatherResults.hidden = true;
        return;
    }

    searchButton.disabled = true;
    searchButton.textContent = "Searching...";
    message.textContent = "";
    message.className = "message";
    weatherResults.hidden = true;

    try {
        const response = await fetch(
            `/api/weather?place=${encodeURIComponent(place)}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to retrieve weather.");
        }

        displayForecast(data);

        message.textContent = "Forecast loaded successfully.";
        message.className = "message success";

    } catch (error) {
        message.textContent = error.message;
        message.className = "message error";
        weatherResults.hidden = true;

    } finally {
        searchButton.disabled = false;
        searchButton.textContent = "Search";
    }
});