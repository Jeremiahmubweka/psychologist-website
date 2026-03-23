// backend/server.js
const express = require("express"); 
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const clientRoutes = require("./routes/clientRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const articleRoutes = require("./routes/articles");

// Routes
app.use("/api/clients", clientRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/articles", articleRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Welcome to Inscapes Wellness API");
});

// MongoDB connection
const mongoUri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;

mongoose.connect(mongoUri, {
  dbName: dbName
})
.then(() => {
  console.log("MongoDB Connected");

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})
.catch((error) => {
  console.error("MongoDB connection error:", error);
});