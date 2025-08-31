// app.js
const express = require("express");
const app = express();
const client = require("prom-client");

// Middleware
const logger = require("./middleware/logger");
app.use(logger);

// Parse JSON requests
app.use(express.json());

// BMI routes
const bmiRoutes = require("./routes/bmiRoutes");
app.use("/bmi", bmiRoutes);

// Health check
app.get("/", (req, res) => res.send("BMI API is running..."));

// Prometheus default metrics
client.collectDefaultMetrics();

// Metrics endpoint
app.get("/metrics", async (req, res) => {
  try {
    res.set("Content-Type", client.register.contentType);
    res.end(await client.register.metrics());
  } catch (err) {
    res.status(500).end(err);
  }
});

module.exports = app;
