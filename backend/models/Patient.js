const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  patientName: { 
    type: String, 
    required: true 
  },
  age: { 
    type: Number, 
    required: true 
  },
  gender: { 
    type: String, 
    enum: ['Male', 'Female', 'Other'], 
    required: true 
  },
  contactNumber: { 
    type: String, 
    required: true,
    unique: true // Useful for searching patient history
  },
  email: { 
    type: String, 
    required: true 
  }
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);