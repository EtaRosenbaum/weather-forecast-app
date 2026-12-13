Weather Forecast Application

Project Description

This project is a weather forecast application that retrieves a five-day forecast for a location using the Open-Meteo API.

The application includes two ways to retrieve weather information:

A web application where users enter a location in their browser.

A command-line interface (CLI) where users enter a location through the terminal.

Both versions use the same weather service code to search for locations and retrieve forecast information.

Features:

Search for locations by city name.

Include a state or country to identify a location more accurately.

Reject ambiguous location names.

Display a five-day weather forecast.

Show daily weather conditions, high and low temperatures, and precipitation chances.

Run the application using Docker Compose.



Technologies Used:

Node.js

Express

HTML

CSS

JavaScript

Open-Meteo Geocoding API

Open-Meteo Forecast API

Docker

Docker Compose

Azure Ubuntu Virtual Machine

Project Structure

Weather app/
├── cli/
│   └── weather.js
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── src/
│   └── weatherService.js
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
├── package-lock.json
├── server.js
└── README.md

Running the Web Application Locally

Install Node.js.

Install the project dependencies:

npm install

Start the application:

npm start

Open your browser and visit:

http://localhost:3000

Running the CLI Locally

Run the following command:

npm run weather -- "Buffalo, New York"

The CLI displays the five-day forecast in the terminal.

If a location is ambiguous, the application asks the user to provide more details.

Docker Setup

Build the Docker image:

sudo docker compose build

Start the application:

sudo docker compose up -d

Check the running containers:

sudo docker ps

Stop the application:

sudo docker compose down

The Docker Compose configuration maps port 3001 on the host to port 3000 inside the container.

Access the application at:

http://localhost:3001

Running the CLI Inside Docker

The CLI can also run inside the Docker container:

sudo docker exec weather-app node cli/weather.js "Buffalo, New York"

API Information

The application uses the Open-Meteo APIs:

Geocoding API: https://geocoding-api.open-meteo.com/v1/search

Forecast API: https://api.open-meteo.com/v1/forecast

Weather information is provided by Open-Meteo.

Location Handling

The application checks location search results to identify the requested city and any supplied state or country details.

If multiple matching locations remain, the application returns an ambiguity error instead of selecting a location automatically.

Project Deployment

The application was deployed to an Ubuntu Azure virtual machine using Docker and Docker Compose.

The web application and CLI were tested successfully inside the container.