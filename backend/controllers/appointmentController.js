
const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const TimeSlot = require('../models/TimeSlot');
const crypto = require('crypto');
const sendEmail = require('../utils/sendEmail');
require('dotenv').config();

// @desc    Book an online appointment
// @route   POST /api/appointments/book
exports.bookAppointment = async (req, res) => {
  try {
    const { patientName, age, gender, contactNumber, email, date, timeSlot } = req.body;

    // 1. Check if the exact time slot exists and is available
    const parsedDate = new Date(date);
    const slot = await TimeSlot.findOne({
      date: { $gte: parsedDate.setHours(0,0,0,0), $lte: parsedDate.setHours(23,59,59,999) },
      time: timeSlot,
      isBooked: false
    });

    if (!slot) {
      return res.status(400).json({ message: 'Time slot is no longer available.' });
    }

    // 2. Handle Patient Record (Find existing or create new)
    let patient = await Patient.findOne({ contactNumber });
    if (!patient) {
      patient = await Patient.create({ patientName, age, gender, contactNumber, email });
    }

    // 3. Generate Unique Appointment ID (e.g., APT-8F2A)
    const appointmentId = `APT-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    // 4. Create the Appointment
    const newAppointment = await Appointment.create({
      appointmentId,
      patient: patient._id,
      date,
      timeSlot,
      bookingType: 'Online'
    });

    // 5. Mark Time Slot as Booked
    slot.isBooked = true;
    await slot.save();

    // Note: Email notification logic will be hooked up here on Day 3
    // Send email to Patient
    await sendEmail({
      email: patient.email,
      subject: 'Appointment Confirmation',
      message: `Hello ${patient.patientName},\n\nYour appointment is confirmed for ${date} at ${timeSlot}.\nYour Tracking ID is: ${appointmentId}\n\nThank you!`
    });

    // Send email to Doctor
    await sendEmail({
      email: process.env.DOCTOR_EMAIL,
      subject: 'New Appointment Booked',
      message: `A new appointment has been booked.\n\nPatient: ${patient.patientName}\nAge: ${age}\nDate: ${date}\nTime: ${timeSlot}\nContact: ${contactNumber}`
    });

    res.status(201).json({ 
      message: 'Appointment booked successfully', 
      appointmentId,
      patient: patient.patientName
    });

  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Add to controllers/appointmentController.js

// @desc    Get all appointments with patient details (Admin Only)
// @route   GET /api/appointments
exports.getAllAppointments = async (req, res) => {
  try {
    // .populate('patient') automatically looks up the patient's full record using their ID
    const appointments = await Appointment.find()
      .populate('patient')
      .sort({ date: 1, timeSlot: 1 });
      
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};


// Add to controllers/appointmentController.js

// @desc    Create an offline manual entry for walk-in patients (Admin Only)
// @route   POST /api/appointments/offline
exports.bookOfflineAppointment = async (req, res) => {
  try {
    const { patientName, age, gender, contactNumber, email, date, timeSlot } = req.body;

    // 1. Check if the time slot is open
    const parsedDate = new Date(date);
    const slot = await TimeSlot.findOne({
      date: { $gte: parsedDate.setHours(0,0,0,0), $lte: parsedDate.setHours(23,59,59,999) },
      time: timeSlot,
      isBooked: false
    });

    if (!slot) {
      return res.status(400).json({ message: 'Selected time slot is unavailable.' });
    }

    // 2. Locate or create the Patient file
    let patient = await Patient.findOne({ contactNumber });
    if (!patient) {
      patient = await Patient.create({ patientName, age, gender, contactNumber, email });
    }

    // 3. Generate Token ID
    const appointmentId = `APT-OFF-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    // 4. Save the Appointment as Offline
    await Appointment.create({
      appointmentId,
      patient: patient._id,
      date,
      timeSlot,
      bookingType: 'Offline' // Explicitly tags walk-ins
    });

    // 5. Claim the Slot
    slot.isBooked = true;
    await slot.save();

    // 6. Send optional tracking token email to the offline patient
    const sendEmail = require('../utils/sendEmail');
    await sendEmail({
      email: patient.email,
      subject: 'Clinic Walk-In Appointment Token',
      message: `Hello ${patient.patientName},\n\nYour walk-in entry has been recorded. Your appointment token is verified for ${date} at ${timeSlot}.\nTracking Token ID: ${appointmentId}\n\nThank you!`
    });

    res.status(201).json({ message: 'Offline walk-in registered successfully!', appointmentId });
  } catch (error) {
    res.status(500).json({ message: 'Server error processing manual entry.', error: error.message });
  }
};