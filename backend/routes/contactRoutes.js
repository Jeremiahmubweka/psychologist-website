const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {

  const { name, email, message } = req.body;

  console.log("New Contact Message");

  console.log(name, email, message);

  res.json({ message: "Message received successfully" });

});

module.exports = router;