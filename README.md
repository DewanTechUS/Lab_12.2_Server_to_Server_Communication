# Lab 12.2 - Server to Server Communication
# Author
Dewan Farhad Mahmud (Rocky)
Software Engineering Trainee - Per Scholas
Lab 2: Server to Server Communication

# Project Overview
This project was built for Lab 2: Server to Server Communication.
It is a simple Express.js API that provides a /api/fun-fact endpoint. When requested, the server fetches a random fun fact from an external public API and returns it in a clean, minimal JSON format.
This lab demonstrates how a backend server can act as a middle layer between a client and an external service.

# Lab Objectives
This project demonstrates the ability to:
Create an Express server
Perform server-to-server communication using axios
Use async / await with proper error handling
Reformat external API data before sending it to the client
Use environment variables with dotenv for configuration

# Technologies & Dependencies
Runtime Dependencies
express – Server creation and routing
axios – Server-to-server HTTP requests
dotenv – Environment variable management
Development Dependency
nodemon – Automatically restarts the server during development

# Installation Commands Used
- npm init -y
- npm install express
- npm install dotenv
- npm i axios
- npm install --save-dev nodemon

# Environment Variables
This project uses environment variables to keep configuration separate from application logic.
Example .env file:
PORT=3000
BASE_URL=https://uselessfacts.jsph.pl

# Running the Server
npm run dev
The server will run at:

# API Endpoints

BASE_URL=https://uselessfacts.jsph.pl

- GET /api/fun-fact
Description:
Fetches a random fun fact from an external public API and returns only the fact text.
Sample Response:
{
  "fact": "A standard deck of cards is a calendar."
}
Each request returns a new random fun fact.

- GET /api/fun-fact-today
Description:
Provides a fun fact intended for daily display on the shop’s digital screen.
This endpoint can be used to represent the “Fun Fact of the Day.”
Sample Response:
{
  "fact": "A standard deck of cards is a calendar."
}

# Reflection
1. Why was it important to reformat the external API data?
Reformatting the data ensures the client receives only the information it needs. This keeps the API response clean, reduces unnecessary data exposure, and hides the structure of the external API from the client.

2. Why return a generic error message instead of the axios error?
Returning a generic error message avoids exposing internal server details and provides a consistent, professional response to the client while improving security.

3. How could this API support multiple languages?
If the external API supported language options, the server could accept a query parameter (such as ?language=de) and pass it to the external API request, allowing flexible responses without changing the server logic.

# Special Thanks
Special thanks to my Per Scholas instructors and classmates for the excellent training, guidance, and support throughout this lesson.