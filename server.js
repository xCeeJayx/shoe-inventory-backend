const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

// Middleware: Allows our Flutter app to connect to this API
app.use(cors());

// Middleware: Parses incoming requests with JSON payloads
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Simple route to test if the server is working
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Shoe Inventory API." });
});

// IMPORT ROUTES
require("./app/routes/brand.routes.js")(app);
require("./app/routes/shoe.routes.js")(app);

// Set port, listen for requests
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}.`);
});