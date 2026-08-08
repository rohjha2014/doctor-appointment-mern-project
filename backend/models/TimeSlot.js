const mongoose = require('mongoose');

const timeSlotSchema = new mongoose.Schema({
  date: { 
    type: Date, 
    required: true 
  },
  time: { 
    type: String, 
    required: true 
  },
  isBooked: { 
    type: Boolean, 
    default: false 
  }
}, { timestamps: true });

// Prevent creating duplicate time slots on the same day
timeSlotSchema.index({ date: 1, time: 1 }, { unique: true });

module.exports = mongoose.model('TimeSlot', timeSlotSchema);