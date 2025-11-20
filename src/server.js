// Load environment variables from .env file.
// This should be the first line to ensure variables are available everywhere.
require("dotenv").config();

const http = require("http");
const { PORT } = require("./config");
// Importing the configured Express app
const app = require("./app");

// Create an HTTP server using the Express app
const server = http.createServer(app);

// Start the server and listen on the specified port
server.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});