During development, I used ChatGPT to help with code examples, troubleshooting, and understanding how different parts of the application should work. I reviewed the suggestions and tested the code before including it in the project.

Review and Changes

Weather API: I reviewed the API integration and tested it with different location names to make sure the application returned the correct forecast.

Location ambiguity: I tested the application using "Buffalo" without additional details. Since multiple locations matched, the application rejected the request and asked for more specific information.

Shared code: I used a shared weatherService.js file so the website and CLI could use the same location lookup and forecast functionality instead of maintaining separate versions.

Web interface: I reviewed the layout and styling to make sure the forecast was easy to read and displayed the information clearly.

CLI: I tested the command-line version separately to confirm it could retrieve and display the forecast without using the website.

Docker: I tested the application in a Docker container and checked that the website and CLI worked in the container environment.

My Evaluation

I did not assume that AI-generated code or suggestions were automatically correct. I used testing and error messages to identify problems and make changes when needed. I also made sure the final application met the assignment requirements, including rejecting ambiguous place names, sharing code between the web app and CLI, and running through Docker Compose.

The final project represents the code and configuration I reviewed, tested, and organized during development.