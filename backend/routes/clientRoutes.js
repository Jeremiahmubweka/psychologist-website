// routes/clientRoutes.js

const express = require("express");
const router = express.Router();

// Import the client controller
const clientController = require("../controllers/ClientController");

// ========================
// Client API Routes
// ========================

// POST /api/clients - Create a new client
router.post("/", clientController.createClient);

// GET /api/clients - Get all clients
router.get("/", clientController.getClients);

module.exports = router;