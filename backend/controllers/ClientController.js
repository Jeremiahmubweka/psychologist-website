const Client = require("../models/Client");

// create client
exports.createClient = async (req, res) => {
  try {

    const newClient = new Client(req.body);

    const savedClient = await newClient.save();

    res.status(201).json(savedClient);

  } catch (error) {

    res.status(500).json(error);

  }
};

// get all clients
exports.getClients = async (req, res) => {
  try {

    const clients = await Client.find();

    res.json(clients);

  } catch (error) {

    res.status(500).json(error);

  }
};