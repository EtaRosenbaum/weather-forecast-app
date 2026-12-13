const { getWeatherForPlace } = require("../src/weatherService");

// Convert weather codes into readable descriptions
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

// Get the location from the command line
async function main() {
    const place = process.argv.slice(2).join(" ");

    if (!place.trim()) {
        console.log('Usage: npm run weather -- "City, State"');
        process.exitCode = 1;
        return;
    }

    try {
        const weather = await getWeatherForPlace(place);

        console.log("\nWeather Forecast");
        console.log(
            `${weather.location.name}, ${weather.location.state}, ${weather.location.country}`
        );
        console.log("\n5-Day Forecast\n");

        weather.forecast.time.forEach((date, index) => {
            console.log(`Date: ${date}`);
            console.log(
                `Conditions: ${getWeatherDescription(weather.forecast.weather_code[index])}`
            );
            console.log(
                `High: ${weather.forecast.temperature_2m_max[index]}°F`
            );
            console.log(
                `Low: ${weather.forecast.temperature_2m_min[index]}°F`
            );
            console.log(
                `Precipitation: ${weather.forecast.precipitation_probability_max[index]}%`
            );
            console.log("-------------------------");
        });

    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exitCode = 1;
    }
}

main();