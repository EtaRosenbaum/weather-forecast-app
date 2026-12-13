const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

// Find a location using the Open-Meteo Geocoding API
async function findLocation(placeName) {
    if (!placeName || !placeName.trim()) {
        throw new Error("Please enter a place name.");
    }

    const parts = placeName.split(",").map(part => part.trim());
    const cityName = parts[0].toLowerCase();
    const qualifiers = parts.slice(1).map(part => part.toLowerCase());

    const url = new URL(GEOCODING_URL);
    url.searchParams.set("name", parts[0]);
    url.searchParams.set("count", "100");
    url.searchParams.set("language", "en");
    url.searchParams.set("format", "json");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to search for the location.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Location not found. Please try another name.");
    }

    // Match the exact city name and any supplied state or country
    const matches = data.results.filter(location => {
        const returnedCity = location.name.toLowerCase();

        if (returnedCity !== cityName) {
            return false;
        }

        if (qualifiers.length === 0) {
            return true;
        }

        const details = [
            location.admin1,
            location.admin2,
            location.country
        ].filter(Boolean).map(value => value.toLowerCase());

        return qualifiers.every(qualifier =>
            details.includes(qualifier)
        );
    });

    if (matches.length === 0) {
        throw new Error(
            "No location matched those details. Check the city and state or country."
        );
    }

    if (matches.length > 1) {
        throw new Error(
            "Ambiguous place name. Please provide more details."
        );
    }

    return matches[0];
}

// Retrieve the five-day weather forecast
async function getForecast(location) {
    const url = new URL(FORECAST_URL);

    url.searchParams.set("latitude", location.latitude);
    url.searchParams.set("longitude", location.longitude);
    url.searchParams.set(
        "daily",
        "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max"
    );
    url.searchParams.set("wind_speed_unit", "mph");
    url.searchParams.set("temperature_unit", "fahrenheit");
    url.searchParams.set("timezone", "auto");
    url.searchParams.set("forecast_days", "5");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to retrieve the weather forecast.");
    }

    return await response.json();
}

// Main function shared by the website and CLI
async function getWeatherForPlace(placeName) {
    const location = await findLocation(placeName);
    const forecast = await getForecast(location);

    return {
        location: {
            name: location.name,
            state: location.admin1 || "",
            country: location.country,
            latitude: location.latitude,
            longitude: location.longitude,
            timezone: location.timezone
        },
        forecast: forecast.daily
    };
}

// Export functions for use in other project files
module.exports = {
    findLocation,
    getForecast,
    getWeatherForPlace
};
