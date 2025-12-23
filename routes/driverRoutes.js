const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Driver, Bus } = require('../models/db');

const router = express.Router();

// Register Driver
router.post('/register', async (req, res) => {
  try {
    const { name, busNo, password, mobileno } = req.body;
    if (!name || !busNo || !password || !mobileno)
      return res.status(400).json({ error: 'All fields are required' });

    if (!/^\d{10}$/.test(mobileno))
      return res.status(400).json({ error: 'Phone number must contain 10 digits' });

    const bus = await Bus.findOne({ busNo });
    if (!bus) return res.status(404).json({ error: 'Bus not found' });

    const existingDriver = await Driver.findOne({ busId: bus._id });
    if (existingDriver) return res.status(400).json({ error: 'Driver already assigned' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const driver = new Driver({
      name,
      busId: bus._id,
      password: hashedPassword,
      mobileno,
    });
    await driver.save();

    res.status(201).json({ message: 'Driver registered successfully', driverId: driver._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login Driver
router.post('/login', async (req, res) => {
  try {
    const { busNo, password } = req.body;

    // 1️⃣ Check if all fields are provided
    if (!busNo || !password) {
      return res.status(400).json({ error: 'Bus number and password are required' });
    }

    // 2️⃣ Find the bus by busNo
    const bus = await Bus.findOne({ busNo });
    if (!bus) return res.status(404).json({ error: 'Bus not found' });

    // 3️⃣ Find the driver for this bus
    const driver = await Driver.findOne({ busId: bus._id });
    if (!driver) return res.status(401).json({ error: 'Invalid credentials' });

    // 4️⃣ Compare password
    const valid = await bcrypt.compare(password, driver.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    // 5️⃣ Sign JWT
    const token = jwt.sign(
      { id: driver._id, role: 'driver' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: 'Login successful',
      token
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
