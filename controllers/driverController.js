// controllers/driverController.js
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {Driver,Bus} = require("../models/db");


// ✅ Register driver
exports.registerDriver = async (req, res) => {
  try {
    const { name, busNo, password, mobileno } = req.body;

    if (!name || !busNo || !password || !mobileno) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // ✅ find bus
    const bus = await Bus.findOne({ busNo });
    if (!bus) {
      return res.status(404).json({ error: "Bus not found" });
    }

    // ✅ check if driver already assigned
    const existingDriver = await Driver.findOne({ busId: bus._id });
    if (existingDriver) {
      return res.status(400).json({ error: "Driver already assigned to this bus" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const driver = new Driver({
      name,
      busId: bus._id,
      password: hashedPassword,
      mobileno,
    });

    await driver.save();
    res.status(201).json({
      message: "Driver registered successfully",
      driverId: driver._id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Login driver using busNo
exports.loginDriver = async (req, res) => {
  try {
    const { busNo, password } = req.body;

    if (!busNo || !password) {
      return res.status(400).json({ error: "Bus number and password are required" });
    }

    const bus = await Bus.findOne({ busNo });
    if (!bus) {
      return res.status(404).json({ error: "Bus not found" });
    }

    const driver = await Driver.findOne({ busId: bus._id });
    if (!driver) {
      return res.status(404).json({ error: "Driver not found for this bus" });
    }

    const valid = await bcrypt.compare(password, driver.password);
    if (!valid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: driver._id, role: "driver" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      driverId: driver._id,
      busNo,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
