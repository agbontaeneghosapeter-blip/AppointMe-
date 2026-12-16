require("dotenv").config();
const express = require("express");
const serviceRoutes = require("./routes/serviceRoutes");
const userRoutes = require("./routes/userRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());
app.use("/api/services", serviceRoutes);
app.use("/api/users", userRoutes);
app.use("/api/appointments", appointmentRoutes);
// Home route
app.get("/", (req, res) => {
  res.send("Welcome to AppointMe API!");
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AppointMe API is running successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`AppointMe server is running on port ${PORT}`);
});
