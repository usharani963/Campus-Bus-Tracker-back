const express = require("express");
const router = express.Router();
const { Bus } = require("../models/db");
const authenticate = require("../middleware/auth");

router.get("/", authenticate, async (req, res) => {
  try {
    const buses = await Bus.find().populate("driverId routeId");
    res.json(buses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
