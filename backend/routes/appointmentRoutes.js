// backend/routes/appointmentRoutes.js
const express = require('express');
const router = express.Router();

// CRITICAL FIX: We added 'bookOfflineAppointment' inside these curly braces below
const { 
  bookAppointment, 
  getAllAppointments, 
  bookOfflineAppointment 
} = require('../controllers/appointmentController');

const { protect } = require('../middleware/authMiddleware');

// Public Route
router.post('/book', bookAppointment); 

// Protected Admin Routes
router.get('/', protect, getAllAppointments); 
router.post('/offline', protect, bookOfflineAppointment); 

module.exports = router;