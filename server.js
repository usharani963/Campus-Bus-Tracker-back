const express = require('express');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const connectDB = require('./models/connect');

dotenv.config();
const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect DB
connectDB();

// Routes
const studentRoutes = require('./routes/studentRoutes');
const driverRoutes = require('./routes/driverRoutes');
const busRoutes = require('./routes/busRoutes');

app.use('/api/students', studentRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/buses', busRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚍 Server running at http://localhost:${PORT}`));
