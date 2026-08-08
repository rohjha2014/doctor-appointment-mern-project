require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// Initialize Express
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors()); // Allows frontend to communicate with backend
app.use(express.json()); // Parses incoming JSON requests
app.use(express.urlencoded({ extended: true }));

// Basic Health Check Route
app.get('/', (req, res) => {
  res.send('Doctor Appointment API is running...');
});

// ==========================================
// Route Imports (To be created in next steps)
// ==========================================
// app.use('/api/admin', require('./routes/adminRoutes'));
// app.use('/api/appointments', require('./routes/appointmentRoutes'));
// app.use('/api/patients', require('./routes/patientRoutes'));
// app.use('/api/slots', require('./routes/slotRoutes'));

// ==========================================
// API Routes
// ==========================================
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/slots', require('./routes/slotRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));



// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'A server error occurred!', error: err.message });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMjk4N2Y1NDdjYmI5ZDI1MmNmODkwNiIsImlhdCI6MTc4MTEwNjg5NiwiZXhwIjoxNzgzNjk4ODk2fQ.-STst3wF_OEhe4ZmafiUM_oPqEMMJ_IXPpKrqzKnvxk