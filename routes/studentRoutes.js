const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Student, Bus } = require("../models/db");

// 🧠 Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, studentID, password, busNo, gender, area } = req.body;
    if (!name || !email || !studentID || !password || !busNo || !gender || !area)
      return res.status(400).json({ error: "All fields are required" });

    const bus = await Bus.findOne({ busNo });
    if (!bus) return res.status(404).json({ error: "Bus not found" });

    const existing = await Student.findOne({ $or: [{ email }, { studentID }] });
    if (existing) return res.status(400).json({ error: "Email or Student ID already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({ name, email, studentID, password: hashedPassword, busId: bus._id, gender, area });
    await student.save();

    res.status(201).json({ message: "Student registered successfully", id: student._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🧠 Login
// Student Login
router.post('/login', async (req, res) => {
  try {
    const { studentID, password } = req.body;

    // 1️⃣ Validate input
    if (!studentID || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // 2️⃣ Find student
    const student = await Student.findOne({ studentID });
    if (!student) return res.status(401).json({ error: 'Invalid credentials' });

    // 3️⃣ Compare password
    const valid = await bcrypt.compare(password, student.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    // 4️⃣ Generate JWT token
    const token = jwt.sign(
      { id: student._id, role: 'student' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      studentId: student._id,
      busId: student.busId,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
