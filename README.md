# Weather Forecast API

A simple Node.js and Express-based API that provides a weather forecast for a given geographical location (latitude and longitude).

## Features

- Fetches weather data from the National Weather Service (NWS) API.
- Provides a concise weather forecast including a short description and a temperature characterization.
- Simple and clean RESTful endpoint.
- Easy to set up and run locally.

## Technologies Used

- **Backend**: Node.js, Express.js
- **HTTP Client**: Superagent
- **Development**: Nodemon for automatic server restarts
- **Testing**: Jest, Supertest
- **Environment Variables**: Dotenv

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    cd WeatherProject
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root of the project directory and add the environment variable which attached in the email doc file. This API uses the National Weather Service API.


### Running the Application

To start the development server, run:

```sh
npm start
```

The server will start on the port specified in your `.env` file (e.g., `http://localhost:3000`).

## API Documentation

### Get Weather Forecast

Retrieves the weather forecast for a specific latitude and longitude.

- **Endpoint**: `GET /api/weather/forecast`
- **Query Parameters**:
  - `latitude` (string, required): The latitude of the location.
  - `longitude` (string, required): The longitude of the location.

- **Example Request**:
  ```
  GET /api/weather/forecast?latitude=38.98&longitude=-76.93
  ```

- **Success Response (200 OK)**:
  ```json
  {
      "success": true,
      "data": {
          "weatherData": {
              "shortForecast": "Mostly Sunny",
              "weatherForcast": "Warm"
          }
      }
  }
  ```

## Running Tests

To run the automated tests for this project, use:

```sh
npm test
```
To generate document and test case AI assistance has been used.
