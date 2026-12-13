Project Reflection:



Design Choices:

I built the Weather Forecast application using Node.js and Express. I used the Open-Meteo APIs because they provide location information and weather forecasts without requiring an API key. The application allows users to search for a place and view a five-day forecast.

I also added location checking so the application rejects ambiguous place names. For example, searching for "Buffalo" by itself can return multiple locations. The user must provide more details, such as a state or country, to get the correct forecast.

Code Reuse:

One of my main design choices was creating a shared weatherService.js file. This file handles location searches and retrieves forecast information. Both the web application and CLI use this same file. This avoids repeating the API code and makes the project easier to maintain.

API Handling:

The application uses the Open-Meteo Geocoding API to identify a location and the Forecast API to retrieve weather information. It displays daily high and low temperatures and precipitation information. I tested successful searches and ambiguous searches to check that the application handled both situations correctly.

Containerization:

I created a Dockerfile to package the application and a Docker Compose file to make it easier to build and run the container. I also deployed and tested the application on an Azure virtual machine to confirm that it worked in a containerized environment.

Original Contributions and What I Learned:

I organized the application so that the website and CLI share the same weather service. I also worked on the location matching logic, the five-day forecast display, and the error handling for ambiguous searches.

During this project, I gained more experience with API integration, Node.js, Docker, Docker Compose, Git, and GitHub. I also learned how to troubleshoot deployment problems and test an application in different environments.

Overall, this project helped me understand how separate application components can work together while sharing code and using containers for deployment.