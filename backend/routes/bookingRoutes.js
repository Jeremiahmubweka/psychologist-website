// backend/routes/bookingRoutes.js
const express = require("express");
const router = express.Router();

// Import booking controller
const bookingController = require("../controllers/bookingController");

// Routes
router.post("/", bookingController.createBooking);  // Create new booking
router.get("/", bookingController.getBookings);     // Get all bookings

module.exports = router;