const express = require("express");
const path = require("path");
const { getWeatherForPlace } = require("./src/weatherService");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve the website files
app.use(express.static(path.join(__dirname, "public")));

// Weather API endpoint
app.get("/api/weather", async (req, res) => {
    try {
        const place = req.query.place;

        if (!place || !place.trim()) {
            return res.status(400).json({
                error: "Please enter a place name."
            });
        }

        const weather = await getWeatherForPlace(place);

        res.json(weather);

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// Start the server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Weather app running at http://localhost:${PORT}`);
});