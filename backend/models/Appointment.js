const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  appointmentId: { 
    type: String, 
    required: true, 
    unique: true 
  },
  patient: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Patient', 
    required: true 
  },
  date: { 
    type: Date, 
    required: true 
  },
  timeSlot: { 
    type: String, 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['Scheduled', 'Completed', 'Cancelled', 'Rescheduled'], 
    default: 'Scheduled' 
  },
  bookingType: { 
    type: String, 
    enum: ['Online', 'Offline'], 
    default: 'Online' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);